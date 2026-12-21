import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return <Link href="/" className="brand" aria-label="MODEVA — về trang chủ"><Image src="/brand/logo-ink.svg" width={176} height={48} alt="MODEVA" priority /></Link>;
}

export function SiteHeader() {
  return <>
    <div className="announcement">Không gian thời trang mô phỏng <span aria-hidden="true">·</span> Dành cho những điều bền lâu</div>
    <header className="site-header container">
      <Brand />
      <nav aria-label="Điều hướng chính">
        <Link href="/san-pham">Bộ sưu tập</Link>
        <Link href="/#cau-chuyen">Câu chuyện MODEVA</Link>
        <Link href="/tai-khoan">Tài khoản</Link>
        <Link href="/gio-hang">Giỏ hàng</Link>
        <Link href="/don-hang">Đơn của bạn</Link>
        <Link href="/trang-thai" className="nav-status"><span className="status-dot" aria-hidden="true" />Trạng thái demo</Link>
      </nav>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-content">
    <div><p className="footer-wordmark">MODEVA</p><p>Chọn kỹ. Mặc lâu. Là chính mình.</p><Link href="/thong-tin">Thông tin &amp; chính sách →</Link></div>
    <p className="footer-disclosure">Portfolio mô phỏng phục vụ học tập Dev &amp; BA.<br />Sản phẩm, giá và ảnh AI chỉ để minh họa; chưa mở bán.</p>
  </div></footer>;
}
