#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""天问Block 一体化查询工具（零依赖，Python 3.6+）。

内置块和官方/共享库块一起搜。
数据文件在 data/ 目录：
  _blocks_raw.json / _official_libs_all.json / _lib_block_map.json
  board_registry.json（板型注册表，P1-8）/ synonyms.json（中文同义词，P1-7）
  pin_map.json（引脚真源）

命令：
  search <关键词> [板型] [--json]   按功能搜块（内置+库块；支持中文同义词展开）
  get <板型> <块type> [--json]      查内置块完整定义；查不到会提示库块/下一步
  libinfo <库id|库名关键词> [--json] 查库：id/版本/适用板型/块清单
  who <块type> [--json]             反查库，并给可粘贴的 canonical officialLib 尾注释
  libs [板型] [--json]              列库市场清单（按板型过滤）
  boards [--json]                   列板型注册表（真实板型 + 伪分类标注）

退出码（全命令统一，P1-10）：
  0 成功  1 未找到/校验不通过  2 用法或输入错误  3 数据/环境缺失

officialLib 唯一正确写法（canonical）：
  <!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->
  对象数组；id 为数字、version 为字符串；version 由 who/libinfo 回填，不手写记忆。
  历史写法 [154] 或 {"id":"154",...} 已废弃，禁止生成。
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")

EXIT_OK, EXIT_NOT_FOUND, EXIT_USAGE, EXIT_ENV = 0, 1, 2, 3

_cache = {}

def load(name):
    if name not in _cache:
        with open(os.path.join(DATA, name), encoding="utf-8") as f:
            _cache[name] = json.load(f)
    return _cache[name]

def _registry():
    try:
        return load("board_registry.json")
    except Exception:
        return {"boards": []}

def _squash(s):
    return str(s).lower().replace("-", "").replace("_", "").replace(" ", "")

def norm_board(b):
    """板型别名 → 注册表内部板键（P1-8）。未知值原样小写返回。"""
    if not b:
        return b
    reg = _registry()
    key = _squash(b)
    for item in reg.get("boards", []):
        if _squash(item["id"]) == key:
            return item["id"]
        for a in item.get("aliases", []):
            if _squash(a) == key:
                return item["id"]
    return str(b).lower()

def board_entry(b):
    """注册表条目（找不到返回 None）。"""
    nb = norm_board(b)
    for item in _registry().get("boards", []):
        if item["id"] == nb:
            return item
    return None

def is_pseudo_board(b):
    return norm_board(b) in set(_registry().get("pseudo_boards", []))

def match_board(core_list, board):
    """库块 core 是否命中指定板型：注册表 lib_cores 命中即算（含历史 asrpro↔asr_pro 等价位）。"""
    if not board:
        return True
    nb = norm_board(board)
    cands = {str(board).lower(), nb.lower(),
             str(board).lower().replace("-", "_"), nb.lower().replace("-", "_")}
    legacy = str(board).lower().replace("asrpro", "asr_pro")
    cands.add(legacy)
    ent = board_entry(board)
    if ent:
        cands |= {str(c).lower() for c in ent.get("lib_cores", [])}
    return any(str(c).lower() in cands for c in core_list)

def synonym_terms(kw):
    """返回 (主词小写, [同义词...])（P1-7；数据在 synonyms.json，不在提示词里）。"""
    k = str(kw).lower().strip()
    try:
        terms = load("synonyms.json").get("terms", {})
    except Exception:
        terms = {}
    syns = terms.get(k) or terms.get(str(kw).strip()) or []
    return k, [str(s) for s in syns]

def _search(kw, board=None):
    """内部检索：返回 (hits, meta)。hits 元素 = (来源, 名称, 块type, 说明)，与旧版兼容。"""
    k, syns = synonym_terms(kw)
    terms = [(k, 0)] + [(s.lower(), 1) for s in syns]
    nb = norm_board(board)
    best = {}
    seq = 0

    def push(key, tier, item):
        nonlocal seq
        if key not in best:
            best[key] = (tier, seq, item)
            seq += 1
        elif tier < best[key][0]:
            best[key] = (tier, seq, item)
            seq += 1

    raw = {}
    try:
        raw = load("_blocks_raw.json")
    except Exception:
        raw = {}
    for term, synflag in terms:
        base_tier = 2 if synflag == 0 else 1
        for bk, blocks in raw.items():
            if board and nb and bk != nb:
                continue
            for t, v in blocks.items():
                tl = t.lower()
                if term in tl or term in json.dumps(v, ensure_ascii=False).lower():
                    msg = v.get("message") or v.get("msg") or ""
                    if isinstance(msg, list):
                        msg = " ".join(str(x) for x in msg)
                    tier = 0 if (synflag == 0 and tl == k) else base_tier
                    push(("内置", bk, t), tier, ("内置", bk, t, str(msg)[:60]))

    libs = []
    try:
        libs = sorted(load("_official_libs_all.json"), key=lambda x: x["id"])
    except Exception:
        pass
    for term, synflag in terms:
        for i in libs:
            core_hit = match_board(i["core"], board) if board else True
            if board and not core_hit:
                # 指定板型：库 core 不匹配 → 整库跳过（库名命中也不得绕过）
                continue
            lib_name_hit = term in str(i["title"]).lower() or term in str(i["dirName"]).lower()
            for t in i["blockTypes"]:
                if term in t.lower() or lib_name_hit:
                    type_hit = term in t.lower()
                    if t.lower() == k:
                        tier = 0
                    elif type_hit:
                        tier = 1 if synflag else 2
                    else:
                        tier = 3 if synflag else 4
                    push(("库%s" % i["id"], str(i["title"]), t),
                         tier, ("库%s" % i["id"], i["title"], t, "适用: %s" % "/".join(i["core"])))

    ranked = sorted(best.values(), key=lambda x: (x[0], x[1]))
    hits = [(tier, item) for tier, _, item in ranked]
    meta = {"keyword": k, "board": nb if board else None,
            "synonyms": syns, "total": len(hits)}
    return hits, meta

def search(kw, board=None):
    """按关键词搜块（内置块 + 官方/共享库块），返回 [(来源, 名称, 块type, 说明)]。

    板型过滤规则（P0-1）：指定 board 时库块只从 core 命中的库出，库名命中不能绕过。
    中文同义词（P1-7）：synonyms.json 展开，主词命中排前、同义词命中排后。
    排序：精确块 type 命中排最前。
    """
    hits, _ = _search(kw, board)
    return [h for _, h in hits]

def who(t):
    bm = load("_lib_block_map.json")
    return bm.get(t)

def lib_version_map():
    """库 id(str) → 市场版本号(str)（版本以 _official_libs_all.json 为唯一真源）。"""
    return {str(i["id"]): str(i["version"]) for i in load("_official_libs_all.json")}

def official_lib_snippet(lib_ids):
    """canonical officialLib 片段：对象数组，id 数字 + version 字符串，紧凑 JSON。"""
    ver = lib_version_map()
    items = []
    for x in lib_ids:
        sid = str(x)
        items.append({"id": int(sid) if sid.isdigit() else sid, "version": ver.get(sid, "")})
    return json.dumps(items, ensure_ascii=False, separators=(",", ":"))

def official_lib_line(lib_ids):
    """可直接粘贴的 officialLib 尾注释整行。"""
    return '<!-- officialLib="%s" -->' % official_lib_snippet(lib_ids)

def get(board, t):
    raw = load("_blocks_raw.json")
    b = norm_board(board)
    return raw.get(b, {}).get(t)

def get_detail(board, t):
    """查内置块；查不到时说明原因与下一步（P1-11）。返回 (kind, block_or_extra)。"""
    nb = norm_board(board)
    v = get(board, t)
    if v is not None:
        return "ok", v
    if is_pseudo_board(board):
        return "pseudo_board", None
    lib_hits = who(t)
    if lib_hits:
        return "lib_block", lib_hits
    raw = load("_blocks_raw.json")
    other = sorted(bk for bk, blocks in raw.items() if t in blocks and not is_pseudo_board(bk))
    if other:
        return "other_board", other
    return "unknown", None

def libinfo(key):
    libs = load("_official_libs_all.json")
    out = []
    for i in libs:
        if str(i["id"]) == str(key) or key.lower() in str(i["title"]).lower() or key.lower() in i["dirName"].lower():
            out.append(i)
    return out

# ---------------------------------------------------------------------------
# CLI（P1-10：所有命令支持 --json，退出码统一）
# ---------------------------------------------------------------------------
def _emit(obj, as_json):
    if as_json:
        print(json.dumps(obj, ensure_ascii=False, indent=1))
    return obj

def _cli_search(argv, as_json):
    if len(argv) < 1:
        _emit({"ok": False, "cmd": "search", "error": "用法: search <关键词> [板型]"}, as_json); return EXIT_USAGE
    kw = argv[0]
    board = argv[1] if len(argv) > 1 else None
    try:
        ranked, meta = _search(kw, board)
    except FileNotFoundError as e:
        _emit({"ok": False, "cmd": "search", "error": "数据缺失: %s" % e}, as_json); return EXIT_ENV
    shown = ranked[:40]
    if as_json:
        _emit({"ok": True, "cmd": "search", "keyword": kw,
               "board": meta["board"], "synonyms": meta["synonyms"],
               "total": meta["total"], "limit": 40,
               "hits": [{"source": h[0], "name": h[1], "type": h[2], "note": h[3],
                         "relevance": ("exact_type" if tier == 0 else ("synonym" if tier >= 2 else "match"))}
                        for tier, h in shown]}, True)
        return EXIT_OK
    print("命中 %d 条：%s" % (meta["total"], ("（同义词展开: %s）" % "、".join(meta["synonyms"])) if meta["synonyms"] else ""))
    for src, name, t, note in (h for _, h in shown):
        print("  [%s] %s | %s | %s" % (src, name, t, note))
    if meta["total"] > 40:
        print("  …（其余 %d 条省略，可用 --json 取结构化结果或换更精确关键词）" % (meta["total"] - 40))
    return EXIT_OK if meta["total"] else EXIT_NOT_FOUND

def _cli_get(argv, as_json):
    if len(argv) < 2:
        _emit({"ok": False, "cmd": "get", "error": "用法: get <板型> <块type>（板型如 asrpro / stc8 / ch32v003 / twen_asr；示例: get asrpro asr_id）"}, as_json); return EXIT_USAGE
    board, t = argv[0], argv[1]
    try:
        kind, val = get_detail(board, t)
    except FileNotFoundError as e:
        _emit({"ok": False, "cmd": "get", "error": "数据缺失: %s" % e}, as_json); return EXIT_ENV
    nb = norm_board(board)
    if kind == "ok":
        if as_json:
            _emit({"ok": True, "cmd": "get", "board": nb, "type": t, "block": val}, True)
        else:
            print(json.dumps(val, ensure_ascii=False, indent=1))
        return EXIT_OK
    if as_json:
        _emit({"ok": False, "cmd": "get", "board": nb, "type": t, "reason": kind,
               "libs": [{"id": x["id"], "title": x["title"], "core": x["core"]} for x in val] if kind == "lib_block" else val,
               "next": ("用 libinfo %s 查库详情 / who %s 取 officialLib 片段" % (val[0]["id"], t)) if kind == "lib_block"
                       else ("换板型：块在 %s" % "/".join(val) if kind == "other_board" else
                             "用 search <功能词> 查块；仍查不到按缺口报告，不要编造")}, True)
    else:
        if kind == "lib_block":
            print("内置块里没有 `%s`（板型 %s）——它是官方/共享库块：" % (t, nb))
            for x in val:
                print("  库 %s %s | 适用: %s" % (x["id"], x["title"], "/".join(x["core"])))
            print("  下一步: libinfo %s / who %s" % (val[0]["id"], t))
        elif kind == "other_board":
            print("板型 %s 的内置块里没有 `%s`；它在这些板型里存在: %s" % (nb, t, ", ".join(val)))
            print("  下一步: 确认板型后 get <板型> %s；或用 search 查库块" % t)
        elif kind == "pseudo_board":
            print("`%s` 不是真实板型（伪分类桶），请用 boards 查看真实板型列表" % board)
        else:
            print("未查到块 `%s`（板型 %s）。下一步：1) search <功能词> 查内置+库块；2) who %s 看是否属某个库；3) 仍未查到就按缺口报告，不要编造块名。" % (t, nb, t))
    return EXIT_NOT_FOUND

def _cli_who(argv, as_json):
    if len(argv) < 1:
        _emit({"ok": False, "cmd": "who", "error": "用法: who <块type>"}, as_json); return EXIT_USAGE
    t = argv[0]
    try:
        r = who(t)
    except FileNotFoundError as e:
        _emit({"ok": False, "cmd": "who", "error": "数据缺失: %s" % e}, as_json); return EXIT_ENV
    ver = lib_version_map()
    if r:
        matches = []
        for x in r:
            sid = str(x["id"])
            matches.append({"id": x["id"], "title": x["title"], "version": ver.get(sid, ""),
                            "core": x["core"], "official_lib_line": official_lib_line([sid])})
        if as_json:
            _emit({"ok": True, "cmd": "who", "type": t, "matches": matches,
                   "next": "按工程实际用到的库挑一个/多个，合并进同一行 officialLib（见 references/41）"}, True)
        else:
            for m in matches:
                print("  库 %s %s v%s | 适用: %s" % (m["id"], m["title"], m["version"], "/".join(m["core"])))
                print("    可粘贴尾注释: %s" % m["official_lib_line"])
            print("  → 以上每行按工程实际用到的库挑一个/多个，合并进同一行 officialLib（写法和规则见 references/41 号）")
        return EXIT_OK
    if as_json:
        _emit({"ok": False, "cmd": "who", "type": t, "matches": [],
               "next": "search <关键词> 查内置/库块；内置块用 get <板型> <type>；仍查不到按缺口报告，不要编造"}, True)
    else:
        print("未在 813 个官方/共享库中查到 `%s`。" % t)
        print("  下一步: 1) search <关键词> 看它是不是内置块或别名词；2) get <板型> %s 只查内置块；3) 仍查不到就作为缺口上报，不要编造块名。" % t)
    return EXIT_NOT_FOUND

def _cli_libinfo(argv, as_json):
    if len(argv) < 1:
        _emit({"ok": False, "cmd": "libinfo", "error": "用法: libinfo <库id|库名关键词>"}, as_json); return EXIT_USAGE
    try:
        res = libinfo(argv[0])
    except FileNotFoundError as e:
        _emit({"ok": False, "cmd": "libinfo", "error": "数据缺失: %s" % e}, as_json); return EXIT_ENV
    if as_json:
        _emit({"ok": bool(res), "cmd": "libinfo", "key": argv[0],
               "libs": [{"id": i["id"], "title": i["title"], "version": i["version"],
                          "core": i["core"], "blockTypes": i["blockTypes"],
                          "official_lib_line": official_lib_line([i["id"]])} for i in res]}, True)
    else:
        for i in res:
            print("id=%s %s v%s | 适用: %s" % (i["id"], i["title"], i["version"], "/".join(i["core"])))
            print("  块(%d): %s" % (len(i["blockTypes"]), ", ".join(i["blockTypes"][:15])))
            print("  可粘贴尾注释: %s" % official_lib_line([i["id"]]))
        if not res:
            print("未查到库「%s」。下一步: libs <板型> 列清单，或 search <功能词> 反查" % argv[0])
    return EXIT_OK if res else EXIT_NOT_FOUND

def _cli_libs(argv, as_json):
    board = argv[0] if argv else None
    try:
        libs = load("_official_libs_all.json")
    except FileNotFoundError as e:
        _emit({"ok": False, "cmd": "libs", "error": "数据缺失: %s" % e}, as_json); return EXIT_ENV
    rows = []
    for i in sorted(libs, key=lambda x: x["id"]):
        if board and not match_board(i["core"], board):
            continue
        rows.append({"id": i["id"], "title": i["title"], "version": i["version"],
                     "blocks": len(i["blockTypes"]), "core": i["core"]})
    if as_json:
        _emit({"ok": True, "cmd": "libs", "board": norm_board(board) if board else None,
               "count": len(rows), "libs": rows}, True)
    else:
        for r in rows:
            print("  %s | %s | v%s | %d块 | %s" % (r["id"], r["title"], r["version"], r["blocks"], "/".join(r["core"])))
        print("共 %d 库" % len(rows))
    return EXIT_OK

def _cli_boards(as_json):
    raw = load("_blocks_raw.json")
    reg = _registry()
    out = []
    registered = set()
    for item in reg.get("boards", []):
        bid = item["id"]
        registered.add(bid)
        out.append({"id": bid, "display": item.get("display", bid), "edittype": item.get("edittype"),
                    "aliases": item.get("aliases", []), "count": len(raw.get(bid, {})),
                    "pseudo": bool(item.get("pseudo")), "char_mode": bool(item.get("char_mode"))})
    for bk in sorted(set(raw) - registered):
        out.append({"id": bk, "display": bk, "edittype": None, "aliases": [], "count": len(raw[bk]), "pseudo": True})
    if as_json:
        _emit({"ok": True, "cmd": "boards", "real_boards": [x["id"] for x in out if not x["pseudo"] and not x.get("char_mode")],
               "pseudo_boards": [x["id"] for x in out if x["pseudo"]], "boards": out}, True)
    else:
        print("真实板型：")
        for x in out:
            if not x["pseudo"] and not x.get("char_mode"):
                print("  %s: %d 块  (%s)" % (x["id"], x["count"], x["display"]))
        print("字符编程：")
        for x in out:
            if x.get("char_mode"):
                print("  %s: %d 块  (%s)" % (x["id"], x["count"], x["display"]))
        print("伪分类（不是真实板型，只作数据桶）：")
        for x in out:
            if x["pseudo"]:
                print("  %s: %d 块" % (x["id"], x["count"]))
    return EXIT_OK

def main():
    argv = sys.argv[1:]
    as_json = "--json" in argv
    argv = [a for a in argv if a != "--json"]
    if not argv:
        if as_json:
            _emit({"ok": False, "cmd": None, "error": "缺子命令", "usage": "search/get/who/libinfo/libs/boards"}, True)
            return EXIT_USAGE
        print(__doc__)
        return EXIT_USAGE
    cmd, rest = argv[0], argv[1:]
    try:
        if cmd == "search":
            return _cli_search(rest, as_json)
        if cmd == "get":
            return _cli_get(rest, as_json)
        if cmd == "who":
            return _cli_who(rest, as_json)
        if cmd == "libinfo":
            return _cli_libinfo(rest, as_json)
        if cmd == "libs":
            return _cli_libs(rest, as_json)
        if cmd == "boards":
            return _cli_boards(as_json)
    except FileNotFoundError as e:
        _emit({"ok": False, "cmd": cmd, "error": "数据缺失: %s" % e}, as_json); return EXIT_ENV
    if as_json:
        _emit({"ok": False, "cmd": cmd, "error": "未知命令: %s" % cmd}, True)
        return EXIT_USAGE
    print(__doc__)
    return EXIT_USAGE

if __name__ == "__main__":
    sys.exit(main())