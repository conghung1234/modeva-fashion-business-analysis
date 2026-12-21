import type { Metadata } from "next";
import Link from "next/link";
import { ReadinessPanel } from "@/components/readiness-panel";
export const metadata: Metadata = { title: "Trạng thái nền tảng" };

export default function StatusPage() {
  return <section className="container system-page"><p className="eyebrow">MODEVA / DEVELOPMENT PREVIEW</p><h1>Một khởi đầu, có kết nối.</h1><p>Trang kiểm tra môi trường phát triển của dự án mô phỏng. Kết quả được lấy qua API và kết nối dữ liệu thực trên máy.</p><ReadinessPanel /><p className="status-note">P09-01 chỉ khởi tạo nền tảng, migration và bộ mẫu tối thiểu. Kết nối thành công không đồng nghĩa đăng nhập, mua hàng, thu–hoàn tiền hoặc phân quyền đã được triển khai hay kiểm thử.</p><Link className="button button-primary" href="/">Về không gian MODEVA</Link></section>;
}
