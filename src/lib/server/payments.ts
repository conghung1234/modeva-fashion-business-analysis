import { authorizeMockShipment,ingestMockShipment } from "../../../database/delivery";
import "server-only";
import { authConfiguration } from "../../../database/account-auth";
import { getDatabase,getDatabaseClient } from "../../../database/client";
import { AccountError,requireCondition } from "../../../database/account-input";
import { startOnlinePayment,readPayment,ingestMockPayment,authorizeMockPayment } from "../../../database/payments";
import { orderContext } from "./checkout";
import { jsonBody } from "./accounts";
export function handlesPayments(path:string){return /^orders\/[^/]+\/online-payments(?:\/|$)|^payments(?:\/|$)|^internal\/mock-events(?:\/|$)/.test(path);}
export async function paymentRoute(request:Request,segments:string[]){
  const requestId=crypto.randomUUID(),respond=(data:unknown,status=200,version?:string)=>Response.json({data,meta:{requestId,evidenceType:"simulated"}},{status,headers:{"Cache-Control":"no-store","X-Request-Id":requestId,...(version?{ETag:`"v${version}"`}:{})}});
  try{
    const path=segments.join("/"),start=/^orders\/([a-f0-9]{24})\/online-payments$/.exec(path),read=/^payments\/([a-f0-9]{24})$/.exec(path),ingest=path==="internal/mock-events";
    requireCondition(request.method==="POST"&&(start||ingest)||request.method==="GET"&&read,404,"NOT_FOUND");requireCondition(!new URL(request.url).searchParams.size,400,"BAD_REQUEST");
    if(read){const view=await readPayment(await getDatabase(),await orderContext(),read[1]);return respond(view,200,view.version);}
    const shipment=ingest&&request.headers.get("x-modeva-audience")==="modeva.mock-shipments";if(ingest){if(shipment)authorizeMockShipment(request.headers.get("authorization"),request.headers.get("x-modeva-audience"));else authorizeMockPayment(request.headers.get("authorization"),request.headers.get("x-modeva-audience"));}else{const config=authConfiguration();requireCondition(request.headers.get("origin")===config.origin&&request.headers.get("x-modeva-intent")==="web"&&request.headers.get("sec-fetch-site")!=="cross-site",403,"ORIGIN_REJECTED");}
    const key=request.headers.get("idempotency-key");requireCondition(key&&/^[A-Za-z0-9_-]{8,100}$/.test(key),400,"BAD_REQUEST");
    const client=await getDatabaseClient(),db=await getDatabase(),input=await jsonBody(request,false);let op;
    if(ingest)op=shipment?await ingestMockShipment(client,db,input,key):await ingestMockPayment(client,db,input,key);else{const match=request.headers.get("if-match");requireCondition(match===null||/^"v[1-9][0-9]{0,17}"$/.test(match),400,"BAD_REQUEST");op=await startOnlinePayment(client,db,await orderContext(),{orderId:start![1],key,expected:match?.slice(2,-1)??null,input,secret:authConfiguration().secret});}
    return respond(op,["unknown","requested","executing"].includes(op.state)?202:200);
  }catch(e){const error=e instanceof AccountError?e:new AccountError(503,"UNAVAILABLE");const messages:Record<string,string>={UNAUTHENTICATED:"Cần đúng phiên chủ đơn hoặc nguồn mock được cấp quyền.",FORBIDDEN:"Bạn chưa có đủ quyền hiện hành.",NOT_FOUND:"Không tìm thấy nội dung thuộc quyền của bạn.",ORIGIN_REJECTED:"Vui lòng thao tác từ trang MODEVA hiện tại.",PRECONDITION_REQUIRED:"Cần phiên bản đơn đã xem.",PRECONDITION_FAILED:"Đơn đã đổi. Tải lại trước khi tạo ý định mới.",PAYMENT_NOT_ALLOWED:"Chỉ hỗ trợ đơn web Pending chọn online mock.",PAYMENT_INTENT_EXISTS:"Đã có khoản thu hoặc ý định chưa rõ. Tra cùng ý định, không thu mới.",COVERAGE_REQUIRED:"Nguồn hoặc chính sách chưa đủ; giữ nguyên ý định và chờ đối soát.",IDEMPOTENCY_CONFLICT:"Key đã dùng cho nội dung khác. Giữ ý định cũ.",HANDOFF_SOURCE_REQUIRED:"Chưa có chuỗi bàn giao vật lý và xuất SKU đủ nguồn.",SOURCE_TIME_CONFLICT:"Thời điểm nguồn không hợp lệ với mốc bàn giao.",SOURCE_CONFLICT:"Nguồn mock không khớp fixture/ý định đã lưu.",VALIDATION_FAILED:"Chỉ gửi lựa chọn kịch bản hợp lệ; không gửi số tiền hoặc trạng thái.",BAD_REQUEST:"Yêu cầu hoặc tham số chưa hợp lệ.",ADAPTER_UNAVAILABLE:"Mock adapter chưa được cấu hình.",UNSUPPORTED_MEDIA_TYPE:"Chỉ nhận JSON.",PAYLOAD_TOO_LARGE:"Nội dung vượt giới hạn."};return Response.json({error:{code:error.code,message:messages[error.code]??"Chưa rõ kết quả. Giữ cùng key và nội dung để tra lại, không tạo khoản thu mới.",requestId,...(error.fields?{fields:error.fields}:{})}},{status:error.status,headers:{"Cache-Control":"no-store","X-Request-Id":requestId}});}
}
