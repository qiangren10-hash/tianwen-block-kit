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


def run(args, env=None):
    e = os.environ.copy()
    if env:
        e.update(env)
    p = subprocess.run([PY, "-X", "utf8"] + args, capture_output=True, text=True, encoding="utf-8", errors="replace", env=e)
    return p.returncode, p.stdout, p.stderr


def check(cond, msg):
    if not cond:
        fails.append(msg)
        print("FAIL", msg)


tmp = tempfile.mkdtemp(prefix="twmp3_")
out = os.path.join(tmp, "test.hd")
rc, o, e = run([TOOL, "generate", "--out", out, "--folder", "0", "--song", "2", "--mode", "single", "--volume", "60"])
check(rc == 0 and os.path.isfile(out), "generate rc=%s %s %s" % (rc, o, e))
rc, o, e = run([TOOL, "check", out, "--json"])
try:
    j = json.loads(o)
except Exception:
    j = {}
check(rc == 0 and j.get("ok") is True and j.get("error_count") == 0, "check 应通过: %s %s" % (o[:200], e))

# switch 默认分支必须是 ELSE；DO0 会被天问生成器忽略（2026-12-30 源码复核）
raw_gen = open(out, encoding="utf-8").read()
check('name="ELSE"' in raw_gen, "generate 的 switch 必须包含 ELSE 默认分支")
check('name="DO0"' not in raw_gen, "generate 的 switch 不得使用无效 DO0 默认分支")

# 反例：旧写法 file=1 + mode 0x00 必须报错（2026-12-30 实测这条路线永远出第1首）
badmode = os.path.join(tmp, "badmode.hd")
run([TOOL, "generate", "--out", badmode, "--folder", "1", "--song", "2", "--mode", "order", "--volume", "60"])
rc, o, _ = run([TOOL, "check", badmode, "--json"])
check(rc == 1 and ("0x01" in o or "file" in o), "旧路线 file=1/0x00 应报错 rc=%s" % rc)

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

# 默认参数（不传 --folder/--mode）生成的工程必须直接通过 check（实测路线 file=0 + single）
dflt = os.path.join(tmp, "default.hd")
rc, o, e = run([TOOL, "generate", "--out", dflt, "--volume", "60"])
rc2, o2, _ = run([TOOL, "check", dflt, "--json"])
check(rc == 0 and rc2 == 0, "默认参数生成的工程应通过 check: rc=%s/%s %s" % (rc, rc2, o2[:200]))

# organize 默认桌面目录（用 TIANWEN_MP3_DESKTOP 模拟桌面）
fake_desk = os.path.join(tmp, "Desktop")
src_dir = os.path.join(tmp, "src_mp3")
os.makedirs(src_dir, exist_ok=True)
for name in ("晴天-周杰伦.mp3", "稻香-周杰伦.mp3", "一剪梅-费玉清.mp3"):
    open(os.path.join(src_dir, name), "wb").write(b"ID3" + b"\x00" * 16)
rc, o, e = run([TOOL, "organize", "--src", src_dir], env={"TIANWEN_MP3_DESKTOP": fake_desk})
root = os.path.join(fake_desk, "天问MP3_整理")
check(rc == 0 and os.path.isfile(os.path.join(root, "播放音乐.hd"))
      and os.path.isdir(os.path.join(root, "TF卡根目录"))
      and os.path.isfile(os.path.join(root, "播放音乐_tfmap.json")),
      "organize 省略 --dest/--out 应默认建到桌面: rc=%s %s %s" % (rc, o[:200], e[:200]))
# organize 产出必须是根目录平铺 1.mp3/2.mp3/3.mp3 且生成的 hd 能过 check（file=0 + single）
rdir = os.path.join(root, "TF卡根目录")
flat = sorted(os.listdir(rdir))
check(flat == ["1.mp3", "2.mp3", "3.mp3"], "organize 应根目录平铺 1..3.mp3（不建子文件夹）: %s" % flat)
rc_o, o_o, _ = run([TOOL, "check", os.path.join(root, "播放音乐.hd"), "--json"])
check(rc_o == 0, "organize 生成的 hd 应通过 check: %s" % o_o[:200])
raw_org = open(os.path.join(root, "播放音乐.hd"), encoding="utf-8").read()
check('name="ELSE"' in raw_org and 'name="DO0"' not in raw_org,
      "organize 生成的 switch 默认分支应为 ELSE 而不是 DO0")
rc_a, o_a, e_a = run([TOOL, "organize", "--src", src_dir, "--dest", os.path.join(tmp, "d2"),
                      "--out", os.path.join(tmp, "d2.hd"), "--group-by", "artist"])
check(rc_a == 2 and "停用" in e_a, "artist 分夹应被拒绝并提示停用: rc=%s %s" % (rc_a, e_a[:120]))
rc2, o2, e2 = run([TOOL, "organize", "--src", src_dir], env={"TIANWEN_MP3_DESKTOP": fake_desk})
check(rc2 == 0 and os.path.isfile(os.path.join(fake_desk, "天问MP3_整理_2", "播放音乐.hd")),
      "再次运行应自动新建 天问MP3_整理_2: rc=%s %s %s" % (rc2, o2[:200], e2[:200]))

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
