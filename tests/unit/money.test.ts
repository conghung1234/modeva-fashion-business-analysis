import { describe, expect, it } from "vitest";
import { formatVnd } from "../../src/lib/money";
describe("VND display boundary", () => {
  it("formats integer strings without floating-point conversion", () => {
    expect(formatVnd("459000")).toMatch(/459\.000\s*₫/);
    expect(formatVnd("999999999999")).toMatch(/999\.999\.999\.999\s*₫/);
    expect(formatVnd("0")).toMatch(/0\s*₫/);
  });
  it.each(["-1", "1.5", "01", "1e3", "1000000000000", "", "NaN"])("rejects %s instead of rendering a misleading price", (value) => { expect(() => formatVnd(value)).toThrow("INVALID_MONEY_VND"); });
});
