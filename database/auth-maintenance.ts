import { type Db } from "mongodb";

export async function pruneAuthAudit(db: Db, now = new Date()) {
  const cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  // Only this implementation's auth events. Never money/stock/profile/grant business history.
  const result = await db.collection("auditLogs").deleteMany({ sourceRef: "SIM-P09-02:audit", action: { $in: ["auth.login.attempt", "auth.register.attempt", "auth.register", "auth.login", "auth.logout", "auth.local_simulated_bootstrap", "auth.local_simulated_provision"] }, recordedAt: { $lt: cutoff } });
  return { deleted: result.deletedCount, cutoff: cutoff.toISOString(), scope: "auth audit only" };
}
