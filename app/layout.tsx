import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./systems.css";

export const metadata: Metadata = {
  title: "主题演示稿",
  description: "按域名打开的 HTML 演示稿",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
