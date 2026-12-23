import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase,getDatabaseClient } from "../../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../../database/account-auth";
import { afterCaseWorkspace } from "../../../../../database/aftersales-workspace";
import { sessionEnvelope } from "@/lib/server/accounts";
import { ReturnCaseDetail } from "@/components/aftersales-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{caseId:string}>}){
  await requirePageAccount();const c=await workspaceAccount();if(!c.aftersales)return <AccessDenied/>;let content;try{const workspace=await afterCaseWorkspace(await getDatabaseClient(),await getDatabase(),{sessionRef:(await sessionEnvelope()).sessionRef},(await params).caseId);content=<ReturnCaseDetail workspace={workspace} binding={opaqueBucket("aftersales-browser",workspace.binding,authConfiguration().secret)}/>;}catch{content=<section className="panel"><h1>Chưa đọc được hồ sơ trả theo phạm vi hiện hành.</h1><p>Rà lại phân công và nguồn. Giữ ý định cũ nếu kết quả chưa rõ.</p><Link href="/van-hanh/tra-hoan">Về hàng đợi trả/hoàn</Link></section>;}return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} staff={c.staff} customers={c.customers} active="/van-hanh" email={c.account.displayLogin}>{content}</AccountShell>;}
