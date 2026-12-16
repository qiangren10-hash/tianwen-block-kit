#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""全板型官方库市场逆向流水线（免登录接口）。
输入: tools/_all_libs.json (getLibraryList 全量 813 库)
产物:
  knowledge-base/_official_libs_all.json   结构化全量元数据(含块type/core/jsPaths)
  knowledge-base/44-market-all-boards.md   全板型市场清单
  tools/official-libs-js/<id>/...          目标板型库的 blocks/generators JS
"""
import json
import os
import re
import concurrent.futures as cf
import urllib.request

ROOT = r"D:\tianwen-block-kit"
KB = os.path.join(ROOT, "knowledge-base")
JSDIR = os.path.join(ROOT, "tools", "official-libs-js")

d = json.load(open(os.path.join(ROOT, "tools", "_all_libs.json"), encoding="utf-8"))
libs = d["data"]

# 板型显示名（接口 getLibrarySupportList 顺序核对过）
BOARD_NAMES = {
    "c51": "C51", "stc12": "STC12", "stc15": "STC15", "stc8": "STC8",
    "stc16": "STC16", "stc32g": "STC32G", "stc32g144k": "STC32G144K",
    "tw32f003": "TW32F003", "Air001": "AIR001", "twen32": "TWEN32",
    "twen_asr": "TWEN_ASR(ASR-ONE)", "asr_pro": "ASRPRO", "asr_pro_e": "ASRPRO-E",
    "asr_mcu": "ASR-MCU", "asreasy": "ASR-EASY", "ch32v003": "CH32V003",
    "ch32v103": "CH32V103", "ch32v208": "CH32V208", "ESP32": "ESP32",
    "ESP32C3": "ESP32-C3", "apm32f103": "APM32F103", "ch57x": "CH57x",
    "custom_51": "自定义51", "Vision": "AI视觉", "LS2K0300": "LS2K0300",
    "AISeeKer": "AISeeKer",
}

def unescape(s):
    s = str(s or "")
    s = s.replace("\\u003C", "<").replace("\\u003E", ">").replace("\\u0022", '"')
    s = s.replace("\\/", "/").replace('\\"', '"')
    return s

def block_types(xml_field):
    s = unescape(str(xml_field or ""))
    ts = set(re.findall(r'<block type="([a-zA-Z0-9_]+)"', s))
    ts |= set(re.findall(r"<block type='([a-zA-Z0-9_]+)'", s))
    # 剔除标准 Blockly 核心块（工具箱里引用它们不算库块）
    core = set(json.load(open(os.path.join(KB, "_core_block_types.json"), encoding="utf-8")))
    return sorted(ts - core)

def js_paths(xml_field):
    s = unescape(str(xml_field or ""))
    paths = re.findall(r"src='(/[a-zA-Z0-9_./-]+\.js)'", s)
    return sorted(set(p.lstrip("/") for p in paths))

out = []
for x in libs:
    out.append({
        "id": x["id"], "title": x.get("title"), "dirName": x.get("dirName"),
        "version": x.get("version"), "core": x.get("core") or [],
        "author": x.get("author"), "builtin": x.get("builtin"),
        "headFileList": x.get("headFileList") or [],
        "blockTypes": block_types(x.get("xml")),
        "jsPaths": js_paths(x.get("xml")),
        "homepage": x.get("homepage"),
    })

json.dump(out, open(os.path.join(KB, "_official_libs_all.json"), "w", encoding="utf-8"),
          ensure_ascii=False)

# ---- 44号 全板型市场清单 ----
by_board = {}
for i in out:
    for c in i["core"]:
        by_board.setdefault(c, []).append(i)

L = ["# 44 - 官方库市场全景·全板型", ""]
L.append("> 逆向自官方接口 twenblock_library_action.php getLibraryList（免登录，813 库全量）。")
L.append("> 每库的块 type 清单来自市场元数据内嵌工具箱 XML；下拉取值与 C 代码见 43/45 号明细。")
L.append("> 板型核心名沿用接口原值（edittype）。按板型分组，块数列是该库收录的积木块数量。")
L.append("")
for c in sorted(by_board, key=lambda k: -len(by_board[k])):
    items = by_board[c]
    L.append("## %s（%s）— %d 库" % (BOARD_NAMES.get(c, c), c, len(items)))
    L.append("")
    L.append("| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |")
    L.append("|---|---|---|---|---|")
    for i in sorted(items, key=lambda x: x["id"]):
        ts = i["blockTypes"]
        L.append("| %s | %s | v%s | %d | %s |" % (
            i["id"], i["title"], i["version"], len(ts),
            ", ".join("`%s`" % t for t in ts[:8]) + (" …" if len(ts) > 8 else "")))
    L.append("")

open(os.path.join(KB, "44-market-all-boards.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")

# ---- 目标板型库 JS 下载（增量，已存在跳过）----
TARGET = {"asr_pro", "twen_asr", "ch32v003", "stc8"}
targets = [i for i in out if set(i["core"]) & TARGET and i["jsPaths"]]
jobs = []
for i in targets:
    libdir = os.path.join(JSDIR, str(i["id"]))
    for p in i["jsPaths"]:
        p = p.lstrip("/")
        fn = os.path.join(libdir, p.split("libraris_company/")[-1])
        if not (os.path.exists(fn) and os.path.getsize(fn) > 0):
            jobs.append(("https://www.haohaodada.com/" + p, fn))

print("全量库:", len(out), "| 带jsPaths的目标库:", len(targets), "| 待下载JS:", len(jobs))

def dl(job):
    url, path = job
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=15) as r:
            data = r.read()
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as f:
            f.write(data)
        return 1
    except Exception:
        return 0

ok = 0
if jobs:
    with cf.ThreadPoolExecutor(8) as ex:
        for n in ex.map(dl, jobs):
            ok += n
print("downloaded:", ok, "/", len(jobs))
print("OK ->", os.path.join(KB, "44-market-all-boards.md"))
