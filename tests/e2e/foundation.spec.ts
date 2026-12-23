import { execFileSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import fs from "node:fs";
import { expect, test } from "@playwright/test";
const evidence = process.env.MODEVA_FOUNDATION_EVIDENCE ?? "docs/09-development/evidence/p09-01";

test("home reads the seeded catalogue, navigation and disclosure work", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Đơn giản tinh tế, chuẩn gu mỗi ngày." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sơ mi linen phom thoải mái" })).toBeVisible();
  await expect(page.getByText(/459\.000/)).toBeVisible();
  await page.getByRole("link", { name: "Mua sắm ngay" }).click();
  await expect(page).toHaveURL(/\/dang-nhap\?/); expect(new URL(page.url()).searchParams.get("next")).toBe("/san-pham");
  await page.goto("/#bo-suu-tap");
  await expect(page).toHaveURL(/#bo-suu-tap$/);
  const details = page.locator("details").first();
  await details.locator("summary").click();
  await expect(details).toHaveAttribute("open", "");
  await expect(details.getByText(/Sản phẩm và mức giá mô phỏng/)).toBeVisible();
  const ready = await request.get("/api/health/ready");
  expect(ready.status()).toBe(200);
  expect(ready.headers()["cache-control"]).toBe("no-store");
  const json = await ready.json();
  expect(json).toMatchObject({ status: "ready", simulation: true });
  expect(JSON.stringify(json)).not.toMatch(/mongodb:\/\/|modeva_demo|policyBindings|lookupVerifier/);
  expect((await request.post("/api/health/ready")).status()).toBe(405);
  expect(errors).toEqual([]);
});

test("desktop and mobile layout preserve the design system", async ({ page }) => {
  await mkdir(evidence, { recursive: true });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Sơ mi linen phom thoải mái" })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await expect.poll(() => page.locator("img").evaluateAll((images) => images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    if (width === 390 || width === 1440) await page.screenshot({ path: `${evidence}/home-${width}.png`, fullPage: true });
  }
});

test("status page queries the API and keyboard navigation has a visible skip link", async ({ page }) => {
  await page.goto("/trang-thai");
  await expect(page).toHaveURL(/\/dang-nhap\?/);
  expect(new URL(page.url()).searchParams.get("next")).toBe("/trang-thai");
  const customer = JSON.parse(fs.readFileSync(".credentials/foundation-e2e.json", "utf8")).accounts.find((account: { role: string }) => account.role === "Customer");
  await page.getByLabel("Email", { exact: true }).fill(customer.email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(customer.password);
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(page).toHaveURL(/\/trang-thai$/);
  await expect(page.getByRole("heading", { name: "Nền tảng đã kết nối" })).toBeVisible();
  await page.getByRole("button", { name: "Kiểm tra lại" }).click();
  await expect(page.getByRole("heading", { name: "Nền tảng đã kết nối" })).toBeVisible();
  await page.screenshot({ path: `${evidence}/status-ready.png`, fullPage: true });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Đến nội dung chính" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#noi-dung$/);
  await page.goto("/duong-dan-khong-ton-tai");
  await expect(page.getByRole("heading", { name: "Một lối rẽ khác." })).toBeVisible();
  await page.getByRole("link", { name: "Về trang chủ", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Đơn giản tinh tế, chuẩn gu mỗi ngày." })).toBeVisible();
});

test("real database outage returns503 without fake catalogue; recovery succeeds", async ({ page, request }) => {
  test.setTimeout(90000);
  try {
    execFileSync("docker", ["compose", "stop", "mongo"], { stdio: "pipe" });
    await expect.poll(async () => (await request.get("/api/health/ready")).status(), { timeout: 20000 }).toBe(503);
    expect((await request.get("/api/health/live")).status()).toBe(200);
    await page.goto("/trang-thai");
    await expect(page).toHaveURL(/\/dang-nhap\?/); expect(new URL(page.url()).searchParams.get("next")).toBe("/trang-thai");
    await page.screenshot({ path: `${evidence}/status-unavailable.png`, fullPage: true });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Chưa tải được bộ sưu tập" })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole("heading", { name: "Sơ mi linen phom thoải mái" })).toHaveCount(0);
    await page.goto("/thong-tin/returns");
    await expect(page.getByRole("heading", { name: "Chưa tải được bản thông tin hiện hành", exact: true })).toBeVisible();
    await expect(page.locator(".information-article")).not.toContainText("30 ngày");
  } finally {
    execFileSync("node", ["scripts/db-up.mjs"], { stdio: "pipe", timeout: 60000 });
  }
  await expect.poll(async () => (await request.get("/api/health/ready")).status(), { timeout: 20000 }).toBe(200);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Sơ mi linen phom thoải mái" })).toBeVisible();
  await page.goto("/thong-tin/returns");
  await expect(page.locator(".information-article")).toContainText("30 ngày kể từ ngày nhận hàng");
});
