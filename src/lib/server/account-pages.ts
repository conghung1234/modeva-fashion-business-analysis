import { canReadReports } from "../../../database/reporting";
import { afterEnabled } from "../../../database/aftersales-workspace";
import { afterScope } from "../../../database/aftersales-policy";
import { cancellationScope } from "../../../database/cancellation-policy";
import { completionScope } from "../../../database/completion-policy";
import { codScope } from "../../../database/cod-policy";
import { disputeWorkScope } from "../../../database/dispute-work-policy";
import { fulfillmentPermission } from "../../../database/fulfillment-policy";
import { orderPermission } from "../../../database/order-work-policy";
import "server-only";
import { catalogueAccess } from "../../../database/catalogue";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { cache } from "react";
import { loginDestination } from "../auth-navigation";
import { AccountError } from "../../../database/account-input";
import { pageAccount, sessionEnvelope } from "./accounts";
import { permits } from "../../../database/account-policy";
import { getDatabase } from "../../../database/client";

export const requirePageAccount = cache(async function requirePageAccount() {
  const target = (await headers()).get("x-modeva-page-target") ?? "/tai-khoan";
  if (!(await sessionEnvelope()).sessionRef) redirect(loginDestination(target));
  try { return await pageAccount(); }
  catch (error) { if (error instanceof AccountError && error.status === 401) redirect(loginDestination(target, true)); throw error; }
});
export async function workspaceAccount() {
  const current = await requirePageAccount(); const db = await getDatabase();
  return { ...current, reports: await canReadReports(db,current.actor.user), aftersales: await afterEnabled(db)&&!!await afterScope(db,current.actor.user,["return.read_scope"]), cancellations: !!await cancellationScope(db,current.actor.user,["order.read_scope","cancel.assess_decide"]), completion: !!await completionScope(db,current.actor.user,["order.read_scope","order.confirm_process"]), cod: !!(await codScope(db,current.actor.user,["order.read_scope","cod.record_evidence"])||await codScope(db,current.actor.user,["order.read_scope","money.reconcile"])), disputes: !!await disputeWorkScope(db,current.actor.user,["work.read_handoff","order.read_scope","dispute.investigate"]), fulfillment: await fulfillmentPermission(db,current.actor.user,"order.read_scope"), orders: await orderPermission(db,current.actor.user,"order.read_scope"), inventory: await permits(db, current.actor.user, "inventory.record_count", "stock") || await permits(db, current.actor.user, "inventory.adjust_approve", "stock"), stock: await permits(db, current.actor.user, "stock.read_operational", "stock") || await permits(db, current.actor.user, "stock.read_operational", "assigned"), catalogue: await catalogueAccess(db, current.actor), staff: await permits(db, current.actor.user, "staff.manage_identity", "technical"), customers: await permits(db, current.actor.user, "profile.read_scope", "assigned"), isStaff: current.account.roles.some(r => ["Admin", "Store Manager", "Sales Staff", "Warehouse Staff"].includes(r)) };
}
