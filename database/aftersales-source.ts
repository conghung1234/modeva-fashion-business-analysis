import { parseArgs } from "node:util";
import fs from "node:fs";
import { createDatabaseClient } from "./client";
import { loadLocalEnvironment,assertLocalDemoSetup } from "./environment";
import { registerReturnSource } from "./returns";
import { registerReturnQualification } from "./return-stock";
import { registerRefundSource,authorizeRefundSource,ingestMockRefund } from "./refunds";
loadLocalEnvironment();const env=assertLocalDemoSetup(process.env),client=createDatabaseClient(env.uri),{values:v}=parseArgs({options:{file:{type:"string"},kind:{type:"string"},key:{type:"string"}}});
try{if(!v.file||!["receipt","qualification","refund","refund-event"].includes(v.kind??""))throw new Error("SOURCE_FILE_AND_KIND_REQUIRED");const input=JSON.parse(fs.readFileSync(v.file,"utf8"));await client.connect();const db=client.db(env.name);if(v.kind==="receipt")console.log(JSON.stringify(await registerReturnSource(client,db,input)));else if(v.kind==="qualification")console.log(JSON.stringify(await registerReturnQualification(client,db,input)));else if(v.kind==="refund")console.log(JSON.stringify(await registerRefundSource(client,db,input)));else{if(!v.key||!/^[A-Za-z0-9_-]{8,100}$/.test(v.key))throw new Error("KEY_REQUIRED");authorizeRefundSource(`Bearer ${process.env.MODEVA_MOCK_REFUND_BEARER??""}`,"modeva.mock-refunds");console.log(JSON.stringify(await ingestMockRefund(client,db,input,v.key)));}}catch{console.error("AFTERSALES_SOURCE_NOT_APPLIED: check original case/refund intent, independent source, current quantity and actual source time. No reset/credentials printed.");process.exitCode=1;}finally{await client.close();}
