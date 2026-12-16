#!/usr/bin/env python3
"""从天问Block安装目录提取所有内置图形块的定义（type/显示文字/tooltip/helpUrl）。

支持两种块定义风格：
  1. jsonInit({message0, tooltip, args0, helpUrl})
  2. 老式 API：this.appendField(...), this.setTooltip("..."), this.setHelpUrl(...)
"""
import os, re, json, glob

INSTALL = r"C:\twenblock"
DIST = os.path.join(INSTALL, "app", "dist")


def decode_js_string(raw):
    """正确解码 JS 字符串里的中文（源码里中文是直接的 UTF-8 字符，转义只需处理 \\n \\\" 等）。"""
    try:
        # 源码文件按 utf-8 读取后，中文已是正常字符，只需处理转义序列
        raw = raw.replace('\\n', '\n').replace('\\t', '\t').replace('\\"', '"').replace("\\'", "'")
        return raw
    except Exception:
        return raw


def split_blocks(text):
    """按 Blockly.Blocks.<type> = {init: function(){ ... }} 切块。
    用括号深度匹配 function 体，准确切出每个块定义。"""
    blocks = []
    marker = re.compile(r'Blockly\.Blocks\.([A-Za-z0-9_]+)\s*=\s*\{\s*init\s*:\s*function\s*\(\)\s*\{')
    for m in marker.finditer(text):
        btype = m.group(1)
        start = m.end()
        depth = 1
        i = start
        while i < len(text) and depth > 0:
            c = text[i]
            if c == '{':
                depth += 1
            elif c == '}':
                depth -= 1
            i += 1
        body = text[start:i - 1] if depth == 0 else text[start:start + 4000]
        blocks.append((btype, body))
    return blocks


def parse_block(btype, body):
    fields = []
    tooltip = None
    helpurl = None
    msg = None

    # jsonInit 风格
    jm = re.search(r'jsonInit\s*\(\s*\{', body)
    if jm:
        obj = body[jm.end():]
        # 取到匹配的 })
        depth = 1
        i = 0
        while i < len(obj) and depth > 0:
            if obj[i] == '{': depth += 1
            elif obj[i] == '}': depth -= 1
            i += 1
        obj = obj[:i - 1] if depth == 0 else obj[:3000]
        def grab(name):
            fm = re.search(r'(?<![\w])' + name + r'\s*:\s*"((?:[^"\\]|\\.)*)"', obj)
            return decode_js_string(fm.group(1)) if fm else None
        msg = grab("message0")
        tooltip = grab("tooltip")
        helpurl = grab("helpUrl")
        fields = re.findall(r'name\s*:\s*"([^"]+)"', obj)

    # 老式 API：setTooltip / setHelpUrl
    if tooltip is None:
        tm = re.search(r'setTooltip\s*\(\s*"((?:[^"\\]|\\.)*)"', body)
        if tm:
            tooltip = decode_js_string(tm.group(1))
    if helpurl is None:
        hm = re.search(r'setHelpUrl\s*\(\s*([^)]*)\)', body)
        if hm and hm.group(1).strip() not in ('""', "''"):
            helpurl = hm.group(1).strip()
    # appendField 里的显示文字（文本内容）与字段名
    labels = re.findall(r'appendField\s*\(\s*"((?:[^"\\]|\\.)*)"', body)
    field_names = re.findall(r',\s*"([A-Za-z_][A-Za-z0-9_]*)"\s*\)', body)
    if not fields:
        fields = field_names
    if not msg and labels:
        msg = " ".join(decode_js_string(x) for x in labels)

    return {
        "type": btype,
        "message": msg,
        "tooltip": tooltip,
        "helpUrl": helpurl,
        "args": fields,
    }


def main():
    boards = {}
    for dist in sorted(glob.glob(os.path.join(DIST, "*"))):
        if not os.path.isdir(dist):
            continue
        board = os.path.basename(dist)
        blocks_dir = os.path.join(dist, "haodabit_blocks", "blocks")
        if not os.path.isdir(blocks_dir):
            continue
        all_blocks = {}
        for js in sorted(glob.glob(os.path.join(blocks_dir, "*.js"))):
            try:
                text = open(js, encoding="utf-8", errors="replace").read()
            except Exception:
                continue
            src = os.path.basename(js)
            for btype, body in split_blocks(text):
                b = parse_block(btype, body)
                b["source"] = src
                all_blocks[btype] = b
        if all_blocks:
            boards[board] = all_blocks
    out = r"D:\tianwen-block-kit\knowledge-base\_blocks_raw.json"
    with open(out, "w", encoding="utf-8") as f:
        json.dump(boards, f, ensure_ascii=False, indent=2)
    print("提取完成，保存到", out)
    for board, blocks in boards.items():
        tt = sum(1 for b in blocks.values() if b["tooltip"])
        print(f"  {board}: {len(blocks)} 块, {tt} 有tooltip")


if __name__ == "__main__":
    main()
