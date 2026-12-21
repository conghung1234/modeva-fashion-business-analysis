import Link from "next/link";
import { getDatabase } from "../../../database/client";
import { publicPolicy } from "../../../database/catalogue";
import { AccountError } from "../../../database/account-input";
export const dynamic = "force-dynamic";
export default async function InformationPage() {
  const db = await getDatabase(); const policies = [];
  for (const key of ["shipping", "returns", "contact", "about"]) {
    try { policies.push(await publicPolicy(db, key)); }
    catch (e) { if (!(e instanceof AccountError && e.status === 404)) throw e; }
  }
  return <section className="container catalogue-page"><p className="eyebrow">MODEVA / MÔ PHỎNG</p><h1>Thông tin &amp; chính sách</h1><p className="muted">Các nội dung đã được công bố trong môi trường mô phỏng.</p><div className="workspace-cards">{policies.map(p => <Link key={p.policyKey} className="workspace-card" href={`/thong-tin/${p.policyKey}`}><h2>{p.title}</h2><p>Đọc nội dung →</p></Link>)}</div>{!policies.length && <div className="empty-state"><h2>Nội dung đang được chuẩn bị</h2><p>Chưa có chính sách công bố. MODEVA hiện là dự án mô phỏng, chưa mở bán.</p></div>}</section>;
}
