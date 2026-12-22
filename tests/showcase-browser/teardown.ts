import {existsSync,readFileSync,unlinkSync} from "node:fs";
import {createDatabaseClient} from "../../database/client";
import {loadLocalEnvironment,databaseEnvironment} from "../../database/environment";
import {assertShowcaseTarget,requireShowcaseOwner} from "../../database/showcase";
export default async function teardown(){const file=".credentials/showcase-e2e.json";if(!existsSync(file))return;const receipt=JSON.parse(readFileSync(file,"utf8"));if(receipt.database!==process.env.MODEVA_SHOWCASE_TEST_DB)throw new Error("SHOWCASE_TEST_CLEANUP_SCOPE_REJECTED");loadLocalEnvironment();const source=assertShowcaseTarget(receipt.database,{...process.env,NODE_ENV:"test"});if(source!==receipt.source)throw new Error("SHOWCASE_TEST_CLEANUP_SCOPE_REJECTED");const client=createDatabaseClient(databaseEnvironment().uri);try{await client.connect();const db=client.db(receipt.database);await requireShowcaseOwner(db,source);await db.dropDatabase();unlinkSync(file);}finally{await client.close();}}
