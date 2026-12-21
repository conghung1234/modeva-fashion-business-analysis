import fs from "node:fs";
import { ObjectId, type Db } from "mongodb";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { initializeZeroStock } from "../../database/stock";
import type { CartView, QuoteView } from "../../database/cart";
const origin="http://127.0.0.1:3500",sku="300000000000000000000001",unknown="300000000000000000000003",product="200000000000000000000001";
const headers={Origin:origin,"X-Modeva-Intent":"web","Content-Type":"application/json"};const evidence=process.env.MODEVA_CART_EVIDENCE??"docs/09-development/evidence/p09-06";
const pickup={fulfillmentMode:"pickup",address:null,method:"online_mock"};const contexts=new Map<string,APIRequestContext>();
function credential(role:string){return JSON.parse(fs.readFileSync(".credentials/p09-06.e2e.json","utf8")).accounts.find((a:{role:string})=>a.role===role);}
async function login(r:APIRequestContext,role:string){const c=credential(role);expect((await r.post("/api/v1/auth/session",{headers,data:{loginEmail:c.email,password:c.password}})).status()).toBe(200);}
async function ownedDb(run:(db:Db,client:ReturnType<typeof createDatabaseClient>)=>Promise<void>){loadLocalEnvironment();const name=process.env.MODEVA_AUTH_TEST_DB,receipt=JSON.parse(fs.readFileSync(".credentials/p09-06.e2e.json","utf8"));expect(name).toMatch(/^modeva_test_[a-f0-9]{16}$/);expect(receipt.database).toBe(name);const env=assertLocalDemoSetup({...process.env,NODE_ENV:"test",MONGODB_DB:name}),client=createDatabaseClient(env.uri);try{await client.connect();await run(client.db(name),client);}finally{await client.close();}}
const command=(r:APIRequestContext,path:string,data:unknown,version?:string,key=crypto.randomUUID(),method="POST")=>r.fetch(`/api/v1/${path}`,{method,headers:{...headers,"Idempotency-Key":key,...(version?{"If-Match":`"v${version}"`}:{})},data});
async function data<T>(response:Awaited<ReturnType<typeof command>>):Promise<T>{expect(response.status(),await response.text()).toBe(200);return(await response.json()).data;}
const create=async(r:APIRequestContext)=>data<CartView>(await command(r,"carts",{}));
const read=async(r:APIRequestContext,id:string)=>data<CartView>(await r.get(`/api/v1/carts/${id}`));
async function fill(r:APIRequestContext,id=sku){const c=await create(r);return data<CartView>(await command(r,`carts/${c.id}/lines`,{lines:[{skuId:id,qty:1}]},c.version,undefined,"PUT"));}
async function addUI(page:Page){await page.goto(`/san-pham/${product}`);await expect(page.getByRole("button",{name:"Thêm vào giỏ",exact:true})).toBeDisabled();await page.getByRole("button",{name:"M / CRM",exact:true}).click();await page.getByRole("button",{name:"Thêm vào giỏ",exact:true}).click();await expect(page.getByText("Đã thêm vào giỏ nháp. Chưa giữ hàng.",{exact:true})).toBeVisible();await page.getByRole("link",{name:"Xem giỏ hàng →",exact:true}).click();await expect(page.getByRole("form",{name:"Sửa giỏ hàng",exact:true})).toBeVisible();}
async function previewUI(page:Page){await page.getByRole("button",{name:"Xem báo giá 5 phút",exact:true}).click();await expect(page.getByRole("heading",{name:"Đã có báo giá tham khảo.",exact:true})).toBeVisible();}
test.beforeAll(async({playwright})=>{
  for(const role of ["Admin","Store Manager","Sales Staff","Warehouse Staff","Customer"]){const r=await playwright.request.newContext({baseURL:origin});await login(r,role);contexts.set(role,r);}
  let ready=false;await ownedDb(async(db,client)=>{const receipt=await db.collection("stockDocuments").findOne({kind:"receipt",reference:"SIM-CART-BROWSER-RECEIPT"});if(receipt){expect(receipt.state).toBe("applied");ready=true;}else await initializeZeroStock(client,db,sku,"SIM-CART-BROWSER-OPENING");});if(ready)return;const r=contexts.get("Warehouse Staff")!,label="SIM-CART-BROWSER-RECEIPT";
  const op=await data<{resultId:string}>(await command(r,"ops/stock-documents/receipts",{reference:label,supplierEvidenceRef:label,sourceReceiptKey:label,lines:[{lineId:"line0001",skuId:sku,expectedQty:100}],reason:label}));
  await data(await command(r,`ops/stock-documents/${op.resultId}/record-count`,{physicalReceiptRef:label,occurredAt:null,lines:[{lineId:"line0001",receivedQty:100}],reason:label},"1"));await data(await command(r,`ops/stock-documents/${op.resultId}/accept-receipt`,{lines:[{lineId:"line0001",goodQty:100,quarantineQty:0,inspectionRef:label}],reason:label},"2"));
});
test.afterAll(async()=>{for(const r of contexts.values())await r.dispose();});
test("Guest cart cookie is scoped and private; unsafe, malformed and mass-assignment requests have no effects",async({request})=>{
  expect((await request.post("/api/v1/carts",{data:{}})).status()).toBe(403);expect((await command(request,"carts",{userId:sku})).status()).toBe(422);
  expect((await request.post("/api/v1/carts",{headers:{...headers,"Idempotency-Key":crypto.randomUUID()},data:'{"x":1,"x":2}'})).status()).toBe(400);
  expect((await command(request,"carts?role=Customer",{})).status()).toBe(400);const c=await create(request);expect(Object.keys(c).sort()).toEqual(["id","version","state","lines","requestedCouponCode","reservationCreated"].sort());
  const cookie=(await request.storageState()).cookies.find(c=>c.name==="modeva_cart_dev")!;expect(cookie).toMatchObject({httpOnly:true,sameSite:"Lax",path:"/",secure:false});expect(cookie.expires-Date.now()/1000).toBeGreaterThan(86300);expect(JSON.stringify(c)).not.toMatch(/guestContextKey|scopeKey|proof|inputSnapshot/);
  const response=await request.get(`/api/v1/carts/${c.id}`);expect(response.headers()["cache-control"]).toBe("no-store");expect(response.headers().etag).toBe('"v1"');
});
test("six-role server scope permits Customer/Guest and denies staff even with a valid Guest cookie",async({request})=>{
  const guest=await create(request);for(const role of ["Admin","Store Manager","Sales Staff","Warehouse Staff"]){const r=contexts.get(role)!;expect((await command(r,"carts",{})).status()).toBe(403);expect((await r.get(`/api/v1/carts/${guest.id}`)).status()).toBe(403);}
  const customer=contexts.get("Customer")!,own=await create(customer);expect((await request.get(`/api/v1/carts/${own.id}`)).status()).toBe(404);expect((await customer.get(`/api/v1/carts/${guest.id}`)).status()).toBe(404);
  await login(request,"Store Manager");expect((await command(request,"carts",{})).status()).toBe(403);
});
test("line edits enforce versions, exact intent, boundaries and atomic concurrent replacement",async({request})=>{
  const c=await create(request),path=`carts/${c.id}/lines`,input={lines:[{skuId:sku,qty:2}]};expect((await command(request,path,input,undefined,undefined,"PUT")).status()).toBe(428);
  for(const lines of [[{skuId:sku,qty:100}],[{skuId:sku,qty:1,unitPriceVnd:"1"}],[{skuId:sku,qty:1},{skuId:sku,qty:2}]])expect((await command(request,path,{lines},c.version,undefined,"PUT")).status()).toBe(422);
  const key=crypto.randomUUID(),saved=await data<CartView>(await command(request,path,input,c.version,key,"PUT"));expect(await data(await command(request,path,input,c.version,key,"PUT"))).toEqual(saved);expect((await command(request,path,{lines:[]},c.version,key,"PUT")).status()).toBe(409);
  const race=await Promise.all([command(request,path,{lines:[]},saved.version,undefined,"PUT"),command(request,path,{lines:[{skuId:sku,qty:3}]},saved.version,undefined,"PUT")]);expect(race.map(r=>r.status()).sort()).toEqual([200,412]);
});
test("quote HTTP returns exact immutable DTO and a scoped recovery operation without stock or quota holds",async({request})=>{
  const c=await fill(request),key=crypto.randomUUID(),path=`carts/${c.id}/quotes`;const q=await data<QuoteView>(await command(request,path,pickup,c.version,key));
  expect(Object.keys(q).sort()).toEqual(["id","contextType","contextId","contextVersion","validUntil","lines","pricing","fulfillmentMode","address","method","couponOutcome","stockHeld","quotaHeld"].sort());expect(q).toMatchObject({stockHeld:"none",quotaHeld:"none",pricing:{totalVnd:"459000",shippingVnd:"0"}});expect(await data(await command(request,path,pickup,c.version,key))).toEqual(q);
  const op=await data<Record<string,unknown>>(await request.get(`/api/v1/commerce/operations/${q.id}`));expect(Object.keys(op).sort()).toEqual(["id","version","kind","state","resultType","resultId","nextAction"].sort());expect(op).toMatchObject({kind:"cart",resultType:"quote",resultId:q.id});expect((await contexts.get("Customer")!.get(`/api/v1/commerce/operations/${q.id}`)).status()).toBe(404);
  await ownedDb(async db=>{for(const name of ["stockReservations","couponUsages","orders","payments"])expect(await db.collection(name).countDocuments()).toBe(0);const b=await db.collection("inventory").findOne({skuId:new ObjectId(sku)});expect(b).toMatchObject({q:100,r:0});});
});
test("unknown stock prevents a quote while preserving the draft; invalid source lines cannot partially replace it",async({request})=>{
  const c=await fill(request,unknown);const r=await command(request,`carts/${c.id}/quotes`,pickup,c.version);expect(r.status()).toBe(409);expect((await r.json()).error.code).toBe("COVERAGE_REQUIRED");expect(await read(request,c.id)).toEqual(c);
  expect((await command(request,`carts/${c.id}/lines`,{lines:[{skuId:sku,qty:1},{skuId:"ffffffffffffffffffffffff",qty:1}]},c.version,undefined,"PUT")).status()).toBe(409);expect(await read(request,c.id)).toEqual(c);
});
test("actual UI adds the selected SKU, saves quantity/coupon and previews delivery totals",async({page})=>{
  await addUI(page);await page.getByLabel("Số lượng SIM-LIN-CRM-M",{exact:true}).fill("2");await expect(page.getByRole("button",{name:"Xem báo giá 5 phút"})).toBeDisabled();await page.getByRole("button",{name:"Lưu giỏ hàng",exact:true}).click();await expect(page.getByText("Đã lưu giỏ. Chưa giữ hàng.",{exact:true})).toBeVisible();
  await page.getByLabel("Mã đề nghị",{exact:true}).fill("SIM-MODEVA10");await page.getByRole("button",{name:"Lưu hoặc bỏ mã"}).click();await expect(page.getByText("Đã ghi mã đề nghị. Xem báo giá để kiểm tra điều kiện.",{exact:true})).toBeVisible();
  await page.getByLabel("Cách nhận",{exact:true}).selectOption("delivery");await page.getByLabel("Người nhận",{exact:true}).fill("Khách mô phỏng");await page.getByLabel("Điện thoại",{exact:true}).fill("0900000000");await page.getByLabel("Địa chỉ nhận",{exact:true}).fill("Địa chỉ mô phỏng");await previewUI(page);
  const result=page.getByRole("region",{name:"Kết quả báo giá"});await expect(result.getByText(/903.000/)).toBeVisible();await expect(result.getByText("Mã đủ điều kiện tại lúc báo giá",{exact:true})).toBeVisible();fs.mkdirSync(evidence,{recursive:true});await page.screenshot({path:`${evidence}/quote-delivery-1440.png`,fullPage:true});
});
test("invalid coupon is explicit in the UI, removal re-quotes and draft line deletion persists",async({page})=>{
  await addUI(page);await page.getByLabel("Mã đề nghị",{exact:true}).fill("SIM-INVALID");await page.getByRole("button",{name:"Lưu hoặc bỏ mã"}).click();await expect(page.getByText("Đã ghi mã đề nghị. Xem báo giá để kiểm tra điều kiện.",{exact:true})).toBeVisible();await previewUI(page);await expect(page.getByText("Mã không đủ điều kiện. Bỏ mã hoặc chọn lại.",{exact:true})).toBeVisible();
  await page.getByLabel("Mã đề nghị",{exact:true}).fill("");await expect(page.getByRole("heading",{name:"Đã có báo giá tham khảo.",exact:true})).toHaveCount(0);await page.getByRole("button",{name:"Lưu hoặc bỏ mã"}).click();await expect(page.getByRole("button",{name:"Xem báo giá 5 phút"})).toBeEnabled();await previewUI(page);await expect(page.getByText("Không dùng mã",{exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Xóa SIM-LIN-CRM-M",exact:true}).click();await page.getByRole("button",{name:"Lưu giỏ hàng",exact:true}).click();await expect(page.getByText("Đã lưu giỏ. Chưa giữ hàng.",{exact:true})).toBeVisible();await expect(page.getByText("Giỏ chưa có sản phẩm.",{exact:false})).toBeVisible();await page.reload();await expect(page.getByRole("button",{name:"Xem báo giá 5 phút"})).toBeDisabled();
});
test("Customer login and reload preserve its own cart and leave the Guest cart separate",async({page})=>{
  await addUI(page);const guest=await create(page.request);await page.goto("/dang-nhap");const c=credential("Customer");await page.getByLabel("Email",{exact:true}).fill(c.email);await page.getByLabel("Mật khẩu",{exact:true}).fill(c.password);await page.getByRole("button",{name:"Đăng nhập",exact:true}).click();await expect(page).toHaveURL(/\/tai-khoan$/);
  await page.getByRole("navigation",{name:"Điều hướng chính"}).getByRole("link",{name:"Giỏ hàng",exact:true}).click();const account=await create(page.request);expect(account.id).not.toBe(guest.id);expect((await page.request.get(`/api/v1/carts/${guest.id}`)).status()).toBe(404);await page.reload();expect((await read(page.request,account.id)).id).toBe(account.id);
});
test("DB expiry overrides a still-present Guest cookie before lookup or same-key replay",async({request})=>{
  const key=crypto.randomUUID(),c=await data<CartView>(await command(request,"carts",{},undefined,key));let operationId="";
  await ownedDb(async db=>{const op=(await db.collection("operations").findOne({resultRef:`cart:${c.id}`,sourceRef:"SIM-P09-06:create-context"}))!;operationId=op._id.toHexString();const snapshot=JSON.parse(op.inputSnapshot);snapshot.guestExpiresAt=new Date(Date.now()-1).toISOString();await db.collection("operations").updateOne({_id:op._id},{$set:{inputSnapshot:JSON.stringify(snapshot)}});});
  expect((await request.get(`/api/v1/carts/${c.id}`)).status()).toBe(401);expect((await command(request,"carts",{},undefined,key)).status()).toBe(401);expect((await request.get(`/api/v1/commerce/operations/${operationId}`)).status()).toBe(401);
});
test("the UI marks a quote expired after five minutes and never presents it as a reservation",async({page})=>{
  await addUI(page);await page.clock.install();await previewUI(page);await page.clock.fastForward(301000);await expect(page.getByRole("heading",{name:"Báo giá đã hết hạn.",exact:true})).toBeVisible();await expect(page.getByText("Chưa giữ hàng · chưa dùng lượt mã",{exact:true})).toBeVisible();
});
test("a lost quote response retries the original key once and recovers without another quote operation",async({page})=>{
  await addUI(page);let lost=true;await page.route("**/api/v1/carts/*/quotes",async route=>{if(lost){lost=false;await route.fetch();await route.abort("connectionfailed");}else await route.continue();});
  await page.getByRole("button",{name:"Xem báo giá 5 phút",exact:true}).click();await expect(page.getByRole("form",{name:"Xem báo giá",exact:true}).getByRole("alert")).toContainText("Chưa nhận được kết quả");await previewUI(page);const c=await create(page.request);
  await ownedDb(async db=>{const rows=await db.collection("operations").find({kind:"cart",resultRef:/^quote:/}).toArray();expect(rows.filter(r=>JSON.parse(r.inputSnapshot).cartId===c.id)).toHaveLength(1);});
});
test("cart and quote render without errors or horizontal page overflow at 320/390/768/1440",async({page})=>{
  const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));await addUI(page);await previewUI(page);fs.mkdirSync(evidence,{recursive:true});
  for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:1000});await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if([390,1440].includes(width))await page.screenshot({path:`${evidence}/cart-${width}.png`,fullPage:true});}expect(errors).toEqual([]);
});
