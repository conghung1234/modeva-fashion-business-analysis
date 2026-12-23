"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { momoTransfer, type MomoPanel, type MomoReport } from "@/lib/momo-transfer";
import { formatVnd } from "@/lib/money";
import { accountFetch, ApiError } from "./account-api";
import { AccountFeedback } from "./account-feedback";

export function MomoTransfer({ panel }: { panel: MomoPanel }) {
  const router = useRouter(), [saved, setSaved] = useState<MomoReport | null>(null), [busy, setBusy] = useState(false), [error, setError] = useState<ApiError | null>(null), [copy, setCopy] = useState("");
  const report = saved ?? panel.report;
  async function send() {
    if (busy) return; setBusy(true); setError(null);
    try {
      // The server owns one immutable report per order; reload/response loss needs no new payment intent.
      const result = await accountFetch<MomoReport>(`orders/${panel.orderId}/momo-transfer`, { method: "POST", headers: { "Idempotency-Key": `momo-report-v1-${panel.orderId}`, "If-Match": `"v${panel.version}"` }, body: "{}" });
      setSaved(result); router.refresh();
    } catch (e) { setError(e instanceof ApiError ? e : new ApiError("Chưa rõ kết quả. Tải lại đơn để kiểm tra thông báo; không chuyển khoản lại.")); }
    finally { setBusy(false); }
  }
  async function copyMemo() {
    try { await navigator.clipboard.writeText(panel.memo); setCopy("Đã sao chép nội dung chuyển khoản."); }
    catch { setCopy("Chưa sao chép được. Bạn có thể chọn và sao chép nội dung trong ô bên dưới."); }
  }
  if (!panel.canReport && !report) return null;
  return <section className="panel momo-panel" aria-labelledby="momo-title">
    <p className="eyebrow">MOMO CÁ NHÂN · XÁC NHẬN THỦ CÔNG</p><h2 id="momo-title">Chuyển khoản qua QR MoMo</h2>
    <p className="notice"><strong>Đơn thử nghiệm — không chuyển tiền thật.</strong> QR là ảnh thật do chủ cửa hàng cung cấp. Thông báo thử nghiệm không phải bằng chứng nhận tiền.</p>
    <p><strong>{momoTransfer.notice}</strong></p>
    {!report&&<div className="momo-layout"><Image className="momo-qr" src={momoTransfer.image} alt={`Ảnh QR MoMo gốc của ${momoTransfer.recipient}; đơn hiện tại là thử nghiệm, không chuyển tiền thật`} width={1142} height={1249} unoptimized />
      <div><dl><dt>Mã đơn</dt><dd>{panel.orderCode}</dd><dt>Số tiền theo đơn</dt><dd><strong>{formatVnd(panel.amountVnd)}</strong></dd><dt>Người nhận trên ảnh</dt><dd>{momoTransfer.recipient}</dd></dl>
        <label className="field" htmlFor="momo-memo">Nội dung chuyển khoản</label><input id="momo-memo" readOnly value={panel.memo} onFocus={e => e.target.select()} />
        <button type="button" className="button button-secondary" onClick={() => void copyMemo()}>Sao chép nội dung</button><p role="status">{copy}</p>
        <ol><li>Kiểm tra mã đơn, số tiền và tên người nhận trên ảnh.</li><li>Khi cửa hàng tiếp nhận thanh toán thật, dùng ảnh QR gốc và nhập đúng số tiền, nội dung chuyển khoản.</li><li>Gửi thông báo để cửa hàng kiểm tra chứng từ. Không chuyển lại khi chưa rõ kết quả.</li></ol>
      </div></div>}
    <AccountFeedback error={error} />
    {report ? <div role="status" className="notice"><strong>Đã gửi thông báo — chờ cửa hàng kiểm tra.</strong><p>Chưa xác nhận nhận tiền. Không chuyển khoản lại.</p><p>Số tiền tại lúc báo: {formatVnd(report.amountVnd)} · Nội dung: {report.memo}</p><p>Mã thông báo: {report.id}</p></div> : panel.canReport ? <><p>Nút này chỉ gửi thông báo thử nghiệm; không tự đánh dấu đã thanh toán hoặc hoàn tất đơn.</p><button type="button" className="button" disabled={busy} onClick={() => void send()}>{busy ? "Đang gửi thông báo…" : "Tôi đã chuyển khoản"}</button></> : <p>Trạng thái hoặc phương thức của đơn chưa cho phép gửi thông báo MoMo. Kiểm tra khoản thu hiện có trước khi thao tác.</p>}
    <button type="button" className="text-link payment-refresh" disabled={busy} onClick={() => router.refresh()}>Kiểm tra lại thông báo</button>
  </section>;
}

export function MomoReportReview({ report }: { report: MomoReport | null }) {
  if (!report) return null;
  return <section className="panel"><h2>Thông báo chuyển khoản MoMo</h2><p className="notice">Khách báo đã chuyển — chưa có bằng chứng nhận tiền.</p><p>{formatVnd(report.amountVnd)} · {report.memo}</p><p>Mã thông báo: {report.id} · {report.reportedAt}</p><p>Dữ liệu đơn thử nghiệm. Quyền đọc đơn không cấp quyền xác nhận tài chính. Chỉ người được giao quyền tài chính mới được xác nhận dựa trên chứng từ nhận tiền thật, có nguồn và nhật ký riêng. Luồng hiện tại chưa tiếp nhận chứng từ nhận tiền thật.</p></section>;
}
