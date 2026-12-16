#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""hd_lint.py — 天问Block 图形工程生成前校验器。

导入软件之前把工程查一遍：假块名、缺库、库版本不对、字段名错、id 重复，全拦在导入前。

用法：
  python hd_lint.py <file.hd>            # 校验一个工程
  python hd_lint.py <file.hd> --board asr_pro   # 手动指定板型（默认从尾注释读）

退出码：有 error 返回 1，全过返回 0。
"""
import json
import os
import re
import sys
import difflib
import random
import string
from xml.dom import minidom

def data_dirs():
    """数据目录候选：包内 data/ 与仓库 knowledge-base/"""
    here = os.path.dirname(os.path.abspath(__file__))
    cands = [
        os.path.join(here, "data"),
        os.path.normpath(os.path.join(here, "..", "knowledge-base")),
        os.path.normpath(os.path.join(here, "..", "..", "knowledge-base")),
    ]
    return [c for c in cands if os.path.isdir(c)]

def load_json(name):
    for d in data_dirs():
        p = os.path.join(d, name)
        if os.path.exists(p):
            return json.load(open(p, encoding="utf-8"))
    return None

JS_ROOT_CANDS = []
def js_root():
    here = os.path.dirname(os.path.abspath(__file__))
    for c in (
        os.path.normpath(os.path.join(here, "..", "tools", "official-libs-js")),
        os.path.normpath(os.path.join(here, "official-libs-js")),
        os.path.normpath(os.path.join(here, "..", "..", "tools", "official-libs-js")),
    ):
        if os.path.isdir(c):
            return c
    return None

# ---- 个人库块家族 → personalLib 名 ----
PERSONAL_FAMILIES = {"asr_lu_mp3": "ASR_LU_MP3"}
# edittype → _blocks_raw.json 板键
BOARD_KEY = {"asr_pro": "asrpro", "asr_pro_e": "asrpro_e", "asr_mcu": "asr_mcu",
             "twen_asr": "twen_asr", "stc8": "stc8", "ch32v003": "ch32v003"}

def esc_unescape(s):
    s = str(s or "")
    return s.replace("\\u003C", "<").replace("\\u003E", ">").replace("\\u0022", '"').replace("\\/", "/").replace('\\"', '"')

def lib_block_defs(lib_ids):
    """解析已下载 JS 拿库块的 value/statement/field/dropdown 定义。"""
    root = js_root()
    out = {}
    if not root:
        return out
    DROPDOWN = re.compile(r"new Blockly\.FieldDropdown\((?:[\s\S]*?)\)\s*,\s*\"(\w+)\"")
    VALIN = re.compile(r"appendValueInput\(\"(\w+)\"\)")
    STIN = re.compile(r"appendStatementInput\(\"(\w+)\"\)")
    FIELD_NAMED = re.compile(r"appendField\([^,\)]+,\s*\"(\w+)\"\)")
    BLOCK_SEG = re.compile(r"Blockly\.Blocks\[\'([^\']+)\'\]\s*=")
    for lid in lib_ids:
        libdir = os.path.join(root, str(lid))
        if not os.path.isdir(libdir):
            continue
        for r, _, files in os.walk(libdir):
            for fn in files:
                p = os.path.join(r, fn)
                if "/blocks/" not in p.replace("\\", "/"):
                    continue
                try:
                    src = open(p, encoding="utf-8", errors="ignore").read()
                except Exception:
                    continue
                parts = BLOCK_SEG.split(src)
                for i in range(1, len(parts), 2):
                    t, body = parts[i], parts[i + 1]
                    d = {"values": set(), "statements": set(), "fields": set()}
                    for m in VALIN.finditer(body):
                        d["values"].add(m.group(1))
                    for m in STIN.finditer(body):
                        d["statements"].add(m.group(1))
                    for m in FIELD_NAMED.finditer(body):
                        d["fields"].add(m.group(1))
                    for m in DROPDOWN.finditer(body):
                        d["fields"].add(m.group(1))
                    out[t] = d
    return out

def closest(t, pool):
    m = difflib.get_close_matches(t, pool, n=3, cutoff=0.55)
    return ("，最接近: " + ", ".join("`%s`" % x for x in m)) if m else ""

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    path = sys.argv[1]
    board_arg = None
    if "--board" in sys.argv:
        board_arg = sys.argv[sys.argv.index("--board") + 1]
    try:
        src = open(path, encoding="utf-8").read()
    except Exception as e:
        print("ERROR: 读不了文件 %s（%s）" % (path, e))
        return 2

    errors, warns, infos = [], [], []

    # 1. XML 解析
    try:
        dom = minidom.parseString(src)
    except Exception as e:
        errors.append("XML 解析失败：%s（检查标签闭合/转义）" % e)
        report(errors, warns, infos, 0, path)
        return 1

    # 2. edittype
    m = re.search(r'edittype="([a-z0-9_]+)"', src)
    board = board_arg or (m.group(1) if m else None)
    if not board:
        errors.append("缺 edittype 注释：文件尾必须有 <!-- edittype=\"板型\" -->")
    else:
        infos.append("板型: %s" % board)

    # 3. 收集块
    types = {}
    for blk in dom.getElementsByTagName("block"):
        t = blk.getAttribute("type")
        types[t] = types.get(t, 0) + 1
    ids = [b.getAttribute("id") for b in dom.getElementsByTagName("block") if b.getAttribute("id")]
    dup = {i for i in ids if ids.count(i) > 1}
    if dup:
        warns.append("XML id 属性重复 %d 个：%s（可能引发联动异常）" % (len(dup), list(dup)[:3]))

    raw = load_json("_blocks_raw.json") or {}
    builtin_all = set()
    for k, blocks in raw.items():
        builtin_all |= set(blocks)
    core_types = set(load_json("_core_block_types.json") or [])
    known_all = builtin_all | core_types
    lmap = load_json("_lib_block_map.json") or {}
    libs_meta = load_json("_official_libs_all.json") or []
    ver_by_id = {str(i["id"]): str(i["version"]) for i in libs_meta}

    known_types = []
    need_official = {}   # lib id -> set(types)
    personal_need = set()
    unknown = []
    for t in types:
        if t in core_types:
            known_types.append(t)
            continue
        if t in lmap:
            # 库块优先判定；按工程板型过滤适用库（同名牌机块在多板型各有库）
            entries = lmap[t]
            if board:
                b = board.lower()
                fit = [e for e in entries if b in [c.lower() for c in e.get("core", [])]]
                if fit:
                    entries = fit
                # 无匹配库时不强行要求（可能是该板型内置）
            for e in entries:
                need_official.setdefault(str(e["id"]), set()).add(t)
            for fam, pname in PERSONAL_FAMILIES.items():
                if t.startswith(fam):
                    personal_need.add(pname)
            continue
        if t in builtin_all:
            known_types.append(t)
            continue
        unknown.append(t)
    for t in unknown:
        errors.append("假块名 `%s` ×%d（内置块库、核心块全集、813库反查表都查不到，禁止编块）%s"
                      % (t, types[t], closest(t, list(known_all) + list(lmap))))

    # 4. 库引用核对
    official_decl = {}
    mo = re.search(r'officialLib="\[(.*?)\]"', src, re.S)
    if mo:
        for mm in re.finditer(r'\{[^}]*"id"\s*:\s*"?(\w+)"?[^}]*\}', mo.group(1)):
            mv = re.search(r'"version"\s*:\s*"([^"]+)"', mm.group(0))
            official_decl[mm.group(1)] = mv.group(1) if mv else None
    personal_decl = set(re.findall(r'personalLib="\[(.*?)\]"', src, re.S))
    personal_decl = set(re.findall(r'"([A-Za-z0-9_]+)"', ",".join(personal_decl)))

    for lid, used in sorted(need_official.items(), key=lambda x: int(x[0]) if x[0].isdigit() else 0):
        if lid not in official_decl:
            vt = ver_by_id.get(lid, "?")
            errors.append("缺官方库：块 %s 需要 id=%s（市场版本 v%s），尾注释 officialLib 没带"
                          % (", ".join(sorted(used))[:60], lid, vt))
        else:
            expect = ver_by_id.get(lid)
            if expect and official_decl[lid] and official_decl[lid] != expect:
                warns.append("库 id=%s 版本号 %s 与市场版本 v%s 不一致（一般不影响，但建议对齐）"
                             % (lid, official_decl[lid], expect))
    for pname in sorted(personal_need):
        if pname not in personal_decl:
            errors.append("缺个人库：用了 %s 家族块，尾注释 personalLib 必须带 [\"%s\"]" % (pname, pname))

    # 板型匹配提示（内置块跨板型误用）
    if board and board in BOARD_KEY and board != "asr_pro":
        key = BOARD_KEY[board]
        board_blocks = set(raw.get(key, {}))
        cross = [t for t in known_types if t not in board_blocks]
        if cross:
            warns.append("以下块不在 %s 板键里（可能是跨板型误用，导入前核对）：%s"
                         % (board, ", ".join("`%s`" % t for t in cross[:6])))

    # 5. 字段名核对（仅库块，有 JS 时）
    if need_official:
        defs = lib_block_defs(list(need_official))
        for blk in dom.getElementsByTagName("block"):
            t = blk.getAttribute("type")
            if t not in defs:
                continue
            d = defs[t]
            for v in blk.childNodes:
                if v.nodeType != 1:
                    continue
                nm = v.getAttribute("name")
                if v.tagName == "value" and nm and nm not in d["values"]:
                    warns.append("库块 `%s` 出现未定义值输入 `%s`" % (t, nm))
                if v.tagName == "statement" and nm and nm not in d["statements"]:
                    warns.append("库块 `%s` 出现未定义语句槽 `%s`" % (t, nm))
                if v.tagName == "field" and nm and nm not in d["fields"] and nm not in ("VAR",):
                    warns.append("库块 `%s` 出现未定义字段 `%s`" % (t, nm))

    # 6. 词条链（asr 板型提示）
    if board in ("asr_pro", "asr_pro_e", "twen_asr") and "asr_id" not in types and "myasr_while_snid" not in types:
        infos.append("没有词条块（asr_id）——纯控制类工程，仅提示")

    report(errors, warns, infos, len(types), path)
    return 1 if errors else 0

def report(errors, warns, infos, nblocks, path):
    print("== hd_lint 校验报告：%s ==" % os.path.basename(path))
    print("块 type %d 种" % nblocks)
    for e in errors:
        print("[ERROR] %s" % e)
    for w in warns:
        print("[WARN]  %s" % w)
    for i in infos:
        print("[INFO]  %s" % i)
    if not errors and not warns:
        print("全部通过，可以导入软件。")
    elif not errors:
        print("无阻断错误（有 %d 条警告，可导入）" % len(warns))
    else:
        print("存在 %d 个阻断错误，修复后再导入。" % len(errors))

if __name__ == "__main__":
    sys.exit(main())
