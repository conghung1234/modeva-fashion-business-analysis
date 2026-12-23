import { randomBytes } from "node:crypto";
import { Long, ObjectId, type Db, type MongoClient } from "mongodb";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { createDatabaseClient } from "../../database/client";
import { migrateDatabase } from "../../database/migrations";
import { bootstrapAccounts, demoIdentities } from "../../database/account-bootstrap";
import { startSession, endSession, resolveActor, registerCustomer, throttle } from "../../database/account-auth";
import { defaultGrant, permits, record, type Actor } from "../../database/account-policy";
import { ownProfile, profileView, updateOwn, changeStaff, changeCustomer, assignedCustomer, listCustomers, listStaff, readOperation } from "../../database/account-service";
import { pruneAuthAudit } from "../../database/auth-maintenance";
import { accountActivity } from "../../database/account-activity";

describe("MongoDB account lifecycle and authorization", () => {
  const name = `modeva_test_${randomBytes(8).toString("hex")}`; const secret = randomBytes(48).toString("hex");
  const credentials = demoIdentities.map(d => ({ email: d.email, password: randomBytes(24).toString("base64url") }));
  let db: Db; let client: MongoClient; let owned = false;
  const actors = new Map<string, { ref: string; actor: Actor }>();
  beforeAll(async () => {
    loadLocalEnvironment(); const env = assertLocalDemoSetup({ ...process.env, MONGODB_DB: name });
    client = createDatabaseClient(env.uri); await client.connect(); db = client.db(name);
    expect(await db.listCollections().toArray()).toHaveLength(0); owned = true;
    await migrateDatabase(client, db); await bootstrapAccounts(client, db, credentials);
    for (const c of credentials) actors.set(c.email.split("@")[0], await startSession(client, db, { loginEmail: c.email, password: c.password }));
  });
  afterAll(async () => { try { if (owned && db.databaseName === name && /^modeva_test_[a-f0-9]{16}$/.test(name)) await db.dropDatabase(); } finally { await client?.close(); } });
  const actor = (role: string) => actors.get(role)!;
  const intent = (action: string, target: string, input: unknown, expected: string | null, kind: "profile" | "grant" = "profile", key = randomBytes(12).toString("hex")) => ({ action, target, input, expected, kind, key, secret });
  it("bootstraps five accounts, never a Guest account, and repeats without resetting edits", async () => {
    expect(await db.collection("users").countDocuments()).toBe(5);
    expect(await bootstrapAccounts(client, db, credentials)).toMatchObject({ inserted: 0, guestAccount: false });
    expect(await db.collection("sessions").countDocuments()).toBe(5);
  });
  it("registers only one normalized Customer and rejects concurrent duplicates without changing credentials", async () => {
    const input = { loginEmail: "new@modeva.test", displayName: "Tên mô phỏng", password: randomBytes(24).toString("base64url") };
    const results = await Promise.allSettled([registerCustomer(client, db, input), registerCustomer(client, db, { ...input, loginEmail: "  NEW@MODEVA.TEST  " })]);
    expect(results.filter(result => result.status === "fulfilled")).toHaveLength(1);
    expect(results.find(result => result.status === "rejected")).toMatchObject({ reason: { status: 409, code: "EMAIL_ALREADY_REGISTERED", fields: [{ field: "loginEmail", code: "DUPLICATE" }] } });
    expect(await db.collection("users").countDocuments({ loginKey: input.loginEmail })).toBe(1);
    const login = await startSession(client, db, input); const profile = await ownProfile(db, login.actor);
    expect(profile.identityState).toBe("unverified"); expect(profile.userId.equals(login.actor.user._id)).toBe(true);
    expect(login.actor.user.grants.map(g => g.role)).toEqual(["Customer"]);
  });
  it("shows only aggregate registration and login counts to a currently authorized administrator", async () => {
    const data = await accountActivity(db, actor("admin").ref);
    expect(data).toMatchObject({ accounts: 2, newAccounts: 2, successfulLogins: 6, signedInAccounts: 6 });
    const c = credentials.find(c => c.email === "admin@modeva.test")!;
    const second = await startSession(client, db, { loginEmail: c.email, password: c.password });
    expect(await accountActivity(db, second.ref)).toMatchObject({ successfulLogins: 7, signedInAccounts: 6 });
    await endSession(client, db, second.ref);
    await expect(accountActivity(db, second.ref)).rejects.toMatchObject({ status: 401 });
    for (const role of ["customer", "sales", "warehouse", "manager"]) await expect(accountActivity(db, actor(role).ref)).rejects.toMatchObject({ status: 403 });
    await expect(accountActivity(db, undefined)).rejects.toMatchObject({ status: 401 });
    expect(Object.keys(data).sort()).toEqual(["accounts", "asOf", "newAccounts", "signedInAccounts", "since", "successfulLogins"]);
    const admin = actor("admin").actor.user;
    await db.collection("users").updateOne({ _id: admin._id }, { $set: { state: "locked" } });
    await expect(accountActivity(db, actor("admin").ref)).rejects.toMatchObject({ status: 401 });
    await db.collection("users").updateOne({ _id: admin._id }, { $set: { state: "active" } });
  });
  it("rejects unknown and locked accounts generically", async () => {
    await expect(startSession(client, db, { loginEmail: "unknown@modeva.test", password: randomBytes(24).toString("hex") })).rejects.toMatchObject({ status: 401, code: "UNAUTHENTICATED" });
    const u = actor("warehouse").actor.user;
    await db.collection("users").updateOne({ _id: u._id }, { $set: { state: "locked" } });
    await expect(startSession(client, db, { loginEmail: u.loginKey, password: credentials.find(c => c.email === u.loginKey)!.password })).rejects.toMatchObject({ status: 401 });
    await db.collection("users").updateOne({ _id: u._id }, { $set: { state: "active" } });
  });
  it("keeps Admin technical, and denies staff/Customer cross-role access", async () => {
    expect(await permits(db, actor("admin").actor.user, "profile.read_scope", "assigned")).toBe(false);
    await expect(ownProfile(db, actor("admin").actor)).rejects.toMatchObject({ status: 403 });
    for (const role of ["customer", "sales", "warehouse", "manager"]) await expect(listStaff(db, actor(role).actor, 20)).rejects.toMatchObject({ status: 403 });
    expect((await listStaff(db, actor("admin").actor, 20))).toHaveLength(4);
  });
  it("updates own contact atomically; replays old result, rejects changed input/stale version", async () => {
    const a = actor("customer"); const c = await ownProfile(db, a.actor);
    const input = { contact: { name: "Minh Anh mô phỏng đã sửa", phone: null, email: "contact@modeva.test" } };
    const request = intent("own_profile_update", a.actor.user._id.toHexString(), input, c.version.toString());
    const first = await updateOwn(client, db, a.ref, request, input);
    expect(first.view).toMatchObject({ version: "2", contact: { email: "contact@modeva.test", verificationState: "unverified" } });
    expect((await updateOwn(client, db, a.ref, request, input)).replay).toBe(true);
    await expect(updateOwn(client, db, a.ref, { ...request, input: { changed: true } }, input)).rejects.toMatchObject({ status: 409 });
    await expect(updateOwn(client, db, a.ref, { ...request, key: randomBytes(12).toString("hex") }, input)).rejects.toMatchObject({ status: 412 });
    expect((await db.collection("users").findOne({ _id: a.actor.user._id }))?.loginKey).toBe("customer@modeva.test");
    expect((await db.collection("operations").countDocuments({ intentKey: request.key }))).toBe(1);
    expect(await readOperation(db, a.actor, first.operation.id)).toMatchObject({ kind: "profile", state: "succeeded" });
    await expect(readOperation(db, actor("admin").actor, first.operation.id)).rejects.toMatchObject({ status: 404 });
  });
  it("saves addresses without modifying order snapshots or linking identities", async () => {
    const a = actor("customer"); const c = await ownProfile(db, a.actor);
    const input = { addresses: [{ addressKey: "home", recipient: { name: "Minh Anh (mô phỏng)", phone: null, email: null }, addressText: "Địa chỉ mô phỏng tại TP.HCM", isDefault: true }] };
    const result = await updateOwn(client, db, a.ref, intent("own_addresses_update", a.actor.user._id.toHexString(), input, c.version.toString()), input);
    expect(result.view).toMatchObject({ version: "3", addresses: input.addresses }); expect(await db.collection("orders").countDocuments()).toBe(0);
  });
  it("limits customer contact to currently assigned work; reassignment removes access", async () => {
    const a = actor("sales"); const c = await ownProfile(db, actor("customer").actor);
    expect(await listCustomers(db, a.actor, 20)).toHaveLength(0);
    await expect(assignedCustomer(db, a.actor, c._id.toHexString())).rejects.toMatchObject({ status: 404 });
    const request = { ...record("SIM-P09-02:test-assignment"), channel: "social_manual", customerId: c._id, contact: null, lines: [], outcome: "pending", outcomeReason: "Mô phỏng", orderId: null, assignedTo: a.actor.user._id };
    await db.collection("purchaseRequests").insertOne(request);
    expect((await listCustomers(db, a.actor, 20))).toHaveLength(1);
    expect(profileView(await assignedCustomer(db, a.actor, c._id.toHexString())).contact.name).toContain("Minh Anh");
    await db.collection("purchaseRequests").updateOne({ _id: request._id }, { $set: { assignedTo: actor("manager").actor.user._id } });
    await expect(assignedCustomer(db, a.actor, c._id.toHexString())).rejects.toMatchObject({ status: 404 });
  });
  it("creates an unverified customer only from the actor's assigned pending request", async () => {
    const a = actor("sales");
    const request = { ...record("SIM-P09-02:test-assignment"), channel: "social_manual", customerId: null, contact: null, lines: [], outcome: "pending", outcomeReason: "Mô phỏng", orderId: null, assignedTo: a.actor.user._id };
    await db.collection("purchaseRequests").insertOne(request);
    const input = { requestId: request._id.toHexString(), contact: { name: "Khách liên hệ mô phỏng", phone: null, email: null }, reason: "Tạo theo yêu cầu mô phỏng được giao" };
    const result = await changeCustomer(client, db, a.ref, intent("customer.create", a.actor.user._id.toHexString(), input, null), input);
    const c = await assignedCustomer(db, a.actor, result.operation.resultId!);
    expect(c.identityState).toBe("unverified"); expect(c.userId).toBeNull();
    const patch = { contact: { ...input.contact, name: "Khách mô phỏng cập nhật" }, reason: "Khách tự khai lại" };
    expect((await changeCustomer(client, db, a.ref, intent("customer.update", c._id.toHexString(), patch, "1"), patch)).view).toMatchObject({ version: "2" });
  });
  it("creates staff locked with no credential/grant; refuses activation without bootstrap", async () => {
    const a = actor("admin"); const input = { loginKey: "pending@modeva.test", reason: "Nhân viên mô phỏng chờ định danh" };
    const op = await changeStaff(client, db, a.ref, intent("staff.create", a.actor.user._id.toHexString(), input, null, "grant"), input);
    const u = await db.collection("users").findOne({ _id: new ObjectId(op.operation.resultId!) });
    expect(u).toMatchObject({ state: "locked", authHandle: null, personKey: null, grants: [] });
    const patch = { state: "active", reason: "Chưa có bootstrap" };
    await expect(changeStaff(client, db, a.ref, intent("staff.state", u!._id.toHexString(), patch, "1", "grant"), patch)).rejects.toMatchObject({ status: 422 });
  });
  it("denies self/same-person permission changes, forbidden grants and empty scope", async () => {
    const a = actor("admin"); const patch = { state: "locked", reason: "Mô phỏng" };
    await expect(changeStaff(client, db, a.ref, intent("staff.state", a.actor.user._id.toHexString(), patch, "1", "grant"), patch)).rejects.toMatchObject({ status: 403 });
    const target = actor("warehouse").actor.user;
    const input = { grants: [{ ...defaultGrant("Warehouse Staff"), capabilityCodes: ["staff.manage_identity"] }], reason: "Không được cấp" };
    await expect(changeStaff(client, db, a.ref, intent("staff.grants", target._id.toHexString(), input, "1", "grant"), input)).rejects.toMatchObject({ status: 403 });
    await db.collection("users").updateOne({ _id: target._id }, { $set: { personKey: a.actor.user.personKey } });
    await expect(changeStaff(client, db, a.ref, intent("staff.state", target._id.toHexString(), patch, "1", "grant"), patch)).rejects.toMatchObject({ status: 403 });
    await db.collection("users").updateOne({ _id: target._id }, { $set: { personKey: target.personKey } });
  });
  it("locks staff and immediately invalidates their prior session and any replay", async () => {
    const a = actor("admin"); const target = actor("warehouse"); const input = { state: "locked", reason: "Khóa mô phỏng" };
    const request = intent("staff.state", target.actor.user._id.toHexString(), input, "1", "grant");
    await changeStaff(client, db, a.ref, request, input); expect((await changeStaff(client, db, a.ref, request, input)).replay).toBe(true);
    await expect(resolveActor(db, target.ref)).rejects.toMatchObject({ status: 401 });
  });
  it("replaces grants, records before/after and invalidates sessions using authVersion", async () => {
    const a = actor("admin"); const target = actor("sales"); const { effectiveAt: _effective, revokedAt: _revoked, ...grant } = defaultGrant("Sales Staff");
    void _effective; void _revoked;
    const input = { grants: [{ ...grant, capabilityCodes: ["account.inspect_scope"] }], reason: "Thu hẹp phạm vi mô phỏng" };
    await changeStaff(client, db, a.ref, intent("staff.grants", target.actor.user._id.toHexString(), input, "1", "grant"), input);
    await expect(resolveActor(db, target.ref)).rejects.toMatchObject({ status: 401 });
    const audit = await db.collection("auditLogs").findOne({ action: "staff.grants" });
    expect(audit?.reason).toBe(input.reason); expect(audit?.changes[0].fieldPath).toBe("grants");
  });
  it("revokes logout server-side; a captured old cookie ref cannot authenticate", async () => {
    const a = actor("manager"); await endSession(client, db, a.ref); await endSession(client, db, a.ref);
    await expect(resolveActor(db, a.ref)).rejects.toMatchObject({ status: 401 }); await endSession(client, db);
  });
  it("rejects expired sessions and changed authorization versions", async () => {
    const row = { ...record("SIM-P09-02:test-expiry"), userId: actor("customer").actor.user._id, lookupVerifier: randomBytes(32).toString("hex"), authVersion: Long.ONE, expiresAt: new Date(Date.now() - 1000), revokedAt: null };
    await db.collection("sessions").insertOne(row); await expect(resolveActor(db, row.lookupVerifier)).rejects.toMatchObject({ status: 401 });
    await db.collection("users").updateOne({ _id: actor("customer").actor.user._id }, { $inc: { authVersion: Long.ONE } });
    await expect(resolveActor(db, actor("customer").ref)).rejects.toMatchObject({ status: 401 });
  });
  it("serializes concurrent durable throttle attempts and logs no raw identity/network", async () => {
    const results = await Promise.allSettled(Array.from({ length: 12 }, () => throttle(client, db, "login", "private@example.test", "192.0.2.10", secret)));
    expect(results.filter(r => r.status === "fulfilled")).toHaveLength(10);
    const failed = results.filter(r => r.status === "rejected"); expect(failed).toHaveLength(2);
    const logs = await db.collection("auditLogs").find({ subjectType: "auth_bucket" }).toArray();
    expect(logs).toHaveLength(20); expect(JSON.stringify(logs)).not.toMatch(/private@example|192\.0\.2\.10/);
    const snapshots = await db.collection("operations").find().toArray();
    for (const c of credentials) expect(JSON.stringify(snapshots)).not.toContain(c.password);
  });
  it("prunes only old auth audit, preserving recent auth and business history", async () => {
    const old = new Date(Date.now() - 8 * 86400000);
    const base = { ...record("SIM-P09-02:audit"), operationId: null, action: "auth.login", subjectType: "session", subjectKey: "simulated", result: "applied", reason: "SIM", changes: [], correlationRef: "SIM-retention" };
    await db.collection("auditLogs").insertMany([{ ...base, recordedAt: old }, { ...base, _id: new ObjectId(), recordedAt: old, action: "staff.grants" }]);
    expect((await pruneAuthAudit(db)).deleted).toBe(1);
    expect(await db.collection("auditLogs").countDocuments({ action: "staff.grants", recordedAt: old })).toBe(1);
    expect(await db.collection("auditLogs").countDocuments({ action: "auth.login", recordedAt: { $gte: old } })).toBeGreaterThan(0);
  });
});
