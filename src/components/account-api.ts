"use client";
import { useRef, useState } from "react";
import { requiresLogin, resumeLogin } from "@/lib/auth-navigation";

export class ApiError extends Error {
  constructor(message: string, public status = 0, public fields: { field: string; message: string }[] = [], public code = "") { super(message); }
}
export async function accountFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try { response = await fetch(`/api/v1/${path}`, { ...options, cache: "no-store", headers: { "Content-Type": "application/json", "X-Modeva-Intent": "web", ...options.headers } }); }
  catch { throw new ApiError("Chưa nhận được kết quả. Giữ nguyên nội dung và gửi lại để kiểm tra an toàn."); }
  if (response.status === 204) return undefined as T;
  const result = await response.json();
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith("auth/") && requiresLogin(window.location.pathname)) {
      window.dispatchEvent(new Event("modeva:session-expired"));
      resumeLogin();
    }
    throw new ApiError(result.error?.message ?? "Không thể xử lý yêu cầu.", response.status, result.error?.fields ?? [], result.error?.code ?? "");
  }
  if (response.status === 202 && result.data?.state === "unknown") throw new ApiError("Kết quả đang được xác minh. Giữ nguyên nội dung và gửi lại để kiểm tra cùng yêu cầu.");
  return result.data as T;
}
export function useAccountMutation() {
  const saved = useRef<{ fingerprint: string; key: string } | null>(null);
  const [busy, setBusy] = useState(false); const [error, setError] = useState<ApiError | null>(null); const [notice, setNotice] = useState("");
  async function submit<T>(path: string, method: string, input: unknown, version?: string): Promise<T | undefined> {
    if (busy) return;
    setBusy(true); setError(null); setNotice("");
    const fingerprint = JSON.stringify({ path, method, input, version });
    try {
      if (saved.current && saved.current.fingerprint !== fingerprint) throw new ApiError("Lần gửi trước chưa rõ kết quả. Hãy giữ nguyên nội dung trước đó để kiểm tra lại.");
      saved.current ??= { fingerprint, key: crypto.randomUUID() };
      const result = await accountFetch<T>(path, { method, body: JSON.stringify(input), headers: { "Idempotency-Key": saved.current.key, ...(version ? { "If-Match": `"v${version}"` } : {}) } });
      saved.current = null; setNotice("Đã lưu thay đổi."); return result;
    } catch (error) {
      const next = error instanceof ApiError ? error : new ApiError("Không thể lưu thay đổi.");
      if (next.status && next.status !== 503) saved.current = null;
      setError(next);
    } finally { setBusy(false); }
  }
  return { submit, busy, error, notice };
}
