import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase } from "../../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../../database/account-auth";
import { readDisputeWorkspace } from "../../../../../database/dispute-work";
import { disputeWorkScope } from "../../../../../database/dispute-work-policy";
import { sessionEnvelope } from "@/lib/server/accounts";
import { DisputeDetail } from "@/components/dispute-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{disputeId:string}>}){
  await requirePageAccount();const c=await workspaceAccount(),db=await getDatabase();if(!await disputeWorkScope(db,c.actor.user,["order.read_scope","dispute.investigate"]))return <AccessDenied/>;let content;try{const workspace=await readDisputeWorkspace(db,(await sessionEnvelope()).sessionRef,(await params).disputeId);content=<DisputeDetail workspace={workspace} binding={opaqueBucket("dispute-work-browser",c.account.id,authConfiguration().secret)}/>;}catch{content=<section className="panel"><h1>Chưa đọc được hồ sơ trong phạm vi hiện hành.</h1><p>Rà lại quyền, phân công hoặc nguồn; giữ ý định cũ nếu kết quả chưa rõ.</p><Link href="/van-hanh/phan-anh-giao-hang">Về hàng đợi phản ánh</Link></section>;}return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} staff={c.staff} customers={c.customers} active="/van-hanh" email={c.account.displayLogin}>{content}</AccountShell>;}