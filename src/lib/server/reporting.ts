import "server-only";
import { sealData,unsealData } from "iron-session";
import { getDatabase,getDatabaseClient } from "../../../database/client";
import { AccountError,requireCondition } from "../../../database/account-input";
import { authConfiguration } from "../../../database/account-auth";
import { reportActor,reportQuery,loadReport,type ReportQuery } from "../../../database/reporting";
import type {Document} from "mongodb";
import { sessionEnvelope } from "./accounts";
export const handlesReports=(path:string)=>path.startsWith("ops/reports/");
export async function sourcePage(ref:string|undefined,metric:string,q:ReportQuery,sources:Document[]){
 const a=await reportActor(await getDatabase(),ref),{cursor,...raw}=q,scope={...raw,limit:Number(q.limit??20)},binding=JSON.stringify([a.user._id.toHexString(),a.user.authVersion.toString(),metric,scope]),secret=authConfiguration().secret;
 let offset=0;if(cursor){const c=await unsealData<{binding:string;offset:number}>(cursor,{password:secret});requireCondition(c.binding===binding&&Number.isSafeInteger(c.offset)&&c.offset>0,400,"BAD_REQUEST");offset=c.offset;}
 const limit=Number(q.limit??20);return{items:sources.slice(offset,offset+limit),nextCursor:offset+limit<sources.length?await sealData({binding,offset:offset+limit},{password:secret,ttl:900}):null};
}
export async function reportRoute(request:Request,segments:string[]){
 const requestId=crypto.randomUUID(),headers={"Cache-Control":"no-store","X-Request-Id":requestId};
 try{
  requireCondition(request.method==="GET",405,"METHOD_NOT_ALLOWED");const match=/^ops\/reports\/(RPT-(?:0[1-9]|10))(\/sources)?$/.exec(segments.join("/"));requireCondition(match,404,"NOT_FOUND");
  const db=await getDatabase(),ref=(await sessionEnvelope()).sessionRef;await reportActor(db,ref);const p=new URL(request.url).searchParams,q=reportQuery(match[1],p);requireCondition(!!match[2]||!q.cursor&&!q.limit,400,"BAD_REQUEST");
  const result=await loadReport(await getDatabaseClient(),db,ref,match[1],q);requireCondition(result,503,"UNAVAILABLE");const page=match[2]?await sourcePage(ref,match[1],q,result.sources):null;
  return Response.json({data:match[2]?page:result.view,meta:{requestId,evidenceType:"simulated"}},{headers});
 }catch(e){const error=e instanceof AccountError?e:new AccountError(503,"UNAVAILABLE");return Response.json({error:{code:error.code,message:"Báo cáo chưa sẵn sàng hoặc ngoài phạm vi được cấp. Không coi thiếu nguồn là 0.",requestId}},{status:error.status,headers});}
}
