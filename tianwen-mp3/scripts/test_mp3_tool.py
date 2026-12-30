#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""tianwen-mp3 自测：生成 → check → tf-plan → 可选 hd_lint 校验。"""
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
TOOL = os.path.join(HERE, "mp3_tool.py")
PY = sys.executable
fails = []


def run(args):
    p = subprocess.run([PY, "-X", "utf8"] + args, capture_output=True, text=True, encoding="utf-8", errors="replace")
    return p.returncode, p.stdout, p.stderr


def check(cond, msg):
    if not cond:
        fails.append(msg)
        print("FAIL", msg)


tmp = tempfile.mkdtemp(prefix="twmp3_")
out = os.path.join(tmp, "test.hd")
rc, o, e = run([TOOL, "generate", "--out", out, "--folder", "1", "--song", "2", "--mode", "single_loop", "--volume", "60"])
check(rc == 0 and os.path.isfile(out), "generate rc=%s %s %s" % (rc, o, e))
rc, o, e = run([TOOL, "check", out, "--json"])
try:
    j = json.loads(o)
except Exception:
    j = {}
check(rc == 0 and j.get("ok") is True and j.get("error_count") == 0, "check 应通过: %s %s" % (o[:200], e))

# 坏工程：把 set_vol 放进 hardware_init 模拟 BUG
s = open(out, encoding="utf-8").read()
bad = os.path.join(tmp, "bad.hd")
# 简单构造：把整个 ASR_CODE 中的 set_vol 删掉不可能，改为删 personalLib 触发 error
open(bad, "w", encoding="utf-8").write(s.replace('personalLib="["ASR_LU_MP3"]"', 'personalLib="[]"'))
rc, o, _ = run([TOOL, "check", bad, "--json"])
check(rc == 1 and "personalLib" in o, "缺少 personalLib 应报错 rc=%s" % rc)

# tf-plan
mf = os.path.join(tmp, "tf.json")
json.dump({"root": ["开场.mp3"], "folders": [
    {"name": "1-陈奕迅", "folder": 1, "files": ["富士山下.mp3", "好久不见.mp3"]},
    {"name": "2-毛不易", "folder": 2, "files": ["一程山路.mp3"]}]}, open(mf, "w", encoding="utf-8"), ensure_ascii=False)
rc, o, e = run([TOOL, "tf-plan", "--manifest", mf, "--json"])
try:
    tj = json.loads(o)
except Exception:
    tj = {}
check(rc == 0 and len(tj.get("plan", [])) == 4, "tf-plan 应输出 4 条映射: %s" % o[:200])
check(any("中文数字" in w for w in tj.get("warnings", [])), "中文数字文件名应告警")

# 可选 hd_lint
lint = os.environ.get("TWEN_HD_LINT") or next((c for c in (os.path.join(HERE, "..", "..", "scripts", "hd_lint.py"), os.path.join(HERE, "..", "..", "skill-package", "scripts", "hd_lint.py"), os.path.join(HERE, "..", "..", "tianwen-block", "scripts", "hd_lint.py")) if os.path.isfile(c)), "")
if os.path.isfile(lint):
    rc, o, e = run([lint, out, "--profile", "asrpro_v5", "--json"])
    try:
        lj = json.loads(o)
    except Exception:
        lj = {}
    if o.strip().startswith("{"):
        check(rc == 0 and lj.get("ok") is True and lj.get("error_count") == 0, "hd_lint 应为 0 错误: %s" % o[:200])
        print("hd_lint: blocks=%s errors=%s warnings=%s" % (lj.get("blocks"), lj.get("error_count"), lj.get("warning_count")))
    else:
        # 旧版 hd_lint 不支持 --json，用文本判定
        check(rc == 0 and "全部通过" in o, "hd_lint 文本应通过: %s" % o[:200])
        print("hd_lint: 文本通过（旧版无 --json）")
else:
    print("SKIP hd_lint（未找到 %s）" % lint)

print("tianwen-mp3 自测：%d 失败" % len(fails))
sys.exit(1 if fails else 0)
