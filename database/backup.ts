import fs from "node:fs";
import path from "node:path";
import {createHash,randomBytes} from "node:crypto";
import {spawnSync} from "node:child_process";
import {BSON,type Db,type MongoClient} from "mongodb";
import {collectionDefinitions,migrationChecksum,migrationVersion} from "./schema";
import {migrateDatabase,requireReplicaSet} from "./migrations";

const maxBytes=64*1024*1024,names=collectionDefinitions.map(c=>c.name).sort();
const sha=(bytes:Buffer|string)=>createHash("sha256").update(bytes).digest("hex");
type Entry={name:string;documents:number;sha256:string};
export type BackupManifest={format:"MODEVA-MONGODUMP-1";migrationVersion:string;migrationChecksum:string;sourceDatabase:string;startedAt:string;completedAt:string;consistency:"operator-quiesced";entries:Entry[];fingerprint:string;archiveBytes:number;archiveSha256:string};
export type ToolConnection={uri:string;container?:string};
function fail(code:string):never{throw new Error(code);}
function privateFolder(folder:string){
 const base=path.resolve(".backups"),target=path.resolve(folder);
 if(path.dirname(target)!==base||!/^snapshot-[a-f0-9]{16}$/.test(path.basename(target)))fail("BACKUP_PRIVATE_PATH_REQUIRED");
 if(!fs.existsSync(base))fs.mkdirSync(base,{mode:0o700});
 if(fs.lstatSync(base).isSymbolicLink()||fs.realpathSync(base)!==base)fail("BACKUP_PRIVATE_PATH_REQUIRED");return target;
}
export async function databaseFingerprint(client:MongoClient,db:Db){
 await migrateDatabase(client,db,true);
 if(JSON.stringify((await db.listCollections({}, {nameOnly:true}).toArray()).map(c=>c.name).sort())!==JSON.stringify(names))fail("BACKUP_COLLECTION_SCOPE_MISMATCH");
 return client.withSession(async session=>{
  const entries=await session.withTransaction(async()=>{
   const rows:Entry[]=[];
   for(const name of names){const hash=createHash("sha256");let documents=0;for await(const row of db.collection(name).find({}, {session,promoteValues:false}).sort({_id:1})){hash.update(BSON.EJSON.stringify(row,{relaxed:false})+"\n");documents++;}rows.push({name,documents,sha256:hash.digest("hex")});}
   return rows;
  },{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}});
  if(!entries)fail("BACKUP_FINGERPRINT_FAILED");return{entries,fingerprint:sha(JSON.stringify(entries))};
 });
}
function mongoTool(tool:"mongodump"|"mongorestore",connection:ToolConnection,args:string[],input?:Buffer){
 const token=randomBytes(8).toString("hex"),container=connection.container;
 if(container&&!/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$/.test(container))fail("MONGO_TOOLS_CONTAINER_INVALID");
 const local=path.resolve(".credentials",`mongo-tools-${token}.yaml`),config=container?`/tmp/modeva-tools-${token}.yaml`:local;
 const content=JSON.stringify({uri:connection.uri})+"\n";
 try{
  if(container){const r=spawnSync("docker",["exec","-i",container,"sh","-c",`umask 077; cat > '${config}'`],{input:content,windowsHide:true,timeout:10000});if(r.error||r.status!==0)fail("MONGO_TOOLS_CONFIG_FAILED");}
  else{fs.mkdirSync(path.dirname(local),{recursive:true,mode:0o700});fs.writeFileSync(local,content,{flag:"wx",mode:0o600});}
  const command=container?"docker":tool,argv=container?["exec","-i",container,tool,`--config=${config}`,...args]:[`--config=${config}`,...args];
  const result=spawnSync(command,argv,{input,windowsHide:true,timeout:120000,maxBuffer:maxBytes});
  // Tool diagnostics may contain credentials: never print raw output.
  if(result.error||result.status!==0)fail(tool==="mongodump"?"MONGODUMP_FAILED":"MONGORESTORE_FAILED_PARTIAL_TARGET_RETAINED");return result.stdout;
 }finally{
  if(container)spawnSync("docker",["exec",container,"rm","-f",config],{windowsHide:true,timeout:10000,stdio:"ignore"});
  else if(fs.existsSync(local))fs.unlinkSync(local);
 }
}
export async function backupDatabase(client:MongoClient,db:Db,folder:string,connection:ToolConnection,quiescedDatabase:string){
 if(quiescedDatabase!==db.databaseName)fail("BACKUP_QUIESCED_CONFIRMATION_REQUIRED");
 const target=privateFolder(folder);if(fs.existsSync(target))fail("BACKUP_PATH_OCCUPIED");
 const startedAt=new Date().toISOString(),before=await databaseFingerprint(client,db);
 const archive=mongoTool("mongodump",connection,[`--db=${db.databaseName}`,"--archive","--gzip"]);
 const after=await databaseFingerprint(client,db);if(before.fingerprint!==after.fingerprint)fail("BACKUP_WRITERS_NOT_QUIESCED");
 if(!archive.length||archive.length>maxBytes)fail("BACKUP_BOUNDED_SIZE_EXCEEDED");
 const manifest:BackupManifest={format:"MODEVA-MONGODUMP-1",migrationVersion,migrationChecksum,sourceDatabase:db.databaseName,startedAt,completedAt:new Date().toISOString(),consistency:"operator-quiesced",...before,archiveBytes:archive.length,archiveSha256:sha(archive)};
 fs.mkdirSync(target,{mode:0o700});fs.writeFileSync(path.join(target,"snapshot.archive.gz"),archive,{flag:"wx",mode:0o600});
 fs.writeFileSync(path.join(target,"manifest.json"),JSON.stringify(manifest,null,2)+"\n",{flag:"wx",mode:0o600});return manifest;
}
export function readBackup(folder:string){
 const target=privateFolder(folder);if(!fs.existsSync(target)||fs.lstatSync(target).isSymbolicLink())fail("BACKUP_PRIVATE_PATH_REQUIRED");
 if(JSON.stringify(fs.readdirSync(target).sort())!==JSON.stringify(["manifest.json","snapshot.archive.gz"]))fail("BACKUP_FILE_SCOPE_MISMATCH");
 const manifestFile=path.join(target,"manifest.json"),archiveFile=path.join(target,"snapshot.archive.gz");
 for(const [file,max]of [[manifestFile,65536],[archiveFile,maxBytes]]as const){const info=fs.lstatSync(file);if(!info.isFile()||info.isSymbolicLink()||info.size>max)fail("BACKUP_FILE_INVALID");}
 const m=JSON.parse(fs.readFileSync(manifestFile,"utf8")) as BackupManifest;
 if(m.format!=="MODEVA-MONGODUMP-1"||m.migrationVersion!==migrationVersion||m.migrationChecksum!==migrationChecksum||m.consistency!=="operator-quiesced"||!Array.isArray(m.entries)||JSON.stringify(m.entries.map(e=>e.name))!==JSON.stringify(names)||!/^[a-z][a-z0-9_]{2,62}$/.test(m.sourceDatabase)||!Number.isFinite(Date.parse(m.startedAt))||!Number.isFinite(Date.parse(m.completedAt))||Date.parse(m.completedAt)<Date.parse(m.startedAt))fail("BACKUP_MANIFEST_INVALID");
 if(m.entries.some(e=>!Number.isSafeInteger(e.documents)||e.documents<0||!/^[a-f0-9]{64}$/.test(e.sha256))||m.fingerprint!==sha(JSON.stringify(m.entries)))fail("BACKUP_MANIFEST_INVALID");
 const archive=fs.readFileSync(archiveFile);if(archive.length!==m.archiveBytes||sha(archive)!==m.archiveSha256)fail("BACKUP_CONTENT_MISMATCH");return{manifest:m,archive};
}
export async function restoreDatabase(client:MongoClient,target:Db,folder:string,connection:ToolConnection){
 if(!/^modeva_restore_[a-f0-9]{16}$/.test(target.databaseName))fail("RESTORE_FRESH_NAMESPACE_REQUIRED");
 const {manifest,archive}=readBackup(folder);if(manifest.sourceDatabase===target.databaseName)fail("RESTORE_SOURCE_EQUALS_TARGET");
 await requireReplicaSet(target);if((await target.listCollections({}, {nameOnly:true}).toArray()).length)fail("RESTORE_TARGET_OCCUPIED");const started=Date.now();
 const config=collectionDefinitions.find(d=>d.name==="storeConfig")!;
 await target.createCollection(config.name,{validator:config.validator,validationLevel:"strict",validationAction:"error"});
 mongoTool("mongorestore",connection,["--archive","--gzip","--stopOnError","--numParallelCollections=1",...names.map(n=>`--nsInclude=${manifest.sourceDatabase}.${n}`),`--nsFrom=${manifest.sourceDatabase}.*`,`--nsTo=${target.databaseName}.*`],archive);
 const restored=await databaseFingerprint(client,target);if(restored.fingerprint!==manifest.fingerprint)fail("RESTORE_VERIFICATION_MISMATCH");
 return{result:"Passed",targetDatabase:target.databaseName,fingerprint:restored.fingerprint,collections:names.length,documents:manifest.entries.reduce((n,e)=>n+e.documents,0),elapsedMs:Date.now()-started,recoveryPoint:{startedAt:manifest.startedAt,completedAt:manifest.completedAt},limit:"Measured quiesced logical DB restore only; no production RPO/RTO SLA, live-write/oplog/PITR, external assets or provider backup claim"};
}
