import { createDatabaseClient } from "./client";
import { assertLocalDemoSetup, loadLocalEnvironment } from "./environment";
import { seedDatabase } from "./seeding";

async function main() {
  loadLocalEnvironment(); const environment = assertLocalDemoSetup(); const client = createDatabaseClient(environment.uri);
  try { await client.connect(); console.log(JSON.stringify(await seedDatabase(client, client.db(environment.name)))); }
  finally { await client.close(); }
}
main().catch((error: unknown) => {
  console.error(error instanceof Error && /^[A-Z_]+$/.test(error.message) ? error.message : "DATABASE_SEED_FAILED"); process.exitCode = 1;
});
