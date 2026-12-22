import {mkdirSync,writeFileSync} from "node:fs";
import {createDatabaseClient} from "../../database/client";
import {loadLocalEnvironment,databaseEnvironment} from "../../database/environment";
import {assertShowcaseTarget,showcaseCredentials,seedShowcase} from "../../database/showcase";
export default async function setup(){loadLocalEnvironment();const name=process.env.MODEVA_SHOWCASE_TEST_DB!,source=assertShowcaseTarget(name,{...process.env,NODE_ENV:"test"}),client=createDatabaseClient(databaseEnvironment().uri);try{await client.connect();const db=client.db(name);if((await db.listCollections().toArray()).length)throw new Error("SHOWCASE_TEST_NAMESPACE_NOT_EMPTY");const accounts=showcaseCredentials();mkdirSync(".credentials",{recursive:true});writeFileSync(".credentials/showcase-e2e.json",JSON.stringify({database:name,source,accounts}),{mode:0o600});await seedShowcase(client,db,source,accounts);}finally{await client.close();}}
