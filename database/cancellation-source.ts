import { parseArgs } from "node:util";
import fs from "node:fs";
import { createDatabaseClient } from "./client";
import { loadLocalEnvironment,assertLocalDemoSetup } from "./environment";
import { registerCancellationEvidence,authorizeCancellationStop,ingestCancellationStop } from "./cancellation-records";
loadLocalEnvironment();const env=assertLocalDemoSetup(process.env),client=createDatabaseClient(env.uri),{values:v}=parseArgs({options:{file:{type:"string"},stop:{type:"boolean"},key:{type:"string"}}});
try{if(!v.file)throw new Error("SOURCE_FILE_REQUIRED");const input=JSON.parse(fs.readFileSync(v.file,"utf8"));await client.connect();if(v.stop){if(!v.key||!/^[A-Za-z0-9_-]{8,100}$/.test(v.key))throw new Error("KEY_REQUIRED");authorizeCancellationStop(`Bearer ${process.env.MODEVA_MOCK_CANCELLATION_BEARER??""}`,"modeva.mock-cancellations");console.log(JSON.stringify(await ingestCancellationStop(client,client.db(env.name),input,v.key)));}else console.log(JSON.stringify(await registerCancellationEvidence(client,client.db(env.name),input)));}catch{console.error("CANCELLATION_SOURCE_NOT_APPLIED: check independent custody/stop fixture, original intent, current version/time; no source reset or credentials printed.");process.exitCode=1;}finally{await client.close();}
