import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
export function Brand() {
  return <Link href="/" className="brand" aria-label="MODEVA — về trang chủ"><span className="brand-crop"><Image src="/brand/modeva-logo.png" width={2400} height={960} alt="MODEVA — Fashion & Everyday" priority /></span></Link>;
}
export function SiteHeader() {
  return <header className="site-header container"><Brand /><nav aria-label="Điều hướng chính"><Link href="/">Khám phá</Link><Link href="/san-pham">Bộ sưu tập</Link><Link href="/#cau-chuyen">Lookbook</Link><Link href="/van-hanh">Vận hành</Link></nav><form className="header-search" action="/san-pham" role="search"><Search size={19} aria-hidden="true" /><input name="q" maxLength={80} aria-label="Tìm nhanh sản phẩm" placeholder="Tìm sản phẩm…" /><button type="submit" aria-label="Tìm kiếm">→</button></form><div className="header-actions"><Link href="/tai-khoan" className="account-link" aria-label="Tài khoản"><UserRound size={22} aria-hidden="true" /><span>Tài khoản</span></Link><Link href="/gio-hang" className="header-cart"><ShoppingBag size={21} aria-hidden="true" /><span>Giỏ hàng</span></Link></div></header>;
}
export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-content"><div><Brand /><p>Đơn giản tinh tế, chuẩn gu mỗi ngày.</p><div className="footer-links"><Link href="/thong-tin">Thông tin &amp; chính sách</Link><Link href="/don-hang">Đơn của bạn</Link><Link href="/trang-thai">Trạng thái demo</Link></div></div><p className="footer-disclosure">Portfolio mô phỏng phục vụ học tập Dev &amp; BA.<br />Sản phẩm, giá và ảnh AI chỉ để minh họa; chưa mở bán.</p></div></footer>;
}
