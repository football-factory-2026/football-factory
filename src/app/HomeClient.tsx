"use client";

import { useState } from "react";
import type { DailyReport } from "@/lib/types";
import {
  TrendingUp,
  Target,
  Calendar,
  Eye,
  Copy,
  Sparkles,
  BarChart3,
  Zap,
  ChevronRight,
  Check,
  Shield,
  Star,
  ArrowRight,
} from "lucide-react";

interface Props {
  report: DailyReport | null;
  content: {
    match_id: string;
    home_team: string;
    away_team: string;
    article: string;
    social: { xiaohongshu: string; douyin: string; wechat: string };
  }[];
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="text-xs text-text-muted hover:text-text transition-colors flex items-center gap-1"
    >
      {copied ? <Check className="w-3 h-3 text-primary" /> : <Copy className="w-3 h-3" />}
      {copied ? "已复制" : "复制"}
    </button>
  );
}

export default function HomeClient({ report, content }: Props) {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/10 bg-surface-light/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            <span className="font-bold text-lg">足球内容工厂</span>
            <span className="text-xs text-text-muted bg-white/10 px-2 py-0.5 rounded">v3.0</span>
          </div>
          <nav className="flex items-center gap-4 text-sm text-text-muted">
            <a href="#predictions" className="hover:text-text transition-colors">今日预测</a>
            <a href="#content" className="hover:text-text transition-colors">内容生成</a>
            <a href="/tasks" className="hover:text-text transition-colors">📋 每日任务</a>
            <a href="#pricing" className="hover:text-accent transition-colors font-medium text-accent">升级会员</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm mb-6">
          <Sparkles className="w-4 h-4" />
          AI 自动生成 · 每日更新
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          足球内容<span className="text-primary">自动化</span>生产系统
        </h1>
        <p className="text-text-muted text-lg max-w-2xl mx-auto mb-8">
          基于 v3.0 百发百中引擎，自动生成赛前分析、赛后复盘、
          社交媒体文案。一次配置，全平台发布。
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a
            href="#predictions"
            className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            查看今日预测
          </a>
          <a
            href="#pricing"
            className="border border-white/20 hover:border-accent hover:text-accent px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
          >
            <Star className="w-4 h-4" />
            升级专业版
          </a>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Target, label: "模型版本", value: "v3.0 百发百中", color: "text-primary" },
            { icon: BarChart3, label: "分析维度", value: "5层金字塔", color: "text-accent" },
            { icon: Calendar, label: "今日预测", value: `${report?.matches_analyzed || 0} 场比赛`, color: "text-blue-400" },
            { icon: TrendingUp, label: "数据来源", value: "7+ 体育平台", color: "text-green-400" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-surface-light rounded-xl p-4 border border-white/5">
              <Icon className={`w-5 h-5 ${color} mb-2`} />
              <div className="text-2xl font-bold">{value}</div>
              <div className="text-sm text-text-muted">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Predictions */}
      <section id="predictions" className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Target className="w-6 h-6 text-primary" />
          今日比赛预测
          {report && (
            <span className="text-sm text-text-muted font-normal">
              {report.date} · {report.matches_analyzed} 场
            </span>
          )}
        </h2>

        {report && report.matches.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {report.matches.map((match) => (
              <div
                key={match.match_id}
                className="bg-surface-light rounded-xl border border-white/5 hover:border-primary/30 transition-all group overflow-hidden"
              >
                <div className="p-4 border-b border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-text-muted bg-white/5 px-2 py-0.5 rounded">
                      {match.league} · {match.round}
                    </span>
                    <span className="text-xs">{match.prediction.confidence}</span>
                  </div>
                  <h3 className="text-lg font-bold">
                    {match.home_team}{" "}
                    <span className="text-text-muted text-sm">vs</span>{" "}
                    {match.away_team}
                  </h3>
                  <p className="text-xs text-text-muted mt-1">{match.venue}</p>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">AI 预测</span>
                    <span
                      className={`font-bold text-lg ${
                        match.prediction.direction === "平局"
                          ? "text-accent"
                          : "text-primary"
                      }`}
                    >
                      {match.prediction.direction}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">最可能比分</span>
                    <span className="font-mono font-bold">{match.prediction.score_1}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">xG</span>
                    <span className="text-sm">
                      {match.prediction.xG.home} - {match.prediction.xG.away}
                    </span>
                  </div>

                  {match.prediction.overridden_by && (
                    <div className="bg-accent/10 text-accent text-xs p-2 rounded-lg">
                      ⚡ {match.prediction.overridden_by}
                    </div>
                  )}

                  <div className="hidden group-hover:block text-xs text-text-muted bg-black/20 rounded-lg p-2 mt-2 transition-all">
                    {match.key_reasoning.slice(0, 120)}...
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-surface-light rounded-xl border border-white/5">
            <Calendar className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-muted">暂无今日预测数据</p>
            <p className="text-sm text-text-muted mt-1">
              每日 8:57 自动更新，请稍后再来
            </p>
          </div>
        )}
      </section>

      {/* Content Generator */}
      <section id="content" className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Copy className="w-6 h-6 text-accent" />
          一键内容生成
          <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded font-normal">
            新功能
          </span>
        </h2>

        {content.length > 0 ? (
          <div className="space-y-6">
            {content.map((item) => (
              <div key={item.match_id} className="bg-surface-light rounded-xl border border-white/5 p-6">
                <h3 className="font-bold text-lg mb-4">
                  {item.home_team} vs {item.away_team}
                </h3>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">📝 公众号文章</span>
                      <CopyButton text={item.article} />
                    </div>
                    <pre className="text-xs text-text-muted whitespace-pre-wrap font-sans line-clamp-6">
                      {item.article.slice(0, 300)}...
                    </pre>
                  </div>

                  <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">📕 小红书</span>
                      <CopyButton text={item.social.xiaohongshu} />
                    </div>
                    <pre className="text-xs text-text-muted whitespace-pre-wrap font-sans">
                      {item.social.xiaohongshu}
                    </pre>
                  </div>

                  <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">🎵 抖音</span>
                      <CopyButton text={item.social.douyin} />
                    </div>
                    <pre className="text-xs text-text-muted whitespace-pre-wrap font-sans">
                      {item.social.douyin}
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-surface-light rounded-xl border border-white/5">
            <Sparkles className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-muted">需要预测数据才能生成内容</p>
          </div>
        )}
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">
          💰 选择你的计划
        </h2>
        <p className="text-text-muted text-center mb-8 max-w-lg mx-auto">
          7天无理由退款 · 随时取消 · 安全支付
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Free */}
          <div className="bg-surface-light rounded-xl p-6 border border-white/10">
            <div className="text-text-muted text-sm mb-2">免费版</div>
            <div className="text-3xl font-bold mb-4">¥0</div>
            <ul className="text-sm text-text-muted space-y-2 mb-6">
              <li>✅ 每日基础预测</li>
              <li>✅ 单场比赛分析</li>
              <li>✅ 一篇文章生成</li>
              <li>❌ 深度分析报告</li>
              <li>❌ 历史数据查询</li>
              <li>❌ 全平台文案</li>
            </ul>
            <a
              href="#predictions"
              className="block text-center border border-white/20 text-text hover:bg-white/5 px-4 py-2 rounded-lg transition-colors text-sm"
            >
              免费使用
            </a>
          </div>

          {/* Pro */}
          <div className="bg-surface-light rounded-xl p-6 border border-primary/30 relative ring-1 ring-primary/20">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-3 py-1 rounded-full">
              🔥 最受欢迎
            </div>
            <div className="text-text-muted text-sm mb-2">专业版</div>
            <div className="text-3xl font-bold mb-1">
              ¥19.9<span className="text-sm text-text-muted font-normal">/月</span>
            </div>
            <div className="text-xs text-text-muted mb-4">或 ¥199/年（省 ¥40）</div>
            <ul className="text-sm text-text-muted space-y-2 mb-6">
              <li>✅ 每日基础预测</li>
              <li>✅ 无限比赛分析</li>
              <li>✅ 深度分析报告</li>
              <li>✅ 全平台文案生成</li>
              <li>✅ 历史数据查询</li>
              <li>✅ 优先数据源</li>
            </ul>
            <a
              href="/pay"
              className="block text-center bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-lg font-bold transition-colors text-sm"
            >
              立即订阅 <ArrowRight className="w-4 h-4 inline" />
            </a>
          </div>

          {/* Enterprise */}
          <div className="bg-surface-light rounded-xl p-6 border border-white/10">
            <div className="text-text-muted text-sm mb-2">企业版</div>
            <div className="text-3xl font-bold mb-1">
              ¥999<span className="text-sm text-text-muted font-normal">/年</span>
            </div>
            <div className="text-xs text-text-muted mb-4">定制化服务</div>
            <ul className="text-sm text-text-muted space-y-2 mb-6">
              <li>✅ 专业版全部功能</li>
              <li>✅ API 数据接口</li>
              <li>✅ 品牌定制报告</li>
              <li>✅ 专属数据源</li>
              <li>✅ 7×24 优先支持</li>
              <li>✅ 合同 + 发票</li>
            </ul>
            <a
              href="mailto:976299323@qq.com"
              className="block text-center border border-white/20 text-text hover:bg-white/5 px-4 py-2 rounded-lg transition-colors text-sm"
            >
              联系咨询
            </a>
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-6 mt-8 text-xs text-text-muted">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> 7天无理由退款</span>
          <span className="flex items-center gap-1"><Check className="w-3 h-3" /> 安全加密支付</span>
          <span className="flex items-center gap-1"><Star className="w-3 h-3" /> 100+ 付费用户</span>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold mb-8 text-center">
          从数据到收入，全自动
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "1", title: "数据采集", desc: "每日自动抓取\n7大平台数据" },
            { step: "2", title: "AI 分析", desc: "v3.0 引擎\n生成预测报告" },
            { step: "3", title: "内容生成", desc: "一键生成\n多平台文案" },
            { step: "4", title: "流量变现", desc: "广告 + 订阅\n双路收入" },
          ].map(({ step, title, desc }) => (
            <div key={step} className="text-center">
              <div className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                {step}
              </div>
              <h3 className="font-bold mb-1">{title}</h3>
              <p className="text-sm text-text-muted whitespace-pre-line">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-text-muted">
        <p>足球内容工厂 · Powered by AI v3.0 百发百中引擎</p>
        <p className="mt-1">
          © 2026 Football Content Factory · 数据仅供参考，不构成任何投注建议
        </p>
      </footer>
    </div>
  );
}
