#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""gen_counts.py — 数据计数与指纹自动生成（P1-9 统一计数口径 + P2-15 快照指纹）。

用法：
  python gen_counts.py            # 重新生成 scripts/data/data_snapshot.json 与 references/55-data-counts.md
  python gen_counts.py --check    # 只校验现有文件是否与数据一致（不一致退出 1）
  python gen_counts.py --json     # 打印 JSON
"""
import hashlib
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(HERE, "data")
SNAP = os.path.join(DATA, "data_snapshot.json")
DOC = os.path.join(ROOT, "references", "55-data-counts.md")
TWEN_VERSION = "1.3.0-p2"

FILES = ["_blocks_raw.json", "_official_libs_all.json", "_lib_block_map.json",
         "board_registry.json", "pin_map.json", "synonyms.json"]

def sha256_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def compute():
    raw = json.load(open(os.path.join(DATA, "_blocks_raw.json"), encoding="utf-8"))
    libs = json.load(open(os.path.join(DATA, "_official_libs_all.json"), encoding="utf-8"))
    lmap = json.load(open(os.path.join(DATA, "_lib_block_map.json"), encoding="utf-8"))
    reg = json.load(open(os.path.join(DATA, "board_registry.json"), encoding="utf-8"))
    pm = json.load(open(os.path.join(DATA, "pin_map.json"), encoding="utf-8"))
    pseudo = set(reg.get("pseudo_boards", []))
    builtin_types = {t for blocks in raw.values() for t in blocks}
    lib_types = {t for i in libs for t in i["blockTypes"]}
    docs_dir = os.path.join(ROOT, "docs-twdocs")
    corpus_dir = os.path.join(ROOT, "corpus")
    return {
        "schema": 1,
        "generated_at": time.strftime("%Y-%m-%d %H:%M:%S"),
        "twen_version": TWEN_VERSION,
        "counts": {
            "blocks_raw_sum": sum(len(v) for v in raw.values()),
            "blocks_raw_board_keys": len(raw),
            "blocks_raw_real_board_keys": len([k for k in raw if k not in pseudo]),
            "blocks_raw_pseudo_keys": sorted(k for k in raw if k in pseudo),
            "blocks_raw_builtin_distinct_types": len(builtin_types),
            "official_libs_all": len(libs),
            "official_lib_block_entries": sum(len(i["blockTypes"]) for i in libs),
            "official_lib_distinct_types": len(lib_types),
            "lib_block_map_keys": len(lmap),
            "union_distinct_block_types": len(builtin_types | lib_types),
            "pin_map_profiles": sorted(k for k in pm.get("profiles", {}) if not k.startswith("_")),
            "docs_twdocs_md": sum(1 for _, _, fs in os.walk(docs_dir) for f in fs if f.endswith(".md")) if os.path.isdir(docs_dir) else 0,
            "corpus_hd": sum(1 for _, _, fs in os.walk(corpus_dir) for f in fs if f.endswith(".hd")) if os.path.isdir(corpus_dir) else 0,
        },
        "files": {f: {"bytes": os.path.getsize(os.path.join(DATA, f)),
                      "sha256": sha256_file(os.path.join(DATA, f))} for f in FILES if os.path.isfile(os.path.join(DATA, f))},
    }

def render_doc(s):
    c = s["counts"]
    lines = [
        "# 55 数据计数与快照指纹（自动生成，勿手改）",
        "",
        "> 由 `scripts/gen_counts.py` 生成；数字口径唯一以此文件为准。生成时间：%s；技能包版本：%s。" % (s["generated_at"], s["twen_version"]),
        "",
        "## 口径说明",
        "",
        "| 指标 | 数值 | 口径 |",
        "|---|---|---|",
        "| `_blocks_raw.json` 条目总和 | %d | 各板型条目直接相加（含重复 + 伪分类，不是去重块数） |" % c["blocks_raw_sum"],
        "| 内置块板键数 | %d | 其中真实板键 %d 个 + 伪分类 %s |" % (c["blocks_raw_board_keys"], c["blocks_raw_real_board_keys"], "/".join(c["blocks_raw_pseudo_keys"])),
        "| 内置块去重 type | %d | 所有板键的块 type 去重 |" % c["blocks_raw_builtin_distinct_types"],
        "| 官方/共享库数量 | %d | `_official_libs_all.json` 全量（常用子集 `_official_libs.json` 是另一份旧快照） |" % c["official_libs_all"],
        "| 库块条目数 | %d | 813 个库的 blockTypes 直接相加 |" % c["official_lib_block_entries"],
        "| 库块去重 type | %d | 库块 type 去重（与 `_lib_block_map.json` 键数 %d 一致） |" % (c["official_lib_distinct_types"], c["lib_block_map_keys"]),
        "| 内置+库块并集去重 type | %d | 两者并集 |" % c["union_distinct_block_types"],
        "| 官方文档 md | %d | `docs-twdocs/` |" % c["docs_twdocs_md"],
        "| 语料 .hd | %d | `corpus/` |" % c["corpus_hd"],
        "",
        "> 注：旧文档里出现过的 3042 / 2871 / 3555 / 5748 等数字来自更早的数据快照，与当前快照不一致时**以本文件为准**；需要最新数字请重跑 `python scripts/gen_counts.py`。",
        "",
        "## 数据文件指纹（SHA-256）",
        "",
        "| 文件 | 字节 | SHA-256 |",
        "|---|---|---|",
    ]
    for f, v in s["files"].items():
        lines.append("| `scripts/data/%s` | %d | `%s` |" % (f, v["bytes"], v["sha256"]))
    lines += ["", "> 复跑：`python scripts/gen_counts.py`（重新生成）；`python scripts/gen_counts.py --check`（校验当前文件是否过期）。", ""]
    return "\n".join(lines)

def main():
    s = compute()
    if "--json" in sys.argv:
        print(json.dumps(s, ensure_ascii=False, indent=1))
    if "--check" in sys.argv:
        if not os.path.isfile(SNAP):
            print("data_snapshot.json 不存在，请先运行 gen_counts.py")
            return 1
        old = json.load(open(SNAP, encoding="utf-8"))
        same = old.get("counts") == s["counts"] and old.get("files") == s["files"]
        print("counts/snapshot 与当前数据一致" if same else "counts/snapshot 已过期 → 重跑 python scripts/gen_counts.py")
        return 0 if same else 1
    with open(SNAP, "w", encoding="utf-8", newline="\n") as f:
        json.dump(s, f, ensure_ascii=False, indent=1)
    with open(DOC, "w", encoding="utf-8", newline="\n") as f:
        f.write(render_doc(s))
    print("已生成:", SNAP)
    print("已生成:", DOC)
    print("计数:", json.dumps(s["counts"], ensure_ascii=False))
    return 0

if __name__ == "__main__":
    sys.exit(main())