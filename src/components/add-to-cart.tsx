"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { CartView } from "../../database/cart";
import { useAccountMutation } from "./account-api";
import { AccountFeedback } from "./account-feedback";
export function AddToCart({ skuId, quantity = 1 }: { skuId?: string; quantity?: number }) {
  const create = useAccountMutation(), replace = useAccountMutation(); const [notice, setNotice] = useState("");
  const [pending, setPending] = useState<{ cart: CartView; skuId: string; quantity: number } | null>(null);
  useEffect(() => { if (replace.error?.status && replace.error.status !== 503) setPending(null); }, [replace.error]);
  async function add() {
    if (!skuId) return; setNotice("");
    const job = pending ?? { cart: await create.submit<CartView>("carts", "POST", {}), skuId, quantity }; if (!job.cart) return;
    setPending({ cart: job.cart, skuId: job.skuId, quantity: job.quantity }); const found = job.cart.lines.find(l => l.skuId === job.skuId);
    const lines = found ? job.cart.lines.map(l => l.skuId === job.skuId ? { ...l, qty: l.qty + job.quantity } : l) : [...job.cart.lines, { skuId: job.skuId, qty: job.quantity }];
    const saved = await replace.submit<CartView>(`carts/${job.cart.id}/lines`, "PUT", { lines }, job.cart.version);
    if (saved) { setPending(null); setNotice("Đã thêm vào giỏ nháp. Chưa giữ hàng."); }
  }
  return <div className="add-cart"><button className="button button-primary" type="button" disabled={!skuId || create.busy || replace.busy || !!pending && (pending.skuId !== skuId || pending.quantity !== quantity)} onClick={() => void add()}>{create.busy || replace.busy ? "Đang thêm…" : pending ? "Kiểm tra lần thêm trước" : "Thêm vào giỏ"}</button><Link className="text-link" href="/gio-hang">Xem giỏ hàng →</Link>{pending && (pending.skuId !== skuId || pending.quantity !== quantity) && <p>Chọn lại size, màu và số lượng của lần gửi trước để kiểm tra cùng ý định.</p>}<AccountFeedback error={create.error ?? replace.error} notice={notice} /></div>;
}
