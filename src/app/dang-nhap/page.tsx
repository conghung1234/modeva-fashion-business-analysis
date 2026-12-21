import { AuthForm } from "@/components/auth-form";
import { FashionImage } from "@/components/fashion-image";
export const metadata = { title: "Đăng nhập" };
export default function LoginPage() {
  return <div className="container auth-layout"><aside className="auth-story"><div className="auth-story-image"><FashionImage panel={0} alt="Người mẫu mặc sơ mi linen, ảnh AI minh họa" priority /></div><div className="auth-story-copy"><p className="eyebrow">Chọn kỹ. Mặc lâu.</p><h2>Những điều vừa vặn,<br /><em>bắt đầu từ bạn.</em></h2><p>Thời trang cho nhịp sống thường ngày.</p></div><span className="image-disclosure">Ảnh AI · Sản phẩm mô phỏng</span></aside><section className="auth-content"><AuthForm /></section></div>;
}
