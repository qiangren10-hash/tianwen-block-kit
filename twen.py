#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""twen.py — 天问Block 技能统一入口（跨平台，Python 3.6+）。

用法：
  python twen.py doctor [--json]               # 自检：核心知识库 与 IDE 安装 分开报告（IDE 未装不算失败）
  python twen.py search <关键词> [板型] [--json]
  python twen.py who <块type> [--json]
  python twen.py libinfo <库id|名> [--json]
  python twen.py get <主板> <块type> [--json]
  python twen.py err <报错原文或关键词>
  python twen.py docs <关键词> [--json]
  python twen.py sample <关键词> [--json]
  python twen.py lint <file.hd> [--json] [--board X] [--profile Y]
  python twen.py boards [--json]
  python twen.py twb [--json]
  python twen.py version [--json]

退出码（统一）：0 成功；1 未找到/校验不通过；2 用法或输入错误；3 环境/数据缺失。
"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPTS = os.path.join(HERE, "scripts")
sys.path.insert(0, SCRIPTS)
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

VERSION = "1.3.0-p2"
PY = sys.executable or "python"
EXIT_OK, EXIT_NOT_FOUND, EXIT_USAGE, EXIT_ENV = 0, 1, 2, 3

def run_script(name, args):
    """调用 scripts/ 下的既有工具，透传退出码（已有安全编码处理的不用重复包）"""
    p = os.path.join(SCRIPTS, name)
    if not os.path.isfile(p):
        msg = "缺脚本: %s" % p
        if "--json" in args:
            print(json.dumps({"ok": False, "error": msg, "exit": EXIT_ENV}, ensure_ascii=False))
        else:
            print(msg, file=sys.stderr)
        return EXIT_ENV
    return subprocess.run([PY, p] + args).returncode

def data_dir():
    cands = [os.path.join(SCRIPTS, "data"), os.path.join(HERE, "data"),
             os.path.join(HERE, "references"),
             os.path.normpath(os.path.join(HERE, "..", "..", "knowledge-base")),
             os.path.normpath(os.path.join(HERE, "..", "knowledge-base"))]
    for c in cands:
        if os.path.isfile(os.path.join(c, "_blocks_raw.json")):
            return c
    return None

def _extract_json(text):
    if not text:
        return {"ok": False}
    text = text.strip()
    try:
        return json.loads(text)
    except Exception:
        pass
    start = text.find("{")
    while start != -1:
        try:
            obj, _ = json.JSONDecoder().raw_decode(text[start:])
            if isinstance(obj, dict):
                return obj
        except Exception:
            pass
        start = text.find("{", start + 1)
    return {"ok": False}

def cmd_doctor(argv):
    as_json = "--json" in argv
    report = {"cmd": "doctor", "version": VERSION, "core": {}, "optional": {}, "ide": {}, "next": []}
    # 1. 核心知识库（决定整体成败）
    d = data_dir()
    need = ["_blocks_raw.json", "_official_libs_all.json", "_lib_block_map.json", "_errors.json",
            "board_registry.json", "pin_map.json"]
    core_ok = True
    if d:
        missing = [f for f in need if not os.path.isfile(os.path.join(d, f))]
        report["core"]["data_dir"] = d
        report["core"]["missing"] = missing
        if missing:
            core_ok = False
            report["next"].append("补数据文件: " + ", ".join(missing))
    else:
        core_ok = False
        report["core"]["data_dir"] = None
        report["core"]["missing"] = need
        report["next"].append("数据目录未找到（应位于 scripts/data/）")
    report["core"]["ok"] = core_ok
    # 2. 可选素材（不影响核心能力）
    dt = os.path.join(HERE, "docs-twdocs")
    report["optional"]["docs_twdocs"] = (sum(len(f) for _, _, f in os.walk(dt))
                                         if os.path.isdir(dt) else None)
    corpus = os.path.join(HERE, "corpus")
    report["optional"]["corpus_hd"] = (sum(1 for _, _, f in os.walk(corpus) for x in f if x.endswith(".hd"))
                                       if os.path.isdir(corpus) else None)
    report["optional"]["mcp_bridge"] = os.path.isfile(os.path.join(SCRIPTS, "find_mcp.py"))
    # 3. IDE 安装探测（只读探测；没装不算失败，也不写环境变量）
    twb = {"ok": False}
    det = os.path.join(SCRIPTS, "detect_twb.py")
    if os.path.isfile(det):
        try:
            r = subprocess.run([PY, det, "--quiet"], capture_output=True, text=True, timeout=20)
            twb = _extract_json(r.stdout)
        except Exception as e:
            twb = {"ok": False, "error": str(e)}
    report["ide"] = {"installed": bool(twb.get("ok")), "twb": twb.get("twb"), "source": twb.get("source"),
                     "version": twb.get("version"), "board": twb.get("board"),
                     "note": ("已安装，可做导入/编译/烧录" if twb.get("ok")
                              else "未检测到天问Block 安装；查块/search/who/lint 不受影响，只影响导入/编译/烧录")}
    if not twb.get("ok"):
        report["next"].append("如需导入/编译：安装天问Block 后运行 twen.py twb 确认路径（可选）")
    report["ok"] = core_ok
    if as_json:
        print(json.dumps(report, ensure_ascii=False, indent=1))
        return EXIT_OK if core_ok else EXIT_ENV

    print("== twen doctor 环境自检（v%s）==" % VERSION)
    print("[核心知识库] " + ("OK  数据目录: %s（%d 项齐全）" % (d, len(need)) if core_ok else "FAIL  缺: %s" % ", ".join(report["core"].get("missing", []))))
    opt = report["optional"]
    print("[可选素材]   官方文档 %s 个 md；语料 %s 个 .hd；MCP 桥 %s" % (
        opt["docs_twdocs"] if opt["docs_twdocs"] is not None else "未随包",
        opt["corpus_hd"] if opt["corpus_hd"] is not None else "未随包",
        "有" if opt["mcp_bridge"] else "无"))
    print("[IDE 安装]   " + ("已检测到: %s（v%s，主板 %s）" % (report["ide"]["twb"], report["ide"]["version"], report["ide"]["board"])
                              if report["ide"]["installed"] else "未检测到 —— 查块/search/who/lint 照常用，只影响导入/编译/烧录"))
    print("自检结论:", "核心可用" if core_ok else "核心缺失（见上）", "|", "IDE 已装" if report["ide"]["installed"] else "IDE 未装（不影响查证与 lint）")
    if report["next"]:
        print("下一步:", "；".join(report["next"]))
    return EXIT_OK if core_ok else EXIT_ENV

def _search_docs(kw):
    kw = kw.lower()
    hits = []
    bases = []
    dt = os.path.join(HERE, "docs-twdocs")
    if os.path.isdir(dt):
        bases.append(dt)
    bases.append(os.path.join(HERE, "references"))
    for base in bases:
        for dirpath, _, files in os.walk(base):
            for fn in files:
                if not fn.endswith(".md"):
                    continue
                p = os.path.join(dirpath, fn)
                try:
                    t = open(p, encoding="utf-8", errors="ignore").read()
                except Exception:
                    continue
                tl = t.lower()
                if kw in tl or kw in fn.lower():
                    score = 3 * tl.count(kw) + (5 if kw in fn.lower() else 0)
                    idx = tl.find(kw)
                    line = t[max(0, idx - 60):idx + 120].replace("\n", " ").strip()
                    hits.append({"score": score, "file": os.path.relpath(p, HERE), "snippet": line[:160]})
    hits.sort(key=lambda x: -x["score"])
    return hits

def cmd_docs(argv):
    as_json = "--json" in argv
    rest = [a for a in argv if a != "--json"]
    if not rest:
        if as_json:
            print(json.dumps({"ok": False, "cmd": "docs", "error": "用法: docs <关键词>"}, ensure_ascii=False))
        else:
            print("用法: docs <关键词>")
        return EXIT_USAGE
    kw = rest[0]
    hits = _search_docs(kw)
    if as_json:
        print(json.dumps({"ok": bool(hits), "cmd": "docs", "keyword": kw, "total": len(hits), "hits": hits[:8]}, ensure_ascii=False, indent=1))
        return EXIT_OK if hits else EXIT_NOT_FOUND
    if not hits:
        print("没查到含「%s」的文档。可换关键词，或查 references/40、48 号索引文档。" % kw)
        return EXIT_NOT_FOUND
    print("命中 %d 个文件，按相关度：" % len(hits))
    for h in hits[:8]:
        print("  [%d] %s" % (h["score"], h["file"]))
        print("      …%s…" % h["snippet"][:120])
    return EXIT_OK

def _search_samples(kw):
    corpus = os.path.join(HERE, "corpus")
    if not os.path.isdir(corpus):
        return None
    kw = kw.lower()
    hits = []
    for dirpath, _, files in os.walk(corpus):
        for fn in files:
            if not fn.endswith(".hd"):
                continue
            p = os.path.join(dirpath, fn)
            if kw in fn.lower():
                hits.append(os.path.relpath(p, HERE))
                continue
            try:
                if kw in open(p, encoding="utf-8", errors="ignore").read(40000).lower():
                    hits.append(os.path.relpath(p, HERE))
            except Exception:
                pass
    return hits

def cmd_sample(argv):
    as_json = "--json" in argv
    rest = [a for a in argv if a != "--json"]
    if not rest:
        if as_json:
            print(json.dumps({"ok": False, "cmd": "sample", "error": "用法: sample <关键词>"}, ensure_ascii=False))
        else:
            print("用法: sample <关键词>")
        return EXIT_USAGE
    kw = rest[0]
    hits = _search_samples(kw)
    if hits is None:
        if as_json:
            print(json.dumps({"ok": False, "cmd": "sample", "error": "语料未随包分发"}, ensure_ascii=False))
        else:
            print("语料未随包分发")
        return EXIT_ENV
    if as_json:
        print(json.dumps({"ok": bool(hits), "cmd": "sample", "keyword": kw, "total": len(hits), "hits": hits[:10]}, ensure_ascii=False, indent=1))
        return EXIT_OK if hits else EXIT_NOT_FOUND
    if not hits:
        print("语料中没有含「%s」的工程" % kw)
        return EXIT_NOT_FOUND
    print("命中 %d 个工程：" % len(hits))
    for p in hits[:10]:
        print("  " + p)
    return EXIT_OK

def main():
    a = sys.argv[1:]
    as_json = "--json" in a
    a_nojson = [x for x in a if x != "--json"]
    if not a_nojson or a_nojson[0] in ("-h", "--help", "help"):
        if as_json:
            print(json.dumps({"ok": True, "cmd": "help", "usage": "doctor/search/who/get/libinfo/libs/boards/lint/err/docs/sample/twb/version"}, ensure_ascii=False))
            return EXIT_OK
        print(__doc__)
        return EXIT_OK
    cmd, rest = a_nojson[0], a[1:]
    if cmd == "version":
        info = {"ok": True, "cmd": "version", "version": VERSION, "python": sys.version.split()[0], "platform": sys.platform}
        if as_json:
            print(json.dumps(info, ensure_ascii=False))
        else:
            print("twen.py %s (python %s, %s)" % (VERSION, info["python"], info["platform"]))
        return EXIT_OK
    if cmd == "doctor":
        return cmd_doctor(a[1:])
    if cmd == "twb":
        return run_script("detect_twb.py", rest)
    if cmd == "lint":
        return run_script("hd_lint.py", a[1:])
    if cmd == "err":
        return run_script("err_lookup.py", rest)
    if cmd in ("search", "who", "libinfo", "libs", "get", "boards"):
        return run_script("twen_kit.py", [cmd] + rest)
    if cmd == "kw":
        return run_script("gen_keywords.py", rest)
    if cmd == "docs":
        return cmd_docs(a[1:])
    if cmd == "sample":
        return cmd_sample(a[1:])
    if as_json:
        print(json.dumps({"ok": False, "cmd": cmd, "error": "未知命令: %s" % cmd}, ensure_ascii=False))
        return EXIT_USAGE
    print(__doc__)
    return EXIT_USAGE

if __name__ == "__main__":
    sys.exit(main())