import fs from "node:fs";
import { randomBytes } from "node:crypto";
import { createDatabaseClient } from "./client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "./environment";
import { bootstrapAccounts, demoIdentities } from "./account-bootstrap";
import { migrateDatabase } from "./migrations";
import { bootstrapDemoWork } from "./account-demo-work";

loadLocalEnvironment();
const environment = assertLocalDemoSetup();
// Preserve existing configuration; generate a secret only when missing, never echo it.
if (!process.env.SESSION_PASSWORD) {
  const line = `\nSESSION_PASSWORD=${randomBytes(48).toString("hex")}\n`;
  fs.appendFileSync(".env.local", line, { mode: 0o600 });
  process.loadEnvFile(".env.local");
}
fs.mkdirSync(".credentials", { recursive: true });
const file = ".credentials/p09-02.local.json";
if (!fs.existsSync(file)) fs.writeFileSync(file, `${JSON.stringify({ evidenceType: "simulated", note: "LOCAL ONLY. Do not upload or share passwords. Guest has no account.", accounts: demoIdentities.map(d => ({ role: d.role, email: d.email, password: randomBytes(24).toString("base64url") })) }, null, 2)}\n`, { mode: 0o600, flag: "wx" });
const credentials = JSON.parse(fs.readFileSync(file, "utf8"));
const client = createDatabaseClient(environment.uri);
try {
  await client.connect(); const db = client.db(environment.name);
  await migrateDatabase(client, db, true);
  const result = await bootstrapAccounts(client, db, credentials.accounts);
  const work = await bootstrapDemoWork(client, db);
  console.log(JSON.stringify({ ...result, work, credentialsFile: file, note: "Local credentials kept in ignored file; no password was printed. Restart dev server after first secret setup." }));
} catch {
  console.error("AUTH_BOOTSTRAP_FAILED_NO_OVERWRITE: check local database/configuration; no credentials printed."); process.exitCode = 1;
} finally { await client.close(); }
