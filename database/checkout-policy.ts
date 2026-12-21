import { BSON, Long, ObjectId, type Db, type MongoClient, type ClientSession, type Document } from "mongodb";
import { storeId } from "./common";
import { record, fence, audit } from "./account-policy";
import { requireCondition } from "./account-input";
export const checkoutPolicyId = new ObjectId("900000000000000000000008");
export const checkoutPolicyKey = "commerce.checkout";
export const checkoutRules = { version: "SIM-COM-1", scope: "web-cart-to-Pending", onlineHoldMinutes: 15, codHoldMinutes: 120, guestOrderHours: 24, cashChannel: "pos-only", expiryAction: "authorized-review-no-automatic-release", initialState: "Pending", captureAtCheckout: false };
export async function checkoutPolicy(db: Db, s?: ClientSession) {
  const store = await db.collection("storeConfig").findOne({ _id: storeId }, { session: s });const b = store?.policyBindings.find((x: Document) => x.policyKey === checkoutPolicyKey);
  const p = b && await db.collection("policies").findOne({ _id: b.policyId, policyKey: checkoutPolicyKey, kind: "order_stage", coverage: "complete", state: "proposed", authorityRef: "SIM-COM-1", effectiveFrom: { $lte: new Date() }, effectiveTo: { $gt: new Date() } }, { session: s });
  requireCondition(p && p.contentText === JSON.stringify(checkoutRules), 409, "COVERAGE_REQUIRED");return p;
}
export async function bootstrapCheckout(client: MongoClient, db: Db) {
  return client.withSession(s => s.withTransaction(async () => {
    await fence(db,s);const policy = { ...record("SIM-P09-07:checkout-policy",null,checkoutPolicyId), policyKey:checkoutPolicyKey,revision:Long.ONE,kind:"order_stage",coverage:"complete",state:"proposed",authorityRef:"SIM-COM-1",contentText:JSON.stringify(checkoutRules),rules:null,assetKey:null,effectiveFrom:new Date("2026-01-01T00:00:00Z"),effectiveTo:new Date("2030-01-01T00:00:00Z") };
    const old = await db.collection("policies").findOne({_id:checkoutPolicyId},{session:s});if(old){for(const key of ["sourceRef","policyKey","revision","kind","coverage","state","authorityRef","contentText","rules","assetKey","effectiveFrom","effectiveTo"])requireCondition(BSON.EJSON.stringify(old[key])===BSON.EJSON.stringify(policy[key as keyof typeof policy]),409,"STATE_CONFLICT");}else await db.collection("policies").insertOne(policy,{session:s});
    const store=(await db.collection("storeConfig").findOne({_id:storeId},{session:s}))!;const binding=store.policyBindings.find((b:Document)=>b.policyKey===checkoutPolicyKey);requireCondition(!binding||binding.policyId.equals(checkoutPolicyId),409,"STATE_CONFLICT");
    if(!binding){await db.collection("storeConfig").updateOne({_id:storeId},{$push:{policyBindings:{policyKey:checkoutPolicyKey,policyId:checkoutPolicyId}}} as Document,{session:s});await audit(db,"checkout.local_simulated_bootstrap","policy",checkoutPolicyId.toHexString(),null,s);}
    return {evidenceType:"simulated",scope:"web Pending only",stockCreated:false,ordersCreated:false,countersReset:false};
  },{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}}));
}
