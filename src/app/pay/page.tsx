"use client";

import { ArrowLeft, Shield, Check, Copy, Star, Sparkles, Zap } from "lucide-react";
import { useState } from "react";

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 mx-auto"
    >
      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      {copied ? "已复制" : (label || "复制")}
    </button>
  );
}

export default function PayPage() {
  return (
    <div className="min-h-screen bg-surface text-text">
      <header className="border-b border-white/10 bg-surface-light/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center">
          <a href="/" className="flex items-center gap-2 text-text-muted hover:text-text transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </a>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center mb-2">升级专业版会员</h1>
        <p className="text-text-muted text-center mb-8">两种付款方式任选，开通后即时生效</p>

        {/* Plans */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-surface-light rounded-xl p-6 border border-white/10 text-center">
            <div className="text-sm text-text-muted mb-1">月度会员</div>
            <div className="text-3xl font-bold text-primary mb-3">¥19.9</div>
            <div className="text-xs text-text-muted">每月自动续费</div>
          </div>
          <div className="bg-surface-light rounded-xl p-6 border border-primary/30 text-center relative ring-1 ring-primary/20">
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-accent text-white text-xs px-2 py-0.5 rounded-full">
              省 ¥40
            </div>
            <div className="text-sm text-text-muted mb-1">年度会员</div>
            <div className="text-3xl font-bold text-primary mb-3">¥199</div>
            <div className="text-xs text-text-muted">相当于 ¥16.6/月</div>
          </div>
        </div>

        {/* Method 1: 爱发电 (Recommended) */}
        <div className="bg-surface-light rounded-xl border border-primary/30 p-8 mb-6 ring-1 ring-primary/20 relative">
          <div className="absolute -top-3 left-4 bg-primary text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> 推荐 · 自动开通
          </div>

          <h2 className="font-bold text-lg mb-4 mt-2 flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            方式一：爱发电订阅（全自动）
          </h2>

          <div className="space-y-3 text-sm text-text-muted mb-6">
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span>支付宝/微信付款，钱直接到你账户</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span>每月自动扣款，无需手动催费</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span>付款后自动开通，无需等待人工确认</span>
            </div>
          </div>

          <a
            href="https://afdian.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-bold transition-colors"
          >
            前往爱发电订阅（推荐）
          </a>
          <p className="text-xs text-text-muted text-center mt-2">
            在爱发电搜索「足球内容工厂」或联系 976299323@qq.com 获取直达链接
          </p>
        </div>

        {/* Method 2: WeChat QR */}
        <div className="bg-surface-light rounded-xl border border-white/10 p-8">
          <h2 className="font-bold text-lg mb-4">
            方式二：微信扫码支付（人工开通）
          </h2>

          <div className="space-y-6">
            <div className="bg-black/30 rounded-lg p-4 text-center border border-white/5">
              <img
                src="/qr-payment.jpg"
                alt="微信收款码"
                className="w-48 h-48 rounded-lg mx-auto border-2 border-white/10 mb-3"
              />
              <p className="text-xs text-text-muted">
                付款时请备注：<strong>足球会员 + 手机号</strong>
              </p>
            </div>

            <div className="text-center">
              <p className="text-sm text-text-muted mb-2">
                付款后将截图发送至邮箱
              </p>
              <p className="text-lg font-mono font-bold mb-3">976299323@qq.com</p>
              <CopyButton text="976299323@qq.com" label="复制邮箱" />
              <p className="text-xs text-text-muted mt-2">
                24小时内人工开通
              </p>
            </div>
          </div>
        </div>

        {/* Trust */}
        <div className="flex items-center justify-center gap-6 mt-8 text-xs text-text-muted">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> 7天无理由退款</span>
          <span className="flex items-center gap-1"><Check className="w-3 h-3" /> 安全支付</span>
          <span className="flex items-center gap-1"><Star className="w-3 h-3" /> 满意保证</span>
        </div>
      </main>
    </div>
  );
}
