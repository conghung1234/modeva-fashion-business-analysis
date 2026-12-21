import fs from "node:fs";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { initializeZeroStock } from "../../database/stock";
import { record } from "../../database/account-policy";
import { ObjectId, type Db } from "mongodb";
const origin = "http://127.0.0.1:3300"; const sku = "300000000000000000000001"; const second = "300000000000000000000002";
const evidence = process.env.MODEVA_STOCK_EVIDENCE ?? "docs/09-development/evidence/p09-04";
const headers = { Origin: origin, "X-Modeva-Intent": "web", "Content-Type": "application/json" };
const contexts = new Map<string, APIRequestContext>(); const ctx = (role = "Warehouse Staff") => contexts.get(role)!;
async function ownDb(run: (db: Db, client: ReturnType<typeof createDatabaseClient>) => Promise<void>) {
  loadLocalEnvironment(); const receipt = JSON.parse(fs.readFileSync(".credentials/p09-04.e2e.json", "utf8")); const name = process.env.MODEVA_AUTH_TEST_DB;
  expect(name).toMatch(/^modeva_test_[a-f0-9]{16}$/); expect(receipt.database).toBe(name);
  const env = assertLocalDemoSetup({ ...process.env, NODE_ENV: "test", MONGODB_DB: name }); const client = createDatabaseClient(env.uri);
  try { await client.connect(); await run(client.db(name), client); } finally { await client.close(); }
}
async function asWarehouse(page: Page) { await page.context().addCookies((await ctx().storageState()).cookies); }
const post = (path: string, data: unknown, version?: string, request = ctx(), key = crypto.randomUUID()) => request.post(`/api/v1/${path}`, { headers: { ...headers, "Idempotency-Key": key, ...(version ? { "If-Match": `"v${version}"` } : {}) }, data });
const createInput = (name: string, skuId = sku, expectedQty: number | null = 10) => ({ reference: name, sourceReceiptKey: `${name}:delivery`, supplierEvidenceRef: `${name}:supplier`, lines: [{ lineId: "line0001", skuId, expectedQty }], reason: "Mô phỏng kiểm thử" });
const count = (physical: string, receivedQty = 9) => ({ physicalReceiptRef: physical, occurredAt: null, lines: [{ lineId: "line0001", receivedQty }], reason: "Mô phỏng đếm" });
const accept = (goodQty = 8, quarantineQty = 1) => ({ lines: [{ lineId: "line0001", goodQty, quarantineQty, inspectionRef: "SIM-INSPECT-HTTP" }], reason: "Mô phỏng kiểm" });

test.beforeAll(async ({ playwright }) => {
  const accounts = JSON.parse(fs.readFileSync(".credentials/p09-04.e2e.json", "utf8")).accounts;
  for (const role of ["Admin", "Store Manager", "Sales Staff", "Warehouse Staff", "Customer"]) {
    const request = await playwright.request.newContext({ baseURL: origin }); const c = accounts.find((x: { role: string }) => x.role === role);
    expect((await request.post("/api/v1/auth/session", { headers, data: { loginEmail: c.email, password: c.password } })).status()).toBe(200); contexts.set(role, request);
  }
});
test.afterAll(async () => { for (const context of contexts.values()) await context.dispose(); });

test("Guest and six-role stock routes enforce current server scope and receipt kind", async ({ request }) => {
  expect((await request.get("/api/v1/ops/stock")).status()).toBe(401);
  for (const role of ["Admin", "Customer", "Sales Staff", "Warehouse Staff", "Store Manager"]) {
    const res = await ctx(role).get("/api/v1/ops/stock"); expect(res.status()).toBe(["Admin", "Customer"].includes(role) ? 403 : 200);
    const docs = await ctx(role).get("/api/v1/ops/stock-documents?kind=receipt"); expect(docs.status()).toBe(["Warehouse Staff", "Store Manager"].includes(role) ? 200 : 403);
  }
  expect((await ctx().get("/api/v1/ops/stock-documents")).status()).toBe(400);
  expect((await ctx().get("/api/v1/ops/stock-documents?kind=count")).status()).toBe(200);
  expect((await ctx().get(`/api/v1/ops/stock/${sku}/movements`)).status()).toBe(200);
  expect((await ctx("Sales Staff").get(`/api/v1/ops/stock/${sku}/movements`)).status()).toBe(403);
});
test("HTTP keeps unknown balances, binds cursors and rejects duplicate queries or direct-set", async () => {
  const first = await ctx().get("/api/v1/ops/stock?limit=1"); expect(first.headers()["cache-control"]).toBe("no-store"); const body = (await first.json()).data;
  expect(body.items[0]).toMatchObject({ q: null, r: null, a: null, h: null, coverage: "unknown" });
  const next = await ctx().get(`/api/v1/ops/stock?limit=1&cursor=${encodeURIComponent(body.nextCursor)}`); expect(next.status()).toBe(200); expect((await next.json()).data.items[0].skuId).not.toBe(body.items[0].skuId);
  expect((await ctx().get(`/api/v1/ops/stock?limit=2&cursor=${encodeURIComponent(body.nextCursor)}`)).status()).toBe(400);
  expect((await ctx().get("/api/v1/ops/stock?limit=1&limit=2")).status()).toBe(400);
  expect((await ctx().patch(`/api/v1/ops/stock/${sku}`, { headers, data: { q: 10 } })).status()).toBe(404);
});
test("receipt HTTP validates CSRF/preconditions, replay and physical evidence without partial effects", async () => {
  const input = createInput("SIM-HTTP-RECEIPT", second); const key = crypto.randomUUID();
  expect((await ctx().post("/api/v1/ops/stock-documents/receipts", { data: input })).status()).toBe(403);
  expect((await post("ops/stock-documents/receipts", { ...input, q: 10 })).status()).toBe(422);
  const r = await post("ops/stock-documents/receipts", input, undefined, ctx(), key); expect(r.status()).toBe(200); const operation = (await r.json()).data; const id = operation.resultId; expect(Object.keys(operation).sort()).toEqual(["id", "kind", "nextAction", "resultId", "resultType", "state", "version"]); const draft = (await (await ctx().get(`/api/v1/ops/stock-documents/${id}`)).json()).data; expect(draft).toMatchObject({ appliedOperationId: null, physicalReceiptRef: null });
  expect((await (await post("ops/stock-documents/receipts", input, undefined, ctx(), key)).json()).data.id).toBe(operation.id);
  expect((await post("ops/stock-documents/receipts", { ...input, reason: "Khác" }, undefined, ctx(), key)).status()).toBe(409);
  expect((await ctx().get(`/api/v1/ops/operations/${operation.id}`)).status()).toBe(200); expect((await ctx("Store Manager").get(`/api/v1/ops/operations/${operation.id}`)).status()).toBe(404);
  expect((await post(`ops/stock-documents/${id}/record-count`, count("SIM-HTTP-PHYSICAL"))).status()).toBe(428);
  expect((await post(`ops/stock-documents/${id}/record-count`, { ...count("SIM-HTTP-PHYSICAL"), occurredAt: "2999-01-01T00:00:00Z" }, "1")).status()).toBe(422);
  expect((await post(`ops/stock-documents/${id}/record-count`, count("SIM-HTTP-PHYSICAL"), "1")).status()).toBe(200);
  expect((await post(`ops/stock-documents/${id}/accept-receipt`, accept(8, 2), "2")).status()).toBe(422);
  const pending = await post(`ops/stock-documents/${id}/accept-receipt`, accept(), "2"); expect((await pending.json()).data.state).toBe("needs_review");
  expect((await (await ctx().get(`/api/v1/ops/stock/${sku}`)).json()).data.q).toBeNull();
});
test("Warehouse creates, counts and accepts a sourced receipt through the UI", async ({ page }) => {
  await ownDb(async (db, client) => { await initializeZeroStock(client, db, sku, "SIM-BROWSER-OPENING"); }); await asWarehouse(page); await page.goto("/van-hanh/kho");
  const form = page.getByRole("form", { name: "Tạo phiếu nhập", exact: true }); await expect(form.getByRole("button", { name: "Lưu phiếu nháp" })).toBeEnabled();
  await form.getByLabel("Mã phiếu nội bộ").fill("SIM-UI-RECEIPT"); await form.getByLabel("Nguồn NCC / chứng từ dự kiến").fill("SIM-UI-SUPPLIER-10"); await form.getByLabel("Mã nguồn của lần giao này").fill("SIM-UI-DELIVERY-1"); await form.getByRole("combobox", { name: "SKU dòng 1", exact: true }).selectOption(sku); await form.getByLabel("Dự kiến dòng 1 (bỏ trống nếu chưa rõ)").fill("10"); await form.getByLabel("Lý do lập phiếu").fill("Mô phỏng nhận hàng");
  async function save(button: string, text: string) { const response = page.waitForResponse(r => r.url().includes("/api/v1/ops/stock-documents") && r.request().method() === "POST"); await page.getByRole("button", { name: button, exact: true }).click(); const r = await response; expect(r.status(), await r.text()).toBe(200); await expect(page.getByText(text, { exact: true })).toBeVisible(); await expect(page.getByRole("button", { name: "Tải lại dữ liệu kho" })).toBeEnabled(); }
  await save("Lưu phiếu nháp", "Đã lưu phiếu nháp. Chưa cộng hàng vào tồn kho.");
  const process = page.getByRole("form", { name: "Xử lý phiếu nhập" }); await process.getByLabel("Mã chứng từ thực nhận").fill("SIM-UI-PHYSICAL-1"); await process.getByLabel("Số lượng thực nhận", { exact: true }).fill("9"); await process.getByLabel("Lý do xử lý").fill("Đã đếm mô phỏng"); await save("Lưu thực nhận", "Đã lưu thực nhận. Chưa cộng hàng vào tồn kho.");
  await page.getByRole("combobox", { name: "Bước xử lý", exact: true }).selectOption("accept"); await process.getByLabel("Số lượng đạt", { exact: true }).fill("8"); await process.getByLabel("Số lượng cách ly / chờ kiểm").fill("1"); await process.getByLabel("Căn cứ kiểm hàng", { exact: true }).fill("SIM-UI-INSPECTION-1"); await process.getByLabel("Lý do xử lý").fill("8 đạt 1 chờ — mô phỏng"); page.once("dialog", d => d.accept()); await save("Xác nhận nhập kho", "Đã ghi sổ và cập nhật tồn kho.");
  const balance = (await (await ctx().get(`/api/v1/ops/stock/${sku}`)).json()).data; expect(balance).toMatchObject({ q: 8, h: 1, a: 8, incoming: 1 });
  fs.mkdirSync(evidence, { recursive: true }); await page.screenshot({ path: `${evidence}/receipt-applied-1440.png`, fullPage: true });
});
test("held inspection moves only remaining source H to Q and updates public availability", async () => {
  const docs = (await (await ctx().get("/api/v1/ops/stock-documents?kind=receipt")).json()).data.items; const d = docs.find((x: { reference: string }) => x.reference === "SIM-UI-RECEIPT"); const input = { lines: [{ lineId: d.lines[0].lineId, qualifiedQty: 1, inspectionRef: "SIM-UI-HELD-PASS" }], reason: "Kiểm đạt mô phỏng" };
  const key = crypto.randomUUID(); const r = await post(`ops/stock-documents/${d.id}/qualify-held`, input, d.version, ctx(), key); expect(r.status()).toBe(200); expect((await post(`ops/stock-documents/${d.id}/qualify-held`, input, d.version, ctx(), key)).status()).toBe(200);
  expect((await (await ctx().get(`/api/v1/ops/stock/${sku}`)).json()).data).toMatchObject({ q: 9, h: 0, r: 0 }); expect((await (await ctx().get(`/api/v1/catalogue/skus/${sku}/availability`)).json()).data).toMatchObject({ availability: "in_stock", reservationCreated: "none" });
  expect((await post(`ops/stock-documents/${d.id}/qualify-held`, input, String(Number(d.version) + 1))).status()).toBe(409);
});
test("Sales assignment exposes availability only and revocation removes the object immediately", async ({ page }) => {
  let requestId: ObjectId;
  await ownDb(async db => { const sales = await db.collection("users").findOne({ loginKey: "sales@modeva.test" }); const request = { ...record("SIM-BROWSER:stock-scope"), channel: "social_manual", customerId: null, contact: null, lines: [{ lineId: "line0001", skuId: new ObjectId(sku), qty: 1 }], outcome: "pending", outcomeReason: "Mô phỏng", orderId: null, assignedTo: sales!._id }; await db.collection("purchaseRequests").insertOne(request); requestId = request._id; });
  const view = (await (await ctx("Sales Staff").get(`/api/v1/ops/stock/${sku}`)).json()).data; expect(view).toMatchObject({ view: "assigned_availability", availability: "in_stock" }); expect(Object.keys(view).sort()).toEqual(["asOf", "availability", "skuId", "view"]);
  await page.context().addCookies((await ctx("Sales Staff").storageState()).cookies); await page.goto("/van-hanh/kho"); await expect(page.getByRole("heading", { name: "Tình trạng hàng trong việc được giao" })).toBeVisible(); await expect(page.getByRole("heading", { name: "Tạo phiếu nhập", exact: true })).toHaveCount(0);
  await ownDb(async db => { await db.collection("purchaseRequests").updateOne({ _id: requestId! }, { $set: { assignedTo: null } }); }); expect((await ctx("Sales Staff").get(`/api/v1/ops/stock/${sku}`)).status()).toBe(404);
});
test("unknown expected source remains pending and multi-line physical evidence cannot be applied as totals", async () => {
  const r = await post("ops/stock-documents/receipts", createInput("SIM-UNKNOWN-UI", second, null)); const id = (await r.json()).data.resultId;
  await post(`ops/stock-documents/${id}/record-count`, count("SIM-UNKNOWN-UI-PHYSICAL", 2), "1"); const result = await post(`ops/stock-documents/${id}/accept-receipt`, accept(2, 0), "2", ctx("Store Manager")); expect((await result.json()).data).toMatchObject({ state: "needs_review" });
  expect((await (await ctx().get(`/api/v1/ops/stock/${second}`)).json()).data).toMatchObject({ q: null, h: null, incoming: null });
});
test("stockroom and sourced ledger stay readable on mobile/tablet/desktop with runtime screenshots", async ({ page }) => {
  await asWarehouse(page); const errors: string[] = []; page.on("pageerror", e => errors.push(e.message));
  for (const width of [320, 390, 768, 1440]) { await page.setViewportSize({ width, height: 1000 }); await page.goto("/van-hanh/kho"); await expect(page.getByRole("button", { name: "Tải lại dữ liệu kho" })).toBeEnabled(); await page.evaluate(() => document.fonts.ready); expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); if ([390, 1440].includes(width)) await page.screenshot({ path: `${evidence}/stockroom-${width}.png`, fullPage: true }); }
  await page.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "SIM-LIN-CRM-M", exact: true }) }).getByRole("button", { name: "Xem sổ" }).click(); await expect(page.getByRole("heading", { name: "Sổ biến động — SIM-LIN-CRM-M" })).toBeVisible(); await expect(page.getByText("Kiểm đạt hàng cách ly", { exact: true })).toBeVisible(); await page.screenshot({ path: `${evidence}/ledger-1440.png`, fullPage: true }); expect(errors).toEqual([]);
});
