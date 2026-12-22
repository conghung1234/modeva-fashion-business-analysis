import {spawn} from "node:child_process";
import {loadLocalEnvironment} from "./environment";
import {createDemoReceipt,readDemoReceipt,receiptPath} from "./demo/receipt";
import {createDatabaseClient} from "./client";
import {databaseEnvironment} from "./environment";
import {verifyDemo,exportDemo} from "./demo/verify";
async function main(){
 loadLocalEnvironment();const args=process.argv.slice(2);if(args.some(a=>!/^--(?:verify|export)$/.test(a)&&!/^--receipt=.+$/.test(a)&&!/^--stop-after=(?:[1-9]|[1-9][0-9]|[12][0-9]{2}|300)$/.test(a)))throw new Error("DEMO_ARGUMENT_INVALID");
 const file=receiptPath(args.find(x=>x.startsWith("--receipt="))?.slice(10)),readonly=args.includes("--verify")||args.includes("--export"),r=readonly?readDemoReceipt(file):createDemoReceipt(file);
 if(readonly){const client=createDatabaseClient(databaseEnvironment().uri);try{await client.connect();const dataset=await verifyDemo(client.db(r.database),r);if(args.includes("--export"))exportDemo(r,dataset);console.log(JSON.stringify(dataset.manifest));}finally{await client.close();}return;}
 const stop=args.find(x=>x.startsWith("--stop-after="))?.slice(13)??"300";
 const child=spawn(process.execPath,["node_modules/tsx/dist/cli.mjs","database/demo/worker.ts",file,stop],{stdio:"inherit",windowsHide:true,env:{...process.env,MODEVA_DEMO_WORKER_KEY:r.workerKey,MODEVA_MOCK_PAYMENT_BEARER:r.adapters.payment,MODEVA_MOCK_SHIPMENT_BEARER:r.adapters.shipment,MODEVA_MOCK_REFUND_BEARER:r.adapters.refund}});
 child.on("error",()=>{console.error("DEMO_WORKER_START_FAILED");process.exitCode=1;});child.on("exit",code=>{process.exitCode=code??1;});
}
main().catch((e:unknown)=>{console.error(e instanceof Error&&/^[A-Z_]+$/.test(e.message)?e.message:"DEMO_SETUP_FAILED");process.exitCode=1;});
