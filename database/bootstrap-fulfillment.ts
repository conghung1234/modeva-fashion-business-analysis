import fs from "node:fs";
import { registerPhysicalSource } from "./fulfillment";
import { parseArgs } from "node:util";
import { createDatabaseClient } from "./client";
import { loadLocalEnvironment,assertLocalDemoSetup } from "./environment";
import { bootstrapFulfillment,delegateFulfillment } from "./fulfillment-policy";
loadLocalEnvironment();const env=assertLocalDemoSetup(process.env),client=createDatabaseClient(env.uri);
const{values}=parseArgs({options:{source:{type:"string"},delegate:{type:"string"},version:{type:"string"},key:{type:"string"},reason:{type:"string"}}});
try{await client.connect();const db=client.db(env.name);if(values.source){console.log(JSON.stringify(await registerPhysicalSource(client,db,JSON.parse(fs.readFileSync(values.source,"utf8")))));}else if(values.delegate){if(!values.version||!values.key||!values.reason)throw new Error("DELEGATION_ARGUMENTS_REQUIRED");const u=await db.collection("users").findOne({loginKey:values.delegate.toLowerCase()});if(!u)throw new Error("DELEGATION_TARGET_REQUIRED");console.log(JSON.stringify(await delegateFulfillment(client,db,{userId:u._id.toHexString(),expected:values.version,key:values.key,reason:values.reason})));}else console.log(JSON.stringify(await bootstrapFulfillment(client,db)));}catch{console.error("FULFILLMENT_SETUP_FAILED_NO_RESET: check policy, current verified Manager, version/key/reason; no credentials printed.");process.exitCode=1;}finally{await client.close();}
