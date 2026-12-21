import Link from "next/link";
import { notFound } from "next/navigation";
import { publicPolicy } from "../../../../database/catalogue";
import { AccountError } from "../../../../database/account-input";
import { getDatabase } from "../../../../database/client";
export const dynamic = "force-dynamic";
export default async function PolicyPage({ params }: { params: Promise<{ policyKey: string }> }) {
  let p;
  try { p = await publicPolicy(await getDatabase(), (await params).policyKey); }
  catch (e) { if (e instanceof AccountError && e.status === 404) notFound(); throw e; }
  return <article className="container catalogue-page"><p className="eyebrow">MODEVA / NỘI DUNG MÔ PHỎNG</p><h1>{p.title}</h1><p className="muted">Phiên bản {p.version} · Nội dung mô phỏng phục vụ học tập</p><div style={{ whiteSpace: "pre-wrap", maxWidth: 760, margin: "32px 0" }}>{p.contentText}</div><Link href="/san-pham">Khám phá sản phẩm →</Link></article>;
}
