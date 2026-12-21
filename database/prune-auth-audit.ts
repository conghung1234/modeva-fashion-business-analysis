import { loadLocalEnvironment, assertLocalDemoSetup } from "./environment";
import { createDatabaseClient } from "./client";
import { pruneAuthAudit } from "./auth-maintenance";
loadLocalEnvironment(); const env = assertLocalDemoSetup(); const client = createDatabaseClient(env.uri);
try { await client.connect(); console.log(JSON.stringify(await pruneAuthAudit(client.db(env.name)))); }
catch { console.error("AUTH_RETENTION_FAILED"); process.exitCode = 1; }
finally { await client.close(); }
