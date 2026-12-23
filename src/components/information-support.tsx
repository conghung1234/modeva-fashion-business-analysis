import Link from "next/link";
import { Phone, Mail, ArrowUpRight } from "lucide-react";
import { storeContact } from "@/lib/store-contact";
import { informationPages } from "@/lib/storefront-information";

export function InformationSupport() {
  return <section className="information-support" aria-labelledby="information-support-title">
    <p className="eyebrow">MODEVA LUÔN LẮNG NGHE</p><h2 id="information-support-title">Cần thêm hỗ trợ?</h2>
    <p>Chuẩn bị mã đơn hoặc tên mẫu để MODEVA hiểu đúng điều bạn cần.</p>
    <a href={storeContact.phoneHref}><Phone size={18} aria-hidden="true" />{storeContact.phone}</a>
    <a href={`mailto:${storeContact.email}`}><Mail size={18} aria-hidden="true" />{storeContact.email}</a>
    <Link className="text-link" href="/thong-tin/contact">Địa chỉ &amp; giờ mở cửa <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </section>;
}

export function InformationNavigation({ active }: { active: string }) {
  return <nav className="information-navigation" aria-label="Thông tin và chính sách MODEVA">
    <p className="eyebrow">CÓ THỂ BẠN CẦN</p>{informationPages.map(page => <Link key={page.key} href={`/thong-tin/${page.key}`} aria-current={active === page.key ? "page" : undefined}>{page.title}</Link>)}
  </nav>;
}
