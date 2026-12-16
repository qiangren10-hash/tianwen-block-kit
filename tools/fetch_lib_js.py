#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""批量下载官方库 blocks/generators JS 并逆向为深度文档。
输入: knowledge-base/_official_libs.json (42号脚本的产物)
输出: knowledge-base/43-official-library-block-details.md
     tools/official-libs-js/<lib>/blocks/*.js generators/*.js
只收 core 含 asr_pro 或 twen_asr 的库。"""
import json
import os
import re
import concurrent.futures as cf
import urllib.request

ROOT = r"D:\tianwen-block-kit"
KB = os.path.join(ROOT, "knowledge-base")
JSDIR = os.path.join(ROOT, "tools", "official-libs-js")
BASE = "https://www.haohaodada.com"

libs = json.load(open(os.path.join(KB, "_official_libs.json"), encoding="utf-8"))
targets = [i for i in libs if i["core"] and (("asr_pro" in i["core"]) or ("twen_asr" in i["core"]))]
print("targets:", len(targets), "/", len(libs))

def dl(url, path):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=15) as r:
            data = r.read()
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as f:
            f.write(data)
        return len(data)
    except Exception:
        return 0

jobs = []
for i in targets:
    libdir = os.path.join(JSDIR, str(i["id"]))
    for p in i["jsPaths"]:
        p = p.lstrip("/")
        fn = os.path.join(libdir, p.split("libraris_company/")[-1])
        jobs.append((BASE + "/" + p, fn))

print("js files to fetch:", len(jobs))
ok = 0
with cf.ThreadPoolExecutor(8) as ex:
    for n in ex.map(lambda j: dl(*j), jobs):
        ok += 1 if n else 0
print("downloaded:", ok, "/", len(jobs))
