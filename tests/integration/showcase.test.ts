import {randomBytes} from "node:crypto";
import {beforeAll,afterAll,describe,it,expect} from "vitest";
import {type MongoClient,type Db} from "mongodb";
import {createDatabaseClient} from "../../database/client";
import {loadLocalEnvironment,databaseEnvironment} from "../../database/environment";
import {seedShowcase,showcaseCredentials,assertShowcaseTarget,verifyShowcase} from "../../database/showcase";
import {startSession} from "../../database/account-auth";
import {publicProduct,searchProducts} from "../../database/catalogue";
import {parseSearch} from "../../database/catalogue-input";
import {storeId} from "../../database/common";
describe("owned showcase seed and safe replay",()=>{
 const suffix=randomBytes(8).toString("hex"),name=`modeva_showcase_${suffix}`,source=`SIM-SHOWCASE:${suffix}`,credentials=showcaseCredentials();let client:MongoClient,db:Db,owned=false;
 beforeAll(async()=>{loadLocalEnvironment();assertShowcaseTarget(name,{...process.env,NODE_ENV:"test"});client=createDatabaseClient(databaseEnvironment().uri);await client.connect();db=client.db(name);expect(await db.listCollections().toArray()).toHaveLength(0);owned=true;});
 afterAll(async()=>{try{if(owned&&db.databaseName===name&&name===`modeva_showcase_${suffix}`)await db.dropDatabase();}finally{await client?.close();}});
 it("seeds through real validators and publishes a complete sized catalogue with no invented stock or money",async()=>{const r=await seedShowcase(client,db,source,credentials);expect(r).toMatchObject({categories:11,products:160,skus:638,customers:50,staff:5,orders:0,stockBalances:0});expect(await db.listCollections().toArray()).toHaveLength(24);const found=await searchProducts(db,parseSearch(new URLSearchParams({q:"trench"})));expect(found.items).toHaveLength(2);const p=await publicProduct(db,found.items[0].id);expect(p.skus).toHaveLength(4);expect(JSON.stringify(p)).not.toMatch(/authHandle|password/);});
 it("replay preserves passwords, locks, grants and every catalogue document without duplicate effects",async()=>{await db.collection("users").updateOne({loginKey:"sales2@modeva.test"},{$set:{state:"locked"}});const collections=["users","customers","categories","products","skus","storeConfig"],before=await Promise.all(collections.map(x=>db.collection(x).find().sort({_id:1}).toArray()));expect((await seedShowcase(client,db,source,credentials)).insertedCatalogueDocuments).toBe(0);expect(await Promise.all(collections.map(x=>db.collection(x).find().sort({_id:1}).toArray()))).toEqual(before);});
 it("local account roles authenticate with generated credentials and cannot use another dataset password",async()=>{const c=credentials.find(x=>x.email==="demo049@modeva.test")!;expect((await startSession(client,db,{loginEmail:c.email,password:c.password})).actor.user.grants[0].role).toBe("Customer");await expect(startSession(client,db,{loginEmail:c.email,password:showcaseCredentials().find(x=>x.email===c.email)!.password})).rejects.toMatchObject({status:401});});
 it("changed catalogue or ownership is refused instead of repaired or adopted",async()=>{const p=(await db.collection("products").findOne({slug:"so-mi-poplin-co-dien"}))!;await db.collection("products").updateOne({_id:p._id},{$set:{description:"User edit must survive"}});await expect(seedShowcase(client,db,source,credentials)).rejects.toThrow("SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE");expect((await db.collection("products").findOne({_id:p._id}))!.description).toBe("User edit must survive");await db.collection("products").replaceOne({_id:p._id},p);await expect(seedShowcase(client,db,"SIM-SHOWCASE:0000000000000000",credentials)).rejects.toThrow("SHOWCASE_OWNERSHIP_REQUIRED");expect((await db.collection("storeConfig").findOne({_id:storeId}))!.sourceRef).toBe(source);expect((await verifyShowcase(db,source)).products).toBe(160);});
 it("adds one hundred products to an existing sixty-product demo without replacing old records or accounts",async()=>{
  const sourceRef="SIM-SHOWCASE-COLLECTIONS:1";
  for(const name of ["skus","products","categories"])await db.collection(name).deleteMany({sourceRef});
  expect(await db.collection("products").countDocuments()).toBe(60);
  const names=["users","customers","categories","products","skus"],before=await Promise.all(names.map(name=>db.collection(name).find().sort({_id:1}).toArray()));
  const r=await seedShowcase(client,db,source,credentials);expect(r).toMatchObject({products:160,categories:11,skus:638,insertedCatalogueDocuments:503,orders:0,stockBalances:0});
  for(const [i,name]of names.entries())expect(await db.collection(name).find({_id:{$in:before[i].map(d=>d._id)}}).sort({_id:1}).toArray()).toEqual(before[i]);
  const categories=await db.collection("categories").find({slug:{$in:["thoi-trang-nam","thoi-trang-nu","bo-lien-than-doc-la"]}}).toArray();
  for(const c of categories){const found=await searchProducts(db,parseSearch(new URLSearchParams({categoryId:c._id.toHexString(),limit:"50"})));expect(found.items).toHaveLength(c.slug==="bo-lien-than-doc-la"?10:50);expect(!!found.after).toBe(c.slug!=="bo-lien-than-doc-la");}
 });

});
