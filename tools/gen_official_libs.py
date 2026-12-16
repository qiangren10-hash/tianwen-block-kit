#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""逆向天问Block 官方库市场：从 C:/twenblock/lib_cache 缓存提取 59+ 库全量信息。
产出:
  knowledge-base/42-official-library-market.md   全景文档(库id/块清单/版本/core)
  knowledge-base/_official_libs.json             机器档(含每块工具箱XML默认值)
"""
import json
import os
import re

CACHE = r"C:\twenblock\lib_cache"
ROOT = r"D:\tianwen-block-kit"
KB = os.path.join(ROOT, "knowledge-base")

libs = []
for fn, kind in [("lib_data_cache_official_asr_pro.json", "official"),
                 ("lib_data_cache_share_asr_pro.json", "share")]:
    p = os.path.join(CACHE, fn)
    if not os.path.exists(p):
        continue
    d = json.load(open(p, encoding="utf-8"))
    data = d["data"] if isinstance(d, dict) and "data" in d else d
    if isinstance(data, dict):
        data = list(data.values())
    for x in data:
        x["_kind"] = kind
        libs.append(x)

def unesc(s):
    """解码字面转义: \\uXXXX, \\/, \\n, \\", \\'"""
    s = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), s)
    return (s.replace("\\/", "/").replace("\\n", "\n")
             .replace('\\"', '"').replace("\\'", "'"))

def block_types(xml_field):
    if not xml_field:
        return []
    return sorted(set(re.findall(r'<block type="([a-zA-Z0-9_]+)"', unesc(xml_field))))

out_libs = []
for x in libs:
    xmls = x.get("xml") or ""
    if isinstance(xmls, list):
        xmls = "\n".join(str(i) for i in xmls)
    xmls = unesc(xmls)
    types = block_types(xmls)
    js_paths = re.findall(r"src='([^']+\.js)'", xmls)
    cat_names = re.findall(r'<category[^>]*name="([^"]+)"', xmls)
    out_libs.append({
        "id": x.get("id"), "kind": x.get("_kind"),
        "title": (x.get("title") or ""), "en": (x.get("name") or {}).get("en", ""),
        "dirName": x.get("dirName"), "version": x.get("version"),
        "core": x.get("core"), "desc": (x.get("description") or {}).get("zh_cn", "").strip()[:80],
        "label": x.get("label"), "author": x.get("author"), "builtin": x.get("builtin"),
        "statistics": x.get("statistics"), "starlevel": x.get("starlevel"),
        "timer": x.get("timer"), "headFiles": x.get("headFileList"),
        "blockTypes": types, "categories": cat_names, "jsPaths": js_paths,
        "toolboxXml": xmls[:4000],
    })

out_libs.sort(key=lambda i: -(i["statistics"] or 0))

# ---- 机器档 ----
json_path = os.path.join(KB, "_official_libs.json")
with open(json_path, "w", encoding="utf-8") as f:
    json.dump(out_libs, f, ensure_ascii=False, indent=1)

# ---- 全景文档 ----
L = []
L.append("# 42 - 官方扩展库市场全景（逆向自本地缓存）")
L.append("")
L.append("> 来源：C:\\twenblock\\lib_cache 市场元数据缓存（asr_pro 版），共 %d 个库。" % len(out_libs))
L.append("> 每库含 id / 版本 / 适用芯片 / 块 type 清单。生成工程引用库块时，尾注释 officialLib 的 id 从这里查。")
L.append("> 块的工具箱 XML 默认值（shadow 结构）在 _official_libs.json 的 toolboxXml 字段，脚本可查。")
L.append("")
L.append("## 芯片缩写：twen_asr/asr_pro=ASRPRO 系列，twen32/ch32v*=CH32，asr_mcu=STC 等，core 字段为准")
L.append("")
L.append("| id | 库名 | 版本 | 块数 | 适用核心 | 说明 | 星级 |")
L.append("|---|---|---|---|---|---|---|")
for i in out_libs:
    L.append("| %s | %s (%s) | %s | %d | %s | %s | %s |" % (
        i["id"], i["title"], i["en"], i["version"], len(i["blockTypes"]),
        ",".join(i["core"] or []), (i["desc"] or "").replace("|", "/")[:40], i["starlevel"] or ""))
L.append("")
L.append("## 每库块 type 明细")
L.append("")
for i in out_libs:
    if not i["blockTypes"]:
        continue
    L.append("### %s（id=%s, v%s）块 %d 个" % (i["title"], i["id"], i["version"], len(i["blockTypes"])))
    L.append("")
    L.append("- 类型清单：" + " ".join("`%s`" % t for t in i["blockTypes"]))
    if i["categories"]:
        L.append("- 分类：" + " / ".join(i["categories"]))
    if i["headFiles"]:
        L.append("- 头文件：" + " ".join(i["headFiles"]))
    L.append("")

md_path = os.path.join(KB, "42-official-library-market.md")
with open(md_path, "w", encoding="utf-8") as f:
    f.write("\n".join(L) + "\n")

n_blocks = sum(len(i["blockTypes"]) for i in out_libs)
print("OK libs:", len(out_libs), "| blocks:", n_blocks)
print("->", md_path)
print("->", json_path)
top = [(i["id"], i["title"], len(i["blockTypes"])) for i in out_libs[:10]]
print("top10:", top)
