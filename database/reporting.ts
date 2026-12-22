import { ObjectId,type Db, type MongoClient, type Document, type ClientSession } from "mongodb";
import { z } from "zod";
import { parseInput, requireCondition } from "./account-input";
import { resolveActor } from "./account-auth";
import { activeGrants, authorityAvailable, shopScope,type User } from "./account-policy";
import { storeId } from "./common";

export const metricNames = ["Tiền hàng trước giảm", "Doanh thu thuần quản trị", "Đơn tạo trong kỳ", "Tỷ lệ hủy theo cohort tạo", "Tỷ lệ trả theo cohort giao", "AOV lúc ghi nhận ban đầu", "SKU bán ròng", "Tồn kho tại mốc", "Khách quay lại có nhận diện", "Khuyến mãi — mô tả"];
export const metricFormulas=["Σ số lượng × giá gốc snapshot, theo mốc ghi nhận bán lần đầu.","Tiền hàng gộp − giảm giá cùng tập bán − điều chỉnh giảm được ghi nhận trong kỳ; không trừ refund lần hai.","Đếm đơn chuẩn tạo hợp lệ trong kỳ, mỗi đơn một lần.","Đơn cohort tạo đã hủy có nguồn tới asOf / số đơn cùng cohort tạo.","Đơn cohort giao có case đủ điều kiện tới asOf / số đơn có nguồn giao trong kỳ.","Giá trị bán ban đầu sau giảm / số đơn bán lần đầu cùng kỳ; trước điều chỉnh trả về sau.","Số lượng ghi nhận bán − số lượng điều chỉnh giảm trong kỳ, nhóm theo SKU; đồng lượng là đồng hạng.","Projection ghi sổ mới nhất không sau stockAt và asOf. A = Q − R; H/I không nằm trong A.","Khách có mua trong kỳ và có lần mua trước được chứng minh / khách có nhận diện có mua cùng kỳ.","Đơn bán gắn mã, giảm mã, tiền trước trả và sau điều chỉnh đã biết của cohort; tỷ trọng trên cùng cohort bán. Không suy ROI hoặc tác động nhân quả."];
const time=z.iso.datetime({offset:true});
const query=z.strictObject({start:time,end:time,asOf:time,stockAt:time.optional(),channel:z.enum(["all","web","pos","social_manual"]),definitionVersion:z.literal("SIM-COM-1"),skuId:z.string().regex(/^[a-f0-9]{24}$/).optional(),campaignId:z.string().regex(/^[a-f0-9]{24}$/).optional(),limit:z.string().regex(/^(?:[1-9]|[1-4][0-9]|50)$/).optional(),cursor:z.string().max(2048).optional()});
export type ReportQuery=z.infer<typeof query>;
export function reportQuery(metric:string,p:URLSearchParams,now=new Date()) {
 requireCondition(/^RPT-(?:0[1-9]|10)$/.test(metric)&&[...p.keys()].every(k=>p.getAll(k).length===1),400,"BAD_REQUEST");
 const q=parseInput(query,Object.fromEntries(p)),a=Date.parse(q.start),b=Date.parse(q.end),c=Date.parse(q.asOf);
 requireCondition(a<b&&b-a<=366*86400000&&c<=now.getTime()&&(!q.stockAt||Date.parse(q.stockAt)<=c)&&(metric!=="RPT-08"||!!q.stockAt)&&(metric!=="RPT-10"||!!q.campaignId),400,"BAD_REQUEST");
 // Whole-order metrics cannot safely accept an unallocated SKU/campaign filter.
 requireCondition(!q.skuId||["RPT-01","RPT-02","RPT-03","RPT-07","RPT-08"].includes(metric),422,"UNSUPPORTED_FILTER");
 requireCondition(!q.campaignId||metric==="RPT-10",422,"UNSUPPORTED_FILTER");return q;
}
export async function reportActor(db:Db,ref:string|undefined,s?:ClientSession){
 const a=await resolveActor(db,ref,s);requireCondition(await canReadReports(db,a.user,s),403,"FORBIDDEN");return a;
}
export async function canReadReports(db:Db,user:User,s?:ClientSession){return user.state==="active"&&await authorityAvailable(db,s)&&!!user.personKey&&!!user.identityEvidenceRef&&activeGrants(user).some(g=>g.role==="Store Manager"&&g.authorityRef==="SIM-FND-1"&&g.scopeKeys.includes(shopScope)&&g.capabilityCodes.includes("report.view_drilldown"));}
export type ReportFacts={orders:Document[];sales:Document[];adjustments:Document[];cancellations:Document[];deliveries:Document[];returns:Document[];stock:Document[];complete:boolean};
export function calculateReport(metric:string,q:ReportQuery,d:ReportFacts){
 const as=Date.parse(q.asOf),start=Date.parse(q.start),end=Date.parse(q.end),known=(x:Document)=>Date.parse(x.recordedAt)<=as&&Date.parse(x.occurredAt)<=as,period=(x:Document)=>known(x)&&Date.parse(x.occurredAt)>=start&&Date.parse(x.occurredAt)<end;
 const orders=d.orders.filter(known),ids=new Set(orders.map(o=>o.id)),all=d.sales.filter(x=>ids.has(x.orderId)&&known(x)),sales=all.filter(period),sold=new Set(sales.map(x=>x.orderId)),lines=sales.flatMap(x=>x.lines.filter((l:Document)=>!q.skuId||l.skuId===q.skuId).map((l:Document)=>({...l,orderId:x.orderId}))),adj=d.adjustments.filter(x=>ids.has(x.orderId)&&period(x)&&(!q.skuId||x.skuId===q.skuId));
 const sum=(xs:Document[],f:(x:Document)=>bigint)=>xs.reduce((n,x)=>n+f(x),0n),gross=sum(lines,l=>BigInt(l.qty)*BigInt(l.unitPriceVnd)),discount=sum(lines,l=>BigInt(l.productDiscountVnd)+BigInt(l.couponDiscountVnd)),reduction=sum(adj,x=>BigInt(x.amountVnd)),created=orders.filter(x=>period(x)&&(!q.skuId||x.skus.includes(q.skuId))),createdIds=new Set(created.map(x=>x.id)),delivered=new Set(d.deliveries.filter(x=>ids.has(x.orderId)&&period(x)).map(x=>x.orderId));
 let value:Document,na=false;const money=(n:bigint)=>({kind:"money",amountVnd:d.complete?n.toString():null}),ratio=(n:number,b:number)=>{na=b===0&&d.complete;return{kind:"ratio",numerator:d.complete?String(n):null,denominator:d.complete?String(b):null};};
 switch(metric){
 case "RPT-01":value=money(gross);break;
 case "RPT-02":value=money(gross-discount-reduction);break;
 case "RPT-03":value={kind:"count",count:d.complete?String(created.length):null};break;
 case "RPT-04":value=ratio(new Set(d.cancellations.filter(x=>known(x)&&createdIds.has(x.orderId)).map(x=>x.orderId)).size,createdIds.size);break;
 case "RPT-05":value=ratio(new Set(d.returns.filter(x=>known(x)&&delivered.has(x.orderId)).map(x=>x.orderId)).size,delivered.size);break;
 case "RPT-06":na=sold.size===0&&d.complete;value={kind:"average_money",numeratorVnd:d.complete?(gross-discount).toString():null,denominator:d.complete?String(sold.size):null,roundedVnd:d.complete&&sold.size?((gross-discount+BigInt(sold.size)/2n)/BigInt(sold.size)).toString():null};break;
 case "RPT-07":{const units=new Map<string,bigint>();for(const l of lines)units.set(l.skuId,(units.get(l.skuId)??0n)+BigInt(l.qty));for(const a of adj)units.set(a.skuId,(units.get(a.skuId)??0n)-BigInt(a.qty));requireCondition(units.size<=50,413,"REPORT_TOO_LARGE");value={kind:"sku_quantities",rows:[...units].sort((a,b)=>a[1]===b[1]?a[0].localeCompare(b[0]):a[1]>b[1]?-1:1).map(([skuId,n])=>({skuId,netQty:d.complete?n.toString():null})),nextCursor:null};break;}
 case "RPT-08":value={kind:"stock",rows:d.stock,nextCursor:null};break;
 case "RPT-09":{const customers=new Set(sales.map(x=>orders.find(o=>o.id===x.orderId)?.customerId).filter(Boolean)),returning=new Set(sales.filter(x=>{const c=orders.find(o=>o.id===x.orderId)?.customerId;return c&&all.some(y=>y.orderId!==x.orderId&&Date.parse(y.occurredAt)<Date.parse(x.occurredAt)&&orders.find(o=>o.id===y.orderId)?.customerId===c);}).map(x=>orders.find(o=>o.id===x.orderId)!.customerId));value=ratio(returning.size,customers.size);break;}
 default:{const promos=sales.filter(x=>x.campaignId===q.campaignId),pids=new Set(promos.map(x=>x.orderId)),ls=lines.filter(x=>pids.has(x.orderId)),before=sum(ls,l=>BigInt(l.qty)*BigInt(l.unitPriceVnd)-BigInt(l.productDiscountVnd)-BigInt(l.couponDiscountVnd)),j=sum(d.adjustments.filter(x=>known(x)&&pids.has(x.orderId)),x=>BigInt(x.amountVnd));value={kind:"campaign",orders:d.complete?String(pids.size):null,discountVnd:d.complete?sum(ls,l=>BigInt(l.couponDiscountVnd)).toString():null,netBeforeReturnVnd:d.complete?before.toString():null,netAfterKnownAdjustVnd:d.complete?(before-j).toString():null,shareNumerator:d.complete?String(pids.size):null,shareDenominator:d.complete?String(sold.size):null};}
 }
 return{metric,definitionVersion:q.definitionVersion,start:q.start,end:q.end,asOf:q.asOf,stockAt:q.stockAt??null,channel:q.channel,grain:metric==="RPT-08"?"SKU stock snapshot":metric==="RPT-07"?"SKU net event quantity":"canonical order / immutable event",coverage:d.complete?"complete":"incomplete",notApplicable:na,value};
}
export async function loadReport(client:MongoClient,db:Db,ref:string|undefined,metric:string,q:ReportQuery){return client.withSession(s=>s.withTransaction(async()=>{
 await reportActor(db,ref,s);const at=new Date(q.asOf),start=new Date(q.start),end=new Date(q.end);
 const orders=await db.collection("orders").find({sourceRef:"SIM-P09-07:order",recordedAt:{$lte:at}},{session:s}).limit(5001).toArray();requireCondition(orders.length<=5000,413,"REPORT_TOO_LARGE");
 const ops=await db.collection("operations").find({orderId:{$in:orders.map(o=>o._id)},state:"succeeded",recordedAt:{$lte:at}},{session:s}).limit(20001).toArray();requireCondition(ops.length<=20000,413,"REPORT_TOO_LARGE");
 const facts:ReportFacts={orders:[],sales:[],adjustments:[],cancellations:[],deliveries:[],returns:[],stock:[],complete:q.channel==="web"};
 // A working query over an uninitialized producer is not evidence of a complete empty feed.
 const config=await db.collection("storeConfig").findOne({_id:storeId},{session:s}),required=[ ["commerce.checkout","900000000000000000000008"],...(["RPT-01","RPT-02","RPT-06","RPT-07","RPT-10"].includes(metric)?[["commerce.completion","90000000000000000000000f"]]:[]),...(["RPT-02","RPT-07","RPT-10"].includes(metric)?[["commerce.aftersales","900000000000000000000011"]]:[]),...(metric==="RPT-04"?[["commerce.cancellation","900000000000000000000010"]]:[]) ];
 for(const [key,id]of required){if(!config?.policyBindings.some((b:Document)=>b.policyKey===key&&b.policyId.equals(new ObjectId(id)))||!await db.collection("policies").findOne({_id:new ObjectId(id),policyKey:key,coverage:"complete",state:"proposed",authorityRef:"SIM-COM-1",recordedAt:{$lte:new Date(Math.min(at.getTime(),start.getTime()))},effectiveFrom:{$lte:new Date(Math.min(at.getTime(),start.getTime()))},$or:[{effectiveTo:null},{effectiveTo:{$gt:at}}]},{session:s}))facts.complete=false;}
 if(await db.collection("orders").countDocuments({channel:"web",sourceRef:{$ne:"SIM-P09-07:order"},recordedAt:{$lte:at}},{session:s}))facts.complete=false;
 const registry=new Map<string,Document>(),stocks:Document[]=[],assessments=new Map<string,Document>();
 const add=(op:Document,orderId:string|null,sourceType:string,occurredAt:Date)=>{const id=op._id.toHexString();registry.set(id,{sourceId:id,orderId,sourceType,amountVnd:null,qty:null,occurredAt:occurredAt.toISOString(),recordedAt:op.recordedAt.toISOString(),definitionVersion:q.definitionVersion});return id;};
 for(const o of orders){const id=o._id.toHexString(),own=ops.filter(x=>x.orderId.equals(o._id)),creation=own.find(x=>x.sourceRef==="SIM-P09-07:checkout"&&x.kind==="checkout");if(!creation){facts.complete=false;continue;}const rev=o.revisions[0];
 facts.orders.push({id,sourceId:add(creation,id,"order_created",o.occurredAt),customerId:o.customerId?.toHexString()??null,skus:rev.lines.map((l:Document)=>l.skuId.toHexString()),occurredAt:o.occurredAt.toISOString(),recordedAt:creation.recordedAt.toISOString()});
 for(const op of own.filter(x=>x.sourceRef==="SIM-P09-14:recognition")){const v=JSON.parse(op.inputSnapshot);requireCondition(v.action==="recognize"&&v.orderId===id&&v.lines.length>0,409,"SOURCE_CONFLICT");const usage=await db.collection("couponUsages").findOne({orderId:o._id,recordedAt:{$lte:at}},{session:s});if(metric==="RPT-10"&&BigInt(v.pricing.couponDiscountVnd)>0n&&!usage)facts.complete=false;
 facts.sales.push({...v,sourceId:add(op,id,"recognition",new Date(v.occurredAt)),recordedAt:op.recordedAt.toISOString(),campaignId:usage?.promotionId.toHexString()??null});}
 for(const a of o.commercialAdjustments){if(a.recordedAt>at)continue;const op=own.find(x=>x._id.equals(a.operationId));if(!op||a.direction!=="reduce"){facts.complete=false;continue;}const l=rev.lines.find((l:Document)=>l.lineId===a.orderLineId);requireCondition(l,409,"SOURCE_CONFLICT");facts.adjustments.push({sourceId:add(op,id,"commercial_adjustment",a.occurredAt),orderId:id,skuId:l.skuId.toHexString(),qty:a.qty,amountVnd:a.amountVnd.toString(),occurredAt:a.occurredAt.toISOString(),recordedAt:a.recordedAt.toISOString()});}
 for(const e of o.stageEvents){const op=own.find(x=>x._id.equals(e.operationId));if(!op)continue;const f={sourceId:op._id.toHexString(),orderId:id,occurredAt:e.occurredAt.toISOString(),recordedAt:op.recordedAt.toISOString()};if(e.state==="Cancelled"){add(op,id,"cancellation",e.occurredAt);facts.cancellations.push(f);}if(e.state==="Delivered"){add(op,id,"delivery",e.occurredAt);facts.deliveries.push(f);}}
 for(const op of own.filter(x=>x.sourceRef==="SIM-P09-16:command")){const v=JSON.parse(op.inputSnapshot);if(v.action!=="return.assess")continue;const previous=assessments.get(v.target);if(!previous||previous.recordedAt<op.recordedAt)assessments.set(v.target,{sourceId:add(op,id,"return_case",op.recordedAt),orderId:id,eligible:v.input.decision==="eligible",occurredAt:op.recordedAt.toISOString(),recordedAt:op.recordedAt.toISOString()});}
 }
 facts.returns=[...assessments.values()].filter(x=>x.eligible);
 // Full exchange/history outside this web-only simulated implementation is not asserted.
 if(metric==="RPT-05"||metric==="RPT-09")facts.complete=false;
 if(q.channel!=="web"&&q.channel!=="all")for(const k of ["orders","sales","adjustments","cancellations","deliveries","returns"] as const)facts[k]=[];
 if(metric==="RPT-08"){
 const skus=await db.collection("skus").find(q.skuId?{_id:new (await import("mongodb")).ObjectId(q.skuId)}:{},{session:s}).limit(51).toArray();requireCondition(skus.length<=50,413,"REPORT_TOO_LARGE");facts.complete=false;
 for(const sku of skus){const m=await db.collection("stockMovements").find({skuId:sku._id,recordedAt:{$lte:new Date(Math.min(at.getTime(),Date.parse(q.stockAt!))) }},{session:s}).sort({balanceVersionAfter:-1}).limit(1).next();
 const valid=m&&[m.qAfter,m.rAfter,m.hAfter].every(Number.isSafeInteger)&&m.qAfter>=m.rAfter;
 facts.stock.push({view:"balance",skuId:sku._id.toHexString(),version:m?.balanceVersionAfter.toString()??sku.version.toString(),q:valid?m!.qAfter:null,r:valid?m!.rAfter:null,a:valid?m!.qAfter-m!.rAfter:null,h:valid?m!.hAfter:null,incoming:null,coverage:valid?"incomplete":"unknown",asOf:q.asOf});if(valid){add(m,null,"stock_projection",m.recordedAt);stocks.push({sourceId:m._id.toHexString()});}}
 }
 const as=Date.parse(q.asOf),known=(x:Document)=>Date.parse(x.recordedAt)<=as&&Date.parse(x.occurredAt)<=as,period=(x:Document)=>known(x)&&new Date(x.occurredAt)>=start&&new Date(x.occurredAt)<end;
 const quantities=new Map<string,bigint>(),selected=new Map<string,Document>(),take=(x:Document,amount:bigint|null=null,qty:number|null=null)=>{const base=registry.get(x.sourceId);if(!base||!known(base))return;const old=selected.get(x.sourceId);if(qty!==null)quantities.set(x.sourceId,(quantities.get(x.sourceId)??0n)+BigInt(qty));const quantity=quantities.get(x.sourceId);selected.set(x.sourceId,{...base,qty:quantity!==undefined&&quantity<=1000000n?Number(quantity):null,amountVnd:amount===null?old?.amountVnd??null:((old?.amountVnd?BigInt(old.amountVnd):0n)+amount).toString()});};
 const sales=facts.sales.filter(period),saleIds=new Set(sales.map(x=>x.orderId)),created=facts.orders.filter(x=>period(x)&&(!q.skuId||x.skus.includes(q.skuId))),createdIds=new Set(created.map(x=>x.id)),delivery=facts.deliveries.filter(period),deliveredIds=new Set(delivery.map(x=>x.orderId));
 if(["RPT-01","RPT-02","RPT-06","RPT-07"].includes(metric)){
 for(const x of sales){const lines=x.lines.filter((l:Document)=>!q.skuId||l.skuId===q.skuId),amount=lines.reduce((n:bigint,l:Document)=>n+BigInt(l.qty)*BigInt(l.unitPriceVnd)-(["RPT-02","RPT-06"].includes(metric)?BigInt(l.productDiscountVnd)+BigInt(l.couponDiscountVnd):0n),0n);if(lines.length)take(x,metric==="RPT-07"?null:amount,lines.reduce((n:number,l:Document)=>n+l.qty,0));}
 if(["RPT-02","RPT-07"].includes(metric))for(const x of facts.adjustments.filter(x=>period(x)&&(!q.skuId||x.skuId===q.skuId)))take(x,-BigInt(x.amountVnd),x.qty);
 }else if(metric==="RPT-03"||metric==="RPT-04"){created.forEach(x=>take(x));if(metric==="RPT-04")facts.cancellations.filter(x=>known(x)&&createdIds.has(x.orderId)).forEach(x=>take(x));}
 else if(metric==="RPT-05"){delivery.forEach(x=>take(x));facts.returns.filter(x=>known(x)&&deliveredIds.has(x.orderId)).forEach(x=>take(x));}
 else if(metric==="RPT-08")stocks.forEach(x=>take(x));
 else if(metric==="RPT-09"){facts.sales.filter(known).forEach(x=>take(x));}
 else {const promo=new Set(sales.filter(x=>x.campaignId===q.campaignId).map(x=>x.orderId));sales.filter(x=>promo.has(x.orderId)).forEach(x=>take(x));facts.adjustments.filter(x=>known(x)&&promo.has(x.orderId)).forEach(x=>take(x,-BigInt(x.amountVnd)));sales.filter(x=>saleIds.has(x.orderId)).forEach(x=>take(x));}
 await reportActor(db,ref,s);return{view:calculateReport(metric,q,facts),sources:[...selected.values()].sort((a,b)=>a.sourceId.localeCompare(b.sourceId))};
 },{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}}));}
