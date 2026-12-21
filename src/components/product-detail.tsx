"use client";
import { useState } from "react";
import { type Product, type Sku } from "@/lib/catalogue-ui";
import { formatVnd } from "@/lib/money";
import { accountFetch } from "./account-api";
import { AddToCart } from "./add-to-cart";

export function ProductDetail({ product }: { product: Product }) {
  const skus = product.skus as Sku[]; const [selected, setSelected] = useState(""); const [stock, setStock] = useState(""); const [busy, setBusy] = useState(false);
  const sku = skus.find(s => s.id === selected);
  async function refresh() { if (!sku) return; setBusy(true); try { const result = await accountFetch<{ availability: string }>(`catalogue/skus/${sku.id}/availability`); setStock(result.availability); } catch { setStock("error"); } finally { setBusy(false); } }
  const status = stock || sku?.availability;
  return <div className="detail-copy"><p className="eyebrow">THE EVERYDAY EDIT / MÔ PHỎNG</p><h1>{product.name}</h1><p className="detail-price">{formatVnd(sku?.priceVnd ?? (skus[0]?.priceVnd || "0"))}</p><p>{product.description}</p>
    <fieldset className="variant-options"><legend>Chọn size và màu</legend>{skus.map(s => <button key={s.id} type="button" aria-pressed={selected === s.id} onClick={() => { setSelected(s.id); setStock(""); }}>{s.sizeCode} / {s.colorCode}</button>)}</fieldset>
    <div className="stock-note" aria-live="polite">{sku ? <><strong>{sku.code}</strong><p>{status === "in_stock" ? "Còn hàng tại thời điểm kiểm tra" : status === "out_of_stock" ? "Tạm hết hàng" : status === "error" ? "Chưa kiểm tra được. Vui lòng thử lại." : "Chưa xác định được tồn kho"}</p><button className="text-button" type="button" disabled={busy} onClick={refresh}>{busy ? "Đang kiểm tra…" : "Kiểm tra lại tình trạng hàng"}</button></> : "Chọn một tổ hợp size/màu để xem thông tin."}</div>
    <AddToCart skuId={sku?.id} /><p className="muted">Giỏ và báo giá chưa giữ hàng. Dữ liệu và giá mô phỏng; chưa mở bán.</p>
    <details className="size-guide"><summary>Hướng dẫn chọn size</summary>{product.sizeGuide ? <><p>{product.sizeGuide.method}</p><div className="table-scroll"><table><caption>Số đo theo mẫu — đơn vị cm</caption><thead><tr><th>Size</th><th>Thông số</th><th>Số đo</th></tr></thead><tbody>{product.sizeGuide.rows.map((r, i) => <tr key={i}><td>{r.sizeCode}</td><td>{r.label}</td><td>{r.valueText} {r.unit}</td></tr>)}</tbody></table></div><p className="muted">Nguồn: {product.sizeGuide.creditRef}</p></> : <p>Bảng size của mẫu này đang được chuẩn bị.</p>}</details>
  </div>;
}
