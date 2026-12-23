import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { publicSearch, categoryPage } from "@/lib/server/catalogue";
import { type Product, type Category, type Sku } from "@/lib/catalogue-ui";
import { AccountError } from "../../../database/account-input";
import { FashionImage } from "@/components/fashion-image";
import { publicAssets } from "@/lib/assets";
import { formatVnd } from "@/lib/money";
export const dynamic = "force-dynamic";
export default async function CataloguePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePageAccount();
  const raw = await searchParams; const params = new URLSearchParams(); for (const [k, v] of Object.entries(raw)) { if (Array.isArray(v)) v.forEach(x => params.append(k, x)); else if (v) params.set(k, v); }
  let result; let categories: Category[] = [];
  try { result = await publicSearch(params); let cursor: string | null = null; do { const page = await categoryPage(new URLSearchParams({ limit: "50", ...(cursor ? { cursor } : {}) })); categories = [...categories, ...page.items]; cursor = page.nextCursor; } while (cursor); }
  catch (e) { return <section className="container catalogue-page"><h1>{e instanceof AccountError && e.status < 500 ? "Bộ lọc chưa hợp lệ" : "Chưa tải được sản phẩm"}</h1><p>Vui lòng kiểm tra bộ lọc hoặc thử tải lại.</p><Link className="button button-primary" href="/san-pham">Xem lại danh sách</Link></section>; }
  const next = new URLSearchParams(params); if (result.nextCursor) next.set("cursor", result.nextCursor);
  const collections=categories.filter(c=>["thoi-trang-nam","thoi-trang-nu","bo-lien-than-doc-la"].includes(c.slug));
  return <section className="container catalogue-page"><div className="catalogue-heading"><p className="eyebrow">MODEVA / THE ESSENTIALS</p><h1>Những điều vừa đủ.</h1><p>Chọn thiết kế phù hợp với nhịp sống của bạn.</p><span className="badge">Chọn size, màu và xem tình trạng hàng</span></div>
    {!!collections.length&&<nav className="catalogue-collections" aria-label="Bộ sưu tập Nam và Nữ">{collections.map(c=>{const query=new URLSearchParams(params);query.set("categoryId",c.id);query.delete("cursor");return <Link key={c.id} className="button button-secondary" href={`/san-pham?${query}`} aria-current={params.get("categoryId")===c.id?"page":undefined}>{c.name}</Link>;})}</nav>}
    <form className="catalogue-filters" action="/san-pham"><label>Tìm sản phẩm<input name="q" maxLength={80} placeholder="Tên hoặc mô tả…" defaultValue={params.get("q") ?? ""} /></label><label>Danh mục<select name="categoryId" defaultValue={params.get("categoryId") ?? ""}><option value="">Tất cả</option>{categories.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Size<input name="sizeCode" maxLength={20} placeholder="M, L, XL…" defaultValue={params.get("sizeCode") ?? ""} /></label><label>Màu<input name="colorCode" maxLength={20} placeholder="CRM, BLK…" defaultValue={params.get("colorCode") ?? ""} /></label><label>Giá từ (₫)<input name="minPriceVnd" inputMode="numeric" pattern="[0-9]+" defaultValue={params.get("minPriceVnd") ?? ""} /></label><label>Đến (₫)<input name="maxPriceVnd" inputMode="numeric" pattern="[0-9]+" defaultValue={params.get("maxPriceVnd") ?? ""} /></label><label>Sắp xếp<select name="sort" defaultValue={params.get("sort") ?? "newest"}><option value="newest">Mới nhất</option><option value="name_asc">Tên A–Z</option><option value="price_asc">Giá tăng dần</option><option value="price_desc">Giá giảm dần</option></select></label><button className="button button-primary">Áp dụng</button><Link href="/san-pham">Xóa bộ lọc</Link></form>
    <p className="muted">{result.items.length} mẫu trong trang này · Xem chưa giữ hàng</p><div className="catalogue-grid">{(result.items as Product[]).map(p => { const m = p.media?.[0]; const asset = m && publicAssets[m.assetKey]; return <article className="product-card" key={p.id}><Link href={`/san-pham/${p.id}`} className="product-card-link">{asset && <div className="product-image"><FashionImage src={asset.src} panel={asset.panel} alt={m!.alt} /></div>}<p className="eyebrow">THE ESSENTIALS</p><h2>{p.name}</h2><p>Từ {formatVnd((p.skus as Sku[]).reduce((a, s) => BigInt(s.priceVnd!) < BigInt(a) ? s.priceVnd! : a, (p.skus[0] as Sku).priceVnd!))}</p><span className="text-button">Xem chi tiết →</span></Link></article>; })}</div>
    {!result.items.length && <div className="empty-state"><h2>Chưa tìm thấy mẫu phù hợp</h2><p>Thử giảm bớt điều kiện lọc hoặc tìm một từ khóa khác.</p><Link href="/san-pham">Xem tất cả sản phẩm</Link></div>}{result.nextCursor && <Link className="button button-secondary" href={`/san-pham?${next}`}>Trang tiếp theo →</Link>}
  </section>;
}
