import fs from "node:fs";
import { randomBytes } from "node:crypto";
import { expect, test, type Page, type APIRequestContext } from "@playwright/test";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";

const origin = "http://127.0.0.1:3200";
const headers = { Origin: origin, "X-Modeva-Intent": "web", "Content-Type": "application/json" };
const evidence = process.env.MODEVA_ACCOUNT_EVIDENCE ?? "docs/09-development/evidence/p09-02";
function credential(role: string): { email: string; password: string } { return JSON.parse(fs.readFileSync(".credentials/p09-02.e2e.json", "utf8")).accounts.find((a: { role: string }) => a.role === role); }
async function login(request: APIRequestContext, role: string) {
  const c = credential(role); const response = await request.post("/api/v1/auth/session", { headers, data: { loginEmail: c.email, password: c.password } });
  expect(response.status()).toBe(200); return (await response.json()).data;
}
async function uiLogin(page: Page, role: string) {
  const c = credential(role); await page.goto("/dang-nhap");
  await page.getByLabel("Email", { exact: true }).fill(c.email); await page.getByLabel("Mật khẩu", { exact: true }).fill(c.password);
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click(); await expect(page).toHaveURL(role === "Customer" ? /\/tai-khoan$/ : /\/van-hanh$/);
}
async function ownTestDatabase(action: (db: import("mongodb").Db) => Promise<void>) {
  loadLocalEnvironment(); const name = process.env.MODEVA_AUTH_TEST_DB;
  expect(name).toMatch(/^modeva_test_[a-f0-9]{16}$/);
  const receipt = JSON.parse(fs.readFileSync(".credentials/p09-02.e2e.json", "utf8")); expect(receipt.database).toBe(name);
  const env = assertLocalDemoSetup({ ...process.env, NODE_ENV: "test", MONGODB_DB: name }); const client = createDatabaseClient(env.uri);
  try { await client.connect(); await action(client.db(name)); } finally { await client.close(); }
}
test("Guest is redirected and unsafe/malformed requests are rejected before side effects", async ({ page, request }) => {
  await page.goto("/tai-khoan"); await expect(page).toHaveURL(/\/dang-nhap(?:\?|$)/);
  expect((await request.get("/api/v1/me/account")).status()).toBe(401);
  const password = "A" + randomBytes(24).toString("hex");
  const input = { loginEmail: "new@modeva.test", password, confirmPassword: password, displayName: "Mô phỏng" };
  expect((await request.post("/api/v1/auth/registrations", { data: input })).status()).toBe(403);
  expect((await request.post("/api/v1/auth/registrations", { headers: { ...headers, Origin: "https://other.example" }, data: input })).status()).toBe(403);
  expect((await request.post("/api/v1/auth/registrations", { headers: { ...headers, "Sec-Fetch-Site": "cross-site" }, data: input })).status()).toBe(403);
  expect((await request.post("/api/v1/auth/registrations", { headers, data: '{"loginEmail":"a@b.test","loginEmail":"b@b.test"}' })).status()).toBe(400);
  expect((await request.post("/api/v1/auth/registrations", { headers, data: { ...input, role: "Admin" } })).status()).toBe(422);
  expect((await request.post("/api/v1/auth/registrations", { headers: { ...headers, "Content-Type": "text/plain" }, data: "{}" })).status()).toBe(415);
  expect((await request.post("/api/v1/auth/registrations", { headers, data: " ".repeat(17000) })).status()).toBe(413);
  expect((await request.post("/api/v1/auth/registrations?unexpected=1", { headers, data: input })).status()).toBe(400);
});
test("registration rejects duplicates, has no automatic session, and the form works with keyboard", async ({ page, request }) => {
  const password = "A" + randomBytes(24).toString("hex");
  await page.goto("/dang-ky"); await page.getByLabel("Họ và tên", { exact: true }).fill("Khách mới (mô phỏng)");
  await page.getByLabel("Email", { exact: true }).fill("registered@modeva.test"); await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByLabel("Xác nhận mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Tạo tài khoản", exact: true }).click(); await expect(page.getByRole("heading", { name: "Đăng ký thành công." })).toBeVisible();
  expect((await page.context().cookies()).some(c => c.name.includes("session"))).toBe(false);
  const c = credential("Customer"); const result = await request.post("/api/v1/auth/registrations", { headers, data: { loginEmail: c.email, password, confirmPassword: password, displayName: "Duplicate" } });
  expect(result.status()).toBe(409); expect((await result.json()).error.fields).toContainEqual({ field: "loginEmail", code: "DUPLICATE", message: "Email này đã được đăng ký. Vui lòng đăng nhập." }); expect(result.headers()["set-cookie"]).toBeUndefined();
  await page.goto("/dang-nhap"); await page.keyboard.press("Tab"); await expect(page.getByRole("link", { name: "Đến nội dung chính" })).toBeFocused();
});
test("Customer edits own contact and addresses; logout revokes captured session", async ({ page, request }) => {
  const errors: string[] = []; page.on("pageerror", e => errors.push(e.message));
  await uiLogin(page, "Customer"); const cookies = await page.context().cookies(); const sessionCookie = cookies.find(c => c.name === "modeva_session_dev")!;
  expect(sessionCookie).toMatchObject({ httpOnly: true, sameSite: "Lax", path: "/", secure: false });
  const profile = page.getByRole("form", { name: "Thông tin cá nhân", exact: true });
  await profile.getByLabel("Họ và tên", { exact: true }).fill("Minh Anh demo cập nhật"); await profile.getByRole("button", { name: "Lưu thông tin", exact: true }).click(); await expect(profile.getByRole("status")).toContainText("Đã lưu");
  const address = page.getByRole("form", { name: "Sổ địa chỉ", exact: true }); await address.getByRole("button", { name: "Thêm địa chỉ", exact: true }).click();
  await address.getByLabel("Địa chỉ nhận hàng", { exact: true }).fill("Địa chỉ mô phỏng tại TP.HCM"); await address.getByRole("button", { name: "Lưu sổ địa chỉ" }).click(); await expect(address.getByRole("status")).toContainText("Đã lưu");
  await page.reload(); await expect(page.getByRole("textbox", { name: "Địa chỉ nhận hàng", exact: true })).toHaveValue("Địa chỉ mô phỏng tại TP.HCM");
  await page.getByRole("button", { name: "Đăng xuất", exact: true }).click(); await expect(page).toHaveURL(/\/dang-nhap(?:\?|$)/);
  expect((await request.get("/api/v1/me/account", { headers: { Cookie: `${sessionCookie.name}=${sessionCookie.value}` } })).status()).toBe(401); expect(errors).toEqual([]);
});
test("all five authenticated roles enforce server routes; Guest remains without a role grant", async ({ playwright }) => {
  for (const role of ["Admin", "Store Manager", "Sales Staff", "Warehouse Staff", "Customer"]) {
    const request = await playwright.request.newContext({ baseURL: origin });
    const account = await login(request, role); expect(account.roles).toEqual([role]);
    expect((await request.get("/api/v1/ops/staff")).status()).toBe(role === "Admin" ? 200 : 403);
    expect((await request.get("/api/v1/ops/customers")).status()).toBe(["Store Manager", "Sales Staff"].includes(role) ? 200 : 403);
    const profile = await request.get("/api/v1/me/profile"); expect(profile.status()).toBe(role === "Customer" ? 200 : 403);
    const self = await request.get("/api/v1/me/account"); expect(self.headers()["cache-control"]).toBe("no-store");
    expect(await self.text()).not.toMatch(/authHandle|personKey|lookupVerifier|sessionRef|identityEvidenceRef/);
    await request.dispose();
  }
});
test("profile HTTP preconditions, duplicate intent replay, address validation and object isolation", async ({ request }) => {
  await login(request, "Customer"); const get = await request.get("/api/v1/me/profile"); const profile = (await get.json()).data;
  const input = { contact: { name: "Minh Anh HTTP mô phỏng", email: null, phone: null } };
  const key = randomBytes(12).toString("hex"); const h = { ...headers, "Idempotency-Key": key, "If-Match": get.headers().etag };
  expect((await request.patch("/api/v1/me/profile", { headers: { ...headers, "Idempotency-Key": key }, data: input })).status()).toBe(428);
  const first = await request.patch("/api/v1/me/profile", { headers: h, data: input }); expect(first.status()).toBe(200); const result = await first.json();
  const replay = await request.patch("/api/v1/me/profile", { headers: h, data: input }); expect((await replay.json()).data).toEqual(result.data);
  expect((await request.patch("/api/v1/me/profile", { headers: h, data: { contact: { ...input.contact, name: "Khác" } } })).status()).toBe(409);
  expect((await request.patch("/api/v1/me/profile", { headers: { ...h, "Idempotency-Key": randomBytes(12).toString("hex") }, data: input })).status()).toBe(412);
  const a = { addressKey: "home", recipient: input.contact, addressText: "Mô phỏng", isDefault: true };
  expect((await request.put("/api/v1/me/addresses", { headers: { ...h, "Idempotency-Key": randomBytes(12).toString("hex") }, data: { addresses: [a, a] } })).status()).toBe(422);
  expect((await request.get(`/api/v1/ops/customers/${profile.id}`)).status()).toBe(403);
});
test("Sales sees only assigned contacts; reassignment revokes object access and replay", async ({ page, request }) => {
  await uiLogin(page, "Sales Staff"); await page.getByRole("link", { name: "Khách được giao", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Ngọc Trâm (mô phỏng)", exact: true })).toBeVisible(); await expect(page.getByText("Hoàng Nam (mô phỏng)", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Cập nhật liên hệ", exact: true }).click();
  const form = page.getByRole("form", { name: "Cập nhật liên hệ khách" }); await form.getByLabel("Lý do thay đổi").fill("Khách mô phỏng xác nhận liên hệ");
  const submitted = page.waitForRequest(r => r.method() === "PATCH" && r.url().includes("/ops/customers/"));
  await form.getByRole("button", { name: "Lưu liên hệ" }).click(); const originalRequest = await submitted; await expect(form.getByRole("status")).toContainText("Đã lưu");
  const create = page.getByRole("form", { name: "Tạo hồ sơ từ yêu cầu" });
  await create.getByRole("combobox", { name: "Yêu cầu đang phụ trách", exact: true }).selectOption({ label: "Khánh Linh (mô phỏng)" });
  await create.getByLabel("Lý do tạo").fill("Tạo theo liên hệ mô phỏng được giao"); await create.getByRole("button", { name: "Tạo hồ sơ chưa xác minh" }).click();
  await expect(page.getByRole("heading", { name: "Khánh Linh (mô phỏng)", exact: true })).toBeVisible();
  await login(request, "Sales Staff");
  const list = (await (await request.get("/api/v1/ops/customers")).json()).data; expect(list.items).toHaveLength(2); const id = list.items.find((c: { contact: { name: string } }) => c.contact.name === "Ngọc Trâm (mô phỏng)").id;
  await ownTestDatabase(async db => { await db.collection("purchaseRequests").updateOne({ sourceRef: "SIM-P09-02:demo-work", customerId: new (await import("mongodb")).ObjectId(id) }, { $set: { assignedTo: null } }); });
  expect((await request.get(`/api/v1/ops/customers/${id}`)).status()).toBe(404); expect((await (await request.get("/api/v1/ops/customers")).json()).data.items.map((c: { id: string }) => c.id)).not.toContain(id);
  expect((await request.patch(`/api/v1/ops/customers/${id}`, { headers: { ...headers, "Idempotency-Key": originalRequest.headers()["idempotency-key"], "If-Match": originalRequest.headers()["if-match"] }, data: originalRequest.postData()! })).status()).toBe(404);
});
test("Admin creates locked staff, cannot activate missing identity, and cannot self-lock", async ({ page, request }) => {
  await uiLogin(page, "Admin"); await page.getByRole("link", { name: "Nhân viên", exact: true }).click();
  const form = page.getByRole("form", { name: "Tạo nhân viên", exact: true }); await form.getByLabel("Email đăng nhập").fill("pending-ui@modeva.test"); await form.getByLabel("Lý do tạo").fill("Bổ sung nhân viên mô phỏng"); await form.getByRole("button", { name: "Tạo tài khoản chờ thiết lập" }).click();
  await expect(page.getByRole("heading", { name: "pending-ui@modeva.test", exact: true })).toBeVisible();
  const admin = await login(request, "Admin"); const rows = (await (await request.get("/api/v1/ops/staff")).json()).data.items;
  const pending = rows.find((u: { loginKey: string }) => u.loginKey === "pending-ui@modeva.test"); expect(pending).toMatchObject({ state: "locked", roles: [], credentialReady: false, identityEvidencePresent: false });
  const h = { ...headers, "If-Match": `"v${pending.version}"`, "Idempotency-Key": randomBytes(12).toString("hex") };
  expect((await request.patch(`/api/v1/ops/staff/${pending.id}`, { headers: h, data: { state: "active", reason: "Chưa bootstrap" } })).status()).toBe(422);
  expect((await request.patch(`/api/v1/ops/staff/${admin.id}`, { headers: h, data: { state: "locked", reason: "Tự khóa" } })).status()).toBe(403);
});
test("grant editor changes a role and immediately revokes target's open session", async ({ page, playwright }) => {
  const target = await playwright.request.newContext({ baseURL: origin }); await login(target, "Warehouse Staff");
  await uiLogin(page, "Admin"); await page.getByRole("link", { name: "Phân quyền", exact: true }).click();
  const form = page.getByRole("form", { name: "Thay quyền nhân viên" }); await form.getByRole("combobox", { name: "Nhân viên", exact: true }).selectOption({ label: "warehouse@modeva.test" });
  await form.getByRole("button", { name: "Thêm vai trò", exact: true }).click(); await form.getByRole("combobox", { name: "Vai trò", exact: true }).selectOption("Warehouse Staff"); await form.getByRole("combobox", { name: "Hiệu lực", exact: true }).selectOption("active");
  await form.getByLabel("Lý do thay đổi").fill("Giữ vai trò kho mô phỏng, cập nhật phiên quyền"); await form.getByLabel("Tôi đã kiểm tra quyền và phạm vi trước khi thay thế.").check(); await form.getByRole("button", { name: "Lưu phân quyền" }).click(); await expect(form.getByRole("status")).toContainText("Đã lưu");
  expect((await target.get("/api/v1/me/account")).status()).toBe(401); await target.dispose();
});
test("durable login limits return 429 Retry-After without leaking unknown accounts", async ({ request }) => {
  for (let i = 0; i < 10; i++) expect((await request.post("/api/v1/auth/session", { headers, data: { loginEmail: "unknown-rate@modeva.test", password: randomBytes(24).toString("hex") } })).status()).toBe(401);
  const blocked = await request.post("/api/v1/auth/session", { headers, data: { loginEmail: "unknown-rate@modeva.test", password: randomBytes(24).toString("hex") } });
  expect(blocked.status()).toBe(429); expect(Number(blocked.headers()["retry-after"])).toBeGreaterThan(0);
});

test("account statistics are private, role-scoped and responsive", async ({ page }) => {
  await ownTestDatabase(async db => { await db.collection("auditLogs").deleteMany({ subjectType: "auth_bucket" }); });
  await page.goto("/van-hanh/tai-khoan"); await expect(page).toHaveURL(/\/dang-nhap(?:\?|$)/);
  await uiLogin(page, "Customer"); await page.goto("/van-hanh/tai-khoan");
  await expect(page.getByRole("heading", { name: "Chưa có quyền truy cập" })).toBeVisible();
  await uiLogin(page, "Admin"); await page.getByRole("link", { name: /Thống kê tài khoản/ }).click();
  await expect(page.getByRole("heading", { name: "Đăng ký & đăng nhập" })).toBeVisible();
  await expect(page.getByText("Tổng tài khoản khách hàng", { exact: true })).toBeVisible();
  await expect(page.getByText("Mật khẩu được băm an toàn và không hiển thị cho quản trị viên.")).toBeVisible();
  for (const width of [390, 1440]) { await page.setViewportSize({ width, height: 1000 }); expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true); }
  await page.reload(); await expect(page.getByRole("heading", { name: "Đăng ký & đăng nhập" })).toBeVisible();
});
test("responsive login, profile and workspace keep readable layouts and real screenshots", async ({ page }) => {
  fs.mkdirSync(evidence, { recursive: true });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 }); await page.goto("/dang-nhap"); await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    if (width === 390 || width === 1440) await page.screenshot({ path: `${evidence}/login-${width}.png`, fullPage: true });
  }
  // Clear only these test-owned auth buckets to isolate visual navigation from the previous limit test.
  await ownTestDatabase(async db => { await db.collection("auditLogs").deleteMany({ subjectType: "auth_bucket" }); });
  await uiLogin(page, "Customer");
  await expect(page.getByRole("form", { name: "Thông tin cá nhân", exact: true })).toBeVisible();
  for (const width of [390, 1440]) { await page.setViewportSize({ width, height: 1000 }); await page.evaluate(() => document.fonts.ready); expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true); await page.screenshot({ path: `${evidence}/profile-${width}.png`, fullPage: true }); }
  await uiLogin(page, "Admin"); await expect(page.getByRole("link", { name: "Quản lý quyền", exact: false })).toBeVisible(); await page.screenshot({ path: `${evidence}/workspace-1440.png`, fullPage: true });
  await page.goto("/van-hanh/nhan-vien"); await expect(page.getByRole("heading", { name: "Danh sách nhân viên", exact: true })).toBeVisible(); await page.screenshot({ path: `${evidence}/staff-1440.png`, fullPage: true });
  await page.goto("/van-hanh/phan-quyen"); await expect(page.getByRole("form", { name: "Thay quyền nhân viên" })).toBeVisible(); await page.setViewportSize({ width: 390, height: 1000 }); expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true); await page.screenshot({ path: `${evidence}/grants-390.png`, fullPage: true });
});
