import {randomBytes} from "node:crypto";
import {spawn} from "node:child_process";
import {existsSync,rmSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
import path from "node:path";
import {BSON,ObjectId,type Db,type MongoClient} from "mongodb";
import {beforeAll,afterAll,describe,it,expect} from "vitest";
import {loadLocalEnvironment,databaseEnvironment} from "../../database/environment";
import {createDatabaseClient} from "../../database/client";
import {createDemoReceipt,type DemoReceipt} from "../../database/demo/receipt";
import {verifyDemo,demoDataset,exportDemo,validateReviews} from "../../database/demo/verify";
import {DemoLease,keyHash,runId} from "../../database/demo/journal";
import {requireShowcaseOwner} from "../../database/showcase";
import {startSession} from "../../database/account-auth";
import {loadReport,type ReportQuery} from "../../database/reporting";
import {chromium,expect as browserExpect} from "@playwright/test";
import {backupDatabase,restoreDatabase,databaseFingerprint} from "../../database/backup";

describe("owned Phase10 business-producer dataset",()=>{
 const suffix=randomBytes(8).toString("hex"),file=path.resolve(".credentials",`phase10-${suffix}.json`);let r:DemoReceipt,client:MongoClient,db:Db,owned=false;
 const worker=(extra:Record<string,string>={},limit="300")=>new Promise<{code:number|null;output:string}>((resolve,reject)=>{const child=spawn(process.execPath,["node_modules/tsx/dist/cli.mjs","database/demo/worker.ts",file,limit],{windowsHide:true,env:{...process.env,MODEVA_DEMO_WORKER_KEY:r.workerKey,MODEVA_MOCK_PAYMENT_BEARER:r.adapters.payment,MODEVA_MOCK_SHIPMENT_BEARER:r.adapters.shipment,MODEVA_MOCK_REFUND_BEARER:r.adapters.refund,...extra},stdio:["ignore","pipe","pipe"]});let output="";child.stdout.on("data",v=>{output+=v.toString();});child.stderr.on("data",v=>{output+=v.toString();});child.on("error",reject);child.on("exit",code=>resolve({code,output}));});
 const snapshot=async()=>{const out:Record<string,string>={};for(const {name}of await db.listCollections({}, {nameOnly:true}).toArray())if(name!=="sessions")out[name]=BSON.EJSON.stringify(await db.collection(name).find().sort({_id:1}).toArray(),{relaxed:false});return out;};
 beforeAll(async()=>{loadLocalEnvironment();r=createDemoReceipt(file);client=createDatabaseClient(databaseEnvironment().uri);await client.connect();db=client.db(r.database);expect(await db.listCollections().toArray()).toHaveLength(0);owned=true;});
 afterAll(async()=>{try{if(owned&&db.databaseName===r.database&&/^modeva_showcase_[a-f0-9]{16}$/.test(r.database)){const anchor=await db.collection("storeConfig").findOne();if(anchor)await requireShowcaseOwner(db,r.source);await db.dropDatabase();const folder=path.resolve(".demo-data",r.database);if(path.dirname(folder)===path.resolve(".demo-data")&&path.basename(folder)===r.database)rmSync(folder,{recursive:true,force:true});}if(owned&&path.dirname(file)===path.resolve(".credentials")&&path.basename(file)===`phase10-${suffix}.json`)rmSync(file,{force:true});}finally{await client?.close();}});
 it("survives checkout response loss and refuses a concurrent worker before duplicating effects",async()=>{
  // A process interrupted during DDL leaves only empty, unversioned collections.
  await db.createCollection("users");
  const sentinel={_id:new ObjectId(),marker:"foreign occupied data must survive"};await db.collection("users").insertOne(sentinel);const refused=await worker({},"1");expect(refused.output).toContain("DEMO_FOREIGN_DATASET_REFUSED");expect(await db.collection("users").findOne({_id:sentinel._id})).toEqual(sentinel);await db.collection("users").deleteOne({_id:sentinel._id});
  const failed=await worker({MODEVA_DEMO_INTERRUPT_STEP:"checkout"},"1");expect(failed.output).toContain("DEMO_INTERRUPTED_AFTER_EFFECT_FOR_REPLAY_TEST");expect(failed.code).toBe(1);expect(await db.collection("orders").countDocuments()).toBe(1);expect(await db.collection("stockReservations").countDocuments()).toBe(1);expect(await db.collection("couponUsages").countDocuments()).toBe(1);
  const lease=new DemoLease(db,keyHash(r.workerKey));await lease.renew(true);const before=await snapshot();const conflict=await worker({},"1");expect(conflict.code).toBe(1);expect(conflict.output).toContain("DEMO_ANOTHER_WORKER_ACTIVE");expect(await snapshot()).toEqual(before);await lease.release();
  const resumed=await worker({},"1");expect(resumed.output,resumed.output).toContain("DEMO_WORKER_BATCH_FINISHED");expect(resumed.code).toBe(0);expect(await db.collection("orders").countDocuments()).toBe(1);expect(await db.collection("stockReservations").countDocuments()).toBe(1);expect(await db.collection("refunds").countDocuments()).toBe(1);expect(await db.collection("moneyEvents").countDocuments({recordType:"posting",effectType:"refund"})).toBe(1);expect((await db.collection("orders").findOne())!.state).toBe("Returned");
 },240000);
 it("creates all 300 sourced orders and reconciles inventory, quota, money, reviews and replacement purchases",async()=>{
  const before=Date.now(),result=await worker();expect(result.output,result.output).not.toContain('"error"');expect(result.code).toBe(0);expect(Date.now()).toBeGreaterThanOrEqual(before);
  const dataset=await verifyDemo(db,r);expect(dataset.manifest.counts).toMatchObject({products:160,skus:638,categories:11,customers:50,staff:5,orders:300,promotions:10,reviews:56,replacementExamples:6,refunds:12,recognitions:192});expect(dataset.manifest.months&&Object.values(dataset.manifest.months)).toEqual([50,50,50,50,50,50]);expect(await db.listCollections().toArray()).toHaveLength(24);
  const folder=exportDemo(r,dataset);expect(JSON.parse(readFileSync(path.join(folder,"reviews.json"),"utf8"))).toEqual(dataset.reviews);const text=JSON.stringify(dataset);for(const c of r.accounts)expect(text).not.toContain(c.password);expect(text).not.toMatch(/authHandle|lookupVerifier|workerKey/);
  const checkpoints=BSON.EJSON.stringify(await db.collection("policies").find({sourceRef:"SIM-DEMO10:checkpoint"}).toArray());for(const secret of [r.workerKey,r.secret,...Object.values(r.adapters),...r.accounts.map(c=>c.password)])expect(checkpoints).not.toContain(secret);expect(checkpoints).not.toContain("lookupVerifier");
  const orders=await db.collection("orders").find().toArray(),skus=await db.collection("skus").find().toArray();expect(()=>validateReviews([{...dataset.reviews[0],customerId:"000000000000000000000000"},...dataset.reviews.slice(1)],orders,skus)).toThrow("DEMO_REVIEW_PURCHASE_PROOF_INVALID");
 },900000);
 it("matches the real Manager report consumer for the full period and preserves incomplete coverage",async()=>{
  const c=r.accounts.find(c=>c.email==="manager@modeva.test")!,manager=(await startSession(client,db,{loginEmail:c.email,password:c.password})).ref,dataset=await verifyDemo(db,r),q:ReportQuery={start:r.start,end:r.end,asOf:new Date().toISOString(),channel:"web",definitionVersion:"SIM-COM-1"};
  for(const [metric,value]of [["RPT-01",dataset.manifest.reportExpectations.RPT01],["RPT-02",dataset.manifest.reportExpectations.RPT02],["RPT-03","300"]]){const report=await loadReport(client,db,manager,metric,q);expect(report.view.coverage).toBe("complete");expect(metric==="RPT-03"?report.view.value.count:report.view.value.amountVnd).toBe(value);expect(report.sources.length).toBeGreaterThan(0);}
  expect((await loadReport(client,db,manager,"RPT-04",q)).view.value).toMatchObject({numerator:"24",denominator:"300"});expect((await loadReport(client,db,manager,"RPT-05",q)).view.coverage).toBe("incomplete");expect((await loadReport(client,db,manager,"RPT-09",q)).view.value.numerator).toBeNull();
  const customer=r.accounts.find(c=>c.email==="customer@modeva.test")!,ref=(await startSession(client,db,{loginEmail:customer.email,password:customer.password})).ref;await expect(loadReport(client,db,ref,"RPT-03",q)).rejects.toMatchObject({status:403});
 },60000);
 it("restores all 300 orders on an isolated replica set and verifies BSON, stock, money and sourced reports",async()=>{
  const uri=process.env.MODEVA_RECOVERY_TEST_URI,container=process.env.MODEVA_RECOVERY_TOOLS_CONTAINER;if(!uri||!container)throw Error("RECOVERY_REPLICA_SET_FIXTURE_REQUIRED_RUN_VERIFY_RELEASE");
  const folder=path.resolve(".backups",`snapshot-${randomBytes(8).toString("hex")}`),target=`modeva_restore_${randomBytes(8).toString("hex")}`,recovery=createDatabaseClient(uri),started=Date.now();
  await recovery.connect();const clone=recovery.db(target);let retained=false;
  try{
   expect(await clone.listCollections().toArray()).toHaveLength(0);const original=await verifyDemo(db,r),before=await databaseFingerprint(client,db);
   const manifest=await backupDatabase(client,db,folder,{uri:databaseEnvironment().uri,container:process.env.MODEVA_SOURCE_TOOLS_CONTAINER??"modeva-foundation-mongo-1"},r.database);
   const result=await restoreDatabase(recovery,clone,folder,{uri,container});expect(result.fingerprint).toBe(before.fingerprint);expect((await databaseFingerprint(client,db)).fingerprint).toBe(before.fingerprint);expect(await clone.collection("orders").countDocuments()).toBe(300);expect(await clone.collection("inventory").countDocuments()).toBe(638);expect(await clone.collection("refunds").countDocuments()).toBe(12);
   const account=r.accounts.find(c=>c.email==="manager@modeva.test")!,ref=(await startSession(recovery,clone,{loginEmail:account.email,password:account.password})).ref;
   const q:ReportQuery={start:r.start,end:r.end,asOf:new Date().toISOString(),channel:"web",definitionVersion:"SIM-COM-1"};
   for(const [metric,expected]of [["RPT-01",original.manifest.reportExpectations.RPT01],["RPT-02",original.manifest.reportExpectations.RPT02],["RPT-03","300"]]){const report=await loadReport(recovery,clone,ref,metric,q);expect(report.view.coverage).toBe("complete");expect(metric==="RPT-03"?report.view.value.count:report.view.value.amountVnd).toBe(expected);}
   const elapsedMs=Date.now()-started,ageMs=Date.now()-Date.parse(manifest.startedAt);expect(elapsedMs).toBeLessThan(60*60*1000);expect(ageMs).toBeLessThan(24*60*60*1000);
   const evidence=process.env.MODEVA_RECOVERY_EVIDENCE??"docs/09-development/evidence/phase13",receipt=process.env.MODEVA_RECOVERY_RECEIPT;mkdirSync(evidence,{recursive:true});
   writeFileSync(path.join(evidence,"recovery-drill.json"),JSON.stringify({result:"Passed",evidenceType:"Simulated",method:"quiesced mongodump/mongorestore; separate rs_recovery",collections:24,orders:300,inventory:638,refunds:12,sourceFingerprint:before.fingerprint,restoredFingerprint:result.fingerprint,elapsedMs,backupAgeAtVerificationMs:ageMs,targets:{rpoHours:24,rtoMinutes:60,authority:"SIM-COM-12 simulated target, not production SLA"},archiveSha256:manifest.archiveSha256,sourcePreserved:true,scope:"All BSON/validators/indexes verified; restored live Manager reports RPT01/02/03 match; external assets/config/hosting disaster recovery remains separate"},null,2)+"\n");
   if(receipt&&process.env.MODEVA_KEEP_RECOVERY_FIXTURE==="true"){const dest=path.resolve(receipt);expect(path.dirname(dest)).toBe(path.resolve(".credentials"));writeFileSync(dest,JSON.stringify({database:target,folder,start:r.start,end:r.end,accounts:r.accounts}),{mode:0o600});retained=true;}
  }finally{if(!retained){await clone.dropDatabase();if(path.dirname(folder)===path.resolve(".backups")&&existsSync(folder)){for(const name of ["manifest.json","snapshot.archive.gz"]){const f=path.join(folder,name);if(existsSync(f))rmSync(f);}const {rmdirSync}=await import("node:fs");rmdirSync(folder);}}await recovery.close();}
 },180000);
 it("renders the 300-order report and source pagination in the selected desktop and mobile identity",async()=>{
  const origin="http://127.0.0.1:4850",server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","4850"],{windowsHide:true,env:{...process.env,MONGODB_DB:r.database,SESSION_PASSWORD:r.secret,APP_ORIGIN:origin},stdio:"ignore"});
  const evidence=process.env.MODEVA_DEMO_EVIDENCE??"docs/10-demo-data/evidence/runtime";let browser:Awaited<ReturnType<typeof chromium.launch>>|undefined;
  try{
   let ready=false;for(let i=0;i<180;i++){try{if((await fetch(`${origin}/api/health/live`)).ok){ready=true;break;}}catch{/* Wait for the owned test server to start. */}await new Promise(resolve=>setTimeout(resolve,250));}expect(ready).toBe(true);
   browser=await chromium.launch({channel:process.env.CI?undefined:"chrome"});const context=await browser.newContext(),page=await context.newPage(),c=r.accounts.find(c=>c.email==="manager@modeva.test")!;
   expect((await page.request.post(`${origin}/api/v1/auth/session`,{headers:{Origin:origin,"X-Modeva-Intent":"web","Content-Type":"application/json"},data:{loginEmail:c.email,password:c.password}})).status()).toBe(200);
   const q=new URLSearchParams({metric:"RPT-03",start:r.start,end:r.end,asOf:new Date().toISOString(),channel:"web",definitionVersion:"SIM-COM-1"});mkdirSync(evidence,{recursive:true});
   for(const width of [390,1440]){await page.setViewportSize({width,height:1000});await page.goto(`${origin}/van-hanh/bao-cao?${q}`);await browserExpect(page.getByRole("heading",{name:"Mỗi con số, một nguồn."})).toBeVisible();await browserExpect(page.getByText("Coverage: complete",{exact:false})).toBeVisible();await browserExpect(page.getByRole("link",{name:"Nguồn tiếp theo →"})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:`${evidence}/report-${width}.png`,fullPage:true});}
   const response=await page.request.get(`${origin}/api/v1/ops/reports/RPT-03?${q.toString().replace(/^metric=RPT-03&/,"")}`);expect(response.status()).toBe(200);expect((await response.json()).data.value.count).toBe("300");await browserExpect(page.getByText("33B Tân Trụ",{exact:false})).toBeVisible();
  }finally{await browser?.close();server.kill();await new Promise<void>(resolve=>{if(server.exitCode!==null)resolve();else server.once("exit",()=>resolve());});}
 },120000);
 it("complete seed replay and verify are read-only, preserve edits, and refuse changed exports or ownership",async()=>{
  const before=await snapshot();expect((await worker()).code).toBe(0);await verifyDemo(db,r);expect(await snapshot()).toEqual(before);
  const dataset=await verifyDemo(db,r),folder=exportDemo(r,dataset),exportFile=path.join(folder,"reviews.json"),original=readFileSync(exportFile,"utf8");writeFileSync(exportFile,"user edit");expect(()=>exportDemo(r,dataset)).toThrow("DEMO_EXPORT_CHANGED_NO_OVERWRITE");expect(readFileSync(exportFile,"utf8")).toBe("user edit");writeFileSync(exportFile,original);
  const p=(await db.collection("products").findOne())!;await db.collection("products").updateOne({_id:p._id},{$set:{description:"User edit preserved"}});await expect(verifyDemo(db,r)).rejects.toThrow("SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE");expect((await worker()).code).toBe(1);expect((await db.collection("products").findOne({_id:p._id}))!.description).toBe("User edit preserved");await db.collection("products").replaceOne({_id:p._id},p);
  const root=(await db.collection("policies").findOne({_id:runId}))!;const data=BSON.EJSON.parse(root.contentText);await db.collection("policies").updateOne({_id:root._id},{$set:{contentText:BSON.EJSON.stringify({...data,owner:"foreign-owner"},{relaxed:false})}});await expect(verifyDemo(db,r)).rejects.toThrow("DEMO_COMPLETE_RECEIPT_REQUIRED");const failed=await worker();expect(failed.output).toContain("DEMO_CHECKPOINT_OWNERSHIP_REQUIRED");await db.collection("policies").replaceOne({_id:root._id},root);expect(existsSync(file)).toBe(true);
  // A projection edit that still satisfies BSON validation is detected by the ledger consumer.
  const b=(await db.collection("inventory").findOne({q:{$gt:10}}))!;await db.collection("inventory").updateOne({_id:b._id},{$inc:{q:1}});await expect(demoDataset(db,r)).rejects.toThrow("DEMO_BALANCE_MISMATCH");await db.collection("inventory").replaceOne({_id:b._id},b);expect(await verifyDemo(db,r)).toBeTruthy();expect(new ObjectId(p._id)).toEqual(p._id);
  const config=(await db.collection("storeConfig").findOne())!;await db.collection("storeConfig").updateOne({_id:config._id},{$set:{policyBindings:config.policyBindings.filter((b:{policyKey:string})=>b.policyKey!=="commerce.checkout")}});await expect(verifyDemo(db,r)).rejects.toThrow("DEMO_POLICY_BINDINGS_CHANGED");await db.collection("storeConfig").replaceOne({_id:config._id},config);
 },60000);
});
