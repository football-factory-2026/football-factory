#!/bin/bash
# 足球内容工厂 — 每日更新脚本
# 自动复制最新数据 + 重建网站 + 打开部署页面
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
DATA_SRC="$HOME/.claude/skills/football-match-analyzer/data/predictions"
DATA_DST="$SCRIPT_DIR/src/data"
LATEST_PRED=$(ls -t "$DATA_SRC"/*.json 2>/dev/null | head -1)

echo "========================================="
echo "  足球内容工厂 - 每日自动更新"
echo "  $(date '+%Y-%m-%d %H:%M')"
echo "========================================="

if [ -z "$LATEST_PRED" ]; then
  echo "❌ 没有找到预测数据，跳过"
  exit 1
fi

echo "📋 数据文件: $(basename "$LATEST_PRED")"
cp "$LATEST_PRED" "$DATA_DST/latest-predictions.json"
echo "✅ 数据已更新"

cd "$SCRIPT_DIR"
echo "🔨 重建网站中..."
npx next build
echo "✅ 网站已重建"

echo ""
echo "🚀 请把 out 文件夹拖到浏览器里："
echo ""
# 自动打开部署页面
start "" "https://app.netlify.com/drop" 2>/dev/null || true
echo "   👉 https://app.netlify.com/drop"
echo ""
echo "   文件夹: $SCRIPT_DIR\\out"
echo ""
echo "拖完即更新完成！"
