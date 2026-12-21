import { createDatabaseClient } from "./client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "./environment";
import { bootstrapCommerce } from "./commerce-bootstrap";
loadLocalEnvironment();
const env = assertLocalDemoSetup(process.env); const client = createDatabaseClient(env.uri);
try { await client.connect(); console.log(JSON.stringify(await bootstrapCommerce(client, client.db(env.name)))); } finally { await client.close(); }
