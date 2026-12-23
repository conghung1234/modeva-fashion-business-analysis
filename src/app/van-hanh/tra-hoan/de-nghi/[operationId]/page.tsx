import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase } from "../../../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../../../database/account-auth";
import { afterRequestWorkspace } from "../../../../../../database/aftersales-workspace";
import { sessionEnvelope } from "@/lib/server/accounts";
import { RefundProposal } from "@/components/aftersales-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{operationId:string}>}){
  await requirePageAccount();const c=await workspaceAccount();if(!c.aftersales)return <AccessDenied/>;let content;try{const workspace=await afterRequestWorkspace(await getDatabase(),{sessionRef:(await sessionEnvelope()).sessionRef},(await params).operationId);content=<RefundProposal workspace={workspace} binding={opaqueBucket("aftersales-browser",workspace.binding,authConfiguration().secret)}/>;}catch{content=<section className="panel"><h1>Chưa đủ nguồn yêu cầu hoàn trong phạm vi hiện hành.</h1><p>Rà nguồn tiền/đơn/hồ sơ. Không tự thay amount hoặc chọn khách khác.</p><Link href="/van-hanh/tra-hoan">Về hàng đợi trả/hoàn</Link></section>;}return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} staff={c.staff} customers={c.customers} active="/van-hanh" email={c.account.displayLogin}>{content}</AccountShell>;}
