import fs from "node:fs";
import { randomBytes } from "node:crypto";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { seedDatabase } from "../../database/seeding";
import { bootstrapAccounts, demoIdentities } from "../../database/account-bootstrap";
import { bootstrapDemoWork } from "../../database/account-demo-work";

export default async function setup() {
  loadLocalEnvironment();
  const env = assertLocalDemoSetup({ ...process.env, NODE_ENV: "test", MONGODB_DB: process.env.MODEVA_AUTH_TEST_DB });
  const client = createDatabaseClient(env.uri);
  try {
    await client.connect(); const db = client.db(env.name);
    if ((await db.listCollections().toArray()).length) throw new Error("AUTH_TEST_NAMESPACE_NOT_EMPTY");
    const accounts = demoIdentities.map(d => ({ ...d, password: randomBytes(24).toString("base64url") }));
    // Record ownership only after checking the generated namespace was empty. Teardown verifies it.
    fs.mkdirSync(".credentials", { recursive: true });
    fs.writeFileSync(process.env.MODEVA_ACCOUNT_TEST_RECEIPT ?? ".credentials/p09-02.e2e.json", JSON.stringify({ database: env.name, accounts }), { mode: 0o600 });
    await seedDatabase(client, db); await bootstrapAccounts(client, db, accounts); await bootstrapDemoWork(client, db);
  } finally { await client.close(); }
}
