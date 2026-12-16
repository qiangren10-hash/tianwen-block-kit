#!/usr/bin/env python3
"""从官方 MCP 拉取典型范例，生成带中文逐行注释的 AI 示范代码库。
需要 universal/tianwen_mcp_client.py 可用（走官方服务）。
"""
import os, sys, json

UNIV = r"D:\tianwen-block-kit\universal"
sys.path.insert(0, UNIV)
from tianwen_mcp_client import get_client, text_of

OUT = r"D:\tianwen-block-kit\knowledge-base\11-annotated-examples.md"

# (芯片, 范例名, 讲解标题) —— 覆盖语音、GPIO、PWM、串口、显示等典型场景
EXAMPLES = [
    ("asrpro", "3-2.语音控制板载LED", "语音识别控制 LED 开关"),
    ("asrpro", "3-3.语音控制PWM调速", "语音控制 PWM 调光/调速"),
    ("asrpro", "3-5.语音控制串口输出", "识别后串口输出"),
    ("stc8", "1-2-P4_1高低电平闪烁控制LED", "STC8 GPIO 闪烁 LED"),
    ("stc8", "2-4-P6写数值控制LED", "STC8 端口写数值"),
]

# 常见 API / 伪注释的 AI 讲解词典
API_NOTES = {
    '#include "asr.h"': "引入 ASRPRO 语音识别驱动库（对应图形块的语音初始化类积木）",
    '#include "setup.h"': "引入设置库，语音配置伪注释由它解析",
    'void ASR_CODE()': "语音识别回调函数——每次识别到词条后自动执行，对应图形里 ASR_CODE 函数块",
    'switch (snid)': "按识别 ID 分发动作：snid 是当前识别到的词条 ID（对应 asr_snid 块）",
    'switch(snid)': "按识别 ID 分发动作：snid 是当前识别到的词条 ID（对应 asr_snid 块）",
    'digitalWrite': "数字口写电平：digitalWrite(引脚, 0低/1高)，对应 gpio_digitalw 块",
    'pinMode': "引脚模式设置：pinMode(引脚, input/output)，对应引脚初始化块",
    'delay': "延时函数，毫秒级",
    'PWM': "脉宽调制，用于调光/调速",
    'Serial': "串口对象，用于与电脑/其它设备通信",
}

PSEUDO_NOTES = {
    'speak:': "【语音配置伪注释】设置播报音色/音量/语速，看似注释实为编译配置，绝不能删",
    'playid:': "【语音配置伪注释】播报语音的 ID 与内容，删了语音功能失效，绝不能删",
    'ID:': "【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删",
    'vol:': "【语音配置伪注释】音量设置",
}


def annotate(code, lines):
    """给代码逐行加中文注释说明（在保持原代码前提下，输出讲解行）。"""
    out = []
    for raw in code.splitlines():
        line = raw.strip()
        note = ""
        # 伪注释讲解
        for key, desc in PSEUDO_NOTES.items():
            if key in line and line.startswith("//"):
                note = desc
                break
        # API 讲解
        if not note:
            for key, desc in API_NOTES.items():
                if key in line:
                    note = desc
                    break
        out.append((raw, note))
    return out


def main():
    c = get_client("tianwen")
    doc = [
        "# 11 带注释的示范代码库（AI 可读）",
        "",
        "本库收录天问官方范例，并为每一行加上中文讲解，帮助 AI 理解「代码 ↔ 图形块 ↔ 配置项」的对应关系。",
        "不同 AI 对代码的的理解方式不同，因此这里用三层结构：原始代码 + 逐行注释 + 图形块对照要点。",
        "所有范例来自官方 MCP（example_get），经过编译验证，是编写新程序的标准参考。",
        "",
        "## 通用讲解（所有 ASRPRO 语音程序都适用）",
        "",
        "- 语音伪注释（`//{...}`）看着像 C 注释，实际是编译系统读取的语音配置：音色、音量、唤醒词、命令词。删掉会导致语音功能失效。它们由图形里的 asr_speak / asr_welcom / asr_id 块自动生成。",
        "- `snid` 是当前识别到的词条 ID；`switch(snid)` 或 `if(snid==N)` 实现「听到某词条→执行某动作」，对应图形里的 controls_switch_case / controls_if 块。",
        "- `ASR_CODE()` 是识别回调主函数，对应图形里 `procedures_defnoreturn(NAME=ASR_CODE)` 块。",
        "- `setup()` 是初始化函数，对应图形里的 setup / hardware_init 块。",
        "- 引脚：ASRPRO 用 PA_x/PB_x/PC_x，数字编号 0-29；STC8 用 P0-P6 端口。蓝牙/WiFi/串口注意引脚复用冲突。",
        "",
    ]
    ok, fail = 0, 0
    for chip, name, title in EXAMPLES:
        try:
            r = c.call_tool("example_get", {"chip": chip, "file": name})
            code = text_of(r)
        except Exception as e:
            fail += 1
            continue
        if not code or "未找到" in code or len(code) < 20:
            fail += 1
            continue
        ok += 1
        doc += [
            f"---",
            "",
            f"## 范例：{title}",
            "",
            f"- 芯片：`{chip}`　范例名：`{name}`　来源：官方 MCP example_get",
            "",
            "### 原始代码（官方，可直接用）",
            "",
            "```c",
            code.strip(),
            "```",
            "",
            "### 逐行讲解",
            "",
            "| 代码 | 中文讲解 |",
            "| --- | --- |",
        ]
        for line, note in annotate(code, None):
            if not note:
                continue
            safe = line.replace("|", "\\|")[:90]
            doc.append(f"| `{safe}` | {note} |")
        doc.append("")
    doc += [
        "---",
        "",
        f"共收录 {ok} 个官方范例（{fail} 个未取到）。取更多范例：`python universal/cli.py example-list <chip>`，再 `example-get`。",
        "生成图形工程对照见 [04-hd-project-format.md](04-hd-project-format.md) 和 [10-blocks-reference.md](10-blocks-reference.md)。",
    ]
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("\n".join(doc))
    print("生成", OUT, "成功", ok, "失败", fail)


if __name__ == "__main__":
    main()
