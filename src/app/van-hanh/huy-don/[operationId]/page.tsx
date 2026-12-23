import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase,getDatabaseClient } from "../../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../../database/account-auth";
import { readCancellationWorkspace } from "../../../../../database/cancellation";
import { sessionEnvelope } from "@/lib/server/accounts";
import { CancellationDetail } from "@/components/cancellation-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{operationId:string}>}){
  await requirePageAccount();const c=await workspaceAccount();if(!c.cancellations)return <AccessDenied/>;let content;try{const workspace=await readCancellationWorkspace(await getDatabaseClient(),await getDatabase(),(await sessionEnvelope()).sessionRef,(await params).operationId);content=<CancellationDetail workspace={workspace} binding={opaqueBucket("cancellation-browser",workspace.binding,authConfiguration().secret)}/>;}catch{content=<section className="panel"><h1>Chưa đọc được yêu cầu hủy trong phạm vi hiện hành.</h1><p>Rà quyền và phân công; giữ ý định cũ nếu kết quả chưa rõ.</p><Link href="/van-hanh/huy-don">Về hàng đợi hủy</Link></section>;}return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} staff={c.staff} customers={c.customers} active="/van-hanh" email={c.account.displayLogin}>{content}</AccountShell>;}
