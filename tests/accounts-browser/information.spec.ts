import fs from "node:fs";
import { expect, test } from "@playwright/test";

const evidence = process.env.MODEVA_CATALOGUE_EVIDENCE ?? "docs/09-development/evidence/p09-03";
const keys = ["about", "contact", "shopping", "shipping", "returns", "payment", "privacy"];

test("seven information pages are public, preserve approved exchange terms and describe actual shopping and payment limits", async ({ page, request }) => {
  await page.goto("/thong-tin");
  await expect(page.getByRole("heading", { name: "Thông tin & chính sách", exact: true })).toBeVisible();
  const cards = page.locator(".information-grid > a");
  await expect(cards).toHaveCount(7);
  expect(new Set(await cards.evaluateAll(links => links.map(link => link.getAttribute("href")))).size).toBe(7);
  for (const key of keys) {
    await page.goto(`/thong-tin/${key}`);
    await expect(page.locator(".information-heading h1")).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(`/thong-tin/${key}`);
    await expect(page.getByRole("navigation", { name: "Thông tin và chính sách MODEVA", exact: true }).locator('[aria-current="page"]')).toHaveAttribute("href", `/thong-tin/${key}`);
  }
  await page.goto("/thong-tin/returns");
  const content = page.locator(".information-article");
  await expect(content).toContainText("30 ngày kể từ ngày nhận hàng");
  await expect(content).toContainText("chưa mặc, chưa giặt và còn tem nhãn");
  await expect(content).toContainText("Có mã đơn");
  await expect(content).toContainText("Việc đổi phụ thuộc tồn kho");
  await expect(content).toContainText("MODEVA chịu phí đổi nếu giao sai hoặc sản phẩm bị lỗi");
  await expect(content).toContainText("Khách hàng chịu phí khi tự đổi size");
  await expect(page.locator(".information-actions").getByRole("link", { name: "Gọi 0989413460 trước khi gửi hàng", exact: true })).toHaveAttribute("href", "tel:+84989413460");
  await page.goto("/thong-tin/contact");
  await expect(page.locator(".information-article")).toContainText("33B Tân Trụ, phường Tân Sơn, Thành phố Hồ Chí Minh");
  await expect(page.locator(".information-article")).toContainText("7:00 – 22:00");
  await expect(page.locator(".information-article")).toContainText("6:30 – 23:00");
  await expect(page.locator(".information-actions").getByRole("link", { name: "Gửi email cho MODEVA", exact: true })).toHaveAttribute("href", "mailto:anhhung202008@gmail.com");
  await page.goto("/thong-tin/payment");
  await expect(page.locator(".information-article")).toContainText("chưa mở bán và không thu tiền thật");
  await expect(page.locator(".information-article")).toContainText("Chưa có cổng thanh toán thật");
  await expect(page.locator(".information-article")).toContainText("Không đổi tình huống hoặc tạo lần thanh toán mới");
  await page.goto("/thong-tin/privacy");
  await expect(page.locator(".information-article")).toContainText("Website chưa có chức năng tự xóa tài khoản hoặc tự xuất toàn bộ dữ liệu");
  for (const key of ["shopping", "payment", "privacy"]) expect((await request.get(`/api/v1/catalogue/policies/${key}`)).status()).toBe(404);
});

test("information navigation, anchors and guarded shopping links work across phone and desktop widths", async ({ page }) => {
  test.setTimeout(90000);fs.mkdirSync(evidence, { recursive: true });
  const errors: string[] = [];page.on("pageerror", error => errors.push(error.message));
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const [path, name] of [["/thong-tin", "information"], ["/thong-tin/returns", "exchange"], ["/thong-tin/privacy", "privacy"]]) {
      await page.goto(path);await expect(page.locator(".information-heading h1")).toBeVisible();await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      if ([390, 1440].includes(width) && name !== "privacy") await page.screenshot({ path: `${evidence}/${name}-${width}.png`, fullPage: true });
    }
  }
  await page.goto("/thong-tin/returns");
  await page.getByRole("navigation", { name: "Trong bài viết này", exact: true }).getByRole("link", { name: "Ai chịu phí?", exact: true }).press("Enter");
  await expect(page).toHaveURL(/#returns-2$/);
  await page.goto("/thong-tin/shopping");
  await page.getByRole("navigation", { name: "Tiếp tục cùng MODEVA", exact: true }).getByRole("link", { name: "Khám phá bộ sưu tập", exact: false }).click();
  await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get("next")).toBe("/san-pham");
  await page.goto("/thong-tin/privacy");
  await page.getByRole("navigation", { name: "Tiếp tục cùng MODEVA", exact: true }).getByRole("link", { name: "Mở tài khoản của bạn", exact: false }).click();
  await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get("next")).toBe("/tai-khoan");
  await page.goto("/thong-tin/khong-ton-tai");
  await expect(page.getByRole("heading", { name: "Một lối rẽ khác.", exact: true })).toBeVisible();
  await expect(page.locator(".information-article")).toHaveCount(0);
  expect(errors).toEqual([]);
});
