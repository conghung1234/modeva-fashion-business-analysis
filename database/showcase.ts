import {randomBytes} from "node:crypto";
import * as argon2 from "argon2";
import {BSON,Long,type Db,type MongoClient} from "mongodb";
import {migrateDatabase} from "./migrations";
import {storeId} from "./common";
import {bootstrapAccounts,demoIdentities} from "./account-bootstrap";
import {registerCustomer} from "./account-auth";
import {record,defaultGrant,fence,authorityAvailable} from "./account-policy";
import {assertLocalDemoSetup} from "./environment";
import {showcaseFixtures,showcaseSource} from "./showcase-fixtures";
export type ShowcaseCredential={role:string;email:string;password:string;name:string};
export function showcaseCredentials():ShowcaseCredential[]{return[...demoIdentities,{role:"Sales Staff",email:"sales2@modeva.test",name:"Bán hàng mô phỏng 2"},...Array.from({length:49},(_,i)=>({role:"Customer",email:`demo${String(i+1).padStart(3,"0")}@modeva.test`,name:`Khách mô phỏng ${String(i+1).padStart(3,"0")}`}))].map(x=>({...x,password:randomBytes(24).toString("base64url")}));}
export function assertShowcaseTarget(name:string,input:Record<string,string|undefined>=process.env){
 assertLocalDemoSetup({...input,MONGODB_DB:"modeva_demo"});
 if(!/^modeva_showcase_[a-f0-9]{16}$/.test(name))throw new Error("GENERATED_SHOWCASE_DATABASE_REQUIRED");return `SIM-SHOWCASE:${name.slice(-16)}`;
}
export async function requireShowcaseOwner(db:Db,source:string){if(!/^SIM-SHOWCASE:[a-f0-9]{16}$/.test(source)||db.databaseName!==`modeva_showcase_${source.slice(-16)}`||(await db.collection("storeConfig").findOne({_id:storeId}))?.sourceRef!==source)throw new Error("SHOWCASE_OWNERSHIP_REQUIRED");}
const same=(a:unknown,b:unknown)=>BSON.EJSON.stringify(a,{relaxed:false})===BSON.EJSON.stringify(b,{relaxed:false});
export async function verifyShowcase(db:Db,source:string,recordedAt?:Date){
 await requireShowcaseOwner(db,source);const expected=showcaseFixtures(recordedAt);
 for(const g of expected)for(const d of g.documents){const row=await db.collection(g.collection).findOne({_id:d._id});if(!row||!same(row,d))throw new Error("SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE");}
 const users=await db.collection("users").find({loginKey:{$in:showcaseCredentials().map(c=>c.email)}}).project({_id:1,loginKey:1,grants:1}).toArray();
 const customers=await db.collection("customers").countDocuments({userId:{$in:users.map(x=>x._id)}}),staff=users.filter(u=>u.grants.some((g:{role:string})=>g.role!=="Customer")).length;
 if(users.length!==55||customers!==50||staff!==5||!await authorityAvailable(db))throw new Error("SHOWCASE_ACCOUNTS_INCOMPLETE");
 return{evidenceType:"simulated",categories:await db.collection("categories").countDocuments(),products:await db.collection("products").countDocuments(),skus:await db.collection("skus").countDocuments(),customers,staff,orders:await db.collection("orders").countDocuments(),stockBalances:await db.collection("inventory").countDocuments(),credentialsPublished:false};
}
export async function seedShowcase(client:MongoClient,db:Db,source:string,credentials:ShowcaseCredential[],recordedAt?:Date){
 if(!/^SIM-SHOWCASE:[a-f0-9]{16}$/.test(source)||db.databaseName!==`modeva_showcase_${source.slice(-16)}`)throw new Error("SHOWCASE_OWNERSHIP_REQUIRED");
 if(!Array.isArray(credentials)||credentials.length!==55||new Set(credentials.map(x=>x.email)).size!==55||credentials.some(x=>x.password.length<24))throw new Error("SHOWCASE_CREDENTIALS_REQUIRED");
 const expectedLogins=showcaseCredentials();if(expectedLogins.some(x=>!credentials.some(c=>c.email===x.email&&c.role===x.role&&c.name===x.name)))throw new Error("SHOWCASE_CREDENTIALS_REQUIRED");
 const root=await db.collection("storeConfig").findOne({_id:storeId});
 if(root){await requireShowcaseOwner(db,source);await migrateDatabase(client,db,true);}else{await migrateDatabase(client,db,false,source,recordedAt);await requireShowcaseOwner(db,source);}
 const groups=showcaseFixtures(recordedAt);let missing=false;
 // Read every document before any catalogue write. A changed fixture is never silently overwritten.
 for(const g of groups)for(const d of g.documents){const old=await db.collection(g.collection).findOne({_id:d._id});if(old&&!same(old,d))throw new Error("SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE");if(!old)missing=true;}
 let inserted=0;if(missing)await client.withSession(s=>s.withTransaction(async()=>{await requireShowcaseOwner(db,source);await fence(db,s);inserted=0;for(const g of groups)for(const d of g.documents){const old=await db.collection(g.collection).findOne({_id:d._id},{session:s});if(old){if(!same(old,d))throw new Error("SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE");}else{await db.collection(g.collection).insertOne(d,{session:s});inserted++;}}},{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}}));
 for(const identity of demoIdentities){const existing=await db.collection("users").findOne({loginKey:identity.email});if(existing&&existing.sourceRef!==(identity.role==="Customer"?"SIM-P09-02:demo-customer":"SIM-P09-02:staff"))throw new Error("SHOWCASE_LOGIN_CONFLICT");}
 if(await db.collection("users").countDocuments({loginKey:{$in:demoIdentities.map(x=>x.email)}})!==5)await bootstrapAccounts(client,db,credentials);
 for(const c of credentials.filter(x=>x.email.startsWith("demo"))){const old=await db.collection("users").findOne({loginKey:c.email});if(old){if(old.sourceRef!=="SIM-P09-02:customer")throw new Error("SHOWCASE_LOGIN_CONFLICT");continue;}await registerCustomer(client,db,{loginEmail:c.email,password:c.password,displayName:c.name});}
 const extra=credentials.find(x=>x.email==="sales2@modeva.test")!,old=await db.collection("users").findOne({loginKey:extra.email});
 if(old){if(old.sourceRef!==showcaseSource)throw new Error("SHOWCASE_LOGIN_CONFLICT");}else{const hash=await argon2.hash(extra.password);await client.withSession(s=>s.withTransaction(async()=>{await fence(db,s);const exists=await db.collection("users").findOne({loginKey:extra.email},{session:s});if(exists){if(exists.sourceRef!==showcaseSource)throw new Error("SHOWCASE_LOGIN_CONFLICT");return;}await db.collection("users").insertOne({...record(showcaseSource),loginKey:extra.email,authHandle:hash,state:"active",personKey:"SIM-PERSON:showcase-sales-2",identityEvidenceRef:"SIM-SHOWCASE:fictional-staff",grants:[defaultGrant("Sales Staff")],authVersion:Long.ONE},{session:s});},{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}}));}
 return{...await verifyShowcase(db,source,recordedAt),insertedCatalogueDocuments:inserted};
}
