import {BSON,Long,ObjectId,type Db,type Document} from "mongodb";
import {createHash,randomBytes} from "node:crypto";
import {record} from "../account-policy";
import {demoVersion,realDate} from "./plan";
export const runId=new ObjectId("720000000000000000000001"),checkpointSource="SIM-DEMO10:checkpoint";
export const keyHash=(key:string)=>createHash("sha256").update(key).digest("hex");
type Data={version:string;owner:string;phase?:string;lease?:{token:string;until:number}|null;steps?:Record<string,{at:string;args:unknown;result?:unknown;done:boolean}>;result?:unknown};
type MetaRow={document:Document;data:Data};
export async function metadata(db:Db,id:ObjectId,key:string,owner:string):Promise<MetaRow>{
 const old=await db.collection("policies").findOne({_id:id});
 if(old){const data=BSON.EJSON.parse(old.contentText) as Data;if(old.sourceRef!==checkpointSource||data.version!==demoVersion||data.owner!==owner)throw new Error("DEMO_CHECKPOINT_OWNERSHIP_REQUIRED");return{document:old,data};}
 const data:Data={version:demoVersion,owner,steps:{},...(id.equals(runId)?{phase:"building",lease:null}:{})};
 const doc={...record(checkpointSource,null,id),policyKey:`technical.demo10.${key}`,revision:Long.ONE,coverage:"complete",kind:"normalization",state:"proposed",contentText:BSON.EJSON.stringify(data,{relaxed:false}),rules:null,effectiveFrom:null,effectiveTo:null,authorityRef:"SIM-DEMO10:metadata-not-business-authority",assetKey:null};
 try{await db.collection("policies").insertOne(doc);}catch(e){if((e as {code?:number}).code===11000)return metadata(db,id,key,owner);throw e;}
 return{document:doc as Document,data};
}
async function save(db:Db,row:Awaited<ReturnType<typeof metadata>>){const r=await db.collection("policies").updateOne({_id:row.document._id,version:row.document.version,sourceRef:checkpointSource},{$set:{contentText:BSON.EJSON.stringify(row.data,{relaxed:false})},$inc:{version:Long.ONE}});if(r.modifiedCount!==1)throw new Error("DEMO_CONCURRENT_RUN_REJECTED");row.document.version=row.document.version.add(Long.ONE);}
export class DemoLease{
 readonly token=randomBytes(24).toString("hex");
 constructor(readonly db:Db,readonly owner:string){}
 async renew(claim=false){const row=await metadata(this.db,runId,"run",this.owner),lease=row.data.lease;if(row.data.phase==="complete")throw new Error("DEMO_ALREADY_COMPLETE");if(lease&&lease.token!==this.token&&(!claim||lease.until>realDate.now()))throw new Error("DEMO_ANOTHER_WORKER_ACTIVE");row.data.lease={token:this.token,until:realDate.now()+120000};await save(this.db,row);}
 async finish(result:unknown){await this.renew();const row=await metadata(this.db,runId,"run",this.owner);if(row.data.lease?.token!==this.token)throw new Error("DEMO_LEASE_LOST");row.data.phase="complete";row.data.result=result;row.data.lease=null;await save(this.db,row);}
 async release(){const row=await metadata(this.db,runId,"run",this.owner);if(row.data.phase!=="complete"&&row.data.lease?.token===this.token){row.data.lease=null;await save(this.db,row);}}
}
export class DemoJournal{
 private constructor(readonly lease:DemoLease,readonly row:Awaited<ReturnType<typeof metadata>>,readonly at:string,readonly setTime:(at:string)=>void){}
 static async open(lease:DemoLease,number:number,at:string,setTime:(at:string)=>void){await lease.renew();const row=await metadata(lease.db,new ObjectId("73"+number.toString(16).padStart(22,"0")),`part-${number}`,lease.owner);return new DemoJournal(lease,row,at,setTime);}
 get finished(){return this.row.data.result;}
 get resumeTime(){const times=Object.values(this.row.data.steps??{}).map(x=>x.at).sort();return times.at(-1)??this.at;}
 async step<A,T>(label:string,make:()=>A|Promise<A>,execute:(args:A)=>Promise<T>):Promise<T>{
  const steps=this.row.data.steps??={},old=steps[label];
  if(old?.done){this.setTime(old.at);return old.result as T;}
  await this.lease.renew();
  if(!old){const at=new realDate(new realDate(this.at).getTime()+(Object.keys(steps).length+1)*1000).toISOString();this.setTime(at);steps[label]={at,args:await make(),done:false};this.row.data.steps=steps;await save(this.lease.db,this.row);}else this.setTime(old.at);
  const entry=steps[label],result=await execute(entry.args as A);
  if(process.env.MODEVA_DEMO_INTERRUPT_STEP===label)throw new Error("DEMO_INTERRUPTED_AFTER_EFFECT_FOR_REPLAY_TEST");
  await this.lease.renew();entry.result=result;entry.done=true;await save(this.lease.db,this.row);return result;
 }
 async finish(result:unknown){await this.lease.renew();this.row.data.result=result;await save(this.lease.db,this.row);}
}
