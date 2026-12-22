import {createDatabaseClient} from "../client";
import {databaseEnvironment} from "../environment";
import {requireShowcaseOwner} from "../showcase";
import {migrateDatabase} from "../migrations";
import {readDemoReceipt} from "./receipt";
import {installDemoClock} from "./clock";
import {DemoLease,metadata,runId,keyHash} from "./journal";
import {demoBootstrap} from "./bootstrap";
import {demoPlan} from "./plan";
import {seedDemoOrder,type SeedOrderResult} from "./order-flow";
import {verifyDemo,demoDataset,exportDemo} from "./verify";
import {BSON} from "mongodb";

async function main(){
 const r=readDemoReceipt(process.argv[2]),client=createDatabaseClient(databaseEnvironment().uri);
 if(process.env.MODEVA_DEMO_WORKER_KEY!==r.workerKey)throw new Error("DEMO_ISOLATED_WORKER_REQUIRED");
 await client.connect();const db=client.db(r.database);let clock:ReturnType<typeof installDemoClock>|undefined,lease:DemoLease|undefined;
 try{
  const names=await db.listCollections({}, {nameOnly:true}).toArray();
  if(names.length){
   const anchor=names.some(n=>n.name==="storeConfig")&&await db.collection("storeConfig").findOne();
   if(!anchor){for(const {name}of names)if(await db.collection(name).findOne())throw new Error("DEMO_FOREIGN_DATASET_REFUSED");}
   else{await requireShowcaseOwner(db,r.source);const saved=await db.collection("policies").findOne({_id:runId});if(saved){const data=BSON.EJSON.parse(saved.contentText);if(data.owner!==keyHash(r.workerKey))throw new Error("DEMO_CHECKPOINT_OWNERSHIP_REQUIRED");if(data.phase==="complete"){const dataset=await verifyDemo(db,r);exportDemo(r,dataset);console.log(JSON.stringify(dataset.manifest));return;}}else if(await db.collection("users").countDocuments())throw new Error("DEMO_FOREIGN_DATASET_REFUSED");}
  }
  clock=installDemoClock(r.database,r.source,r.workerKey);clock.set(r.catalogueAt);
  await migrateDatabase(client,db,false,r.source,new Date(r.catalogueAt));
  const row=await metadata(db,runId,"run",keyHash(r.workerKey));
  if(row.data.phase==="complete"){console.log("DEMO_ALREADY_COMPLETE_USE_VERIFY");return;}
  lease=new DemoLease(db,keyHash(r.workerKey));await lease.renew(true);
  const {stock,promotions}=await demoBootstrap(client,db,r,lease,clock.set),completed=new Map<string,SeedOrderResult>();
  const stop=Number(process.argv[3]??300);if(!Number.isInteger(stop)||stop<1||stop>300)throw new Error("DEMO_STOP_LIMIT_INVALID");
  for(const plan of demoPlan(r.start)){
   const result=await seedDemoOrder(client,db,r,lease,clock.set,plan,stock,promotions,plan.replacementFor?completed.get(plan.replacementFor):undefined);completed.set(plan.key,result);
   if((plan.sequence+1)%25===0)console.log(`DEMO_ORDERS_${plan.sequence+1}_OF_300`);
   if(plan.sequence+1===stop){console.log("DEMO_WORKER_BATCH_FINISHED");break;}
  }
  if(completed.size===300){clock.restore();const dataset=await demoDataset(db,r);exportDemo(r,dataset);await lease.finish({fingerprint:dataset.manifest.fingerprint});console.log(JSON.stringify(dataset.manifest));}
 }finally{try{if(lease)await lease.release();}finally{clock?.restore();await client.close();}}
}
main().catch((e:unknown)=>{const value=e as {message?:string;code?:string;details?:unknown};console.error(JSON.stringify({error:value.message?.match(/^[A-Z_0-9: -]+$/)?value.message:"DEMO_WORKER_FAILED",code:value.code??null,location:(e as Error).stack?.split("\n").slice(1,4)}));process.exitCode=1;});
