#!/usr/bin/env bash
# 实现库前端部署：本地构建 → 查看产物体积 → 上传静态文件。
set -euo pipefail

SERVER="${SERVER:-root@114.55.67.239}"
REMOTE_DIR="${REMOTE_DIR:-/var/www/tech-portfolio/}"

usage() {
  printf '%s\n' '用法：./deploy.sh [--dry-run]' \
    '  --dry-run    只构建并打印产物体积，不上传。' \
    '  SERVER 和 REMOTE_DIR 可通过环境变量覆盖。'
}

dry_run=false
if [[ $# -gt 1 ]]; then
  usage >&2
  exit 2
fi
case "${1:-}" in
  '') ;;
  --dry-run) dry_run=true ;;
  -h|--help) usage; exit 0 ;;
  *) usage >&2; exit 2 ;;
esac

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

printf '%s\n' '==> [1/3] 构建前端'
npm run build

printf '%s\n' '==> [2/3] 检查构建产物'
if [[ ! -f dist/index.html ]]; then
  printf '%s\n' '构建产物不完整：找不到 dist/index.html。' >&2
  exit 1
fi
du -sh dist

if [[ "$dry_run" == true ]]; then
  printf '%s\n' '==> [3/3] 跳过上传（--dry-run）' '构建验证完成，未连接服务器。'
  exit 0
fi

printf '==> [3/3] 上传到 %s:%s\n' "$SERVER" "$REMOTE_DIR"
scp -r -- dist/* "${SERVER}:${REMOTE_DIR%/}/"
printf '%s\n' '部署完成。'
