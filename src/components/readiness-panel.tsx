"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, CircleAlert, LoaderCircle, RefreshCw } from "lucide-react";

type State = "checking" | "ready" | "unavailable" | "setup_required";
const messages: Record<State, { title: string; detail: string }> = {
  checking: { title: "Đang kiểm tra kết nối…", detail: "Đang gửi yêu cầu kiểm tra nền tảng ứng dụng." },
  ready: { title: "Nền tảng đã kết nối", detail: "Ứng dụng nhận được phản hồi từ MongoDB replica set và bản khởi tạo dữ liệu đã được ghi nhận." },
  unavailable: { title: "Chưa kết nối được dữ liệu", detail: "Chưa có đủ phản hồi để xác nhận kết nối. Hãy kiểm tra môi trường local rồi thử lại." },
  setup_required: { title: "Cần khởi tạo cấu trúc dữ liệu", detail: "Đã liên lạc được dữ liệu nhưng chưa có bản migration đúng phiên bản cho ứng dụng này." },
};

export function ReadinessPanel() {
  const [state, setState] = useState<State>("checking");
  const [checkedAt, setCheckedAt] = useState<string | null>(null);
  async function check(signal?: AbortSignal) {
    setState("checking"); setCheckedAt(null);
    try {
      const response = await fetch("/api/health/ready", { cache: "no-store", signal });
      const data = await response.json();
      if (signal?.aborted) return;
      if (response.ok && data.status === "ready") setState("ready");
      else if (data.status === "setup_required") setState("setup_required");
      else setState("unavailable");
      if (typeof data.checkedAt === "string") setCheckedAt(data.checkedAt);
    } catch { if (!signal?.aborted) setState("unavailable"); }
  }
  useEffect(() => { const controller = new AbortController(); void check(controller.signal); return () => controller.abort(); }, []);
  const Icon = state === "checking" ? LoaderCircle : state === "ready" ? CheckCircle2 : CircleAlert;
  return <div className="status-card" data-state={state}>
    <div aria-live="polite" aria-atomic="true"><h2 className="status-heading"><Icon size={22} className={state === "checking" ? "spin" : undefined} aria-hidden="true" />{messages[state].title}</h2><p>{messages[state].detail}</p>
      {checkedAt && <p>Lần kiểm tra: <time dateTime={checkedAt}>{new Date(checkedAt).toLocaleString("vi-VN")}</time></p>}</div>
    <button className="button button-secondary" onClick={() => void check()} disabled={state === "checking"} aria-busy={state === "checking"}><RefreshCw size={15} aria-hidden="true" />Kiểm tra lại</button>
  </div>;
}
