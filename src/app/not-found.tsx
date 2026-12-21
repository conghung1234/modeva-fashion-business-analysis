import Link from "next/link";
export default function NotFound() {
  return <section className="container system-page"><p className="eyebrow">404 / MODEVA</p><h1>Một lối rẽ khác.</h1><p>Trang bạn tìm hiện không có trong không gian này.</p><Link className="button button-primary" href="/">Về trang chủ</Link></section>;
}
