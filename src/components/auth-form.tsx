"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { accountFetch, ApiError } from "./account-api";
import { AccountFeedback } from "./account-feedback";

export function AuthForm({ register = false }: { register?: boolean }) {
  const [visible, setVisible] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState<ApiError | null>(null); const [accepted, setAccepted] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return; setBusy(true); setError(null);
    const data = new FormData(event.currentTarget);
    try {
      const result = await accountFetch<{ roles: string[] }>(register ? "auth/registrations" : "auth/session", { method: "POST", body: JSON.stringify({ loginEmail: data.get("loginEmail"), password: data.get("password"), ...(register ? { displayName: data.get("displayName") } : {}) }) });
      if (register) { setAccepted(true); event.currentTarget?.reset(); }
      else window.location.assign(result.roles.includes("Customer") ? "/tai-khoan" : "/van-hanh");
    } catch (error) { setError(error instanceof ApiError ? error : new ApiError("Chưa thể kết nối dịch vụ tài khoản.")); }
    finally { setBusy(false); }
  }
  if (accepted) return <div className="auth-success"><span className="icon-tile"><LockKeyhole size={24} /></span><h1>Yêu cầu đã được tiếp nhận.</h1><p>Nếu thông tin hợp lệ, bạn có thể dùng email và mật khẩu đã chọn để đăng nhập. Nếu đã có tài khoản, hãy dùng thông tin đăng nhập hiện tại.</p><Link className="button button-primary" href="/dang-nhap">Đến đăng nhập <ArrowRight size={18} /></Link></div>;
  return <><p className="eyebrow">Tài khoản MODEVA</p><h1>{register ? "Bắt đầu cùng MODEVA." : "Chào bạn trở lại."}</h1><p className="auth-intro">{register ? "Lưu thông tin của bạn để những lần ghé sau thuận tiện hơn." : "Một không gian riêng cho những điều bạn yêu thích."}</p>
    <form onSubmit={submit} className="stack-form" aria-label={register ? "Đăng ký tài khoản" : "Đăng nhập tài khoản"} aria-busy={busy}>
      {register && <label>Họ và tên<input required name="displayName" autoComplete="name" maxLength={100} placeholder="Tên của bạn" aria-invalid={error?.fields.some(f => f.field === "displayName") || undefined} /></label>}
      <label>Email<input required type="email" name="loginEmail" autoComplete="username" maxLength={254} placeholder="ban@example.com" aria-invalid={error?.fields.some(f => f.field === "loginEmail") || undefined} /></label>
      <label>Mật khẩu<span className="password-field"><input required type={visible ? "text" : "password"} name="password" autoComplete={register ? "new-password" : "current-password"} minLength={15} maxLength={256} aria-describedby="password-hint" aria-invalid={error?.fields.some(f => f.field === "password") || undefined} /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"} aria-pressed={visible}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button></span></label>
      <p id="password-hint" className="field-hint">15–128 ký tự. Có thể dùng một cụm từ dài, dễ nhớ.</p>
      <AccountFeedback error={error} fieldLabels={{ loginEmail: "Email", password: "Mật khẩu", displayName: "Họ và tên" }} />
      <button className="button button-primary full-width" disabled={busy}>{busy ? "Đang xử lý…" : register ? "Tạo tài khoản" : "Đăng nhập"}<ArrowRight size={18} /></button>
    </form>
    <p className="auth-switch">{register ? "Đã có tài khoản?" : "Lần đầu ghé MODEVA?"} <Link className="text-link" href={register ? "/dang-nhap" : "/dang-ky"}>{register ? "Đăng nhập" : "Tạo tài khoản"}</Link></p>
    <p className="form-footnote"><LockKeyhole size={15} aria-hidden="true" />Demo mô phỏng. Chỉ dùng thông tin thử nghiệm.</p>
  </>;
}
