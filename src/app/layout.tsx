import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader, SiteFooter } from "@/components/brand";
import "./globals.css";

const bodyFont = localFont({ src: [
  { path: "../../designs/design-system/assets/fonts/BeVietnamPro-Regular.ttf", weight: "400" },
  { path: "../../designs/design-system/assets/fonts/BeVietnamPro-Medium.ttf", weight: "500" },
  { path: "../../designs/design-system/assets/fonts/BeVietnamPro-SemiBold.ttf", weight: "600" }
], variable: "--font-body", display: "swap" });
const displayFont = localFont({ src: "../../designs/design-system/assets/fonts/Lora-Variable.ttf", variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "MODEVA — Chọn kỹ. Mặc lâu.", template: "%s | MODEVA" },
  description: "Không gian thời trang và vận hành cửa hàng MODEVA — portfolio mô phỏng Dev & BA.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" className={`${bodyFont.variable} ${displayFont.variable}`}><body><a className="skip-link" href="#noi-dung">Đến nội dung chính</a><SiteHeader /><main id="noi-dung">{children}</main><SiteFooter /></body></html>;
}
