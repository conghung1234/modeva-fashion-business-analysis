import { workMomoReport } from "../../../../../database/momo-transfer";
import { MomoReportReview } from "@/components/momo-transfer";
import { requirePageAccount } from "@/lib/server/account-pages";
import { afterOrderPanel } from "../../../../../database/aftersales-workspace";
import { ReturnOrderPanel } from "@/components/aftersales-workspace";
import { cancellationPanel } from "../../../../../database/cancellation";
import { CancellationRequest } from "@/components/cancellation-workspace";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { sessionEnvelope } from "@/lib/server/accounts";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { WorkOrderDetail } from "@/components/order-workspace";
import { getDatabase } from "../../../../../database/client";
import { readWorkRequest,readWorkOrder,orderAssignees } from "../../../../../database/order-work";
import { orderScope } from "../../../../../database/order-work-policy";
import { AccountError } from "../../../../../database/account-input";
import { opaqueBucket,authConfiguration } from "../../../../../database/account-auth";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{requestId:string}>}){
  await requirePageAccount();
 const c=await workspaceAccount();if(!c.orders)return <AccessDenied/>;
 const shell={workspace:true,orders:true,stock:c.stock,inventory:c.inventory,catalogue:c.catalogue,customers:c.customers,staff:c.staff,active:"/van-hanh/don-hang",email:c.account.displayLogin};
 try{const{requestId}=await params,db=await getDatabase(),ref=(await sessionEnvelope()).sessionRef,request=await readWorkRequest(db,ref,requestId),work=await readWorkOrder(db,ref,request.orderId),momo=await workMomoReport(db,ref,request.orderId),canHandoff=!!await orderScope(db,c.actor.user,["work.read_handoff","request.intake","request.update_assigned"]),canStage=!!await orderScope(db,c.actor.user,["order.read_scope","order.confirm_process"]),receivers=canHandoff?await orderAssignees(db,ref):[],cancellation=await cancellationPanel(db,{sessionRef:ref},request.orderId),aftersales=await afterOrderPanel(db,{sessionRef:ref},request.orderId);return <AccountShell {...shell}><MomoReportReview report={momo}/><WorkOrderDetail work={work} request={request} receivers={receivers} canHandoff={canHandoff} canStage={canStage} binding={opaqueBucket("order-work-browser-context",c.account.id,authConfiguration().secret)}/>{cancellation.enabled&&<CancellationRequest staff orderId={work.order.id} version={work.order.version} {...cancellation} binding={opaqueBucket("cancellation-request-browser",cancellation.binding,authConfiguration().secret)}/>}{aftersales&&<ReturnOrderPanel staff panel={aftersales} binding={opaqueBucket("aftersales-browser",aftersales.binding,authConfiguration().secret)}/>}</AccountShell>;
 }catch(e){const denied=e instanceof AccountError&&e.status<500;return <AccountShell {...shell}><section className="panel"><h1>{denied?"Phần việc chưa thuộc phạm vi hiện hành.":"Chưa đọc được phần việc."}</h1><p>{denied?"Phân công hoặc quyền có thể đã đổi. Về hàng đợi để rà lại; chưa tự bàn giao lại hoặc chuyển bước.":"Nguồn đang không sẵn sàng. Giữ phiên và ý định cũ để tra lại; chưa coi đây là hàng đợi trống."}</p><Link className="button button-secondary" href="/van-hanh/don-hang">Về hàng đợi đơn</Link></section></AccountShell>;}
}
