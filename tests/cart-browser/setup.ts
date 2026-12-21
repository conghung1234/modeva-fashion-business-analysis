import fs from "node:fs";
import setupAccounts from "../accounts-browser/setup";
import { createDatabaseClient } from "../../database/client";
import { assertLocalDemoSetup } from "../../database/environment";
import { bootstrapCommerce } from "../../database/commerce-bootstrap";
export default async function setup(){
  await setupAccounts(); const name=process.env.MODEVA_AUTH_TEST_DB;const receipt=JSON.parse(fs.readFileSync(".credentials/p09-06.e2e.json","utf8"));
  if(!/^modeva_test_[a-f0-9]{16}$/.test(name??"")||receipt.database!==name)throw new Error("CART_TEST_OWNERSHIP_REQUIRED");
  const env=assertLocalDemoSetup({...process.env,NODE_ENV:"test",MONGODB_DB:name}),client=createDatabaseClient(env.uri);
  try{await client.connect();await bootstrapCommerce(client,client.db(name));}finally{await client.close();}
}
