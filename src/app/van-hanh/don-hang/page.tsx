import { requirePageAccount } from "@/lib/server/account-pages";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { OrderQueue } from "@/components/order-workspace";
import { sealData } from "iron-session";
import { authConfiguration } from "../../../../database/account-auth";
import { listOrderWork,orderStaff } from "../../../../database/order-work";
import { getDatabase } from "../../../../database/client";
import { sessionEnvelope } from "@/lib/server/accounts";
export const dynamic="force-dynamic";
export default async function Page(){
  await requirePageAccount();
 const c=await workspaceAccount();if(!c.orders)return <AccessDenied/>;
 const db=await getDatabase(),ref=(await sessionEnvelope()).sessionRef,a=await orderStaff(db,ref,["work.read_handoff"]),page=await listOrderWork(db,ref,20);
 const nextCursor=page.after?await sealData({binding:`${c.account.id}:${c.account.authVersion}:${a.domain?"domain":"assigned"}:ops/work`,after:page.after},{password:authConfiguration().secret,ttl:900}):null;
 return <AccountShell workspace orders stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} customers={c.customers} staff={c.staff} active="/van-hanh/don-hang" email={c.account.displayLogin}><div className="page-heading"><p className="eyebrow">MODEVA / ORDER INTAKE</p><h1>Nhận đúng việc.<br/><em>Giữ rõ bước tiếp.</em></h1><p>Đơn web từ checkout, bàn giao đúng người và chuyển bước sau khi rà nguồn.</p><span className="badge">Dữ liệu / nguồn / phân công mô phỏng</span></div><OrderQueue initial={{items:page.items,nextCursor}}/></AccountShell>;
}
