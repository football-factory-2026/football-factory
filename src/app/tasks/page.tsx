"use client";

import { ArrowLeft, Check, Copy, ExternalLink, Calendar, Clock } from "lucide-react";
import { useState } from "react";

const TODAY = new Date().toISOString().slice(0, 10);

const PLATFORMS = [
  {
    name: "公众号",
    icon: "📝",
    desc: "发布赛前分析长文",
    url: "https://mp.weixin.qq.com/",
    action: "复制文章 → 粘贴到公众号编辑器 → 发布",
  },
  {
    name: "小红书",
    icon: "📕",
    desc: "发布图文笔记",
    url: "https://www.xiaohongshu.com/",
    action: "复制文案 → 打开小红书 → 发布图文",
  },
  {
    name: "抖音",
    icon: "🎵",
    desc: "发布短视频文案",
    url: "https://www.douyin.com/",
    action: "复制文案 → 打开抖音 → 发布视频配文",
  },
  {
    name: "虎扑",
    icon: "🏀",
    desc: "发帖到足球区",
    url: "https://bbs.hupu.com/",
    action: "复制文章摘要 → 发帖 → 附网站链接",
  },
  {
    name: "贴吧",
    icon: "💬",
    desc: "发帖到足球相关吧",
    url: "https://tieba.baidu.com/",
    action: "复制文章 → 发帖 → 附网站链接",
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={`text-xs px-2 py-1 rounded transition-colors flex items-center gap-1 ${
        copied
          ? "bg-primary/20 text-primary"
          : "bg-white/10 text-text-muted hover:bg-white/20"
      }`}
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      {copied ? "已复制" : "复制"}
    </button>
  );
}

export default function TasksPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  return (
    <div className="min-h-screen bg-surface text-text">
      <header className="border-b border-white/10 bg-surface-light/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 text-text-muted hover:text-text transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </a>
          <span className="text-xs text-text-muted flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {TODAY}
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center mb-2">📋 每日发布任务</h1>
        <p className="text-text-muted text-center mb-2">
          每天花 5 分钟，把内容分发到以下平台
        </p>
        <div className="text-center mb-8">
          <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full flex items-center gap-1 inline-flex">
            <Clock className="w-3 h-3" />
            已发布 {checked ? Object.values(checked).filter(Boolean).length : 0}/{PLATFORMS.length} 个平台
          </span>
        </div>

        {/* Steps Overview */}
        <div className="bg-surface-light rounded-xl border border-white/10 p-6 mb-8">
          <h2 className="font-bold mb-4">⚡ 操作流程（每天 5 分钟）</h2>
          <div className="space-y-4">
            {[
              "打开首页 → 在「内容生成」区复制当天文章和文案",
              "按下方清单逐平台发布",
              "每个平台末尾附上网站链接 https://football-factory-2026.github.io/football-factory",
              "勾选完成",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm text-text-muted pt-0.5">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Checklist */}
        <div className="space-y-3">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.name}
              className={`bg-surface-light rounded-xl border p-4 transition-all ${
                checked[platform.name]
                  ? "border-primary/30 opacity-70"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setChecked((prev) => ({
                        ...prev,
                        [platform.name]: !prev[platform.name],
                      }))
                    }
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      checked[platform.name]
                        ? "bg-primary border-primary"
                        : "border-white/20 hover:border-white/40"
                    }`}
                  >
                    {checked[platform.name] && <Check className="w-3 h-3 text-white" />}
                  </button>
                  <div>
                    <span className="text-lg mr-2">{platform.icon}</span>
                    <span className={`font-medium ${checked[platform.name] ? "line-through" : ""}`}>
                      {platform.name}
                    </span>
                    <span className="text-xs text-text-muted ml-2">{platform.desc}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-text-muted hover:text-text transition-colors flex items-center gap-1 bg-white/5 px-2 py-1 rounded"
                  >
                    <ExternalLink className="w-3 h-3" />
                    打开
                  </a>
                </div>
              </div>
              <div className="mt-2 ml-9 text-xs text-text-muted">{platform.action}</div>
            </div>
          ))}
        </div>

        {/* Tip */}
        <div className="mt-8 bg-accent/10 border border-accent/20 rounded-xl p-4 text-sm text-text-muted">
          💡 <strong>引流关键：</strong>每个平台发布时都要带上你的网站链接
          <span className="text-accent font-mono"> football-factory-2026.github.io/football-factory</span>
          <CopyButton text="football-factory-2026.github.io/football-factory" />
        </div>
      </main>
    </div>
  );
}
