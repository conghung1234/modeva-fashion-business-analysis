import { Int32, Long, ObjectId } from "mongodb";

export const fixtureDate = new Date("2026-12-21T08:00:00.000Z");
export const schemaPolicyId = new ObjectId("900000000000000000000001");
export const storeId = new ObjectId("900000000000000000000002");
export const schemaPolicyKey = "technical.foundation-schema";

export function commonDocument(id: ObjectId, sourceRef: string) {
  return { _id: id, schemaVersion: new Int32(1), evidenceType: "simulated", version: Long.ONE,
    recordedAt: fixtureDate, occurredAt: null, sourceRef, actorId: null };
}
