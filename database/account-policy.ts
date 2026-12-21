import { type Db, type ClientSession, type Document, ObjectId, Long } from "mongodb";
import policy from "../docs/04-requirements-specification/access-policy.json" with { type: "json" };
import decisions from "../docs/06-system-design/api/foundation-decisions.json" with { type: "json" };
import { commonDocument, storeId } from "./common";
import { requireCondition, type Role, type GrantInput } from "./account-input";

export const shopScope = "store:MODEVA_MAIN";
export const authorityKey = "identity.core-access";
export const authorityRef = "SIM-FND-1";
export const authorityId = new ObjectId("900000000000000000000003");
export const actions = policy.actions;
export type Grant = Omit<GrantInput, "role"> & { role: Exclude<Role, "Guest">; effectiveAt: Date | null; revokedAt: Date | null };
export type User = Document & { _id: ObjectId; loginKey: string; authHandle: string | null; state: "active" | "locked" | "retired"; authVersion: Long; version: Long; grants: Grant[]; personKey: string | null; identityEvidenceRef: string | null };
export type Actor = { user: User; sessionId: ObjectId; expiresAt: Date };
export function record(source: string, actorId: ObjectId | null = null, id = new ObjectId()) {
  return { ...commonDocument(id, source), recordedAt: new Date(), actorId };
}
export function eligible(role: Role, code: string) {
  const action = actions.find(a => a.code === code);
  if (!action || role === "Guest") return false;
  const level = action.grants[role];
  return level !== "D" && (level !== "C" || (decisions.conditional_authorities as Record<string, string[]>)[role]?.includes(code) === true);
}
export function activeGrants(user: User, now = new Date()) {
  return user.grants.filter(g => g.state === "active" && g.effectiveAt && g.effectiveAt <= now && !g.revokedAt);
}
export async function authorityAvailable(db: Db, session?: ClientSession) {
  const store = await db.collection("storeConfig").findOne({ _id: storeId }, { session });
  const binding = store?.policyBindings.find((b: Document) => b.policyKey === authorityKey);
  if (!binding?.policyId.equals(authorityId)) return false;
  const authority = await db.collection("policies").findOne({ _id: authorityId, policyKey: authorityKey, authorityRef, kind: "identity", coverage: "complete", state: "proposed", effectiveFrom: { $lte: new Date() }, effectiveTo: null }, { session });
  return authority?.contentText === JSON.stringify({ version: authorityRef, conditionalAuthorities: decisions.conditional_authorities, scope: shopScope });
}
export async function permits(db: Db, user: User, code: string, context: "own" | "technical" | "assigned" | "catalogue" | "stock", session?: ClientSession) {
  if (user.state !== "active" || !(await authorityAvailable(db, session))) return false;
  return activeGrants(user).some(g => {
    if (!eligible(g.role, code) || !g.capabilityCodes.includes(code) || g.authorityRef !== authorityRef || !g.scopeKeys.length) return false;
    const level = actions.find(a => a.code === code)!.grants[g.role];
    if (g.role !== "Customer" && (!user.personKey || !user.identityEvidenceRef || !g.scopeKeys.includes(shopScope))) return false;
    if (context === "own") return g.role === "Customer" ? level === "O" && g.scopeKeys.includes("own") : code === "account.inspect_scope";
    if (context === "technical") return level === "T"; // No default Manager delegation or Admin business C.
    if (context === "stock") return ["Store Manager", "Warehouse Staff"].includes(g.role) && ["W", "C"].includes(level) && ["stock.read_operational", "purchase.read_receipts", "receipt.record_count", "receipt.accept_qualified", "inventory.record_count", "inventory.adjust_request", "inventory.adjust_approve", "inventory.adjust_apply"].includes(code);
    if (context === "catalogue") return (code.startsWith("catalogue.") || code === "policy.edit_publication") && ["W", "C"].includes(level);
    return ["W", "C"].includes(level) && g.scopeKeys.includes("assigned:self");
  });
}
export function defaultGrant<R extends Exclude<Role, "Guest">>(role: R): Grant & { role: R } {
  return { role, capabilityCodes: actions.filter(a => eligible(role, a.code)).map(a => a.code), scopeKeys: role === "Customer" ? ["own"] : [shopScope, "assigned:self"], state: "active", authorityRef, effectiveAt: new Date(), revokedAt: null };
}
export function validateGrants(grants: GrantInput[]) {
  requireCondition(new Set(grants.map(g => g.role)).size === grants.length, 422, "VALIDATION_FAILED");
  for (const g of grants) {
    requireCondition(g.authorityRef === authorityRef && g.scopeKeys.includes(shopScope) && g.scopeKeys.every(s => [shopScope, "assigned:self"].includes(s)), 403, "FORBIDDEN");
    requireCondition(new Set(g.capabilityCodes).size === g.capabilityCodes.length && new Set(g.scopeKeys).size === g.scopeKeys.length && g.capabilityCodes.every(c => eligible(g.role, c)), 403, "FORBIDDEN");
  }
}
export async function fence(db: Db, session: ClientSession) {
  const result = await db.collection("storeConfig").updateOne({ _id: storeId }, { $inc: { version: Long.ONE } }, { session });
  requireCondition(result.matchedCount === 1, 503, "UNAVAILABLE");
}
export async function audit(db: Db, action: string, subjectType: string, subjectKey: string, actorId: ObjectId | null, session: ClientSession, operationId: ObjectId | null = null, result = "applied", detail?: { reason: string; changes: { fieldPath: string; beforeText: string | null; afterText: string | null }[] }) {
  await db.collection("auditLogs").insertOne({ ...record("SIM-P09-02:audit", actorId), operationId, action, subjectType, subjectKey, result, reason: detail?.reason ?? action, changes: detail?.changes ?? [], correlationRef: operationId?.toHexString() ?? new ObjectId().toHexString() }, { session });
}
