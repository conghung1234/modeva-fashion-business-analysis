import fs from "node:fs";
import {expect,test,type APIRequestContext} from "@playwright/test";
const origin="http://127.0.0.1:3200",headers={Origin:origin,"X-Modeva-Intent":"web","Content-Type":"application/json"};
const params=()=>new URLSearchParams({start:"2026-01-01T00:00:00Z",end:"2027-01-01T00:00:00Z",asOf:new Date().toISOString(),channel:"web",definitionVersion:"SIM-COM-1"});
async function login(r:APIRequestContext,role:string){const c=JSON.parse(fs.readFileSync(".credentials/p09-02.e2e.json","utf8")).accounts.find((x:{role:string})=>x.role===role);expect((await r.post("/api/v1/auth/session",{headers,data:{loginEmail:c.email,password:c.password}})).status()).toBe(200);}
test("reports enforce current six-role scope for summary and drilldown",async({playwright})=>{
 for(const role of ["Guest","Admin","Store Manager","Sales Staff","Warehouse Staff","Customer"]){const r=await playwright.request.newContext({baseURL:origin});try{if(role!=="Guest")await login(r,role);for(const suffix of ["","/sources"]){const x=await r.get(`/api/v1/ops/reports/RPT-03${suffix}?${params()}`);expect(x.status()).toBe(role==="Store Manager"?200:role==="Guest"?401:403);expect(x.headers()["cache-control"]).toBe("no-store");if(x.status()===200)expect(await x.text()).not.toMatch(/lookupVerifier|recipient|identityEvidenceRef|inputSnapshot|guestProofRef/);}}finally{await r.dispose();}}
});
test("report filters reject unknown authority, duplicate, future and invalid cursor inputs",async({request})=>{
 await login(request,"Store Manager");for(const extra of ["&role=Admin","&channel=pos","&cursor=invalid","&skuId=bad"]){const response=await request.get(`/api/v1/ops/reports/RPT-01/sources?${params()}${extra}`);expect(response.status()).toBeGreaterThanOrEqual(400);expect(response.status()).toBeLessThan(500);}
 expect((await request.post(`/api/v1/ops/reports/RPT-01?${params()}`,{headers,data:{}})).status()).toBe(405);
});
test("all ten report modes expose coverage and typed values without fabricating missing data",async({request})=>{
 await login(request,"Store Manager");const kinds=["money","money","count","ratio","ratio","average_money","sku_quantities","stock","ratio","campaign"];
 for(let i=1;i<=10;i++){const p=params();if(i===8)p.set("stockAt",p.get("asOf")!);if(i===10)p.set("campaignId","800000000000000000000001");const response=await request.get(`/api/v1/ops/reports/RPT-${String(i).padStart(2,"0")}?${p}`);expect(response.status(),await response.text()).toBe(200);const d=(await response.json()).data;expect(d.value.kind).toBe(kinds[i-1]);expect(["complete","incomplete","unknown"]).toContain(d.coverage);if(i===1){expect(d.coverage).toBe("incomplete");expect(d.value.amountVnd).toBeNull();}if(i===5||i===9){expect(d.coverage).toBe("incomplete");expect(d.value.numerator).toBeNull();}}
});
test("report UI preserves the selected identity and fits mobile and desktop",async({page})=>{
 await login(page.request,"Store Manager");const evidence=`${process.env.MODEVA_ACCOUNT_EVIDENCE??"docs/09-development/evidence/reporting/accounts"}/reports`;fs.mkdirSync(evidence,{recursive:true});
 for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:1000});await page.goto("/van-hanh/bao-cao");await expect(page.getByRole("heading",{name:"Mỗi con số, một nguồn."})).toBeVisible();await expect(page.getByRole("heading",{name:"Truy nguyên nguồn"})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.evaluate(()=>document.fonts.ready);if(width===390||width===1440)await page.screenshot({path:`${evidence}/report-${width}.png`,fullPage:true});}
});
