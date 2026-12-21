import { Long, type Db, type Document, type ClientSession } from "mongodb";
import { requireCondition } from "./account-input";
import { storeId } from "./common";

export const pricingKey = "commerce.pricing";
export const priceRules = { version: "SIM-COM-1", deliveryVnd: "25000", pickupVnd: "0", quoteSeconds: 300, cartHours: 24, maximumLines: 20, maximumQty: 99, basis: "eligible_line_gross_before_shipping", rounding: "half_up_vnd", allocation: "largest_remainder_lineId", stacking: "forbidden" };
const maxMoney = 999999999999n;
export function money(value: bigint) { requireCondition(value >= 0n && value <= maxMoney, 422, "VALIDATION_FAILED"); return value.toString(); }
export function discountAmount(basis: bigint, rule: { discountMode: string; fixedDiscountVnd: Long | null; rateBps: number | null; capVnd: Long | null }) {
  requireCondition(rule.capVnd !== null && (rule.discountMode === "fixed" && rule.fixedDiscountVnd !== null && rule.rateBps === null || rule.discountMode === "rate" && rule.fixedDiscountVnd === null && Number.isInteger(rule.rateBps) && rule.rateBps! >= 0 && rule.rateBps! <= 10000), 409, "COVERAGE_REQUIRED");
  let amount = rule.discountMode === "fixed" ? BigInt(rule.fixedDiscountVnd!.toString()) : (basis * BigInt(rule.rateBps!) + 5000n) / 10000n;
  const cap = BigInt(rule.capVnd.toString()); if (amount > cap) amount = cap; return amount > basis ? basis : amount;
}
export function allocate(total: bigint, lines: { lineId: string; basis: bigint }[]) {
  const basis = lines.reduce((sum, l) => sum + l.basis, 0n); requireCondition(total >= 0n && total <= basis, 422, "VALIDATION_FAILED");
  const rows = lines.map(l => ({ ...l, amount: basis ? total * l.basis / basis : 0n, remainder: basis ? total * l.basis % basis : 0n }));
  let left = total - rows.reduce((sum, l) => sum + l.amount, 0n);
  for (const l of [...rows].sort((a, b) => a.remainder === b.remainder ? a.lineId < b.lineId ? -1 : a.lineId > b.lineId ? 1 : 0 : a.remainder > b.remainder ? -1 : 1)) { if (!left) break; l.amount++; left--; }
  return new Map(rows.map(l => [l.lineId, l.amount]));
}
export async function pricingPolicy(db: Db, s?: ClientSession) {
  const store = await db.collection("storeConfig").findOne({ _id: storeId }, { session: s });
  const binding = store?.policyBindings.find((b: Document) => b.policyKey === pricingKey);
  const p = binding && await db.collection("policies").findOne({ _id: binding.policyId, policyKey: pricingKey, kind: "promotion", coverage: "complete", state: "proposed", authorityRef: "SIM-COM-1", effectiveFrom: { $lte: new Date() }, effectiveTo: { $gt: new Date() } }, { session: s });
  requireCondition(p && p.contentText === JSON.stringify(priceRules), 409, "COVERAGE_REQUIRED"); return p;
}
export async function promotionRule(db: Db, promotion: Document, s: ClientSession) {
  const p = await db.collection("policies").findOne({ _id: promotion.policyId, kind: "promotion", coverage: "complete", authorityRef: "SIM-COM-1", state: "proposed" }, { session: s });
  requireCondition(p && p.effectiveFrom instanceof Date && p.effectiveTo instanceof Date && p.effectiveFrom < p.effectiveTo, 409, "COVERAGE_REQUIRED");
  if (p.effectiveFrom > new Date() || p.effectiveTo <= new Date()) return null;
  const r = p?.rules;
  requireCondition(r && ["all_skus", "selected_skus"].includes(r.eligibilityMode) && (r.eligibilityMode !== "selected_skus" || r.eligibleSkuIds.length) && r.minimumVnd !== null && r.basisCode === priceRules.basis && r.roundingPolicyRef === "SIM-COM-02" && ["none", "total", "per_customer", "both"].includes(r.quotaMode) && r.compatibility !== "unknown", 409, "COVERAGE_REQUIRED");
  discountAmount(0n, r);
  requireCondition(!["total", "both"].includes(r.quotaMode) || r.totalUsageLimit !== null && r.totalUsageLimit.greaterThan(Long.ZERO), 409, "COVERAGE_REQUIRED");
  requireCondition(!["per_customer", "both"].includes(r.quotaMode) || r.perCustomerLimit !== null && r.perCustomerLimit.greaterThan(Long.ZERO) && r.identityPolicyRef === "SIM-COM-03:account-profile", 409, "COVERAGE_REQUIRED");
  return p!;
}
