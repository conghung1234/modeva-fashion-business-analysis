import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Search, ShoppingBag, UserRound } from "lucide-react";
import { storeContact } from "@/lib/store-contact";
export function Brand() {
  return <Link href="/" className="brand" aria-label="MODEVA — về trang chủ"><span className="brand-crop"><Image src="/brand/modeva-logo.png" width={2400} height={960} alt="MODEVA — Fashion & Everyday" priority /></span></Link>;
}
export function SiteHeader() {
  return <header className="site-header container"><Brand /><nav aria-label="Điều hướng chính"><Link href="/">Khám phá</Link><Link href="/san-pham">Bộ sưu tập</Link><Link href="/#cau-chuyen">Lookbook</Link><Link href="/van-hanh">Vận hành</Link></nav><form className="header-search" action="/san-pham" role="search"><Search size={19} aria-hidden="true" /><input name="q" maxLength={80} aria-label="Tìm nhanh sản phẩm" placeholder="Tìm sản phẩm…" /><button type="submit" aria-label="Tìm kiếm">→</button></form><div className="header-actions"><Link href="/tai-khoan" className="account-link" aria-label="Tài khoản"><UserRound size={22} aria-hidden="true" /><span>Tài khoản</span></Link><Link href="/gio-hang" className="header-cart"><ShoppingBag size={21} aria-hidden="true" /><span>Giỏ hàng</span></Link></div></header>;
}
export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-content">
    <div className="footer-brand"><Brand /><p>Đơn giản tinh tế, chuẩn gu mỗi ngày.</p><div className="footer-links"><Link href="/thong-tin">Thông tin &amp; chính sách</Link><Link href="/thong-tin/privacy">Bảo mật &amp; thông tin cá nhân</Link><Link href="/don-hang">Đơn của bạn</Link><Link href="/thong-tin/contact">Liên hệ hỗ trợ</Link></div></div>
    <section className="footer-contact" aria-labelledby="footer-contact-title"><h2 id="footer-contact-title">Liên hệ</h2><address className="footer-details">
      <p><MapPin size={20} strokeWidth={1.75} aria-hidden="true" /><span>{storeContact.address[0]},<br />{storeContact.address[1]}</span></p>
      <p><Phone size={20} strokeWidth={1.75} aria-hidden="true" /><a href={storeContact.phoneHref}>{storeContact.phone}</a></p>
      <p><Mail size={20} strokeWidth={1.75} aria-hidden="true" /><a href={`mailto:${storeContact.email}`}>{storeContact.email}</a></p>
    </address></section>
    <section className="footer-hours" aria-labelledby="footer-hours-title"><h2 id="footer-hours-title">Giờ mở cửa</h2><div className="footer-details">
      {storeContact.hours.map(hours => <p key={hours.days}><Clock size={20} strokeWidth={1.75} aria-hidden="true" /><span>{hours.days}: <span className="opening-time">{hours.time}</span></span></p>)}
    </div></section>
  </div><div className="container footer-bottom"><p className="footer-disclosure">Ảnh AI minh họa · Giá tham khảo.<br />Chức năng đặt hàng đang được thử nghiệm; chưa mở bán và không thu tiền thật.</p></div></footer>;
}
