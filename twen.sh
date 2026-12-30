#!/usr/bin/env sh
# 天问Block 技能包启动器（macOS / Linux）
DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
if command -v python3 >/dev/null 2>&1; then
  exec python3 "$DIR/twen.py" "$@"
elif command -v python >/dev/null 2>&1; then
  exec python "$DIR/twen.py" "$@"
else
  echo "未找到 Python 3，请安装 Python 3.10+ 后重试" >&2
  exit 127
fi