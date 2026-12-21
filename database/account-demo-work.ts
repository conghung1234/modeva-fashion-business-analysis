import { ObjectId, type MongoClient, type Db } from "mongodb";
import { requireCondition } from "./account-input";
import { record, fence } from "./account-policy";
import { contactRecord } from "./account-auth";

// Fictional contacts and pending social enquiries, only to demonstrate scoped contact management.
// No order, stock reservation, money event, identity linking or real verification is created.
export async function bootstrapDemoWork(client: MongoClient, db: Db) {
  return client.withSession(s => s.withTransaction(async () => {
    await fence(db, s); let inserted = 0;
    for (const [i, loginKey, name] of [[1, "sales@modeva.test", "Ngọc Trâm (mô phỏng)"], [2, "manager@modeva.test", "Hoàng Nam (mô phỏng)"], [3, "sales@modeva.test", "Khánh Linh (mô phỏng)"]] as const) {
      const user = await db.collection("users").findOne({ loginKey, sourceRef: "SIM-P09-02:staff" }, { session: s }); requireCondition(user, 409, "STATE_CONFLICT");
      const customerId = new ObjectId(`91000000000000000000000${i}`); const requestId = new ObjectId(`92000000000000000000000${i}`);
      const contact = contactRecord({ name, phone: null, email: `contact${i}@modeva.test` }, "SIM-P09-02:fictional-enquiry");
      const documents = [
        { collection: "customers", doc: { ...record("SIM-P09-02:demo-work", null, customerId), userId: null, identityState: "unverified", contact, addresses: [] } },
        { collection: "purchaseRequests", doc: { ...record("SIM-P09-02:demo-work", null, requestId), channel: "social_manual", customerId: i === 3 ? null : customerId, contact, lines: [], outcome: "pending", outcomeReason: "SIM: khách hỏi thông tin, chưa xác nhận SKU hoặc mua hàng", orderId: null, assignedTo: user._id } },
      ];
      for (const { collection, doc } of documents) {
        if (i === 3 && collection === "customers") continue;
        const current = await db.collection(collection).findOne({ _id: doc._id }, { session: s });
        if (current) requireCondition(current.sourceRef === "SIM-P09-02:demo-work", 409, "STATE_CONFLICT");
        else { await db.collection(collection).insertOne(doc, { session: s }); inserted++; }
      }
    }
    return { inserted, scope: "simulated assigned enquiries only" };
  }));
}
