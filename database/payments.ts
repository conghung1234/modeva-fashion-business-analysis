import { createHmac,timingSafeEqual } from "node:crypto";
import { Long,ObjectId,type Db,type Document,type ClientSession,type MongoClient } from "mongodb";
import { AccountError,parseInput,requireCondition } from "./account-input";
import { objectId } from "./account-service";
import { orderReader,orderOrigin,type OrderContext } from "./checkout";
import { resolveActor } from "./account-auth";
import { permits,fence,record,audit } from "./account-policy";
import { paymentPolicy } from "./payment-policy";
import { paymentInput,mockPaymentEventInput } from "./payment-input";
import { paymentView } from "./payment-ledger";
const tx={readConcern:{level:"snapshot" as const},writeConcern:{w:"majority" as const}};
const digest=(x:unknown,secret:string)=>createHmac("sha256",secret).update(JSON.stringify(x)).digest("hex");
const unknownCommit=(e:unknown)=>e instanceof Error&&"hasErrorLabel"in e&&typeof e.hasErrorLabel==="function"&&e.hasErrorLabel("UnknownTransactionCommitResult");
export function mockPaymentCredential(){const value=process.env.MODEVA_MOCK_PAYMENT_BEARER;requireCondition(value&&/^[A-Za-z0-9_-]{48,200}$/.test(value),503,"ADAPTER_UNAVAILABLE");return value;}
export function authorizeMockPayment(authorization:string|null,audience:string|null){const value=mockPaymentCredential(),raw=authorization?.startsWith("Bearer ")?authorization.slice(7):"";requireCondition(audience==="modeva.mock-payments"&&Buffer.byteLength(raw)===Buffer.byteLength(value)&&timingSafeEqual(Buffer.from(raw),Buffer.from(value)),401,"UNAUTHENTICATED");}
async function owned(db:Db,ctx:OrderContext,id:string,s?:ClientSession,start=false){
  const r=await orderReader(db,ctx,s);if(start&&ctx.sessionRef){const a=await resolveActor(db,ctx.sessionRef,s);requireCondition(await permits(db,a.user,"payment.start_online_mock","own",s),403,"FORBIDDEN");}
  if(start)await paymentPolicy(db,s);
  const order=await db.collection("orders").findOne({_id:objectId(id),sourceRef:"SIM-P09-07:order",...r.filter},{session:s});requireCondition(order,404,"NOT_FOUND");const origin=await orderOrigin(db,ctx,order,s);return{order,origin,scope:`online:${order._id.toHexString()}`};
}
export function paymentOperationView(o:Document){return{id:o._id.toHexString() as string,version:o.version.toString() as string,kind:"capture" as const,state:o.state as string,resultType:"payment",resultId:(o.resultRef as string).slice(8),nextAction:o.nextAction as string};}
export async function readPayment(db:Db,ctx:OrderContext,id:string){await orderReader(db,ctx);const p=await db.collection("payments").findOne({_id:objectId(id),sourceRef:{$in:["SIM-P09-08:payment","SIM-P09-13:obligation"]}});requireCondition(p,404,"NOT_FOUND");await owned(db,ctx,p.orderId.toHexString());return paymentView(db,p);}
export async function readPaymentOperation(db:Db,ctx:OrderContext,id:string){await orderReader(db,ctx);const op=await db.collection("operations").findOne({_id:objectId(id),kind:"capture",sourceRef:"SIM-P09-08:capture"});requireCondition(op,404,"NOT_FOUND");await owned(db,ctx,op.orderId.toHexString(),undefined,true);return paymentOperationView(op);}
export async function paymentPanel(db:Db,ctx:OrderContext,id:string){const{order,origin}=await owned(db,ctx,id);const p=await db.collection("payments").find({orderId:order._id}).sort({_id:-1}).limit(1).next();return{method:origin.method as string,payment:p?await paymentView(db,p):null};}
export async function startOnlinePayment(client:MongoClient,db:Db,ctx:OrderContext,intent:{orderId:string;key:string;expected:string|null;input:unknown;secret:string}){
  const input=parseInput(paymentInput,intent.input),hash=digest({orderId:intent.orderId,input},intent.secret),opId=new ObjectId();
  let op:Document;let outcomeId=opId,outcomeVersion="1";
  try{op=(await client.withSession(s=>s.withTransaction(async()=>{
    await fence(db,s);const{order,origin,scope}=await owned(db,ctx,intent.orderId,s,true);
    const old=await db.collection("operations").findOne({kind:"capture",scopeKey:scope,intentKey:intent.key},{session:s});if(old){requireCondition(JSON.parse(old.inputSnapshot).digest===hash,409,"IDEMPOTENCY_CONFLICT");outcomeId=old._id;outcomeVersion=old.version.toString();return old;}
    requireCondition(intent.expected,428,"PRECONDITION_REQUIRED");requireCondition(order.version.toString()===intent.expected,412,"PRECONDITION_FAILED");requireCondition(order.state==="Pending"&&order.channel==="web"&&origin.method==="online_mock",409,"PAYMENT_NOT_ALLOWED");
    requireCondition(!await db.collection("operations").findOne({orderId:order._id,sourceRef:"SIM-P09-15:request",state:{$ne:"rejected"}},{session:s}),409,"CANCELLATION_PENDING");
    requireCondition(!await db.collection("operations").findOne({orderId:order._id,sourceRef:"SIM-P06:momo-customer-report"},{session:s}),409,"PAYMENT_INTENT_EXISTS");
    const previous=await db.collection("payments").find({orderId:order._id},{session:s}).toArray();for(const p of previous){const v=await paymentView(db,p,s);requireCondition(v.status==="failed"&&v.capturedVnd==="0",409,"PAYMENT_INTENT_EXISTS");}
    const revision=order.revisions.find((r:Document)=>r.revision.equals(order.currentRevision));requireCondition(revision?.pricing.consentRef&&BigInt(revision.pricing.payableVnd.toString())>0n,409,"COVERAGE_REQUIRED");
    const held=await db.collection("stockReservations").find({orderId:order._id,orderRevision:order.currentRevision},{session:s}).toArray();requireCondition(held.length===revision.lines.length&&revision.lines.every((l:Document)=>held.some(r=>r.lineId===l.lineId&&r.skuId.equals(l.skuId)&&r.held===l.qty&&r.issued===0&&r.released===0)),409,"COVERAGE_REQUIRED");
    // Fail before creating an intent when adapter configuration is absent. No external dispatch in this transaction.
    mockPaymentCredential();const id=new ObjectId(),p={...record("SIM-P09-08:payment",order.ownerUserId,id),orderId:order._id,method:"online_mock",requestedVnd:revision.pricing.payableVnd,sourceState:"pending",internalState:"pending",captureConfirmedVnd:Long.ZERO,refundConfirmedVnd:Long.ZERO,refundPendingVnd:Long.ZERO,cashTenderedVnd:null,cashChangeVnd:null,operationId:opId,coverage:"unknown"};
    const operation={...record("SIM-P09-08:capture",order.ownerUserId,opId),scopeKey:scope,kind:"capture",intentKey:intent.key,inputSnapshot:JSON.stringify({version:1,action:"online-payment",digest:hash,scenarioKey:input.scenarioKey,orderRevision:order.currentRevision.toString(),requestedVnd:p.requestedVnd.toString(),paymentId:id.toHexString(),ingress:[]}),orderId:order._id,returnCaseId:null,state:"requested",assignedTo:null,nextAction:"Đã lưu ý định; chờ nguồn mock và ghi sổ. Giữ cùng ý định khi chưa rõ.",approval:null,evidenceRefs:["SIM-COM-06"],handoffAssessment:"before_handoff",stopResult:"not_applicable",reconcileLines:[],resultRef:`payment:${id.toHexString()}`};
    await db.collection("payments").insertOne(p,{session:s});await db.collection("operations").insertOne(operation,{session:s});await db.collection("orders").updateOne({_id:order._id,version:order.version},{$inc:{version:Long.ONE}},{session:s});await audit(db,"payment.start_online_mock","payment",id.toHexString(),order.ownerUserId,s,opId);return operation;
  },tx)))!;}catch(e){if(unknownCommit(e))return{id:outcomeId.toHexString(),version:outcomeVersion,kind:"capture",state:"unknown",resultType:null,resultId:null,nextAction:"Kết quả lưu ý định chưa rõ. Gửi lại cùng key và nội dung, không tạo ý định mới."};throw e;}
  // The persisted intent is the only adapter input. Replaying a known terminal intent has no dispatch.
  if(!["succeeded","rejected","needs_review"].includes(op.state))try{await dispatchMockPayment(client,db,op._id.toHexString());}catch{/* Durable intent remains unresolved. Never turn a timeout/posting fault into permission for a new capture. */}
  const current=await readPaymentOperation(db,ctx,op._id.toHexString());return current;
}

// Only server code calls this adapter; HTTP ingress separately requires its own audience-bound bearer.
export async function dispatchMockPayment(client:MongoClient,db:Db,id:string){
  mockPaymentCredential();const op=await db.collection("operations").findOne({_id:objectId(id),kind:"capture",sourceRef:"SIM-P09-08:capture"});requireCondition(op,404,"NOT_FOUND");const saved=JSON.parse(op.inputSnapshot);
  const observed=await db.collection("moneyEvents").findOne({operationId:op._id,recordType:"source_receipt",sourceResult:"unknown"});
  const scenarioEventRef=saved.scenarioKey==="SIM-PAY-FAIL"?"no-effect":saved.scenarioKey==="SIM-PAY-UNKNOWN"?"unknown":saved.scenarioKey==="SIM-PAY-LATE"&&!observed?"unknown":"capture";
  return ingestMockPayment(client,db,{sourceKind:"payment",intentOperationId:id,scenarioEventRef,sourceEventRef:`${id}:${scenarioEventRef}`,occurredAt:null},`dispatch-${scenarioEventRef}`);
}
export async function ingestMockPayment(client:MongoClient,db:Db,raw:unknown,key:string){
  const input=parseInput(mockPaymentEventInput,raw);let receiptId:ObjectId|null=null;
  await client.withSession(s=>s.withTransaction(async()=>{
    await fence(db,s);await paymentPolicy(db,s);const op=await db.collection("operations").findOne({_id:objectId(input.intentOperationId),kind:"capture",sourceRef:"SIM-P09-08:capture"},{session:s});requireCondition(op,404,"NOT_FOUND");const saved=JSON.parse(op.inputSnapshot),p=await db.collection("payments").findOne({_id:objectId(saved.paymentId),operationId:op._id},{session:s});requireCondition(p,409,"COVERAGE_REQUIRED");
    // Fixture lookup, never caller-provided amount/result/economic identity. extra-capture models a distinct real economic effect.
    const allowed:Record<string,string[]>={"SIM-PAY-SUCCESS":["capture","capture-alias","extra-capture"],"SIM-PAY-FAIL":["no-effect"],"SIM-PAY-UNKNOWN":["unknown"],"SIM-PAY-LATE":["unknown","capture","capture-alias"]};requireCondition(allowed[saved.scenarioKey]?.includes(input.scenarioEventRef),409,"SOURCE_CONFLICT");
    const result=input.scenarioEventRef==="no-effect"?"failed":input.scenarioEventRef==="unknown"?"unknown":"confirmed",effect=`${op._id.toHexString()}:${input.scenarioEventRef==="extra-capture"?"extra":"primary"}`,economicKey=`SIM-MOCK-PAY:${effect}`;
    const payload=JSON.stringify({...input,result,currency:"VND",amountVnd:saved.requestedVnd,effect});const hash=digest(input,"SIM-P09-08-ingress-dictionary-v1");const keys=saved.ingress as {key:string;digest:string}[];const previous=keys.find(x=>x.key===key);requireCondition(!previous||previous.digest===hash,409,"IDEMPOTENCY_CONFLICT");
    const source={sourceSystem:"SIM-MOCK-PAY",eventType:"capture",eventRef:input.sourceEventRef,effectRef:effect,sourcePayload:payload};const old=await db.collection("moneyEvents").findOne({"source.sourceSystem":source.sourceSystem,"source.eventType":source.eventType,"source.eventRef":source.eventRef},{session:s});
    requireCondition(!old||old.source.sourcePayload===payload,409,"SOURCE_CONFLICT");
    if(!previous){requireCondition(keys.length<200,409,"INGRESS_LIMIT");keys.push({key,digest:hash});}
    let pendingSource=false;
    if(old)receiptId=old._id;else{const event={...record("SIM-P09-08:source"),occurredAt:input.occurredAt?new Date(input.occurredAt):null,paymentId:p._id,refundId:null,operationId:op._id,recordType:"source_receipt",economicKey,effectType:"capture",source,amountVnd:p.requestedVnd,direction:"memo",sourceResult:result,basedOnEventId:null};await db.collection("moneyEvents").insertOne(event,{session:s});receiptId=event._id;
      // A delayed unknown receipt cannot downgrade an already posted capture or a definitive no-effect result.
      const posted=await db.collection("moneyEvents").findOne({recordType:"posting",economicKey,effectType:"capture"},{session:s});if(!posted&&(result==="confirmed"||!["confirmed","failed"].includes(p.sourceState))){pendingSource=true;await db.collection("payments").updateOne({_id:p._id},{$set:{sourceState:result,internalState:"posting_unknown",coverage:"unknown"},$inc:{version:Long.ONE}},{session:s});}
      await audit(db,"payment.ingest_mock","payment",p._id.toHexString(),null,s,op._id);
    }
    await db.collection("operations").updateOne({_id:op._id},{$set:{inputSnapshot:JSON.stringify(saved),...(pendingSource||!["succeeded","rejected","needs_review"].includes(op.state)?{state:"unknown",nextAction:"Nguồn đã tiếp nhận; chờ ghi sổ/đối soát cùng ý định."}:{})},$inc:{version:Long.ONE}},{session:s});
  },tx));
  // Source receipt commits independently. If this transaction fails, confirmed source remains posting_unknown.
  await postMockReceipt(client,db,receiptId!);
  const op=(await db.collection("operations").findOne({_id:objectId(input.intentOperationId)}))!;return paymentOperationView(op);
}
async function postMockReceipt(client:MongoClient,db:Db,id:ObjectId){
  await client.withSession(s=>s.withTransaction(async()=>{
    await fence(db,s);await paymentPolicy(db,s);const e=(await db.collection("moneyEvents").findOne({_id:id,recordType:"source_receipt",sourceRef:"SIM-P09-08:source"},{session:s}))!,p=(await db.collection("payments").findOne({_id:e.paymentId},{session:s}))!,op=(await db.collection("operations").findOne({_id:p.operationId},{session:s}))!,order=(await db.collection("orders").findOne({_id:p.orderId},{session:s}))!,saved=JSON.parse(op.inputSnapshot);
    if(e.sourceResult==="unknown")return;
    if(e.sourceResult==="failed"){requireCondition(p.captureConfirmedVnd.equals(Long.ZERO)&&p.sourceState!=="confirmed",409,"SOURCE_CONFLICT");if(op.state==="rejected")return;await db.collection("payments").updateOne({_id:p._id},{$set:{sourceState:"failed",internalState:"posted",coverage:"known"},$inc:{version:Long.ONE}},{session:s});await db.collection("operations").updateOne({_id:op._id},{$set:{state:"rejected",nextAction:"Nguồn mock xác nhận không thu; có thể tải lại đơn và tạo ý định mới."},$inc:{version:Long.ONE}},{session:s});}
    else{
      const old=await db.collection("moneyEvents").findOne({recordType:"posting",economicKey:e.economicKey,effectType:"capture"},{session:s});if(old)return;
      requireCondition(p.requestedVnd.toString()===saved.requestedVnd&&e.amountVnd.equals(p.requestedVnd),409,"SOURCE_CONFLICT");
      const prior=await db.collection("moneyEvents").find({paymentId:p._id,recordType:"posting",effectType:"capture"},{session:s}).toArray();requireCondition(prior.every(r=>r.effectType==="capture"&&r.direction==="in"&&r.sourceResult==="confirmed")&&prior.reduce((n,r)=>n+BigInt(r.amountVnd.toString()),0n)===BigInt(p.captureConfirmedVnd.toString()),409,"COVERAGE_REQUIRED");
      requireCondition(BigInt(p.captureConfirmedVnd.toString())+BigInt(e.amountVnd.toString())<=9223372036854775807n,409,"COVERAGE_REQUIRED");
      const total=p.captureConfirmedVnd.add(e.amountVnd),review=order.state!=="Pending"||order.currentRevision.toString()!==saved.orderRevision||!total.equals(p.requestedVnd)||op.state==="needs_review";
      await db.collection("moneyEvents").insertOne({...record("SIM-P09-08:posting"),occurredAt:e.occurredAt,paymentId:p._id,refundId:null,operationId:op._id,recordType:"posting",economicKey:e.economicKey,effectType:"capture",source:{sourceSystem:"MODEVA-INTERNAL",eventType:"capture-posting",eventRef:e.economicKey,effectRef:e.source.effectRef,sourcePayload:JSON.stringify({receiptId:e._id.toHexString(),currency:"VND",amountVnd:e.amountVnd.toString()})},amountVnd:e.amountVnd,direction:"in",sourceResult:"confirmed",basedOnEventId:e._id},{session:s});
      await db.collection("payments").updateOne({_id:p._id},{$set:{captureConfirmedVnd:total,sourceState:"confirmed",internalState:review?"reconciliation_required":"posted",coverage:"known"},$inc:{version:Long.ONE}},{session:s});await db.collection("operations").updateOne({_id:op._id},{$set:{state:review?"needs_review":"succeeded",nextAction:review?"Có khoản thu mô phỏng cần đối soát nghĩa vụ. Không hồi sinh đơn, tự hoàn hoặc thay đổi kho.":"Đã thu và ghi sổ mô phỏng. Đơn vẫn Pending, chờ xác nhận xử lý."},$inc:{version:Long.ONE}},{session:s});
    }
    await db.collection("orders").updateOne({_id:order._id},{$inc:{version:Long.ONE}},{session:s});await audit(db,"payment.post_mock","payment",p._id.toHexString(),null,s,op._id);
  },tx));
}
export { AccountError };
