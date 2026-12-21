import { randomBytes } from "node:crypto";
import { Long, ObjectId, type Db, type MongoClient, type Document } from "mongodb";
import { beforeAll, afterAll, describe, it, expect } from "vitest";
import { loadLocalEnvironment, assertLocalDemoSetup } from "../../database/environment";
import { createDatabaseClient } from "../../database/client";
import { seedDatabase } from "../../database/seeding";
import { bootstrapAccounts, demoIdentities } from "../../database/account-bootstrap";
import { startSession } from "../../database/account-auth";
import { writeCart, readCart, readCartOperation, currentCart, type BuyerContext, type CartView, type QuoteView } from "../../database/cart";
import { bootstrapCommerce, pricingId, couponPolicyId, demoCouponId, demoCouponRules } from "../../database/commerce-bootstrap";
import { record } from "../../database/account-policy";
import { initializeZeroStock, writeStock } from "../../database/stock";
const sku="300000000000000000000001", other="300000000000000000000002", unknown="300000000000000000000003";
const pickup={fulfillmentMode:"pickup",address:null,method:"online_mock"};
const delivery={fulfillmentMode:"delivery",address:{recipient:{name:"Người nhận mô phỏng",phone:"0900000000",email:null},addressText:"Địa chỉ mô phỏng"},method:"online_mock"};
describe("owned carts and noncommitting price snapshots",()=>{
  const name=`modeva_test_${randomBytes(8).toString("hex")}`, secret=randomBytes(48).toString("hex"); let client:MongoClient,db:Db,owned=false;
  const actors=new Map<string,BuyerContext>(); const guest=():BuyerContext=>({guestKey:randomBytes(32).toString("hex"),guestExpiresAt:new Date(Date.now()+86300000).toISOString()});
  function write(ctx:BuyerContext,action:"create"|"lines"|"coupon"|"quote",target:string,input:unknown,expected:string|null=null,key=randomBytes(12).toString("hex")){return writeCart(client,db,ctx,{action,target,input,expected,key,secret});}
  async function create(ctx:BuyerContext){return (await write(ctx,"create","new",{})).view as CartView;}
  async function filled(ctx:BuyerContext,ids=[sku]){const c=await create(ctx); return (await write(ctx,"lines",c.id,{lines:ids.map(skuId=>({skuId,qty:1}))},c.version)).view as CartView;}
  async function coupon(ctx:BuyerContext,c:CartView,code:string|null="SIM-MODEVA10"){return (await write(ctx,"coupon",c.id,{couponCode:code},c.version)).view as CartView;}
  const q=async(ctx:BuyerContext,c:CartView,input:unknown=pickup)=>(await write(ctx,"quote",c.id,input,c.version)).view as QuoteView;
  async function unchanged(){return Promise.all(["inventory","stockMovements","stockReservations","couponUsages","orders","payments","promotions"].map(async name=>[name,await db.collection(name).find({}).sort({_id:1}).toArray()]));}
  beforeAll(async()=>{
    loadLocalEnvironment();const env=assertLocalDemoSetup({...process.env,MONGODB_DB:name});client=createDatabaseClient(env.uri);await client.connect();db=client.db(name);expect(await db.listCollections().toArray()).toHaveLength(0);owned=true;await seedDatabase(client,db);
    const creds=demoIdentities.map(d=>({email:d.email,password:randomBytes(24).toString("base64url")}));await bootstrapAccounts(client,db,creds);await bootstrapCommerce(client,db);
    for(const c of creds)actors.set(c.email.split("@")[0],{sessionRef:(await startSession(client,db,{loginEmail:c.email,password:c.password})).ref});
    for(const id of [sku,other]){
      await initializeZeroStock(client,db,id,"SIM-CART-OPENING");const label=`SIM-CART-RECEIPT-${id}`;const ref=actors.get("warehouse")!.sessionRef!;
      const intent=(action:string,target:string,input:unknown,expected:string|null=null)=>({action,target,input,expected,key:randomBytes(12).toString("hex"),secret});
      const r=await writeStock(client,db,ref,intent("create","new",{reference:label,sourceReceiptKey:label,supplierEvidenceRef:label,lines:[{lineId:"line0001",skuId:id,expectedQty:100}],reason:label}));const rid=(r.view as {id:string}).id;
      await writeStock(client,db,ref,intent("count",rid,{physicalReceiptRef:label,occurredAt:null,lines:[{lineId:"line0001",receivedQty:100}],reason:label},"1"));await writeStock(client,db,ref,intent("accept",rid,{lines:[{lineId:"line0001",goodQty:100,quarantineQty:0,inspectionRef:label}],reason:label},"2"));
    }
  });
  afterAll(async()=>{if(client){if(owned&&/^modeva_test_[a-f0-9]{16}$/.test(name))await db.dropDatabase();await client.close();}});
  it("creates Guest without fake user, reuses the same owned active cart and isolates other contexts",async()=>{
    const g=guest(), before=await db.collection("users").countDocuments();const c=await create(g);expect(await create(g)).toEqual(c);expect(c).toMatchObject({lines:[],requestedCouponCode:null,reservationCreated:"none"});expect(await db.collection("users").countDocuments()).toBe(before);
    await expect(readCart(db,guest(),c.id)).rejects.toMatchObject({status:401});const otherGuest=guest();await create(otherGuest);await expect(readCart(db,otherGuest,c.id)).rejects.toMatchObject({status:404});expect(JSON.stringify(c)).not.toContain(g.guestKey);
  });
  it("allows Customer but denies all four staff roles without falling back to a Guest context",async()=>{
    for(const role of ["admin","manager","sales","warehouse"])await expect(create({...actors.get(role),...guest()})).rejects.toMatchObject({status:403});
    const c=await create(actors.get("customer")!);expect((await readCart(db,actors.get("customer")!,c.id)).id).toBe(c.id);
  });
  it("does not merge Guest and account carts on login/logout",async()=>{
    const g=guest(),c=await filled(g),a=actors.get("customer")!;const own=await create(a);expect(own.id).not.toBe(c.id);await expect(readCart(db,a,c.id)).rejects.toMatchObject({status:404});await expect(readCart(db,g,own.id)).rejects.toMatchObject({status:404});expect((await currentCart(db,g))!.id).toBe(c.id);
  });
  it("replays the saved response, rejects changed input, and arbitrates stale concurrent edits",async()=>{
    const g=guest(),c=await create(g),key=randomBytes(12).toString("hex"),input={lines:[{skuId:sku,qty:2}]};const r=await write(g,"lines",c.id,input,c.version,key);expect((await write(g,"lines",c.id,input,c.version,key)).view).toEqual(r.view);
    await expect(write(g,"lines",c.id,{lines:[{skuId:sku,qty:3}]},c.version,key)).rejects.toMatchObject({status:409});
    const v=(r.view as CartView).version;const race=await Promise.allSettled([write(g,"coupon",c.id,{couponCode:null},v),write(g,"lines",c.id,{lines:[]},v)]);expect(race.filter(x=>x.status==="fulfilled")).toHaveLength(1);expect(race.find(x=>x.status==="rejected")).toMatchObject({reason:{status:412}});
  });
  it("fails the complete replacement on an invalid SKU and accepts deletion without touching inventory",async()=>{
    const g=guest(),c=await filled(g),before=await unchanged();await expect(write(g,"lines",c.id,{lines:[{skuId:sku,qty:2},{skuId:"ffffffffffffffffffffffff",qty:1}]},c.version)).rejects.toMatchObject({status:409});expect(await readCart(db,g,c.id)).toEqual(c);
    const empty=(await write(g,"lines",c.id,{lines:[]},c.version)).view as CartView;expect(empty.lines).toEqual([]);expect(await unchanged()).toEqual(before);
  });
  it("returns server prices, shipping and a five minute immutable quote without any stock/quota/payment effects",async()=>{
    const g=guest();let c=await filled(g);c=await coupon(g,c);const before=await unchanged(),start=Date.now(),v=await q(g,c,delivery);
    expect(v.pricing).toMatchObject({itemGrossVnd:"459000",couponDiscountVnd:"40000",shippingVnd:"25000",totalVnd:"444000"});expect(v).toMatchObject({contextType:"cart",contextId:c.id,contextVersion:c.version,couponOutcome:"eligible",stockHeld:"none",quotaHeld:"none"});expect(new Date(v.validUntil).getTime()-start).toBeGreaterThanOrEqual(300000);expect(await unchanged()).toEqual(before);
    const source=await db.collection("operations").findOne({_id:new ObjectId(v.id)});expect(JSON.parse(source!.inputSnapshot).sources.skuVersions[0]).toHaveProperty("stockVersion");expect(await readCartOperation(db,g,v.id)).toMatchObject({kind:"cart",resultType:"quote",resultId:v.id});
  });
  it("preserves a quote on replay after catalogue prices change and creates a new quote with current prices",async()=>{
    const g=guest(),c=await filled(g),key=randomBytes(12).toString("hex");const original=(await write(g,"quote",c.id,pickup,c.version,key)).view as QuoteView;
    await db.collection("skus").updateOne({_id:new ObjectId(sku)},{$set:{currentPriceVnd:Long.fromNumber(250000)},$inc:{version:Long.ONE}});
    try{expect((await write(g,"quote",c.id,pickup,c.version,key)).view).toEqual(original);expect((await q(g,c)).pricing.totalVnd).toBe("250000");}finally{await db.collection("skus").updateOne({_id:new ObjectId(sku)},{$set:{currentPriceVnd:Long.fromNumber(459000)},$inc:{version:Long.ONE}});}
  });
  it("blocks empty, unknown stock and insufficient stock quotes while retaining the editable cart",async()=>{
    const g=guest(),c=await create(g);await expect(q(g,c)).rejects.toMatchObject({status:422});const unknownCart=await filled(g,[unknown]);await expect(q(g,unknownCart)).rejects.toMatchObject({status:409,code:"COVERAGE_REQUIRED"});
    const current=await readCart(db,g,c.id);const x=(await write(g,"lines",c.id,{lines:[{skuId:sku,qty:99}]},current.version)).view as CartView;
    const stock=(await db.collection("inventory").findOne({skuId:new ObjectId(sku)}))!;await db.collection("inventory").updateOne({_id:stock._id},{$set:{r:2}});
    try{await expect(q(g,x)).rejects.toMatchObject({status:409,code:"INSUFFICIENT_STOCK"});expect(await readCart(db,g,c.id)).toEqual(x);}finally{await db.collection("inventory").updateOne({_id:stock._id},{$set:{r:stock.r}});}
  });
  it("rejects unknown/stopped coupons explicitly and permits removing them",async()=>{
    const g=guest();let c=await filled(g);c=await coupon(g,c,"SIM-NOT-FOUND");expect((await q(g,c)).couponOutcome).toBe("rejected");c=await coupon(g,c,null);expect((await q(g,c)).couponOutcome).toBe("none");
    c=await coupon(g,c);await db.collection("promotions").updateOne({_id:demoCouponId},{$set:{state:"stopped"}});try{expect((await q(g,c)).couponOutcome).toBe("rejected");}finally{await db.collection("promotions").updateOne({_id:demoCouponId},{$set:{state:"active"}});}
  });
  it("distinguishes expired/not-yet-active offers from missing time evidence and uses only the eligible threshold basis",async()=>{
    const g=guest(),c=await coupon(g,await filled(g,[sku,other])),p=(await db.collection("policies").findOne({_id:couponPolicyId}))!;
    try{
      await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{effectiveTo:new Date("2026-01-02T00:00:00Z")}});expect((await q(g,c)).couponOutcome).toBe("rejected");
      await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{effectiveFrom:new Date("2029-01-01T00:00:00Z"),effectiveTo:p.effectiveTo}});expect((await q(g,c)).couponOutcome).toBe("rejected");
      await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{effectiveFrom:null}});await expect(q(g,c)).rejects.toMatchObject({status:409});
      await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{effectiveFrom:p.effectiveFrom,"rules.eligibilityMode":"selected_skus","rules.eligibleSkuIds":[new ObjectId(sku)],"rules.minimumVnd":Long.fromNumber(500000)}});expect((await q(g,c)).couponOutcome).toBe("rejected");
    }finally{await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{effectiveFrom:p.effectiveFrom,effectiveTo:p.effectiveTo,rules:p.rules}});}
  });
  it("reads exhausted total/per-customer holds, including pending-review usage, without consuming or restoring a slot",async()=>{
    // Synthetic future-checkout usage fixture, owned test DB only; no claim of order runtime.
    const policy=new ObjectId(),promotion=new ObjectId(),usage=new ObjectId(),base=(await db.collection("policies").findOne({_id:couponPolicyId}))!,customer=(await db.collection("customers").findOne({userId:{$ne:null}}))!;
    await db.collection("policies").insertOne({...base,_id:policy,policyKey:"SIM-TEST:quota",rules:{...demoCouponRules(),quotaMode:"both",totalUsageLimit:Long.ONE,perCustomerLimit:Long.ONE,identityPolicyRef:"SIM-COM-03:account-profile"}});
    await db.collection("promotions").insertOne({...record("SIM-TEST:quota",null,promotion),name:"SIM quota",kind:"order_coupon",couponCode:"SIM-QUOTA",policyId:policy,state:"active",committedUses:Long.ONE,quotaRevision:Long.ONE});
    await db.collection("couponUsages").insertOne({...record("SIM-TEST:future-checkout-hold",null,usage),promotionId:promotion,policyId:policy,orderId:new ObjectId(),customerId:customer._id,eligibilityRef:"SIM-TEST:owned-profile",state:"pending_review",claimOperationId:new ObjectId(),restoreOperationId:null,holdsQuota:true});
    const a=actors.get("customer")!,c=await coupon(a,await filled(a),"SIM-QUOTA");
    try{const before=await unchanged();expect((await q(a,c)).couponOutcome).toBe("rejected");expect(await unchanged()).toEqual(before);
      await db.collection("policies").updateOne({_id:policy},{$set:{"rules.totalUsageLimit":Long.fromNumber(2)}});expect((await q(a,c)).couponOutcome).toBe("rejected");
      await db.collection("couponUsages").updateOne({_id:usage},{$set:{state:"restored",holdsQuota:false}});await db.collection("promotions").updateOne({_id:promotion},{$set:{committedUses:Long.ZERO},$inc:{quotaRevision:Long.ONE}});expect((await q(a,c)).couponOutcome).toBe("eligible");
    }finally{await db.collection("couponUsages").deleteOne({_id:usage});await db.collection("promotions").updateOne({_id:promotion},{$set:{state:"stopped",committedUses:Long.ZERO}});}
  });
  it("requires real account/profile ownership for a per-customer coupon; Guest receives identity_required",async()=>{
    const id=new ObjectId(),p=new ObjectId();const base=(await db.collection("policies").findOne({_id:couponPolicyId}))!;
    await db.collection("policies").insertOne({...base,_id:p,policyKey:"SIM-TEST:member",rules:{...demoCouponRules(),quotaMode:"per_customer",totalUsageLimit:null,perCustomerLimit:Long.ONE,identityPolicyRef:"SIM-COM-03:account-profile"}});
    await db.collection("promotions").insertOne({...record("SIM-TEST:member",null,id),name:"SIM member",kind:"order_coupon",couponCode:"SIM-MEMBER",policyId:p,state:"active",committedUses:Long.ZERO,quotaRevision:Long.ONE});
    const g=guest(),gc=await coupon(g,await filled(g),"SIM-MEMBER");expect((await q(g,gc)).couponOutcome).toBe("identity_required");const a=actors.get("customer")!,ac=await coupon(a,await filled(a),"SIM-MEMBER");expect((await q(a,ac)).couponOutcome).toBe("eligible");
  });
  it("uses only eligible lines for threshold/allocation and refuses unknown policy and quota evidence",async()=>{
    const policy=(await db.collection("policies").findOne({_id:couponPolicyId}))!;const g=guest();let c=await filled(g,[sku,other]);c=await coupon(g,c);
    await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{"rules.eligibilityMode":"selected_skus","rules.eligibleSkuIds":[new ObjectId(sku)]}});
    try{const v=await q(g,c);expect(v.lines[0].couponDiscountVnd).toBe("40000");expect(v.lines[1].couponDiscountVnd).toBe("0");await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{"rules.capVnd":null}});await expect(q(g,c)).rejects.toMatchObject({status:409});}finally{await db.collection("policies").updateOne({_id:couponPolicyId},{$set:{rules:policy.rules}});}
    await db.collection("promotions").updateOne({_id:demoCouponId},{$set:{committedUses:Long.ONE}});try{await expect(q(g,c)).rejects.toMatchObject({status:409,code:"COVERAGE_REQUIRED"});}finally{await db.collection("promotions").updateOne({_id:demoCouponId},{$set:{committedUses:Long.ZERO}});}
  });
  it("keeps product discount separate and rejects coupon stacking and unknown compatibility",async()=>{
    const p=new ObjectId(),id=new ObjectId(),base=(await db.collection("policies").findOne({_id:couponPolicyId}))!;
    await db.collection("policies").insertOne({...base,_id:p,policyKey:"SIM-TEST:product",rules:{...demoCouponRules(),quotaMode:"none",totalUsageLimit:null}});await db.collection("promotions").insertOne({...record("SIM-TEST:product",null,id),name:"SIM product",kind:"product_discount",couponCode:null,policyId:p,state:"active",committedUses:Long.ZERO,quotaRevision:Long.ONE});
    try{const g=guest(),c=await coupon(g,await filled(g));const v=await q(g,c);expect(v).toMatchObject({couponOutcome:"incompatible",pricing:{productDiscountVnd:"40000",couponDiscountVnd:"0",totalVnd:"419000"}});await db.collection("policies").updateOne({_id:p},{$set:{"rules.compatibility":"unknown"}});await expect(q(g,c)).rejects.toMatchObject({status:409});}finally{await db.collection("promotions").updateOne({_id:id},{$set:{state:"stopped"}});}
  });
  it("checks DB Guest expiry before reads, writes or same-key replays",async()=>{
    const g=guest(),key=randomBytes(12).toString("hex"),r=await write(g,"create","new",{},null,key),c=r.view as CartView;const op=await db.collection("operations").findOne({_id:new ObjectId(r.operation.id)});const saved=JSON.parse(op!.inputSnapshot);saved.guestExpiresAt=new Date(Date.now()-1).toISOString();await db.collection("operations").updateOne({_id:op!._id},{$set:{inputSnapshot:JSON.stringify(saved)}});
    await expect(readCart(db,g,c.id)).rejects.toMatchObject({status:401});await expect(write(g,"create","new",{},null,key)).rejects.toMatchObject({status:401});await expect(readCartOperation(db,g,r.operation.id)).rejects.toMatchObject({status:401});
  });
  it("revokes quote recovery and replay when current Customer capability is removed",async()=>{
    const a=actors.get("customer")!,c=await filled(a),key=randomBytes(12).toString("hex"),r=await write(a,"quote",c.id,pickup,c.version,key);const u=(await db.collection("users").findOne({loginKey:"customer@modeva.test"}))!;
    await db.collection("users").updateOne({_id:u._id},{$set:{grants:u.grants.map((g:Document)=>({...g,capabilityCodes:g.capabilityCodes.filter((x:string)=>x!=="price.preview")}))}});
    try{await expect(write(a,"quote",c.id,pickup,c.version,key)).rejects.toMatchObject({status:403});await expect(readCartOperation(db,a,r.operation.id)).rejects.toMatchObject({status:403});}finally{await db.collection("users").updateOne({_id:u._id},{$set:{grants:u.grants}});}
  });
  it("never resets stock/coupon counters or reactivates stopped promotions during bootstrap; rejects changed immutable policies",async()=>{
    const before=await unchanged();await bootstrapCommerce(client,db);expect(await unchanged()).toEqual(before);await db.collection("promotions").updateOne({_id:demoCouponId},{$set:{state:"stopped",committedUses:Long.ONE}});
    try{await bootstrapCommerce(client,db);expect(await db.collection("promotions").findOne({_id:demoCouponId})).toMatchObject({state:"stopped",committedUses:Long.ONE});}finally{await db.collection("promotions").updateOne({_id:demoCouponId},{$set:{state:"active",committedUses:Long.ZERO}});}
    const p=(await db.collection("policies").findOne({_id:pricingId}))!;await db.collection("policies").updateOne({_id:pricingId},{$set:{contentText:"SIM altered"}});try{await expect(bootstrapCommerce(client,db)).rejects.toMatchObject({status:409});const g=guest();await expect(q(g,await filled(g))).rejects.toMatchObject({status:409,code:"COVERAGE_REQUIRED"});}finally{await db.collection("policies").updateOne({_id:pricingId},{$set:{contentText:p.contentText}});}
  });
});
