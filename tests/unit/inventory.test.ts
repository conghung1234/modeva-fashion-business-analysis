import { describe, expect, it } from "vitest";
import { countCreate, countRecord, adjustmentCreate } from "../../database/inventory-input";
describe("inventory observation and adjustment boundaries", () => {
  it("rejects duplicate SKU and client-supplied book/approval fields", () => {
    const input = { reference: "SIM-COUNT", skuIds: ["300000000000000000000001"], reason: "Mô phỏng" };
    expect(countCreate.safeParse(input).success).toBe(true);
    expect(countCreate.safeParse({ ...input, skuIds: [...input.skuIds, ...input.skuIds] }).success).toBe(false);
    expect(countCreate.safeParse({ ...input, qAtCount: 10 }).success).toBe(false);
    expect(countCreate.safeParse({ ...input, approvedBy: input.skuIds[0] }).success).toBe(false);
  });
  it("requires finite integer observations, known time and exact comparison versions", () => {
    const input = { countAt: new Date().toISOString(), lines: [{ lineId: "line0001", countedQty: 9, comparisonVersion: "1" }], reason: "Test" };
    expect(countRecord.safeParse(input).success).toBe(true);
    for (const countedQty of [-1, 0.1, 1000001, "9"]) expect(countRecord.safeParse({ ...input, lines: [{ ...input.lines[0], countedQty }] }).success).toBe(false);
    expect(countRecord.safeParse({ ...input, countAt: "2999-01-01T00:00:00Z" }).success).toBe(false);
    expect(countRecord.safeParse({ ...input, lines: [{ ...input.lines[0], comparisonVersion: "9223372036854775808" }] }).success).toBe(false);
  });
  it("rejects zero, fractional or duplicate adjustment lines and extra executor identity", () => {
    const line = { lineId: "line0001", skuId: "300000000000000000000001", comparisonVersion: "1", deltaQ: -1 };
    const input = { reference: "SIM-ADJ", countDocumentId: "400000000000000000000001", lines: [line], reason: "Test" };
    expect(adjustmentCreate.safeParse(input).success).toBe(true);
    for (const deltaQ of [0, 0.1, -1000001]) expect(adjustmentCreate.safeParse({ ...input, lines: [{ ...line, deltaQ }] }).success).toBe(false);
    expect(adjustmentCreate.safeParse({ ...input, lines: [line, line] }).success).toBe(false);
    expect(adjustmentCreate.safeParse({ ...input, executorId: line.skuId }).success).toBe(false);
  });
});
