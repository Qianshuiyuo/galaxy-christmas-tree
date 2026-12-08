#!/usr/bin/env bash
# 一条命令重建静态站点并发布到 gh-pages 分支（不需要 Actions 权限）
# 用法：bash ci/deploy-pages.sh
set -euo pipefail

cd "$(dirname "$0")/.."
REMOTE_URL=$(git remote get-url origin)
BRANCH=${1:-gh-pages}

echo "▸ 构建…"
npm run build

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
cp -R dist/. "$TMP"/

echo "▸ 提交 gh-pages…"
git -C "$TMP" init -q -b "$BRANCH"
git -C "$TMP" add -A
git -C "$TMP" -c user.name="${GIT_AUTHOR_NAME:-galaxy-tree}" \
  -c user.email="${GIT_AUTHOR_EMAIL:-galaxy-tree@users.noreply.github.com}" \
  commit -q -m "deploy: $(date '+%Y-%m-%d %H:%M:%S')"

echo "▸ 推送 $BRANCH…"
git -C "$TMP" push -q --force "$REMOTE_URL" "$BRANCH"
echo "✔ 已发布，约 1 分钟后生效"
