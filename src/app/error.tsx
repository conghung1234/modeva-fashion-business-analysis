"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="container system-page"><p className="eyebrow">MODEVA</p><h1>Trang hiện chưa sẵn sàng</h1><p>Chưa thể tải đầy đủ nội dung. Bạn có thể thử lại.</p><button className="button button-primary" onClick={reset}>Thử tải lại trang</button></section>;
}
