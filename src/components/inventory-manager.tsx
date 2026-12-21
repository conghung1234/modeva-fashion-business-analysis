"use client";
import { useEffect, useState, type FormEvent } from "react";
import type { InventoryDocument } from "@/lib/inventory-ui";
import type { SkuChoice, StockRow } from "@/lib/stock-ui";
import { accountFetch, ApiError, useAccountMutation } from "./account-api";
import { AccountFeedback } from "./account-feedback";
type Page = { items: InventoryDocument[]; nextCursor: string | null };
type Operation = { resultId: string; nextAction: string; state: string };
const labels: Record<string, string> = { draft: "Đã chụp sổ · chờ đếm", received: "Đã ghi số đếm · chờ chốt", inspected: "Đã chốt kiểm kê", pending_review: "Chờ người độc lập duyệt", approved: "Đã duyệt · chờ người được giao áp", applied: "Đã áp điều chỉnh" };
const qty = (v: number | null) => v === null ? "Chưa rõ" : String(v);
function localNow() { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 23); }
export function InventoryManager({ skuChoices, canCount, canRequest, canApprove, canApply }: { skuChoices: (SkuChoice & { known: boolean })[]; canCount: boolean; canRequest: boolean; canApprove: boolean; canApply: boolean }) {
  const [counts, setCounts] = useState<Page>({ items: [], nextCursor: null }); const [adjustments, setAdjustments] = useState<Page>({ items: [], nextCursor: null });
  const [countId, setCountId] = useState(""); const [adjustmentId, setAdjustmentId] = useState(""); const [versions, setVersions] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(true); const [error, setError] = useState<ApiError | null>(null); const [notice, setNotice] = useState("");
  const createCount = useAccountMutation(), countAction = useAccountMutation(), createAdjustment = useAccountMutation(), adjustmentAction = useAccountMutation();
  const loading = busy || createCount.busy || countAction.busy || createAdjustment.busy || adjustmentAction.busy;
  const count = counts.items.find(d => d.id === countId), adjustment = adjustments.items.find(d => d.id === adjustmentId);
  const code = (id: string) => skuChoices.find(s => s.id === id)?.code ?? id;
  useEffect(() => {
    let active = true; async function load() { try { const [c, a] = await Promise.all([canCount ? accountFetch<Page>("ops/stock-documents?kind=count") : Promise.resolve({ items: [], nextCursor: null }), accountFetch<Page>("ops/stock-documents?kind=adjustment")]); if (active) { setCounts(c); setAdjustments(a); } } catch (e) { if (active) setError(e as ApiError); } finally { if (active) setBusy(false); } }
    void load(); return () => { active = false; };
  }, [canCount]);
  async function sourceVersions(d?: InventoryDocument) {
    if (!d) { setVersions({}); return; }
    const rows = await Promise.all(d.lines.map(l => accountFetch<StockRow>(`ops/stock/${l.skuId}`))); setVersions(Object.fromEntries(rows.map(r => [r.skuId, r.version ?? ""])));
  }
  async function refresh(cid = countId, aid = adjustmentId) {
    const [c, a] = await Promise.all([canCount ? accountFetch<Page>("ops/stock-documents?kind=count") : Promise.resolve({ items: [], nextCursor: null }), accountFetch<Page>("ops/stock-documents?kind=adjustment")]);
    const selectedCount = cid ? c.items.find(d => d.id === cid) ?? await accountFetch<InventoryDocument>(`ops/stock-documents/${cid}`) : undefined;
    const selectedAdjustment = aid ? a.items.find(d => d.id === aid) ?? await accountFetch<InventoryDocument>(`ops/stock-documents/${aid}`) : undefined;
    setCounts({ ...c, items: selectedCount && !c.items.some(d => d.id === cid) ? [...c.items, selectedCount] : c.items }); setAdjustments({ ...a, items: selectedAdjustment && !a.items.some(d => d.id === aid) ? [...a.items, selectedAdjustment] : a.items }); await sourceVersions(selectedCount);
  }
  async function reload() { setBusy(true); setError(null); try { await refresh(); } catch (e) { setError(e as ApiError); } finally { setBusy(false); } }
  async function selectCount(id: string) { setCountId(id); setBusy(true); setError(null); try { await sourceVersions(counts.items.find(d => d.id === id)); } catch (e) { setError(e as ApiError); } finally { setBusy(false); } }
  async function more(kind: "count" | "adjustment") {
    setBusy(true); try { const current = kind === "count" ? counts : adjustments; const next = await accountFetch<Page>(`ops/stock-documents?kind=${kind}&cursor=${encodeURIComponent(current.nextCursor!)}`); const result = { ...next, items: [...new Map([...current.items, ...next.items].map(d => [d.id, d])).values()] }; if (kind === "count") setCounts(result); else setAdjustments(result); } catch (e) { setError(e as ApiError); } finally { setBusy(false); }
  }
  async function after(op: Operation | undefined, message: string, cid = countId, aid = adjustmentId) {
    if (!op) return; setBusy(true); setError(null); try { setCountId(cid); setAdjustmentId(aid); await refresh(cid, aid); setNotice(message); } catch (e) { setError(e as ApiError); } finally { setBusy(false); }
  }
  async function newCount(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setNotice(""); const f = new FormData(e.currentTarget); const op = await createCount.submit<Operation>("ops/stock-documents/counts", "POST", { reference: f.get("reference"), skuIds: f.getAll("skuIds"), reason: f.get("reason") }); if (op) await after(op, "Đã chụp sổ. Chưa thay đổi tồn kho.", op.resultId);
  }
  async function recordCount(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!count) return; setNotice(""); const f = new FormData(e.currentTarget);
    const op = await countAction.submit<Operation>(`ops/stock-documents/${count.id}/record-count`, "POST", { countAt: new Date(String(f.get("countAt"))).toISOString(), lines: count.lines.map(l => ({ lineId: l.lineId, countedQty: Number(f.get(`count-${l.lineId}`)), comparisonVersion: l.comparisonVersion })), reason: f.get("reason") }, count.version); await after(op, "Đã lưu quan sát kiểm kê. Tồn kho chưa đổi.");
  }
  async function submitCount(e: FormEvent<HTMLFormElement>) { e.preventDefault(); if (!count) return; setNotice(""); const f = new FormData(e.currentTarget); const op = await countAction.submit<Operation>(`ops/stock-documents/${count.id}/submit-count`, "POST", { reason: f.get("reason") }, count.version); await after(op, "Đã chốt kết quả kiểm kê. Chưa áp điều chỉnh."); }
  async function requestAdjustment(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!count) return; setNotice(""); const f = new FormData(e.currentTarget); const chosen = new Set(f.getAll("lineIds"));
    const op = await createAdjustment.submit<Operation>("ops/stock-documents/adjustments", "POST", { reference: f.get("reference"), countDocumentId: count.id, lines: count.lines.filter(l => chosen.has(l.lineId)).map(l => ({ lineId: l.lineId, skuId: l.skuId, deltaQ: l.deltaQ, comparisonVersion: versions[l.skuId] })), reason: f.get("reason") }); if (op) await after(op, "Đã gửi đề nghị. Chờ người độc lập xét duyệt; tồn kho chưa đổi.", countId, op.resultId);
  }
  async function decide(e: FormEvent<HTMLFormElement>, action: "approve" | "apply") {
    e.preventDefault(); if (!adjustment) return; const f = new FormData(e.currentTarget);
    if (!window.confirm(action === "approve" ? "Xác nhận bạn độc lập với người đếm/người đề nghị và đã kiểm tra nguồn?" : "Áp đúng lượng đã duyệt? Sổ biến động sẽ giữ lại lịch sử.")) return;
    setNotice(""); const op = await adjustmentAction.submit<Operation>(`ops/stock-documents/${adjustment.id}/${action}-adjustment`, "POST", { reason: f.get("reason") }, adjustment.version); await after(op, action === "approve" ? "Đã duyệt và giao người áp. Tồn kho chưa đổi." : "Đã áp điều chỉnh và ghi sổ một lần.");
  }
  return <><AccountFeedback error={error} notice={notice} /><div className="stock-toolbar"><button className="button button-secondary" disabled={loading} onClick={reload}>Tải lại kiểm kê và sổ hiện hành</button><span role="status">{loading ? "Đang tải kiểm kê…" : "Đếm / đề nghị / duyệt / áp là các bước riêng"}</span></div>
    {canCount && <section className="panel"><h2>Mở đợt kiểm kê</h2><p>Chọn tối đa100SKU có số dư được xác minh. Máy chủ chụp sổ; không tự lấy0 thay số chưa rõ.</p><form className="account-form" aria-label="Mở kiểm kê" onSubmit={newCount}><fieldset disabled={loading}><label>Mã kiểm kê<input name="reference" required maxLength={80} /></label><label>SKU cần kiểm (có thể chọn nhiều)<select name="skuIds" multiple required size={6}>{skuChoices.map(s => <option value={s.id} key={s.id} disabled={!s.known}>{s.code}{s.known ? "" : " — số dư chưa rõ"}</option>)}</select></label><Reason label="Căn cứ mở đợt kiểm" /><AccountFeedback error={createCount.error} /><button className="button button-primary">Chụp sổ và mở kiểm kê</button></fieldset></form></section>}
    {canCount && <section className="panel"><h2>Kết quả kiểm kê</h2><label>Chọn kiểm kê<select value={countId} disabled={loading} onChange={e => void selectCount(e.target.value)}><option value="">Chọn phiếu kiểm kê</option>{counts.items.map(d => <option value={d.id} key={d.id}>{d.reference} — {labels[d.state]}</option>)}</select></label>{counts.nextCursor && <button className="text-button" disabled={loading} onClick={() => more("count")}>Tải thêm kiểm kê</button>}
      {count && <><p className="badge">{labels[count.state]}</p><CountTable doc={count} code={code} />{count.state === "draft" && <form className="account-form" aria-label="Ghi số đếm" key={`${count.id}:${count.version}`} onSubmit={recordCount}><fieldset disabled={loading}><p>Đếm Q gồm hàng đã dành R, không tính H cách ly hoặc I đang về.</p><label>Mốc đếm thực tế<input name="countAt" type="datetime-local" step="0.001" required /></label><button type="button" className="text-button" onClick={e => { (e.currentTarget.form!.elements.namedItem("countAt") as HTMLInputElement).value = localNow(); }}>Dùng mốc hiện tại cho quan sát này</button>{count.lines.map(l => <label key={l.lineId}>Số đếm {code(l.skuId)}<input name={`count-${l.lineId}`} type="number" min={0} max={1000000} step={1} required /></label>)}<Reason label="Nguồn / cách đếm và lý do" /><AccountFeedback error={countAction.error} /><button className="button button-primary">Lưu số đếm</button></fieldset></form>}
      {count.state === "received" && <form aria-label="Chốt kiểm kê" className="account-form" onSubmit={submitCount}><fieldset disabled={loading}><Reason label="Lý do chốt kết quả" /><AccountFeedback error={countAction.error} /><button className="button button-primary">Chốt kết quả kiểm kê</button></fieldset></form>}
      {count.state === "inspected" && (count.lines.every(l => l.deltaQ === 0) ? <p>Không có chênh lệch. Không tạo tác động kho để đủ quy trình.</p> : canRequest && <form aria-label="Đề nghị điều chỉnh" className="account-form" key={`${count.id}:${count.version}`} onSubmit={requestAdjustment}><fieldset disabled={loading}><h3>Đề nghị từ phần lệch đã chốt</h3><label>Mã đề nghị<input name="reference" maxLength={80} required /></label>{count.lines.filter(l => l.deltaQ !== 0).map(l => <label className="checkbox-label" key={l.lineId}><input type="checkbox" name="lineIds" value={l.lineId} defaultChecked />{code(l.skuId)} · ΔQ {l.deltaQ} (giữ nguyên căn cứ đếm)</label>)}<Reason label="Giải thích chênh lệch / nguồn đề nghị" /><AccountFeedback error={createAdjustment.error} /><button className="button button-primary">Gửi đề nghị điều chỉnh</button></fieldset></form>)}</>}
    </section>}
    <section className="panel"><h2>Đề nghị điều chỉnh</h2><p>Người duyệt phải khác người đếm và người đề nghị theo định danh. Người được giao mới áp; sau duyệt mà tồn đổi thì cần duyệt lại.</p><label>Chọn đề nghị<select value={adjustmentId} disabled={loading} onChange={e => { setAdjustmentId(e.target.value); setNotice(""); }}><option value="">Chọn đề nghị cần xem</option>{adjustments.items.map(d => <option value={d.id} key={d.id}>{d.reference} — {labels[d.state]}</option>)}</select></label>{adjustments.nextCursor && <button className="text-button" disabled={loading} onClick={() => more("adjustment")}>Tải thêm đề nghị</button>}
    {adjustment && <><p className="badge">{labels[adjustment.state]}</p><CountTable doc={adjustment} code={code} />{adjustment.state !== "applied" && <><AccountFeedback error={adjustmentAction.error} />{canApprove && <form aria-label="Duyệt điều chỉnh" className="account-form" onSubmit={e => void decide(e, "approve")}><fieldset disabled={loading}><Reason label="Căn cứ duyệt độc lập" /><button className="button button-primary">{adjustment.state === "approved" ? "Duyệt lại theo sổ hiện hành" : "Duyệt đề nghị"}</button></fieldset></form>}{canApply && adjustment.state === "approved" && <form aria-label="Áp điều chỉnh" className="account-form" onSubmit={e => void decide(e, "apply")}><fieldset disabled={loading}><p>Người đề nghị còn quyền được giao áp; nếu không đủ quyền, hệ thống giao cho người duyệt đủ capability. Máy chủ kiểm lại lúc ghi.</p><Reason label="Lý do thực hiện quyết định" /><button className="button button-primary">Áp điều chỉnh đã duyệt</button></fieldset></form>}</>}{adjustment.state === "applied" && <p>Đã ghi sổ. Bạn có thể xem trước/sau trong không gian Kho &amp; nhập hàng.</p>}</>}
    {!loading && !adjustments.items.length && <p>Chưa có đề nghị trong phạm vi được phép.</p>}</section>
  </>;
}
function Reason({ label }: { label: string }) { return <label>{label}<textarea name="reason" maxLength={500} required /></label>; }
function CountTable({ doc, code }: { doc: InventoryDocument; code: (id: string) => string }) { return <div className="table-scroll"><table><caption>{doc.kind === "count" ? "Sổ tại mốc đếm và quan sát Q" : "Căn cứ đã chốt của đề nghị / quyết định"}</caption><thead><tr><th>SKU</th><th>Sổ Q</th><th>{doc.kind === "count" ? "Số đếm" : "Q sau đề nghị"}</th><th>ΔQ</th></tr></thead><tbody>{doc.lines.map(l => <tr key={l.lineId}><th scope="row">{code(l.skuId)}</th><td>{qty(l.qAtCount)}</td><td>{qty(l.countedQty)}</td><td>{qty(l.deltaQ)}</td></tr>)}</tbody></table></div>; }
