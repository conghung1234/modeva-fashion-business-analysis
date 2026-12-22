import { describe, expect, it } from "vitest";
import { receiptCreate, receiptCount, receiptAccept, qualifyHeld, stockQuery } from "../../database/stock-input";
const line = { lineId: "line0001", skuId: "300000000000000000000001", expectedQty: 10 };
describe("receipt source and quantity validation", () => {
  it("retains missing expected quantity and rejects duplicate SKU/line and mass assignment", () => {
    const input = { reference: "SIM-R1", supplierEvidenceRef: "SIM-SOURCE", sourceReceiptKey: "SIM-DELIVERY-1", lines: [{ ...line, expectedQty: null }], reason: "Mô phỏng" };
    expect(receiptCreate.parse(input).lines[0].expectedQty).toBeNull();
    for (const change of [{ q: 10 }, { lines: [line, line] }, { lines: [line, { ...line, lineId: "line0002" }] }]) expect(receiptCreate.safeParse({ ...input, ...change }).success).toBe(false);
  });
  it("rejects negative/fractional/oversize quantities and future observations", () => {
    for (const receivedQty of [-1, 1.2, 1000001, "9"]) expect(receiptCount.safeParse({ physicalReceiptRef: "SIM-PHYSICAL", occurredAt: null, lines: [{ lineId: line.lineId, receivedQty }], reason: "Test" }).success).toBe(false);
    expect(receiptCount.safeParse({ physicalReceiptRef: "SIM-PHYSICAL", occurredAt: "2999-01-01T00:00:00Z", lines: [{ lineId: line.lineId, receivedQty: 9 }], reason: "Test" }).success).toBe(false);
  });
  it("requires inspection source and a positive held quantity, rejecting count-kind payloads", () => {
    expect(receiptAccept.safeParse({ lines: [{ lineId: line.lineId, goodQty: 8, quarantineQty: 1 }], reason: "Test" }).success).toBe(false);
    expect(qualifyHeld.safeParse({ lines: [{ lineId: line.lineId, qualifiedQty: 0, inspectionRef: "SIM-I" }], reason: "Test" }).success).toBe(false);
    expect(receiptCount.safeParse({ countAt: new Date().toISOString(), lines: [{ lineId: line.lineId, countedQty: 9, comparisonVersion: "1" }], reason: "Test" }).success).toBe(false);
  });
  it("rejects repeated or unknown pagination parameters", () => {
    expect(stockQuery(new URLSearchParams("kind=return_receipt"),["kind"]).kind).toBe("return_receipt");
    for (const q of ["limit=51", "limit=1&limit=2", "q=anything", "kind=transfer"]) expect(() => stockQuery(new URLSearchParams(q), ["limit", "cursor", "kind"])).toThrow();
  });
});
