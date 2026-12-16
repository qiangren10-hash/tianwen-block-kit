#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""天问Block 一体化查询工具（零依赖，Python 3.6+）。

内置块（2871个）和官方/共享库块（813库3555个）一起搜。
数据文件在 data/ 目录：_blocks_raw.json / _official_libs_all.json / _lib_block_map.json

命令：
  search <关键词> [板型]     按功能搜块（内置块+库块一起出）。板型如 asrpro/stc8/ch32v003/twen_asr
  get <主板> <块type>        查内置块完整定义（field名/默认值/注释）
  libinfo <库id|库名关键词>  查某个库：id/版本/适用板型/块清单
  who <块type>               反查块属于哪个库（生成工程时配 officialLib 用）
  libs [板型]                列库市场清单（可按板型过滤）
  boards                     列内置块数据里的板型

示例：
  python twen_kit.py search 舵机 asrpro
  python twen_kit.py who servo_write
  python twen_kit.py libinfo 舵机
  python twen_kit.py get asrpro asr_id
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")

_cache = {}

def load(name):
    if name not in _cache:
        with open(os.path.join(DATA, name), encoding="utf-8") as f:
            _cache[name] = json.load(f)
    return _cache[name]

# 板型别名 → _blocks_raw.json 里的键
ALIAS = {
    "asrpro": "asrpro", "asr_pro": "asrpro", "asrproe": "asrpro_e", "asr_pro_e": "asrpro_e",
    "twenasr": "twen_asr", "asrone": "twen_asr", "twen_asr": "twen_asr",
    "stc8": "stc8", "ch32v003": "ch32v003", "asrprocode": "asr_procode",
    "asr_procode": "asr_procode",
}

def norm_board(b):
    return ALIAS.get(b.lower().replace("-", "").replace("_", ""), b.lower()) if b else b

def match_board(core_list, board):
    """库块 core 过滤：board 用接口原值"""
    if not board:
        return True
    b = board.lower().replace("-", "_").replace("asrpro", "asr_pro")
    return any(c.lower() == board.lower() or c.lower() == b for c in core_list)

def search(kw, board=None):
    kw = kw.lower()
    hits = []
    # 内置块
    try:
        raw = load("_blocks_raw.json")
        for bk, blocks in raw.items():
            nb = norm_board(board)
            if board and nb and bk != nb:
                continue
            for t, v in blocks.items():
                text = json.dumps(v, ensure_ascii=False).lower()
                if kw in t.lower() or kw in text:
                    msg = v.get("message") or v.get("msg") or ""
                    if isinstance(msg, list):
                        msg = " ".join(str(x) for x in msg)
                    hits.append(("内置", bk, t, str(msg)[:60]))
    except Exception:
        pass
    # 库块
    libs = load("_official_libs_all.json")
    seen_lib = set()
    for i in libs:
        core_hit = match_board(i["core"], board) if board else True
        lib_name_hit = kw in str(i["title"]).lower() or kw in i["dirName"].lower()
        for t in i["blockTypes"]:
            if kw in t.lower() or (lib_name_hit and core_hit):
                if core_hit or lib_name_hit:
                    if (i["id"], t) not in seen_lib:
                        seen_lib.add((i["id"], t))
                        hits.append(("库%s" % i["id"], i["title"], t, "适用: %s" % "/".join(i["core"])))
    return hits

def who(t):
    bm = load("_lib_block_map.json")
    return bm.get(t)

def get(board, t):
    raw = load("_blocks_raw.json")
    b = norm_board(board)
    return raw.get(b, {}).get(t)

def libinfo(key):
    libs = load("_official_libs_all.json")
    out = []
    for i in libs:
        if str(i["id"]) == str(key) or key.lower() in str(i["title"]).lower() or key.lower() in i["dirName"].lower():
            out.append(i)
    return out

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    cmd = sys.argv[1]
    if cmd == "search":
        if len(sys.argv) < 3:
            print("用法: search <关键词> [板型]")
            return
        board = sys.argv[3] if len(sys.argv) > 3 else None
        hits = search(sys.argv[2], board)
        print("命中 %d 条：" % len(hits))
        for src, name, t, note in hits[:40]:
            print("  [%s] %s | %s | %s" % (src, name, t, note))
        if len(hits) > 40:
            print("  …（其余 %d 条省略，可换更精确关键词）" % (len(hits) - 40))
    elif cmd == "get":
        if len(sys.argv) < 4:
            print("用法: get <主板> <块type>")
            return
        v = get(sys.argv[2], sys.argv[3])
        print(json.dumps(v, ensure_ascii=False, indent=1) if v else "未找到（试试 search）")
    elif cmd == "who":
        if len(sys.argv) < 3:
            print("用法: who <块type>")
            return
        r = who(sys.argv[2])
        if r:
            for x in r:
                print("  库 %s %s | 适用: %s" % (x["id"], x["title"], "/".join(x["core"])))
            print("  → officialLib 注释用上面的 id/version，写法见知识库 41 号")
        else:
            print("  不属于任何库（可能是内置块，用 get 查定义）")
    elif cmd == "libinfo":
        if len(sys.argv) < 3:
            print("用法: libinfo <库id|库名关键词>")
            return
        for i in libinfo(sys.argv[2]):
            print("id=%s %s v%s | 适用: %s" % (i["id"], i["title"], i["version"], "/".join(i["core"])))
            print("  块(%d): %s" % (len(i["blockTypes"]), ", ".join(i["blockTypes"][:15])))
    elif cmd == "libs":
        board = sys.argv[2] if len(sys.argv) > 2 else None
        libs = load("_official_libs_all.json")
        n = 0
        for i in sorted(libs, key=lambda x: x["id"]):
            if board and not match_board(i["core"], board):
                continue
            n += 1
            print("  %s | %s | v%s | %d块 | %s" % (i["id"], i["title"], i["version"], len(i["blockTypes"]), "/".join(i["core"])))
        print("共 %d 库" % n)
    elif cmd == "boards":
        raw = load("_blocks_raw.json")
        for b in sorted(raw):
            print("  %s: %d 块" % (b, len(raw[b])))
    else:
        print(__doc__)

if __name__ == "__main__":
    main()
