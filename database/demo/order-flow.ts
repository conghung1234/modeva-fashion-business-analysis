import {ObjectId,type Db,type Document,type MongoClient} from "mongodb";
import {startSession} from "../account-auth";
import {writeCart,type CartView,type QuoteView} from "../cart";
import {submitCheckout,type OrderContext} from "../checkout";
import {startOnlinePayment} from "../payments";
import {writeOrderWork} from "../order-work";
import {writeFulfillment,registerPhysicalSource,readPackingOrder} from "../fulfillment";
import {ingestMockShipment} from "../delivery";
import {writeCod} from "../cod-work";
import {registerCodSource,codObligation} from "../cod-records";
import {writeCompletion} from "../completion";
import {requestCancellation,assessCancellation,restoreCancellationQuota} from "../cancellation";
import {registerCancellationEvidence} from "../cancellation-records";
import {requestReturn,chooseReturn,registerReturnSource,assessReturn} from "../returns";
import {writeReturnStock} from "../return-stock";
import {requestRefund,proposeRefund,decideRefund,executeRefund,registerRefundSource,ingestMockRefund} from "../refunds";
import {DemoJournal,type DemoLease} from "./journal";
import type {DemoOrderPlan} from "./plan";
import type {DemoReceipt} from "./receipt";
import type {StockPlan} from "./bootstrap";
export type SeedOrderResult={key:string;orderId:string;customerId:string;ownerUserId:string;skuId:string;qty:number;state:string;at:string;caseId:string|null;choiceOperationId:string|null;refundId:string|null;replacementFor:string|null};
type Intent<A extends string=string>={action:A;target:string;input:unknown;expected:string|null;key:string;secret:string};
export async function seedDemoOrder(client:MongoClient,db:Db,r:DemoReceipt,lease:DemoLease,setTime:(at:string)=>void,plan:DemoOrderPlan,stock:StockPlan,promotions:string[],original?:SeedOrderResult):Promise<SeedOrderResult>{
 const journal=await DemoJournal.open(lease,plan.sequence+1,plan.at,setTime);
 if(journal.finished)return journal.finished as SeedOrderResult;
 const cache=new Map<string,string>();
 const ref=async(role:string)=>{let value=cache.get(role);if(!value){const email=role==="customer"?(plan.customer===0?"customer@modeva.test":`demo${String(plan.customer).padStart(3,"0")}@modeva.test`):`${role}@modeva.test`,credential=r.accounts.find(c=>c.email===email)!;value=(await startSession(client,db,{loginEmail:email,password:credential.password})).ref;cache.set(role,value);}return value;};
 const ctx=async(role="customer"):Promise<OrderContext>=>({sessionRef:await ref(role)});
 const get=async(collection:string,id:string)=>{const value=await db.collection(collection).findOne({_id:new ObjectId(id)});if(!value)throw new Error("DEMO_SOURCE_RECORD_MISSING");return value;};
 const command=async<A extends string,T>(label:string,action:A,target:string,input:unknown|(()=>unknown|Promise<unknown>),collection:string|null,execute:(a:Intent<A>)=>Promise<T>)=>journal.step(label,async():Promise<Intent<A>>=>({action,target,input:typeof input==="function"?await input():input,expected:collection?(await get(collection,target)).version.toString():null,key:`${plan.key}-${label}`,secret:""}),a=>execute({...a,secret:r.secret}));
 let skuId=stock.normal[(plan.sequence*7)%stock.normal.length];if(original&&skuId===original.skuId)skuId=stock.normal[(plan.sequence*7+1)%stock.normal.length];
 const cartCreate=await command("cart-create","create","new",{},null,async a=>writeCart(client,db,await ctx(),a));let cart=cartCreate.view as CartView;
 cart=(await command("cart-lines","lines",cart.id,{lines:[{skuId,qty:plan.qty}]},"carts",async a=>writeCart(client,db,await ctx(),a))).view as CartView;
 cart=(await command("cart-coupon","coupon",cart.id,{couponCode:plan.coupon===null?null:promotions[plan.coupon]},"carts",async a=>writeCart(client,db,await ctx(),a))).view as CartView;
 const quote=(await command("quote","quote",cart.id,{fulfillmentMode:plan.mode,address:plan.mode==="delivery"?{recipient:{name:`Khách mô phỏng ${plan.customer+1}`,phone:`000000${String(plan.customer+1).padStart(4,"0")}`,email:null},addressText:`Địa chỉ mô phỏng ${plan.customer+1}, không phải địa chỉ giao hàng thật`}:null,method:plan.method},"carts",async a=>writeCart(client,db,await ctx(),a))).view as QuoteView;
 const checkout=await command("checkout","checkout","new",{quoteId:quote.id,consent:true},null,async a=>submitCheckout(client,db,await ctx(),{key:a.key,input:a.input,secret:r.secret}));
 const orderId=checkout.operation.resultId!,sales=plan.sequence%2?"sales":"sales2";
 const result=async(caseId:string|null=null,choiceOperationId:string|null=null,refundId:string|null=null):Promise<SeedOrderResult>=>{const o=await get("orders",orderId);if(o.state!==plan.state)throw new Error("DEMO_ORDER_STATE_MISMATCH");return{key:plan.key,orderId,ownerUserId:o.ownerUserId.toHexString(),customerId:o.customerId.toHexString(),skuId,qty:plan.qty,state:o.state,at:plan.at,caseId,choiceOperationId,refundId,replacementFor:plan.replacementFor};};
 const finish=async(caseId:string|null=null,choice:string|null=null,refund:string|null=null)=>{const value=await result(caseId,choice,refund);await journal.finish(value);return value;};
 if(plan.state==="Pending")return finish();
 if(plan.state==="Cancelled"){
  const requested=await command("cancel-request","",orderId,{reason:"SIM customer cancellation before physical handoff"},"orders",async a=>requestCancellation(client,db,await ctx(),a));
  const source=await journal.step("cancel-source",async()=>({cancellationOperationId:requested.id,expectedOrderVersion:(await get("orders",orderId)).version.toString(),evidenceRef:`SIM-${plan.key}-CUSTODY`,assessment:"before_handoff",stopResult:"not_applicable",occurredAt:new Date().toISOString()}),a=>registerCancellationEvidence(client,db,a));
  await command("cancel-assess","",requested.id,{reason:"SIM independently established custody and unpaid source",handoffEvidenceRefs:[source.evidenceRef]},"operations",async a=>assessCancellation(client,db,await ref("manager"),a));
  if(plan.coupon!==null){const usage=(await db.collection("couponUsages").findOne({orderId:new ObjectId(orderId)}))!;await command("restore-quota","",usage.promotionId.toHexString(),{cancellationOperationId:requested.id,reason:"SIM explicit known-unpaid quota restoration"},"promotions",async a=>restoreCancellationQuota(client,db,await ref("manager"),a));}
  return finish();
 }
 if(plan.method==="online_mock")await command("pay","",orderId,{scenarioKey:"SIM-PAY-SUCCESS"},"orders",async a=>startOnlinePayment(client,db,await ctx(),{orderId,key:a.key,expected:a.expected,input:a.input,secret:r.secret}));
 const order=await get("orders",orderId),receiver=(await db.collection("users").findOne({loginKey:`${sales}@modeva.test`}))!;
 await command("assign","handoff",order.requestId.toHexString(),{receiverUserId:receiver._id.toHexString(),nextAction:"SIM verify and process this assigned order",reason:"SIM sourced staff assignment"},"purchaseRequests",async a=>writeOrderWork(client,db,await ref("manager"),a));
 await command("confirm","confirm",orderId,{reason:"SIM current quote consent and source confirmed"},"orders",async a=>writeOrderWork(client,db,await ref(sales),a));
 if(plan.state==="Confirmed")return finish();
 await command("process","process",orderId,{reason:"SIM assigned order ready for packing"},"orders",async a=>writeOrderWork(client,db,await ref(sales),a));
 if(plan.state==="Processing")return finish();
 await command("pack","pack",orderId,async()=>({lines:(await readPackingOrder(db,await ref(sales),orderId)).lines,evidenceRef:`SIM-${plan.key}-PACK`,occurredAt:null,reason:"SIM counted and packed exact SKU quantities"}),"orders",async a=>writeFulfillment(client,db,await ref(sales),a));
 const physical=await journal.step("physical-source",async()=>({orderId,expected:(await get("orders",orderId)).version.toString(),evidenceRef:`SIM-${plan.key}-PHYSICAL`,occurredAt:new Date().toISOString(),kind:"physical",reason:"SIM independent physical handoff source"}),async a=>{await registerPhysicalSource(client,db,a);return{handoffEvidenceRef:a.evidenceRef,occurredAt:a.occurredAt,reason:"SIM handoff according to original physical source"};});
 await command("handoff","physical",orderId,physical,"orders",async a=>writeFulfillment(client,db,await ref(sales),a));
 if(plan.state==="Shipping")return finish();
 if(plan.mode==="delivery")await journal.step("delivered-source",async()=>({sourceKind:"shipment",intentOperationId:(await db.collection("operations").findOne({orderId:new ObjectId(orderId),sourceRef:"SIM-P09-10:fulfillment",intentKey:`${plan.key}-handoff`}))!._id.toHexString(),scenarioEventRef:"delivered",sourceEventRef:`SIM-${plan.key}-DELIVERED`,occurredAt:new Date().toISOString()}),a=>ingestMockShipment(client,db,a,`${plan.key}-DELIVERY`));
 if(plan.method==="cod"){
  const payment=(await db.collection("payments").findOne({orderId:new ObjectId(orderId),sourceRef:codObligation}))!,sourceEventIds:string[]=[];
  for(const kind of(plan.state==="Delivered"?["cod_collected"]:["cod_collected","cod_settled"])as("cod_collected"|"cod_settled")[]){
   const source=await journal.step(kind,()=>({paymentId:payment._id.toHexString(),sourceReceiptRef:`SIM-${plan.key}-${kind}`,economicRef:`SIM-ECON-${plan.key}-${kind}`,kind,grossVnd:payment.requestedVnd.toString(),feeVnd:kind==="cod_settled"?"25000":"0",netVnd:(BigInt(payment.requestedVnd.toString())-(kind==="cod_settled"?25000n:0n)).toString(),occurredAt:new Date().toISOString()}),async a=>{await registerCodSource(client,db,a);const{economicRef:ignored,kind:unused,...input}=a;void ignored;void unused;return input;});
   await command(`${kind}-evidence`,"evidence","new",{...source,reason:"SIM independent carrier collection/settlement statement"},null,async a=>writeCod(client,db,await ref(sales),a));
   const receipt=(await db.collection("moneyEvents").findOne({paymentId:payment._id,"source.eventRef":source.sourceReceiptRef,recordType:"source_receipt"}))!;sourceEventIds.push(receipt._id.toHexString());
  }
  await command("cod-reconcile","reconcile","new",{paymentId:payment._id.toHexString(),sourceEventIds,reason:"SIM explicit COD reconciliation"},null,async a=>writeCod(client,db,await ref(sales),a));
 }
 if(plan.state==="Delivered")return finish();
 if(plan.state==="Completed"){await command("complete","",orderId,{reason:"SIM sourced delivery recognition payment and pending-work checked"},"orders",async a=>writeCompletion(client,db,await ref("manager"),a));return finish();}
 const replacement=plan.slot===48;
 const returned=await command("return-request","",orderId,{lines:[{orderLineId:skuId,qty:plan.qty}],reason:replacement?"change_of_mind":"damaged",note:"SIM customer after-delivery request",requestedResolution:replacement?"replacement_proposed":"return_refund"},"orders",async a=>requestReturn(client,db,await ctx(),a));
 const caseId=(returned.view as Document).id as string;let choiceOperationId:string|null=null;
 if(replacement){const choice=await command("return-choice","",caseId,{requestedResolution:"return_refund",consent:true},"returnCases",async a=>chooseReturn(client,db,await ctx(),a));choiceOperationId=choice.operation.id;}
 const observation=await journal.step("return-source",()=>({caseId,sourceReceiptKey:`SIM-${plan.key}-RETURN`,physicalReceiptRef:`SIM-${plan.key}-RECEIVED`,occurredAt:new Date().toISOString(),finding:replacement?"consistent":"merchant_fault",lines:[{returnLineId:skuId,skuId,receivedQty:plan.qty,goodQty:replacement?plan.qty:0,quarantineQty:replacement?0:plan.qty,inspectionRef:`SIM-${plan.key}-INSPECT`}]}),async a=>({...await registerReturnSource(client,db,a),input:a}));
 const received=await command("return-document","create","new",{reference:`SIM-${plan.key}-RETURN-DOC`,returnCaseId:caseId,sourceReceiptKey:observation.input.sourceReceiptKey,lines:[{lineId:skuId,returnLineId:skuId,skuId,expectedQty:plan.qty}],reason:"SIM physical return document"},null,async a=>writeReturnStock(client,db,await ctx("warehouse"),a)),receiptId=(received.view as Document).id as string;
 await command("return-count","count",receiptId,{physicalReceiptRef:observation.input.physicalReceiptRef,occurredAt:observation.input.occurredAt,lines:[{lineId:skuId,receivedQty:plan.qty}],reason:"SIM counted returned goods"},"stockDocuments",async a=>writeReturnStock(client,db,await ctx("warehouse"),a));
 await command("return-accept","accept",receiptId,{lines:[{lineId:skuId,goodQty:observation.input.lines[0].goodQty,quarantineQty:observation.input.lines[0].quarantineQty,inspectionRef:observation.input.lines[0].inspectionRef}],reason:"SIM inspected physical return"},"stockDocuments",async a=>writeReturnStock(client,db,await ctx("warehouse"),a));
 await command("return-assess","",caseId,{decision:"eligible",policyVersion:"SIM-COM-1",evidenceRefs:[observation.evidenceRef],reason:"SIM independent Manager eligibility assessment"},"returnCases",async a=>assessReturn(client,db,await ctx("manager"),a));
 const payment=(await db.collection("payments").findOne({orderId:new ObjectId(orderId)}))!,amount=payment.requestedVnd.toString();
 const asked=await command("refund-request","",caseId,{paymentId:payment._id.toHexString(),amountVnd:amount,reason:"SIM full original paid entitlement"},"returnCases",async a=>requestRefund(client,db,await ctx(),a));
 const proposed=await command("refund-propose","","new",{sourceRequestOperationId:asked.operation.id,paymentId:payment._id.toHexString(),returnCaseId:caseId,amountVnd:amount,reason:"SIM assigned Sales maker proposal"},null,async a=>proposeRefund(client,db,await ctx(sales),a)),refundId=(proposed.view as Document).id as string;
 await command("refund-approve","",refundId,{decision:"approved",reason:"SIM independent Manager checker"},"refunds",async a=>decideRefund(client,db,await ctx("manager"),a));
 await command("refund-execute","",refundId,{reason:"SIM execute approved original intent"},"refunds",async a=>executeRefund(client,db,await ctx("manager"),a));
 const proof=await journal.step("refund-source",()=>({refundId,evidenceRef:`SIM-${plan.key}-REFUND-STATEMENT`,economicRef:`SIM-${plan.key}-REFUND-EFFECT`,result:"confirmed",occurredAt:new Date().toISOString()}),async a=>({...await registerRefundSource(client,db,a),occurredAt:a.occurredAt}));
 await journal.step("refund-post-v2",async()=>({sourceKind:"refund",intentOperationId:(await get("refunds",refundId)).operationId.toHexString(),scenarioEventRef:proof.sourceId,sourceEventRef:`SIM-${plan.key}-REFUND-CALLBACK`,occurredAt:JSON.parse((await get("operations",proof.sourceId)).inputSnapshot).input.occurredAt}),a=>ingestMockRefund(client,db,a,`${plan.key}-REFUND-POST`));
 return finish(caseId,choiceOperationId,refundId);
}
