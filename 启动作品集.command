#!/bin/zsh
cd "${0:A:h}" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if curl -fsS http://localhost:5178/ | grep -q 'Ava xu'; then
  open http://localhost:5178/
  exit 0
fi
echo "预览期间请保持这个终端窗口开启。按 Control+C 可停止服务。"
npm run dev -- --open
