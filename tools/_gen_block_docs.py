#!/usr/bin/env python3
"""把 _blocks_raw.json 转成知识库文档：
  - 10-blocks-reference.md  全量自带图形块注释手册（按主板）
"""
import json, os

RAW = r"D:\tianwen-block-kit\knowledge-base\_blocks_raw.json"
OUT = r"D:\tianwen-block-kit\knowledge-base\10-blocks-reference.md"

# 主板中文名与常用度排序
BOARD_NAMES = {
    "asrpro": "ASRPRO 语音芯片",
    "stc8": "STC8 系列（天问51）",
    "stc12": "STC12 系列",
    "stc15": "STC15 系列",
    "stc32g": "STC32G 系列",
    "stc32g144k": "STC32G 144K",
    "c51": "经典 8051",
    "esp32c3": "ESP32-C3",
    "ch32v003": "CH32V003 RISC-V",
    "ch32v103": "CH32V103 RISC-V",
    "apm32f103": "APM32F103 ARM",
    "apm32f407": "APM32F407 ARM",
    "tw32f003": "TW32F003",
}
ORDER = ["asrpro", "stc8", "stc15", "stc12", "stc32g", "stc32g144k", "c51",
         "ch32v003", "ch32v103", "apm32f103", "apm32f407", "tw32f003", "esp32c3"]


def clean(s):
    if not s:
        return ""
    return str(s).replace("\n", " ").replace("|", "\\|").strip()


def main():
    data = json.load(open(RAW, encoding="utf-8"))
    lines = [
        "# 10 天问Block 自带图形块完整注释手册",
        "",
        "本手册由天问Block 安装目录（`C:\\twenblock\\app\\dist\\<主板>\\haodabit_blocks\\blocks\\*.js`）的块定义源码自动提取，",
        "包含每个内置图形块的 **type（.hd 里的标识符）**、块上显示文字、**官方 tooltip 注释**、参数字段和 helpUrl。",
        "这是『所有自带块』的权威注释来源——AI 生成 .hd 工程、讲解积木、选择块时以此为准，不要臆造块类型。",
        "",
        "> 说明：",
        "> - `type` 就是 .hd XML 里 `<block type=\"...\">` 的值。",
        "> - `参数` 是字段/输入名，对应 .hd 里的 `<field name=\"...\">` 或 `<value name=\"...\">`。",
        "> - `tooltip` 是软件里右键积木『帮助』显示的官方中文说明。",
        "> - 原始机器可读数据在 `_blocks_raw.json`，可用脚本查询。",
        "",
    ]
    total = 0
    for board in ORDER:
        if board not in data:
            continue
        blocks = data[board]
        total += len(blocks)
        name = BOARD_NAMES.get(board, board)
        lines += [f"## {name}（{board}）— {len(blocks)} 个块", ""]
        lines += ["| type | 块显示文字 | 官方注释（tooltip） | 参数 |", "| --- | --- | --- | --- |"]
        for btype in sorted(blocks.keys()):
            b = blocks[btype]
            msg = clean(b.get("message"))[:60]
            tip = clean(b.get("tooltip"))[:200]
            args = ", ".join(b.get("args") or [])
            lines.append(f"| `{btype}` | {msg} | {tip} | {args} |")
        lines.append("")
    lines += [
        "---",
        "",
        f"共收录 {total} 个图形块定义。部分块无 tooltip（源码未写注释），属正常现象。",
        "helpUrl 指向官方在线文档（dolphin666.github.io/docs 等），可在软件里右键积木『帮助』查看详细图文说明。",
    ]
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print("生成", OUT, "共", total, "块")


if __name__ == "__main__":
    main()
