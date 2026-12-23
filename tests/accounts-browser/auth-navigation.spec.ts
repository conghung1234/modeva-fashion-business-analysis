import fs from "node:fs";
import { ObjectId } from "mongodb";
import { expect, test, type Page } from "@playwright/test";
import { ownedDatabase } from "./owned-database";
const origin="http://127.0.0.1:3200",product="200000000000000000000001",sku="300000000000000000000001";
const headers={Origin:origin,"X-Modeva-Intent":"web","Content-Type":"application/json"};
async function signIn(page:Page){
  // Register and login share field labels. Wait for the destination form before
  // filling so an in-flight App Router transition cannot discard those inputs.
  await expect(page).toHaveURL(/\/dang-nhap(?:\?|$)/);
  await expect(page.getByRole("heading",{name:"Chào bạn trở lại.",exact:true})).toBeVisible();
  const c=JSON.parse(fs.readFileSync(".credentials/p09-02.e2e.json","utf8")).accounts.find((c:{role:string})=>c.role==="Customer");
  await page.getByLabel("Email",{exact:true}).fill(c.email);await page.getByLabel("Mật khẩu",{exact:true}).fill(c.password);
  const response=page.waitForResponse(r=>new URL(r.url()).pathname==="/api/v1/auth/session"&&r.request().method()==="POST");
  await page.getByRole("button",{name:"Đăng nhập",exact:true}).click();expect((await response).status()).toBe(200);
}
async function expire(page:Page){const user=(await(await page.request.get("/api/v1/me/account")).json()).data;await ownedDatabase(db=>db.collection("sessions").updateMany({userId:new ObjectId(user.id)},{$set:{expiresAt:new Date(Date.now()-1000)}}));}
test.beforeEach(async()=>{await ownedDatabase(db=>db.collection("auditLogs").deleteMany({subjectType:"auth_bucket"}));});

test("Guest direct shopping routes and shopping APIs require login while public pages remain accessible",async({page,request})=>{
  test.setTimeout(90000);
  for(const path of ["/san-pham?sort=price_asc",`/san-pham/${product}`,"/gio-hang","/tai-khoan","/don-hang","/don-hang/000000000000000000000001","/tra-hang/000000000000000000000001","/van-hanh","/van-hanh/tai-khoan","/trang-thai"]){await page.goto(path);await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get("next")).toBe(path);await expect(page.getByText(/Vui lòng đăng nhập để tiếp tục mua sắm/)).toBeVisible();}
  for(const path of ["/","/dang-nhap","/dang-ky","/thong-tin"]){await page.goto(path);expect(new URL(page.url()).pathname).toBe(path);}
  const counts=()=>ownedDatabase(db=>Promise.all(["carts","orders","payments"].map(name=>db.collection(name).countDocuments())));const before=await counts();
  for(const path of ["carts","checkouts","orders/000000000000000000000001/online-payments"]){const response=await request.post(`/api/v1/${path}`,{headers:{...headers,"Idempotency-Key":crypto.randomUUID()},data:{}});expect(response.status()).toBe(401);expect(response.headers()["set-cookie"]).toBeUndefined();}
  expect(await counts()).toEqual(before);
});

test("homepage preview toggles remain public and desktop or mobile shopping navigation returns through login",async({page})=>{
  test.setTimeout(120000);
  // The compact accounts fixture predates the Nam/Nu catalogue. Add only two
  // category memberships in this owned DB so this test exercises real links.
  await ownedDatabase(async db=>{
    const base=await db.collection("categories").findOne({state:"published"});expect(base).toBeTruthy();
    const products=await db.collection("products").find({state:"published"}).sort({_id:1}).limit(2).toArray();expect(products).toHaveLength(2);
    for(const [index,slug,name] of [[0,"thoi-trang-nam","Nam"],[1,"thoi-trang-nu","Nữ"]] as const){const id=new ObjectId();await db.collection("categories").insertOne({...base!,_id:id,slug,name,sourceRef:"SIM-PROMPT-3:owned-navigation-fixture"});await db.collection("products").updateOne({_id:products[index]._id},{$addToSet:{categoryIds:id}});}
  });
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:1000});await page.goto("/");
    const choice=page.getByRole("group",{name:"Lựa chọn Nam hoặc Nữ"});
    for(const gender of ["Nữ","Nam"]){await choice.getByRole("button",{name:gender,exact:true}).click();expect(new URL(page.url()).pathname).toBe("/");const link=page.getByRole("link",{name:new RegExp(`Xem tất cả đồ ${gender.toLowerCase()}`)});const target=await link.getAttribute("href");await link.click();await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get("next")).toBe(target);await page.goto("/");}
    for(const link of [()=>page.getByRole("banner").getByRole("link",{name:"Giỏ hàng",exact:true}),()=>page.getByRole("banner").getByRole("link",{name:"Tài khoản",exact:true}),()=>page.getByRole("navigation",{name:"Điều hướng chính"}).getByRole("link",{name:"Bộ sưu tập",exact:true}),()=>page.locator('.recommendation-card').first(),()=>page.getByRole('link',{name:'Mua sắm ngay',exact:true})]){const current=link(),target=await current.getAttribute("href");await current.click();await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get("next")).toBe(target);await page.goto("/");}
    await page.getByLabel("Tìm nhanh sản phẩm").fill("linen");await page.getByRole("button",{name:"Tìm kiếm",exact:true}).click();await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(new URL(page.url()).searchParams.get("next")!,origin).searchParams.get("q")).toBe("linen");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
});

test("login retains query and fragment destinations, rejects external redirects and preserves the registration detour",async({page})=>{
  const target="/san-pham?sort=price_asc&q=linen";
  await page.goto(`/dang-nhap?${new URLSearchParams({next:target})}`);
  await page.getByRole("link",{name:"Tạo tài khoản",exact:true}).click();expect(new URL(page.url()).searchParams.get("next")).toBe(target);
  await page.getByRole("link",{name:"Đăng nhập",exact:true}).click();await signIn(page);await expect(page).toHaveURL(origin+target);
  for(const invalid of ["https://evil.example","//evil.example","/dang-nhap?next=/gio-hang"]){await page.goto(`/dang-nhap?${new URLSearchParams({next:invalid})}`);await signIn(page);await expect(page).toHaveURL(/\/tai-khoan$/);}
  await page.goto(`/dang-nhap?${new URLSearchParams({next:"/tai-khoan#dia-chi"})}`);await signIn(page);await expect(page).toHaveURL(/\/tai-khoan#dia-chi$/);
});

test("expired sessions preserve the chosen SKU and quantity without adding or ordering automatically",async({page})=>{
  await page.goto(`/san-pham/${product}`);await signIn(page);await expect(page).toHaveURL(`${origin}/san-pham/${product}`);
  await page.getByRole("button",{name:"M / CRM",exact:true}).click();await page.getByLabel("Số lượng sản phẩm",{exact:true}).fill("3");
  const target=new URL(page.url()).pathname+new URL(page.url()).search;
  const before=await ownedDatabase(async db=>({carts:await db.collection("carts").countDocuments(),orders:await db.collection("orders").countDocuments()}));
  await expire(page);await page.getByRole("button",{name:"Thêm vào giỏ",exact:true}).click();await expect(page).toHaveURL(/\/dang-nhap\?/);expect(new URL(page.url()).searchParams.get("next")).toBe(target);await expect(page.getByText(/Phiên đăng nhập đã hết hạn/)).toBeVisible();
  await signIn(page);await expect(page).toHaveURL(origin+target);await expect(page.getByRole("button",{name:"M / CRM",exact:true})).toHaveAttribute("aria-pressed","true");await expect(page.getByLabel("Số lượng sản phẩm",{exact:true})).toHaveValue("3");
  expect(await ownedDatabase(async db=>({carts:await db.collection("carts").countDocuments(),orders:await db.collection("orders").countDocuments()}))).toEqual(before);
});

test("an expired cart keeps only unsaved shopping choices for the same server-owned cart",async({page})=>{
  await page.goto("/gio-hang");await signIn(page);await expect(page).toHaveURL(/\/gio-hang$/);
  const create=await page.request.post("/api/v1/carts",{headers:{...headers,"Idempotency-Key":crypto.randomUUID()},data:{}});const cart=(await create.json()).data;
  const save=await page.request.put(`/api/v1/carts/${cart.id}/lines`,{headers:{...headers,"Idempotency-Key":crypto.randomUUID(),"If-Match":`"v${cart.version}"`},data:{lines:[{skuId:sku,qty:1}]}});expect(save.status()).toBe(200);await page.reload();
  await page.getByLabel("Số lượng SIM-LIN-CRM-M",{exact:true}).fill("4");await expire(page);await page.getByRole("button",{name:"Lưu giỏ hàng",exact:true}).click();await expect(page).toHaveURL(/\/dang-nhap\?/);
  const draft=await page.evaluate(()=>JSON.parse(sessionStorage.getItem("modeva.cart.selection.v1")!));expect(Object.keys(draft).sort()).toEqual(["cartId","lines","coupon","until"].sort());expect(draft.lines).toEqual([{skuId:sku,qty:4}]);
  await signIn(page);await expect(page).toHaveURL(/\/gio-hang$/);await expect(page.getByLabel("Số lượng SIM-LIN-CRM-M",{exact:true})).toHaveValue("4");await expect(page.getByText(/Đã giữ lựa chọn trước khi phiên hết hạn/)).toBeVisible();
  expect((await(await page.request.get(`/api/v1/carts/${cart.id}`)).json()).data.lines).toEqual([{skuId:sku,qty:1}]);
  expect(await page.evaluate(()=>sessionStorage.getItem("modeva.cart.selection.v1"))).toBeNull();
});
