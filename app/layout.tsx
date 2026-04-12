import type { Metadata, Viewport } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import "./globals.css";

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A1A2E",
};

export const metadata: Metadata = {
  title: "暖流行銷 | 讓感動像暖流一樣，流過每一個人",
  description:
    "台灣頂尖活動企劃執行公司。音樂節、品牌活動、校園嘉年華——我們用每一個細節製造衝擊，讓每一位參與者都帶著故事離開。",
  keywords: "活動企劃, 音樂節, 品牌活動, 校園活動, 台灣活動公司, 暖流行銷",
  robots: { index: true, follow: true },
  openGraph: {
    title: "暖流行銷",
    description: "讓感動像暖流一樣，流過每一個人。",
    type: "website",
    locale: "zh_TW",
    siteName: "暖流行銷",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "暖流行銷 — 台灣頂尖活動企劃公司",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "暖流行銷",
    description: "讓感動像暖流一樣，流過每一個人。",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-TW" className={`${notoSansTC.variable} ${notoSerifTC.variable}`}>
      <body>{children}</body>
    </html>
  );
}
