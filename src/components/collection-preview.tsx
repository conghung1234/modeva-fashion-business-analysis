import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { loadShowcase } from "@/lib/server/showcase";
import { formatVnd } from "@/lib/money";
import { FashionImage } from "./fashion-image";
import { RefreshButton } from "./refresh-button";

export async function CollectionPreview() {
  const showcase = await loadShowcase();
  if (showcase.state === "unavailable") return <div className="collection-message" role="status">
    <AlertCircle size={24} aria-hidden="true" /><h3>Chưa tải được bộ sưu tập</h3>
    <p>Dữ liệu hiện chưa sẵn sàng. Bạn có thể thử tải lại sau.</p><RefreshButton />
  </div>;
  if (!showcase.products.length) return <div className="collection-message" role="status"><h3>Bộ sưu tập đang được chuẩn bị</h3><p>Chưa có mẫu được công bố để hiển thị.</p></div>;
  return <><div className="product-grid featured-grid">{showcase.products.map((product, index) => <article className="product-card" key={product.id}>
    <Link href={`/san-pham/${product.id}`} className="product-image" aria-label={`Xem ${product.name}`}><FashionImage src={product.image} panel={product.panel} alt={product.alt} /><span className="product-number">Lựa chọn 0{index + 1}</span></Link>
    <div className="product-description"><div><p className="eyebrow">THE EVERYDAY EDIT</p><h3><Link href={`/san-pham/${product.id}`}>{product.name}</Link></h3></div></div>
    <div className="product-sizes" aria-label="Các size của mẫu">{product.sizes.map(size => <span key={size}>{size}</span>)}</div>
    <div className="product-buy"><p className="product-price">Từ <strong>{formatVnd(product.priceVnd)}</strong></p><Link className="button button-secondary" href={`/san-pham/${product.id}`}>Chọn size &amp; thêm giỏ</Link></div>
    <details className="sample-details"><summary>Thông tin mẫu</summary><p>{product.description}</p></details>
  </article>)}</div><Link className="button button-secondary collection-all" href="/san-pham">Xem toàn bộ sản phẩm →</Link></>;
}
