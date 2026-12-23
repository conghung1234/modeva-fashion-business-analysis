"use client";
import Link from "next/link";
import type { ApiError } from "./account-api";

export function AccountFeedback({ error, notice, fieldLabels }: { error: ApiError | null; notice?: string; fieldLabels?: Record<string, string> }) {
  return <div aria-live="polite" className="form-feedback">
    {error && <div role="alert" className="notice notice-danger"><p>{error.message}</p>{error.fields.length > 0 && <p>Trường cần kiểm tra: {error.fields.map(f => fieldLabels ? fieldLabels[f.field] ?? "Thông tin đã nhập" : f.field).join(", ")}.</p>}{error.status === 401 && <Link href="/dang-nhap" className="text-link">Đăng nhập lại</Link>}{error.status === 412 && <button type="button" className="text-button" onClick={() => window.location.reload()}>Tải dữ liệu mới</button>}</div>}
    {!error && notice && <p className="notice notice-success" role="status">{notice}</p>}
  </div>;
}
