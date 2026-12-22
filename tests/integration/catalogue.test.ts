import { randomBytes } from "node:crypto";
import { Long, type Db, type MongoClient } from "mongodb";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { seedDatabase } from "../../database/seeding";
import { bootstrapAccounts, demoIdentities } from "../../database/account-bootstrap";
import { startSession, resolveActor } from "../../database/account-auth";
import { type Actor, record } from "../../database/account-policy";
import { writeCatalogue, workProducts, searchProducts, publicProduct, availability, catalogueOperation, assetCredit, assetRights } from "../../database/catalogue";
import { parseSearch } from "../../database/catalogue-input";
import { linenId, cottonId } from "../../database/fixtures";
import { publicPolicy } from "../../database/catalogue";
import { storeId } from "../../database/common";

describe("Catalogue MongoDB transactions and published discovery", () => {
  const name = `modeva_test_${randomBytes(8).toString("hex")}`; const secret = randomBytes(48).toString("hex");
  let client: MongoClient; let db: Db; let owned = false; const actors = new Map<string, { ref: string; actor: Actor }>();
  const a = (role = "manager") => actors.get(role)!;
  const intent = (action: string, target: string, input: unknown, expected: string | null = null, key = randomBytes(12).toString("hex")) => ({ action, target, input, expected, key, secret });
  const write = (action: string, target: string, input: unknown, expected: string | null = null, role = "manager") => writeCatalogue(client, db, a(role).ref, intent(action, target, input, expected));
  const q = (query = "") => parseSearch(new URLSearchParams(query));
  beforeAll(async () => {
    loadLocalEnvironment(); const env = assertLocalDemoSetup({ ...process.env, MONGODB_DB: name }); client = createDatabaseClient(env.uri); await client.connect(); db = client.db(name);
    expect(await db.listCollections().toArray()).toHaveLength(0); owned = true; await seedDatabase(client, db);
    const credentials = demoIdentities.map(d => ({ email: d.email, password: randomBytes(24).toString("base64url") })); await bootstrapAccounts(client, db, credentials);
    for (const c of credentials) actors.set(c.email.split("@")[0], await startSession(client, db, { loginEmail: c.email, password: c.password }));
  });
  afterAll(async () => { try { if (owned && db.databaseName === name && /^modeva_test_[a-f0-9]{16}$/.test(name)) await db.dropDatabase(); } finally { await client?.close(); } });
  it("public view masks internal inventory, rights and source fields; missing balance is unknown", async () => {
    const p = await publicProduct(db, linenId.toHexString()); const text = JSON.stringify(p);
    expect(text).not.toMatch(/rightsRef|sourceRef|currentPriceVnd|lastOperationId|actorId/);
    expect(p.skus[0]).toMatchObject({ availability: "unknown", priceVnd: "459000" });
    expect(await db.collection("inventory").countDocuments()).toBe(0);
    expect(await db.collection("operations").countDocuments()).toBe(0);
  });
  it("matches size, color and price on the same active SKU and treats search as plain text", async () => {
    expect((await searchProducts(db, q("sizeCode=M&colorCode=CRM&maxPriceVnd=300000"))).items).toHaveLength(0);
    expect((await searchProducts(db, q("sizeCode=M&colorCode=BLK&maxPriceVnd=300000"))).items).toHaveLength(1);
    expect((await searchProducts(db, q("q=.*"))).items).toHaveLength(0);
    expect((await searchProducts(db, q("q=linen"))).items[0].id).toBe(linenId.toHexString());
  });
  it("sorts and keyset-paginates without duplicating tied values", async () => {
    for (const sort of ["newest", "name_asc", "price_asc", "price_desc"]) {
      const first = await searchProducts(db, q(`sort=${sort}&limit=1`)); expect(first.items).toHaveLength(1); expect(first.after).toBeTruthy();
      const next = await searchProducts(db, q(`sort=${sort}&limit=1`), first.after!); expect(next.items).toHaveLength(1); expect(next.items[0].id).not.toBe(first.items[0].id); expect(next.after).toBeNull();
    }
  });
  it("resolves reviewed legacy media to current assets without rewriting stored provenance or accepting unknown credits", async () => {
    const products = db.collection("products");
    const original = (await products.findOne({ _id: linenId }))!.media;
    try {
      const legacy = [{ ...original[0], credit: "MODEVA / OpenAI image_gen, P07-02", path: "/media/fashion-triptych.png" }];
      await products.updateOne({ _id: linenId }, { $set: { media: legacy } });
      const current = await publicProduct(db, linenId.toHexString());
      expect(current).toMatchObject({ media: [{ path: "/media/everyday-collection.png", credit: assetCredit }] });
      expect((await products.findOne({ _id: linenId }))!.media).toEqual(legacy);
      await products.updateOne({ _id: linenId }, { $set: { "media.0.credit": "Unknown external source" } });
      await expect(publicProduct(db, linenId.toHexString())).rejects.toMatchObject({ status: 404 });
    } finally { await products.updateOne({ _id: linenId }, { $set: { media: original } }); }
  });
  it("keeps Admin, Sales and Customer out of catalogue master, and masks Warehouse price/media", async () => {
    for (const role of ["admin", "sales", "customer"]) await expect(workProducts(db, a(role).actor)).rejects.toMatchObject({ status: 403 });
    const view = await workProducts(db, a("warehouse").actor); expect(JSON.stringify(view)).not.toMatch(/currentPriceVnd|rightsRef|description|459000/);
    for (const role of ["admin", "warehouse", "sales", "customer"]) await expect(write("productCreate", "new", { name: "Mẫu", slug: "mau-moi", categoryIds: ["100000000000000000000001"], description: "Mô phỏng", reason: "Test" }, null, role)).rejects.toMatchObject({ status: 403 });
  });
  it("stores a Warehouse proposal and audit without changing master or inventory", async () => {
    const before = await db.collection("products").countDocuments(); const r = await write("proposal", "new", { productId: null, proposedName: "Mẫu đề xuất", proposedSkuCode: "SIM-NEW-M", reason: "Mô phỏng đề xuất" }, null, "warehouse");
    expect(r.view).toMatchObject({ state: "requested" }); expect(await db.collection("products").countDocuments()).toBe(before); expect(await db.collection("inventory").countDocuments()).toBe(0);
    expect(await catalogueOperation(db, a("warehouse").actor, r.operation.id)).toMatchObject({ kind: "catalogue" });
    await expect(catalogueOperation(db, a().actor, r.operation.id)).rejects.toMatchObject({ status: 404 });
  });
  it("publishes immutable storefront revisions under current binding version without changing rule authority", async () => {
    const input = { policyKey: "about", title: "MODEVA mô phỏng", contentText: "Nội dung học tập", sourceRef: "SIM-TEST:publication", reason: "Test" };
    const store = await db.collection("storeConfig").findOne({ _id: storeId });
    const i = intent("publication", "new", input, store!.version.toString());
    const first = await writeCatalogue(client, db, a().ref, i); expect((await publicPolicy(db, "about")).title).toBe(input.title);
    expect((await writeCatalogue(client, db, a().ref, i)).replay).toBe(true);
    await expect(write("publication", "new", input, store!.version.toString())).rejects.toMatchObject({ status: 412 });
    const current = await db.collection("storeConfig").findOne({ _id: storeId }); await write("publication", "new", { ...input, title: "Phiên bản hai" }, current!.version.toString());
    expect((await publicPolicy(db, "about")).version).toBe("2"); expect(await db.collection("policies").countDocuments({ policyKey: "about" })).toBe(2);
    expect(await catalogueOperation(db, a().actor, first.operation.id)).toMatchObject({ kind: "catalogue" });
    await expect(write("publication", "new", input, "1", "admin")).rejects.toMatchObject({ status: 403 });
  });
  let productId: string; let skuId: string;
  const productInput = { name: "Mẫu kiểm thử mô phỏng", slug: "mau-test", categoryIds: ["100000000000000000000001"], description: "Chưa công bố", reason: "Kiểm thử" };
  it("creates draft products transactionally, deduplicates parallel retries, and rejects changed intent", async () => {
    const i = intent("productCreate", "new", productInput); const [x, y] = await Promise.all([writeCatalogue(client, db, a().ref, i), writeCatalogue(client, db, a().ref, i)]);
    productId = (x.view as { id: string }).id; expect((y.view as { id: string }).id).toBe(productId); expect(await db.collection("products").countDocuments({ slug: "mau-test" })).toBe(1);
    await expect(publicProduct(db, productId)).rejects.toMatchObject({ status: 404 });
    await expect(writeCatalogue(client, db, a().ref, { ...i, input: { ...productInput, name: "Khác" } })).rejects.toMatchObject({ status: 409 });
    expect(await db.collection("auditLogs").countDocuments({ operationId: new (await import("mongodb")).ObjectId(x.operation.id) })).toBe(1);
  });
  it("blocks publish without required evidence, stale versions, and input mass assignment", async () => {
    await expect(write("publish", productId, { reason: "Test" }, "1")).rejects.toMatchObject({ status: 422 });
    await expect(write("productPatch", productId, { ...productInput, slug: undefined, q: 100 }, "1")).rejects.toMatchObject({ status: 422 });
    await expect(write("retire", productId, { reason: "Test" }, "99")).rejects.toMatchObject({ status: 412 });
  });
  it("creates SKU not-for-sale, forbids duplicate combinations, and uses independent version for activation", async () => {
    const input = { code: "SIM-TEST-M", sizeCode: "M", colorCode: "CRM", currentPriceVnd: "390000", reason: "Test" };
    await write("skuCreate", productId, input, "1"); const sku = await db.collection("skus").findOne({ code: input.code }); skuId = sku!._id.toHexString(); expect(sku!.state).toBe("not_for_sale");
    await expect(write("skuCreate", productId, { ...input, code: "SIM-OTHER-M" }, "2")).rejects.toMatchObject({ code: 11000 });
    await write("skuPatch", skuId, { currentPriceVnd: "390000", state: "active", reason: "Test" }, "1");
    expect(await db.collection("inventory").countDocuments()).toBe(0);
  });
  it("rejects external media and unrelated guide sizes; publishes only after evidence is supplied", async () => {
    await expect(write("media", productId, { media: [{ assetKey: "https://external", alt: "Test", credit: assetCredit, rightsRef: assetRights, state: "published" }], reason: "Test" }, "2")).rejects.toMatchObject({ status: 422 });
    const sizeGuide = { rows: [{ sizeCode: "XL", label: "Vòng ngực", valueText: "96", unit: "cm" }], method: "Mô phỏng đo phẳng", creditRef: "SIM-TEST:guide-v1" };
    await expect(write("guide", productId, { sizeGuide, reason: "Test" }, "2")).rejects.toMatchObject({ status: 422 });
    await write("guide", productId, { sizeGuide: { ...sizeGuide, rows: [{ ...sizeGuide.rows[0], sizeCode: "M" }] }, reason: "Test" }, "2");
    await write("media", productId, { media: [{ assetKey: "SIM-LINEN-01", alt: "Sơ mi mô phỏng", credit: assetCredit, rightsRef: assetRights, state: "published" }], reason: "Test" }, "3");
    await write("publish", productId, { reason: "Đủ nguồn mô phỏng" }, "4"); expect((await publicProduct(db, productId)).id).toBe(productId);
  });
  it("preserves incomplete and unknown stock; only known q-r determines availability, excluding h/incoming", async () => {
    const { ObjectId } = await import("mongodb"); const id = new ObjectId(skuId);
    await db.collection("inventory").insertOne({ ...record("SIM-TEST:stock"), skuId: id, q: 0, r: 0, h: 9, incoming: 20, coverage: "incomplete", lastOperationId: new ObjectId() });
    expect(await availability(db, id)).toBe("unknown"); await db.collection("inventory").updateOne({ skuId: id }, { $set: { coverage: "known" } }); expect(await availability(db, id)).toBe("out_of_stock");
    await db.collection("inventory").updateOne({ skuId: id }, { $set: { q: 2, r: 1 } }); expect(await availability(db, id)).toBe("in_stock");
  });
  it("checks current grants before replaying a previously authorized mutation", async () => {
    const i = intent("productPatch", productId, { name: "Mẫu đổi tên", categoryIds: productInput.categoryIds, description: "Mô phỏng", reason: "Test" }, "5"); await writeCatalogue(client, db, a().ref, i);
    const user = await db.collection("users").findOne({ _id: a().actor.user._id }); await db.collection("users").updateOne({ _id: user!._id }, { $set: { grants: [] } });
    await expect(writeCatalogue(client, db, a().ref, i)).rejects.toMatchObject({ status: 403 }); await db.collection("users").updateOne({ _id: user!._id }, { $set: { grants: user!.grants } });
    expect((await resolveActor(db, a().ref)).user.grants.length).toBeGreaterThan(0);
  });
  it("prevents category cycles and archives products without deleting SKU/history", async () => {
    await expect(write("categoryPatch", "100000000000000000000001", { name: "Sơ mi", parentId: "100000000000000000000001", state: "published", reason: "Test" }, "1")).rejects.toMatchObject({ status: 422 });
    await write("retire", productId, { reason: "Kết thúc kiểm thử" }, "6"); await expect(publicProduct(db, productId)).rejects.toMatchObject({ status: 404 });
    expect(await db.collection("skus").countDocuments({ code: "SIM-TEST-M" })).toBe(1); expect(await db.collection("operations").countDocuments({ kind: "catalogue" })).toBeGreaterThan(5);
    expect((await publicProduct(db, cottonId.toHexString())).name).toContain("cotton"); expect(Long.isLong((await db.collection("skus").findOne({ code: "SIM-TEST-M" }))!.currentPriceVnd)).toBe(true);
  });
});
