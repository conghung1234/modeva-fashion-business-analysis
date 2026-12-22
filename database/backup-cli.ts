import {randomBytes} from "node:crypto";
import {databaseEnvironment,loadLocalEnvironment} from "./environment";
import {createDatabaseClient} from "./client";
import {backupDatabase,readBackup,restoreDatabase} from "./backup";

async function main(){
 if(process.env.MODEVA_DEPLOY_ENV_FILE)process.loadEnvFile(process.env.MODEVA_DEPLOY_ENV_FILE);else loadLocalEnvironment();const [action,...args]=process.argv.slice(2);
 if(!["create","verify","restore"].includes(action)||args.some(a=>!/^--(?:folder|target)=/.test(a))||new Set(args.map(a=>a.split("=")[0])).size!==args.length)throw Error("BACKUP_ARGUMENT_INVALID");
 const folder=args.find(a=>a.startsWith("--folder="))?.slice(9)??(action==="create"?`.backups/snapshot-${randomBytes(8).toString("hex")}`:"");
 if(!folder)throw Error("BACKUP_FOLDER_REQUIRED");
 if(action==="verify"){const m=readBackup(folder).manifest;console.log(JSON.stringify({result:"Passed",folder,collections:m.entries.length,fingerprint:m.fingerprint,productTestsRun:false}));return;}
 const env=databaseEnvironment(),client=createDatabaseClient(action==="restore"?process.env.MODEVA_RESTORE_URI??env.uri:env.uri);
 try{
  await client.connect();
  const connection={uri:action==="restore"?process.env.MODEVA_RESTORE_URI??env.uri:env.uri,container:process.env.MODEVA_MONGO_TOOLS_CONTAINER};
  if(action==="create"){const m=await backupDatabase(client,client.db(env.name),folder,connection,process.env.MODEVA_BACKUP_QUIESCED??"");console.log(JSON.stringify({result:"Passed",folder,collections:m.entries.length,fingerprint:m.fingerprint,completedAt:m.completedAt}));}
  else{const target=args.find(a=>a.startsWith("--target="))?.slice(9);if(!target||process.env.MODEVA_RESTORE_CONFIRM!==target)throw Error("RESTORE_EXACT_TARGET_CONFIRMATION_REQUIRED");console.log(JSON.stringify(await restoreDatabase(client,client.db(target),folder,connection)));}
 }finally{await client.close();}
}
main().catch((e:unknown)=>{console.error(e instanceof Error&&/^[A-Z_]+$/.test(e.message)?e.message:"BACKUP_OR_RESTORE_FAILED");process.exitCode=1;});
