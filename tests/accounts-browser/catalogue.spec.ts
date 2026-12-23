import { ensureBuyer } from "../support/buyer";
import fs from "node:fs";
import { expect, test, type APIRequestContext } from "@playwright/test";
const origin = "http://127.0.0.1:3200";
const headers = { Origin: origin, "X-Modeva-Intent": "web", "Content-Type": "application/json" };
const evidence = process.env.MODEVA_CATALOGUE_EVIDENCE ?? "docs/09-development/evidence/p09-03";
const linen = "200000000000000000000001";
async function login(request: APIRequestContext, role: string) { const c = JSON.parse(fs.readFileSync(".credentials/p09-02.e2e.json", "utf8")).accounts.find((c: { role: string }) => c.role === role); const response = await request.post("/api/v1/auth/session", { headers, data: { loginEmail: c.email, password: c.password } }); expect(response.status()).toBe(200); }

test.beforeEach(async({page})=>{await ensureBuyer(page.request,origin);});
test("catalogue public HTTP validates filters, binds opaque cursors and masks private fields", async ({ request }) => {
  const response = await request.get("/api/v1/catalogue/products?limit=1&sort=price_asc"); expect(response.status()).toBe(200); expect(response.headers()["cache-control"]).toBe("no-store");
  const first = (await response.json()).data; expect(first.items).toHaveLength(1); expect(first.nextCursor).toBeTruthy();
  const next = await request.get(`/api/v1/catalogue/products?limit=1&sort=price_asc&cursor=${encodeURIComponent(first.nextCursor)}`); expect(next.status()).toBe(200); expect((await next.json()).data.items[0].id).not.toBe(first.items[0].id);
  expect((await request.get(`/api/v1/catalogue/products?limit=1&sort=price_desc&cursor=${encodeURIComponent(first.nextCursor)}`)).status()).toBe(400);
  for (const query of ["q=a&q=b", "state=draft", "limit=51", "minPriceVnd=100&maxPriceVnd=1"]) expect((await request.get(`/api/v1/catalogue/products?${query}`)).status()).toBeGreaterThanOrEqual(400);
  const p = await request.get(`/api/v1/catalogue/products/${linen}`); expect(p.status()).toBe(200); expect(JSON.stringify(await p.json())).not.toMatch(/rightsRef|sourceRef|currentPriceVnd|lastOperationId/);
  const avail = await request.get("/api/v1/catalogue/skus/300000000000000000000001/availability"); expect((await avail.json()).data).toMatchObject({ availability: "unknown", reservationCreated: "none" });
  expect((await request.get("/api/v1/catalogue/products/200000000000000000000099")).status()).toBe(404);
});
test("Customer searches and filters from the UI with persistent URL and honest empty state", async ({ page }) => {
  await page.goto("/san-pham"); await expect(page.getByRole("heading", { name: "Những điều vừa đủ." })).toBeVisible();
  await page.getByLabel("Tìm sản phẩm").fill("linen"); await page.getByRole("button", { name: "Áp dụng" }).click(); await expect(page).toHaveURL(/q=linen/); await expect(page.getByRole("heading", { name: "Sơ mi linen phom thoải mái" })).toBeVisible(); await expect(page.getByRole("heading", { name: "Áo thun cotton cổ tròn" })).toHaveCount(0);
  await page.getByLabel("Tìm sản phẩm").fill("khong-co-mau-nay"); await page.getByRole("button", { name: "Áp dụng" }).click(); await expect(page.getByRole("heading", { name: "Chưa tìm thấy mẫu phù hợp" })).toBeVisible();
});
test("detail selects only real SKU and rechecks availability without fake stock or cart", async ({ page }) => {
  await page.goto(`/san-pham/${linen}`); await expect(page.getByRole("heading", { name: "Sơ mi linen phom thoải mái" })).toBeVisible();
  await page.getByRole("button", { name: "M / CRM", exact: true }).click(); await expect(page.getByText("SIM-LIN-CRM-M", { exact: true })).toBeVisible(); await expect(page.getByText("Chưa xác định được tồn kho", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Kiểm tra lại tình trạng hàng" }).click(); await expect(page.getByRole("button", { name: "Kiểm tra lại tình trạng hàng" })).toBeEnabled();
  await page.locator("summary").click(); await expect(page.getByText("Bảng size của mẫu này đang được chuẩn bị.")).toBeVisible();
});
test("six-role catalogue routes and field projections are enforced on the server", async ({ playwright }) => {
  const guest = await playwright.request.newContext({ baseURL: origin }); expect((await guest.get("/api/v1/ops/catalogue/products")).status()).toBe(401); await guest.dispose();
  for (const role of ["Admin", "Store Manager", "Warehouse Staff", "Sales Staff", "Customer"]) {
    const request = await playwright.request.newContext({ baseURL: origin }); await login(request, role); const res = await request.get("/api/v1/ops/catalogue/products"); expect(res.status()).toBe(["Store Manager", "Warehouse Staff"].includes(role) ? 200 : 403);
    if (role === "Warehouse Staff") expect(JSON.stringify(await res.json())).not.toMatch(/currentPriceVnd|rightsRef|459000/);
    await request.dispose();
  }
});
test("catalogue writes reject CSRF, missing precondition and changed intent; operation lookup recovers", async ({ request }) => {
  await login(request, "Store Manager"); const h = { ...headers, "Idempotency-Key": crypto.randomUUID() };
  const input = { name: "Mẫu HTTP mô phỏng", slug: "mau-http", categoryIds: ["100000000000000000000001"], description: "Mô phỏng", reason: "Kiểm thử HTTP" };
  expect((await request.post("/api/v1/ops/products", { data: input })).status()).toBe(403);
  const created = await request.post("/api/v1/ops/products", { headers: h, data: input }); expect(created.status()).toBe(200); const operation = (await created.json()).data; const id = operation.result.id;
  expect((await request.get(`/api/v1/catalogue/products/${id}`)).status()).toBe(404);
  expect((await request.post("/api/v1/ops/products", { headers: h, data: input })).status()).toBe(200);
  expect((await request.post("/api/v1/ops/products", { headers: h, data: { ...input, name: "Khác" } })).status()).toBe(409);
  expect((await request.get(`/api/v1/ops/operations/${operation.id}`)).status()).toBe(200);
  const update = { name: input.name, categoryIds: input.categoryIds, description: input.description, reason: input.reason };
  expect((await request.patch(`/api/v1/ops/products/${id}`, { headers: { ...h, "Idempotency-Key": crypto.randomUUID() }, data: update })).status()).toBe(428);
  expect((await request.post(`/api/v1/ops/products/${id}/publish`, { headers: { ...h, "If-Match": '"v1"', "Idempotency-Key": crypto.randomUUID() }, data: { reason: "Test" } })).status()).toBe(422);
});
test("Manager creates a draft through the workspace and Warehouse submits a proposal", async ({ page }) => {
  await login(page.request, "Store Manager"); await page.goto("/van-hanh/san-pham"); await expect(page.getByRole("heading", { name: "Sản phẩm & biến thể", exact: true })).toBeVisible();
  await page.getByLabel("Tên sản phẩm", { exact: true }).fill("Sơ mi giao diện mô phỏng"); await page.getByLabel("Đường dẫn (chữ thường, số và dấu gạch ngang)").fill("so-mi-ui"); await page.getByRole("checkbox", { name: "Sơ mi", exact: true }).check(); await page.getByLabel("Mô tả", { exact: true }).fill("Dữ liệu mô phỏng tạo từ UI"); await page.getByLabel("Lý do / căn cứ thay đổi").fill("Kiểm thử UI"); await page.getByRole("button", { name: "Lưu thao tác" }).click(); await expect(page.getByRole("status")).toContainText("Đã lưu"); await expect(page.getByRole("option", { name: "Sơ mi giao diện mô phỏng — draft" })).toHaveCount(1);
  await login(page.request, "Warehouse Staff"); await page.goto("/van-hanh/san-pham"); await page.getByLabel("Tên đề xuất", { exact: true }).fill("Mẫu kho đề xuất"); await page.getByLabel("Lý do / căn cứ thay đổi").fill("Mô phỏng kho đề xuất"); await page.getByRole("button", { name: "Lưu thao tác" }).click(); await expect(page.getByRole("status")).toContainText("Đã lưu"); await expect(page.getByLabel("Thao tác")).toHaveValue("proposal");
});
test("Manager prepares SKU, media and size guide then publishes and archives through the UI", async ({ page }) => {
  await login(page.request, "Store Manager");
  // Exercise edits beyond the first page; refresh must retain the selected product.
  for (let n = 0; n < 20; n++) { const res = await page.request.post("/api/v1/ops/products", { headers: { ...headers, "Idempotency-Key": crypto.randomUUID() }, data: { name: `Mẫu phân trang ${n}`, slug: `pagination-${n}`, categoryIds: ["100000000000000000000001"], description: "Mô phỏng", reason: "Kiểm thử phân trang" } }); expect(res.status()).toBe(200); }
  const response = await page.request.post("/api/v1/ops/products", { headers: { ...headers, "Idempotency-Key": crypto.randomUUID() }, data: { name: "Sơ mi luồng công bố", slug: "so-mi-publish-ui", categoryIds: ["100000000000000000000001"], description: "Sơ mi linen mô phỏng", reason: "Kiểm thử luồng UI" } });
  expect(response.status()).toBe(200); const id = (await response.json()).data.result.id;
  await page.goto("/van-hanh/san-pham"); await page.getByRole("button", { name: "Tải thêm sản phẩm", exact: true }).click(); await page.getByRole("combobox", { name: "Sản phẩm", exact: true }).selectOption(id);
  const choose = async (tab: string) => { await page.getByRole("combobox", { name: "Thao tác", exact: true }).selectOption(tab); };
  const save = async () => { await page.getByLabel("Lý do / căn cứ thay đổi").fill("Mô phỏng kiểm thử luồng catalogue"); const responsePromise = page.waitForResponse(r => r.url().includes("/api/v1/ops/") && ["POST", "PATCH", "PUT"].includes(r.request().method())); await page.getByRole("button", { name: "Lưu thao tác" }).click(); const response = await responsePromise; expect(response.status(), await response.text()).toBe(200); await expect(page.getByRole("status")).toContainText("Đã lưu"); await expect(page.getByRole("button", { name: "Lưu thao tác" })).toBeEnabled(); };
  await choose("sku"); await page.getByLabel("Mã SKU (chữ HOA, số, gạch ngang)").fill("SIM-UI-CRM-M"); await page.getByLabel("Mã size", { exact: true }).fill("M"); await page.getByLabel("Mã màu", { exact: true }).fill("CRM"); await page.getByLabel("Giá mô phỏng (VNĐ, số nguyên)").fill("459000"); await save();
  await page.getByRole("combobox", { name: "Biến thể", exact: true }).selectOption({ label: "SIM-UI-CRM-M" }); await page.getByRole("combobox", { name: "Trạng thái bán", exact: true }).selectOption("active"); await save();
  await choose("media"); await page.getByLabel("Mô tả ảnh đúng sản phẩm").fill("Sơ mi linen kem — AI mô phỏng"); await save();
  await choose("guide"); await page.getByLabel(/Số đo: mỗi dòng/).fill("M; Vòng ngực; 96"); await page.getByLabel("Cách đo và ghi chú mô phỏng").fill("Đo phẳng — thông số mô phỏng học tập"); await page.getByLabel("Nguồn / phiên bản bảng đo mô phỏng").fill("SIM-P09-03:UI-guide-v1"); await save();
  await choose("publish"); page.once("dialog", dialog => dialog.accept()); await save();
  await page.goto(`/san-pham/${id}`); await expect(page.getByRole("heading", { name: "Sơ mi luồng công bố" })).toBeVisible(); await page.locator("summary").click(); await expect(page.getByRole("cell", { name: "96 cm", exact: true })).toBeVisible();
  fs.mkdirSync(evidence, { recursive: true }); await page.screenshot({ path: `${evidence}/published-guide-1440.png`, fullPage: true });
  await page.goto("/van-hanh/san-pham"); await page.getByRole("button", { name: "Tải thêm sản phẩm", exact: true }).click(); await page.getByRole("combobox", { name: "Sản phẩm", exact: true }).selectOption(id); await choose("retire"); page.once("dialog", dialog => dialog.accept()); await save();
  expect((await page.request.get(`/api/v1/catalogue/products/${id}`)).status()).toBe(404);
  await choose("publication"); await page.getByRole("combobox", { name: "Trang thông tin", exact: true }).selectOption("about"); await page.getByLabel("Tiêu đề nội dung", { exact: true }).fill("MODEVA — dự án mô phỏng"); await page.getByLabel("Nội dung mô phỏng", { exact: true }).fill("Portfolio học tập Dev và BA. Không mở bán."); await page.getByLabel("Nguồn / phiên bản nội dung mô phỏng", { exact: true }).fill("SIM-P09-03:UI-publication-v1"); page.once("dialog", dialog => dialog.accept()); await save();
  await page.goto("/thong-tin/about"); await expect(page.getByRole("heading", { name: "MODEVA — dự án mô phỏng" })).toBeVisible();

});
test("catalogue, detail and Manager workspace render on mobile and desktop without overflow", async ({ page }) => {
  fs.mkdirSync(evidence, { recursive: true }); const errors: string[] = []; page.on("pageerror", e => errors.push(e.message));
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const [route, name, heading] of [["/san-pham", "catalogue", "Những điều vừa đủ."], [`/san-pham/${linen}`, "product", "Sơ mi linen phom thoải mái"]]) {
      await page.goto(route); await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible(); await page.evaluate(() => document.fonts.ready);
      await expect.poll(() => page.locator("img").evaluateAll(images => images.every(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); if ([390, 1440].includes(width)) await page.screenshot({ path: `${evidence}/${name}-${width}.png`, fullPage: true });
    }
  }
  await login(page.request, "Store Manager");
  for (const width of [390, 1440]) { await page.setViewportSize({ width, height: 1000 }); await page.goto("/van-hanh/san-pham"); await expect(page.getByRole("heading", { name: "Cập nhật catalogue" })).toBeVisible(); expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); await page.screenshot({ path: `${evidence}/catalogue-workspace-${width}.png`, fullPage: true }); }
  expect(errors).toEqual([]);
});
