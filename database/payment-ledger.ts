import { codPaymentView } from "./cod-ledger";
import { Long,type Db,type Document,type ClientSession } from "mongodb";
export type PaymentOwnView={id:string;version:string;orderId:string;method:"online_mock"|"cash"|"cod";requestedVnd:string;status:"pending"|"confirmed"|"failed"|"unknown"|"reconciliation_required";capturedVnd:string|null;refundedVnd:string|null;refundPending:boolean;nextAction:string};
export async function paymentView(db:Db,p:Document,s?:ClientSession):Promise<PaymentOwnView>{
  if(p.method==="cod")return codPaymentView(db,p,s);
  const events=await db.collection("moneyEvents").find({paymentId:p._id},{session:s}).toArray(),posts=events.filter(e=>e.recordType==="posting");
  const valid=posts.every(e=>e.effectType==="capture"&&e.direction==="in"&&e.sourceResult==="confirmed"&&events.some(r=>r._id.equals(e.basedOnEventId)&&r.recordType==="source_receipt"&&r.sourceResult==="confirmed"&&r.economicKey===e.economicKey&&r.amountVnd.equals(e.amountVnd)&&r.operationId.equals(p.operationId)))&&events.filter(e=>e.recordType==="source_receipt"&&e.sourceResult==="confirmed").every(e=>posts.some(r=>r.economicKey===e.economicKey&&r.amountVnd.equals(e.amountVnd)));
  const failedSource=events.some(e=>e.recordType==="source_receipt"&&e.sourceResult==="failed"&&e.operationId.equals(p.operationId))&&!events.some(e=>e.sourceResult==="confirmed");
  const sum=posts.reduce((n,e)=>n+BigInt(e.amountVnd.toString()),0n),known=p.coverage==="known"&&(p.sourceState==="failed"?failedSource:posts.length>0)&&valid&&sum===BigInt(p.captureConfirmedVnd.toString())&&p.refundConfirmedVnd.equals(Long.ZERO)&&p.refundPendingVnd.equals(Long.ZERO);

  const status=p.internalState==="reconciliation_required"?"reconciliation_required":!known?"unknown":p.sourceState==="confirmed"&&p.internalState==="posted"&&sum>0n?"confirmed":p.sourceState==="failed"&&sum===0n&&failedSource?"failed":p.sourceState==="pending"?"pending":"unknown";
  return{id:p._id.toHexString(),version:p.version.toString(),orderId:p.orderId.toHexString(),method:p.method,requestedVnd:p.requestedVnd.toString(),status,capturedVnd:known?sum.toString():null,refundedVnd:known?"0":null,refundPending:!p.refundPendingVnd.equals(Long.ZERO),nextAction:status==="confirmed"?"Đã ghi nhận thu mô phỏng. Theo dõi trạng thái đơn để biết bước xử lý; khoản thu không tự xác nhận giao hàng.":status==="failed"?"Nguồn xác nhận không thu. Có thể tạo ý định mới sau khi tải lại đơn.":"Giữ cùng ý định, tra lại hoặc chờ đối soát; không tạo khoản thu mới, hủy hay nhả hàng theo timeout."};
}
export async function orderPaymentSummary(db:Db,order:Document,s?:ClientSession){
  const ps=await db.collection("payments").find({orderId:order._id},{session:s}).toArray();const intents=await db.collection("operations").find({orderId:order._id,kind:"capture"},{session:s}).toArray();if(intents.some(o=>!ps.some(p=>p.operationId.equals(o._id))))return"unknown" as const;if(!ps.length)return"not_confirmed" as const;
  const views:PaymentOwnView[]=[];for(const p of ps)views.push(await paymentView(db,p,s));const rev=order.revisions.find((r:Document)=>r.revision.equals(order.currentRevision));
  if(views.length===1&&views[0].method==="cod")return views[0].status==="confirmed"?"confirmed" as const:views[0].status==="pending"?"not_confirmed" as const:"unknown" as const;
  if(!rev||views.some(v=>!["confirmed","failed"].includes(v.status)))return"unknown" as const;
  const sum=views.reduce((n,v)=>n+BigInt(v.capturedVnd!),0n);return sum===BigInt(rev.pricing.payableVnd.toString())?"confirmed" as const:sum===0n?"not_confirmed" as const:"unknown" as const;
}
