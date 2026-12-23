import { expect, test } from "@playwright/test";
import { registerCustomer } from "../../database/account-auth";
import { ownedDatabase } from "./owned-database";

const origin = "http://127.0.0.1:3200";
const headers = { Origin: origin, "X-Modeva-Intent": "web", "Content-Type": "application/json" };
const valid = { loginEmail: "policy@modeva.test", password: "Abcdefghijklmno", confirmPassword: "Abcdefghijklmno", displayName: "Khách kiểm thử chính sách" };
test.beforeEach(async () => { await ownedDatabase(db => db.collection("auditLogs").deleteMany({ subjectType: "auth_bucket" })); });

test("registration shows accessible field errors without submitting or truncating passwords on desktop and mobile", async ({ page }) => {
  let requests = 0;
  page.on("request", request => { if (request.method() === "POST" && request.url().endsWith("/auth/registrations")) requests++; });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 }); await page.goto("/dang-ky");
    await page.getByRole("button", { name: "Tạo tài khoản", exact: true }).click();
    await expect(page.getByLabel("Họ và tên", { exact: true })).toBeFocused();
    await expect(page.locator("#loginEmail-error")).toContainText("Vui lòng nhập email");
    await page.getByLabel("Họ và tên", { exact: true }).fill(valid.displayName);
    await page.getByLabel("Email", { exact: true }).fill("tên+ban@example.com");
    await page.getByLabel("Mật khẩu", { exact: true }).fill("A".repeat(129));
    await expect(page.getByLabel("Mật khẩu", { exact: true })).toHaveValue("A".repeat(129));
    await page.getByLabel("Xác nhận mật khẩu", { exact: true }).fill(valid.password);
    await page.getByRole("button", { name: "Tạo tài khoản", exact: true }).click();
    await expect(page.getByLabel("Email", { exact: true })).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#password-error")).toContainText("15 đến 128");
    await expect(page.locator("#confirmPassword-error")).toContainText("không khớp");
    for (const password of ["abcdefghijklmno", "Abcdefghijklmn!", "Abcdefghijklmn ", "Abcdefghijklmnế"]) {
      await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
      await page.getByRole("button", { name: "Tạo tài khoản", exact: true }).click();
      await expect(page.getByLabel("Mật khẩu", { exact: true })).toHaveAttribute("aria-invalid", "true");
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  expect(requests).toBe(0);
});

test("registration API rejects invalid credentials and confirmation before throttling or any account writes", async ({ request }) => {
  const counts = () => ownedDatabase(async db => Promise.all([db.collection("users").countDocuments(), db.collection("customers").countDocuments(), db.collection("sessions").countDocuments(), db.collection("auditLogs").countDocuments({ action: "auth.register" }), db.collection("auditLogs").countDocuments({ subjectType: "auth_bucket" })]));
  const before = await counts();
  const cases: { data: object; field: string }[] = [
    ...["", "missing.at.example.com", "a@@example.com", "a b@example.com", "a+tag@example.com", "a_b@example.com", "tên@example.com", "đ@example.com", ".a@example.com", "a..b@example.com", "a@exam-ple.com"].map(loginEmail => ({ data: { ...valid, loginEmail }, field: "loginEmail" })),
    ...["", "A".repeat(14), "A".repeat(129), "abcdefghijklmno", "123456789012345", "Abcdefghijklm!1", "Abcdefghijklm n", "AbcdefghijklmnĐ"].map(password => ({ data: { ...valid, password, confirmPassword: password }, field: "password" })),
    { data: { loginEmail: valid.loginEmail, password: valid.password, displayName: valid.displayName }, field: "confirmPassword" },
    { data: { ...valid, confirmPassword: "" }, field: "confirmPassword" },
    { data: { ...valid, confirmPassword: valid.password + " " }, field: "confirmPassword" },
  ];
  for (const item of cases) {
    const result = await request.post("/api/v1/auth/registrations", { headers, data: item.data });
    expect(result.status()).toBe(422);
    const body = await result.json(); expect(body.error.fields).toEqual(expect.arrayContaining([expect.objectContaining({ field: item.field, message: expect.any(String) })]));
    expect(JSON.stringify(body)).not.toContain(valid.password);
    expect(result.headers()["set-cookie"]).toBeUndefined();
  }
  expect(await counts()).toEqual(before);
});

test("registration boundaries normalize email, reject duplicate changes, and isolate authenticated customers", async ({ playwright }) => {
  const first = await playwright.request.newContext({ baseURL: origin });
  const second = await playwright.request.newContext({ baseURL: origin });
  try {
    for (const [context, loginEmail, password] of [[first, "policy.min@modeva.test", "A".repeat(15)], [second, "policy.max@modeva.test", "B".repeat(128)]] as const) {
      const result = await context.post("/api/v1/auth/registrations", { headers, data: { ...valid, loginEmail: `  ${loginEmail.toUpperCase()}  `, password, confirmPassword: password } });
      expect(result.status()).toBe(202); expect(result.headers()["set-cookie"]).toBeUndefined();
      expect((await context.get("/api/v1/me/account")).status()).toBe(401);
      const login = await context.post("/api/v1/auth/session", { headers, data: { loginEmail: ` ${loginEmail.toUpperCase()} `, password } });
      expect(login.status()).toBe(200); expect((await login.json()).data.displayLogin).toBe(loginEmail);
    }
    const one = (await (await first.get("/api/v1/me/profile")).json()).data;
    const two = (await (await second.get("/api/v1/me/profile")).json()).data;
    expect(one.id).not.toBe(two.id); expect(one.contact.email).toBe("policy.min@modeva.test"); expect(two.contact.email).toBe("policy.max@modeva.test");
    expect(one.identityState).toBe("unverified");
    expect((await first.get(`/api/v1/ops/customers/${two.id}`)).status()).toBe(403);
    const duplicate = await first.post("/api/v1/auth/registrations", { headers, data: { ...valid, loginEmail: " POLICY.MIN@MODEVA.TEST " } });
    expect(duplicate.status()).toBe(409); expect((await duplicate.json()).error.fields[0].field).toBe("loginEmail");
    const wrong = await first.post("/api/v1/auth/session", { headers, data: { loginEmail: "policy.min@modeva.test", password: valid.password } });
    expect(wrong.status()).toBe(401); expect((await wrong.json()).error.message).toBe("Email hoặc mật khẩu không đúng");
    const again = await first.post("/api/v1/auth/session", { headers, data: { loginEmail: "policy.min@modeva.test", password: "A".repeat(15) } }); expect(again.status()).toBe(200);
    await ownedDatabase(async db => {
      const user = await db.collection("users").findOne({ loginKey: "policy.min@modeva.test" });
      expect(user?.authHandle).toMatch(/^\$argon2id\$/); expect(user).not.toHaveProperty("password"); expect(user).not.toHaveProperty("confirmPassword");
      expect(await db.collection("users").countDocuments({ loginKey: "policy.min@modeva.test" })).toBe(1);
    });
    expect((await first.post("/api/v1/auth/session/logout", { headers, data: {} })).status()).toBe(204);
    expect((await first.get("/api/v1/me/account")).status()).toBe(401);
    expect((await second.get("/api/v1/me/account")).status()).toBe(200);
  } finally { await first.dispose(); await second.dispose(); }
});

test("legacy credentials remain exact while registration supports paste, managers and independent visibility controls", async ({ page, context, request }) => {
  const legacy = { loginEmail: "legacy+tag@modeva.test", password: "  mật khẩu cũ! 2026  ", displayName: "Tài khoản cũ kiểm thử" };
  // Trusted fixture creation models an existing account; public registration has
  // separate validation. The helper forbids nonlocal and unowned databases.
  await ownedDatabase((db, client) => registerCustomer(client, db, legacy));
  await page.goto("/dang-nhap"); await page.getByLabel("Email", { exact: true }).fill(" LEGACY+TAG@MODEVA.TEST ");
  await page.getByLabel("Mật khẩu", { exact: true }).fill(legacy.password);
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click(); await expect(page).toHaveURL(/\/tai-khoan$/);
  await page.reload(); await expect(page).toHaveURL(/\/tai-khoan$/);
  await page.getByRole("button", { name: "Đăng xuất", exact: true }).click(); await expect(page).toHaveURL(/\/dang-nhap(?:\?|$)/);
  const altered = await request.post("/api/v1/auth/session", { headers, data: { loginEmail: legacy.loginEmail, password: legacy.password.trim() } });
  expect(altered.status()).toBe(401); expect((await altered.json()).error.message).toBe("Email hoặc mật khẩu không đúng");
  await page.goto("/dang-ky"); await page.getByLabel("Họ và tên", { exact: true }).fill(valid.displayName);
  await page.getByLabel("Email", { exact: true }).fill("ui.policy@modeva.test");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.evaluate(password => navigator.clipboard.writeText(password), valid.password);
  const password = page.getByLabel("Mật khẩu", { exact: true }), confirm = page.getByLabel("Xác nhận mật khẩu", { exact: true });
  await password.focus(); await page.keyboard.press("ControlOrMeta+V"); await expect(password).toHaveValue(valid.password);
  await expect(password).toHaveAttribute("autocomplete", "new-password"); await expect(confirm).toHaveAttribute("autocomplete", "new-password");
  await confirm.fill(valid.password);
  await page.getByRole("button", { name: "Hiện mật khẩu", exact: true }).click(); await expect(password).toHaveAttribute("type", "text"); await expect(confirm).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Hiện xác nhận mật khẩu", exact: true }).click(); await expect(confirm).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Ẩn mật khẩu", exact: true }).click(); await expect(password).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Tạo tài khoản", exact: true }).click(); await expect(page.getByRole("heading", { name: "Đăng ký thành công." })).toBeVisible();
  await expect(page.getByText(/Email của bạn chưa được xác minh/)).toBeVisible();
  const duplicate = await request.post("/api/v1/auth/registrations", { headers, data: { ...valid, loginEmail: "UI.POLICY@MODEVA.TEST" } }); expect(duplicate.status()).toBe(409);
  await page.goto("/dang-ky"); await page.getByLabel("Họ và tên", { exact: true }).fill(valid.displayName); await page.getByLabel("Email", { exact: true }).fill("ui.policy@modeva.test"); await page.getByLabel("Mật khẩu", { exact: true }).fill(valid.password); await page.getByLabel("Xác nhận mật khẩu", { exact: true }).fill(valid.password);
  await page.getByRole("button", { name: "Tạo tài khoản", exact: true }).click(); await expect(page.locator("#loginEmail-error")).toContainText("Email này đã được đăng ký"); await expect(page.getByLabel("Email", { exact: true })).toBeFocused();
});
