import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { sealData } from "iron-session";
import { getDatabase } from "../../../database/client";
import { authConfiguration } from "../../../database/account-auth";
import { listOwnOrders,orderReader } from "../../../database/checkout";
import { orderContext } from "@/lib/server/checkout";
import { OwnOrderList } from "@/components/own-orders";
import { AccountError } from "../../../database/account-input";
export const dynamic="force-dynamic";
export default async function OrdersPage(){
  await requirePageAccount();try{const db=await getDatabase(),ctx=await orderContext(),reader=await orderReader(db,ctx),page=await listOwnOrders(db,ctx,20);const nextCursor=page.after?await sealData({binding:reader.binding,after:page.after},{password:authConfiguration().secret,ttl:900}):null;return <section className="container catalogue-page"><div className="catalogue-heading"><p className="eyebrow">MODEVA / YOUR ORDERS</p><h1>Những lần bạn đã chọn.</h1><p>Chỉ đơn thuộc tài khoản hoặc phiên Guest hiện hành. Trạng thái đơn và xác nhận tiền được theo dõi riêng.</p><span className="badge">Dữ liệu mô phỏng · chưa mở bán</span></div><OwnOrderList initial={{items:page.items,nextCursor}}/></section>;}catch(e){const auth=e instanceof AccountError && [401,403,404].includes(e.status);return <section className="container catalogue-page"><h1>{auth?"Chưa có phiên tra đơn hợp lệ.":"Chưa đọc được danh sách đơn."}</h1><p>{auth?"Đăng nhập đúng tài khoản hoặc dùng phiên Guest đã checkout. Cookie giỏ không thay cho quyền xem đơn.":"Nguồn dữ liệu chưa sẵn sàng. Vui lòng thử tải lại; chưa thể kết luận danh sách trống."}</p><p><Link href="/dang-nhap">Đăng nhập →</Link></p><Link className="button button-secondary" href="/gio-hang">Về giỏ hàng</Link></section>;}}
