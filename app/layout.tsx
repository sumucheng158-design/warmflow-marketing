import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "暖流行銷 | 讓感動像暖流一樣，流過每一個人",
  description: "台灣頂尖活動企劃執行公司。音樂節、品牌活動、校園嘉年華——我們用每一個細節製造衝擊，讓每一位參與者都帶著故事離開。",
  keywords: "活動企劃, 音樂節, 品牌活動, 校園活動, 台灣活動公司, 暖流行銷",
  openGraph: {
    title: "暖流行銷",
    description: "讓感動像暖流一樣，流過每一個人。",
    type: "website",
    locale: "zh_TW",
    siteName: "暖流行銷",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  );
}
