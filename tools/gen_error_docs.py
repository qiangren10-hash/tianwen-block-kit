#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""gen_error_docs.py — 从 _errors.json 重建 48号错误速查表。错误库更新后重跑。"""
import json, os
ROOT = r"D://tianwen-block-kit"
db = json.load(open(os.path.join(ROOT, "knowledge-base", "_errors.json"), encoding="utf-8"))
L = ["# 48 - 错误速查表（报错先查这个）", ""]
n = sum(len(v) for v in db.values())
L.append("> %d 个案例，按场景分组。查询工具 err_lookup.py 是同源数据（有 Python 用工具，没 Python 读本篇）。" % n)
L.append("> 证据等级：A=SDK/官方手册实锤，B=官方论坛/文档收录。本文没收录的报错如实说'错误库没有'，收报错原文入库，禁止瞎猜。")
L.append("")
for scene, items in db.items():
    L.append("## %s类" % scene)
    L.append("")
    for e in items:
        L.append("### %s %s（证据%s）" % (e["id"], e["症状"], e.get("证据等级", "B")))
        L.append("")
        L.append("- 现象：" + e["现象"])
        L.append("- 原因：" + e["原因"])
        for i, s in enumerate(e["解决"], 1):
            L.append("- 解决%d：%s" % (i, s))
        L.append("- 来源：" + e.get("来源", ""))
        L.append("")
open(os.path.join(ROOT, "knowledge-base", "48-error-quick-reference.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
print("48号重建: %d 案例" % n)
