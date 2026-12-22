import { bootstrapCompletion,delegateCompletion } from "../../database/completion-policy";
import { bootstrapCod,delegateCod } from "../../database/cod-policy";
import { bootstrapDelivery } from "../../database/delivery-policy";
import { bootstrapFulfillment } from "../../database/fulfillment-policy";
import { bootstrapOrderWork,delegateOrderWork } from "../../database/order-work-policy";
import { bootstrapPayments } from "../../database/payment-policy";
import fs from "node:fs";
import accountSetup from "../accounts-browser/setup";
import { createDatabaseClient } from "../../database/client";
import { assertLocalDemoSetup } from "../../database/environment";
import { bootstrapCommerce } from "../../database/commerce-bootstrap";
import { bootstrapCheckout } from "../../database/checkout-policy";
export default async function setup(){if(fs.existsSync(".credentials/p09-14.e2e.json"))throw new Error("ORDER_WORK_TEST_PREVIOUS_OWNERSHIP_RECEIPT_REQUIRES_CLEANUP");await accountSetup();const name=process.env.MODEVA_AUTH_TEST_DB,r=JSON.parse(fs.readFileSync(".credentials/p09-14.e2e.json","utf8"));if(!/^modeva_test_[a-f0-9]{16}$/.test(name??"")||r.database!==name)throw new Error("ORDER_WORK_TEST_OWNERSHIP_REQUIRED");const env=assertLocalDemoSetup({...process.env,NODE_ENV:"test",MONGODB_DB:name}),client=createDatabaseClient(env.uri);try{await client.connect();const db=client.db(name);await bootstrapCommerce(client,db);await bootstrapCheckout(client,db);await bootstrapPayments(client,db);await bootstrapOrderWork(client,db);await bootstrapFulfillment(client,db);await bootstrapDelivery(client,db);await bootstrapCod(client,db);await bootstrapCompletion(client,db);const manager=(await db.collection("users").findOne({loginKey:"manager@modeva.test"}))!;await delegateOrderWork(client,db,{userId:manager._id.toHexString(),expected:manager.version.toString(),key:"SIM-ORDER-WORK-BROWSER",reason:"SIM explicit browser fixture delegation"});for(const role of["manager","sales"]){const u=(await db.collection("users").findOne({loginKey:`${role}@modeva.test`}))!;await delegateCod(client,db,{userId:u._id.toHexString(),expected:u.version.toString(),key:`SIM-COD-${role}`,reason:"SIM explicit COD browser delegation"});}const cm=(await db.collection("users").findOne({loginKey:"manager@modeva.test"}))!;await delegateCompletion(client,db,{userId:cm._id.toHexString(),expected:cm.version.toString(),key:"SIM-COMPLETION-MANAGER",reason:"SIM explicit T05 fixture delegation"});}finally{await client.close();}}
