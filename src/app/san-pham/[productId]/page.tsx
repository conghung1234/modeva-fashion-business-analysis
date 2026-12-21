import Link from "next/link";
import { notFound } from "next/navigation";
import { getDatabase } from "../../../../database/client";
import { publicProduct } from "../../../../database/catalogue";
import { AccountError } from "../../../../database/account-input";
import { ProductDetail } from "@/components/product-detail";
import { FashionImage } from "@/components/fashion-image";
import { publicAssets } from "@/lib/assets";
import type { Product } from "@/lib/catalogue-ui";
export const dynamic = "force-dynamic";
export default async function DetailPage({ params }: { params: Promise<{ productId: string }> }) {
  let p: Product;
  try { p = await publicProduct(await getDatabase(), (await params).productId) as Product; }
  catch (e) { if (e instanceof AccountError && [400, 404].includes(e.status)) notFound(); throw e; }
  return <section className="container catalogue-page"><Link className="back-link" href="/san-pham">← Tất cả sản phẩm</Link><div className="product-detail"><div className="detail-gallery">{p.media?.map(m => { const a = publicAssets[m.assetKey]; return <figure key={m.assetKey}><div className="product-image"><FashionImage src={a.src} panel={a.panel} alt={m.alt} /></div><figcaption>{m.credit} · Ảnh AI minh họa</figcaption></figure>; })}</div><ProductDetail product={p} /></div></section>;
}
