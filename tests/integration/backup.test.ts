import fs from "node:fs";
import path from "node:path";
import {randomBytes} from "node:crypto";
import {describe,it,expect,beforeAll,afterAll} from "vitest";
import type {Db,MongoClient} from "mongodb";
import {createDatabaseClient} from "../../database/client";
import {assertLocalDemoSetup,loadLocalEnvironment} from "../../database/environment";
import {migrateDatabase} from "../../database/migrations";
import {seedDatabase} from "../../database/seeding";
import {backupDatabase,readBackup,restoreDatabase,databaseFingerprint,type ToolConnection} from "../../database/backup";

describe("quiesced MongoDB Database Tools recovery guards",()=>{
 const suffix=randomBytes(8).toString("hex"),name=`modeva_test_${suffix}`,folder=path.resolve(".backups",`snapshot-${suffix}`),targets=new Set<string>();let client:MongoClient,db:Db,connection:ToolConnection;
 const target=()=>{const n=`modeva_restore_${randomBytes(8).toString("hex")}`;targets.add(n);return client.db(n);};
 beforeAll(async()=>{loadLocalEnvironment();const env=assertLocalDemoSetup({...process.env,MONGODB_DB:name});client=createDatabaseClient(env.uri);await client.connect();db=client.db(name);expect(await db.listCollections().toArray()).toHaveLength(0);await migrateDatabase(client,db);await seedDatabase(client,db);connection={uri:env.uri,container:process.env.MODEVA_SOURCE_TOOLS_CONTAINER??"modeva-foundation-mongo-1"};});
 afterAll(async()=>{try{for(const n of [name,...targets])if(n===name||/^modeva_restore_[a-f0-9]{16}$/.test(n))await client.db(n).dropDatabase();if(path.dirname(folder)===path.resolve(".backups")&&fs.existsSync(folder)){for(const name of ["manifest.json","snapshot.archive.gz"]){const f=path.join(folder,name);if(fs.existsSync(f))fs.unlinkSync(f);}fs.rmdirSync(folder);}}finally{await client?.close();}});
 it("backs up and restores real BSON, validators and indexes without reseeding or changing its source",async()=>{
  const before=await databaseFingerprint(client,db),manifest=await backupDatabase(client,db,folder,connection,name),clone=target();expect(manifest.entries).toHaveLength(24);expect(manifest.fingerprint).toBe(before.fingerprint);expect(readBackup(folder).manifest).toEqual(manifest);
  expect(await restoreDatabase(client,clone,folder,connection)).toMatchObject({result:"Passed",collections:24,fingerprint:before.fingerprint});expect(await databaseFingerprint(client,clone)).toEqual(before);expect(await databaseFingerprint(client,db)).toEqual(before);
 },120000);
 it("refuses non-quiesced dumps, corrupted archives and occupied or non-recovery targets before overwriting data",async()=>{
  await expect(backupDatabase(client,db,folder+"0",connection,"")).rejects.toThrow("BACKUP_QUIESCED_CONFIRMATION_REQUIRED");await expect(restoreDatabase(client,db,folder,connection)).rejects.toThrow("RESTORE_FRESH_NAMESPACE_REQUIRED");
  const occupied=target();await occupied.collection("sentinel").insertOne({owner:"preserve-me"});await expect(restoreDatabase(client,occupied,folder,connection)).rejects.toThrow("RESTORE_TARGET_OCCUPIED");expect(await occupied.collection("sentinel").findOne()).toMatchObject({owner:"preserve-me"});
  const archive=path.join(folder,"snapshot.archive.gz"),original=fs.readFileSync(archive),changed=Buffer.from(original);changed[changed.length-1]^=1;fs.writeFileSync(archive,changed);const empty=target();try{await expect(restoreDatabase(client,empty,folder,connection)).rejects.toThrow("BACKUP_CONTENT_MISMATCH");expect(await empty.listCollections().toArray()).toHaveLength(0);}finally{fs.writeFileSync(archive,original);}
  await db.createCollection("unreviewed");try{await expect(databaseFingerprint(client,db)).rejects.toThrow("BACKUP_COLLECTION_SCOPE_MISMATCH");}finally{await db.collection("unreviewed").drop();}
 });
 it("allows one restore to claim a fresh namespace while a competing restore cannot append duplicates",async()=>{
  const clone=target(),results=await Promise.allSettled([restoreDatabase(client,clone,folder,connection),restoreDatabase(client,clone,folder,connection)]);expect(results.filter(r=>r.status==="fulfilled")).toHaveLength(1);expect((await databaseFingerprint(client,clone)).fingerprint).toBe(readBackup(folder).manifest.fingerprint);expect(await clone.collection("products").countDocuments()).toBe(2);
 },120000);
});
