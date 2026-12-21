import { createHmac } from "node:crypto";
import { Long, ObjectId, type Db, type MongoClient, type ClientSession, type Document, type Filter } from "mongodb";
import { requireCondition, staffRoles, type ContactInput, type GrantInput } from "./account-input";
import { type Actor, type User } from "./account-policy";
import { record, audit, fence, permits, validateGrants, authorityAvailable, activeGrants } from "./account-policy";
import { resolveActor, contactRecord } from "./account-auth";

export function objectId(id: string) { requireCondition(/^[0-9a-f]{24}$/.test(id), 400, "BAD_REQUEST"); return new ObjectId(id); }
export function contactView(contact: Document) { return { name: contact.name as string, phone: contact.phone as string | null, email: contact.email as string | null, verificationState: contact.verificationState as string }; }
export function customerView(c: Document) { return { id: c._id.toHexString() as string, version: c.version.toString() as string, contact: contactView(c.contact), identityState: c.identityState as string }; }
export function profileView(c: Document) {
  return { ...customerView(c), addresses: c.addresses.map((a: Document) => ({ addressKey: a.addressKey, recipient: { name: a.recipient.name, phone: a.recipient.phone, email: a.recipient.email }, addressText: a.addressText, isDefault: a.isDefault })) };
}
export function staffView(u: User) {
  return { id: u._id.toHexString(), version: u.version.toString(), loginKey: u.loginKey, state: u.state, roles: activeGrants(u).map(g => g.role), authVersion: u.authVersion.toString(), identityEvidencePresent: !!u.identityEvidenceRef && !!u.personKey, credentialReady: !!u.authHandle };
}
export function operationView(o: Document) {
  const result = /^(customer|user|product|category|sku|policy|stockDocument):([a-f0-9]{24})$/.exec(o.resultRef ?? "");
  return { id: o._id.toHexString(), version: o.version.toString(), kind: o.kind, state: o.state, resultType: result?.[1] ?? null, resultId: result?.[2] ?? null, nextAction: o.nextAction };
}
export async function requirePermission(db: Db, a: Actor, code: string, context: "own" | "technical" | "assigned", s?: ClientSession) {
  requireCondition(await permits(db, a.user, code, context, s), 403, "FORBIDDEN");
}
export async function ownProfile(db: Db, actor: Actor, s?: ClientSession) {
  await requirePermission(db, actor, "profile.read_scope", "own", s);
  const c = await db.collection("customers").findOne({ userId: actor.user._id }, { session: s });
  requireCondition(c, 404, "NOT_FOUND"); return c;
}
const staffFilter: Filter<User> = { $or: [{ "grants.role": { $in: [...staffRoles] } }, { sourceRef: "SIM-P09-02:staff" }] };
export async function getStaff(db: Db, actor: Actor, id: string, s?: ClientSession) {
  await requirePermission(db, actor, "staff.manage_identity", "technical", s);
  const user = await db.collection<User>("users").findOne({ ...staffFilter, _id: objectId(id) }, { session: s });
  requireCondition(user, 404, "NOT_FOUND"); return user;
}
export async function listStaff(db: Db, actor: Actor, limit: number, after?: string) {
  await requirePermission(db, actor, "staff.manage_identity", "technical");
  return db.collection<User>("users").find({ ...staffFilter, ...(after ? { _id: { $gt: objectId(after) } } : {}) }).sort({ _id: 1 }).limit(limit + 1).toArray();
}
export async function assignedCustomerIds(db: Db, a: Actor, s?: ClientSession) {
  await requirePermission(db, a, "profile.read_scope", "assigned", s);
  const sources = await db.collection("purchaseRequests").distinct("customerId", { assignedTo: a.user._id, outcome: "pending", customerId: { $ne: null } }, { session: s });
  const orders = await db.collection("orders").distinct("customerId", { assignedTo: a.user._id, state: { $in: ["Pending", "Confirmed", "Processing", "Shipping", "Delivered"] }, customerId: { $ne: null } }, { session: s });
  return [...sources, ...orders] as ObjectId[];
}
export async function assignedCustomer(db: Db, a: Actor, id: string, s?: ClientSession) {
  const ids = await assignedCustomerIds(db, a, s);
  const c = ids.some(x => x.equals(objectId(id))) ? await db.collection("customers").findOne({ _id: objectId(id) }, { session: s }) : null;
  requireCondition(c, 404, "NOT_FOUND"); return c;
}
export async function listCustomers(db: Db, a: Actor, limit: number, after?: string) {
  const ids = await assignedCustomerIds(db, a);
  return db.collection("customers").find({ _id: { $in: ids, ...(after ? { $gt: objectId(after) } : {}) } }).sort({ _id: 1 }).limit(limit + 1).toArray();
}
type WriteIntent = { action: string; target: string; key: string; expected: string | null; input: unknown; secret: string; kind: "profile" | "grant" | "catalogue" | "stock_document" | "stock_apply" };
type ChangeResult = { type: "customer" | "user" | "product" | "category" | "sku" | "proposal" | "policy" | "stockDocument"; id: ObjectId; view?: unknown; registryState?: "requested" | "needs_review"; nextAction?: string; assignedTo?: ObjectId; changes?: { fieldPath: string; beforeText: string | null; afterText: string | null }[] };
function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") return `{${Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${JSON.stringify(k)}:${canonical(v)}`).join(",")}}`;
  return JSON.stringify(value);
}
// Reauthorize in the common transaction fence before looking up a replay. Old permissions cannot replay writes.
export async function mutate(client: MongoClient, db: Db, ref: string, intent: WriteIntent, authorize: (a: Actor, s: ClientSession) => Promise<void>, apply: (a: Actor, s: ClientSession, operationId: ObjectId) => Promise<ChangeResult>) {
  const digest = createHmac("sha256", intent.secret).update(canonical({ action: intent.action, target: intent.target, expected: intent.expected, input: intent.input })).digest("hex");
  const operationId = new ObjectId();
  try {
    return await client.withSession(s => s.withTransaction(async () => {
      await fence(db, s);
      const actor = await resolveActor(db, ref, s);
      await authorize(actor, s);
      const scopeKey = `account:${actor.user._id.toHexString()}`;
      const old = await db.collection("operations").findOne({ scopeKey, kind: intent.kind, intentKey: intent.key }, { session: s });
      if (old) {
        const saved = JSON.parse(old.inputSnapshot);
        requireCondition(saved.digest === digest, 409, "IDEMPOTENCY_CONFLICT");
        return { operation: operationView(old), view: saved.view, replay: true, unknown: false };
      }
      const result = await apply(actor, s, operationId);
      const operation = { ...record("SIM-P09-02:operation", actor.user._id, operationId), scopeKey, kind: intent.kind, intentKey: intent.key,
        inputSnapshot: JSON.stringify({ action: intent.action, target: intent.target, digest, view: result.view ?? null }), orderId: null, returnCaseId: null, state: result.registryState ?? "succeeded", assignedTo: result.assignedTo ?? null, nextAction: result.nextAction ?? "", approval: null,
        evidenceRefs: ["SIM-FND-1"], handoffAssessment: "not_applicable", stopResult: "not_applicable", reconcileLines: [], resultRef: `${result.type}:${result.id.toHexString()}` };
      await db.collection("operations").insertOne(operation, { session: s });
      const reason = intent.input && typeof intent.input === "object" && "reason" in intent.input && typeof intent.input.reason === "string" ? intent.input.reason : intent.action;
      await audit(db, intent.action, result.type, result.id.toHexString(), actor.user._id, s, operationId, result.registryState === "needs_review" ? "allowed" : "applied", { reason, changes: result.changes ?? [{ fieldPath: "version", beforeText: intent.expected, afterText: result.view && typeof result.view === "object" && "version" in result.view ? String(result.view.version) : "created_or_changed" }] });
      return { operation: operationView(operation), view: result.view, replay: false, unknown: false };
    }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
  } catch (error) {
    if (error instanceof Error && "hasErrorLabel" in error && typeof error.hasErrorLabel === "function" && error.hasErrorLabel("UnknownTransactionCommitResult")) {
      // Preserve the original intent and operation ID for a scoped lookup/retry.
      return { operation: { id: operationId.toHexString(), version: "1", kind: intent.kind, state: "unknown", resultType: null, resultId: null, nextAction: "Tra cùng operation hoặc gửi lại đúng Idempotency-Key và nội dung." }, view: null, unknown: true, replay: false };
    }
    throw error;
  }
}
export function checkVersion(doc: Document, expected: string | null) { requireCondition(doc.version.toString() === expected, 412, "PRECONDITION_FAILED"); }
export async function updateOwn(client: MongoClient, db: Db, ref: string, intent: WriteIntent, input: { contact: ContactInput } | { addresses: { addressKey: string; recipient: ContactInput; addressText: string; isDefault: boolean }[] }) {
  return mutate(client, db, ref, intent, async (a, s) => { await requirePermission(db, a, "profile.update_current", "own", s); await ownProfile(db, a, s); }, async (a, s) => {
    const c = await ownProfile(db, a, s); checkVersion(c, intent.expected);
    const change = "contact" in input ? { contact: contactRecord(input.contact) } : { addresses: input.addresses.map(x => ({ ...x, recipient: contactRecord(x.recipient) })) };
    const updated = await db.collection("customers").findOneAndUpdate({ _id: c._id, version: c.version }, { $set: change, $inc: { version: Long.ONE } }, { session: s, returnDocument: "after" });
    requireCondition(updated, 412, "PRECONDITION_FAILED");
    return { type: "customer", id: c._id, view: profileView(updated) };
  });
}
export async function changeStaff(client: MongoClient, db: Db, ref: string, intent: WriteIntent, input: { loginKey: string; reason: string } | { state: string; reason: string } | { grants: GrantInput[]; reason: string }) {
  const code = "grants" in input ? "role.manage_grant" : "staff.manage_identity";
  return mutate(client, db, ref, intent, async (a, s) => {
    await requirePermission(db, a, code, "technical", s);
    if ("loginKey" in input) return;
    const target = await getStaff(db, a, intent.target, s);
    requireCondition(!a.user._id.equals(target._id) && (!target.personKey || target.personKey !== a.user.personKey), 403, "FORBIDDEN");
    if ("grants" in input) { validateGrants(input.grants); requireCondition(await authorityAvailable(db, s), 403, "FORBIDDEN"); }
  }, async (a, s) => {
    if ("loginKey" in input) {
      requireCondition(!await db.collection("users").findOne({ loginKey: input.loginKey }, { session: s }), 409, "STATE_CONFLICT");
      const user = { ...record("SIM-P09-02:staff", a.user._id), loginKey: input.loginKey, authHandle: null, state: "locked", personKey: null, identityEvidenceRef: null, grants: [], authVersion: Long.ONE };
      await db.collection("users").insertOne(user, { session: s }); return { type: "user", id: user._id };
    }
    const target = await getStaff(db, a, intent.target, s); checkVersion(target, intent.expected);
    const active = "state" in input ? input.state === "active" : input.grants.some(g => g.state === "active");
    if (active) requireCondition(target.authHandle && target.personKey && target.identityEvidenceRef, 422, "COVERAGE_REQUIRED");
    requireCondition(target.state !== "retired" || ("state" in input && input.state === "retired"), 409, "STATE_CONFLICT");
    const update = "state" in input ? { state: input.state } : { grants: input.grants.map(g => ({ ...g, effectiveAt: g.state === "active" ? new Date() : null, revokedAt: g.state === "revoked" ? new Date() : null })) };
    await db.collection("users").updateOne({ _id: target._id, version: target.version }, { $set: update, $inc: { version: Long.ONE, authVersion: Long.ONE } }, { session: s });
    await db.collection("sessions").updateMany({ userId: target._id, revokedAt: null }, { $set: { revokedAt: new Date() }, $inc: { version: Long.ONE } }, { session: s });
    return { type: "user", id: target._id, changes: [{ fieldPath: "state" in input ? "state" : "grants", beforeText: JSON.stringify("state" in input ? target.state : target.grants), afterText: JSON.stringify("state" in input ? input.state : input.grants) }] };
  });
}
export async function changeCustomer(client: MongoClient, db: Db, ref: string, intent: WriteIntent, input: { contact: ContactInput; reason: string; requestId?: string }) {
  async function source(a: Actor, s: ClientSession) {
    await requirePermission(db, a, "profile.update_current", "assigned", s);
    if (input.requestId) {
      await requirePermission(db, a, "request.update_assigned", "assigned", s);
      const request = await db.collection("purchaseRequests").findOne({ _id: objectId(input.requestId), assignedTo: a.user._id, outcome: "pending" }, { session: s });
      requireCondition(request, 404, "NOT_FOUND"); return request;
    }
    return assignedCustomer(db, a, intent.target, s);
  }
  return mutate(client, db, ref, intent, async (a, s) => { await source(a, s); }, async (a, s) => {
    const original = await source(a, s);
    if (input.requestId) {
      requireCondition(original.customerId === null, 409, "STATE_CONFLICT");
      const c = { ...record("SIM-P09-02:assigned-request", a.user._id), userId: null, contact: contactRecord(input.contact, `SIM:request:${original._id.toHexString()}`), identityState: "unverified", addresses: [] };
      await db.collection("customers").insertOne(c, { session: s });
      await db.collection("purchaseRequests").updateOne({ _id: original._id, version: original.version, customerId: null }, { $set: { customerId: c._id }, $inc: { version: Long.ONE } }, { session: s });
      return { type: "customer", id: c._id };
    }
    checkVersion(original, intent.expected);
    const c = await db.collection("customers").findOneAndUpdate({ _id: original._id, version: original.version }, { $set: { contact: contactRecord(input.contact, "SIM:assigned-work") }, $inc: { version: Long.ONE } }, { session: s, returnDocument: "after" });
    requireCondition(c, 412, "PRECONDITION_FAILED"); return { type: "customer", id: c._id, view: customerView(c) };
  });
}
export async function readOperation(db: Db, actor: Actor, id: string) {
  const o = await db.collection("operations").findOne({ _id: objectId(id), actorId: actor.user._id, kind: { $in: ["profile", "grant"] } });
  requireCondition(o, 404, "NOT_FOUND");
  const saved = JSON.parse(o.inputSnapshot);
  if (saved.action.startsWith("own_")) {
    await requirePermission(db, actor, "profile.update_current", "own"); await ownProfile(db, actor);
  } else if (saved.action === "staff.grants") await requirePermission(db, actor, "role.manage_grant", "technical");
  else if (saved.action.startsWith("staff.")) await requirePermission(db, actor, "staff.manage_identity", "technical");
  else {
    await requirePermission(db, actor, "profile.update_current", "assigned");
    if (saved.action === "customer.create") await requirePermission(db, actor, "request.update_assigned", "assigned");
    const match = /^customer:([a-f0-9]{24})$/.exec(o.resultRef ?? "");
    requireCondition(match, 404, "NOT_FOUND"); await assignedCustomer(db, actor, match[1]);
  }
  return operationView(o);
}
