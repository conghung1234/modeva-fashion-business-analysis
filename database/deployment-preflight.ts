import {runtimeConfiguration} from "../deploy/runtime-config.mjs";
import {createDatabaseClient} from "./client";
import {migrateDatabase} from "./migrations";
async function main(){
 if(process.argv.slice(2).some(a=>a!=="--database"))throw Error("DEPLOY_ARGUMENT_INVALID");
 if(process.env.MODEVA_DEPLOY_ENV_FILE)process.loadEnvFile(process.env.MODEVA_DEPLOY_ENV_FILE);
 const config=runtimeConfiguration();if(!config.valid){console.error(JSON.stringify({result:"Blocked",issues:config.issues,externalDeploymentVerified:false}));process.exitCode=1;return;}
 if(process.argv.includes("--database")){const client=createDatabaseClient(process.env.MONGODB_URI!);try{await client.connect();await migrateDatabase(client,client.db(process.env.MONGODB_DB!),true);}finally{await client.close();}}
 console.log(JSON.stringify({result:"Passed",scope:process.argv.includes("--database")?"runtime configuration and current schema/index read-only verification":"runtime configuration only",externalDeploymentVerified:false}));
}
main().catch((e:unknown)=>{console.error(e instanceof Error&&/^[A-Z_]+$/.test(e.message)?e.message:"DEPLOY_PREFLIGHT_FAILED");process.exitCode=1;});
