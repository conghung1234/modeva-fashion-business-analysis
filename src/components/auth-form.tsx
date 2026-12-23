"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { accountFetch, ApiError } from "./account-api";
import { AccountFeedback } from "./account-feedback";
import { safeReturnTo } from "@/lib/auth-navigation";
import { authFieldErrors, normalizeLoginEmail, PASSWORD_HINT, type AuthField, type AuthErrors, type AuthValues } from "@/lib/auth-validation";

function formValues(form: HTMLFormElement): AuthValues {
  const data = new FormData(form);
  return { loginEmail: String(data.get("loginEmail") ?? ""), password: String(data.get("password") ?? ""), displayName: String(data.get("displayName") ?? ""), confirmPassword: String(data.get("confirmPassword") ?? "") };
}
function FieldError({ field, errors }: { field: AuthField; errors: AuthErrors }) {
  return errors[field] ? <span id={field + "-error"} className="auth-field-error" aria-live="polite">{errors[field]}</span> : null;
}
function PasswordField({ confirm = false, register, errors, check }: { confirm?: boolean; register: boolean; errors: AuthErrors; check: (field: AuthField, form: HTMLFormElement) => void }) {
  const [visible, setVisible] = useState(false);
  const field = confirm ? "confirmPassword" : "password";
  const label = confirm ? "Xác nhận mật khẩu" : "Mật khẩu";
  return <div className="auth-field"><label htmlFor={field}>{label}</label><span className="password-field">
    <input id={field} required name={field} type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"} aria-invalid={!!errors[field] || undefined} aria-describedby={((register && !confirm ? "password-hint " : "") + (errors[field] ? field + "-error" : "")).trim() || undefined} onBlur={event => check(field, event.currentTarget.form!)} onChange={event => { if (errors[field]) check(field, event.currentTarget.form!); }} />
    <button type="button" onClick={() => setVisible(!visible)} aria-label={(visible ? "Ẩn" : "Hiện") + (confirm ? " xác nhận mật khẩu" : " mật khẩu")} aria-pressed={visible}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button>
  </span><FieldError field={field} errors={errors} /></div>;
}

export function AuthForm({ register = false, next, reason }: { register?: boolean; next?: string; reason?: string }) {
  const [fragment,setFragment] = useState("");
  useEffect(()=>{setFragment(window.location.hash);},[]);
  const target = safeReturnTo(next && !next.includes("#") ? next+fragment : next);
  const loginHref = target ? `/dang-nhap?${new URLSearchParams({next:target,reason:"required"})}` : "/dang-nhap";
  const registerHref = target ? `/dang-ky?${new URLSearchParams({next:target})}` : "/dang-ky";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [fields, setFields] = useState<AuthErrors>({});
  const [accepted, setAccepted] = useState(false);
  function check(field: AuthField, form: HTMLFormElement) {
    const next = authFieldErrors(formValues(form), register);
    setFields(previous => ({ ...previous, [field]: next[field], ...(field === "password" && previous.confirmPassword ? { confirmPassword: next.confirmPassword } : {}) }));
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return;
    const form = event.currentTarget, value = formValues(form);
    const next = authFieldErrors(value, register);
    setError(null); setFields(next);
    if (Object.keys(next).length) { (form.elements.namedItem(Object.keys(next)[0]) as HTMLInputElement | null)?.focus(); return; }
    setBusy(true);
    try {
      const result = await accountFetch<{ roles: string[] }>(register ? "auth/registrations" : "auth/session", { method: "POST", body: JSON.stringify({ loginEmail: normalizeLoginEmail(value.loginEmail), password: value.password, ...(register ? { displayName: value.displayName, confirmPassword: value.confirmPassword } : {}) }) });
      if (register) { form.reset(); setAccepted(true); }
      else window.location.assign(safeReturnTo(target ? target + (!target.includes("#") ? window.location.hash : "") : undefined) ?? (result.roles.includes("Customer") ? "/tai-khoan" : "/van-hanh"));
    } catch (caught) {
      const failure = caught instanceof ApiError ? caught : new ApiError("Chưa thể kết nối dịch vụ tài khoản.");
      const inline: AuthErrors = {};
      for (const item of failure.fields) if (["loginEmail", "password", "displayName", "confirmPassword"].includes(item.field)) inline[item.field as AuthField] = item.message;
      if (Object.keys(inline).length) {
        setFields(inline); (form.elements.namedItem(Object.keys(inline)[0]) as HTMLInputElement | null)?.focus();
      } else setError(failure);
    } finally { setBusy(false); }
  }
  if (accepted) return <div className="auth-success"><span className="icon-tile"><LockKeyhole size={24} /></span><h1>Đăng ký thành công.</h1><p>Bạn có thể dùng email và mật khẩu vừa tạo để đăng nhập. Email của bạn chưa được xác minh.</p><Link className="button button-primary" href={loginHref}>Đến đăng nhập <ArrowRight size={18} /></Link></div>;
  return <><p className="eyebrow">Tài khoản MODEVA</p><h1>{register ? "Bắt đầu cùng MODEVA." : "Chào bạn trở lại."}</h1><p className="auth-intro">{register ? "Lưu thông tin của bạn để những lần ghé sau thuận tiện hơn." : "Một không gian riêng cho những điều bạn yêu thích."}</p>
    {!register && target && <p className="notice" role="status">{reason === "expired" ? "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại để tiếp tục." : "Vui lòng đăng nhập để tiếp tục mua sắm. Bạn sẽ trở lại trang vừa chọn."}</p>}
    <form noValidate onSubmit={submit} className="stack-form" aria-label={register ? "Đăng ký tài khoản" : "Đăng nhập tài khoản"} aria-busy={busy}>
      {register && <div className="auth-field"><label htmlFor="displayName">Họ và tên</label><input id="displayName" required name="displayName" autoComplete="name" maxLength={100} placeholder="Tên của bạn" aria-invalid={!!fields.displayName || undefined} aria-describedby={fields.displayName ? "displayName-error" : undefined} onBlur={event => check("displayName", event.currentTarget.form!)} /><FieldError field="displayName" errors={fields} /></div>}
      <div className="auth-field"><label htmlFor="loginEmail">Email</label><input id="loginEmail" required type="email" name="loginEmail" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="ban@example.com" aria-invalid={!!fields.loginEmail || undefined} aria-describedby={((register ? "email-hint " : "") + (fields.loginEmail ? "loginEmail-error" : "")).trim() || undefined} onBlur={event => check("loginEmail", event.currentTarget.form!)} onChange={event => { if (fields.loginEmail) check("loginEmail", event.currentTarget.form!); }} /><FieldError field="loginEmail" errors={fields} /></div>
      {register && <p id="email-hint" className="field-hint">Dùng email của bạn từ bất kỳ nhà cung cấp nào. Chỉ dùng chữ không dấu, số, @ và dấu chấm.</p>}
      <PasswordField register={register} errors={fields} check={check} />
      {register && <><p id="password-hint" className="field-hint">{PASSWORD_HINT}</p><PasswordField confirm register errors={fields} check={check} /></>}
      <AccountFeedback error={error} />
      <button className="button button-primary full-width" disabled={busy}>{busy ? "Đang xử lý…" : register ? "Tạo tài khoản" : "Đăng nhập"}<ArrowRight size={18} /></button>
    </form>
    <p className="auth-switch">{register ? "Đã có tài khoản?" : "Lần đầu ghé MODEVA?"} <Link className="text-link" href={register ? loginHref : registerHref}>{register ? "Đăng nhập" : "Tạo tài khoản"}</Link></p>
    <p className="form-footnote"><LockKeyhole size={15} aria-hidden="true" />Giữ riêng mật khẩu của bạn. Chỉ dùng thông tin thử nghiệm.</p>
  </>;
}
