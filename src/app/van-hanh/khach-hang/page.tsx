import { requirePageAccount } from "@/lib/server/account-pages";
import { getDatabase } from "../../../../database/client";
import { listCustomers, customerView } from "../../../../database/account-service";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { CustomerManager } from "@/components/customer-manager";
import { listCursor } from "@/lib/server/accounts";
import { permits } from "../../../../database/account-policy";
import type { Contact } from "@/lib/account-ui";
export const metadata = { title: "Khách được giao" };
export const dynamic = "force-dynamic";
export default async function CustomersPage() {
  await requirePageAccount();
  const current = await workspaceAccount(); if (!current.customers) return <AccessDenied />;
  const db = await getDatabase(); const rows = await listCustomers(db, current.actor, 20);
  const canCreate = await permits(db, current.actor.user, "profile.update_current", "assigned") && await permits(db, current.actor.user, "request.update_assigned", "assigned");
  const pending = canCreate ? await db.collection("purchaseRequests").find({ assignedTo: current.actor.user._id, customerId: null, outcome: "pending" }, { projection: { _id: 1, contact: 1 } }).sort({ _id: 1 }).limit(50).toArray() : [];
  const sources = pending.map(p => ({ id: p._id.toHexString(), label: p.contact?.name ?? "Yêu cầu chưa có tên liên hệ", contact: p.contact ? { name: p.contact.name, email: p.contact.email, phone: p.contact.phone } as Contact : null }));
  const cursor = rows.length > 20 ? await listCursor(current.actor, "ops/customers", rows[19]._id.toHexString()) : null;
  return <AccountShell workspace orders={current.orders} staff={current.staff} customers active="/van-hanh/khach-hang" email={current.account.displayLogin}><div className="page-heading"><p className="eyebrow">CHĂM SÓC ĐÚNG PHẦN VIỆC</p><h1>Khách được giao.</h1><p>Đủ thông tin để hỗ trợ, đúng phạm vi để bảo vệ khách hàng.</p></div><CustomerManager initial={rows.slice(0, 20).map(customerView)} initialCursor={cursor} sources={sources} /></AccountShell>;
}
