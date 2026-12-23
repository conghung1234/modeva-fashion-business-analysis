"use client";
import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { accountFetch,ApiError } from "./account-api";
import { AccountFeedback } from "./account-feedback";
import { formatVnd } from "@/lib/money";
import type { PaymentOwnView } from "../../database/payment-ledger";
type Hint={orderId:string;version:string;scenarioKey:string;key:string};
const scenarios=[{key:"SIM-PAY-SUCCESS",label:"Thu thành công"},{key:"SIM-PAY-FAIL",label:"Không thu tiền"},{key:"SIM-PAY-UNKNOWN",label:"Chưa rõ kết quả"},{key:"SIM-PAY-LATE",label:"Nguồn xác nhận muộn"}];
export function PaymentControl({orderId,version,state,total,method,payment}:{orderId:string;version:string;state:string;total:string;method:string;payment:PaymentOwnView|null}){
  const router=useRouter(),storage=`modeva.payment.pending.v1:${orderId}`;
  const[ready,setReady]=useState(false),[hint,setHint]=useState<Hint|null>(null),[scenario,setScenario]=useState(scenarios[0].key),[busy,setBusy]=useState(false),[error,setError]=useState<ApiError|null>(null),[storageError,setStorageError]=useState(false);
  useEffect(()=>{try{const raw=sessionStorage.getItem(storage);if(raw){const h=JSON.parse(raw);if(h.orderId!==orderId||!/^\d{1,18}$/.test(h.version)||!scenarios.some(s=>s.key===h.scenarioKey)||!/^[A-Za-z0-9_-]{8,100}$/.test(h.key))throw new Error("INVALID_HINT");setHint(h);setScenario(h.scenarioKey);}}catch{setStorageError(true);}setReady(true);},[orderId,storage]);
  async function submit(){if(!ready||busy||storageError)return;setBusy(true);setError(null);let committed=false;
    try{
      const h=hint??{orderId,version,scenarioKey:scenario,key:crypto.randomUUID()};sessionStorage.setItem(storage,JSON.stringify(h));setHint(h);
      const op=await accountFetch<{id:string;state:string;resultId:string|null}>(`orders/${orderId}/online-payments`,{method:"POST",headers:{"Idempotency-Key":h.key,"If-Match":`"v${h.version}"`},body:JSON.stringify({scenarioKey:h.scenarioKey})});
      committed=true;if(!op.resultId)throw new ApiError("Ý định chưa rõ. Giữ cùng lần thu để tra tiếp.");const v=await accountFetch<PaymentOwnView>(`payments/${op.resultId}`);
      if(!["confirmed","failed","reconciliation_required"].includes(v.status))throw new ApiError("Khoản thu đang chờ đối soát. Giữ cùng ý định.");
      sessionStorage.removeItem(storage);setHint(null);router.refresh();
    }catch(e){const next=e instanceof ApiError?e:new ApiError("Chưa lưu/đọc được ý định an toàn. Giữ cùng phiên và tra lại.");if(!committed&&["PRECONDITION_FAILED","PRECONDITION_REQUIRED","PAYMENT_NOT_ALLOWED","PAYMENT_INTENT_EXISTS","VALIDATION_FAILED"].includes(next.code)){try{sessionStorage.removeItem(storage);setHint(null);}catch{setStorageError(true);}}setError(next);router.refresh();}finally{setBusy(false);}
  }
  if(method!=="online_mock")return <section className="panel"><h2>Thanh toán theo đơn</h2><p>{payment?.nextAction??"Đơn chọn trả khi nhận hàng. Chưa có xác nhận thu tiền; thanh toán trực tuyến không áp dụng cho đơn này."}</p>{payment?.capturedVnd!==null&&payment?.capturedVnd!==undefined&&<p>Đơn vị giao hàng đã ghi nhận thu: {formatVnd(payment.capturedVnd)}</p>}{payment?.refundedVnd!==null&&payment?.refundedVnd!==undefined&&payment.refundedVnd!=="0"&&<p>Hoàn đã ghi sổ theo nguồn: {formatVnd(payment.refundedVnd)}</p>}</section>;
  const canStart=state==="Pending"&&(!payment||payment.status==="failed"),blocked=!!payment&&!canStart;
  return <section className="panel payment-panel" aria-labelledby="payment-title"><p className="eyebrow">THỬ NGHIỆM / KHÔNG THU TIỀN THẬT</p><h2 id="payment-title">Thanh toán thử nghiệm</h2><p>Số tiền theo đơn đã đồng ý: <strong>{formatVnd(total)}</strong></p>
    {payment&&<div role="status" className="notice"><strong>{payment.status==="confirmed"?"Đã ghi nhận kết quả thu thử nghiệm. Không thu tiền thật.":payment.status==="failed"?"Nguồn xác nhận không thu tiền.":payment.status==="reconciliation_required"?"Có khoản thu cần đối soát.":"Kết quả thu tiền chưa rõ."}</strong><p>{payment.nextAction}</p>{payment.capturedVnd!==null&&<p>Thu đã ghi nhận: {formatVnd(payment.capturedVnd)}</p>}{payment?.refundedVnd!==null&&payment?.refundedVnd!==undefined&&payment.refundedVnd!=="0"&&<p>Hoàn đã ghi sổ theo nguồn: {formatVnd(payment.refundedVnd)}</p>}</div>}
    <AccountFeedback error={error}/>{storageError&&<p role="alert">Không đọc/lưu được ý định trong trình duyệt. Chưa gửi lần thu mới; giữ phiên và kiểm tra khoản thu hiện có.</p>}
    {hint?<><p className="notice">Đang giữ lần thu đã gửi. Tra lại cùng ý định; không đổi kịch bản hoặc tạo khoản thu mới khi chưa rõ.</p><button className="button" disabled={busy||!ready||storageError} onClick={()=>void submit()}>{busy?"Đang tra nguồn…":"Tra lại cùng lần thu"}</button></>:canStart?<form aria-label="Thanh toán trực tuyến thử nghiệm" onSubmit={e=>{e.preventDefault();void submit();}}><label className="field" htmlFor="mock-scenario">Tình huống thử nghiệm</label><select id="mock-scenario" value={scenario} onChange={e=>setScenario(e.target.value)} disabled={busy}>{scenarios.map(s=><option key={s.key} value={s.key}>{s.label}</option>)}</select><p className="muted">Chọn tình huống để xem cách cập nhật thanh toán. Số tiền lấy theo đơn; không thu tiền thật.</p><button className="button" disabled={busy||!ready||storageError}>{busy?"Đang gửi ý định…":"Thử thanh toán theo đơn"}</button></form>:blocked?<p>Khoản thu đã có hoặc còn chưa rõ. Nếu mất ý định lưu trong phiên, chờ đối soát nguồn; không thanh toán lại bằng lần mới.</p>:<p>Trạng thái đơn hiện tại cần được xử lý theo quyền trước khi thu.</p>}
    <button type="button" className="text-link payment-refresh" disabled={busy} onClick={()=>router.refresh()}>Cập nhật trạng thái khoản thu</button><p className="muted">Cập nhật để xem kết quả mới nhất. Khi thanh toán chưa được xác minh, hãy kiểm tra trước khi thanh toán lại; thanh toán thử nghiệm chưa xác nhận việc giao hàng.</p>
  </section>;
}
