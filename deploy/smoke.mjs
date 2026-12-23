import fs from "node:fs";
import path from "node:path";
import {randomBytes,createHash} from "node:crypto";
import {chromium,request as playwrightRequest,expect} from "@playwright/test";
import {docker} from "./infrastructure.mjs";

export async function smokeDeployment(infra,fixtureFile,evidence,image){
 const fixture=JSON.parse(fs.readFileSync(fixtureFile,"utf8")),origin="https://localhost:4943",base=path.resolve(".credentials"),envFile=path.join(base,`deploy-${infra.id}.env`),caddyFile=path.join(base,`Caddyfile-${infra.id}`),secret=randomBytes(48).toString("hex");
 if(!/^modeva_restore_[a-f0-9]{16}$/.test(fixture.database))throw Error("DEPLOY_SMOKE_OWNERSHIP_REQUIRED");
 const env={NODE_ENV:"production",MONGODB_URI:"mongodb://recovery:27019/?replicaSet=rs_recovery&directConnection=true",MONGODB_DB:fixture.database,APP_ORIGIN:origin,SESSION_PASSWORD:secret,MODEVA_ALLOW_DEMO_SETUP:"false",MODEVA_MOCK_PAYMENT_BEARER:randomBytes(48).toString("hex"),MODEVA_MOCK_SHIPMENT_BEARER:randomBytes(48).toString("hex"),MODEVA_MOCK_CANCELLATION_BEARER:randomBytes(48).toString("hex"),MODEVA_MOCK_REFUND_BEARER:randomBytes(48).toString("hex")};
 fs.writeFileSync(envFile,Object.entries(env).map(([k,v])=>`${k}=${v}`).join("\n")+"\n",{mode:0o600});
 fs.writeFileSync(caddyFile,`https://localhost {\n tls internal\n reverse_proxy ${infra.app}:3000\n}\n`,{mode:0o600});
 const startedAt=new Date().toISOString(),checks=[];let browser;
 const client=await playwrightRequest.newContext({baseURL:origin,ignoreHTTPSErrors:true});
 const ready=async()=>{for(let n=0;n<120;n++){try{if((await client.get("/api/health/ready")).status()===200)return;}catch{/* Owned local containers are starting. */}await new Promise(resolve=>setTimeout(resolve,500));}throw Error("DEPLOY_SMOKE_NOT_READY");};
 try{
  docker(["run","-d","--name",infra.app,"--label",`modeva.owner=${infra.id}`,"--network",infra.network,"--env-file",envFile,"--read-only","--tmpfs","/tmp:size=64m,mode=1777","--tmpfs","/app/.next/cache:size=64m,uid=1000,gid=1000","--cap-drop","ALL","--security-opt","no-new-privileges",image]);
  docker(["run","-d","--name",infra.edge,"--label",`modeva.owner=${infra.id}`,"--network",infra.network,"-p","127.0.0.1:4943:443","--mount",`type=bind,source=${caddyFile},target=/etc/caddy/Caddyfile,readonly`,"caddy:2.10.2-alpine"]);
  await ready();expect(docker(["exec",infra.app,"id","-u"])).toBe("1000");
  const absent=docker(["exec",infra.app,"node","-e","const f=require('fs');for(const p of ['/app/.env.local','/app/.credentials','/app/.backups','/app/.git'])if(f.existsSync(p))process.exit(1);console.log('private inputs absent')"]);expect(absent).toBe("private inputs absent");
  checks.push({name:"non-root read-only runtime / private build inputs absent",result:"Passed"});
  expect((await client.get("/api/health/live")).status()).toBe(200);const health=await client.get("/api/health/ready");expect(health.headers()["cache-control"]).toBe("no-store");expect(JSON.stringify(await health.json())).not.toMatch(/mongodb:|password|verifier/i);
  checks.push({name:"live/ready endpoints and redacted no-store health response",result:"Passed"});
  const headers={Origin:origin,"X-Modeva-Intent":"web","Content-Type":"application/json"};
  for(const role of ["Admin","Store Manager","Sales Staff","Warehouse Staff","Customer"]){
   const a=fixture.accounts.find(a=>a.role===role);if(!a)throw Error("DEPLOY_SMOKE_ROLE_FIXTURE_REQUIRED");
   const r=await playwrightRequest.newContext({baseURL:origin,ignoreHTTPSErrors:true});
   try{const login=await r.post("/api/v1/auth/session",{headers,data:{loginEmail:a.email,password:a.password}});expect(login.status()).toBe(200);const cookie=(await r.storageState()).cookies.find(c=>c.name==="__Host-modeva_session");expect(cookie&&{secure:cookie.secure,httpOnly:cookie.httpOnly,sameSite:cookie.sameSite,path:cookie.path,domain:cookie.domain}).toEqual({secure:true,httpOnly:true,sameSite:"Lax",path:"/",domain:"localhost"});const text=await(await r.get("/api/v1/me/account")).text();expect(text).not.toMatch(/authHandle|lookupVerifier/);
    if(role==="Store Manager"||role==="Customer"||role==="Admin"){
     const q=new URLSearchParams({start:fixture.start,end:fixture.end,asOf:new Date().toISOString(),channel:"web",definitionVersion:"SIM-COM-1"}),response=await r.get(`/api/v1/ops/reports/RPT-03?${q}`);expect(response.status()).toBe(role==="Store Manager"?200:403);if(role==="Store Manager")expect((await response.json()).data.value.count).toBe("300");
    }
   }finally{await r.dispose();}
  }
  expect((await client.get("/api/v1/me/profile")).status()).toBe(401);checks.push({name:"native argon2 login for five account roles / Secure HttpOnly __Host cookies / Guest and report scope",result:"Passed"});
  browser=await chromium.launch({channel:process.env.CI?undefined:"chrome"});const context=await browser.newContext({ignoreHTTPSErrors:true}),page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));fs.mkdirSync(evidence,{recursive:true});const screenshots={};
  for(const width of [390,1440]){await page.setViewportSize({width,height:1000});try{await page.goto(origin,{waitUntil:"domcontentloaded"});}catch(error){const message=error instanceof Error?error.message:"";const code=message.match(/net::(ERR_[A-Z0-9_]+)/)?.[1]??(message.includes("interrupted by another navigation")?"INTERRUPTED":message.includes("Timeout")?"TIMEOUT":"UNKNOWN");throw Error(`DEPLOY_HOME_NAVIGATION_${code}`,{cause:error});}await expect(page).toHaveURL(origin+"/");await page.evaluate(()=>document.fonts.ready);await expect(page.getByRole("heading",{name:"Đơn giản tinh tế, chuẩn gu mỗi ngày.",exact:true})).toBeVisible();await expect(page.getByRole("contentinfo").getByText("33B Tân Trụ",{exact:false})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);for(const src of await page.locator("img").evaluateAll(nodes=>nodes.map(n=>n.currentSrc).filter(Boolean))){const response=await client.get(src);expect(response.status()).toBe(200);}const file=`${evidence}/container-home-${width}.png`;await page.screenshot({path:file,fullPage:true});screenshots[file]=createHash("sha256").update(fs.readFileSync(file)).digest("hex");}
  expect(errors).toEqual([]);checks.push({name:"actual HTTPS container UI / logo, hero, product images, footer and mobile/desktop reflow",result:"Passed"});
  // Next.js may stream a redirect as an HTML meta tag. APIRequestContext only
  // follows HTTP redirects; use the actual browser consumer for this page gate.
  docker(["restart",infra.app]);await ready();await page.goto(`${origin}/gio-hang`);
  await expect(page).toHaveURL(/\/dang-nhap\?/);const gate=new URL(page.url());
  expect(gate.origin).toBe(origin);expect(gate.pathname).toBe("/dang-nhap");expect(gate.searchParams.get("next")).toBe("/gio-hang");expect(gate.searchParams.get("reason")).toBe("required");
  await expect(page.getByRole("heading",{name:"Chào bạn trở lại.",exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Giỏ của bạn đang trống.",exact:true})).toHaveCount(0);
  checks.push({name:"same-image restart preserves database-backed serving",result:"Passed"});
  docker(["stop",infra.mongo]);expect((await client.get("/api/health/live")).status()).toBe(200);expect((await client.get("/api/health/ready")).status()).toBe(503);docker(["start",infra.mongo]);await ready();checks.push({name:"database outage separates liveness/readiness and recovers after restart",result:"Passed"});
  return{result:"Passed",startedAt,finishedAt:new Date().toISOString(),imageId:docker(["image","inspect",image,"--format","{{.Id}}"]),imageRevision:docker(["image","inspect",image,"--format",'{{ index .Config.Labels "org.opencontainers.image.revision" }}']),checks,screenshotSha256:screenshots,tls:"local internal CA for owned test only; production certificate not issued",onlineDeployment:{status:"Blocked",url:null,reason:"Owner confirmed no online hosting/Atlas accounts; available Sites runtime has no raw TCP for this MongoDB/Node backend"}};
 }finally{await browser?.close();await client.dispose();for(const file of [envFile,caddyFile])if(path.dirname(file)===base&&fs.existsSync(file))fs.unlinkSync(file);}
}
