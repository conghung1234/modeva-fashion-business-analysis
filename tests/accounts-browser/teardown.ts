import fs from "node:fs";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";

export default async function teardown() {
  const file = process.env.MODEVA_ACCOUNT_TEST_RECEIPT ?? ".credentials/p09-02.e2e.json";
  if (!fs.existsSync(file)) return;
  const name = JSON.parse(fs.readFileSync(file, "utf8")).database;
  if (name !== process.env.MODEVA_AUTH_TEST_DB || !/^modeva_test_[a-f0-9]{16}$/.test(name)) throw new Error("AUTH_TEST_CLEANUP_SCOPE_REJECTED");
  loadLocalEnvironment(); const env = assertLocalDemoSetup({ ...process.env, NODE_ENV: "test", MONGODB_DB: name });
  const client = createDatabaseClient(env.uri);
  try { await client.connect(); await client.db(name).dropDatabase(); fs.unlinkSync(file); }
  finally { await client.close(); }
}
