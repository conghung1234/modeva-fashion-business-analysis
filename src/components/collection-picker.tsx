"use client";
import {useState} from "react";
import Link from "next/link";
import {FashionImage} from "./fashion-image";
import {formatVnd} from "@/lib/money";
import {RefreshButton} from "./refresh-button";
import type {CollectionCard,CollectionSelections} from "@/lib/collection-ui";

function Cards({items}:{items:CollectionCard[]}){
 return <div className="recommendation-grid">{items.map(p=><article className="product-card" key={p.id}><Link href={`/san-pham/${p.id}`} className="recommendation-card"><div className="product-image"><FashionImage src={p.image} panel={p.panel} alt={p.alt}/></div><div className="recommendation-copy"><h3>{p.name}</h3><p>Từ <strong>{formatVnd(p.priceVnd)}</strong></p><span className="text-button">Xem thiết kế →</span></div></Link></article>)}</div>;
}
export function CollectionPicker({data}:{data:CollectionSelections}){
 const [choice,setChoice]=useState<"men"|"women">("men"),selected=data[choice],label=choice==="men"?"Nam":"Nữ";
 return <>
  <section className="container collection-discovery" aria-labelledby="selection-title"><div className="section-heading"><div><p className="eyebrow">PHONG CÁCH CỦA BẠN</p><h2 id="selection-title">Khám phá theo lựa chọn</h2><p className="muted">Chọn bộ sưu tập bạn muốn khám phá.</p></div><div className="collection-choice" role="group" aria-label="Lựa chọn Nam hoặc Nữ">{(["men","women"] as const).map(value=><button key={value} type="button" aria-pressed={choice===value} aria-controls="selection-products" onClick={()=>setChoice(value)}>{value==="men"?"Nam":"Nữ"}</button>)}</div></div>
   {data.state==="unavailable"?<div className="collection-message" role="status"><p>Chưa tải được gợi ý. Vui lòng thử lại.</p><RefreshButton/></div>:<><p className="muted" role="status">Bộ sưu tập {label}{selected.items.length?` · ${selected.items.length} gợi ý cho bạn`:" đang được bổ sung"}</p><div id="selection-products" role="region" aria-label={`Gợi ý đồ ${label.toLowerCase()}`}><Cards items={selected.items}/></div>{selected.categoryId&&<Link className="button button-secondary" href={`/san-pham?categoryId=${selected.categoryId}`}>Xem tất cả đồ {label.toLowerCase()} →</Link>}</>}
  </section>
  {data.state==="ready"&&data.onesies.categoryId&&<section className="container collection-discovery novelty-collection" aria-labelledby="novelty-title"><div className="section-heading"><div><p className="eyebrow">THE PLAYFUL EDIT</p><h2 id="novelty-title">Bộ liền thân độc lạ</h2><p className="muted">Một thiết kế liền mạch, một cá tính khác biệt. Dành cho cả nam và nữ.</p></div><Link className="text-link" href={`/san-pham?categoryId=${data.onesies.categoryId}`}>Khám phá bộ sưu tập →</Link></div><Cards items={data.onesies.items}/></section>}
 </>;
}
