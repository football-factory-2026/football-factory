#!/bin/bash
# 足球内容工厂 — 全自动每日更新
# 复制数据 → 重建 → 推送到 GitHub Pages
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

echo "📋 $(basename "$LATEST_PRED")"
cp "$LATEST_PRED" "$DATA_DST/latest-predictions.json"
echo "✅ 数据已同步"

cd "$SCRIPT_DIR"
echo "🔨 重建网站..."
npx next build --no-turbopack
echo "✅ 网站已重建"

# 强制添加 out/ 目录并推送到 gh-pages 分支
echo "🚀 部署到 GitHub Pages..."
git add -f out/
git commit -m "🤖 自动更新: $(date '+%Y-%m-%d')" 2>/dev/null || echo "(无新增变更)"
git subtree push --prefix=out origin gh-pages 2>&1 | tail -3

echo ""
echo "✅ 全部完成！"
echo "🔗 https://football-factory-2026.github.io/football-factory/"
