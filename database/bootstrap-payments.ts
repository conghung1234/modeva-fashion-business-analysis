import { createDatabaseClient } from "./client";
import { loadLocalEnvironment,assertLocalDemoSetup } from "./environment";
import { bootstrapPayments } from "./payment-policy";
import fs from "node:fs";
import { randomBytes } from "node:crypto";
loadLocalEnvironment();const env=assertLocalDemoSetup(process.env),client=createDatabaseClient(env.uri);
if(!process.env.MODEVA_MOCK_PAYMENT_BEARER){fs.appendFileSync(".env.local",`\nMODEVA_MOCK_PAYMENT_BEARER=${randomBytes(48).toString("hex")}\n`,{mode:0o600});process.loadEnvFile(".env.local");}
try{await client.connect();console.log(JSON.stringify(await bootstrapPayments(client,client.db(env.name))));}finally{await client.close();}
