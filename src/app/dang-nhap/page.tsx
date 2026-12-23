import { safeReturnTo } from "@/lib/auth-navigation";
import { AuthForm } from "@/components/auth-form";
import { FashionImage } from "@/components/fashion-image";
export const metadata = { title: "Đăng nhập" };
export default async function LoginPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) { const query=await searchParams; const next=safeReturnTo(query.next);
  return <div className="container auth-layout"><aside className="auth-story"><div className="auth-story-image"><FashionImage panel={0} alt="Người mẫu mặc sơ mi linen, ảnh AI minh họa" priority /></div><div className="auth-story-copy"><p className="eyebrow">Chọn kỹ. Mặc lâu.</p><h2>Những điều vừa vặn,<br /><em>bắt đầu từ bạn.</em></h2><p>Thời trang cho nhịp sống thường ngày.</p></div><span className="image-disclosure">Cảm hứng phối đồ · Ảnh AI minh họa</span></aside><section className="auth-content"><AuthForm next={next} reason={typeof query.reason === "string" ? query.reason : undefined} /></section></div>;
}
