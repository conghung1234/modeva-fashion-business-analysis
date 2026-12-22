import {readFileSync} from "node:fs";
import {spawn} from "node:child_process";
import {createDatabaseClient} from "./client";
import {loadLocalEnvironment,databaseEnvironment} from "./environment";
import {assertShowcaseTarget,requireShowcaseOwner} from "./showcase";
async function main(){loadLocalEnvironment();const r=JSON.parse(readFileSync(".credentials/showcase.json","utf8")),source=assertShowcaseTarget(r.database);if(source!==r.source)throw new Error("SHOWCASE_RECEIPT_MISMATCH");const client=createDatabaseClient(databaseEnvironment().uri);try{await client.connect();await requireShowcaseOwner(client.db(r.database),source);}finally{await client.close();}const child=spawn(process.execPath,["node_modules/next/dist/bin/next","dev","--hostname","127.0.0.1","--port","4700"],{stdio:"inherit",windowsHide:true,env:{...process.env,MONGODB_DB:r.database,APP_ORIGIN:"http://127.0.0.1:4700"}});child.on("error",()=>{console.error("SHOWCASE_SERVER_FAILED");process.exitCode=1;});child.on("exit",code=>{process.exitCode=code??1;});}
main().catch(()=>{console.error("SHOWCASE_SEED_AND_OWNERSHIP_REQUIRED");process.exitCode=1;});
