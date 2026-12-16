#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""gen_examples_syntax.py — 范例语法层生成器。

按功能主题把语料库（corpus/）的范例工程归堆，每个主题生成：
  范例语法/<主题>/范例清单.md   真实 .hd 范例工程清单（路径+看点）
  范例语法/<主题>/语法速览.md   该主题核心块 + 真实工程 XML 片段
AI 拿到任务先按主题进文件夹，看范例学语法，再拼工程。
"""
import os
import re
import json

ROOT = r"D:\tianwen-block-kit"
OUT = os.path.join(ROOT, "范例语法")

THEMES = {
    "座机电话": {"kws": ["座机", "固话", "电话", "听筒", "拨号"], "blk": ["phone", "dial", "dtmf"]},
    "舵机": {"kws": ["舵机", "servo"], "blk": ["servo"]},
    "灯光彩灯": {"kws": ["灯", "ws2812", "rgb", "彩灯"], "blk": ["ws2812", "light", "rgb", "led"]},
    "语音播报": {"kws": ["语音", "播报", "唤醒", "识别"], "blk": ["asr_id", "asr_speak", "play_audio", "myasr"]},
    "音乐播放": {"kws": ["mp3", "音乐", "播放"], "blk": ["mp3", "music"]},
    "温湿度传感": {"kws": ["温湿", "dht", "温度", "湿度"], "blk": ["dht", "temp", "hum"]},
    "显示屏幕": {"kws": ["oled", "ssd1306", "显示", "屏"], "blk": ["oled", "ssd1306", "display", "lcd"]},
    "超声波测距": {"kws": ["超声", "测距", "避障"], "blk": ["ultrasonic", "distance", "hcsr"]},
    "串口通信": {"kws": ["串口", "uart", "serial"], "blk": ["serial", "uart"]},
    "时间时钟": {"kws": ["时钟", "rtc", "闹钟", "clock"], "blk": ["rtc", "time", "pcf8563", "clock"]},
    "小车电机": {"kws": ["小车", "电机", "motor"], "blk": ["motor", "pwm"]},
    "智能家居": {"kws": ["智能家居", "家居", "灯控"], "blk": ["gpio", "relay", "switch"]},
    "报警安防": {"kws": ["报警", "安防", "警戒", "红外"], "blk": ["alarm", "infrared", "pir"]},
    "WiFi联网": {"kws": ["wifi", "联网", "ntp"], "blk": ["wifi", "ntp"]},
}

CORPUS_DIRS = ["asr_pro", "asr_pro_e", "twen_asr", "other"]

def corpus_files():
    out = []
    for d in CORPUS_DIRS:
        dd = os.path.join(ROOT, "corpus", d)
        if not os.path.isdir(dd):
            continue
        for fn in os.listdir(dd):
            if fn.endswith(".hd"):
                out.append((d, fn, os.path.join(dd, fn)))
    return out

def score_file(name, text, kws, blk):
    s = 0
    low = name.lower()
    for k in kws:
        if k.lower() in low:
            s += 5
        s += 1 if k in text else 0
    for b in blk:
        s += len(re.findall(b, text, re.I))
    return s

def extract_snippets(text, blk, limit=3):
    """抽真实 <block ...>...</block> 片段（含闭合，截 500 字）"""
    out = []
    seen = set()
    for b in blk:
        for m in re.finditer(r'<block type="[a-zA-Z0-9_]*%s[a-zA-Z0-9_]*"[^>]*>' % b, text, re.I):
            t = m.group(0)
            tname = re.search(r'type="([a-zA-Z0-9_]+)"', t).group(1)
            if tname in seen:
                continue
            seen.add(tname)
            frag = text[m.start():m.start() + 500]
            # 补全标签（粗糙但只作展示）
            out.append(frag)
            if len(out) >= limit:
                return out
    return out

def main():
    files = corpus_files()
    texts = []
    for d, fn, fp in files:
        try:
            texts.append((d, fn, fp, open(fp, encoding="utf-8", errors="ignore").read(60000).lower()))
        except Exception:
            texts.append((d, fn, fp, ""))
    os.makedirs(OUT, exist_ok=True)
    index = []
    for theme, cfg in THEMES.items():
        scored = []
        for d, fn, fp, txt in texts:
            sc = score_file(fn, txt, cfg["kws"], cfg["blk"])
            if sc > 0:
                scored.append((sc, d, fn, fp, txt))
        scored.sort(key=lambda x: -x[0])
        tdir = os.path.join(OUT, theme)
        os.makedirs(tdir, exist_ok=True)

        # 范例清单
        L = ["# 范例清单 · %s" % theme, ""]
        if scored:
            L.append("语料库中与「%s」相关的范例工程，按相关度排序。直接读 .hd 原文学积木搭法。" % theme)
            L.append("")
            for sc, d, fn, fp, _ in scored[:10]:
                repo = fn.split("__")[0] if "__" in fn else "?"
                L.append("- `%s`（%s，相关度 %d）" % (fp.replace(ROOT + os.sep, "").replace("\\", "/"), repo, sc))
        else:
            L.append("语料库中**没有**「%s」相关范例。补货套路：" % theme)
            L.append("")
            L.append("1. GitHub 搜 `edittype extension:hd %s`（天问工程唯一指纹）" % theme.split("·")[0])
            L.append("2. 官网 twdocs/论坛搜对应关键词")
            L.append("3. 找到的 .hd 丢进 corpus/asr_pro/ 重跑本生成器")
        open(os.path.join(tdir, "范例清单.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")

        # 语法速览
        S = ["# 语法速览 · %s" % theme, ""]
        S.append("> 块 type 来自块速查表与 813 库反查；XML 片段抄自语料真实工程（截断展示）。")
        S.append("> field 名/下拉取值细节查《43-官方库块明细》或《块速查-板型》。")
        S.append("")
        # 相关块清单（从 blocks/asr_pro.md 按 blk 过滤）
        bt = os.path.join(ROOT, "blocks", "asr_pro.md")
        hits = []
        if os.path.exists(bt):
            for line in open(bt, encoding="utf-8"):
                if line.startswith("|") and any(re.search(b, line, re.I) for b in cfg["blk"]):
                    hits.append(line.rstrip())
        if hits:
            S.append("## 相关块（asr_pro 板）")
            S.append("")
            S.extend(hits[:20])
            S.append("")
        # 真实 XML 片段（跨前 5 个范例找，第一名可能只是文件名沾边）
        if cfg["blk"]:
            for _, _, fn, fp, _ in scored[:5]:
                try:
                    raw = open(fp, encoding="utf-8", errors="ignore").read()
                except Exception:
                    continue
                snips = extract_snippets(raw, cfg["blk"])
                if snips:
                    S.append("## 真实 XML 片段（来自 %s）" % os.path.basename(fn))
                    S.append("")
                    for sn in snips:
                        S.append("```xml")
                        S.append(sn[:400])
                        S.append("```")
                        S.append("")
                    break
        open(os.path.join(tdir, "语法速览.md"), "w", encoding="utf-8").write("\n".join(S) + "\n")
        index.append((theme, len(scored)))

    # 总 README + 工作流
    R = ["# 范例语法 · 总入口", ""]
    R.append("拿到任务（比如「做个座机」）的工作流：")
    R.append("")
    R.append("1. 按任务关键词进对应主题文件夹（没有就按座机电话/范例清单.md 的补货套路去搜）")
    R.append("2. 读 `范例清单.md` → 挑相关度最高的语料 .hd 直接读，学积木搭法")
    R.append("3. 读 `语法速览.md` 拿块 type 和真实 XML 片段；field 细节查 43/45 号明细")
    R.append("4. 按《30-图形hd生成模板》拼工程，库块配 officialLib（41 号规则）")
    R.append("5. **跑 hd_lint.py 校验，全过才交付**")
    R.append("")
    R.append("## 主题索引（范例数）")
    R.append("")
    for t, n in sorted(index, key=lambda x: -x[1]):
        R.append("- %s/：%d 个范例" % (t, n))
    R.append("")
    R.append("> 本目录由 tools/gen_examples_syntax.py 生成；语料库 corpus/ 更新后重跑即可。")
    open(os.path.join(OUT, "README.md"), "w", encoding="utf-8").write("\n".join(R) + "\n")
    print("主题数:", len(index), "| 总入口:", os.path.join(OUT, "README.md"))
    for t, n in sorted(index, key=lambda x: -x[1]):
        print("  %s: %d" % (t, n))

if __name__ == "__main__":
    main()
