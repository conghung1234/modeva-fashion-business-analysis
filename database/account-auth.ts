import { createHmac, randomBytes } from "node:crypto";
import * as argon2 from "argon2";
import { configuredOrigin } from "../deploy/origin-config.mjs";
import { normalizeLoginEmail } from "../src/lib/auth-validation";
import { Long, type Db, type MongoClient, type ClientSession } from "mongodb";
import { AccountError, requireCondition, type ContactInput } from "./account-input";
import { type Actor, type User, record, fence, audit, defaultGrant, authorityAvailable } from "./account-policy";

export const sessionSeconds = 8 * 60 * 60;
export function authConfiguration(env: Record<string, string | undefined> = process.env) {
  const secret = env.SESSION_PASSWORD;
  requireCondition(secret && secret.length >= 32 && !secret.startsWith("REPLACE_"), 503, "UNAVAILABLE");
  let config: ReturnType<typeof configuredOrigin>;
  try { config = configuredOrigin(env, true); } catch { throw new AccountError(503, "UNAVAILABLE"); }
  return { secret, origin: config.origin, secure: !config.local, cookieName: config.local ? "modeva_session_dev" : "__Host-modeva_session" };
}
export function opaqueBucket(kind: string, value: string, secret: string) {
  return createHmac("sha256", secret).update(`${kind}\0${value}`).digest("hex");
}
export function contactRecord(contact: ContactInput, source = "SIM-P09-02:self-declared") {
  return { ...contact, evidenceRef: source, verificationState: "unverified" };
}
export async function resolveActor(db: Db, ref: string | undefined, session?: ClientSession): Promise<Actor> {
  requireCondition(ref && /^[a-f0-9]{64}$/.test(ref), 401, "UNAUTHENTICATED");
  const row = await db.collection("sessions").findOne({ lookupVerifier: ref, revokedAt: null, expiresAt: { $gt: new Date() } }, { session });
  requireCondition(row?.expiresAt instanceof Date, 401, "UNAUTHENTICATED");
  const user = await db.collection<User>("users").findOne({ _id: row.userId, state: "active", authVersion: row.authVersion }, { session });
  requireCondition(user, 401, "UNAUTHENTICATED");
  return { user, sessionId: row._id, expiresAt: row.expiresAt };
}
export function accountView(actor: Actor) {
  return { id: actor.user._id.toHexString(), displayLogin: actor.user.loginKey, state: actor.user.state, roles: actor.user.grants.filter(g => g.state === "active" && g.effectiveAt && g.effectiveAt <= new Date() && !g.revokedAt).map(g => g.role), authVersion: actor.user.authVersion.toString(), expiresAt: actor.expiresAt.toISOString() };
}
export async function throttle(client: MongoClient, db: Db, kind: "login" | "register", loginKey: string, network: string, secret: string) {
  const windowSeconds = kind === "login" ? 900 : 3600;
  const buckets = [{ key: opaqueBucket(`${kind}:ip`, network, secret), limit: kind === "login" ? 30 : 10 }, ...(kind === "login" ? [{ key: opaqueBucket("login:key", loginKey, secret), limit: 10 }] : [])];
  const allowed = await client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    const since = new Date(Date.now() - windowSeconds * 1000);
    for (const b of buckets) {
      const count = await db.collection("auditLogs").countDocuments({ subjectType: "auth_bucket", subjectKey: b.key, recordedAt: { $gte: since } }, { session: s });
      if (count >= b.limit) return false;
    }
    for (const b of buckets) await audit(db, `auth.${kind}.attempt`, "auth_bucket", b.key, null, s, null, "allowed");
    return true;
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
  if (!allowed) throw new AccountError(429, "RATE_LIMITED", undefined, windowSeconds);
}
export async function registerCustomer(client: MongoClient, db: Db, input: { loginEmail: string; password: string; displayName: string }) {
  input = { ...input, loginEmail: normalizeLoginEmail(input.loginEmail) };
  // Hash even duplicate registrations. Never persist the request or log credentials.
  const verifier = await argon2.hash(input.password);
  await client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    requireCondition(await authorityAvailable(db, s), 503, "UNAVAILABLE");
    if (await db.collection("users").findOne({ loginKey: input.loginEmail }, { session: s })) throw new AccountError(409, "EMAIL_ALREADY_REGISTERED", [{ field: "loginEmail", code: "DUPLICATE", message: "Email này đã được đăng ký. Vui lòng đăng nhập." }]);
    const user = { ...record("SIM-P09-02:customer"), loginKey: input.loginEmail, authHandle: verifier, state: "active", personKey: null, identityEvidenceRef: null, grants: [defaultGrant("Customer")], authVersion: Long.ONE };
    await db.collection("users").insertOne(user, { session: s });
    await db.collection("customers").insertOne({ ...record("SIM-P09-02:registration", user._id), userId: user._id, identityState: "unverified", contact: contactRecord({ name: input.displayName, phone: null, email: input.loginEmail }), addresses: [] }, { session: s });
    await audit(db, "auth.register", "user", user._id.toHexString(), user._id, s);
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
}
// A per-process library-generated dummy verifier evens out unknown-account password verification work.
let dummy: Promise<string> | undefined;
export async function startSession(client: MongoClient, db: Db, input: { loginEmail: string; password: string }) {
  input = { ...input, loginEmail: normalizeLoginEmail(input.loginEmail) };
  const user = await db.collection<User>("users").findOne({ loginKey: input.loginEmail });
  dummy ??= argon2.hash(randomBytes(32).toString("hex"));
  const valid = await argon2.verify(user?.authHandle ?? await dummy, input.password);
  requireCondition(valid && user?.authHandle && user.state === "active", 401, "UNAUTHENTICATED");
  const ref = randomBytes(32).toString("hex");
  return client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    const current = await db.collection<User>("users").findOne({ _id: user._id, authHandle: user.authHandle, authVersion: user.authVersion, state: "active" }, { session: s });
    requireCondition(current && await authorityAvailable(db, s), 401, "UNAUTHENTICATED");
    const row = { ...record("SIM-P09-02:login", user._id), userId: user._id, lookupVerifier: ref, authVersion: user.authVersion, expiresAt: new Date(Date.now() + sessionSeconds * 1000), revokedAt: null };
    await db.collection("sessions").insertOne(row, { session: s });
    await audit(db, "auth.login", "session", row._id.toHexString(), user._id, s);
    return { ref, actor: { user: current, sessionId: row._id, expiresAt: row.expiresAt } };
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
}
export async function endSession(client: MongoClient, db: Db, ref?: string) {
  if (!ref || !/^[a-f0-9]{64}$/.test(ref)) return;
  await client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    const row = await db.collection("sessions").findOneAndUpdate({ lookupVerifier: ref, revokedAt: null }, { $set: { revokedAt: new Date() }, $inc: { version: Long.ONE } }, { session: s });
    if (row) await audit(db, "auth.logout", "session", row._id.toHexString(), row.userId, s);
  }));
}
