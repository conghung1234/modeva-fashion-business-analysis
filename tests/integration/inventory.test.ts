import { randomBytes } from "node:crypto";
import { Long, ObjectId, type Db, type MongoClient, type Document } from "mongodb";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { seedDatabase } from "../../database/seeding";
import { bootstrapAccounts, demoIdentities } from "../../database/account-bootstrap";
import { startSession } from "../../database/account-auth";
import { record, type Actor } from "../../database/account-policy";
import { initializeZeroStock, writeStock, stockOperation } from "../../database/stock";
import { writeInventory, inventoryDocumentView } from "../../database/inventory";
const sku = "300000000000000000000001", other = "300000000000000000000002", unknown = "300000000000000000000003";
const tick = () => new Promise(resolve => setTimeout(resolve, 3));
describe("physical count, supported drift and independent adjustment decisions", () => {
  const name = `modeva_test_${randomBytes(8).toString("hex")}`, secret = randomBytes(48).toString("hex"); let client: MongoClient, db: Db, owned = false; let seq = 0;
  const actors = new Map<string, { ref: string; actor: Actor }>(); const a = (role = "warehouse") => actors.get(role)!;
  const intent = (action: string, target: string, input: unknown, expected: string | null = null, key = randomBytes(12).toString("hex")) => ({ action, target, input, expected, key, secret });
  const write = (action: string, target: string, input: unknown, version: string | null = null, role = "warehouse") => writeInventory(client, db, a(role).ref, intent(action, target, input, version));
  const b = (id = sku) => db.collection("inventory").findOne({ skuId: new ObjectId(id) }).then(v => v!);
  async function doc(id: string) { return (await db.collection("stockDocuments").findOne({ _id: new ObjectId(id) }))!; }
  async function create(ids = [sku]) { const r = await write("inventory_count.create", "new", { reference: `SIM-COUNT-${++seq}`, skuIds: ids, reason: "Mô phỏng" }); return (r.view as { id: string }).id; }
  async function observe(id: string, delta = -1, role = "warehouse") {
    const d = await doc(id); await tick(); const countAt = new Date().toISOString();
    await write("inventory_count.record", id, { countAt, lines: d.lines.map((l: Document) => ({ lineId: l.lineId, countedQty: l.qAtCount + delta, comparisonVersion: l.comparisonVersion.toString() })), reason: "Kiểm đếm Q gồm R, không H — mô phỏng" }, d.version.toString(), role);
  }
  async function submit(id: string) { const d = await doc(id); return write("inventory_count.submit", id, { reason: "Chốt nguồn kiểm kê" }, d.version.toString()); }
  async function request(id: string, role = "warehouse") {
    const count = await doc(id); const lines = await Promise.all(count.lines.filter((l: Document) => l.deltaQ !== 0).map(async (l: Document) => ({ lineId: l.lineId, skuId: l.skuId.toHexString(), comparisonVersion: (await b(l.skuId.toHexString())).version.toString(), deltaQ: l.deltaQ })));
    const r = await write("inventory_adjustment.create", "new", { reference: `SIM-ADJ-${++seq}`, countDocumentId: id, lines, reason: "Đề nghị có căn cứ mô phỏng" }, null, role); return (r.view as { id: string }).id;
  }
  const approve = async (id: string, role = "manager") => write("inventory_adjustment.approve", id, { reason: "Đã kiểm nguồn, người độc lập duyệt" }, (await doc(id)).version.toString(), role);
  const apply = async (id: string, role = "warehouse") => write("inventory_adjustment.apply", id, { reason: "Áp đúng quyết định đã giao" }, (await doc(id)).version.toString(), role);
  async function receipt(id: string, qty: number) {
    const label = `SIM-RECEIVE-${++seq}`; const input = { reference: label, sourceReceiptKey: label, supplierEvidenceRef: label, lines: [{ lineId: "line0001", skuId: id, expectedQty: qty }], reason: "Nguồn mô phỏng" };
    const r = await writeStock(client, db, a().ref, intent("create", "new", input)); const rid = (r.view as { id: string }).id; await tick();
    await writeStock(client, db, a().ref, intent("count", rid, { physicalReceiptRef: label, occurredAt: new Date().toISOString(), lines: [{ lineId: "line0001", receivedQty: qty }], reason: label }, "1"));
    await writeStock(client, db, a().ref, intent("accept", rid, { lines: [{ lineId: "line0001", goodQty: qty, quarantineQty: 0, inspectionRef: label }], reason: label }, "2"));
  }
  // Explicit synthetic future-domain ledger fixture, always in the owned test DB.
  async function movement(id: string, dr = 0, at: Date | null = new Date(), dq = 0) {
    await tick(); const balance = await b(id); const opId = new ObjectId(); const source = (await db.collection("operations").findOne({ state: "succeeded" }))!;
    await db.collection("operations").insertOne({ ...source, _id: opId, intentKey: randomBytes(12).toString("hex"), sourceRef: "SIM-TEST:verified-ledger-source" });
    await db.collection("stockMovements").insertOne({ ...record("SIM-TEST:future-domain-movement"), occurredAt: at, skuId: new ObjectId(id), operationId: opId, effectKey: "simulated_bridge", kind: dr ? "reserve" : "receipt", deltaQ: dq, deltaR: dr, deltaH: 0, balanceVersionBefore: balance.version, balanceVersionAfter: balance.version.add(Long.ONE), reservationId: null, qBefore: balance.q, rBefore: balance.r, hBefore: balance.h, qAfter: balance.q + dq, rAfter: balance.r + dr, hAfter: balance.h, documentId: null, documentLineId: null, correctsId: null });
    await db.collection("inventory").updateOne({ _id: balance._id }, { $inc: { q: dq, r: dr, version: Long.ONE }, $set: { lastOperationId: opId } });
  }
  beforeAll(async () => {
    loadLocalEnvironment(); const env = assertLocalDemoSetup({ ...process.env, MONGODB_DB: name }); client = createDatabaseClient(env.uri); await client.connect(); db = client.db(name); expect(await db.listCollections().toArray()).toHaveLength(0); owned = true; await seedDatabase(client, db);
    const credentials = demoIdentities.map(d => ({ email: d.email, password: randomBytes(24).toString("base64url") })); await bootstrapAccounts(client, db, credentials);
    for (const c of credentials) actors.set(c.email.split("@")[0], await startSession(client, db, { loginEmail: c.email, password: c.password }));
    for (const id of [sku, other]) { await initializeZeroStock(client, db, id, "SIM-COUNT-OPENING"); await receipt(id, 10); }
  });
  afterAll(async () => { try { if (owned && db.databaseName === name && /^modeva_test_[a-f0-9]{16}$/.test(name)) await db.dropDatabase(); } finally { await client?.close(); } });
  it("denies non-inventory roles, keeps unknown opening unknown and captures book only on server", async () => {
    for (const role of ["admin", "sales", "customer"]) await expect(write("inventory_count.create", "new", { reference: `DENY-${role}`, skuIds: [sku], reason: "Test" }, null, role)).rejects.toMatchObject({ status: 403 });
    await expect(create([unknown])).rejects.toMatchObject({ status: 409 }); expect(await db.collection("inventory").findOne({ skuId: new ObjectId(unknown) })).toBeNull();
    const id = await create(); const d = await doc(id); expect(d.lines[0].qAtCount).toBe(10); expect(d.lines[0].countedQty).toBeNull(); expect((await inventoryDocumentView(d)).appliedOperationId).toBeNull();
    expect(await b()).toMatchObject({ q: 10, r: 0 });
  });
  it("rejects stale observation versions/future time and cannot reinterpret receipt as a count", async () => {
    const id = await create(); const d = await doc(id);
    await expect(write("inventory_count.record", id, { countAt: new Date().toISOString(), lines: [{ lineId: d.lines[0].lineId, countedQty: 9, comparisonVersion: "999" }], reason: "Test" }, "1")).rejects.toMatchObject({ status: 412 });
    const receiptDoc = await db.collection("stockDocuments").findOne({ kind: "receipt" });
    await expect(write("inventory_count.submit", receiptDoc!._id.toHexString(), { reason: "Wrong kind" }, "3")).rejects.toMatchObject({ status: 404 });
  });
  let driftCount: string, driftAdjustment: string;
  it("bridges Q10/count9 plus a sourced receipt2 into delta-1 at book12, never delta-3", async () => {
    driftCount = await create(); await observe(driftCount); await receipt(sku, 2); await submit(driftCount); driftAdjustment = await request(driftCount);
    expect((await doc(driftCount)).lines[0]).toMatchObject({ qAtCount: 10, countedQty: 9, deltaQ: -1 });
    expect((await doc(driftAdjustment)).lines[0]).toMatchObject({ qAtCount: 12, countedQty: 11, deltaQ: -1 }); expect((await b()).q).toBe(12);
  });
  it("enforces maker/checker identity, then only the assigned executor applies atomically and replays", async () => {
    await expect(approve(driftAdjustment, "warehouse")).rejects.toMatchObject({ status: 403 }); await expect(apply(driftAdjustment)).rejects.toMatchObject({ status: 403 });
    await approve(driftAdjustment); await expect(apply(driftAdjustment, "manager")).rejects.toMatchObject({ status: 403 });
    const d = await doc(driftAdjustment); const i = intent("inventory_adjustment.apply", driftAdjustment, { reason: "Áp có nguồn" }, d.version.toString());
    const r = await writeInventory(client, db, a().ref, i); expect((await writeInventory(client, db, a().ref, i)).replay).toBe(true); expect((await b()).q).toBe(11);
    const m = await db.collection("stockMovements").findOne({ operationId: new ObjectId(r.operation.id) }); expect(m).toMatchObject({ kind: "adjustment", qBefore: 12, qAfter: 11, deltaQ: -1, deltaR: 0, deltaH: 0 });
    expect(await db.collection("auditLogs").countDocuments({ operationId: m!.operationId })).toBe(1);
    await expect(request(driftCount)).rejects.toMatchObject({ status: 409 }); expect(await stockOperation(db, a().actor, r.operation.id)).toMatchObject({ resultType: "stockDocument" });
  });
  it("rejects an approver sharing the requester's person even through a second account", async () => {
    const id = await create(); await observe(id); await submit(id); const adj = await request(id); const manager = a("manager").actor.user; const before = manager.personKey;
    await db.collection("users").updateOne({ _id: manager._id }, { $set: { personKey: a().actor.user.personKey } }); await expect(approve(adj)).rejects.toMatchObject({ status: 403 }); await db.collection("users").updateOne({ _id: manager._id }, { $set: { personKey: before } });
  });
  it("also rejects the physical counter approving another person's proposal", async () => {
    const id = await create(); await observe(id, -1, "manager"); await submit(id); const adj = await request(id); await expect(approve(adj)).rejects.toMatchObject({ status: 403 });
  });
  it("requires reapproval after a known post-approval stock movement", async () => {
    const id = await create(); await observe(id); await submit(id); const adj = await request(id); await approve(adj); await receipt(sku, 1);
    await expect(apply(adj)).rejects.toMatchObject({ status: 412 }); const beforeApproval = (await doc(adj)).approval; await approve(adj); const audit = await db.collection("auditLogs").find({ action: "inventory_adjustment.approve", subjectKey: adj }).sort({ recordedAt: -1, _id: -1 }).limit(1).next(); expect(audit!.changes.find((c: Document) => c.fieldPath === "approval").beforeText).toBe(JSON.stringify(beforeApproval)); const before = (await b()).q; await apply(adj); expect((await b()).q).toBe(before - 1);
  });
  it("keeps discrepancies from breaking reserved commitments", async () => {
    const id = await create([other]); await observe(id, -10); await tick(); await movement(other, 2); await submit(id); const adj = await request(id);
    await expect(approve(adj)).rejects.toMatchObject({ status: 409 }); expect(await b(other)).toMatchObject({ q: 10, r: 2 });
  });
  it("blocks unknown event times and missing journal links instead of forcing stale observed totals", async () => {
    const id = await create([other]); await observe(id); await movement(other, 0, null); await expect(submit(id)).rejects.toMatchObject({ status: 409 }); expect((await doc(id)).state).toBe("received");
    const missing = await create([other]); await observe(missing); await db.collection("inventory").updateOne({ skuId: new ObjectId(other) }, { $inc: { version: Long.ONE } }); await expect(submit(missing)).rejects.toMatchObject({ status: 409 }); await expect(create([other])).rejects.toMatchObject({ status: 409 });
  });
  it("does not authorize replay when approver permission has since been revoked", async () => {
    const id = await create(); await observe(id); await submit(id); const adj = await request(id); await approve(adj); const d = await doc(adj); const i = intent("inventory_adjustment.apply", adj, { reason: "Apply" }, d.version.toString()); await writeInventory(client, db, a().ref, i);
    const user = await db.collection("users").findOne({ _id: a("manager").actor.user._id }); await db.collection("users").updateOne({ _id: user!._id }, { $set: { grants: [] } }); await expect(writeInventory(client, db, a().ref, i)).rejects.toMatchObject({ status: 403 }); await db.collection("users").updateOne({ _id: user!._id }, { $set: { grants: user!.grants } });
  });
  it("serializes competing apply keys to one journal effect", async () => {
    const id = await create(); await observe(id); await submit(id); const adj = await request(id); await approve(adj); const d = await doc(adj); const before = (await b()).q;
    const results = await Promise.allSettled([write("inventory_adjustment.apply", adj, { reason: "Race1" }, d.version.toString()), write("inventory_adjustment.apply", adj, { reason: "Race2" }, d.version.toString())]);
    expect(results.filter(r => r.status === "fulfilled")).toHaveLength(1); expect((await b()).q).toBe(before - 1); expect(await db.collection("stockMovements").countDocuments({ documentId: d._id, kind: "adjustment" })).toBe(1);
  });
  it("will not replay an old independent count across another adjustment/correction", async () => {
    const old = await create(); await observe(old); const fresh = await create(); await observe(fresh); await submit(fresh); const adj = await request(fresh); await approve(adj); await apply(adj); await expect(submit(old)).rejects.toMatchObject({ status: 409 });
  });
  it("does not create a zero-delta adjustment for an exact count", async () => {
    const id = await create(); await observe(id, 0); await submit(id); await expect(request(id)).rejects.toMatchObject({ status: 422 }); expect((await doc(id)).state).toBe("inspected");
  });
  it("rolls back a whole multi-SKU apply if the second decision line is inconsistent", async () => {
    await initializeZeroStock(client, db, unknown, "SIM-COUNT-THIRD-OPENING"); await receipt(unknown, 10);
    const id = await create([sku, unknown]); await observe(id); await submit(id); const adj = await request(id); await approve(adj); const d = await doc(adj); const before = (await b()).q;
    await db.collection("stockDocuments").updateOne({ _id: d._id }, { $set: { "lines.1.deltaQ": -2 } });
    const i = intent("inventory_adjustment.apply", adj, { reason: "Fault fixture: source mismatch on second line" }, d.version.toString());
    await expect(writeInventory(client, db, a().ref, i)).rejects.toMatchObject({ status: 409 });
    expect((await b()).q).toBe(before); expect(await db.collection("stockMovements").countDocuments({ documentId: d._id })).toBe(0); expect(await db.collection("operations").countDocuments({ intentKey: i.key })).toBe(0); expect((await doc(adj)).state).toBe("approved");
  });
  it("rejects late/backdated events against the physical count cut-off", async () => {
    const id = await create([unknown]); await observe(id); const d = await doc(id); await movement(unknown, 0, new Date(d.occurredAt.getTime() - 1)); await expect(submit(id)).rejects.toMatchObject({ status: 409 });
  });
  it("rejects person or evidence changes after approval without touching stock", async () => {
    const id = await create(); await observe(id); await submit(id); const adj = await request(id); await approve(adj); const before = (await b()).q; const manager = a("manager").actor.user;
    await db.collection("users").updateOne({ _id: manager._id }, { $set: { identityEvidenceRef: "SIM-CHANGED-PROOF" } }); await expect(apply(adj)).rejects.toMatchObject({ status: 403 }); expect((await b()).q).toBe(before); await db.collection("users").updateOne({ _id: manager._id }, { $set: { identityEvidenceRef: manager.identityEvidenceRef } });
  });

});
