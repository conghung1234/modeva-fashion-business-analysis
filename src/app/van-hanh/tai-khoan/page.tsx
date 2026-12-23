import { AccountError } from "../../../../database/account-input";
import { accountActivity } from "../../../../database/account-activity";
import { getDatabase } from "../../../../database/client";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { requirePageAccount } from "@/lib/server/account-pages";
import { sessionEnvelope } from "@/lib/server/accounts";
import { redirect } from "next/navigation";

export const metadata = { title: "Thống kê tài khoản" };
export const dynamic = "force-dynamic";

export default async function AccountActivityPage() {
  await requirePageAccount();
  const { account } = await requirePageAccount();
  let data;
  try { data = await accountActivity(await getDatabase(), (await sessionEnvelope()).sessionRef); }
  catch (error) { if (error instanceof AccountError && error.status === 401) redirect("/dang-nhap"); if (error instanceof AccountError && error.status === 403) return <AccessDenied />; throw error; }
  const format = (value: number) => value.toLocaleString("vi-VN");
  return <AccountShell workspace active="/van-hanh/tai-khoan" email={account.displayLogin}>
    <div className="page-heading"><p className="eyebrow">QUẢN TRỊ TÀI KHOẢN</p><h1>Đăng ký &amp; đăng nhập</h1><p>Số liệu lấy từ tài khoản và nhật ký trên máy chủ MODEVA.</p></div>
    <dl className="workspace-cards" aria-label="Thống kê tài khoản">
      {[["Tổng tài khoản khách hàng", data.accounts], ["Tài khoản khách hàng mới trong 24 giờ", data.newAccounts], ["Lượt đăng nhập thành công trong 24 giờ", data.successfulLogins], ["Tài khoản đã đăng nhập trong 24 giờ", data.signedInAccounts]].map(([label, value]) => <div className="panel" key={String(label)}><dt>{label}</dt><dd><strong>{format(Number(value))}</strong></dd></div>)}
    </dl>
    <div className="panel"><p>Mỗi lần đăng nhập thành công tính một lượt; một tài khoản đăng nhập nhiều lần chỉ tính một tài khoản trong cùng khoảng 24 giờ. Thống kê đăng nhập gồm cả khách hàng và nhân viên; không phải số người đang online.</p><p>Tổng tài khoản khách hàng bao gồm tài khoản đang khóa và dữ liệu mẫu có sẵn. Các số liệu này không xác minh email hoặc danh tính và không phải số khách hàng thực tế đã mua hàng.</p><p>Mật khẩu được băm an toàn và không hiển thị cho quản trị viên.</p><p>Cập nhật: <time dateTime={data.asOf}>{new Date(data.asOf).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</time> (GMT+7). Tải lại trang để cập nhật.</p></div>
  </AccountShell>;
}
