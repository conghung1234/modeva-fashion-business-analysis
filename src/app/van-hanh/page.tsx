import { requirePageAccount } from "@/lib/server/account-pages";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, UsersRound, UserRound, PackageCheck } from "lucide-react";
import { workspaceAccount } from "@/lib/server/account-pages";
import { AccountShell, AccessDenied } from "@/components/account-shell";
import { roleLabels } from "@/lib/account-ui";
import { permits } from "../../../database/account-policy";
import { getDatabase } from "../../../database/client";
export const metadata = { title: "Không gian làm việc" };
export const dynamic = "force-dynamic";
export default async function WorkspacePage() {
  await requirePageAccount();
  const current = await workspaceAccount(); const { account, staff, customers, catalogue, stock, inventory, isStaff } = current;
  if (!isStaff) return <AccessDenied />;
  const activity = await permits(await getDatabase(), current.actor.user, "account.inspect_scope", "technical");
  return <AccountShell workspace orders={current.orders} inventory={inventory} stock={stock} catalogue={catalogue} staff={staff} customers={customers} active="/van-hanh" email={account.displayLogin}><div className="page-heading"><p className="eyebrow">MODEVA WORKSPACE</p><h1>Một ngày làm việc<br /><em>gọn gàng hơn.</em></h1><p>{account.roles.map(r => roleLabels[r]).join(" · ")}</p></div><div className="workspace-banner"><ShieldCheck size={22} /><div><strong>Đúng vai trò. Đúng phần việc.</strong><p>Quyền truy cập dựa trên phân công hiện tại của tài khoản.</p></div><span className="badge">Mô phỏng</span></div><div className="workspace-cards">{current.reports&&<Link className="workspace-card" href="/van-hanh/bao-cao"><PackageCheck size={25}/><h2>Báo cáo có nguồn</h2><p>Mười chỉ số, mốc chốt và truy nguyên. Chỉ tài khoản có quyền báo cáo được xem dữ liệu.</p><span>Mở báo cáo →</span></Link>}
    {activity && <Link className="workspace-card" href="/van-hanh/tai-khoan"><UsersRound size={25}/><h2>Thống kê tài khoản</h2><p>Tổng tài khoản khách hàng, đăng ký mới và đăng nhập trong 24 giờ.</p><span>Xem thống kê →</span></Link>}
    {current.aftersales && <Link className="workspace-card" href="/van-hanh/tra-hoan"><PackageCheck size={25}/><h2>Trả hàng &amp; hoàn tiền</h2><p>Nhận/kiểm hàng, xét điều kiện và duyệt hoàn theo nguồn riêng.</p><span>Mở hàng đợi trả/hoàn →</span></Link>}
    {current.cancellations && <Link className="workspace-card" href="/van-hanh/huy-don"><PackageCheck size={25}/><h2>Hủy đơn theo nguồn</h2><p>Rà lưu ký, chặn giao, tiền và lượt mã theo quyền riêng.</p><span>Mở hàng đợi hủy →</span></Link>}
    {current.completion && <Link className="workspace-card" href="/van-hanh/hoan-tat"><PackageCheck size={25}/><h2>Hoàn tất &amp; ghi nhận</h2><p>Rà nguồn giao, bản ghi nhận gốc và các nghĩa vụ còn lại.</p><span>Mở hàng đợi hoàn tất →</span></Link>}
    {current.cod && <Link className="workspace-card" href="/van-hanh/cod"><PackageCheck size={25}/><h2>Thu &amp; đối soát COD</h2><p>Rà chứng từ thu khách, phí và net cửa hàng theo nguồn.</p><span>Mở hàng đợi COD →</span></Link>}
    {current.disputes && <Link className="workspace-card" href="/van-hanh/phan-anh-giao-hang"><PackageCheck size={25}/><h2>Phản ánh giao hàng</h2><p>Rà hai phía, ghi finding và kết luận theo đúng ủy quyền.</p><span>Mở hàng đợi phản ánh →</span></Link>}
    {current.fulfillment && <Link className="workspace-card" href="/van-hanh/soan-hang"><PackageCheck size={25}/><h2>Soạn &amp; bàn giao hàng</h2><p>Đóng gói đúng SKU, xuất hàng theo nguồn bàn giao đã xác minh.</p><span>Mở phần việc soạn →</span></Link>}
    {current.orders && <Link className="workspace-card" href="/van-hanh/don-hang"><PackageCheck size={25}/><h2>Tiếp nhận &amp; xử lý đơn</h2><p>Bàn giao đúng người, rà nguồn và xác nhận từng bước.</p><span>Mở hàng đợi →</span></Link>}
    {staff && <><Link className="workspace-card" href="/van-hanh/nhan-vien"><UsersRound size={25} /><h2>Nhân viên</h2><p>Danh tính, trạng thái và kiểm soát truy cập của nhân viên.</p><span>Quản lý nhân viên <ArrowUpRight size={19} /></span></Link><Link className="workspace-card" href="/van-hanh/phan-quyen"><ShieldCheck size={25} /><h2>Phân quyền</h2><p>Rà soát ma trận sáu vai trò và phạm vi quyền được cấp.</p><span>Quản lý quyền <ArrowUpRight size={19} /></span></Link></>}
    {customers && <Link className="workspace-card" href="/van-hanh/khach-hang"><UserRound size={25} /><h2>Khách được giao</h2><p>Thông tin khách hàng trong yêu cầu hoặc đơn đang phụ trách.</p><span>Xem phần việc <ArrowUpRight size={19} /></span></Link>}
    {inventory && <Link className="workspace-card" href="/van-hanh/kiem-ke"><PackageCheck size={25} /><h2>Kiểm kê &amp; điều chỉnh</h2><p>Đếm theo mốc, đề nghị, duyệt độc lập và áp đúng quyết định.</p><span>Mở kiểm kê →</span></Link>}
    {stock && <Link className="workspace-card" href="/van-hanh/kho"><PackageCheck size={25} /><h2>Kho &amp; nhập hàng</h2><p>Tồn theo SKU, thực nhận, kiểm hàng và sổ nguồn.</p><span>Mở không gian kho →</span></Link>}
    {catalogue && <Link className="workspace-card" href="/van-hanh/san-pham"><PackageCheck size={25} /><h2>Sản phẩm &amp; biến thể</h2><p>Catalogue, SKU và nội dung công bố theo quyền.</p><span>Mở catalogue →</span></Link>}
    {!staff && !customers && !catalogue && !stock && <div className="panel workspace-placeholder"><PackageCheck size={30} /><h2>Không gian đã sẵn sàng</h2><p>Tài khoản kho đã được nhận diện. Các màn hình kho sẽ được bổ sung ở phần triển khai nghiệp vụ tiếp theo.</p></div>}
    </div><div className="workspace-note"><p className="eyebrow">PHẠM VI BẢN DEMO HIỆN TẠI</p><p>Tài khoản, catalogue, nhập hàng và nguồn tồn theo quyền. Dữ liệu hoàn toàn mô phỏng.</p></div></AccountShell>;
}
