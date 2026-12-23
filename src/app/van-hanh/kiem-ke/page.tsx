import { requirePageAccount } from "@/lib/server/account-pages";
import { workspaceAccount } from "@/lib/server/account-pages";
import { getDatabase } from "../../../../database/client";
import { permits } from "../../../../database/account-policy";
import { inventoryCodes } from "../../../../database/inventory";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { InventoryManager } from "@/components/inventory-manager";
export const dynamic = "force-dynamic";
export default async function InventoryPage() {
  await requirePageAccount();
  const current = await workspaceAccount(); const db = await getDatabase(); const permissions = await Promise.all(inventoryCodes.map(code => permits(db, current.actor.user, code, "stock")));
  if (!permissions.some(Boolean)) return <AccessDenied />;
  const rows = await db.collection("skus").find({}, { projection: { code: 1 } }).sort({ code: 1 }).toArray(); const known = new Set((await db.collection("inventory").distinct("skuId", { coverage: "known" })).map(id => id.toHexString()));
  return <AccountShell workspace orders={current.orders} inventory stock={current.stock} catalogue={current.catalogue} staff={current.staff} customers={current.customers} active="/van-hanh/kiem-ke" email={current.account.displayLogin}><div className="page-heading"><p className="eyebrow">MODEVA / INVENTORY CONTROL</p><h1>Đếm đúng mốc.<br /><em>Điều chỉnh có căn cứ.</em></h1><p>Giữ nguyên quan sát và sổ nguồn, tách người đề nghị với người duyệt.</p><span className="badge">Dữ liệu / định danh mô phỏng</span></div><InventoryManager skuChoices={rows.map(s => ({ id: s._id.toHexString(), code: String(s.code), known: known.has(s._id.toHexString()) }))} canCount={permissions[0]} canRequest={permissions[1]} canApprove={permissions[2]} canApply={permissions[3]} /></AccountShell>;
}
