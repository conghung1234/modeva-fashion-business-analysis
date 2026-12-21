import { Long, type Db, type MongoClient } from "mongodb";
import { seedFixtures, seedSource } from "./fixtures";
import { migrateDatabase } from "./migrations";

export async function verifyFoundation(client: MongoClient, db: Db) {
  const migration = await migrateDatabase(client, db, true);
  const counts: Record<string, number> = {};
  for (const group of seedFixtures()) {
    counts[group.collection] = await db.collection(group.collection).countDocuments({ sourceRef: seedSource });
    if (counts[group.collection] !== group.documents.length) throw new Error("SEED_COUNT_MISMATCH");
    for (const fixture of group.documents) {
      const document = await db.collection(group.collection).findOne({ _id: fixture._id });
      if (!document || document.evidenceType !== "simulated") throw new Error("SEED_REFERENCE_MISSING");
      if (group.collection === "products") {
        for (const categoryId of document.categoryIds) {
          if (!await db.collection("categories").findOne({ _id: categoryId })) throw new Error("CATEGORY_REFERENCE_MISSING");
        }
      }
      if (group.collection === "skus") {
        if (!Long.isLong(document.currentPriceVnd) || !await db.collection("products").findOne({ _id: document.productId })) throw new Error("SKU_REFERENCE_OR_MONEY_INVALID");
      }
    }
  }
  return { status: "verified", evidenceType: "simulated", migration, counts, scope: "Minimal catalogue only; not full demo data, stock, accounts or commerce workflows." };
}
