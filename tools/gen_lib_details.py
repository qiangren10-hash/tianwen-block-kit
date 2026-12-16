#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""逆向 94 库 blocks/generators JS → 43号深度文档 + 块→库反查表。
输出:
  knowledge-base/43-official-library-block-details.md
  knowledge-base/_lib_block_map.json  (块type -> [{lib id, title}])
"""
import json
import os
import re

ROOT = r"D:\tianwen-block-kit"
KB = os.path.join(ROOT, "knowledge-base")
JSDIR = os.path.join(ROOT, "tools", "official-libs-js")

libs = json.load(open(os.path.join(KB, "_official_libs.json"), encoding="utf-8"))
by_id = {str(i["id"]): i for i in libs}

DROPDOWN = re.compile(r"new Blockly\.FieldDropdown\((\[\[[^\]]*\](?:,\s*\[[^\]]*\])*\])\)\s*,\s*\"(\w+)\"")
VALIN = re.compile(r"appendValueInput\(\"(\w+)\"\)")
STIN = re.compile(r"appendStatementInput\(\"(\w+)\"\)")
FIELD_TXT = re.compile(r"appendField\(\"([^\"]+)\"\)")
FIELD_NAMED = re.compile(r"appendField\([^,\)]+,\s*\"(\w+)\"\)")
BLOCK_SEG = re.compile(r"Blockly\.Blocks\[\'([^\']+)\'\]\s*=")
STR_LIT = re.compile(r"'((?:[^'\\]|\\.)*)'")
INCLUDE = re.compile(r"definitions_\[[^\]]+\]\s*=\s*'([^']+)'")
SETUP = re.compile(r"setups_\[[^\]]+\]\s*=\s*'([^']+)'")

def parse_blocks_js(path):
    try:
        src = open(path, encoding="utf-8", errors="ignore").read()
    except Exception:
        return {}
    segs = {}
    parts = BLOCK_SEG.split(src)
    for i in range(1, len(parts), 2):
        t, body = parts[i], parts[i + 1]
        info = {"values": [], "statements": [], "dropdowns": {}, "labels": []}
        for m in VALIN.finditer(body):
            info["values"].append(m.group(1))
        for m in STIN.finditer(body):
            info["statements"].append(m.group(1))
        for m in DROPDOWN.finditer(body):
            opts = re.findall(r"\[\"([^\"]*)\"\s*,\s*\"([^\"]*)\"\]", m.group(1))
            info["dropdowns"][m.group(2)] = ["%s=%s" % (a, b) for a, b in opts]
        for m in FIELD_TXT.finditer(body):
            if m.group(1) not in info["labels"]:
                info["labels"].append(m.group(1))
        for m in FIELD_NAMED.finditer(body):
            info.setdefault("fields", [])
            if m.group(1) not in info["fields"]:
                info["fields"].append(m.group(1))
        segs[t] = info
    return segs

def parse_gen_js(path):
    try:
        src = open(path, encoding="utf-8", errors="ignore").read()
    except Exception:
        return {}
    out = {}
    parts = re.split(r"Blockly\.Arduino\[\'([^\']+)\'\]\s*=\s*function\s*\(block\)\s*\{", src)
    for i in range(1, len(parts), 2):
        t, body = parts[i], parts[i + 1]
        inc = INCLUDE.findall(body)
        stp = SETUP.findall(body)
        # 取值调用替换为占位符，只保留真实代码字面量
        tmp = re.sub(r"valueToCode\(block,\s*'(\w+)'[^)]*\)", r"<\1>", body)
        tmp = re.sub(r"block\.getFieldValue\(\s*'(\w+)'\s*\)", r"<\1>", tmp)
        frags = []
        for s in STR_LIT.findall(tmp):
            s = s.replace("\\n", " ").replace("\\'", "'").replace('\\"', '"').strip()
            if s and s not in (";", ":"):
                frags.append(s)
        code_preview = "".join(frags)[:180]
        out[t] = {"include": inc[:2], "setup": stp[:2], "code": code_preview}
    return out

block_map = {}   # type -> set of lib ids
L = []
L.append("# 43 - 官方库块明细（field/下拉取值/C代码映射）")
L.append("")
L.append("> 逆向自官网 %s 的 186 个块定义/生成器 JS（asr_pro 适用库全量）。" % "www.haohaodada.com")
L.append("> 用法：生成库块前查本篇拿 field 名和下拉取值；C 代码列是软件编译时该块生成的真实代码。")
L.append("> 原始 JS 存 tools/official-libs-js/<库id>/，需要更细节直接读文件。")
L.append("")

for i in libs:
    lid = str(i["id"])
    libdir = os.path.join(JSDIR, lid)
    if not os.path.isdir(libdir):
        continue
    blocks_js, gen_js = {}, {}
    for root, _, files in os.walk(libdir):
        for fn in files:
            p = os.path.join(root, fn)
            if "/blocks/" in p.replace("\\", "/"):
                blocks_js.update(parse_blocks_js(p))
            if "/generators/" in p.replace("\\", "/"):
                gen_js.update(parse_gen_js(p))
    if not blocks_js:
        continue
    for t in blocks_js:
        block_map.setdefault(t, set()).add(lid)
    L.append("## %s（id=%s, v%s）— %d 块" % (i["title"], i["id"], i["version"], len(blocks_js)))
    L.append("")
    for t, info in sorted(blocks_js.items()):
        L.append("### `%s`" % t)
        L.append("")
        meta = [x for x in info["labels"] if x]
        if meta:
            L.append("- 显示：" + " ".join(meta[:6]))
        if info["values"]:
            L.append("- 值输入：" + ", ".join("`%s`" % v for v in info["values"]))
        if info["statements"]:
            L.append("- 语句槽：" + ", ".join("`%s`" % v for v in info["statements"]))
        if info.get("fields"):
            L.append("- 字段：" + ", ".join("`%s`" % f for f in info["fields"]))
        for f, opts in info["dropdowns"].items():
            L.append("- 下拉 `%s` 取值：" % f + "；".join(opts))
        g = gen_js.get(t)
        if g:
            if g["include"]:
                L.append("- 自动包含：" + " ".join(g["include"]))
            if g["setup"]:
                L.append("- setup 注入：" + " ".join(g["setup"])[:120])
            if g["code"]:
                L.append("- 生成代码：`%s`" % g["code"].replace("|", "/"))
        L.append("")

md_path = os.path.join(KB, "43-official-library-block-details.md")
open(md_path, "w", encoding="utf-8").write("\n".join(L) + "\n")

bm = {t: sorted(ids, key=lambda x: -len(x)) for t, ids in block_map.items()}
json.dump(bm, open(os.path.join(KB, "_lib_block_map.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)

print("OK libs-with-blocks:", sum(1 for i in libs if str(i["id"]) in
      {lid for ids in bm.values() for lid in ids}))
print("block types mapped:", len(bm))
print("asr_event family owners:", {t: bm[t] for t in bm if t.startswith("asr_event_digital")})
print("->", md_path)
