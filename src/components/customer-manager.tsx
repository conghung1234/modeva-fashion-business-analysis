"use client";
import { useState, type FormEvent } from "react";
import { UserRound } from "lucide-react";
import { type CustomerWork, type Contact, type Operation } from "@/lib/account-ui";
import { accountFetch, ApiError, useAccountMutation } from "./account-api";
import { AccountFeedback } from "./account-feedback";
import { ContactFields } from "./profile-editor";

export function CustomerManager({ initial, initialCursor, sources: initialSources }: { initial: CustomerWork[]; initialCursor: string | null; sources: { id: string; label: string; contact: Contact | null }[] }) {
  const [sources, setSources] = useState(initialSources); const [sourceId, setSourceId] = useState(""); const [newContact, setNewContact] = useState<Contact>({ name: "", phone: null, email: null }); const [createReason, setCreateReason] = useState("");
  const [items, setItems] = useState(initial); const [cursor, setCursor] = useState(initialCursor); const [selected, setSelected] = useState<CustomerWork | null>(null); const [contact, setContact] = useState<Contact>({ name: "", phone: null, email: null }); const [reason, setReason] = useState(""); const [loading, setLoading] = useState(false); const [loadError, setLoadError] = useState<ApiError | null>(null);
  const mutation = useAccountMutation();
  const create = useAccountMutation();
  async function add(e: FormEvent) {
    e.preventDefault();
    const result = await create.submit<Operation>("ops/customers", "POST", { requestId: sourceId, contact: newContact, reason: createReason });
    if (result?.resultId) {
      try { const customer = await accountFetch<CustomerWork>(`ops/customers/${result.resultId}`); setItems([...items, customer]); setSources(sources.filter(s => s.id !== sourceId)); setSourceId(""); setCreateReason(""); }
      catch { setLoadError(new ApiError("Đã tạo hồ sơ. Hãy tải lại để xem phần việc hiện tại.")); }
    }
  }
  async function save(e: FormEvent) {
    e.preventDefault(); if (!selected) return;
    const result = await mutation.submit<CustomerWork>(`ops/customers/${selected.id}`, "PATCH", { contact: { name: contact.name, phone: contact.phone, email: contact.email }, reason }, selected.version);
    if (result) { setItems(items.map(c => c.id === result.id ? result : c)); setSelected(result); }
  }
  return <><div className="notice notice-info">Chỉ hồ sơ liên quan đến yêu cầu hoặc đơn đang được giao cho bạn. Thay đổi liên hệ không gộp tài khoản và không sửa dữ liệu trên đơn cũ.</div><section className="panel"><div className="panel-heading"><UserRound size={22} /><div><h2>Hồ sơ trong phần việc</h2><p>Dữ liệu liên hệ mô phỏng, chưa xác minh danh tính.</p></div></div>{items.length ? <div className="staff-list">{items.map(c => <article className="staff-row" key={c.id}><div className="avatar" aria-hidden="true">{c.contact.name.slice(0, 1)}</div><div className="staff-identity"><h3>{c.contact.name}</h3><p>{c.contact.email ?? "Chưa cung cấp email"}</p></div><span className="badge">Chưa xác minh</span><button className="button button-secondary compact-button" onClick={() => { setSelected(c); setContact(c.contact); setReason(""); }}>Cập nhật liên hệ</button></article>)}</div> : <div className="address-empty"><UserRound size={27} /><h3>Chưa có hồ sơ trong phần việc</h3><p>Hồ sơ sẽ xuất hiện khi bạn được giao yêu cầu hoặc đơn liên quan.</p></div>}{cursor && <button disabled={loading} className="button button-secondary" onClick={async () => { setLoading(true); try { const next = await accountFetch<{ items: CustomerWork[]; nextCursor: string | null }>(`ops/customers?cursor=${encodeURIComponent(cursor)}`); setItems([...items, ...next.items]); setCursor(next.nextCursor); } catch { setLoadError(new ApiError("Chưa tải được hồ sơ tiếp theo.")); } finally { setLoading(false); } }}>Xem thêm hồ sơ</button>}<AccountFeedback error={loadError} /></section>
    {selected && <form className="panel stack-form" aria-label="Cập nhật liên hệ khách" onSubmit={save}><div className="panel-heading"><UserRound size={22} /><div><h2>Cập nhật liên hệ</h2><p>{selected.contact.name}</p></div></div><ContactFields value={contact} onChange={setContact} /><label>Lý do thay đổi<textarea required maxLength={500} value={reason} onChange={e => setReason(e.target.value)} /></label><AccountFeedback error={mutation.error} notice={mutation.notice} /><div className="form-actions"><button type="button" className="button button-secondary" onClick={() => setSelected(null)}>Đóng</button><button disabled={mutation.busy} className="button button-primary">Lưu liên hệ</button></div></form>}
    {sources.length > 0 && <form className="panel stack-form" aria-label="Tạo hồ sơ từ yêu cầu" onSubmit={add}><div className="panel-heading"><UserRound size={22} /><div><h2>Tạo hồ sơ từ yêu cầu</h2><p>Chỉ yêu cầu đang được giao và chưa có hồ sơ khách.</p></div></div><label>Yêu cầu đang phụ trách<select required value={sourceId} onChange={e => { setSourceId(e.target.value); const c = sources.find(s => s.id === e.target.value)?.contact; setNewContact(c ? { name: c.name, email: c.email, phone: c.phone } : { name: "", email: null, phone: null }); }}><option value="">Chọn yêu cầu</option>{sources.map(s => <option value={s.id} key={s.id}>{s.label}</option>)}</select></label><ContactFields prefix="new-customer" value={newContact} onChange={setNewContact} /><label>Lý do tạo<textarea required maxLength={500} value={createReason} onChange={e => setCreateReason(e.target.value)} /></label><p className="field-hint">Hồ sơ mới chưa xác minh và không tự liên kết tài khoản có cùng email.</p><AccountFeedback error={create.error} notice={create.notice} /><div className="form-actions"><button className="button button-primary" disabled={create.busy}>Tạo hồ sơ chưa xác minh</button></div></form>}
  </>;
}
