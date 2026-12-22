import {readFileSync,writeFileSync,mkdirSync,existsSync} from "node:fs";
import path from "node:path";
import {randomBytes} from "node:crypto";
import {showcaseCredentials,assertShowcaseTarget,type ShowcaseCredential} from "../showcase";
import {demoRange,demoVersion,demoPlan} from "./plan";
export type DemoReceipt={version:string;database:string;source:string;workerKey:string;secret:string;adapters:{payment:string;shipment:string;refund:string};accounts:ShowcaseCredential[];start:string;end:string;catalogueAt:string;createdAt:string};
export function receiptPath(input=".credentials/phase10.json"){
 const result=path.resolve(input),base=path.resolve(".credentials");if(path.dirname(result)!==base||!/^phase10(?:-[a-f0-9]{16})?\.json$/.test(path.basename(result)))throw new Error("PRIVATE_DEMO_RECEIPT_PATH_REQUIRED");return result;
}
export function readDemoReceipt(file:string):DemoReceipt{
 const r=JSON.parse(readFileSync(receiptPath(file),"utf8")) as DemoReceipt;
 if(r.version!==demoVersion||assertShowcaseTarget(r.database)!==r.source||!/^[a-f0-9]{64}$/.test(r.workerKey)||!/^[a-f0-9]{96}$/.test(r.secret)||![r.adapters?.payment,r.adapters?.shipment,r.adapters?.refund].every(x=>typeof x==="string"&&/^[a-f0-9]{96}$/.test(x))||!Array.isArray(r.accounts)||r.accounts.length!==55)throw new Error("DEMO_RECEIPT_INVALID");
 const first=new Date(r.start),end=new Date(r.end),prelude=new Date(r.catalogueAt);demoPlan(r.start);if(!Number.isFinite(first.getTime())||end.getTime()!==Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+6,1)||prelude.getTime()!==first.getTime()-86400000||end.getTime()>Date.now()||first<new Date("2026-01-01Z")||end>new Date("2030-01-01Z"))throw new Error("DEMO_RANGE_INVALID");return r;
}
export function createDemoReceipt(file:string){
 const full=receiptPath(file);if(existsSync(full))return readDemoReceipt(full);
 const database=`modeva_showcase_${randomBytes(8).toString("hex")}`,range=demoRange();
 const r:DemoReceipt={version:demoVersion,database,source:assertShowcaseTarget(database),workerKey:randomBytes(32).toString("hex"),secret:randomBytes(48).toString("hex"),adapters:{payment:randomBytes(48).toString("hex"),shipment:randomBytes(48).toString("hex"),refund:randomBytes(48).toString("hex")},accounts:showcaseCredentials(),...range,catalogueAt:new Date(new Date(range.start).getTime()-86400000).toISOString(),createdAt:new Date().toISOString()};
 mkdirSync(path.dirname(full),{recursive:true});writeFileSync(full,JSON.stringify(r),{flag:"wx",mode:0o600});return r;
}
