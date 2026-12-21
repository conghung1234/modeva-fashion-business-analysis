"use client";
import { useState, type FormEvent } from "react";
import { MapPin, Plus, Trash2, UserRound } from "lucide-react";
import { type Profile, type Address, type Contact } from "@/lib/account-ui";
import { useAccountMutation } from "./account-api";
import { AccountFeedback } from "./account-feedback";

export function ContactFields({ value, onChange, prefix = "contact" }: { value: Contact; onChange: (next: Contact) => void; prefix?: string }) {
  return <div className="form-grid"><label className="span-all">Họ và tên<input name={`${prefix}-name`} autoComplete="name" required value={value.name} maxLength={100} onChange={e => onChange({ ...value, name: e.target.value })} /></label><label>Số điện thoại <span className="optional">(tùy chọn)</span><input name={`${prefix}-phone`} autoComplete="tel" type="tel" maxLength={30} value={value.phone ?? ""} onChange={e => onChange({ ...value, phone: e.target.value || null })} /></label><label>Email liên hệ <span className="optional">(tùy chọn)</span><input name={`${prefix}-email`} autoComplete="email" type="email" maxLength={254} value={value.email ?? ""} onChange={e => onChange({ ...value, email: e.target.value || null })} /></label></div>;
}
export function ProfileEditor({ initial }: { initial: Profile }) {
  const [profile, setProfile] = useState(initial); const [contact, setContact] = useState<Contact>(initial.contact); const [addresses, setAddresses] = useState<Address[]>(initial.addresses);
  const info = useAccountMutation(); const address = useAccountMutation();
  async function saveContact(e: FormEvent) {
    e.preventDefault(); const result = await info.submit<Profile>("me/profile", "PATCH", { contact: { name: contact.name, phone: contact.phone, email: contact.email } }, profile.version);
    if (result) { setProfile(result); setContact(result.contact); }
  }
  async function saveAddresses(e: FormEvent) {
    e.preventDefault(); const result = await address.submit<Profile>("me/addresses", "PUT", { addresses }, profile.version);
    if (result) { setProfile(result); setAddresses(result.addresses); }
  }
  const updateAddress = (key: string, next: Partial<Address>) => setAddresses(addresses.map(a => a.addressKey === key ? { ...a, ...next } : a));
  return <><form className="panel stack-form" onSubmit={saveContact} aria-label="Thông tin cá nhân" aria-busy={info.busy}><div className="panel-heading"><span className="icon-tile"><UserRound size={20} /></span><div><h2>Thông tin cá nhân</h2><p>Luôn là thông tin hiện tại của bạn.</p></div></div><ContactFields value={contact} onChange={setContact} /><p className="field-hint">Thay email liên hệ không thay email đăng nhập. Thông tin tự khai chưa được xác minh.</p><AccountFeedback error={info.error} notice={info.notice} /><div className="form-actions"><button className="button button-primary" disabled={info.busy || address.busy}>{info.busy ? "Đang lưu…" : "Lưu thông tin"}</button></div></form>
    <form id="dia-chi" className="panel stack-form" onSubmit={saveAddresses} aria-label="Sổ địa chỉ" aria-busy={address.busy}><div className="panel-heading"><span className="icon-tile"><MapPin size={20} /></span><div><h2>Sổ địa chỉ</h2><p>Tối đa 10 địa chỉ, chọn một địa chỉ mặc định.</p></div></div>
      {!addresses.length && <div className="address-empty"><MapPin size={28} /><h3>Chưa có địa chỉ nào</h3><p>Thêm địa chỉ bạn muốn dùng cho những lần ghé sau.</p></div>}
      {addresses.map((a, index) => <fieldset className="address-card" key={a.addressKey}><legend>Địa chỉ {index + 1}</legend><ContactFields prefix={`address-${index}`} value={a.recipient} onChange={recipient => updateAddress(a.addressKey, { recipient })} /><label>Địa chỉ nhận hàng<textarea required maxLength={300} value={a.addressText} onChange={e => updateAddress(a.addressKey, { addressText: e.target.value })} autoComplete="street-address" /></label><div className="address-bottom"><label className="checkbox-label"><input type="checkbox" checked={a.isDefault} onChange={e => setAddresses(addresses.map(x => ({ ...x, isDefault: x.addressKey === a.addressKey ? e.target.checked : false })))} />Địa chỉ mặc định</label><button type="button" className="text-button danger-text" aria-label={`Xóa địa chỉ ${index + 1}`} onClick={() => setAddresses(addresses.filter(x => x.addressKey !== a.addressKey))}><Trash2 size={16} />Xóa địa chỉ</button></div></fieldset>)}
      <AccountFeedback error={address.error} notice={address.notice} /><div className="form-actions split-actions"><button type="button" className="button button-secondary" disabled={addresses.length >= 10 || address.busy} onClick={() => setAddresses([...addresses, { addressKey: crypto.randomUUID(), recipient: { name: contact.name, phone: contact.phone, email: contact.email }, addressText: "", isDefault: addresses.length === 0 }])}><Plus size={17} />Thêm địa chỉ</button><button className="button button-primary" disabled={address.busy || info.busy}>{address.busy ? "Đang lưu…" : "Lưu sổ địa chỉ"}</button></div><p className="field-hint">Đổi địa chỉ không sửa thông tin đã chốt trên đơn hàng trước đó.</p>
    </form></>;
}
