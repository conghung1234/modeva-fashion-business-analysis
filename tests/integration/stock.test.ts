import { randomBytes } from "node:crypto";
import { Long, ObjectId, type Db, type MongoClient } from "mongodb";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { seedDatabase } from "../../database/seeding";
import { bootstrapAccounts, demoIdentities } from "../../database/account-bootstrap";
import { startSession } from "../../database/account-auth";
import { type Actor, record } from "../../database/account-policy";
import { writeStock, initializeZeroStock, stockView, stockList, documentFor, documentView, stockOperation, incomingFromSources } from "../../database/stock";
import { availability } from "../../database/catalogue";
const sku = "300000000000000000000001"; const second = "300000000000000000000002";
describe("stock receipts, source ledger and isolation on MongoDB", () => {
  const name = `modeva_test_${randomBytes(8).toString("hex")}`; const secret = randomBytes(48).toString("hex"); let db: Db; let client: MongoClient; let owned = false;
  const actors = new Map<string, { ref: string; actor: Actor }>(); const a = (role = "warehouse") => actors.get(role)!;
  const intent = (action: string, target: string, input: unknown, expected: string | null = null, key = randomBytes(12).toString("hex")) => ({ action, target, input, expected, key, secret });
  const write = (action: string, target: string, input: unknown, version: string | null = null, role = "warehouse") => writeStock(client, db, a(role).ref, intent(action, target, input, version));
  const createInput = (ref: string, source: string, expectedQty: number | null = 10, skuId = sku) => ({ reference: ref, supplierEvidenceRef: source, sourceReceiptKey: `${ref}:delivery`, lines: [{ lineId: "line0001", skuId, expectedQty }], reason: "Mô phỏng" });
  const countInput = (ref: string, receivedQty: number) => ({ physicalReceiptRef: ref, occurredAt: null, lines: [{ lineId: "line0001", receivedQty }], reason: "Đếm mô phỏng" });
  const acceptInput = (goodQty: number, quarantineQty: number) => ({ lines: [{ lineId: "line0001", goodQty, quarantineQty, inspectionRef: "SIM-INSPECTION" }], reason: "Kiểm mô phỏng" });
  async function create(ref: string, source: string, expected: number | null = 10, id = sku) { const r = await write("create", "new", createInput(ref, source, expected, id)); return (r.view as { id: string }).id; }
  beforeAll(async () => {
    loadLocalEnvironment(); const env = assertLocalDemoSetup({ ...process.env, MONGODB_DB: name }); client = createDatabaseClient(env.uri); await client.connect(); db = client.db(name); expect(await db.listCollections().toArray()).toHaveLength(0); owned = true; await seedDatabase(client, db);
    const credentials = demoIdentities.map(d => ({ email: d.email, password: randomBytes(24).toString("base64url") })); await bootstrapAccounts(client, db, credentials);
    for (const c of credentials) actors.set(c.email.split("@")[0], await startSession(client, db, { loginEmail: c.email, password: c.password }));
  });
  afterAll(async () => { try { if (owned && db.databaseName === name && /^modeva_test_[a-f0-9]{16}$/.test(name)) await db.dropDatabase(); } finally { await client?.close(); } });
  it("keeps missing balances unknown and denies business access to technical Admin and Customer", async () => {
    expect(await stockView(db, a().actor, sku)).toMatchObject({ q: null, r: null, a: null, h: null, incoming: null, coverage: "unknown" });
    for (const role of ["admin", "customer"]) { await expect(stockList(db, a(role).actor, 20)).rejects.toMatchObject({ status: 403 }); await expect(write("create", "new", createInput(`DENY-${role}`, "SIM-DENY"), null, role)).rejects.toMatchObject({ status: 403 }); }
    expect(await db.collection("inventory").countDocuments()).toBe(0);
  });
  it("opens zero only on explicit evidence, repeats without resetting and rejects changed source", async () => {
    expect(await initializeZeroStock(client, db, sku, "SIM-OPENING-TEST")).toMatchObject({ inserted: true });
    expect(await initializeZeroStock(client, db, sku, "SIM-OPENING-TEST")).toMatchObject({ inserted: false });
    await expect(initializeZeroStock(client, db, sku, "SIM-OTHER-OPENING")).rejects.toMatchObject({ status: 409 });
    expect(await availability(db, new ObjectId(sku))).toBe("out_of_stock");
  });
  let receipt: string;
  it("creates an idempotent draft with source I10, leaving Q/R/H untouched", async () => {
    const i = intent("create", "new", createInput("SIM-R1", "SIM-SOURCE-10")); const [x, y] = await Promise.all([writeStock(client, db, a().ref, i), writeStock(client, db, a().ref, i)]);
    expect(x.view).toMatchObject({ appliedOperationId: null, physicalReceiptRef: null }); receipt = (x.view as { id: string }).id; expect((y.view as { id: string }).id).toBe(receipt);
    expect(await stockView(db, a().actor, sku)).toMatchObject({ q: 0, r: 0, h: 0, incoming: 10 });
    expect(await db.collection("stockMovements").countDocuments({ effectKey: "receive" })).toBe(0);
    await expect(writeStock(client, db, a().ref, { ...i, input: { ...createInput("SIM-R1", "SIM-SOURCE-10"), reason: "Khác" } })).rejects.toMatchObject({ status: 409 });
  });
  it("records physical count separately, rejects future/duplicate source and stale document versions", async () => {
    await expect(write("count", receipt, countInput("SIM-PHYSICAL-1", 9), "99")).rejects.toMatchObject({ status: 412 });
    await write("count", receipt, countInput("SIM-PHYSICAL-1", 9), "1"); expect(await stockView(db, a().actor, sku)).toMatchObject({ q: 0, h: 0, incoming: 10 });
    const other = await create("SIM-DUP-PHYSICAL", "SIM-SOURCE-10"); await expect(write("count", other, countInput("SIM-PHYSICAL-1", 9), "1")).rejects.toMatchObject({ status: 409 });
    await expect(write("accept", receipt, acceptInput(8, 2), "2")).rejects.toMatchObject({ status: 422 });
  });
  it("applies 9 received as Q8/H1/I1 once, with journal/operation/audit in the same transaction", async () => {
    const i = intent("accept", receipt, acceptInput(8, 1), "2"); const first = await writeStock(client, db, a().ref, i); expect((await writeStock(client, db, a().ref, i)).replay).toBe(true);
    expect(await stockView(db, a().actor, sku)).toMatchObject({ q: 8, r: 0, a: 8, h: 1, incoming: 1 });
    const m = await db.collection("stockMovements").findOne({ documentId: new ObjectId(receipt), effectKey: "receive" }); expect(m).toMatchObject({ qBefore: 0, qAfter: 8, deltaQ: 8, hAfter: 1 }); expect(m!.operationId.toHexString()).toBe(first.operation.id);
    expect(await db.collection("auditLogs").countDocuments({ operationId: m!.operationId })).toBe(1); expect(await availability(db, new ObjectId(sku))).toBe("in_stock");
    await expect(write("accept", receipt, acceptInput(8, 1), "3")).rejects.toMatchObject({ status: 409 });
  });
  it("qualifies held goods only from this receipt; preserves original lines and never receives twice", async () => {
    const input = { lines: [{ lineId: "line0001", qualifiedQty: 1, inspectionRef: "SIM-INSPECT-HELD" }], reason: "Kiểm lại đạt" };
    const i = intent("qualify", receipt, input, "3"); await writeStock(client, db, a().ref, i); await writeStock(client, db, a().ref, i);
    expect(await stockView(db, a().actor, sku)).toMatchObject({ q: 9, h: 0, incoming: 1 });
    expect((await documentView(db, await documentFor(db, a().actor, receipt))).lines[0]).toMatchObject({ goodQty: 9, quarantineQty: 0 });
    expect((await db.collection("stockDocuments").findOne({ _id: new ObjectId(receipt) }))!.lines[0]).toMatchObject({ goodQty: 8, quarantineQty: 1 });
    await expect(write("qualify", receipt, input, "4")).rejects.toMatchObject({ status: 409 });
  });
  it("treats a later delivery as a new source event while enforcing cumulative expected quantity", async () => {
    const id = await create("SIM-R2", "SIM-SOURCE-10"); await write("count", id, countInput("SIM-PHYSICAL-2", 1), "1"); await write("accept", id, acceptInput(1, 0), "2", "manager");
    expect(await stockView(db, a().actor, sku)).toMatchObject({ q: 10, h: 0, incoming: 0 });
    const over = await create("SIM-OVER", "SIM-SOURCE-10"); await write("count", over, countInput("SIM-PHYSICAL-OVER", 1), "1"); const r = await write("accept", over, acceptInput(1, 0), "2", "manager");
    expect(r.operation.state).toBe("needs_review"); expect((await documentFor(db, a().actor, over)).state).toBe("pending_review"); expect((await stockView(db, a().actor, sku))).toMatchObject({ q: 10 });
  });
  it("holds unknown expected or opening evidence without inventing stock", async () => {
    const id = await create("SIM-UNKNOWN", "SIM-UNKNOWN-SOURCE", null, "300000000000000000000003"); await write("count", id, countInput("SIM-UNKNOWN-PHYSICAL", 2), "1"); const r = await write("accept", id, acceptInput(2, 0), "2");
    expect(r.operation.state).toBe("needs_review"); expect(await db.collection("inventory").findOne({ skuId: new ObjectId(second) })).toBeNull();
    expect(await incomingFromSources(db, new ObjectId("300000000000000000000003"))).toBeNull();
    await expect(initializeZeroStock(client, db, "300000000000000000000003", "SIM-OPEN-AFTER-PHYSICAL")).rejects.toMatchObject({ status: 409 });
  });
  it("rolls back the entire batch if a later line exceeds capacity, including registry and first line", async () => {
    await initializeZeroStock(client, db, second, "SIM-OPENING-SECOND");
    await db.collection("inventory").updateOne({ skuId: new ObjectId(second) }, { $set: { q: 1000000 } });
    const input = createInput("SIM-ROLLBACK", "SIM-ROLLBACK-SOURCE", 1); input.lines.push({ lineId: "line0002", skuId: second, expectedQty: 1 });
    const r = await write("create", "new", input); const id = (r.view as { id: string }).id;
    await write("count", id, { ...countInput("SIM-ROLLBACK-PHYSICAL", 1), lines: [{ lineId: "line0001", receivedQty: 1 }, { lineId: "line0002", receivedQty: 1 }] }, "1");
    const i = intent("accept", id, { ...acceptInput(1, 0), lines: [{ ...acceptInput(1, 0).lines[0] }, { ...acceptInput(1, 0).lines[0], lineId: "line0002" }] }, "2");
    await expect(writeStock(client, db, a().ref, i)).rejects.toMatchObject({ status: 409 });
    expect((await stockView(db, a().actor, sku))).toMatchObject({ q: 10 }); expect(await db.collection("stockMovements").countDocuments({ documentId: new ObjectId(id) })).toBe(0); expect(await db.collection("operations").countDocuments({ intentKey: i.key })).toBe(0);
    expect((await documentFor(db, a().actor, id)).state).toBe("received");
  });
  it("checks grants before replay and limits operation lookup to actor/action", async () => {
    const i = intent("create", "new", createInput("SIM-REVOKE", "SIM-REVOKE-SOURCE")); const r = await writeStock(client, db, a().ref, i);
    expect(await stockOperation(db, a().actor, r.operation.id)).toMatchObject({ kind: "stock_document" }); await expect(stockOperation(db, a("manager").actor, r.operation.id)).rejects.toMatchObject({ status: 404 });
    const user = await db.collection("users").findOne({ _id: a().actor.user._id }); await db.collection("users").updateOne({ _id: user!._id }, { $set: { grants: [] } }); await expect(writeStock(client, db, a().ref, i)).rejects.toMatchObject({ status: 403 }); await db.collection("users").updateOne({ _id: user!._id }, { $set: { grants: user!.grants } });
  });
  it("Sales sees assigned availability only, and reassignment immediately removes it", async () => {
    expect((await stockList(db, a("sales").actor, 20)).items).toHaveLength(0);
    const request = { ...record("SIM-TEST:assigned-stock"), channel: "social_manual", customerId: null, contact: null, lines: [{ lineId: "line0001", skuId: new ObjectId(sku), qty: 1 }], outcome: "pending", outcomeReason: "Mô phỏng", orderId: null, assignedTo: a("sales").actor.user._id };
    await db.collection("purchaseRequests").insertOne(request); const view = await stockView(db, a("sales").actor, sku); expect(view).toMatchObject({ view: "assigned_availability", availability: "in_stock" }); expect(JSON.stringify(view)).not.toMatch(/q":|r":|h":|sourceRef|supplier/);
    await db.collection("purchaseRequests").updateOne({ _id: request._id }, { $set: { assignedTo: a("manager").actor.user._id } }); await expect(stockView(db, a("sales").actor, sku)).rejects.toMatchObject({ status: 404 });
  });
  it("refuses an opening reset on a SKU with previous journal/commitments", async () => {
    const other = new ObjectId("300000000000000000000003"); await db.collection("stockMovements").insertOne({ ...(await db.collection("stockMovements").findOne({ effectKey: "opening_zero" }))!, _id: new ObjectId(), skuId: other, operationId: new ObjectId(), balanceVersionBefore: Long.ZERO });
    await expect(initializeZeroStock(client, db, other.toHexString(), "SIM-INVALID-RESET")).rejects.toMatchObject({ status: 409 });
    expect(await initializeZeroStock(client, db, sku, "SIM-OPENING-TEST")).toMatchObject({ inserted: false }); expect((await stockView(db, a().actor, sku))).toMatchObject({ q: 10 });
  });
  it("serializes two distinct deliveries competing for the last expected source quantity", async () => {
    const one = await create("SIM-RACE-ONE", "SIM-RACE-SOURCE", 1); const two = await create("SIM-RACE-TWO", "SIM-RACE-SOURCE", 1);
    await write("count", one, countInput("SIM-RACE-PHYSICAL-ONE", 1), "1"); await write("count", two, countInput("SIM-RACE-PHYSICAL-TWO", 1), "1");
    const results = await Promise.all([write("accept", one, acceptInput(1, 0), "2"), write("accept", two, acceptInput(1, 0), "2", "manager")]);
    expect(results.map(r => r.operation.state).sort()).toEqual(["needs_review", "succeeded"]);
    expect(await db.collection("stockMovements").countDocuments({ documentId: { $in: [new ObjectId(one), new ObjectId(two)] }, effectKey: "receive" })).toBe(1);
  });

});
