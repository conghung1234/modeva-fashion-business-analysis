import { randomBytes } from "node:crypto";
import { Int32, Long, ObjectId, type Db, type MongoClient } from "mongodb";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { createDatabaseClient } from "../../database/client";
import { assertLocalDemoSetup, loadLocalEnvironment } from "../../database/environment";
import { commonDocument } from "../../database/common";
import { seedFixtures } from "../../database/fixtures";
import { migrateDatabase } from "../../database/migrations";
import { seedDatabase } from "../../database/seeding";
import { verifyFoundation } from "../../database/verification";

describe("real MongoDB replica-set foundation", () => {
  let client: MongoClient; let db: Db;
  const name = `modeva_test_${randomBytes(8).toString("hex")}`;
  beforeAll(async () => {
    loadLocalEnvironment();
    const environment = assertLocalDemoSetup({ ...process.env, MONGODB_DB: name });
    client = createDatabaseClient(environment.uri); await client.connect(); db = client.db(name);
    expect(await db.listCollections().toArray()).toHaveLength(0);
  });
  afterAll(async () => {
    try { if (db && db.databaseName === name && /^modeva_test_[a-f0-9]{16}$/.test(name)) await db.dropDatabase(); }
    finally { await client?.close(); }
  });
  it("creates24 collections, validators and indexes; rerun preserves schema", async () => {
    expect(await migrateDatabase(client, db)).toMatchObject({ action: "applied", collections: 24 });
    expect(await db.listCollections().toArray()).toHaveLength(24);
    expect(await migrateDatabase(client, db)).toMatchObject({ action: "already-applied" });
  });
  it("persists minimal seed atomically and repeats without duplication", async () => {
    expect((await seedDatabase(client, db)).inserted).toBe(10);
    expect((await seedDatabase(client, db)).inserted).toBe(0);
    expect(await verifyFoundation(client, db)).toMatchObject({ counts: { categories: 2, products: 2, skus: 6 } });
  });
  it("enforces unique SKU codes on the server", async () => {
    const sku = seedFixtures().find((group) => group.collection === "skus")!.documents[0];
    await expect(db.collection("skus").insertOne({ ...sku, _id: new ObjectId() })).rejects.toMatchObject({ code: 11000 });
  });
  it("rolls back an earlier valid write when a later write fails BSON validation", async () => {
    const id = new ObjectId();
    await expect(client.withSession(async (session) => session.withTransaction(async () => {
      await db.collection("categories").insertOne({ ...commonDocument(id, "SIM-P09-01:test"), name: "Rollback sample", slug: "rollback-sample", parentId: null, state: "draft" }, { session });
      const sku = seedFixtures().find((group) => group.collection === "skus")!.documents[0];
      await db.collection("skus").insertOne({ ...sku, _id: new ObjectId(), code: "SIM-INVALID", currentPriceVnd: -1 }, { session });
    }))).rejects.toMatchObject({ code: 121 });
    expect(await db.collection("categories").findOne({ _id: id })).toBeNull();
  });
  it("enforces Q >= R in the database validator", async () => {
    await expect(db.collection("inventory").insertOne({ ...commonDocument(new ObjectId(), "SIM-P09-01:test"), skuId: new ObjectId(), q: new Int32(1), r: new Int32(2), h: new Int32(0), incoming: null, coverage: "known", lastOperationId: new ObjectId() })).rejects.toMatchObject({ code: 121 });
  });
  it("refuses to overwrite a changed seeded product", async () => {
    const product = seedFixtures().find((group) => group.collection === "products")!.documents[0];
    await db.collection("products").updateOne({ _id: product._id }, { $set: { name: "Edited sample", version: Long.fromNumber(2) } });
    await expect(seedDatabase(client, db)).rejects.toThrow("SEED_DOCUMENT_CHANGED_NO_OVERWRITE");
    expect((await db.collection("products").findOne({ _id: product._id }))?.name).toBe("Edited sample");
  });
});
