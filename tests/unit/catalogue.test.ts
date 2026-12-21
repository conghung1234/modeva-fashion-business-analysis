import { describe, expect, it } from "vitest";
import { parseSearch, skuCreate, guide } from "../../database/catalogue-input";
describe("catalogue input boundaries", () => {
  it("rejects duplicate, unknown, excessive and reversed query values", () => {
    for (const raw of ["q=x&q=y", "state=draft", "limit=51", "minPriceVnd=20&maxPriceVnd=10", "minPriceVnd=01", "sort=unknown", `q=${"x".repeat(81)}`]) expect(() => parseSearch(new URLSearchParams(raw))).toThrow();
    expect(parseSearch(new URLSearchParams())).toMatchObject({ limit: 20, sort: "newest" });
  });
  it("preserves exact money and forbids extra stock fields or altered SKU identity", () => {
    const input = { code: "SIM-M-CRM", sizeCode: "M", colorCode: "CRM", currentPriceVnd: "999999999999", reason: "Mô phỏng" };
    expect(skuCreate.parse(input).currentPriceVnd).toBe("999999999999"); expect(skuCreate.safeParse({ ...input, q: 2 }).success).toBe(false);
  });
  it("requires a sourced guide with unique bounded measurements", () => {
    const row = { sizeCode: "M", label: "Vòng ngực", valueText: "96.25", unit: "cm" }; const input = { rows: [row], method: "Mô phỏng", creditRef: "SIM:test" };
    expect(guide.safeParse(input).success).toBe(true); expect(guide.safeParse({ ...input, rows: [row, row] }).success).toBe(false); expect(guide.safeParse({ ...input, rows: [{ ...row, valueText: "301" }] }).success).toBe(false);
  });
});
