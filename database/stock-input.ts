import { z } from "zod";
import { idInput } from "./catalogue-input";
import { parseInput, requireCondition } from "./account-input";

const text = (max: number) => z.string().normalize("NFC").trim().min(1).max(max);
export const qty = z.number().int().min(0).max(1000000);
const key = z.string().min(8).max(100).regex(/^[A-Za-z0-9_-]+$/);
const reason = text(500);
const expected = z.strictObject({ lineId: key, skuId: idInput, expectedQty: qty.nullable() });
function uniqueLines<T extends { lineId: string }>(lines: T[]) { return new Set(lines.map(l => l.lineId)).size === lines.length; }
export const receiptCreate = z.strictObject({ reference: text(80), supplierEvidenceRef: text(120), sourceReceiptKey: text(120), lines: z.array(expected).min(1).max(100).refine(a => uniqueLines(a) && new Set(a.map(l => l.skuId)).size === a.length), reason });
export const receiptCount = z.strictObject({ physicalReceiptRef: text(120), occurredAt: z.iso.datetime({ offset: true }).refine(v => new Date(v).getTime() <= Date.now()).nullable(), lines: z.array(z.strictObject({ lineId: key, receivedQty: qty })).min(1).max(100).refine(uniqueLines), reason });
export const receiptAccept = z.strictObject({ lines: z.array(z.strictObject({ lineId: key, goodQty: qty, quarantineQty: qty, inspectionRef: text(120) })).min(1).max(100).refine(uniqueLines), reason });
export const qualifyHeld = z.strictObject({ lines: z.array(z.strictObject({ lineId: key, qualifiedQty: qty.refine(v => v > 0), inspectionRef: text(120) })).min(1).max(100).refine(uniqueLines), reason });
export function stockQuery(params: URLSearchParams, allowed: string[]) {
  requireCondition([...params.keys()].every(k => allowed.includes(k) && params.getAll(k).length === 1), 400, "BAD_REQUEST");
  return parseInput(z.strictObject({ limit: z.string().regex(/^[1-9][0-9]?$/).transform(Number).refine(n => n <= 50).default(20), cursor: z.string().max(2048).optional(), skuId: idInput.optional(), kind: z.enum(["receipt", "return_receipt", "count", "adjustment"]).optional(), state: z.enum(["draft", "received", "applied", "pending_review"]).optional() }), Object.fromEntries(params));
}
