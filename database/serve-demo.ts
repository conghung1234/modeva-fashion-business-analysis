import {spawn} from "node:child_process";
import {readDemoReceipt,receiptPath} from "./demo/receipt";
import {loadLocalEnvironment,databaseEnvironment} from "./environment";
import {createDatabaseClient} from "./client";
import {verifyDemo} from "./demo/verify";
async function main(){
 loadLocalEnvironment();const r=readDemoReceipt(receiptPath()),client=createDatabaseClient(databaseEnvironment().uri);
 try{await client.connect();await verifyDemo(client.db(r.database),r);}finally{await client.close();}
 const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","4800"],{stdio:"inherit",windowsHide:true,env:{...process.env,MONGODB_DB:r.database,APP_ORIGIN:"http://127.0.0.1:4800",SESSION_PASSWORD:r.secret,MODEVA_MOCK_PAYMENT_BEARER:r.adapters.payment,MODEVA_MOCK_SHIPMENT_BEARER:r.adapters.shipment,MODEVA_MOCK_REFUND_BEARER:r.adapters.refund}});
 child.on("error",()=>{console.error("DEMO_SERVER_START_FAILED");process.exitCode=1;});child.on("exit",code=>{process.exitCode=code??1;});
}
main().catch((e:unknown)=>{console.error(e instanceof Error&&/^[A-Z_]+$/.test(e.message)?e.message:"DEMO_SEED_AND_VERIFICATION_REQUIRED");process.exitCode=1;});
