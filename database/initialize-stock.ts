import { loadLocalEnvironment, assertLocalDemoSetup } from "./environment";
import { createDatabaseClient } from "./client";
import { initializeZeroStock } from "./stock";

loadLocalEnvironment();
const values = Object.fromEntries(process.argv.slice(2).map(arg => { const split = arg.indexOf("="); return [arg.slice(2, split), arg.slice(split + 1)]; }));
if (Object.keys(values).some(k => !["sku", "evidence", "confirm-empty-simulated"].includes(k)) || values["confirm-empty-simulated"] !== "yes" || !values.sku || !values.evidence) throw new Error("REQUIRE_SKU_EVIDENCE_AND_EXPLICIT_CONFIRMED_EMPTY_SIMULATION");
const env = assertLocalDemoSetup(); const client = createDatabaseClient(env.uri);
try { await client.connect(); console.log(JSON.stringify(await initializeZeroStock(client, client.db(env.name), values.sku, values.evidence))); }
finally { await client.close(); }
