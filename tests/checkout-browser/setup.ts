import fs from "node:fs";
import accountSetup from "../accounts-browser/setup";
import { createDatabaseClient } from "../../database/client";
import { assertLocalDemoSetup } from "../../database/environment";
import { bootstrapCommerce } from "../../database/commerce-bootstrap";
import { bootstrapCheckout } from "../../database/checkout-policy";
export default async function setup(){await accountSetup();const name=process.env.MODEVA_AUTH_TEST_DB,r=JSON.parse(fs.readFileSync(".credentials/p09-07.e2e.json","utf8"));if(!/^modeva_test_[a-f0-9]{16}$/.test(name??"")||r.database!==name)throw new Error("CHECKOUT_TEST_OWNERSHIP_REQUIRED");const env=assertLocalDemoSetup({...process.env,NODE_ENV:"test",MONGODB_DB:name}),client=createDatabaseClient(env.uri);try{await client.connect();const db=client.db(name);await bootstrapCommerce(client,db);await bootstrapCheckout(client,db);}finally{await client.close();}}
