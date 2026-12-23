import { requirePageAccount } from "@/lib/server/account-pages";
import { workspaceAccount } from "@/lib/server/account-pages";
import { getDatabase } from "../../../../database/client";
import { operationalStock, assignedSkuIds } from "../../../../database/stock";
import { permits } from "../../../../database/account-policy";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { StockManager } from "@/components/stock-manager";
export const dynamic = "force-dynamic";
export default async function StockPage() {
  await requirePageAccount();
  const { orders, actor, account, staff, catalogue, customers, inventory } = await workspaceAccount(); const db = await getDatabase(); const full = await operationalStock(db, actor);
  if (!full && !await permits(db, actor.user, "stock.read_operational", "assigned")) return <AccessDenied />;
  const ids = full ? null : await assignedSkuIds(db, actor);
  const rows = await db.collection("skus").find(ids ? { _id: { $in: ids } } : { state: { $ne: "retired" } }, { projection: { code: 1 } }).sort({ code: 1 }).toArray();
  return <AccountShell workspace orders={orders} inventory={inventory} staff={staff} catalogue={catalogue} customers={customers} stock active="/van-hanh/kho" email={account.displayLogin}><div className="page-heading"><p className="eyebrow">MODEVA / STOCKROOM</p><h1>Kho rõ nguồn.<br /><em>Nhập đúng từng món.</em></h1><p>Thực nhận, kiểm hàng và sổ biến động dùng chung một nguồn tồn.</p><span className="badge">Dữ liệu và chứng từ mô phỏng</span></div><StockManager full={full} canRecord={await permits(db, actor.user, "receipt.record_count", "stock")} canAccept={await permits(db, actor.user, "receipt.accept_qualified", "stock")} skuChoices={rows.map(s => ({ id: s._id.toHexString(), code: String(s.code) }))} /></AccountShell>;
}
