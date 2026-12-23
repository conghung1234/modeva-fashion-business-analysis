// Only deployed page routes are valid login destinations. Never accept API,
// auth loops, protocol-relative URLs, escaped separators or control characters.
const protectedPage = /^\/(?:san-pham|gio-hang|tai-khoan|don-hang|tra-hang|van-hanh|trang-thai)(?:\/|$)/;
export function requiresLogin(pathname: string) { return protectedPage.test(pathname); }
export function safeReturnTo(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 2048 || !value.startsWith("/") || value.startsWith("//") || value.includes("\\") || [...value].some(c=>c.charCodeAt(0)<=32||c.charCodeAt(0)===127) || /%(?:2f|5c|0[0-9a-f]|1[0-9a-f]|7f|25)/i.test(value)) return;
  try {
    const parsed = new URL(value, "https://modeva.invalid");
    if (parsed.origin !== "https://modeva.invalid" || !requiresLogin(parsed.pathname) || parsed.pathname.includes("//") || /(?:^|\/)\.{1,2}(?:\/|$)/.test(value.split(/[?#]/)[0])) return;
    return parsed.pathname + parsed.search + parsed.hash;
  } catch { return; }
}
export function loginDestination(target: string, expired = false) {
  const query = new URLSearchParams({ next: safeReturnTo(target) ?? "/tai-khoan", reason: expired ? "expired" : "required" });
  return `/dang-nhap?${query}`;
}
export function resumeLogin(expired = true) {
  window.location.assign(loginDestination(window.location.pathname + window.location.search + window.location.hash, expired));
}
