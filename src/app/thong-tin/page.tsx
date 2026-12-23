import Link from "next/link";
import { ArrowUpRight, Ruler } from "lucide-react";
import { informationPages } from "@/lib/storefront-information";
import { loadInformation } from "@/lib/server/storefront-information";
import { InformationSupport } from "@/components/information-support";
export const metadata = { title: "Thông tin & chính sách" };
export const dynamic = "force-dynamic";
export default async function InformationPage() {
  const pages = await Promise.all(informationPages.map(page => loadInformation(page.key)));
  return <section className="container catalogue-page information-page">
    <header className="information-heading"><p className="eyebrow">CÙNG MODEVA</p><h1>Thông tin &amp; chính sách</h1><p>Từ chọn size đến theo dõi đơn, tìm điều bạn cần để mỗi lựa chọn đều rõ ràng hơn.</p></header>
    <div className="information-grid">{pages.map((page, index) => page && <Link key={page.definition.key} className="information-card" href={`/thong-tin/${page.definition.key}`}><span className="information-card-number" aria-hidden="true">0{index + 1}<ArrowUpRight size={20} /></span><h2>{page.title}</h2><p>{page.definition.summary}</p><span className="information-card-action">{page.state === "unavailable" ? "Chưa tải được bản hiện hành →" : "Xem chi tiết →"}</span></Link>)}</div>
    <div className="information-bottom"><section className="information-size-note"><Ruler size={28} aria-hidden="true" /><div><p className="eyebrow">VỪA VẶN THEO CÁCH CỦA BẠN</p><h2>Bạn muốn đổi size?</h2><p>Xem điều kiện và liên hệ MODEVA trước khi gửi hàng. Size thay thế cần được kiểm tra theo tồn kho.</p><Link className="button button-secondary" href="/thong-tin/returns">Đọc chính sách đổi size <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section><InformationSupport /></div>
    <p className="information-disclosure">Website đang thử nghiệm chức năng đặt hàng, chưa mở bán và không thu tiền thật. Thông tin chưa được xác nhận không phải cam kết giao hàng hoặc hoàn tiền.</p>
  </section>;
}
