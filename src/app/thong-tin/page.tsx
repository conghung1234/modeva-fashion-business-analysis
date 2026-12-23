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
  return <section className="container catalogue-page"><p className="eyebrow">CÙNG MODEVA</p><h1>Thông tin &amp; chính sách</h1><p className="muted">Tìm hiểu về MODEVA, cách nhận hàng và những thông tin cần biết khi lựa chọn.</p><div className="workspace-cards">{policies.map(p => <Link key={p.policyKey} className="workspace-card" href={`/thong-tin/${p.policyKey}`}><h2>{p.title}</h2><p>Đọc nội dung →</p></Link>)}</div>{!policies.length && <div className="empty-state"><h2>Nội dung đang được chuẩn bị</h2><p>MODEVA đang chuẩn bị thông tin chi tiết. Bạn có thể liên hệ theo thông tin ở cuối trang để được hỗ trợ.</p></div>}</section>;
}
