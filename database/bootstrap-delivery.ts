import { ObjectId } from "mongodb";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { loadLocalEnvironment,assertLocalDemoSetup } from "./environment";
import { createDatabaseClient } from "./client";
import { bootstrapDelivery } from "./delivery-policy";
import { ingestMockShipment,authorizeMockShipment } from "./delivery";
loadLocalEnvironment();const env=assertLocalDemoSetup(process.env),client=createDatabaseClient(env.uri),{values}=parseArgs({options:{"handoff-for":{type:"string"},source:{type:"string"},key:{type:"string"}}});
try{await client.connect();const db=client.db(env.name);if(values["handoff-for"]){if(!/^[a-f0-9]{24}$/.test(values["handoff-for"]))throw new Error("ORDER_REQUIRED");const op=await db.collection("operations").findOne({orderId:new ObjectId(values["handoff-for"]),sourceRef:"SIM-P09-10:fulfillment",kind:"handoff",state:"succeeded",handoffAssessment:"after_handoff"});if(!op||JSON.parse(op.inputSnapshot).view.state!=="Shipping")throw new Error("DELIVERY_HANDOFF_REQUIRED");console.log(JSON.stringify({sourceKind:"shipment",intentOperationId:op._id.toHexString()}));}else if(values.source){if(!values.key||!/^[A-Za-z0-9_-]{8,100}$/.test(values.key))throw new Error("KEY_REQUIRED");authorizeMockShipment(`Bearer ${process.env.MODEVA_MOCK_SHIPMENT_BEARER??""}`,"modeva.mock-shipments");console.log(JSON.stringify(await ingestMockShipment(client,db,JSON.parse(fs.readFileSync(values.source,"utf8")),values.key)));}else console.log(JSON.stringify(await bootstrapDelivery(client,db)));}catch{console.error("DELIVERY_SETUP_OR_SOURCE_FAILED: check local policy, source/time/intent and server-only adapter credential; no credentials printed.");process.exitCode=1;}finally{await client.close();}
