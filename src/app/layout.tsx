import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader, SiteFooter } from "@/components/brand";
import "./globals.css";

const bodyFont = localFont({ src: [
  { path: "../../designs/design-system/assets/fonts/BeVietnamPro-Regular.ttf", weight: "400" },
  { path: "../../designs/design-system/assets/fonts/BeVietnamPro-Medium.ttf", weight: "500" },
  { path: "../../designs/design-system/assets/fonts/BeVietnamPro-SemiBold.ttf", weight: "600" }
], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: "MODEVA — Fashion & Everyday", template: "%s | MODEVA" },
  description: "Khám phá thời trang MODEVA: thiết kế dễ mặc, màu sắc dễ phối và cảm hứng cho mỗi ngày.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" className={bodyFont.variable}><body><a className="skip-link" href="#noi-dung">Đến nội dung chính</a><SiteHeader /><main id="noi-dung">{children}</main><SiteFooter /></body></html>;
}
