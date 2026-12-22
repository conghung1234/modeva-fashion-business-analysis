"use client";
import { useState } from "react";
import type { Profile } from "@/lib/account-ui";
import { accountFetch, ApiError } from "./account-api";
import { AccountFeedback } from "./account-feedback";

type DeliveryAddress = { name: string; phone: string; addressText: string };
type SavedAddress = DeliveryAddress & { key: string; isDefault: boolean };
const blank: DeliveryAddress = { name: "", phone: "", addressText: "" };

// Address-book entries are suggestions only. The quote receives an editable copy,
// never a profile pointer, and checkout still requires consent to its snapshot.
export function DeliveryAddressFields({ accountCart, onChange }: { accountCart: boolean; onChange: () => void }) {
  const [value, setValue] = useState<DeliveryAddress>(blank), [saved, setSaved] = useState<SavedAddress[]>([]), [selected, setSelected] = useState(""), [busy, setBusy] = useState(false), [loaded, setLoaded] = useState(false), [error, setError] = useState<ApiError | null>(null);
  function edit(next: DeliveryAddress) { setValue(next); setSelected(""); onChange(); }
  async function load() {
    setBusy(true); setError(null); setSaved([]); setSelected(""); setLoaded(false);
    try {
      const profile = await accountFetch<Profile>("me/profile", { cache: "no-store" });
      // Retain only fields needed by this form. No email, profile ID or version
      // goes into the quote request, browser storage, URLs or logs.
      setSaved(profile.addresses.map(a => ({ key: a.addressKey, name: a.recipient.name, phone: a.recipient.phone ?? "", addressText: a.addressText, isDefault: a.isDefault })));
      setLoaded(true);
    } catch (e) { setError(e instanceof ApiError ? e : new ApiError("Chưa tải được sổ địa chỉ. Bạn có thể nhập địa chỉ bên dưới.")); }
    finally { setBusy(false); }
  }
  return <>
    {accountCart && <div className="address-book-picker">
      <button type="button" className="button button-secondary" disabled={busy} onClick={() => void load()}>{busy ? "Đang tải địa chỉ…" : "Tải sổ địa chỉ của tôi"}</button>
      <AccountFeedback error={error} />
      {loaded && !saved.length && <p role="status">Sổ địa chỉ chưa có mục nào. Nhập địa chỉ nhận hàng bên dưới.</p>}
      {saved.length > 0 && <label>Chọn địa chỉ đã lưu<select aria-label="Chọn địa chỉ đã lưu" value={selected} onChange={e => {
        const address = saved.find(a => a.key === e.target.value);
        setSelected(e.target.value); setValue(address ? { name: address.name, phone: address.phone, addressText: address.addressText } : blank); onChange();
      }}><option value="">Nhập địa chỉ khác</option>{saved.map((a, index) => <option key={a.key} value={a.key}>{index + 1}. {a.name} — {a.addressText}{a.isDefault ? " (mặc định)" : ""}</option>)}</select></label>}
      <p className="field-hint">Chọn địa chỉ rồi kiểm tra lại bên dưới. Sửa tại đây chỉ áp dụng cho lần mua này.</p>
    </div>}
    <label>Người nhận<input aria-label="Người nhận" name="name" maxLength={100} autoComplete="shipping name" required value={value.name} onChange={e => edit({ ...value, name: e.target.value })} /></label>
    <label>Điện thoại<input aria-label="Điện thoại" name="phone" type="tel" maxLength={30} autoComplete="shipping tel" required value={value.phone} onChange={e => edit({ ...value, phone: e.target.value })} /></label>
    <label>Địa chỉ nhận<textarea aria-label="Địa chỉ nhận" name="address" maxLength={300} autoComplete="shipping street-address" required value={value.addressText} onChange={e => edit({ ...value, addressText: e.target.value })} /></label>
  </>;
}
