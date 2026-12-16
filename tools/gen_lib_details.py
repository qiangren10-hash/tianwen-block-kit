#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""全板型库明细逆向：JS → 42号(ASRPRO市场) + 43号(ASRPRO块明细) + 45号(其他板型块明细)。
输入: knowledge-base/_official_libs_all.json + tools/official-libs-js/
输出: knowledge-base/42-official-library-market.md      ASRPRO市场清单
      knowledge-base/43-official-library-block-details.md  ASRPRO库块明细
      knowledge-base/45-other-boards-block-details.md      TWEN_ASR/CH32V003/STC8块明细
      knowledge-base/_lib_block_map.json                   块type→[{id,title,core}]
"""
import json
import os
import re

ROOT = r"D:\tianwen-block-kit"
KB = os.path.join(ROOT, "knowledge-base")
JSDIR = os.path.join(ROOT, "tools", "official-libs-js")

libs = json.load(open(os.path.join(KB, "_official_libs_all.json"), encoding="utf-8"))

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
        info = {"values": [], "statements": [], "dropdowns": {}, "labels": [], "fields": []}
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

def lib_details(i):
    """返回该库 {type: info}（blocks+generators JS 已下载的前提）"""
    libdir = os.path.join(JSDIR, str(i["id"]))
    if not os.path.isdir(libdir):
        return {}
    blocks_js, gen_js = {}, {}
    for root, _, files in os.walk(libdir):
        for fn in files:
            p = os.path.join(root, fn)
            norm = p.replace("\\", "/")
            if "/blocks/" in norm:
                blocks_js.update(parse_blocks_js(p))
            if "/generators/" in norm:
                gen_js.update(parse_gen_js(p))
    for t, info in blocks_js.items():
        info["gen"] = gen_js.get(t) or {}
    return blocks_js

def write_details_doc(path, title, lib_list, board_label):
    L = ["# %s" % title, ""]
    L.append("> 逆向自官网块定义/生成器 JS（%s 适用官方库全量）。" % board_label)
    L.append("> 生成库块前查本篇拿 field 名和下拉取值；C 代码列是软件编译时该块生成的真实代码。")
    L.append("> 原始 JS 存 tools/official-libs-js/<库id>/，需要更细节直接读文件。")
    L.append("")
    n_blocks = 0
    for i in lib_list:
        det = lib_details(i)
        if not det:
            continue
        n_blocks += len(det)
        cores = "/".join(i["core"])
        L.append("## %s（id=%s, v%s, 适用: %s）— %d 块" % (i["title"], i["id"], i["version"], cores, len(det)))
        L.append("")
        for t, info in sorted(det.items()):
            L.append("### `%s`" % t)
            L.append("")
            meta = [x for x in info["labels"] if x]
            if meta:
                L.append("- 显示：" + " ".join(meta[:6]))
            if info["values"]:
                L.append("- 值输入：" + ", ".join("`%s`" % v for v in info["values"]))
            if info["statements"]:
                L.append("- 语句槽：" + ", ".join("`%s`" % v for v in info["statements"]))
            if info["fields"]:
                L.append("- 字段：" + ", ".join("`%s`" % f for f in info["fields"]))
            for f, opts in info["dropdowns"].items():
                L.append("- 下拉 `%s` 取值：" % f + "；".join(opts))
            g = info["gen"]
            if g.get("include"):
                L.append("- 自动包含：" + " ".join(g["include"]))
            if g.get("setup"):
                L.append("- setup 注入：" + " ".join(g["setup"])[:120])
            if g.get("code"):
                L.append("- 生成代码：`%s`" % g["code"].replace("|", "/"))
            L.append("")
    open(path, "w", encoding="utf-8").write("\n".join(L) + "\n")
    return n_blocks

def write_market_doc(path, title, lib_list):
    L = ["# %s" % title, ""]
    L.append("> 来源：官方接口 getLibraryList（ASRPRO 适用官方库全量，含共享库）。")
    L.append("> 生成工程引用库时，officialLib 的 id/version 从本表取。块明细见 43 号。")
    L.append("")
    L.append("| id | 库名 | 版本 | 块数 | 块 type 清单 |")
    L.append("|---|---|---|---|---|")
    for i in sorted(lib_list, key=lambda x: x["id"]):
        L.append("| %s | %s | v%s | %d | %s |" % (
            i["id"], i["title"], i["version"], len(i["blockTypes"]),
            ", ".join("`%s`" % t for t in i["blockTypes"])))
    open(path, "w", encoding="utf-8").write("\n".join(L) + "\n")

# ---- 分组 ----
asr_pro_libs = [i for i in libs if "asr_pro" in i["core"]]
other_libs = [i for i in libs if "asr_pro" not in i["core"] and
              ({"twen_asr", "ch32v003", "stc8"} & set(i["core"]))]

write_market_doc(os.path.join(KB, "42-official-library-market.md"),
                 "42 - ASRPRO 官方库市场全景", asr_pro_libs)
n43 = write_details_doc(os.path.join(KB, "43-official-library-block-details.md"),
                        "43 - ASRPRO 官方库块明细（field/下拉取值/C代码映射）",
                        asr_pro_libs, "ASRPRO")
n45 = write_details_doc(os.path.join(KB, "45-other-boards-block-details.md"),
                        "45 - TWEN_ASR / CH32V003 / STC8 官方库块明细",
                        other_libs, "TWEN_ASR/CH32V003/STC8")

# ---- 块→库反查表（含core） ----
bm = {}
for i in libs:
    for t in i["blockTypes"]:
        bm.setdefault(t, []).append({"id": i["id"], "title": i["title"], "core": i["core"]})
json.dump(bm, open(os.path.join(KB, "_lib_block_map.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)

print("42号 ASRPRO库数:", len(asr_pro_libs))
print("43号 ASRPRO明细块数:", n43)
print("45号 其他板型库数:", len(other_libs), "明细块数:", n45)
print("反查表块type数:", len(bm))
