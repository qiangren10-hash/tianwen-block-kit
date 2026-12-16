#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成《按功能找块索引》：解析 blocks/asr_pro.md 全量速查表（内置+扩展库+语料实测），
按中文功能域归组、按使用频次排序。AI 一跳到位，不用通读 45 篇文档。"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "blocks", "asr_pro.md")

DOMAINS = [
    ("舵机", ["舵机", "servo"]),
    ("电机/马达/车轮", ["电机", "马达", "车轮", "motor"]),
    ("灯光/LED/彩灯/WS2812", ["灯", "WS2812", "彩灯", "RGB", "呼吸"]),
    ("语音播报/音色/音量", ["播报", "音色", "音量", "合成", "speak", "语速"]),
    ("唤醒词/命令词/识别", ["唤醒", "命令词", "识别", "词条", "自学习", "snid"]),
    ("音乐/MP3/播放", ["MP3", "音乐", "播放", "歌曲", "mp3", "音频"]),
    ("温湿度/传感器", ["温度", "湿度", "DHT", "传感", "光照", "气体", "adc", "模拟量"]),
    ("距离/超声波/红外/人体", ["距离", "超声波", "红外", "人体", "测距"]),
    ("时间/延时/定时", ["延时", "等待", "定时", "时间", "delay", "毫秒", "秒"]),
    ("引脚/IO/电平", ["引脚", "电平", "GPIO", "复用", "中断"]),
    ("PWM/模拟输出", ["PWM", "占空比", "模拟", "频率"]),
    ("变量/运算/随机", ["变量", "声明", "赋值", "随机", "取整", "绝对值", "三角"]),
    ("比较/逻辑运算", ["比较", "逻辑", "与", "或", "非", "大于", "小于", "等于"]),
    ("循环/判断/函数", ["循环", "重复", "判断", "如果", "否则", "函数", "switch", "case", "跳出", "等待直到"]),
    ("串口/打印", ["串口", "Serial", "打印", "波特率"]),
    ("WiFi/网络/蓝牙", ["WiFi", "网络", "蓝牙", "BLE", "http", "mqtt", "配网"]),
    ("显示/OLED/屏幕", ["显示", "OLED", "屏幕", "彩屏", "LCD", "字体", "图像", "取模"]),
    ("休眠/系统/电源", ["休眠", "睡眠", "看门狗", "复位", "电池", "电压", "充电"]),
]

def freq(row):
    m = re.search(r"📊(\d+)", row)
    return int(m.group(1)) if m else 0

rows = []
for line in open(SRC, encoding="utf-8"):
    line = line.strip()
    if not line.startswith("| `"):
        continue
    parts = [p.strip() for p in line.split("|")]
    # parts: ['', '`type`', '参数', '说明 来源', '频次', '']
    if len(parts) < 5:
        continue
    t = parts[1].strip("`")
    params = parts[2]
    desc = parts[3]
    rows.append((t, params, desc, freq(line)))
print("parsed rows:", len(rows))

out = []
total = 0
out.append("# 40 - 按功能找块索引（ASRPRO，3042 块体系检索层）")
out.append("")
out.append("> 用户说『舵机』『灯光』『音乐』，直接跳对应小节拿块，禁止通读全部文档再找。")
out.append("> 排序按真实工程使用频次（📊N=语料中出现 N 次）。需要字段细节查《块速查-asr_pro》全表对应行。")
out.append("> 各小节只收前 15 个最常用块；没有命中的功能域说明 ASRPRO 没有现成块，明说，禁止编块。")
out.append("")
out.append("## AI 用法（四步）")
out.append("")
out.append("1. 拆需求 → 对号入座小节（一个需求常涉及多域，各查各的）")
out.append("2. 挑块：块上显示与需求语义最贴近的；频次高的优先")
out.append("3. 块 type + 参数确认后，按《30-图形hd生成模板》的 XML 骨架出工程")
out.append("4. 小节没有 → 查全表 → 全表没有 → 明说没有，不许编")
out.append("")

for domain, kws in DOMAINS:
    hits = []
    for t, params, desc, fr in rows:
        s = (t + " " + params + " " + desc).lower()
        if any(k.lower() in s for k in kws):
            hits.append((fr, t, params, desc))
    hits.sort(reverse=True)
    shown = hits[:15]
    total += len(shown)
    out.append("## %s（命中 %d 块，收前 %d）" % (domain, len(hits), len(shown)))
    out.append("")
    if not shown:
        out.append("（ASRPRO 无现成块命中该功能域，需要时查全表或用官方库）")
        out.append("")
        continue
    out.append("| 块 type | 块上显示/参数 | 说明 | 频次 |")
    out.append("|---|---|---|---|")
    for fr, t, params, desc in shown:
        params = params.replace("|", "/")[:90]
        desc = desc.replace("|", "/")[:80]
        out.append("| `%s` | %s | %s | 📊%d |" % (t, params, desc, fr))
    out.append("")

out_path = os.path.join(ROOT, "knowledge-base", "40-find-blocks-by-function.md")
with open(out_path, "w", encoding="utf-8") as f:
    f.write("\n".join(out) + "\n")
print("OK ->", out_path)
print("domains:", len(DOMAINS), "listed blocks:", total, "bytes:", len("\n".join(out).encode('utf-8')))
