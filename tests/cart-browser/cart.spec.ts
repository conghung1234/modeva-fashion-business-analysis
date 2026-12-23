import { ensureBuyer } from "../support/buyer";
import fs from "node:fs";
import { ObjectId, type Db } from "mongodb";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { createDatabaseClient } from "../../database/client";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { initializeZeroStock } from "../../database/stock";
import type { CartView, QuoteView } from "../../database/cart";
import type { Profile, Address } from "../../src/lib/account-ui";
const origin="http://127.0.0.1:3500",sku="300000000000000000000001",unknown="300000000000000000000003",product="200000000000000000000001";
const headers={Origin:origin,"X-Modeva-Intent":"web","Content-Type":"application/json"};const evidence=process.env.MODEVA_CART_EVIDENCE??"docs/09-development/evidence/p09-06";
const pickup={fulfillmentMode:"pickup",address:null,method:"online_mock"};const contexts=new Map<string,APIRequestContext>();
function credential(role:string){return JSON.parse(fs.readFileSync(".credentials/p09-06.e2e.json","utf8")).accounts.find((a:{role:string})=>a.role===role);}
async function login(r:APIRequestContext,role:string){const c=credential(role);expect((await r.post("/api/v1/auth/session",{headers,data:{loginEmail:c.email,password:c.password}})).status()).toBe(200);}
async function ownedDb(run:(db:Db,client:ReturnType<typeof createDatabaseClient>)=>Promise<void>){loadLocalEnvironment();const name=process.env.MODEVA_AUTH_TEST_DB,receipt=JSON.parse(fs.readFileSync(".credentials/p09-06.e2e.json","utf8"));expect(name).toMatch(/^modeva_test_[a-f0-9]{16}$/);expect(receipt.database).toBe(name);const env=assertLocalDemoSetup({...process.env,NODE_ENV:"test",MONGODB_DB:name}),client=createDatabaseClient(env.uri);try{await client.connect();await run(client.db(name),client);}finally{await client.close();}}
const command=(r:APIRequestContext,path:string,data:unknown,version?:string,key=crypto.randomUUID(),method="POST")=>r.fetch(`/api/v1/${path}`,{method,headers:{...headers,"Idempotency-Key":key,...(version?{"If-Match":`"v${version}"`}:{})},data});
async function data<T>(response:Awaited<ReturnType<typeof command>>):Promise<T>{expect(response.status(),await response.text()).toBe(200);return(await response.json()).data;}
const create=async(r:APIRequestContext)=>{await ensureBuyer(r,origin);return data<CartView>(await command(r,"carts",{}));};
const read=async(r:APIRequestContext,id:string)=>data<CartView>(await r.get(`/api/v1/carts/${id}`));
async function fill(r:APIRequestContext,id=sku){const c=await create(r);return data<CartView>(await command(r,`carts/${c.id}/lines`,{lines:[{skuId:id,qty:1}]},c.version,undefined,"PUT"));}
async function addUI(page:Page){await ensureBuyer(page.request,origin);await page.goto(`/san-pham/${product}`);await expect(page.getByRole("button",{name:"Thêm vào giỏ",exact:true})).toBeDisabled();await page.getByRole("button",{name:"M / CRM",exact:true}).click();await page.getByRole("button",{name:"Thêm vào giỏ",exact:true}).click();await expect(page.getByText("Đã thêm vào giỏ nháp. Chưa giữ hàng.",{exact:true})).toBeVisible();await page.getByRole("link",{name:"Xem giỏ hàng →",exact:true}).click();await expect(page.getByRole("form",{name:"Sửa giỏ hàng",exact:true})).toBeVisible();}
async function previewUI(page:Page){await page.getByRole("button",{name:"Xem báo giá 5 phút",exact:true}).click();await expect(page.getByRole("heading",{name:"Đã có báo giá tham khảo.",exact:true})).toBeVisible();}
const savedAddresses: Address[] = [
  {addressKey:"sim-home",recipient:{name:"Khách thử A",phone:"0900000001",email:"address@example.test"},addressText:"Địa chỉ A mô phỏng",isDefault:true},
  {addressKey:"sim-work",recipient:{name:"Khách thử B",phone:null,email:null},addressText:"Địa chỉ B mô phỏng",isDefault:false},
];
async function setAddresses(request:APIRequestContext,addresses:Address[]){const profile=await data<Profile>(await request.get("/api/v1/me/profile"));return data<Profile>(await command(request,"me/addresses",{addresses},profile.version,undefined,"PUT"));}
async function accountDelivery(page:Page,addresses=savedAddresses){await login(page.request,"Customer");await setAddresses(page.request,addresses);await fill(page.request);await page.goto("/gio-hang");await page.getByLabel("Cách nhận",{exact:true}).selectOption("delivery");}
test.beforeAll(async({playwright})=>{
  for(const role of ["Admin","Store Manager","Sales Staff","Warehouse Staff","Customer"]){const r=await playwright.request.newContext({baseURL:origin});await login(r,role);contexts.set(role,r);}
  let ready=false;await ownedDb(async(db,client)=>{const receipt=await db.collection("stockDocuments").findOne({kind:"receipt",reference:"SIM-CART-BROWSER-RECEIPT"});if(receipt){expect(receipt.state).toBe("applied");ready=true;}else await initializeZeroStock(client,db,sku,"SIM-CART-BROWSER-OPENING");});if(ready)return;const r=contexts.get("Warehouse Staff")!,label="SIM-CART-BROWSER-RECEIPT";
  const op=await data<{resultId:string}>(await command(r,"ops/stock-documents/receipts",{reference:label,supplierEvidenceRef:label,sourceReceiptKey:label,lines:[{lineId:"line0001",skuId:sku,expectedQty:100}],reason:label}));
  await data(await command(r,`ops/stock-documents/${op.resultId}/record-count`,{physicalReceiptRef:label,occurredAt:null,lines:[{lineId:"line0001",receivedQty:100}],reason:label},"1"));await data(await command(r,`ops/stock-documents/${op.resultId}/accept-receipt`,{lines:[{lineId:"line0001",goodQty:100,quarantineQty:0,inspectionRef:label}],reason:label},"2"));
});
test.afterAll(async()=>{for(const r of contexts.values())await r.dispose();});
test("Customer cart session is scoped and private; unsafe, malformed and mass-assignment requests have no effects",async({request})=>{
 await ensureBuyer(request,origin);
  expect((await request.post("/api/v1/carts",{data:{}})).status()).toBe(403);expect((await command(request,"carts",{userId:sku})).status()).toBe(422);
  expect((await request.post("/api/v1/carts",{headers:{...headers,"Idempotency-Key":crypto.randomUUID()},data:'{"x":1,"x":2}'})).status()).toBe(400);
  expect((await command(request,"carts?role=Customer",{})).status()).toBe(400);const c=await create(request);expect(Object.keys(c).sort()).toEqual(["id","version","state","lines","requestedCouponCode","reservationCreated"].sort());
  const cookie=(await request.storageState()).cookies.find(c=>c.name==="modeva_session_dev")!;expect(cookie).toMatchObject({httpOnly:true,sameSite:"Lax",path:"/",secure:false});expect(cookie.expires-Date.now()/1000).toBeGreaterThan(28700);expect(JSON.stringify(c)).not.toMatch(/guestContextKey|scopeKey|proof|inputSnapshot/);
  const response=await request.get(`/api/v1/carts/${c.id}`);expect(response.headers()["cache-control"]).toBe("no-store");expect(response.headers().etag).toBe('"v1"');
});
test("six-role server scope permits account-owned Customer carts and denies staff",async({request})=>{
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
test("Customer login and reload preserve its own cart and leave another account cart separate",async({page})=>{
  await addUI(page);const guest=await create(page.request);await page.goto("/dang-nhap");const c=credential("Customer");await page.getByLabel("Email",{exact:true}).fill(c.email);await page.getByLabel("Mật khẩu",{exact:true}).fill(c.password);await page.getByRole("button",{name:"Đăng nhập",exact:true}).click();await expect(page).toHaveURL(/\/tai-khoan$/);
  await page.getByRole("banner").getByRole("link",{name:"Giỏ hàng",exact:true}).click();const account=await create(page.request);expect(account.id).not.toBe(guest.id);expect((await page.request.get(`/api/v1/carts/${guest.id}`)).status()).toBe(404);await page.reload();expect((await read(page.request,account.id)).id).toBe(account.id);
});
test("DB expiry overrides a still-present account cookie before lookup or same-key replay",async({request})=>{
 await ensureBuyer(request,origin);const user=(await(await request.get('/api/v1/me/account')).json()).data;const key=crypto.randomUUID(),c=await data<CartView>(await command(request,'carts',{},undefined,key));let operationId='';
 await ownedDb(async db=>{const operation=await db.collection('operations').findOne({resultRef:`cart:${c.id}`,intentKey:key,kind:'cart',sourceRef:'SIM-P09-06:operation',scopeKey:`account:${user.id}`});expect(operation).not.toBeNull();expect(JSON.parse(operation!.inputSnapshot).action).toBe('create');operationId=operation!._id.toHexString();});
 expect((await request.get(`/api/v1/commerce/operations/${operationId}`)).status()).toBe(200);
 await ownedDb(db=>db.collection('sessions').updateMany({userId:new ObjectId(user.id)},{$set:{expiresAt:new Date(Date.now()-1000)}}).then(()=>{}));
 expect((await request.get(`/api/v1/carts/${c.id}`)).status()).toBe(401);expect((await command(request,'carts',{},undefined,key)).status()).toBe(401);expect((await request.get(`/api/v1/commerce/operations/${operationId}`)).status()).toBe(401);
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

test("saved addresses require explicit selection and copy only editable delivery fields without profile writes",async({page})=>{
  await accountDelivery(page);const profile=await data<Profile>(await page.request.get("/api/v1/me/profile"));
  await page.getByRole("button",{name:"Tải sổ địa chỉ của tôi",exact:true}).click();
  await expect(page.getByLabel("Chọn địa chỉ đã lưu",{exact:true})).toHaveValue("");await expect(page.getByLabel("Người nhận",{exact:true})).toHaveValue("");
  await page.getByLabel("Chọn địa chỉ đã lưu",{exact:true}).selectOption("sim-home");await expect(page.getByLabel("Người nhận",{exact:true})).toHaveValue("Khách thử A");
  await page.getByLabel("Địa chỉ nhận",{exact:true}).fill("Địa chỉ riêng lần mua này");
  const response=page.waitForResponse(r=>r.url().endsWith("/quotes")&&r.request().method()==="POST");await previewUI(page);const sent=(await response).request().postDataJSON();
  expect(sent.address).toEqual({recipient:{name:"Khách thử A",phone:"0900000001",email:null},addressText:"Địa chỉ riêng lần mua này"});expect(Object.keys(sent).sort()).toEqual(["address","fulfillmentMode","method"]);
  expect(await data(await page.request.get("/api/v1/me/profile"))).toEqual(profile);
  for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:1000});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if([390,1440].includes(width)){fs.mkdirSync(evidence,{recursive:true});await page.screenshot({path:`${evidence}/saved-address-${width}.png`,fullPage:true});}}
});

test("changing a saved address invalidates quote and consent while missing phone blocks a new preview",async({page})=>{
  await accountDelivery(page);await page.getByRole("button",{name:"Tải sổ địa chỉ của tôi",exact:true}).click();await page.getByLabel("Chọn địa chỉ đã lưu",{exact:true}).selectOption("sim-home");await previewUI(page);
  await page.getByRole("form",{name:"Đồng ý đặt đơn",exact:true}).getByRole("checkbox").check();await page.getByLabel("Chọn địa chỉ đã lưu",{exact:true}).selectOption("sim-work");
  await expect(page.getByRole("region",{name:"Kết quả báo giá",exact:true})).toHaveCount(0);await expect(page.getByLabel("Điện thoại",{exact:true})).toHaveValue("");
  let requests=0;page.on("request",r=>{if(r.url().endsWith("/quotes"))requests++;});await page.getByRole("button",{name:"Xem báo giá 5 phút",exact:true}).click();expect(await page.getByLabel("Điện thoại",{exact:true}).evaluate((el:HTMLInputElement)=>el.validity.valueMissing)).toBe(true);expect(requests).toBe(0);
  await page.getByLabel("Điện thoại",{exact:true}).fill("0900000002");await previewUI(page);await expect(page.getByRole("form",{name:"Đồng ý đặt đơn",exact:true}).getByRole("checkbox")).not.toBeChecked();
  await page.getByLabel("Cách nhận",{exact:true}).selectOption("pickup");await expect(page.getByLabel("Chọn địa chỉ đã lưu",{exact:true})).toHaveCount(0);await previewUI(page);await expect(page.getByRole("region",{name:"Kết quả báo giá",exact:true}).locator("address")).toHaveCount(0);
  await page.getByLabel("Cách nhận",{exact:true}).selectOption("delivery");await expect(page.getByLabel("Người nhận",{exact:true})).toHaveValue("");
});

test("address-book empty and unavailable states preserve manual delivery and discard stale saved choices",async({page})=>{
  await accountDelivery(page,[]);await page.getByRole("button",{name:"Tải sổ địa chỉ của tôi",exact:true}).click();await expect(page.getByText("Sổ địa chỉ chưa có mục nào. Nhập địa chỉ nhận hàng bên dưới.",{exact:true})).toBeVisible();
  await setAddresses(page.request,savedAddresses);await page.getByRole("button",{name:"Tải sổ địa chỉ của tôi",exact:true}).click();await page.getByLabel("Chọn địa chỉ đã lưu",{exact:true}).selectOption("sim-home");
  await page.route("**/api/v1/me/profile",r=>r.abort("connectionfailed"));await page.getByRole("button",{name:"Tải sổ địa chỉ của tôi",exact:true}).click();await expect(page.getByRole("form",{name:"Xem báo giá",exact:true}).getByRole("alert")).toContainText("Chưa nhận được kết quả");await expect(page.getByLabel("Chọn địa chỉ đã lưu",{exact:true})).toHaveCount(0);
  await expect(page.getByLabel("Địa chỉ nhận",{exact:true})).toHaveValue("Địa chỉ A mô phỏng");await page.getByLabel("Địa chỉ nhận",{exact:true}).fill("Địa chỉ nhập tay sau lỗi mạng");await previewUI(page);await expect(page.locator(".order-address")).toContainText("Địa chỉ nhập tay sau lỗi mạng");
  await page.unroute("**/api/v1/me/profile");await setAddresses(page.request,[]);await page.getByRole("button",{name:"Tải sổ địa chỉ của tôi",exact:true}).click();await expect(page.getByText("Sổ địa chỉ chưa có mục nào. Nhập địa chỉ nhận hàng bên dưới.",{exact:true})).toBeVisible();
});

test("expired account sessions cannot reload saved addresses or quote an old visible delivery copy",async({page})=>{
 await accountDelivery(page);await page.getByRole('button',{name:'Tải sổ địa chỉ của tôi',exact:true}).click();await page.getByLabel('Chọn địa chỉ đã lưu',{exact:true}).selectOption('sim-home');
 expect((await page.request.post('/api/v1/auth/session/logout',{headers,data:{}})).status()).toBe(204);await page.getByRole('button',{name:'Tải sổ địa chỉ của tôi',exact:true}).click();await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get('next')).toBe('/gio-hang');expect(new URL(page.url()).searchParams.get('reason')).toBe('expired');await expect(page.getByRole('region',{name:'Kết quả báo giá',exact:true})).toHaveCount(0);
});

test("Guest delivery requires login before address or checkout controls",async({page})=>{
 let profileReads=0;page.on('request',r=>{if(r.url().endsWith('/api/v1/me/profile'))profileReads++;});await page.goto('/gio-hang');await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get('next')).toBe('/gio-hang');await expect(page.getByRole('button',{name:'Tải sổ địa chỉ của tôi',exact:true})).toHaveCount(0);expect(profileReads).toBe(0);
});
