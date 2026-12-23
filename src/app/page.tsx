import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, PackageCheck, Ruler, Sparkles } from "lucide-react";
import { FashionImage } from "@/components/fashion-image";
import { CollectionPreview } from "@/components/collection-preview";
import { CollectionRecommendations } from "@/components/collection-recommendations";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export default function HomePage() {
  return <>
    <section className="hero container" aria-labelledby="hero-title"><div className="hero-copy">
      <p className="trend-pill"><Sparkles size={16} aria-hidden="true" /> Fashion &amp; Everyday · Dễ mặc, dễ là chính mình</p>
      <h1 id="hero-title">Đơn giản tinh tế,<br /><em>chuẩn gu</em> mỗi ngày.</h1>
      <p className="hero-description">Thiết kế trẻ trung thanh lịch, màu sắc dễ phối và lựa chọn rõ ràng để bạn tìm được món đồ phù hợp.</p>
      <nav className="occasion-pills" aria-label="Cảm hứng phối đồ"><Link href="/san-pham?q=linen">Đi làm thanh lịch</Link><Link href="/san-pham?q=cotton">Dạo phố cuối tuần</Link><Link href="/san-pham">Cơ bản hằng ngày</Link></nav>
      <div className="hero-actions"><Link className="button button-primary" href="/san-pham">Mua sắm ngay <ArrowRight size={20} aria-hidden="true" /></Link><a className="button button-secondary" href="#chon-size">Xem bảng chọn size</a></div>
      <p className="hero-image-note">Cảm hứng mỗi ngày · Ảnh AI minh họa</p>
    </div><div className="hero-gallery"><div className="hero-look"><FashionImage panel={0} alt="Người mẫu AI mặc sơ mi linen màu kem trong ánh sáng tự nhiên" priority /><span className="look-label"><span className="status-dot" /> Cảm hứng mỗi ngày</span></div><div className="hero-look hero-look-secondary"><Image src="/media/hero-summer-dress.png" alt="Người mẫu AI mặc đầm xanh nhạt, đội nón cói và đeo kính đen" fill sizes="(max-width: 760px) 42vw, 320px" priority style={{objectFit:"cover",objectPosition:"50% 30%"}} /></div></div></section>
    <section className="collection container" id="bo-suu-tap" aria-labelledby="collection-title"><div className="section-heading"><div><p className="eyebrow">THE EVERYDAY COLLECTION</p><h2 id="collection-title">Gợi ý nổi bật cho bạn</h2></div><nav className="category-pills" aria-label="Khám phá sản phẩm"><Link className="active" href="/san-pham">Tất cả</Link><Link href="/san-pham?q=linen">Sơ mi linen</Link><Link href="/san-pham?q=cotton">Áo thun cotton</Link></nav></div><Suspense fallback={<div className="product-grid featured-grid" aria-busy="true" aria-label="Đang tải bộ sưu tập"><div className="product-skeleton" /><div className="product-skeleton" /><div className="product-skeleton" /><div className="product-skeleton" /></div>}><CollectionPreview /></Suspense></section>
    <Suspense fallback={<section className="container collection-discovery" aria-busy="true"><p>Đang tải gợi ý phong cách…</p></section>}><CollectionRecommendations/></Suspense>
    <section className="container service-strip" aria-label="Mua sắm cùng MODEVA"><div><PackageCheck aria-hidden="true" /><p><strong>Tình trạng hàng</strong><span>Kiểm tra theo từng size và màu</span></p></div><div><Ruler aria-hidden="true" /><p><strong>Chọn size phù hợp</strong><span>Bảng đo tại từng sản phẩm</span></p></div><div><ShieldCheck aria-hidden="true" /><p><strong>Theo dõi thanh toán</strong><span>Chờ xác minh trước khi thanh toán lại</span></p></div></section>
    <section className="container discovery-grid" id="cau-chuyen" aria-labelledby="story-title"><div className="discovery-card"><p className="eyebrow">VỀ MODEVA</p><h2 id="story-title">Phong cách bắt đầu<br />từ sự thoải mái.</h2><p>Những thiết kế dễ kết hợp, chất liệu gần gũi và màu sắc nguyên bản. Chọn một món đồ đúng với bạn, cho nhiều khoảnh khắc mỗi ngày.</p><Link className="text-link" href="/thong-tin">Thông tin &amp; chính sách →</Link></div><div className="discovery-card" id="chon-size"><p className="eyebrow">HƯỚNG DẪN CHỌN SIZE</p><h2>Vừa vặn theo cách của bạn.</h2><p>Mở mẫu bạn thích, đối chiếu bảng đo và chọn đúng biến thể. Tình trạng hàng được kiểm tra khi chọn size; xem sản phẩm chưa giữ hàng.</p><Link className="button button-secondary" href="/san-pham">Chọn mẫu &amp; xem bảng size <ArrowRight size={18} aria-hidden="true" /></Link></div></section>
  </>;
}
