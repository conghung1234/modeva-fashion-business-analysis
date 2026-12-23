import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase } from "../../../../database/client";
import { authConfiguration } from "../../../../database/account-auth";
import { listCodWork,codStaff } from "../../../../database/cod-work";

import { sessionEnvelope } from "@/lib/server/accounts";
import { sealData,unsealData } from "iron-session";
export const dynamic="force-dynamic";
export default async function Page({searchParams}:{searchParams:Promise<{cursor?:string|string[]}>}){
  await requirePageAccount();const c=await workspaceAccount(),db=await getDatabase();if(!c.cod)return <AccessDenied/>;const ref=(await sessionEnvelope()).sessionRef,a=await codStaff(db,ref),binding=`${a.binding}:cod-page`,raw=(await searchParams).cursor;let after:string|undefined;if(raw){if(typeof raw!=="string"||raw.length>2048)return <AccessDenied/>;const v=await unsealData<{binding:string;after:string}>(raw,{password:authConfiguration().secret});if(v.binding!==binding||!/^[a-f0-9]{24}$/.test(v.after??""))return <AccessDenied/>;after=v.after;}const page=await listCodWork(db,ref,20,after),cursor=page.after?await sealData({binding,after:page.after},{password:authConfiguration().secret,ttl:900}):null;return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} staff={c.staff} customers={c.customers} active="/van-hanh" email={c.account.displayLogin}><div className="page-heading"><p className="eyebrow">MODEVA / COD DESK</p><h1>Thu và đối soát COD</h1><p>Giữ riêng nguồn thu khách, phí và net cửa hàng; chỉ xử lý theo đúng ủy quyền.</p></div><ul className="owned-order-list">{page.items.map(w=><li className="panel" key={w.id}><h2>Khoản COD · {w.id.slice(-8)}</h2><p>{w.nextAction}</p><Link className="text-link" href={`/van-hanh/cod/${w.id}`}>Mở khoản COD →</Link></li>)}</ul>{!page.items.length&&<p className="panel">Chưa có khoản COD trong phạm vi hiện hành.</p>}{cursor&&<Link className="button button-secondary" href={`?cursor=${encodeURIComponent(cursor)}`}>Trang tiếp</Link>}</AccountShell>;}