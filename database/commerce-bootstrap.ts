import { BSON, Long, ObjectId, type Db, type MongoClient, type Document } from "mongodb";
import { fence, record, audit } from "./account-policy";
import { requireCondition } from "./account-input";
import { pricingKey, priceRules } from "./pricing";
import { storeId } from "./common";
export const pricingId = new ObjectId("900000000000000000000006");
export const couponPolicyId = new ObjectId("900000000000000000000007");
export const demoCouponId = new ObjectId("910000000000000000000001");
export function demoCouponRules() { return { eligibilityMode: "all_skus", discountMode: "rate", quotaMode: "total", eligibleSkuIds: [], minimumVnd: Long.fromNumber(100000), fixedDiscountVnd: null, rateBps: 1000, capVnd: Long.fromNumber(40000), basisCode: priceRules.basis, compatibility: "forbidden", totalUsageLimit: Long.fromNumber(100), perCustomerLimit: null, identityPolicyRef: null, roundingPolicyRef: "SIM-COM-02", restorationPolicyRef: "SIM-COM-03", returnWindowDays: null, parametersText: null }; }
export async function bootstrapCommerce(client: MongoClient, db: Db) {
  return client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    const dates = { effectiveFrom: new Date("2026-01-01T00:00:00Z"), effectiveTo: new Date("2030-01-01T00:00:00Z") };
    const docs: Document[] = [
      { ...record("SIM-P09-06:pricing", null, pricingId), policyKey: pricingKey, revision: Long.ONE, coverage: "complete", kind: "promotion", state: "proposed", contentText: JSON.stringify(priceRules), rules: null, ...dates, authorityRef: "SIM-COM-1", assetKey: null },
      { ...record("SIM-P09-06:coupon", null, couponPolicyId), policyKey: "commerce.demo-coupon", revision: Long.ONE, coverage: "complete", kind: "promotion", state: "proposed", contentText: "MÔ PHỎNG: SIM-MODEVA10 giảm10%, tối đa40.000đ, basis tối thiểu100.000đ,100lượt; 2026–2029 UTC. Quote không chiếm lượt.", rules: demoCouponRules(), ...dates, authorityRef: "SIM-COM-1", assetKey: null },
    ];
    for (const p of docs) {
      const old = await db.collection("policies").findOne({ _id: p._id }, { session: s });
      if (old) { for (const k of ["policyKey", "revision", "coverage", "kind", "state", "contentText", "rules", "effectiveFrom", "effectiveTo", "authorityRef", "assetKey", "sourceRef"]) requireCondition(BSON.EJSON.stringify(old[k]) === BSON.EJSON.stringify(p[k]), 409, "STATE_CONFLICT"); }
      else await db.collection("policies").insertOne(p, { session: s });
    }
    const oldCoupon = await db.collection("promotions").findOne({ _id: demoCouponId }, { session: s });
    if (oldCoupon) requireCondition(oldCoupon.sourceRef === "SIM-P09-06:coupon" && oldCoupon.policyId.equals(couponPolicyId) && oldCoupon.couponCode === "SIM-MODEVA10" && oldCoupon.kind === "order_coupon", 409, "STATE_CONFLICT");
    else await db.collection("promotions").insertOne({ ...record("SIM-P09-06:coupon", null, demoCouponId), name: "Ưu đãi MODEVA mô phỏng", kind: "order_coupon", couponCode: "SIM-MODEVA10", policyId: couponPolicyId, state: "active", committedUses: Long.ZERO, quotaRevision: Long.ONE }, { session: s });
    const store = (await db.collection("storeConfig").findOne({ _id: storeId }, { session: s }))!;
    const binding = store.policyBindings.find((b: Document) => b.policyKey === pricingKey); requireCondition(!binding || binding.policyId.equals(pricingId), 409, "STATE_CONFLICT");
    if (!binding) { await db.collection("storeConfig").updateOne({ _id: storeId }, { $push: { policyBindings: { policyKey: pricingKey, policyId: pricingId } } } as Document, { session: s }); await audit(db, "commerce.local_simulated_bootstrap", "policy", pricingId.toHexString(), null, s); }
    return { evidenceType: "simulated", pricingVersion: "SIM-COM-1", coupon: "SIM-MODEVA10", stockCreated: false, countersReset: false };
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
}
