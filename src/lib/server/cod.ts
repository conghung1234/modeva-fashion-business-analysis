import "server-only";
import { z } from "zod";
import { sealData,unsealData } from "iron-session";
import { getDatabase,getDatabaseClient } from "../../../database/client";
import { AccountError,requireCondition,parseInput } from "../../../database/account-input";
import { authConfiguration } from "../../../database/account-auth";
import { writeCod,readCodReconciliation,codStaff } from "../../../database/cod-work";
import { sessionEnvelope,jsonBody } from "./accounts";
export const handlesCod=(path:string)=>/^ops\/(cod-evidence|money-reconciliations)(?:\/|$)/.test(path);
export async function codRoute(request:Request,segments:string[]){
 const requestId=crypto.randomUUID(),respond=(data:unknown,status=200)=>Response.json({data,meta:{requestId,evidenceType:"simulated"}},{status,headers:{"Cache-Control":"no-store","X-Request-Id":requestId}});
 try{const path=segments.join("/"),read=/^ops\/money-reconciliations\/([a-f0-9]{24})$/.exec(path),action=path==="ops/cod-evidence"?"evidence":path==="ops/money-reconciliations"?"reconcile":null,config=authConfiguration(),db=await getDatabase(),ref=(await sessionEnvelope()).sessionRef,query=new URL(request.url).searchParams;
  requireCondition(request.method==="GET"&&read||request.method==="POST"&&action,404,"NOT_FOUND");
  if(read){requireCondition([...query.keys()].every(k=>["asOf","limit","cursor"].includes(k)&&query.getAll(k).length===1),400,"BAD_REQUEST");const asOf=parseInput(z.iso.datetime(),query.get("asOf")),at=new Date(asOf),limit=query.get("limit")??"20";requireCondition(at<=new Date()&&/^[1-9][0-9]?$/.test(limit)&&Number(limit)<=50,400,"BAD_REQUEST");const a=await codStaff(db,ref),binding=`${a.binding}:cod-reconciliation:${read[1]}:${asOf}`,raw=query.get("cursor");let after:string|undefined;
   if(raw){requireCondition(raw.length<=2048,400,"BAD_REQUEST");const c=await unsealData<{binding:string;after:string}>(raw,{password:config.secret});requireCondition(c.binding===binding&&/^[a-f0-9]{24}$/.test(c.after??""),400,"BAD_REQUEST");after=c.after;}
   const result=await readCodReconciliation(db,ref,read[1],at,Number(limit),after);result.view.nextCursor=result.after?await sealData({binding,after:result.after},{password:config.secret,ttl:900}):null;return respond(result.view);
  }
  requireCondition(!query.size&&request.headers.get("if-match")===null,400,"BAD_REQUEST");requireCondition(request.headers.get("origin")===config.origin&&request.headers.get("x-modeva-intent")==="web"&&request.headers.get("sec-fetch-site")!=="cross-site",403,"ORIGIN_REJECTED");const key=request.headers.get("idempotency-key");requireCondition(key&&/^[A-Za-z0-9_-]{8,100}$/.test(key),400,"BAD_REQUEST");const op=await writeCod(await getDatabaseClient(),db,ref,{action:action!,key,input:await jsonBody(request,false),secret:config.secret});return respond(op,op.state==="unknown"?202:200);
 }catch(e){const err=e instanceof AccountError?e:new AccountError(503,"UNAVAILABLE");return Response.json({error:{code:err.code,message:({UNAUTHENTICATED:"Cần đúng phiên nhân viên đã được ủy quyền.",FORBIDDEN:"Chưa có quyền COD/đối soát hiện hành.",NOT_FOUND:"Không tìm thấy khoản trong phạm vi được giao.",SOURCE_REQUIRED:"Chưa có chứng từ nguồn độc lập thuộc đúng khoản COD.",SOURCE_CONFLICT:"Thông tin nhập không khớp chứng từ gốc; chưa sửa nguồn để khớp số.",SOURCE_TIME_CONFLICT:"Mốc chứng từ không đủ căn cứ với bàn giao vật lý.",COVERAGE_REQUIRED:"Nguồn hoặc ghi sổ chưa đủ căn cứ; giữ nghĩa vụ đối soát.",IDEMPOTENCY_CONFLICT:"Key đã dùng cho nội dung khác. Giữ thao tác gốc để tra.",VALIDATION_FAILED:"Input không đúng hợp đồng; không gửi trạng thái hoặc quyền từ client.",ORIGIN_REJECTED:"Vui lòng thao tác từ trang MODEVA hiện tại.",BAD_REQUEST:"Tham số chưa hợp lệ."}as Record<string,string>)[err.code]??"Chưa rõ kết quả. Giữ cùng key và chứng từ để tra; chưa tạo thao tác thay thế.",requestId}},{status:err.status,headers:{"Cache-Control":"no-store","X-Request-Id":requestId}});}
}
