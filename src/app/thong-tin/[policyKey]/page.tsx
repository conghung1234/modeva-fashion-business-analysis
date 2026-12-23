import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { loadInformation } from "@/lib/server/storefront-information";
import { informationUpdatedAt } from "@/lib/storefront-information";
import { InformationNavigation, InformationSupport } from "@/components/information-support";
import { RefreshButton } from "@/components/refresh-button";
export const metadata = { title: "Thông tin từ MODEVA" };
export const dynamic = "force-dynamic";
export default async function PolicyPage({ params }: { params: Promise<{ policyKey: string }> }) {
  const page = await loadInformation((await params).policyKey);
  if (!page) notFound();
  const definition = page.definition;
  return <div className="container catalogue-page information-page">
    <Link className="back-link" href="/thong-tin"><ArrowLeft size={16} aria-hidden="true" />Thông tin &amp; chính sách</Link>
    <header className="information-heading"><p className="eyebrow">THÔNG TIN TỪ MODEVA</p><h1>{page.title}</h1><p>{definition.summary}</p>
      {page.state === "published" ? <p className="information-version">Thông tin được công bố · Phiên bản {page.publication.version}</p> : page.state === "approved" ? <p className="information-version">Cập nhật <time dateTime={informationUpdatedAt}>23/12/2026</time></p> : null}
    </header>
    <div className="information-layout"><article className="information-article">
      {page.state === "unavailable" ? <section className="collection-message" role="status"><h2>Chưa tải được bản thông tin hiện hành</h2><p>Vui lòng thử tải lại hoặc liên hệ MODEVA trước khi thực hiện. Không thể xác nhận điều kiện hiện hành lúc này.</p><RefreshButton /></section> : page.state === "published" ? <div className="information-published">{page.publication.contentText}</div> : <>
        <nav className="information-toc" aria-label="Trong bài viết này"><p className="eyebrow">TRONG BÀI VIẾT NÀY</p>{definition.sections.map((section, index) => <a key={section.heading} href={`#${definition.key}-${index + 1}`}>{section.heading}</a>)}</nav>
        {definition.sections.map((section, index) => <section className="information-section" key={section.heading} aria-labelledby={`${definition.key}-${index + 1}`}><h2 id={`${definition.key}-${index + 1}`}>{section.heading}</h2>{section.paragraphs?.map(text => <p key={text}>{text}</p>)}{section.bullets && <ul>{section.bullets.map(text => <li key={text}>{text}</li>)}</ul>}{section.steps && <ol>{section.steps.map(text => <li key={text}>{text}</li>)}</ol>}</section>)}
      </>}
      {page.state !== "unavailable" && <nav className="information-actions" aria-label="Tiếp tục cùng MODEVA">{definition.actions.map(action => <Link className="button button-secondary" key={action.href} href={action.href}>{action.label}<ArrowRight size={16} aria-hidden="true" /></Link>)}</nav>}
    </article><aside className="information-aside"><InformationNavigation active={definition.key} /><InformationSupport /></aside></div>
  </div>;
}
