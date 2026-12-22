import {BSON,Long,ObjectId,type Db,type MongoClient} from "mongodb";
import {seedShowcase} from "../showcase";
import {bootstrapCommerce,demoCouponRules,demoCouponId} from "../commerce-bootstrap";
import {bootstrapCheckout} from "../checkout-policy";
import {bootstrapPayments} from "../payment-policy";
import {bootstrapOrderWork,delegateOrderWork} from "../order-work-policy";
import {bootstrapFulfillment} from "../fulfillment-policy";
import {bootstrapDelivery} from "../delivery-policy";
import {bootstrapCod,delegateCod} from "../cod-policy";
import {bootstrapCompletion,delegateCompletion} from "../completion-policy";
import {bootstrapCancellation,delegateCancellation} from "../cancellation-policy";
import {bootstrapAfterSales,delegateAfterSales} from "../aftersales-policy";
import {initializeZeroStock,writeStock} from "../stock";
import {startSession} from "../account-auth";
import {record} from "../account-policy";
import {promotionRule} from "../pricing";
import {DemoJournal,type DemoLease} from "./journal";
import type {DemoReceipt} from "./receipt";
export type StockPlan={skus:{id:string;productId:string;qty:number;held:number}[];normal:string[];outProducts:string[];lowProducts:string[]};
export async function demoBootstrap(client:MongoClient,db:Db,r:DemoReceipt,lease:DemoLease,setTime:(at:string)=>void){
 const journal=await DemoJournal.open(lease,0,r.catalogueAt,setTime);
 await journal.step("catalogue",()=>null,()=>seedShowcase(client,db,r.source,r.accounts,new Date(r.catalogueAt)));
 await journal.step("policies",()=>null,async()=>{for(const install of [bootstrapCommerce,bootstrapCheckout,bootstrapPayments,bootstrapOrderWork,bootstrapFulfillment,bootstrapDelivery,bootstrapCod,bootstrapCompletion,bootstrapCancellation,bootstrapAfterSales])await install(client,db);return{installed:true};});
 await journal.step("delegations",()=>null,async()=>{
  const grant=async(email:string,fn:(client:MongoClient,db:Db,input:{userId:string;expected:string;key:string;reason:string})=>Promise<unknown>,label:string)=>{const user=(await db.collection("users").findOne({loginKey:email}))!;return fn(client,db,{userId:user._id.toHexString(),expected:user.version.toString(),key:`DEMO10-${label}`,reason:`SIM explicit owned demo ${label}; not production authority`});};
  await grant("manager@modeva.test",delegateOrderWork,"order-work");await grant("manager@modeva.test",delegateCompletion,"completion");await grant("manager@modeva.test",delegateAfterSales,"aftersales");
  for(const role of ["manager","sales","sales2"]){await grant(`${role}@modeva.test`,delegateCod,`cod-${role}`);await grant(`${role}@modeva.test`,delegateCancellation,`cancellation-${role}`);}return{delegated:true};
 });
 const promotions=await journal.step("promotions",()=>null,async()=>{
  for(let i=1;i<10;i++)await client.withSession(s=>s.withTransaction(async()=>{
   const id=new ObjectId("74"+i.toString(16).padStart(22,"0")),policyId=new ObjectId("75"+i.toString(16).padStart(22,"0")),code=`DEMO10-${String(i+1).padStart(2,"0")}`;
   const policy={...record("SIM-DEMO10:promotion",null,policyId),policyKey:`commerce.demo10.coupon-${i+1}`,revision:Long.ONE,coverage:"complete",kind:"promotion",state:"proposed",contentText:`SIM six-month demo coupon ${code}`,rules:{...demoCouponRules(),rateBps:500+i*100,capVnd:Long.fromNumber(20000+i*5000),totalUsageLimit:Long.fromNumber(100)},effectiveFrom:new Date(r.catalogueAt),effectiveTo:new Date("2030-01-01T00:00:00Z"),authorityRef:"SIM-COM-1",assetKey:null};
   const old=await db.collection("policies").findOne({_id:policyId},{session:s});if(old){for(const key of ["policyKey","rules","effectiveFrom","effectiveTo","sourceRef"])if(BSON.EJSON.stringify(old[key])!==BSON.EJSON.stringify(policy[key as keyof typeof policy]))throw new Error("DEMO_PROMOTION_CHANGED_NO_OVERWRITE");}else await db.collection("policies").insertOne(policy,{session:s});
   const existing=await db.collection("promotions").findOne({_id:id},{session:s});if(existing){if(existing.policyId.toString()!==policyId.toString()||existing.couponCode!==code||existing.sourceRef!=="SIM-DEMO10:promotion")throw new Error("DEMO_PROMOTION_CHANGED_NO_OVERWRITE");}else await db.collection("promotions").insertOne({...record("SIM-DEMO10:promotion",null,id),name:`Ưu đãi mô phỏng ${i+1}`,kind:"order_coupon",couponCode:code,policyId,state:"active",committedUses:Long.ZERO,quotaRevision:Long.ONE},{session:s});
   await promotionRule(db,(await db.collection("promotions").findOne({_id:id},{session:s}))!,s);
  },{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}}));
  return[(await db.collection("promotions").findOne({_id:demoCouponId}))!.couponCode as string,...Array.from({length:9},(_,i)=>`DEMO10-${String(i+2).padStart(2,"0")}`)];
 });
 const stock=await journal.step("stock-plan",()=>null,async():Promise<StockPlan>=>{
  const products=await db.collection("products").find().sort({_id:1}).toArray(),outProducts=products.slice(-3).map(p=>p._id.toHexString()),lowProducts=products.slice(-6,-3).map(p=>p._id.toHexString()),seen=new Set<string>();
  const rows=await db.collection("skus").find().sort({_id:1}).toArray(),skus=rows.map((s,i)=>{const productId=s.productId.toHexString(),out=outProducts.includes(productId),low=lowProducts.includes(productId),qty=out?0:low?(seen.has(productId)?0:2):30;seen.add(productId);return{id:s._id.toHexString(),productId,qty,held:!out&&!low&&i%80===0?1:0};});
  return{skus,normal:skus.filter(s=>!outProducts.includes(s.productId)&&!lowProducts.includes(s.productId)).map(s=>s.id),outProducts,lowProducts};
 });
 await journal.step("opening-zero",()=>null,async()=>{for(const sku of stock.skus)await initializeZeroStock(client,db,sku.id,"SIM-DEMO10:verified-empty-opening");return{initialized:stock.skus.length};});
 setTime(journal.resumeTime);const credential=r.accounts.find(a=>a.email==="warehouse@modeva.test")!,session=(await startSession(client,db,{loginEmail:credential.email,password:credential.password})).ref;
 const receiptRows=stock.skus.filter(s=>s.qty+s.held>0);
 for(let offset=0;offset<receiptRows.length;offset+=100){const batch=receiptRows.slice(offset,offset+100),label=`DEMO10-STOCK-${offset}`,created=await journal.step(`receipt-${offset}`,()=>({action:"create",target:"new",input:{reference:label,supplierEvidenceRef:`SIM-${label}`,sourceReceiptKey:`SIM-${label}`,lines:batch.map(s=>({lineId:s.id,skuId:s.id,expectedQty:s.qty+s.held})),reason:"SIM sourced opening receipt"},expected:null,key:label}),a=>writeStock(client,db,session,{...a,secret:r.secret}));
  const id=(created.view as {id:string}).id;
  await journal.step(`count-${offset}`,()=>({action:"count",target:id,input:{physicalReceiptRef:`SIM-${label}-PHYSICAL`,occurredAt:new Date().toISOString(),lines:batch.map(s=>({lineId:s.id,receivedQty:s.qty+s.held})),reason:"SIM physical count"},expected:"1",key:`${label}-COUNT`}),a=>writeStock(client,db,session,{...a,secret:r.secret}));
  await journal.step(`accept-${offset}`,()=>({action:"accept",target:id,input:{lines:batch.map(s=>({lineId:s.id,goodQty:s.qty,quarantineQty:s.held,inspectionRef:`SIM-${label}-CHECK`})),reason:"SIM inspected receipt"},expected:"2",key:`${label}-ACCEPT`}),a=>writeStock(client,db,session,{...a,secret:r.secret}));
 }
 return{stock,promotions};
}
