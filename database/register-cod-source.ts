import { parseArgs } from "node:util";
import { createDatabaseClient } from "./client";
import { loadLocalEnvironment,assertLocalDemoSetup } from "./environment";
import { registerCodSource } from "./cod-records";
loadLocalEnvironment();const env=assertLocalDemoSetup(process.env),client=createDatabaseClient(env.uri);
const{values:v}=parseArgs({options:{payment:{type:"string"},ref:{type:"string"},economic:{type:"string"},kind:{type:"string"},gross:{type:"string"},fee:{type:"string"},net:{type:"string"},at:{type:"string"}}});
const known=(v:string|undefined)=>v==="unknown"?null:v;
try{await client.connect();console.log(JSON.stringify(await registerCodSource(client,client.db(env.name),{paymentId:v.payment,sourceReceiptRef:v.ref,economicRef:v.economic,kind:v.kind,grossVnd:known(v.gross),feeVnd:known(v.fee),netVnd:known(v.net),occurredAt:known(v.at)})));}catch{console.error("COD_SOURCE_NOT_APPLIED: check actual independent fixture, payment, economic identity, amounts and time; no reset or credentials printed.");process.exitCode=1;}finally{await client.close();}
