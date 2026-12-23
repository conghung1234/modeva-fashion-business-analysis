import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase } from "../../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../../database/account-auth";
import { afterRefundWorkspace } from "../../../../../database/aftersales-workspace";
import { sessionEnvelope } from "@/lib/server/accounts";
import { RefundDetail } from "@/components/aftersales-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{refundId:string}>}){
  await requirePageAccount();const c=await workspaceAccount();if(!c.aftersales)return <AccessDenied/>;let content;try{const workspace=await afterRefundWorkspace(await getDatabase(),{sessionRef:(await sessionEnvelope()).sessionRef},(await params).refundId);content=<RefundDetail workspace={workspace} binding={opaqueBucket("aftersales-browser",workspace.binding,authConfiguration().secret)}/>;}catch{content=<section className="panel"><h1>Chưa đọc được hồ sơ hoàn theo phạm vi hiện hành.</h1><p>Rà quyền, danh tính và phân công. Giữ ý định cũ để tra.</p><Link href="/van-hanh/tra-hoan">Về hàng đợi trả/hoàn</Link></section>;}return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} staff={c.staff} customers={c.customers} active="/van-hanh" email={c.account.displayLogin}>{content}</AccountShell>;}
