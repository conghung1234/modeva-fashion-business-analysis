import fs from "node:fs";
import type { Db, MongoClient } from "mongodb";
import { createDatabaseClient } from "../../database/client";
import { assertLocalDemoSetup, loadLocalEnvironment } from "../../database/environment";

// Destructive test housekeeping is allowed only in the localhost database owned
// by this exact Playwright setup receipt. Never fall back to the application DB.
export async function ownedDatabase<T>(action: (db: Db, client: MongoClient) => Promise<T>): Promise<T> {
  loadLocalEnvironment();
  const name = process.env.MODEVA_AUTH_TEST_DB;
  const receipt = JSON.parse(fs.readFileSync(".credentials/p09-02.e2e.json", "utf8"));
  if (!name || !/^modeva_test_[a-f0-9]{16}$/.test(name) || receipt.database !== name) throw new Error("OWNED_AUTH_TEST_DATABASE_REQUIRED");
  const env = assertLocalDemoSetup({ ...process.env, NODE_ENV: "test", MONGODB_DB: name });
  const client = createDatabaseClient(env.uri);
  try { await client.connect(); return await action(client.db(name), client); } finally { await client.close(); }
}
