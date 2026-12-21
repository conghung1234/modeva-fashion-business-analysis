import { createDatabaseClient } from "./client";
import { assertLocalDemoSetup, loadLocalEnvironment } from "./environment";
import { migrateDatabase } from "./migrations";

async function main() {
  loadLocalEnvironment();
  const environment = assertLocalDemoSetup();
  const client = createDatabaseClient(environment.uri);
  try { await client.connect(); console.log(JSON.stringify(await migrateDatabase(client, client.db(environment.name)))); }
  finally { await client.close(); }
}
main().catch((error: unknown) => {
  const known = error instanceof Error && /^[A-Z_]+$/.test(error.message) ? error.message : "DATABASE_MIGRATION_FAILED";
  console.error(known); process.exitCode = 1;
});
