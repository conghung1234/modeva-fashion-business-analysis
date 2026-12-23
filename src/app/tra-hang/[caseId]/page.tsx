import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { afterCaseWorkspace } from "../../../../database/aftersales-workspace";
import { getDatabase,getDatabaseClient } from "../../../../database/client";
import { authConfiguration,opaqueBucket } from "../../../../database/account-auth";
import { orderContext } from "@/lib/server/checkout";
import { ReturnCaseDetail } from "@/components/aftersales-workspace";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{caseId:string}>}){
  await requirePageAccount();try{const workspace=await afterCaseWorkspace(await getDatabaseClient(),await getDatabase(),await orderContext(),(await params).caseId);if(!workspace.owner)throw new Error("OWNER_REQUIRED");return <section className="container catalogue-page"><ReturnCaseDetail workspace={workspace} binding={opaqueBucket("aftersales-browser",workspace.binding,authConfiguration().secret)}/></section>;}catch{return <section className="container catalogue-page"><h1>Chưa đọc được hồ sơ trả trong phiên này.</h1><p>Giữ đúng tài khoản hoặc proof đơn gốc. Số hồ sơ riêng không đủ quyền xem.</p><Link className="button button-secondary" href="/don-hang">Về đơn của bạn</Link></section>;}}
