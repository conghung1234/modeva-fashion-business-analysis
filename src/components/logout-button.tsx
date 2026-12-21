"use client";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { accountFetch } from "./account-api";
export function LogoutButton() {
  const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  return <div><button className="logout-button" disabled={busy} onClick={async () => {
    setBusy(true); setError(""); try { await accountFetch("auth/session/logout", { method: "POST", body: "{}" }); window.location.assign("/dang-nhap"); }
    catch { setBusy(false); setError("Chưa thể đăng xuất. Vui lòng thử lại."); }
  }}><LogOut size={17} />{busy ? "Đang đăng xuất…" : "Đăng xuất"}</button>{error && <p role="alert" className="field-hint">{error}</p>}</div>;
}
