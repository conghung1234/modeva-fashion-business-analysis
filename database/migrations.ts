import { Long, type Db, type MongoClient } from "mongodb";
import { commonDocument, schemaPolicyId, schemaPolicyKey, storeId } from "./common";
import { collectionDefinitions, migrationChecksum, migrationVersion } from "./schema";

export async function requireReplicaSet(db: Db) {
  const hello = await db.admin().command({ hello: 1 });
  if (!hello.setName || !hello.isWritablePrimary) throw new Error("WRITABLE_REPLICA_SET_REQUIRED");
}

export async function migrateDatabase(client: MongoClient, db: Db, verifyOnly = false, ownershipSource?: string, createdAt?: Date) {
  if (ownershipSource && (!/^SIM-SHOWCASE:[a-f0-9]{16}$/.test(ownershipSource) || db.databaseName !== `modeva_showcase_${ownershipSource.slice(-16)}`)) throw new Error("SHOWCASE_OWNERSHIP_REQUIRED");
  if (createdAt && (!ownershipSource || !Number.isFinite(createdAt.getTime()) || createdAt.getTime()>Date.now())) throw new Error("OWNED_DEMO_CREATION_TIME_REQUIRED");
  await requireReplicaSet(db);
  const existing = await db.listCollections({}, { nameOnly: true }).toArray();
  const receipt = existing.some((item) => item.name === "policies")
    ? await db.collection("policies").findOne({ _id: schemaPolicyId }) : null;
  if (receipt) {
    if (receipt.policyKey !== schemaPolicyKey || receipt.contentText !== JSON.stringify({ migrationVersion, migrationChecksum })) {
      throw new Error("MIGRATION_CHECKSUM_MISMATCH");
    }
    for (const definition of collectionDefinitions) {
      const [info] = await db.listCollections({ name: definition.name }).toArray();
      if (!info || !("options" in info) || JSON.stringify(info.options?.validator) !== JSON.stringify(definition.validator)) throw new Error("MIGRATION_SCHEMA_DRIFT");
      const indexes = await db.collection(definition.name).indexes();
      for (const index of definition.indexes) {
        const actual = indexes.find((item) => item.name === index.name);
        if (!actual || JSON.stringify(actual.key) !== JSON.stringify(index.key) || !!actual.unique !== index.unique || JSON.stringify(actual.partialFilterExpression) !== JSON.stringify(index.partialFilterExpression)) {
          throw new Error("MIGRATION_INDEX_DRIFT");
        }
      }
    }
    return { version: migrationVersion, action: "already-applied" as const, collections: collectionDefinitions.length };
  }
  if (verifyOnly) throw new Error("MIGRATION_REQUIRED");
  // Do not adopt or rewrite data in an unrelated occupied database.
  for (const collection of existing) {
    if (await db.collection(collection.name).findOne({}, { projection: { _id: 1 } })) throw new Error("OCCUPIED_UNVERSIONED_DATABASE");
  }
  for (const definition of collectionDefinitions) {
    if (!existing.some((item) => item.name === definition.name)) {
      await db.createCollection(definition.name, { validator: definition.validator, validationLevel: "strict", validationAction: "error" });
    } else {
      await db.command({ collMod: definition.name, validator: definition.validator, validationLevel: "strict", validationAction: "error" });
    }
    if (definition.indexes.length) await db.collection(definition.name).createIndexes(definition.indexes);
  }
  await client.withSession(async (session) => session.withTransaction(async () => {
    await db.collection("policies").insertOne({
      ...commonDocument(schemaPolicyId, "SIM-P09-01:migration-0001"),
      ...(createdAt ? {recordedAt:createdAt} : {}),
      policyKey: schemaPolicyKey, revision: Long.ONE, coverage: "complete", kind: "normalization", state: "proposed",
      contentText: JSON.stringify({ migrationVersion, migrationChecksum }), rules: null, effectiveFrom: null, effectiveTo: null,
      authorityRef: "SIM-GATE-1 / local development schema, not business approval", assetKey: null,
    }, { session });
    await db.collection("storeConfig").insertOne({
      ...commonDocument(storeId, ownershipSource ?? "SIM-P09-01:migration-0001"), storeCode: "MODEVA_MAIN", currency: "VND",
      ...(createdAt ? {recordedAt:createdAt} : {}),
      policyBindings: [{ policyKey: schemaPolicyKey, policyId: schemaPolicyId }],
    }, { session });
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
  return { version: migrationVersion, action: "applied" as const, collections: collectionDefinitions.length };
}
