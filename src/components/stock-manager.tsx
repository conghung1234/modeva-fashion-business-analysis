"use client";
import { useEffect, useState, type FormEvent } from "react";
import type { StockRow, Receipt, Movement, SkuChoice } from "@/lib/stock-ui";
import { accountFetch, ApiError, useAccountMutation } from "./account-api";
import { AccountFeedback } from "./account-feedback";

type Page<T> = { items: T[]; nextCursor: string | null };
const states: Record<string, string> = { draft: "Bản nháp", received: "Đã ghi thực nhận · chờ xác nhận", applied: "Đã áp kho", pending_review: "Cần đối soát · chưa áp kho" };
const quantity = (n: number | null | undefined) => n === null || n === undefined ? "Chưa rõ" : String(n);
const stockLabel = (s?: string) => s === "in_stock" ? "Còn hàng" : s === "out_of_stock" ? "Tạm hết" : "Chưa xác định";
export function StockManager({ full, canRecord, canAccept, skuChoices }: { full: boolean; canRecord: boolean; canAccept: boolean; skuChoices: SkuChoice[] }) {
  const [stock, setStock] = useState<Page<StockRow>>({ items: [], nextCursor: null }); const [receipts, setReceipts] = useState<Page<Receipt>>({ items: [], nextCursor: null });
  const [selected, setSelected] = useState(""); const [action, setAction] = useState("count"); const [loading, setLoading] = useState(true); const [error, setError] = useState<ApiError | null>(null);
  const [createLines, setCreateLines] = useState([{ lineId: "initial1", skuId: skuChoices[0]?.id ?? "" }]); const [notice, setNotice] = useState("");
  const [movements, setMovements] = useState<Page<Movement>>({ items: [], nextCursor: null }); const [movementSku, setMovementSku] = useState("");
  const mutation = useAccountMutation(); const createMutation = useAccountMutation(); const busy = loading || mutation.busy || createMutation.busy;
  const receipt = receipts.items.find(d => d.id === selected); const code = (id: string) => skuChoices.find(s => s.id === id)?.code ?? id;
  useEffect(() => {
    let active = true;
    async function start() { try {
      const [balances, docs] = await Promise.all([accountFetch<Page<StockRow>>("ops/stock"), full ? accountFetch<Page<Receipt>>("ops/stock-documents?kind=receipt") : Promise.resolve({ items: [], nextCursor: null })]);
      if (active) { setStock(balances); setReceipts(docs); }
    } catch (e) { if (active) setError(e as ApiError); } finally { if (active) setLoading(false); } }
    void start(); return () => { active = false; };
  }, [full]);
  async function refresh(id = selected) {
    const [balances, docs] = await Promise.all([accountFetch<Page<StockRow>>("ops/stock"), full ? accountFetch<Page<Receipt>>("ops/stock-documents?kind=receipt") : Promise.resolve({ items: [], nextCursor: null })]);
    const current = id && !docs.items.some(d => d.id === id) ? await accountFetch<Receipt>(`ops/stock-documents/${id}`) : null;
    // Retain off-page rows after a successful write; never mistake them for new records.
    setStock(balances); setReceipts({ ...docs, items: current ? [...docs.items, current] : docs.items });
    if (movementSku) setMovements(await accountFetch<Page<Movement>>(`ops/stock/${movementSku}/movements`));
  }
  async function reload() { setLoading(true); setError(null); try { await refresh(); } catch (e) { setError(e as ApiError); } finally { setLoading(false); } }
  async function more(kind: "stock" | "receipt" | "movement") {
    setLoading(true); setError(null);
    try {
      if (kind === "stock") { const page = await accountFetch<Page<StockRow>>(`ops/stock?cursor=${encodeURIComponent(stock.nextCursor!)}`); setStock({ ...page, items: [...new Map([...stock.items, ...page.items].map(x => [x.skuId, x])).values()] }); }
      if (kind === "receipt") { const page = await accountFetch<Page<Receipt>>(`ops/stock-documents?kind=receipt&cursor=${encodeURIComponent(receipts.nextCursor!)}`); setReceipts({ ...page, items: [...new Map([...receipts.items, ...page.items].map(x => [x.id, x])).values()] }); }
      if (kind === "movement") { const page = await accountFetch<Page<Movement>>(`ops/stock/${movementSku}/movements?cursor=${encodeURIComponent(movements.nextCursor!)}`); setMovements({ ...page, items: [...movements.items, ...page.items] }); }
    } catch (e) { setError(e as ApiError); } finally { setLoading(false); }
  }
  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setNotice(""); setError(null); const form = new FormData(e.currentTarget);
    const input = { reference: form.get("reference"), supplierEvidenceRef: form.get("supplierEvidenceRef"), sourceReceiptKey: form.get("sourceReceiptKey"), lines: createLines.map(l => ({ lineId: l.lineId, skuId: l.skuId, expectedQty: form.get(`expected-${l.lineId}`) === "" ? null : Number(form.get(`expected-${l.lineId}`)) })), reason: form.get("reason") };
    const op = await createMutation.submit<{ result: Receipt }>("ops/stock-documents/receipts", "POST", input);
    if (!op) return;
    setLoading(true); try { setSelected(op.result.id); setAction("count"); await refresh(op.result.id); setNotice("Đã lưu phiếu nháp. Chưa cộng hàng vào tồn kho."); } catch (e) { setError(e as ApiError); } finally { setLoading(false); }
  }
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!receipt) return; setNotice(""); setError(null); const form = new FormData(e.currentTarget); const val = (key: string) => String(form.get(key) ?? "");
    let input;
    if (action === "count") input = { physicalReceiptRef: val("physical"), occurredAt: val("occurredAt") ? new Date(val("occurredAt")).toISOString() : null, lines: receipt.lines.map(l => ({ lineId: l.lineId, receivedQty: Number(form.get(`received-${l.lineId}`)) })), reason: val("reason") };
    else if (action === "accept") input = { lines: receipt.lines.map(l => ({ lineId: l.lineId, goodQty: Number(form.get(`good-${l.lineId}`)), quarantineQty: Number(form.get(`held-${l.lineId}`)), inspectionRef: val(`inspection-${l.lineId}`) })), reason: val("reason") };
    else input = { lines: receipt.lines.filter(l => Number(form.get(`qualify-${l.lineId}`)) > 0).map(l => ({ lineId: l.lineId, qualifiedQty: Number(form.get(`qualify-${l.lineId}`)), inspectionRef: val(`inspection-${l.lineId}`) })), reason: val("reason") };
    if (action !== "count" && !window.confirm(action === "accept" ? "Xác nhận thực nhận và phân loại? Hàng đạt vào Q, hàng cách ly vào H." : "Chuyển đúng phần hàng đã kiểm đạt từ H sang Q?")) return;
    const suffix = action === "count" ? "record-count" : action === "accept" ? "accept-receipt" : "qualify-held";
    const op = await mutation.submit<{ state: string; nextAction: string; result: Receipt }>(`ops/stock-documents/${receipt.id}/${suffix}`, "POST", input, receipt.version);
    if (!op) return;
    setLoading(true); try { await refresh(); setNotice(op.state === "needs_review" ? `Chưa áp kho: ${op.nextAction}` : action === "count" ? "Đã lưu thực nhận. Chưa cộng hàng vào tồn kho." : "Đã ghi sổ và cập nhật tồn kho."); } catch (e) { setError(e as ApiError); } finally { setLoading(false); }
  }
  async function showMovements(id: string) { setLoading(true); setError(null); try { setMovements(await accountFetch<Page<Movement>>(`ops/stock/${id}/movements`)); setMovementSku(id); } catch (e) { setError(e as ApiError); } finally { setLoading(false); } }
  return <><AccountFeedback error={error} notice={notice.startsWith("Chưa áp kho") ? undefined : notice} />{notice.startsWith("Chưa áp kho") && <div role="status" className="notice">{notice}</div>}<div className="stock-toolbar"><button className="button button-secondary" onClick={reload} disabled={busy}>Tải lại dữ liệu kho</button><span role="status">{loading ? "Đang tải dữ liệu kho…" : "Dữ liệu mô phỏng · xem chưa giữ hàng"}</span></div>
    <section className="panel"><h2>{full ? "Tồn kho theo SKU" : "Tình trạng hàng trong việc được giao"}</h2><p>{full ? "Q gồm R · A = Q − R · H cách ly · I dự kiến theo nguồn. Thiếu số dư đầu kỳ hiển thị chưa rõ." : "Chỉ hiển thị tình trạng cần cho phần việc đang được giao."}</p><div className="table-scroll"><table><caption>{full ? "Số dư và lượng dự kiến" : "Khả dụng theo phân công"}</caption><thead><tr><th>SKU</th>{full ? <><th>Q</th><th>R</th><th>A</th><th>H</th><th>I</th><th>Sổ nguồn</th></> : <th>Tình trạng</th>}</tr></thead><tbody>{stock.items.map(s => <tr key={s.skuId}><th scope="row">{code(s.skuId)}</th>{s.view === "balance" ? <><td>{quantity(s.q)}</td><td>{quantity(s.r)}</td><td>{quantity(s.a)}</td><td>{quantity(s.h)}</td><td>{quantity(s.incoming)}</td><td><button className="text-button" disabled={busy} onClick={() => showMovements(s.skuId)}>Xem sổ</button></td></> : <td>{stockLabel(s.availability)}</td>}</tr>)}</tbody></table></div>{!loading && !stock.items.length && <p className="empty-state">Chưa có SKU trong phạm vi được phép.</p>}{stock.nextCursor && <button disabled={busy} className="text-button" onClick={() => more("stock")}>Tải thêm số dư</button>}</section>
    {full && movementSku && <section className="panel"><h2>Sổ biến động — {code(movementSku)}</h2><p>Mỗi dòng gắn nguồn và thao tác. Mốc chưa rõ được giữ nguyên.</p><div className="movement-list">{movements.items.map(m => <article className="movement-entry" key={m.id}><strong>{m.effectType === "receive" ? "Nhận hàng" : m.effectType === "qualify_held" ? "Kiểm đạt hàng cách ly" : "Mở số dư đầu kỳ mô phỏng"}</strong><p>Q {m.qBefore} → {m.qAfter} · R {m.rBefore} → {m.rAfter} · H {m.hBefore} → {m.hAfter}</p><p>ΔQ {m.deltaQ} · ΔR {m.deltaR} · ΔH {m.deltaH}</p><p>Nguồn: {m.sourceRef}</p><p className="muted">Xảy ra: {m.occurredAt ? new Date(m.occurredAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }) : "Chưa rõ"} · Ghi sổ: {new Date(m.recordedAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p></article>)}</div>{!movements.items.length && <p>Chưa có tác động được ghi sổ.</p>}{movements.nextCursor && <button disabled={busy} className="text-button" onClick={() => more("movement")}>Tải thêm biến động</button>}</section>}
    {full && <section className="panel"><h2>Phiếu nhập hàng</h2><label>Chọn phiếu<select disabled={busy} value={selected} onChange={e => { setSelected(e.target.value); const d = receipts.items.find(d => d.id === e.target.value); setAction(d?.state === "applied" ? "qualify" : d?.state === "received" && canAccept ? "accept" : "count"); setNotice(""); }}><option value="">Chọn phiếu để ghi thực nhận / kiểm hàng</option>{receipts.items.map(d => <option key={d.id} value={d.id}>{d.reference} — {states[d.state] ?? d.state}</option>)}</select></label>{receipts.nextCursor && <button disabled={busy} className="text-button" onClick={() => more("receipt")}>Tải thêm phiếu nhập</button>}
    {receipt && <><p className="badge">{states[receipt.state] ?? receipt.state}</p><div className="table-scroll"><table><caption>Đối chiếu dự kiến / thực nhận / phân loại</caption><thead><tr><th>SKU</th><th>Dự kiến</th><th>Thực nhận</th><th>Đạt</th><th>Cách ly còn</th></tr></thead><tbody>{receipt.lines.map(l => <tr key={l.lineId}><th scope="row">{code(l.skuId)}</th><td>{quantity(l.expectedQty)}</td><td>{quantity(l.receivedQty)}</td><td>{quantity(l.goodQty)}</td><td>{quantity(l.quarantineQty)}</td></tr>)}</tbody></table></div><p>Chứng từ thực nhận: {receipt.physicalReceiptRef ?? "Chưa ghi nhận"}</p>
      <label>Bước xử lý<select disabled={busy} value={action} onChange={e => setAction(e.target.value)}>{canRecord && receipt.state !== "applied" && <option value="count">Ghi thực nhận / bổ sung nguồn</option>}{canAccept && receipt.state === "received" && <option value="accept">Kiểm và xác nhận nhập kho</option>}{canAccept && receipt.state === "applied" && <option value="qualify">Kiểm đạt hàng cách ly</option>}</select></label>
      {(canRecord && action === "count" && receipt.state !== "applied" || canAccept && action === "accept" && receipt.state === "received" || canAccept && action === "qualify" && receipt.state === "applied") && <form aria-label="Xử lý phiếu nhập" className="account-form" key={`${receipt.id}:${receipt.version}:${action}`} onSubmit={save}><fieldset disabled={busy}>
        {action === "count" && <><label>Mã chứng từ thực nhận<input name="physical" required maxLength={120} defaultValue={receipt.physicalReceiptRef ?? ""} /></label><label>Thời điểm xảy ra (bỏ trống nếu chưa rõ)<input name="occurredAt" type="datetime-local" /></label></>}
        {receipt.lines.map(l => <div className="receipt-line" key={l.lineId}><h3>{code(l.skuId)}</h3>{action === "count" ? <QuantityField name={`received-${l.lineId}`} label="Số lượng thực nhận" initial={l.receivedQty} /> : action === "accept" ? <><p>Thực nhận: {quantity(l.receivedQty)}</p><QuantityField name={`good-${l.lineId}`} label="Số lượng đạt" /><QuantityField name={`held-${l.lineId}`} label="Số lượng cách ly / chờ kiểm" /><label>Căn cứ kiểm hàng<input name={`inspection-${l.lineId}`} maxLength={120} required /></label></> : l.quarantineQty && l.quarantineQty > 0 ? <><QuantityField name={`qualify-${l.lineId}`} label="Số lượng vừa kiểm đạt" required={false} /><label>Căn cứ kiểm lại<input name={`inspection-${l.lineId}`} maxLength={120} /></label></> : <p>Không còn phần cách ly của dòng này.</p>}</div>)}
        <label>Lý do xử lý<textarea name="reason" maxLength={500} required /></label><AccountFeedback error={mutation.error} /><button className="button button-primary" disabled={busy}>{mutation.busy ? "Đang lưu…" : action === "count" ? "Lưu thực nhận" : action === "accept" ? "Xác nhận nhập kho" : "Chuyển hàng đạt vào Q"}</button>
      </fieldset></form>}</>}
    </section>}
    {full && canRecord && <section className="panel"><h2>Tạo phiếu nhập</h2><p>Ghi nguồn dự kiến và từng đợt giao riêng. Tạo phiếu chưa cộng Q/H. Với cùng nguồn NCC và SKU, nhập cùng tổng lượng dự kiến qua các đợt.</p><form className="account-form" aria-label="Tạo phiếu nhập" onSubmit={create}><fieldset disabled={busy}><label>Mã phiếu nội bộ<input name="reference" required maxLength={80} /></label><label>Nguồn NCC / chứng từ dự kiến<input name="supplierEvidenceRef" required maxLength={120} /></label><label>Mã nguồn của lần giao này<input name="sourceReceiptKey" required maxLength={120} /></label>
      {createLines.map((l, i) => <div className="receipt-line" key={l.lineId}><label>SKU dòng {i + 1}<select value={l.skuId} onChange={e => setCreateLines(createLines.map(x => x.lineId === l.lineId ? { ...x, skuId: e.target.value } : x))} required><option value="">Chọn SKU</option>{skuChoices.map(s => <option key={s.id} value={s.id}>{s.code}</option>)}</select></label><QuantityField name={`expected-${l.lineId}`} label={`Dự kiến dòng ${i + 1} (bỏ trống nếu chưa rõ)`} required={false} />{createLines.length > 1 && <button className="text-button" type="button" onClick={() => setCreateLines(createLines.filter(x => x.lineId !== l.lineId))}>Bỏ dòng {i + 1}</button>}</div>)}<button type="button" className="text-button" disabled={createLines.length >= 100} onClick={() => setCreateLines([...createLines, { lineId: crypto.randomUUID(), skuId: "" }])}>Thêm dòng SKU</button><label>Lý do lập phiếu<textarea name="reason" maxLength={500} required /></label><AccountFeedback error={createMutation.error} /><button className="button button-primary" disabled={busy}>Lưu phiếu nháp</button></fieldset></form></section>}
  </>;
}
function QuantityField({ name, label, initial, required = true }: { name: string; label: string; initial?: number | null; required?: boolean }) { return <label>{label}<input type="number" name={name} min={0} max={1000000} step={1} required={required} defaultValue={initial ?? ""} /></label>; }
