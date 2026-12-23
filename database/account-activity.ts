import type { Db } from "mongodb";
import { resolveActor } from "./account-auth";
import { requirePermission } from "./account-service";

// Technical account statistics only. No credentials, contacts or order data.
export async function accountActivity(db: Db, sessionRef: string | undefined, now = new Date()) {
  const actor = await resolveActor(db, sessionRef);
  await requirePermission(db, actor, "account.inspect_scope", "technical");
  const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const window = { $gte: since, $lte: now };
  const customer = { "grants.role": "Customer", recordedAt: { $lte: now } };
  const [accounts, newAccounts, logins] = await Promise.all([
    db.collection("users").countDocuments(customer),
    db.collection("users").countDocuments({ ...customer, recordedAt: window }),
    db.collection("auditLogs").aggregate<{ events: number; users: number }>([
      { $match: { action: "auth.login", result: "applied", subjectType: "session", actorId: { $ne: null }, recordedAt: window } },
      { $group: { _id: "$actorId", events: { $sum: 1 } } },
      { $group: { _id: null, events: { $sum: "$events" }, users: { $sum: 1 } } },
      { $project: { _id: 0, events: 1, users: 1 } },
    ]).toArray(),
  ]);
  return { accounts, newAccounts, successfulLogins: logins[0]?.events ?? 0, signedInAccounts: logins[0]?.users ?? 0, since: since.toISOString(), asOf: now.toISOString() };
}
