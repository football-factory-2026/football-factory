import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "足球内容工厂 - AI驱动的足球分析平台",
  description: "基于AI的足球比赛预测、赛前分析和数据可视化。v3.0百发百中引擎，每日自动更新。",
  keywords: ["足球", "AI预测", "赛事分析", "足球数据", "比赛预测"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="bg-surface text-text min-h-screen antialiased">{children}</body>
    </html>
  );
}
