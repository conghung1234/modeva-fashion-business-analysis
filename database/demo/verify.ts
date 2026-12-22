import {BSON,type Db,type Document} from "mongodb";
import {createHash} from "node:crypto";
import {existsSync,mkdirSync,readFileSync,writeFileSync} from "node:fs";
import path from "node:path";
import {verifyShowcase,requireShowcaseOwner} from "../showcase";
import {demoPlan,expectedStates,demoVersion} from "./plan";
import {checkpointSource,runId,keyHash} from "./journal";
import type {DemoReceipt} from "./receipt";
import type {SeedOrderResult} from "./order-flow";
import {schemaPolicyKey,storeId} from "../common";
import {authorityKey} from "../account-policy";
import {pricingKey} from "../pricing";
import {checkoutPolicyKey} from "../checkout-policy";
import {paymentPolicyKey} from "../payment-policy";
import {orderWorkPolicyKey} from "../order-work-policy";
import {fulfillmentPolicyKey} from "../fulfillment-policy";
import {deliveryPolicyKey} from "../delivery-policy";
import {codPolicyKey} from "../cod-policy";
import {completionPolicyKey} from "../completion-policy";
import {cancellationPolicyKey} from "../cancellation-policy";
import {afterPolicyKey} from "../aftersales-policy";

function assert(condition:unknown,code:string):asserts condition{if(!condition)throw new Error(code);}
const hash=(value:string)=>createHash("sha256").update(value).digest("hex");
const id=(value:unknown)=>String(value);
const amount=(value:unknown)=>BigInt(String(value));
const collections=["categories","products","skus","customers","users","promotions","orders","returnCases","payments","refunds","stockDocuments","inventory","stockMovements","stockReservations","purchaseRequests","couponUsages","moneyEvents","operations","carts"];
export async function demoFingerprint(db:Db){
 const hashes:Record<string,string>={};
 for(const name of [...collections,"policies"]){const rows=await db.collection(name).find(name==="policies"?{sourceRef:{$ne:checkpointSource}}:{}).sort({_id:1}).toArray();hashes[name]=hash(BSON.EJSON.stringify(rows,{relaxed:false}));}
 return hash(JSON.stringify(hashes));
}
export type DemoReview={evidenceType:"simulated";fixtureId:string;orderId:string;customerId:string;productId:string;skuId:string;rating:number;body:string;occurredAt:string};
export function reviewFixtures(results:SeedOrderResult[],orders:Document[],skus:Document[]):DemoReview[]{
 const texts=["Màu sắc đúng mẫu, chất vải dễ mặc.","Phom vừa, đường may ổn; mong có thêm màu.","Giao đúng món nhưng bao gói cần gọn hơn.","Chất vải hơi dày so với mong đợi, mô tả cần rõ hơn.","Kiểu dáng đẹp, đã mua thêm món khác."];
 return results.filter(r=>r.state==="Completed").filter((_,i)=>i%3===0).map((r,i)=>{const order=orders.find(o=>id(o._id)===r.orderId)!,sku=skus.find(s=>id(s._id)===r.skuId)!;const completed=order.stageEvents.find((e:Document)=>e.state==="Completed");return{evidenceType:"simulated",fixtureId:`SIM-REVIEW-${String(i+1).padStart(3,"0")}`,orderId:r.orderId,customerId:r.customerId,productId:id(sku.productId),skuId:r.skuId,rating:[5,4,3,2,5][i%5],body:texts[i%5],occurredAt:new Date(completed.occurredAt.getTime()+86400000).toISOString()};});
}
export function validateReviews(reviews:DemoReview[],orders:Document[],skus:Document[]){
 assert(reviews.length>=50&&new Set(reviews.map(r=>r.fixtureId)).size===reviews.length,"DEMO_REVIEW_COUNT_INVALID");
 for(const review of reviews){const o=orders.find(o=>id(o._id)===review.orderId),sku=skus.find(s=>id(s._id)===review.skuId),stage=o?.stageEvents.find((e:Document)=>e.state==="Completed");assert(review.evidenceType==="simulated"&&Number.isInteger(review.rating)&&review.rating>=1&&review.rating<=5&&review.body.length>0&&review.body.length<=1000&&o?.state==="Completed"&&id(o.customerId)===review.customerId&&sku&&id(sku.productId)===review.productId&&o.revisions[0].lines.some((l:Document)=>id(l.skuId)===review.skuId)&&stage&&Date.parse(review.occurredAt)>stage.occurredAt.getTime(),"DEMO_REVIEW_PURCHASE_PROOF_INVALID");}
}
export async function demoDataset(db:Db,r:DemoReceipt){
 await requireShowcaseOwner(db,r.source);
 const config=(await db.collection("storeConfig").findOne({_id:storeId}))!,keys=[schemaPolicyKey,authorityKey,pricingKey,checkoutPolicyKey,paymentPolicyKey,orderWorkPolicyKey,fulfillmentPolicyKey,deliveryPolicyKey,codPolicyKey,completionPolicyKey,cancellationPolicyKey,afterPolicyKey];
 assert(config.currency==="VND"&&config.storeCode==="MODEVA_MAIN"&&config.policyBindings.length===keys.length,"DEMO_POLICY_BINDINGS_CHANGED");
 for(const key of keys){const policy=await db.collection("policies").findOne({policyKey:key});assert(policy&&config.policyBindings.filter((b:Document)=>b.policyKey===key&&id(b.policyId)===id(policy._id)).length===1,"DEMO_POLICY_BINDINGS_CHANGED");}
 const before=await demoFingerprint(db),catalogue=await verifyShowcase(db,r.source,new Date(r.catalogueAt));
 const rows=await db.collection("policies").find({sourceRef:checkpointSource,policyKey:/^technical\.demo10\.part-/}).toArray();
 const results=rows.filter(p=>p.policyKey!=="technical.demo10.part-0").map(p=>{const data=BSON.EJSON.parse(p.contentText);assert(data.version===demoVersion&&data.owner===keyHash(r.workerKey)&&data.result,"DEMO_ORDER_CHECKPOINT_INCOMPLETE");return data.result as SeedOrderResult;}).sort((a,b)=>a.key.localeCompare(b.key));
 const plan=demoPlan(r.start),orders=await db.collection("orders").find().toArray(),skus=await db.collection("skus").find().toArray(),states:Record<string,number>={},months:Record<string,number>={};
 assert(results.length===300&&orders.length===300&&new Set(results.map(x=>x.orderId)).size===300,"DEMO_ORDER_COUNT_INVALID");
 for(const p of plan){const result=results.find(x=>x.key===p.key),o=orders.find(x=>id(x._id)===result?.orderId);assert(result&&o&&o.sourceRef==="SIM-P09-07:order"&&o.state===p.state&&o.channel==="web"&&o.fulfillmentMode===p.mode&&o.recordedAt>=new Date(r.start)&&o.recordedAt<new Date(r.end)&&id(o.customerId)===result.customerId,"DEMO_ORDER_SOURCE_INVALID");states[o.state]=(states[o.state]??0)+1;const month=o.recordedAt.toISOString().slice(0,7);months[month]=(months[month]??0)+1;assert(o.revisions.length===1&&o.revisions[0].lines.length===1&&o.revisions[0].lines[0].qty===p.qty,"DEMO_ORDER_LINES_INVALID");}
 assert(Object.entries(expectedStates()).every(([k,v])=>states[k]===v)&&Object.keys(months).length===6&&Object.values(months).every(n=>n===50),"DEMO_DISTRIBUTION_INVALID");
 const movements=await db.collection("stockMovements").find().sort({skuId:1,balanceVersionAfter:1}).toArray(),balances=await db.collection("inventory").find().toArray(),reservations=await db.collection("stockReservations").find().toArray(),operations=await db.collection("operations").find().toArray(),operationIds=new Set(operations.map(o=>id(o._id)));
 assert(balances.length===638&&reservations.length===300,"DEMO_STOCK_COVERAGE_INVALID");
 for(const b of balances){const ms=movements.filter(m=>id(m.skuId)===id(b.skuId));let q=0,held=0,h=0;for(const m of ms){assert(m.qBefore===q&&m.rBefore===held&&m.hBefore===h&&m.qAfter===q+m.deltaQ&&m.rAfter===held+m.deltaR&&m.hAfter===h+m.deltaH&&m.qAfter>=m.rAfter&&m.rAfter>=0&&m.hAfter>=0&&operationIds.has(id(m.operationId)),"DEMO_STOCK_LEDGER_MISMATCH");q=m.qAfter;held=m.rAfter;h=m.hAfter;}assert(ms.length>0&&b.coverage==="known"&&b.q===q&&b.r===held&&b.h===h&&id(b.version)===id(ms.at(-1)!.balanceVersionAfter)&&reservations.filter(x=>id(x.skuId)===id(b.skuId)).reduce((n,x)=>n+x.held,0)===b.r,"DEMO_BALANCE_MISMATCH");}
 for(const x of reservations)assert(x.committed===x.held+x.issued+x.released&&[x.held,x.issued,x.released].every(n=>Number.isSafeInteger(n)&&n>=0),"DEMO_ALLOCATION_MISMATCH");
 const opening=BSON.EJSON.parse(rows.find(p=>p.policyKey==="technical.demo10.part-0")!.contentText).steps["stock-plan"].result as {outProducts:string[];lowProducts:string[]};
 const productA=(p:string)=>balances.filter(b=>skus.some(s=>id(s._id)===id(b.skuId)&&id(s.productId)===p)).reduce((n,b)=>n+b.q-b.r,0);
 assert(opening.outProducts.length===3&&opening.outProducts.every(p=>productA(p)===0)&&opening.lowProducts.length===3&&opening.lowProducts.every(p=>productA(p)>0&&productA(p)<=3),"DEMO_STOCK_SCENARIOS_INVALID");
 const promotions=await db.collection("promotions").find().toArray(),usages=await db.collection("couponUsages").find().toArray();assert(promotions.length===10,"DEMO_PROMOTION_COUNT_INVALID");
 for(const p of promotions)assert(usages.some(u=>id(u.promotionId)===id(p._id))&&amount(p.committedUses)===BigInt(usages.filter(u=>id(u.promotionId)===id(p._id)&&u.holdsQuota).length),"DEMO_COUPON_QUOTA_MISMATCH");
 const payments=await db.collection("payments").find().toArray(),refunds=await db.collection("refunds").find().toArray(),events=await db.collection("moneyEvents").find().toArray(),posts=events.filter(e=>e.recordType==="posting");
 assert(refunds.length===12&&refunds.every(f=>f.budgetBucket==="confirmed"&&f.internalState==="posted")&&await db.collection("returnCases").countDocuments()===12,"DEMO_REFUND_COVERAGE_INVALID");
 for(const e of posts){const source=events.find(x=>id(x._id)===id(e.basedOnEventId));assert(source&&source.recordType==="source_receipt"&&source.sourceResult==="confirmed"&&source.economicKey===e.economicKey&&source.effectType===e.effectType&&id(source.paymentId)===id(e.paymentId)&&id(source.refundId)===id(e.refundId)&&e.direction===({capture:"in",refund:"out",cod_collected:"memo",cod_settled:"in"} as Record<string,string>)[e.effectType]&&amount(source.amountVnd)===amount(e.amountVnd)&&operationIds.has(id(e.operationId)),"DEMO_MONEY_SOURCE_INVALID");}
 assert(posts.filter(e=>e.effectType==="capture").length===114&&posts.filter(e=>e.effectType==="cod_collected").length===96&&posts.filter(e=>e.effectType==="cod_settled").length===84&&posts.filter(e=>e.effectType==="refund").length===12,"DEMO_MONEY_FLOW_COUNTS_INVALID");
 assert(new Set(posts.map(e=>`${e.economicKey}:${e.effectType}`)).size===posts.length,"DEMO_DUPLICATE_ECONOMIC_EFFECT");
 for(const p of payments){const ps=posts.filter(e=>id(e.paymentId)===id(p._id)),capture=ps.filter(e=>["capture","cod_collected"].includes(e.effectType)).reduce((n,e)=>n+amount(e.amountVnd),0n),refund=ps.filter(e=>e.effectType==="refund").reduce((n,e)=>n+amount(e.amountVnd),0n);assert(capture===amount(p.captureConfirmedVnd)&&refund===amount(p.refundConfirmedVnd)&&amount(p.refundPendingVnd)===0n&&capture>=refund,"DEMO_MONEY_PROJECTION_MISMATCH");}
 const sales=operations.filter(o=>o.sourceRef==="SIM-P09-14:recognition").map(o=>JSON.parse(o.inputSnapshot)),adjustments=orders.flatMap(o=>o.commercialAdjustments);assert(sales.length===192&&adjustments.length===12,"DEMO_RECOGNITION_COVERAGE_INVALID");
 const gross=sales.reduce((n,s)=>n+s.lines.reduce((n:bigint,l:Document)=>n+BigInt(l.qty)*amount(l.unitPriceVnd),0n),0n),discount=sales.reduce((n,s)=>n+s.lines.reduce((n:bigint,l:Document)=>n+amount(l.productDiscountVnd)+amount(l.couponDiscountVnd),0n),0n),reductions=adjustments.reduce((n,a)=>n+amount(a.amountVnd),0n);
 const reviews=reviewFixtures(results,orders,skus);validateReviews(reviews,orders,skus);
 const replacements=results.filter(x=>x.replacementFor).map(x=>{const original=results.find(o=>o.key===x.replacementFor)!,choice=operations.find(o=>id(o._id)===original?.choiceOperationId);assert(original?.state==="Returned"&&x.state==="Completed"&&original.customerId===x.customerId&&original.skuId!==x.skuId&&choice&&JSON.parse(choice.inputSnapshot).input.consent===true&&original.refundId,"DEMO_REPLACEMENT_SOURCE_INVALID");return{evidenceType:"simulated",mode:"return_refund_then_separate_purchase",originalOrderId:original.orderId,returnCaseId:original.caseId,choiceOperationId:original.choiceOperationId,refundId:original.refundId,replacementOrderId:x.orderId};});assert(replacements.length===6,"DEMO_REPLACEMENT_COUNT_INVALID");
 assert(before===await demoFingerprint(db),"DEMO_DATA_CHANGED_DURING_VERIFICATION");
 return{manifest:{version:demoVersion,evidenceType:"simulated",start:r.start,end:r.end,catalogueAt:r.catalogueAt,counts:{products:catalogue.products,skus:catalogue.skus,categories:catalogue.categories,customers:catalogue.customers,staff:catalogue.staff,orders:300,promotions:10,reviews:reviews.length,replacementExamples:replacements.length,stockBalances:balances.length,stockMovements:movements.length,payments:payments.length,refunds:refunds.length,recognitions:sales.length},states,months,stockScenarios:{outOfStock:opening.outProducts,lowStock:opening.lowProducts,lowThreshold:3},money:{captureVnd:posts.filter(e=>e.effectType==="capture").reduce((n,e)=>n+amount(e.amountVnd),0n).toString(),codCollectedVnd:posts.filter(e=>e.effectType==="cod_collected").reduce((n,e)=>n+amount(e.amountVnd),0n).toString(),codSettledNetVnd:posts.filter(e=>e.effectType==="cod_settled").reduce((n,e)=>n+amount(e.amountVnd),0n).toString(),refundVnd:posts.filter(e=>e.effectType==="refund").reduce((n,e)=>n+amount(e.amountVnd),0n).toString()},reportExpectations:{RPT01:gross.toString(),RPT02:(gross-discount-reductions).toString(),RPT03:"300",RPT04:{numerator:"24",denominator:"300"},RPT05:"incomplete: native exchange coverage deferred",RPT08:"incomplete: incoming history deferred",RPT09:"incomplete: identity history deferred"},fingerprint:before,limitations:["Review fixtures only; core review API deferred","Return/refund and independent replacement purchase; native exchange deferred","Simulated web data; no production or UAT acceptance"]},reviews,replacements};
}
export async function verifyDemo(db:Db,r:DemoReceipt){const root=await db.collection("policies").findOne({_id:runId,sourceRef:checkpointSource}),data=root&&BSON.EJSON.parse(root.contentText);assert(data?.version===demoVersion&&data.owner===keyHash(r.workerKey)&&data.phase==="complete","DEMO_COMPLETE_RECEIPT_REQUIRED");const result=await demoDataset(db,r);assert(result.manifest.fingerprint===data.result.fingerprint,"DEMO_DATA_DRIFT_NO_OVERWRITE");return result;}
export function exportDemo(r:DemoReceipt,dataset:Awaited<ReturnType<typeof demoDataset>>){
 const folder=path.resolve(".demo-data",r.database);assert(path.dirname(folder)===path.resolve(".demo-data")&&/^modeva_showcase_[a-f0-9]{16}$/.test(path.basename(folder)),"DEMO_EXPORT_PATH_INVALID");
 const files={"manifest.json":dataset.manifest,"reviews.json":dataset.reviews,"replacements.json":dataset.replacements};
 for(const [name,value]of Object.entries(files)){const file=path.join(folder,name),text=JSON.stringify(value,null,2)+"\n";if(existsSync(file))assert(readFileSync(file,"utf8")===text,"DEMO_EXPORT_CHANGED_NO_OVERWRITE");}
 mkdirSync(folder,{recursive:true});for(const [name,value]of Object.entries(files)){const file=path.join(folder,name);if(!existsSync(file))writeFileSync(file,JSON.stringify(value,null,2)+"\n",{flag:"wx"});}
 return folder;
}
