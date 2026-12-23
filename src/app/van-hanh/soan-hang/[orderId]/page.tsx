import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase } from "../../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../../database/account-auth";
import { readPackingOrder } from "../../../../../database/fulfillment";
import { fulfillmentScope } from "../../../../../database/fulfillment-policy";
import { sessionEnvelope } from "@/lib/server/accounts";
import { FulfillmentDetail } from "@/components/fulfillment-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{orderId:string}>}){
  await requirePageAccount();const c=await workspaceAccount(),db=await getDatabase();if(!await fulfillmentScope(db,c.actor.user,["order.read_scope"]))return <AccessDenied/>;let content;try{const order=await readPackingOrder(db,(await sessionEnvelope()).sessionRef,(await params).orderId);content=<FulfillmentDetail order={order} binding={opaqueBucket("fulfillment-browser-context",c.account.id,authConfiguration().secret)} canPack={!!await fulfillmentScope(db,c.actor.user,["order.read_scope","fulfillment.pack"])} canHandoff={!!await fulfillmentScope(db,c.actor.user,["order.read_scope","fulfillment.handoff"])}/>;}catch{content=<section className="panel"><h1>Chưa đọc được phần việc soạn hàng.</h1><p>Rà lại phân công, quyền hoặc nguồn hiện hành; giữ ý định cũ nếu kết quả chưa rõ.</p><Link href="/van-hanh/soan-hang">Về hàng đợi soạn hàng</Link></section>;}return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} customers={c.customers} staff={c.staff} active="/van-hanh" email={c.account.displayLogin}>{content}</AccountShell>;}