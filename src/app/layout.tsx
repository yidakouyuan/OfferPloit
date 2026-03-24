import type { Metadata } from "next";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: "OfferPilot",
  description: "面向求职流程管理与面试复盘的工作台。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
