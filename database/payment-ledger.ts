import { captureCoverage,refundTotals } from "./refund-ledger";
import { codPaymentView } from "./cod-ledger";
import { Long,type Db,type Document,type ClientSession } from "mongodb";
export type PaymentOwnView={id:string;version:string;orderId:string;method:"online_mock"|"cash"|"cod";requestedVnd:string;status:"pending"|"confirmed"|"failed"|"unknown"|"reconciliation_required";capturedVnd:string|null;refundedVnd:string|null;refundPending:boolean;nextAction:string};
export async function paymentView(db:Db,p:Document,s?:ClientSession):Promise<PaymentOwnView>{
  if(p.method==="cod")return codPaymentView(db,p,s);
  const capture=await captureCoverage(db,p,s),refund=await refundTotals(db,p,s),sum=capture.captured,known=p.coverage==="known"&&capture.known&&refund.known,failedSource=capture.failed;
  const status=p.internalState==="reconciliation_required"?"reconciliation_required":!known?"unknown":p.sourceState==="confirmed"&&p.internalState==="posted"&&sum>0n?"confirmed":p.sourceState==="failed"&&sum===0n&&failedSource?"failed":p.sourceState==="pending"?"pending":"unknown";
  return{id:p._id.toHexString(),version:p.version.toString(),orderId:p.orderId.toHexString(),method:p.method,requestedVnd:p.requestedVnd.toString(),status,capturedVnd:known?sum.toString():null,refundedVnd:known?refund.confirmed.toString():null,refundPending:!p.refundPendingVnd.equals(Long.ZERO),nextAction:known&&refund.confirmed>0n?"Đã ghi sổ hoàn mô phỏng theo nguồn; khoản thu gốc vẫn giữ lịch sử riêng.":known&&refund.pending>0n?"Đang giữ nghĩa vụ hoàn P; nguồn chưa đủ ghi sổ, chưa hoàn lại lần hai.":status==="confirmed"?"Đã ghi nhận thu mô phỏng. Theo dõi trạng thái đơn để biết bước xử lý; khoản thu không tự xác nhận giao hàng.":status==="failed"?"Nguồn xác nhận không thu. Có thể tạo ý định mới sau khi tải lại đơn.":"Giữ cùng ý định, tra lại hoặc chờ đối soát; không tạo khoản thu mới, hủy hay nhả hàng theo timeout."};
}
export async function orderPaymentSummary(db:Db,order:Document,s?:ClientSession){
  const ps=await db.collection("payments").find({orderId:order._id},{session:s}).toArray();const intents=await db.collection("operations").find({orderId:order._id,kind:"capture"},{session:s}).toArray();if(intents.some(o=>!ps.some(p=>p.operationId.equals(o._id))))return"unknown" as const;if(!ps.length)return"not_confirmed" as const;
  const views:PaymentOwnView[]=[];for(const p of ps)views.push(await paymentView(db,p,s));const rev=order.revisions.find((r:Document)=>r.revision.equals(order.currentRevision));
  if(views.length===1&&views[0].method==="cod")return views[0].status==="confirmed"?"confirmed" as const:views[0].status==="pending"?"not_confirmed" as const:"unknown" as const;
  if(!rev||views.some(v=>!["confirmed","failed"].includes(v.status)))return"unknown" as const;
  const sum=views.reduce((n,v)=>n+BigInt(v.capturedVnd!),0n);return sum===BigInt(rev.pricing.payableVnd.toString())?"confirmed" as const:sum===0n?"not_confirmed" as const:"unknown" as const;
}
