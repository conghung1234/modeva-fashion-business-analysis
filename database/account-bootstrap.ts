import * as argon2 from "argon2";
import { Long, type Db, type MongoClient } from "mongodb";
import decisions from "../docs/06-system-design/api/foundation-decisions.json" with { type: "json" };
import { storeId } from "./common";
import { authorityId, authorityKey, authorityRef, shopScope, record, fence, audit, defaultGrant } from "./account-policy";
import { contactRecord } from "./account-auth";
import { requireCondition, type Role } from "./account-input";

export const demoIdentities: { role: Exclude<Role, "Guest">; email: string; name: string }[] = [
  { role: "Admin", email: "admin@modeva.test", name: "Quản trị kỹ thuật mô phỏng" },
  { role: "Store Manager", email: "manager@modeva.test", name: "Quản lý mô phỏng" },
  { role: "Sales Staff", email: "sales@modeva.test", name: "Bán hàng mô phỏng" },
  { role: "Warehouse Staff", email: "warehouse@modeva.test", name: "Kho mô phỏng" },
  { role: "Customer", email: "customer@modeva.test", name: "Minh Anh (mô phỏng)" },
];
export async function bootstrapAccounts(client: MongoClient, db: Db, credentials: { email: string; password: string }[]) {
  const prepared = await Promise.all(demoIdentities.map(async (identity) => {
    const credential = credentials.find(c => c.email === identity.email);
    requireCondition(credential && [...credential.password].length >= 15, 422, "VALIDATION_FAILED");
    return { ...identity, verifier: await argon2.hash(credential.password) };
  }));
  return client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    const contentText = JSON.stringify({ version: authorityRef, conditionalAuthorities: decisions.conditional_authorities, scope: shopScope });
    const existing = await db.collection("policies").findOne({ _id: authorityId }, { session: s });
    if (existing) requireCondition(existing.contentText === contentText && existing.policyKey === authorityKey && existing.authorityRef === authorityRef, 409, "STATE_CONFLICT");
    else {
      await db.collection("policies").insertOne({ ...record("SIM-P09-02:authority", null, authorityId), policyKey: authorityKey, revision: Long.ONE, coverage: "complete", kind: "identity", state: "proposed", contentText, rules: null, effectiveFrom: new Date(), effectiveTo: null, authorityRef, assetKey: null }, { session: s });
    }
    const store = await db.collection("storeConfig").findOne({ _id: storeId }, { session: s });
    const binding = store?.policyBindings.find((b: { policyKey: string }) => b.policyKey === authorityKey);
    requireCondition(!binding || binding.policyId.equals(authorityId), 409, "STATE_CONFLICT");
    if (!binding) await db.collection("storeConfig").updateOne({ _id: storeId }, { $set: { policyBindings: [...(store?.policyBindings ?? []), { policyKey: authorityKey, policyId: authorityId }] } }, { session: s });
    let inserted = 0;
    for (const p of prepared) {
      const current = await db.collection("users").findOne({ loginKey: p.email }, { session: s });
      // Repeat never resets passwords, lock state, grants, profiles or any user edits.
      if (current) { requireCondition(current.sourceRef === (p.role === "Customer" ? "SIM-P09-02:demo-customer" : "SIM-P09-02:staff"), 409, "STATE_CONFLICT"); continue; }
      const user = { ...record(p.role === "Customer" ? "SIM-P09-02:demo-customer" : "SIM-P09-02:staff"), loginKey: p.email, authHandle: p.verifier, state: "active", personKey: p.role === "Customer" ? null : `SIM-PERSON:${p.email}`, identityEvidenceRef: p.role === "Customer" ? null : "SIM-P09-02:fictional-person-record", grants: [defaultGrant(p.role)], authVersion: Long.ONE };
      await db.collection("users").insertOne(user, { session: s });
      if (p.role === "Customer") await db.collection("customers").insertOne({ ...record("SIM-P09-02:demo-profile", user._id), userId: user._id, identityState: "unverified", contact: contactRecord({ name: p.name, phone: null, email: p.email }), addresses: [] }, { session: s });
      await audit(db, "auth.local_simulated_bootstrap", "user", user._id.toHexString(), null, s);
      inserted++;
    }
    return { inserted, evidenceType: "simulated", guestAccount: false };
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
}
