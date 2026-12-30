#!/usr/bin/env python3
"""图形块注释查询器：从 _blocks_raw.json（2871 个自带块定义）里检索块。

让 AI 快速确认某功能用哪个块、type 叫什么、参数有哪些、官方怎么注释的。
零依赖，只读 scripts/data/_blocks_raw.json。

用法：
  python block_lookup.py list <主板>                 # 列某主板全部块 type
  python block_lookup.py search <关键词> [主板]       # 按显示文字/tooltip 搜块
  python block_lookup.py get <主板> <type>            # 查某块的完整定义
  python block_lookup.py boards                       # 列出所有主板

示例：
  python block_lookup.py search 舵机 asrpro
  python block_lookup.py get asrpro asr_id
  python block_lookup.py search PWM stc8
"""
import json
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass
KB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "references", "_blocks_raw.json")


def load():
    with open(KB, encoding="utf-8") as f:
        return json.load(f)


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    cmd = sys.argv[1]
    data = load()
    if cmd == "boards":
        print("主板列表:")
        for b in sorted(data):
            print(f"  {b}: {len(data[b])} 块")
        return
    if cmd == "list":
        if len(sys.argv) < 3:
            print("用法: list <主板>")
            return
        board = sys.argv[2]
        if board not in data:
            print(f"无此主板: {board}，可用: {', '.join(sorted(data))}")
            return
        for t in sorted(data[board]):
            print(f"  {t}")
        print(f"共 {len(data[board])} 块")
        return
    if cmd == "get":
        if len(sys.argv) < 4:
            print("用法: get <主板> <type>")
            return
        board, btype = sys.argv[2], sys.argv[3]
        b = data.get(board, {}).get(btype)
        if not b:
            print(f"未找到: {board}/{btype}")
            return
        print(f"type    : {b['type']}")
        print(f"显示文字: {b.get('message')}")
        print(f"官方注释: {b.get('tooltip')}")
        print(f"参数字段: {', '.join(b.get('args') or [])}")
        print(f"帮助链接: {b.get('helpUrl')}")
        print(f"定义来源: {b.get('source')}")
        return
    if cmd == "search":
        if len(sys.argv) < 3:
            print("用法: search <关键词> [主板]")
            return
        kw = sys.argv[2]
        board = sys.argv[3] if len(sys.argv) > 3 else None
        scope = {board: data[board]} if board and board in data else data
        hits = []
        for bd, blocks in scope.items():
            for t, b in blocks.items():
                hay = (b.get("message") or "") + " " + (b.get("tooltip") or "") + " " + t
                if kw.lower() in hay.lower():
                    hits.append((bd, t, b.get("tooltip") or b.get("message") or ""))
        for bd, t, tip in hits[:40]:
            print(f"[{bd}] {t} :: {tip[:80]}")
        print(f"命中 {len(hits)} 个（显示前 40）")
        return
    print(__doc__)


if __name__ == "__main__":
    main()
