import { ownMomoPanel } from "../../../../database/momo-transfer";
import { MomoTransfer } from "@/components/momo-transfer";
import { requirePageAccount } from "@/lib/server/account-pages";
import { afterOrderPanel } from "../../../../database/aftersales-workspace";
import { ReturnOrderPanel } from "@/components/aftersales-workspace";
import { cancellationPanel } from "../../../../database/cancellation";
import { CancellationRequest } from "@/components/cancellation-workspace";
import { DeliveryDispute } from "@/components/delivery-dispute";
import { ownDeliveryDisputes } from "../../../../database/delivery";
import { orderReader } from "../../../../database/checkout";
import { authConfiguration,opaqueBucket } from "../../../../database/account-auth";
import { paymentPanel } from "../../../../database/payments";
import { PaymentControl } from "@/components/payment-control";
import Link from "next/link";
import { getDatabase } from "../../../../database/client";
import { readOwnOrder } from "../../../../database/checkout";
import { AccountError } from "../../../../database/account-input";
import { orderContext } from "@/lib/server/checkout";
import { OwnOrderDetail } from "@/components/own-orders";
export const dynamic="force-dynamic";
export default async function OrderPage({params}:{params:Promise<{orderId:string}>}){
  await requirePageAccount();const{orderId}=await params;try{const db=await getDatabase(),ctx=await orderContext(),order=await readOwnOrder(db,ctx,orderId),panel=await paymentPanel(db,ctx,orderId),momo=await ownMomoPanel(db,ctx,orderId),disputes=await ownDeliveryDisputes(db,ctx,orderId),reader=await orderReader(db,ctx),cancellation=await cancellationPanel(db,ctx,orderId),aftersales=await afterOrderPanel(db,ctx,orderId);return <section className="container catalogue-page"><OwnOrderDetail order={order}/><DeliveryDispute orderId={order.id} version={order.version} allowed={!!order.address&&["Shipping","Delivered","Completed"].includes(order.state)} initial={disputes} binding={opaqueBucket("delivery-dispute-browser",reader.binding,authConfiguration().secret)}/>{cancellation.enabled&&<CancellationRequest orderId={order.id} version={order.version} {...cancellation} binding={opaqueBucket("cancellation-request-browser",cancellation.binding,authConfiguration().secret)}/>}{aftersales&&<ReturnOrderPanel panel={aftersales} binding={opaqueBucket("aftersales-browser",aftersales.binding,authConfiguration().secret)}/>}<MomoTransfer panel={momo}/>{!momo.report&&<PaymentControl orderId={order.id} version={order.version} state={order.state} total={order.pricing.totalVnd} {...panel}/>}</section>;}catch(e){return <section className="container catalogue-page"><h1>{e instanceof AccountError&&e.status<500?"Chưa thể xem đơn trong phiên này.":"Chưa đọc được đơn hàng."}</h1><p>Vui lòng đăng nhập tài khoản đã đặt đơn. Mã đơn không thay cho quyền xem nội dung đơn hàng.</p><p><Link href="/gio-hang">Kiểm tra lần đặt đang chờ tại giỏ →</Link></p><Link className="button button-secondary" href="/don-hang">Về đơn của bạn</Link></section>;}}
