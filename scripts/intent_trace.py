#!/usr/bin/env python3
"""意图推断与提示词对齐工具 —— 让 AI 看懂字符代码背后的"用户意图"。

需求背景：用户把字符模式代码发给 AI，希望 AI 看得懂"我到底想要什么"；
并且把当初的原始提示词也给 AI，让 AI 推断"提示词 → 代码"的对应关系，
尤其把反复提点才补上的细节固化成"以后这么提需求就该这么写"的经验。

三个能力：
  reverse  代码 → 意图规格（功能/硬件/架构/质量四类意图 + 每个意图的实现位置）
  align    代码 + 原始提示词 → 对齐矩阵（明确要求且实现 / 要求未实现 / AI额外补充 / 模糊被具体化）
  spec     输出可复用的"意图规格"，AI 据此可为同类需求重新生成代码

用法：
  python intent_trace.py <代码.hd>                       # 只做 reverse + spec（无提示词）
  python intent_trace.py <代码.hd> --prompt <提示词.txt>  # 完整 reverse + align + spec
  python intent_trace.py <代码.hd> --prompt-text "..."    # 直接给提示词文本
  python intent_trace.py <代码.hd> --json                 # 机器可读输出

零第三方依赖。复用 hd_understand.py 的解析。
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

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
from hd_understand import understand_code, detect_format

# ============ 功能意图关键词表（中文需求词 → 代码标识） ============
FEATURE_KEYWORDS = {
    "跳舞": ["dance", "跳个舞", "跳舞", "ACT_DANCE", "do_dance"],
    "点头": ["nod", "点点头", "点头", "ACT_NOD", "do_nod"],
    "摇头": ["shake", "摇摇头", "摇头", "ACT_SHAKE", "do_shake"],
    "转圈": ["spin", "转个圈", "转一下", "ACT_SPIN", "do_spin"],
    "喷雾": ["mist", "喷雾", "雾化", "ACT_MIST", "do_mist", "MIST_PIN"],
    "播放音乐": ["music", "播放音乐", "音乐", "ACT_MUSIC", "do_music", "mp3", "MP3", "MUSIC_ID"],
    "停止音乐": ["stop_music", "停止音乐", "ACT_STOP_MUSIC", "cancel_music"],
    "音量调节": ["vol", "音量", "vol_set", "cur_vol", "音量加", "音量减"],
    "紧急停止": ["stop", "停止", "别动", "ACT_STOP", "stop_req", "do_stop"],
    "休眠退出": ["sleep", "休眠", "退出", "sys_sleep", "asr_sleep"],
    "语音播报": ["say", "播报", "playid", "prompt_play", "say_id"],
    "串口调试": ["Serial", "串口", "115200"],
}

# 质量意图：从注释里的"避免/防止/不要"等反推
# 每项: (代码侧正则, 意图描述, 实现方式, 提示词侧关键词列表)
QUALITY_PATTERNS = [
    (r'避免.{0,30}(?:死循环|卡死)', "舵机角度自记录避免死循环", "arm_t.ang / 不依赖 Servo::read()",
     ["死循环", "卡死", "读角度", "角度误差"]),
    (r'(?:大电流|同时大电流|分时)', "分时动作避免大电流", "舵机依次回中 / 喷雾与舵机分时",
     ["大电流", "同时动", "分时", "电流"]),
    (r'prompt_stop_play.{0,40}(?:掐|回复语)|不要.{0,20}prompt_stop_play', "不掐断抢占式回复语", "回调里不调 prompt_stop_play",
     ["掐断", "抢占", "不要停播", "别停播"]),
    (r'(?:上电|开机).{0,20}(?:乱转|中位)', "上电舵机回中防乱转", "attach 后立即 write(90)",
     ["乱转", "开机乱", "上电乱"]),
    (r'休眠.{0,30}(?:关|停)|防止忘关', "休眠关雾化器防忘关", "sys_sleep_hook 关雾化器停音乐",
     ["休眠", "忘关", "睡眠"]),
    (r'(?:宏定义|只改这里|实际接线)', "引脚用宏定义隔离便于改接线", "#define xxx_PIN",
     ["宏定义", "接线", "改引脚"]),
    (r'(?:不阻塞|常驻任务|信箱)', "识别与执行解耦不阻塞语音", "action_req 信箱 + RTOS 任务",
     ["阻塞", "常驻", "线程", "任务"]),
    (r'超时保护|timeout', "播报排队超时保护防卡死", "say_id 循环限时",
     ["超时", "卡死", "死等"]),
    (r'避开.{0,20}红外|红外.{0,20}占用', "引脚避开红外默认占用", "注释说明 + 引脚分配",
     ["红外", "避开"]),
]

# 架构意图
ARCH_PATTERNS = [
    (r'xTaskCreate|robot_action_task|常驻任务', "RTOS 常驻任务执行耗时动作"),
    (r'volatile\s+int\s+\w+_req|action_req|stop_req|cancel_music', "volatile 标志位做任务间通信"),
    (r'#define\s+ACT_', "动作枚举常量统一分发"),
    (r'#if\s+USE_', "编译开关切换硬件方案"),
    (r'typedef struct|arm_t', "结构体封装舵机状态"),
]


def reverse_intents(info, code):
    """从代码解析结果逆向出四类意图。"""
    intents = {"functional": [], "hardware": [], "architectural": [], "quality": []}

    # 功能意图：关键词命中
    for name, kws in FEATURE_KEYWORDS.items():
        hits = [kw for kw in kws if kw.lower() in code.lower()]
        if hits:
            # 找实现位置（函数或 case）
            locations = []
            for m in re.finditer(r'(void\s+(\w*(?:' + re.escape(hits[0].split("_")[0]) + r')\w*)\s*\(|case\s+\d+[^\n]*(?:' + '|'.join(re.escape(h) for h in hits) + r'))', code, re.I):
                locations.append(m.group(0)[:60])
            intents["functional"].append({
                "intent": name,
                "evidence": hits[:4],
                "locations": locations[:3],
            })

    # 硬件意图：引脚宏
    for p in info["defines"]["pins"]:
        intents["hardware"].append({
            "intent": p["name"],
            "value": p["value"],
            "note": p["note"],
        })

    # 架构意图
    for pat, desc in ARCH_PATTERNS:
        if re.search(pat, code):
            intents["architectural"].append({"intent": desc})

    # 质量意图：从注释反推
    for item in QUALITY_PATTERNS:
        pat, desc, impl, prompt_kws = item
        if re.search(pat, code):
            intents["quality"].append({"intent": desc, "implementation": impl,
                                       "prompt_keywords": prompt_kws})

    return intents


def align_with_prompt(intents, prompt):
    """把意图与原始提示词对齐，输出四象限。"""
    aligned = {"explicit_done": [], "explicit_missing": [], "ai_added": [], "refined": []}
    p = prompt.lower()
    # 提示词里明确提到的功能
    prompt_features = set()
    for name, kws in FEATURE_KEYWORDS.items():
        if any(kw.lower() in p for kw in kws):
            prompt_features.add(name)
    code_features = {i["intent"] for i in intents["functional"]}

    for name in prompt_features & code_features:
        aligned["explicit_done"].append(name)
    for name in prompt_features - code_features:
        aligned["explicit_missing"].append(name)
    # 代码有但提示词没提 —— 这些往往是反复提点补充的或 AI 自主发挥
    for name in code_features - prompt_features:
        aligned["ai_added"].append(name)

    # 质量意图：逐条用该意图的提示词关键词精确判断来源
    for q in intents["quality"]:
        kws = q.get("prompt_keywords", [])
        hit = [kw for kw in kws if kw in p]
        aligned["refined"].append({
            "item": q["intent"],
            "likely_from": ("提示词明确要求（命中：" + "、".join(hit) + "）") if hit
                           else "用户反复提点补充 / AI 按工程经验添加（提示词未提）",
            "explicit": bool(hit),
        })
    return aligned, sorted(prompt_features), sorted(code_features)


def make_spec(intents, aligned=None):
    """输出可复用意图规格：AI 据此可为同类需求重新生成代码。"""
    spec = {
        "功能规格": [i["intent"] for i in intents["functional"]],
        "硬件规格": [f"{i['intent']}={i['value']} {i['note']}".strip() for i in intents["hardware"]],
        "架构规格": [i["intent"] for i in intents["architectural"]],
        "质量红线": [i["intent"] for i in intents["quality"]],
    }
    if aligned:
        spec["必须保留的用户意图"] = aligned["explicit_done"]
        spec["反复提点固化的经验"] = [r["item"] for r in aligned["refined"]]
    return spec


def make_markdown(intents, aligned, prompt_features, code_features, spec, path, has_prompt):
    L = ["# 代码意图推断报告", "", f"- 文件：`{path}`", ""]
    L += ["## 1. 从代码逆向出的意图", ""]
    L += ["### 功能意图（用户想要什么功能）", ""]
    for i in intents["functional"]:
        L.append(f"- {i['intent']}　证据：{', '.join(i['evidence'])}")
    L += ["", "### 硬件意图（接线与外设）", ""]
    for i in intents["hardware"]:
        L.append(f"- {i['intent']} = {i['value']}" + (f"　{i['note']}" if i["note"] else ""))
    L += ["", "### 架构意图（代码怎么组织）", ""]
    for i in intents["architectural"]:
        L.append(f"- {i['intent']}")
    L += ["", "### 质量意图（用户反复强调的『别这样做』）", ""]
    for i in intents["quality"]:
        L.append(f"- {i['intent']}　实现：{i['implementation']}")

    if has_prompt:
        L += ["", "## 2. 提示词 ↔ 代码 对齐矩阵", ""]
        L += [f"- 提示词明确要求：{', '.join(prompt_features) or '无'}"]
        L += [f"- 代码实现的功能：{', '.join(code_features) or '无'}"]
        L += ["", "四象限：", ""]
        L.append(f"- 【明确要求且实现】{', '.join(aligned['explicit_done']) or '无'}")
        L.append(f"- 【明确要求但未实现】{', '.join(aligned['explicit_missing']) or '无'}　← 需追问或补做")
        L.append(f"- 【代码有但提示词没提】{', '.join(aligned['ai_added']) or '无'}　← 多为反复提点补充/AI发挥")
        L += ["", "质量细节来源推断："]
        for r in aligned["refined"]:
            L.append(f"- {r['item']}　← {r['likely_from']}")

    L += ["", "## 3. 可复用意图规格（AI 按此重新生成同类代码）", ""]
    for k, v in spec.items():
        L.append(f"### {k}")
        for item in v:
            L.append(f"- {item}")
        L.append("")
    if not has_prompt:
        L += ["---", "", "提示：本次未提供原始提示词，只做了代码→意图逆向。",
              "用 `--prompt <文件>` 或 `--prompt-text \"...\"` 补上提示词，即可跑完整对齐推断。"]
    return "\n".join(L)


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    path = sys.argv[1]
    text = open(path, encoding="utf-8", errors="replace").read()
    fmt = detect_format(text)
    if fmt != "code":
        print("意图推断目前针对字符模式代码工程（edittype=asr_procode）。当前文件是:", fmt)
        return
    info = understand_code(text)
    intents = reverse_intents(info, text)

    prompt = None
    if "--prompt" in sys.argv:
        i = sys.argv.index("--prompt")
        if i + 1 < len(sys.argv):
            prompt = open(sys.argv[i + 1], encoding="utf-8", errors="replace").read()
    elif "--prompt-text" in sys.argv:
        i = sys.argv.index("--prompt-text")
        if i + 1 < len(sys.argv):
            prompt = sys.argv[i + 1]

    has_prompt = bool(prompt)
    if has_prompt:
        aligned, pf, cf = align_with_prompt(intents, prompt)
    else:
        aligned, pf, cf = None, [], sorted({i["intent"] for i in intents["functional"]})
    spec = make_spec(intents, aligned)

    if "--json" in sys.argv:
        out = {"intents": intents, "aligned": aligned,
               "prompt_features": pf, "code_features": cf, "spec": spec}
        print(json.dumps(out, ensure_ascii=False, indent=2))
    else:
        print(make_markdown(intents, aligned, pf, cf, spec, path, has_prompt))


if __name__ == "__main__":
    main()
