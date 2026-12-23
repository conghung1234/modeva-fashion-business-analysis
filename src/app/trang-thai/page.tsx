import { requirePageAccount } from "@/lib/server/account-pages";
import type { Metadata } from "next";
import Link from "next/link";
import { ReadinessPanel } from "@/components/readiness-panel";
export const metadata: Metadata = { title: "Trạng thái nền tảng" };

export default async function StatusPage() {
  await requirePageAccount();
  return <section className="container system-page"><p className="eyebrow">MODEVA / DEVELOPMENT PREVIEW</p><h1>Một khởi đầu, có kết nối.</h1><p>Trang kiểm tra môi trường phát triển của dự án mô phỏng. Kết quả được lấy qua API và kết nối dữ liệu thực trên máy.</p><ReadinessPanel /><p className="status-note">Kết quả này kiểm tra nền tảng và kết nối dữ liệu. Tài khoản và phân quyền có bộ kiểm thử riêng; kết nối thành công không chứng minh các luồng mua hàng, kho hoặc thu–hoàn tiền đã sẵn sàng.</p><Link className="button button-primary" href="/">Về không gian MODEVA</Link></section>;
}
