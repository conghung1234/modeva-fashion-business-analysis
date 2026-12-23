import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase } from "../../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../../database/account-auth";
import { readCodWorkspace } from "../../../../../database/cod-work";
import { sessionEnvelope } from "@/lib/server/accounts";
import { CodDetail } from "@/components/cod-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{paymentId:string}>}){
  await requirePageAccount();const c=await workspaceAccount();if(!c.cod)return <AccessDenied/>;let content;try{const workspace=await readCodWorkspace(await getDatabase(),(await sessionEnvelope()).sessionRef,(await params).paymentId);content=<CodDetail workspace={workspace} binding={opaqueBucket("cod-browser",workspace.binding,authConfiguration().secret)}/>;}catch{content=<section className="panel"><h1>Chưa đọc được khoản COD trong phạm vi hiện hành.</h1><p>Rà quyền, phân công và nguồn; giữ ý định cũ nếu kết quả chưa rõ.</p><Link href="/van-hanh/cod">Về hàng đợi COD</Link></section>;}return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} staff={c.staff} customers={c.customers} active="/van-hanh" email={c.account.displayLogin}>{content}</AccountShell>;}
