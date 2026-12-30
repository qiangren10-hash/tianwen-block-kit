#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""err_lookup.py — 天问Block 错误库查询器。

报错了不知道咋办：把报错原文或现象关键词丢进来，匹配错误库给解决步骤。

用法：
  python err_lookup.py <报错原文或关键词>     # 如: vol_set was not declared
  python err_lookup.py --list                 # 列全部案例
  python err_lookup.py <关键词> --scene 烧录  # 限定场景(导入/编译/烧录/运行)

错误库: data/_errors.json（仓库侧在 references/_errors.json）
新增案例：往 JSON 里加条目，或在对话里让 AI 追加后重跑。
"""
import json
import os
import re
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass
def data_dir():
    here = os.path.dirname(os.path.abspath(__file__))
    for c in (os.path.join(here, "data"),
              os.path.normpath(os.path.join(here, "..", "knowledge-base")),
              os.path.normpath(os.path.join(here, "..", "..", "knowledge-base"))):
        if os.path.exists(os.path.join(c, "_errors.json")):
            return c
    return None

def load():
    d = data_dir()
    return json.load(open(os.path.join(d, "_errors.json"), encoding="utf-8")) if d else {}

def score(entry, query):
    """query 拆词后在 症状/现象/原因 里数命中；支持双向包含（连写关键词）"""
    q = query.lower()
    words = [w for w in re.split(r"[\s,.;，。；:：'\"()（）]+", q) if w]
    blob = (entry["症状"] + entry["现象"] + entry["原因"]).lower()
    blob_words = [w for w in re.split(r"[\s,.;，。；:：'\"()（）]+", blob) if w]
    s = 0
    for w in words:
        if w in blob:
            s += 2
        elif len(w) >= 2:
            # 反向包含：库里的短词（乱转/串口/烧录）是查询连写词的子串
            for bw in blob_words:
                if len(bw) >= 2 and (bw in w or w in bw):
                    s += 1
                    break
    if q.strip() and q.strip() in blob:
        s += 3
    return s

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    db = load()
    if sys.argv[1] == "--list":
        for scene, items in db.items():
            for e in items:
                print("[%s/%s] %s" % (scene, e["id"], e["症状"]))
        return 0
    query = sys.argv[1]
    scene = None
    if "--scene" in sys.argv:
        scene = sys.argv[sys.argv.index("--scene") + 1]
    hits = []
    for sc, items in db.items():
        if scene and sc != scene:
            continue
        for e in items:
            s = score(e, query)
            if s > 0:
                hits.append((s, sc, e))
    hits.sort(key=lambda x: -x[0])
    if not hits:
        print("错误库没收录这个报错。把报错原文/截图+触发操作记下来反馈给AI入库，下次就有解。")
        return 1
    shown = hits[:3]
    print("命中 %d 条相关案例，按匹配度排序（下面显示最像的 %d 条）："
          % (len(hits), len(shown)))
    print("")
    for s, sc, e in shown:
        print("== [%s/%s] %s（匹配度%d）==" % (sc, e["id"], e["症状"], s))
        print("现象: %s" % e["现象"])
        print("原因: %s" % e["原因"])
        for i, step in enumerate(e["解决"], 1):
            print("  %d. %s" % (i, step))
        print("")
    if len(hits) > len(shown):
        print("还有 %d 条相关案例没显示。用 --list 看全部，或换个更准的关键词再查。"
              % (len(hits) - len(shown)))
    else:
        print("以上是错误库里最接近的案例。对照你的实际现象——不一样就把你的情况反馈给AI补录。")
    return 0

if __name__ == "__main__":
    sys.exit(main())
