import fs from "node:fs";
import { randomBytes } from "node:crypto";
import type { APIRequestContext } from "@playwright/test";
import { assertLocalDemoSetup, loadLocalEnvironment } from "../../database/environment";
import { createDatabaseClient } from "../../database/client";
import { registerCustomer } from "../../database/account-auth";

// Regression setup for the new account-only storefront. Existing DB-level
// Guest/proof tests remain historical compatibility checks, not new web access.
export async function ensureBuyer(request: APIRequestContext, origin: string) {
  if ((await request.get("/api/v1/me/account")).status() === 200) return;
  if ((await request.storageState()).cookies.some(cookie=>/modeva_session/.test(cookie.name))) throw new Error("EXISTING_BUYER_SESSION_INVALID");
  loadLocalEnvironment(); const name=process.env.MODEVA_AUTH_TEST_DB;
  if(!name || !/^modeva_test_[a-f0-9]{16}$/.test(name)) throw new Error("OWNED_BUYER_DATABASE_REQUIRED");
  const receipts=fs.readdirSync(".credentials").filter(p=>p.endsWith(".json")&&/e2e/.test(p));
  if(!receipts.some(p=>{try{return JSON.parse(fs.readFileSync(`.credentials/${p}`,"utf8")).database===name;}catch{return false;}})) throw new Error("BUYER_SETUP_RECEIPT_REQUIRED");
  const env=assertLocalDemoSetup({...process.env,NODE_ENV:"test",MONGODB_DB:name});const client=createDatabaseClient(env.uri);
  const input={loginEmail:`buyer.${randomBytes(12).toString("hex")}@modeva.test`,password:"A"+randomBytes(24).toString("hex"),displayName:"Khách kiểm thử đăng nhập"};
  try{await client.connect();const db=client.db(name);await registerCustomer(client,db,input); await db.collection("auditLogs").deleteMany({subjectType:"auth_bucket"});}finally{await client.close();}
  const result=await request.post("/api/v1/auth/session",{headers:{Origin:origin,"X-Modeva-Intent":"web","Content-Type":"application/json"},data:{loginEmail:input.loginEmail,password:input.password}});
  if(result.status()!==200)throw new Error("BUYER_FIXTURE_LOGIN_FAILED");
}
