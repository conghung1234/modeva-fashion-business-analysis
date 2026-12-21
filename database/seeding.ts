import { BSON, type Db, type MongoClient } from "mongodb";
import { seedFixtures, seedSource } from "./fixtures";
import { migrateDatabase } from "./migrations";

export async function seedDatabase(client: MongoClient, db: Db) {
  await migrateDatabase(client, db);
  let inserted = 0;
  await client.withSession(async (session) => session.withTransaction(async () => {
    inserted = 0;
    for (const group of seedFixtures()) {
      const collection = db.collection(group.collection);
      if (await collection.findOne({ sourceRef: { $ne: seedSource } }, { session, projection: { _id: 1 } })) throw new Error("FOREIGN_CATALOGUE_DATA_PRESENT");
      if (await collection.findOne({ _id: { $nin: group.documents.map((document) => document._id) } }, { session, projection: { _id: 1 } })) throw new Error("UNEXPECTED_SEED_DOCUMENT");
      for (const document of group.documents) {
        const existing = await collection.findOne({ _id: document._id }, { session });
        if (existing) {
          if (BSON.EJSON.stringify(existing, { relaxed: false }) !== BSON.EJSON.stringify(document, { relaxed: false })) {
            throw new Error("SEED_DOCUMENT_CHANGED_NO_OVERWRITE");
          }
        } else { await collection.insertOne(document, { session }); inserted++; }
      }
    }
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
  return { evidenceType: "simulated", fixture: "P09-01-minimal", inserted, expected: { categories: 2, products: 2, skus: 6 }, stockSeeded: false, accountsSeeded: false };
}
