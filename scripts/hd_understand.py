#!/usr/bin/env python3
"""天问 .hd 文件 AI 理解器 —— 让任何 AI 拿到 .hd 就能读懂它。

.hd 有两种完全不同的形态（后缀相同，内容不同）：
  1. 图形工程：根节点 <xml> 的 Blockly XML（edittype="asr_pro"）
  2. 字符工程：纯 C/C++ 源码，尾部 /** edittype="asr_procode" */

本工具自动识别格式，解析出 AI 需要知道的一切：
  - 语音配置（音色、欢迎语、退出语、全部词条 ID 映射）
  - 引脚分配与接线说明（宏定义 + 注释）
  - 全局状态与动作信箱（volatile / ACT_* 常量）
  - 函数清单与设计意图（从中文注释提炼）
  - ASR_CODE 识别分发逻辑（ID → 动作）
  - 可转图形程度评估（与 c2hd.py 联动）

用法：
  python hd_understand.py <工程.hd>
  python hd_understand.py <工程.hd> --json      # 机器可读输出
  python hd_understand.py <工程.hd> --brief     # 精简摘要

零第三方依赖。
"""
import os
import re
import sys
import json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

# ==================== 格式识别 ====================
def detect_format(text):
    t = text.lstrip()
    if t.startswith("<xml") or t.startswith("<?xml"):
        return "graphic"      # 图形 Blockly XML
    m = re.search(r'edittype\s*=\s*"?([^"\s*]+)', text)
    if m and "code" in m.group(1):
        return "code"         # 字符工程 C 代码
    if re.search(r'#include\s*[<"]', text):
        return "code"
    return "unknown"


# ==================== 字符工程解析 ====================
def parse_voice_config(text):
    speak = re.search(r'//\{speak:([^,}]+)(?:,vol:([^,}]+))?(?:,speed:([^,}]+))?', text)
    playids = [(m.group(1), m.group(2).strip()) for m in
               re.finditer(r'//\{playid:(\d+),voice:([^}]*)\}', text)]
    ids = [{"id": m.group(1), "type": m.group(2), "asr": m.group(3), "reply": m.group(4)}
           for m in re.finditer(
               r'//\{ID:(\d+),\s*keyword:"([^"]*)",\s*ASR:"([^"]*)",\s*ASRTO:"([^"]*)"\}', text)]
    return {
        "voice": speak.group(1).strip() if speak else None,
        "vol": speak.group(2).strip() if speak else None,
        "speed": speak.group(3).strip() if speak else None,
        "playids": playids,
        "word_count": len(ids),
        "wake_words": [i["asr"] for i in ids if i["type"] == "唤醒词"],
        "commands": [{"id": i["id"], "asr": i["asr"], "reply": i["reply"]}
                     for i in ids if i["type"] == "命令词"],
        "all_ids": ids,
    }


def parse_defines(text):
    """解析 #define 宏（尤其 *_PIN 与功能开关），带行尾注释。"""
    defs = []
    for m in re.finditer(r'#define\s+(\w+)\s+([^\n/]+?)\s*(?://\s*(.*))?$', text, re.M):
        name, val, note = m.group(1), m.group(2).strip(), (m.group(3) or "").strip()
        defs.append({"name": name, "value": val, "note": note})
    pins = [d for d in defs if "PIN" in d["name"]]
    switches = [d for d in defs if re.match(r'USE_|ENABLE_', d["name"])]
    consts = [d for d in defs if re.match(r'ACT_|SERVO_|MUSIC_|MIST_|MP3_', d["name"])]
    return {"all": defs, "pins": pins, "switches": switches, "consts": consts}


def parse_globals(text):
    """解析全局状态变量与动作信箱常量。"""
    volatiles = [(m.group(1), m.group(2).strip()) for m in
                 re.finditer(r'volatile\s+\w+\s+(\w+)\s*(?:=\s*([^;]+))?;', text)]
    acts = [(m.group(1), m.group(2).strip(), (m.group(3) or "").strip()) for m in
            re.finditer(r'#define\s+(ACT_\w+)\s+(\d+)\s*(?://\s*(.*))?$', text, re.M)]
    return {"volatile": volatiles, "actions": acts}


def parse_functions(text):
    """解析函数清单及其前面的注释块（设计意图）。"""
    funcs = []
    pattern = re.compile(
        r'(/\*.*?\*/\s*)?'
        r'(?:^|\n)\s*((?:void|int|uint\d+_t|char|bool|float|double|static\s+\w+)\s+[\w\*]+\s*\([^;{]*\))\s*\{',
        re.S)
    for m in pattern.finditer(text):
        comment = (m.group(1) or "").strip()
        sig = " ".join(m.group(2).split())
        name = re.search(r'(\w+)\s*\(', sig)
        name = name.group(1) if name else "?"
        # 取注释里的说明行（去掉 /** */ 边框和星号）
        notes = []
        for line in comment.splitlines():
            line = re.sub(r'^\s*/\*+|\*+/\s*$|^\s*\*\s?', '', line).strip()
            if line and not line.startswith("---"):
                notes.append(line)
        funcs.append({"name": name, "signature": sig, "notes": notes})
    return funcs


def parse_asr_dispatch(text):
    """解析 ASR_CODE 里 switch(snid) 的 case → 动作 映射。"""
    fm = re.search(r'void\s+ASR_CODE\s*\(\s*\)\s*\{(.*?)\n\}', text, re.S)
    if not fm:
        return []
    body = fm.group(1)
    dispatch = []
    # 逐 case 提取（含 fall-through 与多行）
    for m in re.finditer(r'case\s+(\d+)\s*:(.*?)(?=case\s+\d+\s*:|default\s*:|$)', body, re.S):
        cid = m.group(1)
        chunk = m.group(2)
        acts = []
        # 识别 action_req = ACT_XXX
        ar = re.search(r'action_req\s*=\s*(ACT_\w+)', chunk)
        if ar:
            acts.append("请求动作:" + ar.group(1))
        for ar in re.finditer(r'(stop_req|cancel_music)\s*=\s*(\d)', chunk):
            acts.append(f"{ar.group(1)}={ar.group(2)}")
        for ar in re.finditer(r'vol_set\s*\(\s*cur_vol\s*\)', chunk):
            acts.append("设置音量")
        if "break" not in chunk and not acts:
            acts.append("空/仅回复语")
        note = ""
        nc = re.search(r'//\s*(.+)', chunk)
        if nc:
            note = nc.group(1).strip()
        dispatch.append({"id": cid, "actions": acts, "note": note})
    return dispatch


def parse_design_intents(text):
    """从长注释块提炼设计意图（AI 最需要知道的"为什么"）。"""
    intents = []
    for m in re.finditer(r'/\*(.*?)\*/', text, re.S):
        block = m.group(1)
        lines = [re.sub(r'^\s*\*\s?', '', l).strip() for l in block.splitlines()]
        lines = [l for l in lines if l and not set(l) <= set("=- ")]
        if lines:
            intents.append(" ".join(lines)[:300])
    # 行注释里的关键设计说明（含"避免""防止""不要""注意""避免"等）
    for m in re.finditer(r'//\s*(.{6,80}(?:避免|防止|不要|不能|否则|注意|中断|阻塞|防止忘关|防).{0,60})', text):
        intents.append(m.group(1).strip())
    return intents[:20]


def understand_code(text):
    return {
        "format": "code",
        "edittype": (re.search(r'edittype\s*=\s*"([^"]+)"', text) or [None, "asr_procode"])[1],
        "lines": len(text.splitlines()),
        "voice": parse_voice_config(text),
        "defines": parse_defines(text),
        "globals": parse_globals(text),
        "functions": parse_functions(text),
        "dispatch": parse_asr_dispatch(text),
        "design_intents": parse_design_intents(text),
        "includes": re.findall(r'#include\s*[<"]([^>"]+)[>"]', text),
    }


# ==================== 图形工程解析 ====================
def local(tag):
    return tag.split("}")[-1] if "}" in tag else tag

def understand_graphic(text):
    import xml.etree.ElementTree as ET
    info = {"format": "graphic", "edittype": None, "block_count": 0,
            "block_types": {}, "voice": {}, "error": None}
    try:
        root = ET.fromstring(text)
        em = re.search(r'edittype\s*=\s*"([^"]+)"', text)
        info["edittype"] = em.group(1) if em else None
        blocks = [e for e in root.iter() if local(e.tag) == "block"]
        info["block_count"] = len(blocks)
        from collections import Counter
        info["block_types"] = dict(Counter(b.get("type") for b in blocks))
        # 语音配置
        words = []
        welcomes, sleeps, speaks = [], [], []
        funcs, variables = [], []
        peripherals = {}
        for b in blocks:
            t = b.get("type")
            fields = {f.get("name"): (f.text or "") for f in b if local(f.tag) == "field"}
            if t == "asr_speak":
                info["voice"]["voice"] = fields.get("VOICE_SET")
                info["voice"]["vol"] = fields.get("vol")
            elif "asr_speak" in t:
                speaks.append({k: v for k, v in fields.items()})
            elif t == "asr_welcom":
                welcomes.append(fields.get("NAME"))
            elif t == "asr_sleep":
                sleeps.append(fields.get("NAME"))
            elif t == "asr_id":
                words.append({"id": fields.get("id"), "asr": fields.get("ASR"),
                              "type": fields.get("leibie"), "reply": fields.get("huifu")})
            elif t == "procedures_defnoreturn":
                funcs.append(fields.get("NAME"))
            elif t in ("variables_set", "variables_get", "variables_declare"):
                for k, v in fields.items():
                    if v:
                        variables.append(v)
        info["voice"]["words"] = words
        info["voice"]["welcome"] = welcomes
        info["voice"]["sleep"] = sleeps
        info["voice"]["speaks"] = speaks
        info["functions"] = funcs
        info["variables"] = sorted(set(variables))
        # 外设识别：从块类型名归纳
        type_names = list(info["block_types"].keys())
        def has(prefix):
            return [t for t in type_names if t.startswith(prefix)]
        if has("asr_ws2812"):
            peripherals["WS2812灯带"] = has("asr_ws2812")
        if has("asr_lu_mp3") or has("asr_mp3"):
            peripherals["MP3模块"] = has("asr_lu_mp3") + has("asr_mp3")
        if has("thread_app"):
            peripherals["多线程任务"] = has("thread_app")
        if has("create_queue") or has("rec_messga"):
            peripherals["消息队列"] = has("create_queue") + has("rec_messga")
        if has("gpio_digitalw"):
            peripherals["GPIO输出"] = has("gpio_digitalw")
        info["peripherals"] = peripherals
    except Exception as e:
        info["error"] = str(e)
    return info


# ==================== 转换可行性评估（联动 c2hd） ====================
def assess_convertibility(info):
    """判断字符工程转到图形工程的可行程度。"""
    if info["format"] != "code":
        return {"level": "N/A", "text": "已是图形工程，无需转换"}
    voice_ok = info["voice"]["word_count"] > 0
    acts = info["globals"]["actions"]
    has_statemachine = len(acts) > 0
    has_dispatch = len(info["dispatch"]) > 0
    # 检测图形块难以表达的高阶结构
    advanced = []
    if has_statemachine:
        advanced.append("动作信箱状态机(volatile+ACT_*): 图形块无对应,不可逆")
    if re.search(r'xTaskCreate|vTaskDelete', info.get("_raw", "")):
        advanced.append("RTOS任务: 图形块无对应,不可逆")
    if re.search(r'void\s+\w+\s*\(\s*\w+\s*\*', info.get("_raw", "")):
        advanced.append("指针/结构体操作: 图形块无对应,不可逆")
    has_hooks = len(info["functions"]) > 8

    if advanced:
        return {
            "level": "PARTIAL",
            "text": "语音配置可高保真转图形；但动作逻辑用了图形块无法表达的结构，需保留C代码",
            "high_fidelity": ["全部语音伪注释(音色/欢迎语/词条ID)", "ASR_CODE的switch分发骨架"],
            "irreversible": advanced,
            "recommendation": "转图形工程时：语音部分生成asr_*块，复杂逻辑用注释块(block_with_textarea)保留原C代码，不要丢",
        }
    if voice_ok and has_dispatch:
        return {"level": "HIGH", "text": "模板化代码，可高保真转图形（c2hd.py 直接处理）"}
    return {"level": "LOW", "text": "非模板化代码，转换需大量人工介入"}


# ==================== 报告生成 ====================
def make_markdown(info, path, brief=False):
    L = ["# .hd 文件理解报告", ""]
    L.append(f"- 文件：`{path}`")
    L.append(f"- 格式：**{info['format']}**（{'字符代码工程' if info['format']=='code' else '图形积木工程'}）")
    if info["format"] == "graphic":
        L += [f"- 积木总数：{info['block_count']}",
              f"- 词条数：{len(info['voice'].get('words',[]))}",
              f"- 主板类型：{info.get('edittype')}"]
        if info.get("error"):
            L.append(f"- ⚠ 解析错误：{info['error']}")
            return "\n".join(L)
        # 外设
        per = info.get("peripherals", {})
        if per:
            L += ["", "## 外设与能力", ""]
            for name, types in per.items():
                L.append(f"- {name}：{', '.join(types)}")
        # 函数
        if info.get("functions"):
            L += ["", "## 函数清单（自定义功能）", ""]
            L.append("- " + "、".join(info["functions"]))
        # 变量
        if info.get("variables") and not brief:
            L += ["", "## 变量", ""]
            L.append("- " + "、".join(info["variables"][:30]))
        # 语音配置
        v = info["voice"]
        L += ["", "## 语音配置", ""]
        if v.get("voice"):
            L.append(f"- 音色：{v['voice']}，音量：{v.get('vol')}")
        for sp in v.get("speaks", []):
            L.append("- 播报音色块：" + ", ".join(f"{k}={val}" for k, val in sp.items()))
        if v.get("welcome"):
            L.append(f"- 欢迎语：{' / '.join(v['welcome'])}")
        if v.get("sleep"):
            L.append(f"- 退出语：{' / '.join(v['sleep'])}")
        words = v.get("words", [])
        wake = [w for w in words if w.get("type") == "唤醒词"]
        cmds = [w for w in words if w.get("type") == "命令词"]
        L.append(f"- 唤醒词 {len(wake)} 个，命令词 {len(cmds)} 个")
        if not brief and words:
            L += ["", "词条表（ID | 类型 | 词条 | 应答）：", ""]
            for w in words:
                L.append(f"- {w['id']} | {w.get('type')} | {w.get('asr')} | {w.get('reply')}")
        return "\n".join(L)

    # 字符工程
    v = info["voice"]
    L += [f"- 主板类型：{info['edittype']}  |  代码行数：{info['lines']}", ""]
    L += ["## 1. 语音配置", ""]
    if v["voice"]:
        L.append(f"- 音色：{v['voice']}，音量：{v['vol']}，语速：{v['speed']}")
    L.append(f"- 欢迎语：{next((x[1] for x in v['playids'] if x[0]=='10001'), 'SDK自动播报')}")
    L.append(f"- 退出语：{next((x[1] for x in v['playids'] if x[0]=='10002'), '无')}")
    L.append(f"- 播报语音 {len([x for x in v['playids'] if x[0] not in ('10001','10002')])} 条，词条 {v['word_count']} 个")
    L.append(f"- 唤醒词：{', '.join(v['wake_words']) or '无'}")
    if not brief:
        L += ["", "词条映射表（ID → 命令词 → 应答）：", "",
              "| ID | 命令词 | 应答 |", "| --- | --- | --- |"]
        for c in v["commands"]:
            L.append(f"| {c['id']} | {c['asr']} | {c['reply']} |")

    d = info["defines"]
    L += ["", "## 2. 引脚与硬件", ""]
    for p in d["pins"]:
        L.append(f"- {p['name']} = {p['value']}" + (f"  — {p['note']}" if p["note"] else ""))
    if d["switches"]:
        L += ["", "功能开关："]
        for s in d["switches"]:
            L.append(f"- {s['name']} = {s['value']}" + (f"  — {s['note']}" if s["note"] else ""))

    g = info["globals"]
    if g["actions"]:
        L += ["", "## 3. 动作信箱（状态机）", ""]
        L.append("全局动作请求标志 + 动作常量，识别回调只投递请求，动作在常驻任务执行，避免阻塞语音识别：")
        for item in g["actions"]:
            name, val = item[0], item[1]
            note = item[2] if len(item) > 2 else ""
            L.append(f"- {name} = {val}" + (f"  — {note}" if note else ""))
    if g["volatile"]:
        L += ["", "全局状态：" + ", ".join(f"{n}(={v})" for n, v in g["volatile"])]

    if info["dispatch"]:
        L += ["", "## 4. 识别分发逻辑（ID → 动作）", "",
              "| ID | 动作 | 备注 |", "| --- | --- | --- |"]
        for item in info["dispatch"]:
            L.append(f"| {item['id']} | {', '.join(item['actions']) or '—'} | {item['note']} |")

    if not brief:
        L += ["", "## 5. 函数清单", ""]
        for f in info["functions"]:
            L.append(f"- {f['name']}()" + (f"  — {f['notes'][0]}" if f["notes"] else ""))
        if info["design_intents"]:
            L += ["", "## 6. 设计意图（注释里提炼，AI 修改前必读）", ""]
            for x in info["design_intents"][:12]:
                L.append(f"- {x}")

    conv = assess_convertibility(info)
    L += ["", "## 7. 转图形可行性（联动 c2hd）", "",
          f"- 结论：**{conv['level']}** — {conv['text']}"]
    if conv.get("high_fidelity"):
        L.append("- 可高保真转：" + "、".join(conv["high_fidelity"]))
    if conv.get("irreversible"):
        L.append("- 不可逆：" + "；".join(conv["irreversible"]))
    if conv.get("recommendation"):
        L.append("- 建议：" + conv["recommendation"])
    return "\n".join(L)


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    path = sys.argv[1]
    text = open(path, encoding="utf-8", errors="replace").read()
    fmt = detect_format(text)
    if fmt == "code":
        info = understand_code(text)
        info["_raw"] = text
        raw_saved = info.pop("_raw")
        conv = assess_convertibility({**info, "_raw": raw_saved})
    elif fmt == "graphic":
        info = understand_graphic(text)
        conv = assess_convertibility(info)
    else:
        print("无法识别的 .hd 格式（既不是 Blockly XML 也不是 C 代码）")
        return
    if "--json" in sys.argv:
        clean = {k: v for k, v in info.items() if not k.startswith("_")}
        print(json.dumps({"info": clean, "convertibility": conv}, ensure_ascii=False, indent=2))
    else:
        print(make_markdown(info, path, brief="--brief" in sys.argv))


if __name__ == "__main__":
    main()
