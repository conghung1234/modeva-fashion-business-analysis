import fs from "node:fs";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { initializeZeroStock } from "../../database/stock";
import type { Db } from "mongodb";
const origin = "http://127.0.0.1:3400", sku = "300000000000000000000001", unknown = "300000000000000000000003";
const evidence = process.env.MODEVA_INVENTORY_EVIDENCE ?? "docs/09-development/evidence/p09-05";
const headers = { Origin: origin, "X-Modeva-Intent": "web", "Content-Type": "application/json" };
const contexts = new Map<string, APIRequestContext>(); const ctx = (role = "Warehouse Staff") => contexts.get(role)!;
const tick = () => new Promise(resolve => setTimeout(resolve, 3)); let sequence = 0;
async function ownedDb(run: (db: Db, client: ReturnType<typeof createDatabaseClient>) => Promise<void>) {
  loadLocalEnvironment(); const receipt = JSON.parse(fs.readFileSync(".credentials/p09-05.e2e.json", "utf8")); const name = process.env.MODEVA_AUTH_TEST_DB;
  expect(name).toMatch(/^modeva_test_[a-f0-9]{16}$/); expect(receipt.database).toBe(name); const env = assertLocalDemoSetup({ ...process.env, NODE_ENV: "test", MONGODB_DB: name }); const client = createDatabaseClient(env.uri);
  try { await client.connect(); await run(client.db(name), client); } finally { await client.close(); }
}
async function asRole(page: Page, role = "Warehouse Staff") { await page.context().clearCookies(); await page.context().addCookies((await ctx(role).storageState()).cookies); }
const post = (path: string, data: unknown, version?: string, request = ctx(), key = crypto.randomUUID()) => request.post(`/api/v1/${path}`, { headers: { ...headers, "Idempotency-Key": key, ...(version ? { "If-Match": `"v${version}"` } : {}) }, data });
async function doc(id: string) { const r = await ctx().get(`/api/v1/ops/stock-documents/${id}`); expect(r.status()).toBe(200); return (await r.json()).data; }
async function balance() { return (await (await ctx().get(`/api/v1/ops/stock/${sku}`)).json()).data; }
async function receive(quantity: number, known = true) {
  const ref = `SIM-BROWSER-RECEIPT-${++sequence}`; const r = await post("ops/stock-documents/receipts", { reference: ref, supplierEvidenceRef: ref, sourceReceiptKey: ref, lines: [{ lineId: "line0001", skuId: sku, expectedQty: quantity }], reason: "Mô phỏng" }); expect(r.status()).toBe(200); const id = (await r.json()).data.resultId; await tick();
  expect((await post(`ops/stock-documents/${id}/record-count`, { physicalReceiptRef: ref, occurredAt: known ? new Date().toISOString() : null, lines: [{ lineId: "line0001", receivedQty: quantity }], reason: ref }, "1")).status()).toBe(200);
  expect((await post(`ops/stock-documents/${id}/accept-receipt`, { lines: [{ lineId: "line0001", goodQty: quantity, quarantineQty: 0, inspectionRef: ref }], reason: ref }, "2")).status()).toBe(200);
}
async function createCount() { const r = await post("ops/stock-documents/counts", { reference: `SIM-COUNT-${++sequence}`, skuIds: [sku], reason: "Nguồn kiểm kê mô phỏng" }); expect(r.status()).toBe(200); return (await r.json()).data.resultId as string; }
async function observe(id: string) { const d = await doc(id); await tick(); const r = await post(`ops/stock-documents/${id}/record-count`, { countAt: new Date().toISOString(), lines: [{ lineId: d.lines[0].lineId, countedQty: d.lines[0].qAtCount - 1, comparisonVersion: d.lines[0].comparisonVersion }], reason: "Đếm Q gồm R, không H — mô phỏng" }, d.version); expect(r.status(), await r.text()).toBe(200); }
async function submit(id: string) { const d = await doc(id); return post(`ops/stock-documents/${id}/submit-count`, { reason: "Chốt kết quả mô phỏng" }, d.version); }
async function request(id: string) { const d = await doc(id); const b = await balance(); const r = await post("ops/stock-documents/adjustments", { reference: `SIM-ADJ-${++sequence}`, countDocumentId: id, lines: d.lines.map((l: { lineId: string; skuId: string; deltaQ: number }) => ({ lineId: l.lineId, skuId: l.skuId, deltaQ: l.deltaQ, comparisonVersion: b.version })), reason: "Đề nghị theo nguồn đã chốt" }); expect(r.status(), await r.text()).toBe(200); return (await r.json()).data.resultId as string; }

test.beforeAll(async ({ playwright }) => {
  const accounts = JSON.parse(fs.readFileSync(".credentials/p09-05.e2e.json", "utf8")).accounts;
  for (const role of ["Admin", "Store Manager", "Sales Staff", "Warehouse Staff", "Customer"]) { const req = await playwright.request.newContext({ baseURL: origin }); const c = accounts.find((x: { role: string }) => x.role === role); expect((await req.post("/api/v1/auth/session", { headers, data: { loginEmail: c.email, password: c.password } })).status()).toBe(200); contexts.set(role, req); }
  await ownedDb(async (db, client) => { await initializeZeroStock(client, db, sku, "SIM-COUNT-BROWSER-OPENING"); }); await receive(10);
});
test.afterAll(async () => { for (const context of contexts.values()) await context.dispose(); });

test("six-role inventory access and wrong-kind/unsafe commands are checked on the server", async ({ page, request }) => {
  expect((await request.get("/api/v1/ops/stock-documents?kind=count")).status()).toBe(401); await page.goto("/van-hanh/kiem-ke"); await expect(page).toHaveURL(/\/dang-nhap(?:\?|$)/);
  for (const role of ["Admin", "Customer", "Sales Staff", "Warehouse Staff", "Store Manager"]) for (const kind of ["count", "adjustment"]) expect((await ctx(role).get(`/api/v1/ops/stock-documents?kind=${kind}`)).status()).toBe(["Warehouse Staff", "Store Manager"].includes(role) ? 200 : 403);
  const input = { reference: "SIM-UNSAFE", skuIds: [sku], reason: "Test" };
  expect((await ctx().post("/api/v1/ops/stock-documents/counts", { data: input })).status()).toBe(403); expect((await post("ops/stock-documents/counts", { ...input, qAtCount: 99 })).status()).toBe(422);
  expect((await post("ops/stock-documents/000000000000000000000001/approve-adjustment", { reason: "Test" }, "1")).status()).toBe(403);
  const receipt = (await (await ctx().get("/api/v1/ops/stock-documents?kind=receipt")).json()).data.items[0]; expect((await post(`ops/stock-documents/${receipt.id}/submit-count`, { reason: "Wrong kind" }, receipt.version)).status()).toBe(404);
});
let mainCount: string, mainAdjustment: string;
test("HTTP count captures book, retains observations and rejects stale, future and repeated-input conflicts", async () => {
  const key = crypto.randomUUID(); const input = { reference: "SIM-HTTP-COUNT", skuIds: [sku], reason: "Mô phỏng" };
  const r = await post("ops/stock-documents/counts", input, undefined, ctx(), key); const op = (await r.json()).data; mainCount = op.resultId;
  expect(Object.keys(op).sort()).toEqual(["id", "kind", "nextAction", "resultId", "resultType", "state", "version"]);
  expect((await post("ops/stock-documents/counts", input, undefined, ctx(), key)).status()).toBe(200); expect((await post("ops/stock-documents/counts", { ...input, reason: "Khác" }, undefined, ctx(), key)).status()).toBe(409);
  const d = await doc(mainCount); expect(d).toMatchObject({ kind: "count", state: "draft", appliedOperationId: null }); expect(d.lines[0]).toMatchObject({ qAtCount: 10, countedQty: null, deltaQ: null }); expect((await balance()).q).toBe(10);
  const observation = { countAt: new Date().toISOString(), lines: [{ lineId: d.lines[0].lineId, countedQty: 9, comparisonVersion: d.lines[0].comparisonVersion }], reason: "Test" };
  expect((await post(`ops/stock-documents/${mainCount}/record-count`, observation)).status()).toBe(428); expect((await post(`ops/stock-documents/${mainCount}/record-count`, observation, "999")).status()).toBe(412);
  expect((await post(`ops/stock-documents/${mainCount}/record-count`, { ...observation, countAt: "2999-01-01T00:00:00Z" }, "1")).status()).toBe(422);
  await observe(mainCount); expect((await submit(mainCount)).status()).toBe(200); mainAdjustment = await request(mainCount); expect((await balance()).q).toBe(10);
  expect(await doc(mainAdjustment)).toMatchObject({ state: "pending_review", approvalDecision: "pending" });
});
test("only an independent approver approves and only the assigned person may apply", async () => {
  const d = await doc(mainAdjustment);
  expect((await post(`ops/stock-documents/${mainAdjustment}/apply-adjustment`, { reason: "Test" }, d.version)).status()).toBe(403);
  expect((await post(`ops/stock-documents/${mainAdjustment}/approve-adjustment`, { reason: "Test" }, d.version)).status()).toBe(403);
  const r = await post(`ops/stock-documents/${mainAdjustment}/approve-adjustment`, { reason: "Kiểm nguồn và duyệt độc lập" }, d.version, ctx("Store Manager")); expect(r.status()).toBe(200); const op = (await r.json()).data;
  expect((await ctx().get(`/api/v1/ops/operations/${op.id}`)).status()).toBe(200);
  expect((await post(`ops/stock-documents/${mainAdjustment}/apply-adjustment`, { reason: "Unassigned" }, (await doc(mainAdjustment)).version, ctx("Store Manager"))).status()).toBe(403); expect((await balance()).q).toBe(10);
});
test("known drift requires reapproval, preserves delta-1 and applies one journal on replay", async () => {
  await receive(2); expect((await post(`ops/stock-documents/${mainAdjustment}/apply-adjustment`, { reason: "Stock drift" }, (await doc(mainAdjustment)).version)).status()).toBe(412);
  expect((await post(`ops/stock-documents/${mainAdjustment}/approve-adjustment`, { reason: "Đã nối nguồn nhận thêm2" }, (await doc(mainAdjustment)).version, ctx("Store Manager"))).status()).toBe(200);
  const d = await doc(mainAdjustment); expect(d.lines[0]).toMatchObject({ qAtCount: 12, countedQty: 11, deltaQ: -1 });
  const key = crypto.randomUUID(); const data = { reason: "Áp đúng giao việc" }; const path = `ops/stock-documents/${mainAdjustment}/apply-adjustment`;
  const r = await post(path, data, d.version, ctx(), key); expect(r.status()).toBe(200); const op = (await r.json()).data;
  expect((await (await post(path, data, d.version, ctx(), key)).json()).data.id).toBe(op.id); expect((await balance()).q).toBe(11); expect((await doc(mainAdjustment)).state).toBe("applied");
});
test("Warehouse to Manager to assigned Warehouse completes the actual UI workflow", async ({ page }) => {
  await asRole(page); await page.goto("/van-hanh/kiem-ke"); const start = page.getByRole("form", { name: "Mở kiểm kê", exact: true }); await expect(start.getByRole("button")).toBeEnabled();
  async function save(button: string, text: string) { const promise = page.waitForResponse(r => r.url().includes("/api/v1/ops/stock-documents") && r.request().method() === "POST"); await page.getByRole("button", { name: button, exact: true }).click(); const r = await promise; expect(r.status(), await r.text()).toBe(200); const op = (await r.json()).data; await expect(page.getByText(text, { exact: true })).toBeVisible(); await expect(page.getByRole("button", { name: "Tải lại kiểm kê và sổ hiện hành" })).toBeEnabled(); return op; }
  await start.getByLabel("Mã kiểm kê", { exact: true }).fill("SIM-UI-COUNT"); await start.getByRole("listbox").selectOption(sku); await start.getByLabel("Căn cứ mở đợt kiểm").fill("Kiểm mô phỏng theo nguồn hiện hành"); await save("Chụp sổ và mở kiểm kê", "Đã chụp sổ. Chưa thay đổi tồn kho.");
  const observation = page.getByRole("form", { name: "Ghi số đếm", exact: true }); await observation.getByLabel("Số đếm SIM-LIN-CRM-M", { exact: true }).fill("10"); await observation.getByRole("button", { name: "Dùng mốc hiện tại cho quan sát này" }).click(); await observation.getByLabel("Nguồn / cách đếm và lý do").fill("Q gồm R không H — mô phỏng"); await save("Lưu số đếm", "Đã lưu quan sát kiểm kê. Tồn kho chưa đổi.");
  await page.getByRole("form", { name: "Chốt kiểm kê" }).getByLabel("Lý do chốt kết quả").fill("Đã kiểm lại quan sát"); await save("Chốt kết quả kiểm kê", "Đã chốt kết quả kiểm kê. Chưa áp điều chỉnh.");
  const proposal = page.getByRole("form", { name: "Đề nghị điều chỉnh", exact: true }); await proposal.getByLabel("Mã đề nghị", { exact: true }).fill("SIM-UI-ADJ"); await proposal.getByLabel("Giải thích chênh lệch / nguồn đề nghị").fill("Lệch-1 có nguồn mô phỏng"); const op = await save("Gửi đề nghị điều chỉnh", "Đã gửi đề nghị. Chờ người độc lập xét duyệt; tồn kho chưa đổi.");
  await asRole(page, "Store Manager"); await page.goto("/van-hanh/kiem-ke"); await expect(page.getByRole("button", { name: "Tải lại kiểm kê và sổ hiện hành" })).toBeEnabled(); await page.getByRole("combobox", { name: "Chọn đề nghị", exact: true }).selectOption(op.resultId);
  await page.getByRole("form", { name: "Duyệt điều chỉnh" }).getByLabel("Căn cứ duyệt độc lập").fill("Đã kiểm sổ, không cùng người đếm/đề nghị"); page.once("dialog", d => d.accept()); await save("Duyệt đề nghị", "Đã duyệt và giao người áp. Tồn kho chưa đổi.");
  fs.mkdirSync(evidence, { recursive: true }); await page.screenshot({ path: `${evidence}/approved-1440.png`, fullPage: true });
  await asRole(page); await page.goto("/van-hanh/kiem-ke"); await expect(page.getByRole("button", { name: "Tải lại kiểm kê và sổ hiện hành" })).toBeEnabled(); await page.getByRole("combobox", { name: "Chọn đề nghị", exact: true }).selectOption(op.resultId); await page.getByRole("form", { name: "Áp điều chỉnh", exact: true }).getByLabel("Lý do thực hiện quyết định").fill("Thực hiện đúng phần được giao"); page.once("dialog", d => d.accept()); await save("Áp điều chỉnh đã duyệt", "Đã áp điều chỉnh và ghi sổ một lần."); expect((await balance()).q).toBe(10); await page.screenshot({ path: `${evidence}/applied-1440.png`, fullPage: true });
});
test("a second account sharing the requester person is denied approval without effects", async () => {
  const id = await createCount(); await observe(id); await submit(id); const adj = await request(id); let original: string;
  await ownedDb(async db => { const manager = await db.collection("users").findOne({ loginKey: "manager@modeva.test" }); const warehouse = await db.collection("users").findOne({ loginKey: "warehouse@modeva.test" }); original = manager!.personKey; await db.collection("users").updateOne({ _id: manager!._id }, { $set: { personKey: warehouse!.personKey } }); });
  try { expect((await post(`ops/stock-documents/${adj}/approve-adjustment`, { reason: "Same person" }, (await doc(adj)).version, ctx("Store Manager"))).status()).toBe(403); }
  finally { await ownedDb(async db => { await db.collection("users").updateOne({ loginKey: "manager@modeva.test" }, { $set: { personKey: original! } }); }); }
  expect((await doc(adj)).state).toBe("pending_review"); expect((await balance()).q).toBe(10);
});
test("unknown timing/baseline blocks reconciliation instead of forcing observed totals", async () => {
  expect((await post("ops/stock-documents/counts", { reference: "SIM-UNKNOWN", skuIds: [unknown], reason: "Test" })).status()).toBe(409);
  const id = await createCount(); await observe(id); await receive(1, false); expect((await submit(id)).status()).toBe(409); expect((await doc(id)).state).toBe("received"); expect((await balance()).q).toBe(11);
});
test("inventory controls retain the MODEVA layout at 320/390/768/1440 with real screenshots", async ({ page }) => {
  await asRole(page); const errors: string[] = []; page.on("pageerror", e => errors.push(e.message)); fs.mkdirSync(evidence, { recursive: true });
  for (const width of [320, 390, 768, 1440]) { await page.setViewportSize({ width, height: 1000 }); await page.goto("/van-hanh/kiem-ke"); await expect(page.getByRole("button", { name: "Tải lại kiểm kê và sổ hiện hành" })).toBeEnabled(); await page.evaluate(() => document.fonts.ready); expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); if ([390, 1440].includes(width)) await page.screenshot({ path: `${evidence}/inventory-${width}.png`, fullPage: true }); }
  expect(errors).toEqual([]);
});
