import { orderPaymentSummary } from "./payment-ledger";
import { createHmac } from "node:crypto";
import { Long, ObjectId, type Db, type Document, type ClientSession, type MongoClient } from "mongodb";
import { z } from "zod";
import { buyer, preview, type BuyerContext, type Buyer, type QuoteView } from "./cart";
import { checkoutInput } from "./checkout-input";
import { checkoutPolicy, checkoutRules } from "./checkout-policy";
import { AccountError, parseInput, requireCondition } from "./account-input";
import { resolveActor, opaqueBucket, contactRecord } from "./account-auth";
import { permits, record, audit, fence, authorityAvailable } from "./account-policy";
import { objectId } from "./account-service";
import { promotionRule } from "./pricing";

export type OrderContext = BuyerContext & { guestOrderKey?: string };
const signature=(value:unknown,secret:string)=>createHmac("sha256",secret).update(JSON.stringify(value)).digest("hex");
export function guestOrderTicket(scope:string,secret:string,until:string){return{ref:opaqueBucket("guest-order-context",scope,secret),until};}
export function guestOrderVerifier(ref:string,secret:string){return opaqueBucket("guest-order-proof",ref,secret);}
export function checkoutOperationView(o:Document){return{id:o._id.toHexString() as string,version:o.version.toString() as string,kind:"checkout" as const,state:o.state as string,resultType:o.orderId?"order":null,resultId:o.orderId?.toHexString()??null,nextAction:o.nextAction as string};}
async function checkoutBuyer(db:Db,ctx:BuyerContext,s?:ClientSession){
  const b=await buyer(db,ctx,true,s);if(b.userId){const a=await resolveActor(db,ctx.sessionRef,s);for(const code of ["checkout.submit","order.create"])requireCondition(await permits(db,a.user,code,"own",s),403,"FORBIDDEN");}return b;
}
function ownerFilter(b:Buyer){return b.userId?{ownerKind:"account",userId:b.userId}:{ownerKind:"guest",guestContextKey:b.guestKey};}
function sourceIdentity(s:Document){return{policyId:s.policyId,policyVersion:s.policyVersion,skus:(s.skuVersions as Document[]).map(l=>({skuId:l.skuId,skuVersion:l.skuVersion,productId:l.productId,productVersion:l.productVersion})),promotions:(s.promotions as Document[]).map(p=>({promotionId:p.promotionId,policyId:p.policyId,policyVersion:p.policyVersion})).sort((a,b)=>String(a.promotionId).localeCompare(String(b.promotionId)))};}
function economicView(q:QuoteView){return{contextType:q.contextType,contextId:q.contextId,contextVersion:q.contextVersion,lines:q.lines,pricing:q.pricing,fulfillmentMode:q.fulfillmentMode,address:q.address,method:q.method,couponOutcome:q.couponOutcome};}
async function reserve(db:Db,s:ClientSession,orderId:ObjectId,opId:ObjectId,actorId:ObjectId|null,policyId:ObjectId,l:QuoteView["lines"][number],now:Date){
  const skuId=objectId(l.skuId),b=await db.collection("inventory").findOne({skuId,coverage:"known"},{session:s});requireCondition(b,409,"COVERAGE_REQUIRED");requireCondition(b.q-b.r>=l.qty,409,"INSUFFICIENT_STOCK");
  const last=await db.collection("stockMovements").find({skuId,balanceVersionAfter:b.version,operationId:b.lastOperationId,qAfter:b.q,rAfter:b.r,hAfter:b.h},{session:s}).limit(2).toArray();
  const allocations=await db.collection("stockReservations").aggregate([{$match:{skuId}},{$group:{_id:null,held:{$sum:"$held"}}}],{session:s}).toArray();
  requireCondition(last.length===1&&await db.collection("operations").findOne({_id:b.lastOperationId,state:"succeeded"},{session:s})&&(allocations[0]?.held??0)===b.r,409,"COVERAGE_REQUIRED");
  const reservation={...record("SIM-P09-07:reservation",actorId),occurredAt:now,orderId,orderRevision:Long.ONE,lineId:l.lineId,skuId,operationId:opId,committed:l.qty,held:l.qty,released:0,issued:0,expiryPolicyId:policyId};await db.collection("stockReservations").insertOne(reservation,{session:s});
  await db.collection("stockMovements").insertOne({...record("SIM-P09-07:checkout-reserve",actorId),occurredAt:now,skuId,operationId:opId,effectKey:`reserve:${l.lineId}`,kind:"reserve",deltaQ:0,deltaR:l.qty,deltaH:0,balanceVersionBefore:b.version,balanceVersionAfter:b.version.add(Long.ONE),reservationId:reservation._id,qBefore:b.q,rBefore:b.r,hBefore:b.h,qAfter:b.q,rAfter:b.r+l.qty,hAfter:b.h,documentId:null,documentLineId:null,correctsId:null},{session:s});
  const changed=await db.collection("inventory").updateOne({_id:b._id,version:b.version,lastOperationId:b.lastOperationId},{$set:{r:b.r+l.qty,lastOperationId:opId},$inc:{version:Long.ONE}},{session:s});requireCondition(changed.modifiedCount===1,412,"PRECONDITION_FAILED");
}
async function claimCoupon(db:Db,s:ClientSession,b:Buyer,cart:Document,q:QuoteView,orderId:ObjectId,opId:ObjectId){
  if(q.couponOutcome!=="eligible")return;
  const p=await db.collection("promotions").findOne({kind:"order_coupon",state:"active",couponCode:cart.requestedCouponCode},{session:s});requireCondition(p,409,"COUPON_CHANGED");const policy=await promotionRule(db,p,s);requireCondition(policy,409,"COUPON_CHANGED");
  const customer=b.userId?await db.collection("customers").findOne({userId:b.userId},{session:s}):null;
  const r=policy.rules,uses=await db.collection("couponUsages").countDocuments({promotionId:p._id,holdsQuota:true},{session:s});requireCondition(p.committedUses.toString()===String(uses),409,"COVERAGE_REQUIRED");
  requireCondition(!["total","both"].includes(r.quotaMode)||BigInt(uses)<BigInt(r.totalUsageLimit.toString()),409,"COUPON_CHANGED");
  if(["per_customer","both"].includes(r.quotaMode)){requireCondition(customer,409,"COUPON_CHANGED");requireCondition(BigInt(await db.collection("couponUsages").countDocuments({promotionId:p._id,customerId:customer._id,holdsQuota:true},{session:s}))<BigInt(r.perCustomerLimit.toString()),409,"COUPON_CHANGED");}
  const changed=await db.collection("promotions").updateOne({_id:p._id,version:p.version,quotaRevision:p.quotaRevision,policyId:policy._id,state:"active"},{$inc:{committedUses:Long.ONE,quotaRevision:Long.ONE,version:Long.ONE}},{session:s});requireCondition(changed.modifiedCount===1,409,"COUPON_CHANGED");
  await db.collection("couponUsages").insertOne({...record("SIM-P09-07:coupon-claim",b.userId),promotionId:p._id,policyId:policy._id,orderId,customerId:customer?._id??null,eligibilityRef:customer?`SIM-COM-03:owned-profile:${customer._id.toHexString()}`:"SIM-COM-03:guest-total-or-unlimited",state:"committed",claimOperationId:opId,restoreOperationId:null,holdsQuota:true},{session:s});
}
export async function submitCheckout(client:MongoClient,db:Db,ctx:BuyerContext,intent:{key:string;input:unknown;secret:string}){
  const input=parseInput(checkoutInput,intent.input),digest=signature(input,intent.secret),opId=new ObjectId();let outcomeId=opId,outcomeVersion="1";
  try{return await client.withSession(s=>s.withTransaction(async()=>{
    await fence(db,s);const b=await checkoutBuyer(db,ctx,s);const policy=await checkoutPolicy(db,s);
    const old=await db.collection("operations").findOne({kind:"checkout",scopeKey:b.scope,intentKey:intent.key},{session:s});
    if(old){const saved=JSON.parse(old.inputSnapshot);requireCondition(saved.action==="checkout"&&saved.digest===digest,409,"IDEMPOTENCY_CONFLICT");requireCondition(await db.collection("orders").findOne({_id:old.orderId,...(b.userId?{ownerUserId:b.userId}:{guestProofRef:guestOrderVerifier(guestOrderTicket(b.scope,intent.secret,saved.guestOrderExpiresAt).ref,intent.secret)})},{session:s}),404,"NOT_FOUND");outcomeId=old._id;outcomeVersion=old.version.toString();return{operation:checkoutOperationView(old),unknown:false,guestTicket:b.userId?null:guestOrderTicket(b.scope,intent.secret,saved.guestOrderExpiresAt)};}
    const quote=await db.collection("operations").findOne({_id:objectId(input.quoteId),kind:"cart",scopeKey:b.scope,state:"succeeded"},{session:s});requireCondition(quote,404,"NOT_FOUND");const snapshot=JSON.parse(quote.inputSnapshot),q=snapshot.view as QuoteView;
    requireCondition(snapshot.version===1&&snapshot.action==="quote"&&q?.contextType==="cart"&&q.id===input.quoteId&&snapshot.sources,409,"QUOTE_CHANGED");requireCondition(!quote.orderId,409,"QUOTE_CONSUMED");requireCondition(new Date(q.validUntil).getTime()>Date.now(),409,"QUOTE_EXPIRED");
    const cart=await db.collection("carts").findOne({_id:objectId(q.contextId),...ownerFilter(b)},{session:s});requireCondition(cart,404,"NOT_FOUND");requireCondition(cart.state==="active",409,"QUOTE_CONSUMED");requireCondition(cart.version.toString()===q.contextVersion,412,"PRECONDITION_FAILED");requireCondition(q.method!=="cash"&&["none","eligible"].includes(q.couponOutcome),409,"COUPON_CHANGED");
    const fresh=await preview(db,b,cart,{fulfillmentMode:q.fulfillmentMode,address:q.address,method:q.method},quote._id,s);requireCondition(["none","eligible"].includes(fresh.view.couponOutcome),409,"COUPON_CHANGED");
    requireCondition(JSON.stringify(economicView(q))===JSON.stringify(economicView(fresh.view))&&JSON.stringify(sourceIdentity(snapshot.sources))===JSON.stringify(sourceIdentity(fresh.sources)),412,"QUOTE_CHANGED");
    // The server owns both clocks. Do not accept a quote that expired while rechecking sources.
    const now=new Date();requireCondition(new Date(q.validUntil)>now,409,"QUOTE_EXPIRED");
    const orderId=new ObjectId(),requestId=new ObjectId(),consentRef=`operation:${opId.toHexString()}:quote:${quote._id.toHexString()}`;
    const profile=b.userId?await db.collection("customers").findOne({userId:b.userId},{session:s}):null;requireCondition(!b.userId||profile,409,"COVERAGE_REQUIRED");
    const until=new Date(now.getTime()+checkoutRules.guestOrderHours*3600000).toISOString(),ticket=b.userId?null:guestOrderTicket(b.scope,intent.secret,until);
    const policyIds=[objectId(fresh.sources.policyId),...fresh.sources.promotions.map(p=>objectId(p.policyId))];const promotionIds=fresh.sources.promotions.map(p=>objectId(p.promotionId));
    const revision={revision:Long.ONE,lines:q.lines.map(l=>({...l,skuId:objectId(l.skuId),unitPriceVnd:Long.fromString(l.unitPriceVnd),productDiscountVnd:Long.fromString(l.productDiscountVnd),couponDiscountVnd:Long.fromString(l.couponDiscountVnd),lineNetVnd:Long.fromString(l.lineNetVnd)})),address:q.address?{recipient:contactRecord(q.address.recipient,"SIM-P09-07:self-declared-delivery"),addressText:q.address.addressText,consentRef,capturedAt:now}:null,pricing:{currency:"VND",grossVnd:Long.fromString(q.pricing.itemGrossVnd),productDiscountVnd:Long.fromString(q.pricing.productDiscountVnd),couponDiscountVnd:Long.fromString(q.pricing.couponDiscountVnd),shippingFeeVnd:Long.fromString(q.pricing.shippingVnd),otherFeeVnd:Long.ZERO,payableVnd:Long.fromString(q.pricing.totalVnd),policyIds:[...new Map(policyIds.map(x=>[x.toHexString(),x])).values()],promotionIds,consentRef,decidedAt:now},reason:"SIM-COM-1: consent đúng quote web còn hạn",operationId:opId};
    const order={...record("SIM-P09-07:order",b.userId,orderId),occurredAt:now,orderCode:`MDV-${orderId.toHexString().toUpperCase()}`,requestId,customerId:profile?._id??null,ownerUserId:b.userId,guestProofRef:ticket?guestOrderVerifier(ticket.ref,intent.secret):null,channel:"web",fulfillmentMode:q.fulfillmentMode,state:"Pending",currentRevision:Long.ONE,revisions:[revision],stageEvents:[{state:"Pending",operationId:opId,policyId:policy._id,occurredAt:now,recordedAt:now,sourceRef:"SIM-P09-07:checkout-committed"}],commercialAdjustments:[],assignedTo:null,stagePolicyId:policy._id,stageEvidenceRefs:[`operation:${opId.toHexString()}`],recognitionAt:null,recognitionPolicyId:null,recognitionRevision:null,recognitionSourceRef:null};
    await db.collection("purchaseRequests").insertOne({...record("SIM-P09-07:web-intent",b.userId,requestId),occurredAt:now,channel:"web",customerId:order.customerId,contact:revision.address?.recipient??profile?.contact??null,lines:cart.lines,outcome:"converted",outcomeReason:"Consent quote và commit request/đơn/giữ SKU/quota cùng transaction",orderId,assignedTo:null},{session:s});
    await db.collection("orders").insertOne(order,{session:s});
    for(const l of q.lines)await reserve(db,s,orderId,opId,b.userId,policy._id,l,now);await claimCoupon(db,s,b,cart,q,orderId,opId);
    const closed=await db.collection("carts").updateOne({_id:cart._id,state:"active",version:cart.version},{$set:{state:"closed"},$inc:{version:Long.ONE}},{session:s});requireCondition(closed.modifiedCount===1,412,"PRECONDITION_FAILED");
    const consumed=await db.collection("operations").updateOne({_id:quote._id,orderId:null},{$set:{orderId},$inc:{version:Long.ONE}},{session:s});requireCondition(consumed.modifiedCount===1,409,"QUOTE_CONSUMED");
    const holdExpiresAt=new Date(now.getTime()+(q.method==="cod"?checkoutRules.codHoldMinutes:checkoutRules.onlineHoldMinutes)*60000).toISOString();
    const op={...record("SIM-P09-07:checkout",b.userId,opId),occurredAt:now,scopeKey:b.scope,kind:"checkout",intentKey:intent.key,inputSnapshot:JSON.stringify({version:1,action:"checkout",digest,quoteId:input.quoteId,cartId:q.contextId,contextVersion:q.contextVersion,method:q.method,holdExpiresAt,guestOrderExpiresAt:ticket?until:null,pricingPolicyVersion:q.pricing.pricingPolicyVersion,sourceVersions:fresh.sources}),orderId,returnCaseId:null,state:"succeeded",assignedTo:null,nextAction:"Đã tạo đơn Pending và giữ SKU/lượt mã. Chưa xác nhận thu tiền hoặc giao hàng.",approval:null,evidenceRefs:["SIM-COM-1",consentRef],handoffAssessment:"before_handoff",stopResult:"not_applicable",reconcileLines:[],resultRef:`order:${orderId.toHexString()}`};
    await db.collection("operations").insertOne(op,{session:s});await audit(db,"checkout.submit","order",orderId.toHexString(),b.userId,s,opId,"applied",{reason:"SIM-COM-1: atomic web checkout",changes:[{fieldPath:"state",beforeText:null,afterText:"Pending"},{fieldPath:"consent",beforeText:null,afterText:consentRef},{fieldPath:"reservation",beforeText:null,afterText:JSON.stringify(q.lines.map(l=>({skuId:l.skuId,held:l.qty})))}]});
    return{operation:checkoutOperationView(op),unknown:false,guestTicket:ticket};
  },{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}}));}
  catch(e){if(e instanceof Error&&"hasErrorLabel" in e&&typeof e.hasErrorLabel==="function"&&e.hasErrorLabel("UnknownTransactionCommitResult"))return{operation:{id:outcomeId.toHexString(),version:outcomeVersion,kind:"checkout",state:"unknown",resultType:null,resultId:null,nextAction:"Giữ cùng ý định/key và nội dung, tra hoặc gửi lại; không đặt đơn mới."},unknown:true,guestTicket:null};throw e;}
}
export type OwnOrder = {view:"own";id:string;version:string;orderCode:string;state:string;currentRevision:string;lines:QuoteView["lines"];pricing:QuoteView["pricing"];address:QuoteView["address"];paymentSummary:"not_confirmed"|"confirmed"|"unknown";fulfillmentSummary:string;timeline:{eventType:string;occurredAt:string|null;recordedAt:string;sourceKnown:boolean;label:string}[];pendingWork:string[]};
export async function orderReader(db:Db,ctx:OrderContext,s?:ClientSession){
  if(ctx.sessionRef){const a=await resolveActor(db,ctx.sessionRef,s);requireCondition(await permits(db,a.user,"order.read_scope","own",s),403,"FORBIDDEN");return{filter:{ownerUserId:a.user._id},binding:`account:${a.user._id.toHexString()}:${a.user.authVersion}`};}
  requireCondition(ctx.guestOrderKey&&/^[a-f0-9]{64}$/.test(ctx.guestOrderKey),401,"UNAUTHENTICATED");requireCondition(await authorityAvailable(db,s),403,"FORBIDDEN");
  let valid=false;const candidates=db.collection("orders").find({ownerUserId:null,guestProofRef:ctx.guestOrderKey,sourceRef:"SIM-P09-07:order"},{session:s});try{for await(const d of candidates){const op=await db.collection("operations").findOne({kind:"checkout",orderId:d._id,state:"succeeded",sourceRef:"SIM-P09-07:checkout"},{session:s});if(op&&new Date(JSON.parse(op.inputSnapshot).guestOrderExpiresAt).getTime()>Date.now()){valid=true;break;}}}finally{await candidates.close();}requireCondition(valid,401,"UNAUTHENTICATED");
  return{filter:{ownerUserId:null,guestProofRef:ctx.guestOrderKey},binding:`guest-order:${ctx.guestOrderKey}`};
}
export async function orderOrigin(db:Db,ctx:OrderContext,d:Document,s?:ClientSession){const op=await db.collection("operations").findOne({kind:"checkout",orderId:d._id,sourceRef:"SIM-P09-07:checkout",state:"succeeded"},{session:s});requireCondition(op,409,"COVERAGE_REQUIRED");const saved=JSON.parse(op.inputSnapshot);requireCondition(saved.action==="checkout"&&saved.version===1,409,"COVERAGE_REQUIRED");if(!ctx.sessionRef)requireCondition(saved.guestOrderExpiresAt&&new Date(saved.guestOrderExpiresAt).getTime()>Date.now(),401,"UNAUTHENTICATED");return saved;}
async function ownView(db:Db,ctx:OrderContext,d:Document,metadata?:Document):Promise<OwnOrder>{
  const saved=metadata??await orderOrigin(db,ctx,d);const revision=d.revisions.find((r:Document)=>r.revision.equals(d.currentRevision));requireCondition(revision,409,"COVERAGE_REQUIRED");const p=revision.pricing;
  const paymentSummary=await orderPaymentSummary(db,d);
  return{view:"own",id:d._id.toHexString(),version:d.version.toString(),orderCode:d.orderCode,state:d.state,currentRevision:d.currentRevision.toString(),lines:(revision.lines as Document[]).map(l=>({lineId:l.lineId,skuId:l.skuId.toHexString(),skuCode:l.skuCode,productName:l.productName,sizeCode:l.sizeCode,colorCode:l.colorCode,qty:l.qty,unitPriceVnd:l.unitPriceVnd.toString(),productDiscountVnd:l.productDiscountVnd.toString(),couponDiscountVnd:l.couponDiscountVnd.toString(),lineNetVnd:l.lineNetVnd.toString()})),pricing:{itemGrossVnd:p.grossVnd.toString(),productDiscountVnd:p.productDiscountVnd.toString(),couponDiscountVnd:p.couponDiscountVnd.toString(),shippingVnd:p.shippingFeeVnd.toString(),totalVnd:p.payableVnd.toString(),pricingPolicyVersion:saved.pricingPolicyVersion},address:revision.address?{recipient:{name:revision.address.recipient.name,phone:revision.address.recipient.phone,email:revision.address.recipient.email},addressText:revision.address.addressText}:null,paymentSummary,fulfillmentSummary:d.fulfillmentMode==="delivery"?`Giao hàng · ${saved.method==="cod"?"COD chưa thu":paymentSummary==="confirmed"?"online mock đã thu":"online mock chưa xác nhận"}`:"Nhận tại cửa hàng · chưa giao",timeline:(d.stageEvents as Document[]).map(e=>({eventType:e.state,occurredAt:e.occurredAt?.toISOString()??null,recordedAt:e.recordedAt.toISOString(),sourceKnown:!!e.sourceRef,label:e.state==="Pending"?"Đã tiếp nhận đơn Pending; chưa xác nhận thu tiền hoặc giao hàng.":"Mốc theo hồ sơ nguồn của đơn."})),pendingWork:[`Giữ SKU đến mốc cần rà ${saved.holdExpiresAt}; hết hạn không tự nhả hàng/lượt mã.`,...(new Date(saved.holdExpiresAt).getTime()<=Date.now()?["Đã đến hạn rà giữ hàng. Chờ người có quyền xử lý theo nguồn, chưa tự hủy."]:[]),paymentSummary==="confirmed"?"Đã thu mô phỏng; chờ xác nhận xử lý theo quyền, chưa giao hàng.":"Chờ tiếp nhận xử lý theo quyền; thanh toán/giao hàng chưa được xác nhận đầy đủ."]};
}
export async function readOwnOrder(db:Db,ctx:OrderContext,id:string){const r=await orderReader(db,ctx);const d=await db.collection("orders").findOne({_id:objectId(id),sourceRef:"SIM-P09-07:order",...r.filter});requireCondition(d,404,"NOT_FOUND");return ownView(db,ctx,d);}
export async function listOwnOrders(db:Db,ctx:OrderContext,limit:number,after?:string){
  const r=await orderReader(db,ctx),items:OwnOrder[]=[];let last:string|null=null;const rows=db.collection("orders").find({sourceRef:"SIM-P09-07:order",...r.filter,...(after?{_id:{$lt:objectId(after)}}:{})}).sort({_id:-1});
  try{for await(const d of rows){let metadata;try{metadata=await orderOrigin(db,ctx,d);}catch(e){if(!ctx.sessionRef&&e instanceof Error&&"status"in e&&e.status===401)continue;throw e;}if(items.length===limit)return{items,after:last};items.push(await ownView(db,ctx,d,metadata));last=d._id.toHexString();}}finally{await rows.close();}return{items,after:null};
}
export async function readCheckoutOperation(db:Db,ctx:OrderContext,id:string){
  let b:Buyer|null=null,proofReady=false;let denied:AccountError|undefined;
  if(ctx.sessionRef){b=await checkoutBuyer(db,ctx);await checkoutPolicy(db);}
  else{
    if(ctx.guestKey)try{b=await checkoutBuyer(db,ctx);await checkoutPolicy(db);}catch(e){b=null;if(e instanceof AccountError&&[401,403,409].includes(e.status))denied=e;else throw e;}
    if(ctx.guestOrderKey)try{await orderReader(db,{guestOrderKey:ctx.guestOrderKey});proofReady=true;}catch(e){if(e instanceof AccountError&&[401,403].includes(e.status))denied??=e;else throw e;}
    if(!b&&!proofReady)throw denied??new AccountError(401,"UNAUTHENTICATED");
  }
  const op=await db.collection("operations").findOne({_id:objectId(id),kind:"checkout",sourceRef:"SIM-P09-07:checkout",...(ctx.sessionRef&&b?{scopeKey:b.scope}:{})});requireCondition(op,404,"NOT_FOUND");
  if(!b||op.scopeKey!==b.scope){requireCondition(proofReady,404,"NOT_FOUND");await readOwnOrder(db,{guestOrderKey:ctx.guestOrderKey},op.orderId.toHexString());}
  return checkoutOperationView(op);
}
export type CheckoutOperation = ReturnType<typeof checkoutOperationView>;
export type CheckoutInput = z.infer<typeof checkoutInput>;
