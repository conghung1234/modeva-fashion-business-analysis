import { createDatabaseClient } from "./client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "./environment";
import { bootstrapCheckout } from "./checkout-policy";
loadLocalEnvironment();const env=assertLocalDemoSetup(process.env),client=createDatabaseClient(env.uri);
try{await client.connect();console.log(JSON.stringify(await bootstrapCheckout(client,client.db(env.name))));}finally{await client.close();}
