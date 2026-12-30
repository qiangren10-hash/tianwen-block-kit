#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""test_p2_features.py — P0-3/4 + P1-7~13 + P2-14~18 合并回归（无硬件依赖）。

跑法：python test_p2_features.py
"""
import hashlib
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import hd_lint  # noqa: E402

FAILS = []
N = 0


def check(cond, msg):
    global N
    N += 1
    if not cond:
        FAILS.append(msg)
        print("    FAIL  %s" % msg)


def run(args, cwd=HERE):
    p = subprocess.run([sys.executable, "-X", "utf8"] + args, cwd=cwd,
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    return p.returncode, p.stdout, p.stderr


# ---------- 1. 隐私零命中（P0-3） ----------
MARKERS = ["豆豆", "狗工程", "湖南", "浏阳", "大连", "30800", "D:\\天问", "D:\\aspro",
           "D:\\课程教学", "D:\\浏览器下载", "D:\\oshwhub", "C:\\Users\\39276",
           "用户实物", "作者本机", "D:/tianwen-block-kit", "D:\\狗.hd"]
hits = []
for dp, dn, fn in os.walk(ROOT):
    rel0 = os.path.relpath(dp, ROOT).split(os.sep)[0]
    if rel0 in ("docs-twdocs", "corpus", "doubao", "_wt_export", "runtime", "bin"):
        continue
    for f in fn:
        if f in ("test_p2_features.py", "AI使用指南.md", "toolbox-usage.txt",
                 "toolbox-menu.txt", "samples.json", "twen_tool.py", "bootstrap.bat"):
            continue
        if not f.endswith((".md", ".py", ".json", ".txt", ".cmd", ".sh")):
            continue
        p = os.path.join(dp, f)
        try:
            t = open(p, encoding="utf-8", errors="ignore").read()
        except Exception:
            continue
        for m in MARKERS:
            if m in t:
                hits.append((os.path.relpath(p, ROOT), m))
check(not hits, "隐私标记零命中: %s" % hits[:6])

prof = os.path.join(ROOT, "profile", "profile.json")
check(not os.path.exists(prof), "包内不得自带 profile/profile.json（个人配置放包外）")
tpl = json.load(open(os.path.join(ROOT, "profile", "profile.example.json"), encoding="utf-8"))
check("null" in json.dumps(tpl) or any(v is None for v in tpl.values()), "profile 模板字段含 null（不预设作者板子）")

# ---------- 2. 去重（P2-14） ----------
md_hash = {}
dup = []
for dp, dn, fn in os.walk(ROOT):
    rel0 = os.path.relpath(dp, ROOT).split(os.sep)[0]
    if rel0 in ("docs-twdocs", "corpus", "blocks", "doubao", "_wt_export", "runtime", "bin"):
        continue
    for f in fn:
        if f.endswith(".md"):
            p = os.path.join(dp, f)
            h = hashlib.sha256(open(p, "rb").read()).hexdigest()
            if h in md_hash:
                dup.append((md_hash[h], os.path.relpath(p, ROOT)))
            md_hash[h] = os.path.relpath(p, ROOT)
check(not dup, "包内 md 零重复: %s" % dup[:4])
blocks = os.listdir(os.path.join(ROOT, "blocks"))
check(blocks == ["README.md"], "blocks/ 仅保留指针 README: %s" % blocks)
for rel in ("AI-START-HERE.md", "SKILL.md"):
    t = open(os.path.join(ROOT, rel), encoding="utf-8").read()
    check("blocks/" not in t, "%s 不再引用 blocks/" % rel)
    check("非天问Block官方发布" in t, "%s 含品牌声明" % rel)

# ---------- 3. 来源/授权（P0-4） ----------
for f in ("LICENSE", "NOTICE", "THIRD-PARTY.md", "README.md"):
    check(os.path.isfile(os.path.join(ROOT, f)), "存在 %s" % f)
mp = os.path.join(ROOT, "corpus", "_provenance-manifest.json")
man = json.load(open(mp, encoding="utf-8"))
check(len(man) >= 130, "manifest 条数 %d" % len(man))
bad = [i for i, e in enumerate(man) if "local" in e or not e.get("source_url")
       or e.get("license") != "unknown" or not e.get("collected_at")]
check(not bad, "manifest 字段完整且无 local 路径: %s" % bad[:5])
prov = open(os.path.join(ROOT, "corpus", "PROVENANCE.md"), encoding="utf-8").read()
check(prov.count("https://github.com/") >= 100, "PROVENANCE.md 含可追溯 URL")
check("license" in prov and "unknown" in prov, "PROVENANCE.md 明确 unknown 授权")
idx = open(os.path.join(ROOT, "corpus", "INDEX.md"), encoding="utf-8").read()
check("153 个工程" in idx, "corpus/INDEX.md 计数 153")

# ---------- 4. 注册表/同义词（P1-7/8） ----------
rc, out, err = run(["twen_kit.py", "boards", "--json"])
check(rc == 0, "boards --json exit 0")
bj = json.loads(out) if rc == 0 else {}
check(bj.get("ok") is True, "boards ok=true")
reg = json.load(open(os.path.join(HERE, "data", "board_registry.json"), encoding="utf-8"))
check("asr_pro" in json.dumps(reg) or "asrpro" in json.dumps(reg), "board_registry 存在 asrpro")

SYN = {"温湿度": ["dht"], "彩灯": ["ws2812"], "测距": ["ultrasonic", "超声波"],
       "显示": ["oled", "lcd"], "时钟": ["ds1302", "ds3231"], "光照": ["bh1750", "光敏"],
       "遥控": ["bluerf", "无线"], "按键": ["button", "按键"], "继电器": ["继电器", "relay"],
       "红外": ["ir_", "红外"]}
for kw, marks in SYN.items():
    rc, out, _ = run(["twen_kit.py", "search", kw, "--json"])
    okj = rc == 0
    if okj:
        j = json.loads(out)
        top = " ".join((h.get("type", "") + " " + h.get("name", "") + " " + h.get("note", ""))
                       for h in j.get("hits", [])[:5]).lower()
        check(any(m.lower() in top for m in marks), "同义词 %s 命中目标 %s: %s" % (kw, marks, top[:80]))
    else:
        check(False, "search %s exit=%s" % (kw, rc))

# ---------- 5. JSON / 退出码 / 三入口一致（P1-10/11/13） ----------
rc, out, _ = run(["../twen.py", "doctor", "--json"])
try:
    dj = json.loads(out)
except Exception:
    dj = {}
check(rc == 0 and dj.get("ok") is True and "core" in dj and "ide" in dj, "doctor --json 核心 ok")
rc, out, _ = run(["../twen.py", "version", "--json"])
check(rc == 0 and "1.3.0" in out, "version --json 含版本")
rc, out, _ = run(["../twen.py", "__no_such_cmd__"])
check(rc == 2, "未知子命令退出码 2（实际 %s）" % rc)
rc, out, _ = run(["twen_kit.py", "get", "no_such_block_xyz", "--json"])
check(rc in (1, 2, 3), "get 未知块退出码 1/2/3（实际 %s）" % rc)
rc, out, _ = run(["twen_kit.py", "who", "不存在的功能词xyz", "--json"])
check(rc in (0, 1), "who 未知词可运行（实际 %s）" % rc)

# ---------- 6. lint 加严 10 类坏工程（P1-12） ----------
def wrap(body, board="asr_pro"):
    return ('<xml xmlns="http://www.w3.org/1999/xhtml"><block type="setup" id="s1"><statement name="DO">'
            + body + '</statement></block></xml>\n'
            '<!-- edittype="%s" -->\n<!-- officialLib="[]" -->\n<!-- personalLib="[]" -->\n' % board)

def lint(src, raw=None, board=None, profile=None):
    errs, warns, infos, n = hd_lint.lint_xml(src, "t.hd", board, profile, raw_bytes=raw)
    return errs + warns

okblk = '<block type="gpio_digitalw" id="b1"><value name="PIN"><shadow type="pins_digital" id="p1"><field name="PIN">20</field></shadow></value><value name="hg"><shadow type="pins_value" id="p2"><field name="PIN">1</field></shadow></value></block>'
BAD = {
    "malformed": lambda: [lint('<xml><block type="setup" id="s1">')],
    "dup_id": lambda: [lint(wrap(okblk + okblk))],
    "missing_type": lambda: [lint(wrap('<block id="zz1"></block>'))],
    "bad_officialLib": lambda: [lint(wrap('') .replace('officialLib="[]"', 'officialLib="not-array"'))],
    "bom": lambda: [lint(wrap(''), raw=b'\xef\xbb\xbf' + wrap('').encode('utf-8'))],
    "tail_comment": lambda: [lint('<xml xmlns="http://www.w3.org/1999/xhtml"><block type="setup" id="s1"></block><!-- edittype="asr_pro" --></xml>')],
    "bad_edittype": lambda: [lint(wrap('', board="no_such_board_xyz"))],
    "pin_oob": lambda: [lint(wrap(okblk.replace('>20<', '>99<')), profile="asrpro_v5")],
    "unknown_block": lambda: [lint(wrap('<block type="no_such_block_xyz" id="u1"></block>'))],
    "fffd": lambda: [lint(wrap('') + '\ufffd\n')],
}
for name, f in BAD.items():
    try:
        msgs = sum(f(), [])
        check(bool(msgs), "lint 坏工程[%s]应报错/警告: %s" % (name, msgs[:2]))
    except Exception as e:
        check(False, "lint 坏工程[%s]异常: %s" % (name, e))

# CLI --json 与退出码
tf = os.path.join(tempfile.gettempdir(), "tw_bad_lint_test.hd")
open(tf, "w", encoding="utf-8").write('<xml><block type="setup" id="s1">')
rc, out, _ = run(["hd_lint.py", tf, "--json"])
j = json.loads(out) if out.strip().startswith("{") else {}
check(rc == 1 and j.get("ok") is False and j.get("error_count", 0) > 0, "hd_lint CLI --json 坏工程 exit=1")
try:
    os.remove(tf)
except OSError:
    pass

# ---------- 7. 新文档存在（P2-15~18） ----------
for rel in ("references/56-data-update.md", "references/58-install-and-clients.md",
            "references/59-permission-levels.md", "twen.sh", "twen.cmd",
            "docs-user/快速上手.md", "docs-user/常见失败对照.md",
            "docs-user/报错提交模板.md", "docs-user/一页纸说明.md"):
    check(os.path.isfile(os.path.join(ROOT, rel)), "存在 %s" % rel)

# 计数一致
rc, out, err = run(["gen_counts.py", "--check"])
check(rc == 0, "gen_counts --check 通过（rc=%s %s）" % (rc, (out + err).strip()[-120:]))

print("\nP2 特性回归：%d 项检查，%d 失败" % (N, len(FAILS)))
if FAILS:
    print("FAILED")
    sys.exit(1)
print("ALL PASS")