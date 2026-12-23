import { requirePageAccount } from "@/lib/server/account-pages";
import { getDatabase } from "../../../../database/client";
import { listStaff, staffView } from "../../../../database/account-service";
import { actions, eligible, permits } from "../../../../database/account-policy";
import { staffRoles } from "../../../../database/account-input";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { GrantManager } from "@/components/grant-manager";
import { listCursor } from "@/lib/server/accounts";
export const metadata = { title: "Phân quyền" };
export const dynamic = "force-dynamic";
export default async function GrantsPage() {
  await requirePageAccount();
  const current = await workspaceAccount(); const db = await getDatabase(); if (!current.staff || !await permits(db, current.actor.user, "role.manage_grant", "technical")) return <AccessDenied />;
  const rows = await listStaff(db, current.actor, 50);
  const cursor = rows.length > 50 ? await listCursor(current.actor, "ops/staff", rows[49]._id.toHexString()) : null;
  const templates = Object.fromEntries(staffRoles.map(r => [r, actions.filter(a => eligible(r, a.code)).map(a => a.code)]));
  return <AccountShell workspace orders={current.orders} staff customers={current.customers} active="/van-hanh/phan-quyen" email={current.account.displayLogin}><div className="page-heading"><p className="eyebrow">PHẠM VI &amp; TRÁCH NHIỆM</p><h1>Phân quyền.</h1><p>Mỗi vai trò có phạm vi rõ ràng. Dữ liệu hoàn toàn mô phỏng.</p></div><GrantManager staff={rows.slice(0, 50).map(staffView)} initialCursor={cursor} selfId={current.account.id} templates={templates} matrix={actions.map(a => ({ action: a.code, grants: a.grants, condition: a.condition }))} /></AccountShell>;
}
