import { requirePageAccount } from "@/lib/server/account-pages";
import { getDatabase } from "../../../../database/client";
import { listStaff, staffView } from "../../../../database/account-service";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { StaffManager } from "@/components/staff-manager";
import { listCursor } from "@/lib/server/accounts";
export const metadata = { title: "Nhân viên" };
export const dynamic = "force-dynamic";
export default async function StaffPage() {
  await requirePageAccount();
  const current = await workspaceAccount(); if (!current.staff) return <AccessDenied />;
  const rows = await listStaff(await getDatabase(), current.actor, 50);
  const cursor = rows.length > 50 ? await listCursor(current.actor, "ops/staff", rows[49]._id.toHexString()) : null;
  return <AccountShell workspace orders={current.orders} staff customers={current.customers} active="/van-hanh/nhan-vien" email={current.account.displayLogin}><div className="page-heading"><p className="eyebrow">CON NGƯỜI &amp; TRUY CẬP</p><h1>Nhân viên.</h1><p>Thiết lập đúng người, giữ an toàn cho mỗi phần việc.</p></div><StaffManager initial={rows.slice(0, 50).map(staffView)} initialCursor={cursor} selfId={current.account.id} /></AccountShell>;
}
