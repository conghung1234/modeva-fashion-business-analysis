import { Suspense } from "react";
import { ArrowDown, ArrowUpRight, Leaf, Layers3, Sparkles } from "lucide-react";
import { FashionImage } from "@/components/fashion-image";
import { CollectionPreview } from "@/components/collection-preview";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default function HomePage() {
  return <>
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span /> THE EVERYDAY EDIT / 01</p>
        <h1 id="hero-title">Ít hơn,<br /><em>nhưng vừa đủ.</em></h1>
        <p className="hero-description">Những thiết kế giản dị, chất liệu dễ chịu.<br />Một tủ đồ nhỏ, nhiều cách là chính mình.</p>
        <a className="button button-primary" href="#bo-suu-tap">Khám phá bộ sưu tập <ArrowUpRight size={18} aria-hidden="true" /></a>
        <div className="hero-caption"><span className="caption-line" /><p>Thiết yếu mỗi ngày.<br /><strong>Được chọn với sự tinh tế.</strong></p></div>
      </div>
      <div className="hero-visual"><FashionImage panel={0} alt="Người mẫu AI mặc sơ mi linen màu kem trong không gian tối giản" priority />
        <span className="vertical-label">SIMPLICITY, WITH INTENTION.</span><div className="hero-image-caption"><span>MODEVA / STUDIO</span><span>Ảnh AI minh họa</span></div>
      </div>
      <a href="#bo-suu-tap" className="scroll-cue" aria-label="Cuộn đến bộ sưu tập"><ArrowDown size={16} aria-hidden="true" /> KHÁM PHÁ TIẾP</a>
    </section>
    <div className="values-band"><div className="container values-content"><span>THOẢI MÁI TRONG TỪNG LỰA CHỌN</span><span className="small-star">✳</span><span>TỐI GIẢN MÀ KHÔNG ĐƠN ĐIỆU</span><span className="small-star" aria-hidden="true">✳</span><span>CHO NHỊP SỐNG CỦA BẠN</span></div></div>
    <section className="collection container" id="bo-suu-tap" aria-labelledby="collection-title">
      <div className="section-heading"><div><p className="eyebrow">01 / THE ESSENTIALS</p><h2 id="collection-title">Bắt đầu từ điều cơ bản.</h2></div><p>Hai thiết kế. Những sắc màu nguyên bản.<br /><span>Bộ mẫu mô phỏng, chưa mở bán.</span></p></div>
      <Suspense fallback={<div className="product-grid" aria-busy="true" aria-label="Đang tải bộ sưu tập"><div className="product-skeleton" /><div className="product-skeleton" /></div>}><CollectionPreview /></Suspense>
    </section>
    <section className="story-section" id="cau-chuyen" aria-labelledby="story-title"><div className="container story-grid"><div><p className="eyebrow">02 / OUR POINT OF VIEW</p><h2 id="story-title">Không cần nhiều.<br /><em>Chỉ cần đúng với bạn.</em></h2></div><div className="story-copy"><p>MODEVA bắt đầu từ một ý tưởng đơn giản: lựa chọn có chủ đích tạo nên phong cách riêng. Những đường nét gọn gàng, bảng màu trung tính và sự thoải mái luôn có chỗ trong mỗi ngày.</p><p className="story-note">Đây là dự án portfolio mô phỏng. Ảnh được tạo bằng AI; thông tin sản phẩm và mức giá phục vụ học tập, không đại diện hàng hóa đang kinh doanh.</p></div></div></section>
    <section className="container principles" aria-label="Tinh thần thiết kế">{[
      { Icon: Leaf, title: "Dễ chịu mỗi ngày", text: "Cảm hứng từ chất liệu và những chuyển động tự nhiên." },
      { Icon: Layers3, title: "Dễ dàng kết hợp", text: "Phom dáng cơ bản, mở ra nhiều cách phối riêng." },
      { Icon: Sparkles, title: "Chi tiết vừa đủ", text: "Không cầu kỳ. Sự tinh tế nằm trong điều giản dị." },
    ].map(({ Icon, title, text }) => <div key={title}><Icon size={25} strokeWidth={1.3} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div>)}</section>
  </>;
}
