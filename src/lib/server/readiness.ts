import "server-only";
import { getDatabase } from "../../../database/client";
import { schemaPolicyId, schemaPolicyKey } from "../../../database/common";
import { collectionDefinitions, migrationChecksum, migrationVersion } from "../../../database/schema";

export async function checkReadiness() {
  try {
    const db = await getDatabase();
    const hello = await db.admin().command({ hello: 1 });
    if (!hello.setName || !hello.isWritablePrimary) return "unavailable" as const;
    const receipt = await db.collection("policies").findOne({ _id: schemaPolicyId, policyKey: schemaPolicyKey });
    if (!receipt || receipt.contentText !== JSON.stringify({ migrationVersion, migrationChecksum })) return "setup_required" as const;
    const collections = new Set((await db.listCollections({}, { nameOnly: true }).toArray()).map((item) => item.name));
    if (!collectionDefinitions.every((definition) => collections.has(definition.name))) return "setup_required" as const;
    return "ready" as const;
  } catch { return "unavailable" as const; }
}
