import fs from "fs";
import path from "path";
import type { DailyReport, PerformanceMetrics } from "./types";

const DATA_DIR = path.join(
  process.env.HOME || process.env.USERPROFILE || "",
  ".claude/skills/football-match-analyzer/data"
);

export function getLatestPredictions(): DailyReport | null {
  try {
    const predDir = path.join(DATA_DIR, "predictions");
    if (!fs.existsSync(predDir)) return null;

    const files = fs
      .readdirSync(predDir)
      .filter((f) => f.endsWith(".json"))
      .sort()
      .reverse();

    if (files.length === 0) return null;

    const latest = files[0];
    const raw = fs.readFileSync(path.join(predDir, latest), "utf-8");
    return JSON.parse(raw) as DailyReport;
  } catch {
    return null;
  }
}

export function getAllPredictions(): DailyReport[] {
  try {
    const predDir = path.join(DATA_DIR, "predictions");
    if (!fs.existsSync(predDir)) return [];

    const files = fs
      .readdirSync(predDir)
      .filter((f) => f.endsWith(".json"))
      .sort()
      .reverse();

    return files
      .map((f) => {
        try {
          const raw = fs.readFileSync(path.join(predDir, f), "utf-8");
          return JSON.parse(raw) as DailyReport;
        } catch {
          return null;
        }
      })
      .filter(Boolean) as DailyReport[];
  } catch {
    return [];
  }
}

export function getPerformance(): PerformanceMetrics | null {
  try {
    const perfPath = path.join(DATA_DIR, "model", "performance.json");
    if (!fs.existsSync(perfPath)) return null;

    const raw = fs.readFileSync(perfPath, "utf-8");
    return JSON.parse(raw) as PerformanceMetrics;
  } catch {
    return null;
  }
}

export function generateArticle(match: DailyReport["matches"][0]): string {
  const { home_team, away_team, league, round, venue, prediction, key_reasoning } = match;

  const confidenceMap: Record<string, string> = {
    "🟢": "高信心",
    "🟡": "中等信心",
    "🔴": "低信心（高波动）",
  };

  const directionMap: Record<string, string> = {
    "主胜": `${home_team} 胜`,
    "客胜": `${away_team} 胜`,
    "平局": "双方战平",
  };

  const confidenceLabel = confidenceMap[prediction.confidence] || "中等信心";
  const result = directionMap[prediction.direction] || prediction.direction;

  return `# ${league}${round}：${home_team} vs ${away_team} 赛前分析

## 📊 比赛信息
- **联赛**：${league} ${round}
- **时间**：${match.kickoff}
- **场地**：${venue}

## 🎯 AI 预测结果
- **方向**：${result}
- **最可能比分**：${prediction.score_1}
- **第二可能比分**：${prediction.score_2}
- **置信度**：${confidenceLabel}

## 📈 核心数据
- **预期进球 xG**：${home_team} ${prediction.xG.home} - ${prediction.xG.away} ${away_team}
- **平局概率**：${(prediction.draw_probability * 100).toFixed(0)}%
- **比赛类型**：${prediction.q0_type}
- **决定因子**：${prediction.deciding_factor}
${prediction.overridden_by ? `- **推翻信号**：${prediction.overridden_by}` : ""}

## 🔍 深度分析
${key_reasoning}

${prediction.traps_triggered.length > 0 ? `## ⚠️ 风险提示\n${prediction.traps_triggered.map((t) => `- ${t}`).join("\n")}` : ""}

---
*数据来源：${match.data_sources.join("、")}*
*模型版本：v3.0 百发百中引擎*
`;
}

export function generateSocialPost(match: DailyReport["matches"][0]): {
  xiaohongshu: string;
  douyin: string;
  wechat: string;
} {
  const { home_team, away_team, league, prediction } = match;

  const directionEmoji: Record<string, string> = {
    "主胜": "🏠",
    "客胜": "✈️",
    "平局": "🤝",
  };

  const emoji = directionEmoji[prediction.direction] || "⚽";

  return {
    xiaohongshu: `⚽ ${league}赛前速递

${emoji} ${home_team} vs ${away_team}

📊 AI预测：${prediction.direction}
⚽ 最可能比分：${prediction.score_1}
💪 置信度：${prediction.confidence}

#足球分析 #${league} #赛事预测 #AI足球`,

    douyin: `${home_team} vs ${away_team} | AI预测：${prediction.direction} ${prediction.score_1} | 置信度${prediction.confidence} | #足球 #赛事预测 #AI`,

    wechat: `${league} | ${home_team} vs ${away_team}\nAI预测：${prediction.direction}（${prediction.score_1}）\n点击查看完整分析 →`,
  };
}
