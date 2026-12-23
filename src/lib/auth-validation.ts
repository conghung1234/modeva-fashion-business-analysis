// Shared, side-effect-free checks for the public account forms and server API.
// Passwords are examined exactly as entered; never trim or normalize them.
export const LOGIN_FAILURE_MESSAGE = "Email hoặc mật khẩu không đúng";
export const PASSWORD_HINT = "15–128 ký tự, có ít nhất một chữ in hoa (A–Z). Chỉ dùng chữ không dấu và số; không có khoảng trắng hoặc ký tự đặc biệt.";
export const normalizeLoginEmail = (value: string) => value.trim().toLowerCase();
const legacyEmailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$/;
// Existing small offline common/context list (OWASP guidance in ADR-002).
// These are blocked examples, not credentials or a breached-password corpus.
const blockedPasswords = new Set(["passwordpassword", "123456789012345", "1234567890123456", "qwertyuiopasdfgh", "modevamodevamodeva", "modeva1234567890"]);

export function emailError(value: string, legacy = false): string | undefined {
  const email = normalizeLoginEmail(value);
  if (!email) return "Vui lòng nhập email.";
  if (email.length > 254) return "Email không được dài quá 254 ký tự.";
  if (legacy) return legacyEmailPattern.test(email) ? undefined : "Email không đúng định dạng.";
  if (/[^A-Za-z0-9.@]/.test(value.trim())) return "Email chỉ được chứa chữ không dấu, số, dấu @ và dấu chấm; không có khoảng trắng.";
  const pieces = email.split("@");
  if (pieces.length !== 2 || !pieces[0] || !pieces[1]) return "Email phải có đúng một dấu @, có tên tài khoản và tên miền.";
  const [local, domain] = pieces;
  const labels = domain.split(".");
  if (local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..") || labels.length < 2 || labels.some(label => !/^[a-z0-9]{1,63}$/.test(label)) || !/^[a-z]{2,63}$/.test(labels.at(-1)!)) return "Email không đúng định dạng. Ví dụ: tenban@example.com.";
}

export function registrationPasswordError(value: string): string | undefined {
  if (!value) return "Vui lòng nhập mật khẩu.";
  if (value.length < 15 || value.length > 128) return "Mật khẩu phải dài từ 15 đến 128 ký tự.";
  if (/[^A-Za-z0-9]/.test(value)) return "Mật khẩu chỉ được chứa chữ không dấu và số; không có khoảng trắng hoặc ký tự đặc biệt.";
  if (!/[A-Z]/.test(value)) return "Mật khẩu phải có ít nhất một chữ in hoa (A–Z).";
  if (blockedPasswords.has(value.toLowerCase())) return "Mật khẩu này quá phổ biến. Vui lòng chọn mật khẩu khác.";
}

export function loginPasswordError(value: string): string | undefined {
  if (!value) return "Vui lòng nhập mật khẩu.";
  // Preserve all 128 Unicode code points accepted by the previous policy.
  // Composition and the new registration minimum do not apply to login.
  if ([...value].length > 128) return "Mật khẩu quá dài. Vui lòng kiểm tra lại.";
}

export type AuthValues = { loginEmail: string; password: string; displayName?: string; confirmPassword?: string };
export type AuthField = "loginEmail" | "password" | "displayName" | "confirmPassword";
export type AuthErrors = Partial<Record<AuthField, string>>;
export function authFieldErrors(value: AuthValues, register: boolean): AuthErrors {
  const errors: AuthErrors = {};
  // Insert errors in the visible form order so submit focuses the first field.
  if (register) {
    const name = (value.displayName ?? "").normalize("NFC").trim();
    if (!name || name.length > 100) errors.displayName = "Vui lòng nhập họ tên từ 1 đến 100 ký tự.";
  }
  const email = emailError(value.loginEmail, !register);
  const password = register ? registrationPasswordError(value.password) : loginPasswordError(value.password);
  if (email) errors.loginEmail = email;
  if (password) errors.password = password;
  if (register) {
    if (!value.confirmPassword) errors.confirmPassword = "Vui lòng xác nhận mật khẩu.";
    else if (value.confirmPassword !== value.password) errors.confirmPassword = "Mật khẩu xác nhận không khớp.";
  }
  return errors;
}
