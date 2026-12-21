"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

export function RefreshButton() {
  const router = useRouter(); const [pending, startTransition] = useTransition();
  return <button className="button button-secondary" disabled={pending} aria-busy={pending} onClick={() => startTransition(() => router.refresh())}>
    <RefreshCw size={16} aria-hidden="true" />{pending ? "Đang tải lại…" : "Thử tải lại"}
  </button>;
}
