import { requirePageAccount } from "@/lib/server/account-pages";
import { workspaceAccount } from "@/lib/server/account-pages";
import { getDatabase } from "../../../../database/client";
import { catalogueAccess, workProducts } from "../../../../database/catalogue";
import { categoryPage } from "@/lib/server/catalogue";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { CatalogueManager } from "@/components/catalogue-manager";
import type { Product, Category } from "@/lib/catalogue-ui";
import { sealData } from "iron-session";
import { authConfiguration } from "../../../../database/account-auth";
export const dynamic = "force-dynamic";
export default async function WorkCataloguePage() {
  await requirePageAccount();
  const { orders, actor, account, staff, customers } = await workspaceAccount(); const db = await getDatabase();
  if (!await catalogueAccess(db, actor)) return <AccessDenied />;
  const canWrite = await catalogueAccess(db, actor, true); const products = await workProducts(db, actor); const scope = `${actor.user._id}:${actor.user.authVersion}`;
  let categories: Category[] = []; let cursor: string | null = null;
  do { const page = await categoryPage(new URLSearchParams({ limit: "50", ...(cursor ? { cursor } : {}) }), scope); categories = [...categories, ...page.items]; cursor = page.nextCursor; } while (cursor);
  const nextCursor = products.after ? await sealData({ scope: `work:${scope}:20`, after: products.after }, { password: authConfiguration().secret, ttl: 900 }) : null;
  return <AccountShell workspace orders={orders} staff={staff} customers={customers} catalogue active="/van-hanh/san-pham" email={account.displayLogin}><div className="account-heading"><p className="eyebrow">MODEVA / CATALOGUE</p><h1>Sản phẩm &amp; biến thể</h1><p>Thông tin rõ ràng, đúng mẫu, đúng tổ hợp thực bán.</p></div><CatalogueManager key={categories.map(c => `${c.id}:${c.version}`).join()} initial={products.items as Product[]} categories={categories} canWrite={canWrite} nextCursor={nextCursor} /></AccountShell>;
}
