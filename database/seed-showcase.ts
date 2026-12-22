import {randomBytes} from "node:crypto";
import {readFileSync,writeFileSync,mkdirSync,existsSync} from "node:fs";
import {createDatabaseClient} from "./client";
import {loadLocalEnvironment,databaseEnvironment} from "./environment";
import {assertShowcaseTarget,seedShowcase,verifyShowcase,showcaseCredentials,type ShowcaseCredential} from "./showcase";
const receipt=".credentials/showcase.json";
async function main(){
 loadLocalEnvironment();const base=databaseEnvironment();let saved:{database:string;source:string;accounts:ShowcaseCredential[]};
 if(existsSync(receipt))saved=JSON.parse(readFileSync(receipt,"utf8"));else{if(process.argv.includes("--verify"))throw new Error("SHOWCASE_RECEIPT_REQUIRED");const database=`modeva_showcase_${randomBytes(8).toString("hex")}`,source=assertShowcaseTarget(database);saved={database,source,accounts:showcaseCredentials()};mkdirSync(".credentials",{recursive:true});writeFileSync(receipt,JSON.stringify(saved),{mode:0o600,flag:"wx"});}
 if(assertShowcaseTarget(saved.database)!==saved.source)throw new Error("SHOWCASE_RECEIPT_MISMATCH");const client=createDatabaseClient(base.uri);
 try{await client.connect();const db=client.db(saved.database),result=process.argv.includes("--verify")?await verifyShowcase(db,saved.source):await seedShowcase(client,db,saved.source,saved.accounts);console.log(JSON.stringify({...result,database:saved.database,credentialFile:receipt,originalDatabaseUnchanged:true}));}finally{await client.close();}
}
main().catch((e:unknown)=>{console.error(e instanceof Error&&/^[A-Z_]+$/.test(e.message)?e.message:"SHOWCASE_SETUP_FAILED");process.exitCode=1;});
