import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell,AccessDenied } from "@/components/account-shell";
import { getDatabase } from "../../../../database/client";
import { authConfiguration } from "../../../../database/account-auth";
import { listPackingOrders } from "../../../../database/fulfillment";
import { fulfillmentScope } from "../../../../database/fulfillment-policy";
import { sessionEnvelope } from "@/lib/server/accounts";
import { sealData,unsealData } from "iron-session";
export const dynamic="force-dynamic";
export default async function Page({searchParams}:{searchParams:Promise<{cursor?:string}>}){
  await requirePageAccount();const c=await workspaceAccount(),db=await getDatabase(),scope=await fulfillmentScope(db,c.actor.user,["order.read_scope"]);if(!scope)return <AccessDenied/>;const binding=`${c.account.id}:${c.account.authVersion}:${scope}:packing-page`,raw=(await searchParams).cursor;let after:string|undefined;if(raw){const v=await unsealData<{binding:string;after:string}>(raw,{password:authConfiguration().secret});if(v.binding!==binding||!/^[a-f0-9]{24}$/.test(v.after??""))return <AccessDenied/>;after=v.after;}const page=await listPackingOrders(db,(await sessionEnvelope()).sessionRef,20,after),cursor=page.after?await sealData({binding,after:page.after},{password:authConfiguration().secret,ttl:900}):null;return <AccountShell workspace orders={c.orders} stock={c.stock} inventory={c.inventory} catalogue={c.catalogue} customers={c.customers} staff={c.staff} active="/van-hanh" email={c.account.displayLogin}><div className="page-heading"><p className="eyebrow">MODEVA / PACKING DESK</p><h1>Phần việc soạn hàng</h1><p>Đúng phân công hiện hành. Đóng gói và bàn giao vật lý có nguồn là hai mốc riêng.</p></div><ul className="owned-order-list">{page.items.map(o=><li className="panel" key={o.id}><h2>{o.orderCode}</h2><span className="badge">{o.state}</span><p>{o.pendingWork[0]}</p><Link className="text-link" href={`/van-hanh/soan-hang/${o.id}`}>Mở hồ sơ soạn →</Link></li>)}</ul>{!page.items.length&&<p className="panel">Chưa có đơn soạn thuộc phân công hiện hành.</p>}{cursor&&<Link className="button button-secondary" href={`?cursor=${encodeURIComponent(cursor)}`}>Trang tiếp</Link>}</AccountShell>;}