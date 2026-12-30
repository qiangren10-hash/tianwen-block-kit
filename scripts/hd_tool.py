#!/usr/bin/env python3
"""天问Block .hd 图形工程辅助工具。

.hd 是标准 Blockly XML 纯文本。本工具用于：
  - 查看工程里的图形块清单
  - 校验 .hd 结构合法性
  - 修改字段值

用法：
  python hd_tool.py list <工程.hd>
  python hd_tool.py validate <工程.hd>
  python hd_tool.py set-field <工程.hd> <字段名> <新值> [输出.hd]
"""
import sys
import xml.etree.ElementTree as ET
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass


def load(path):
    with open(path, "r", encoding="utf-8", errors="replace") as f:
        return f.read()


def parse(path):
    text = load(path)
    root = ET.fromstring(text)
    return text, root


def local(tag):
    return tag.split("}")[-1] if "}" in tag else tag


def all_blocks(root):
    return [e for e in root.iter() if local(e.tag) == "block"]


def cmd_list(path):
    _, root = parse(path)
    blocks = all_blocks(root)
    print(f"工程: {path}  块总数: {len(blocks)}")
    for b in blocks:
        fields = []
        for f in b.findall("field"):
            fields.append(f"{f.get('name')}={f.text or ''}")
        info = ", ".join(fields)
        print(f"  - {b.get('type'):28s} id={b.get('id','')[:12]:12s} {info}")


def cmd_validate(path):
    text = load(path)
    problems = []
    try:
        root = ET.fromstring(text)
    except ET.ParseError as e:
        print("XML 解析失败:", e)
        return
    if local(root.tag) != "xml":
        problems.append(f"根元素应为 xml，实际为 {root.tag}")
    blocks = all_blocks(root)
    ids = [b.get("id") for b in blocks if b.get("id")]
    dup = {i for i in ids if ids.count(i) > 1}
    if dup:
        problems.append(f"存在重复 id: {dup}")
    for b in blocks:
        if not b.get("type"):
            problems.append(f"块缺少 type 属性: id={b.get('id')}")
    if not blocks:
        problems.append("工程为空（没有任何图形块）")
    tail = [l for l in text.splitlines() if l.strip().startswith("<!--")]
    edittype = next((l for l in tail if "edittype" in l), None)
    if problems:
        print("校验未通过:")
        for p in problems:
            print("  ✗", p)
    else:
        print(f"校验通过：{len(blocks)} 个图形块，id 唯一，结构合法。")
        print("  edittype:", edittype.strip() if edittype else "未声明")


def cmd_set_field(path, name, value, out=None):
    import re
    text = load(path)
    # 字符串级替换，保留原始格式、命名空间与尾部注释
    pattern = re.compile(r'(<field name="' + re.escape(name) + r'">)(.*?)(</field>)', re.S)
    matches = pattern.findall(text)
    if not matches:
        print(f"未找到字段: {name}")
        return
    for _, old, _ in matches:
        print(f"  修改 {name}: {old!r} -> {value!r}")
    new_text = pattern.sub(lambda m: m.group(1) + value + m.group(3), text)
    out = out or path
    with open(out, "w", encoding="utf-8") as f:
        f.write(new_text)
    print("已写入:", out)


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return
    cmd, path = sys.argv[1], sys.argv[2]
    if cmd == "list":
        cmd_list(path)
    elif cmd == "validate":
        cmd_validate(path)
    elif cmd == "set-field":
        if len(sys.argv) < 5:
            print("用法: set-field <工程.hd> <字段名> <新值> [输出.hd]")
            return
        cmd_set_field(path, sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else None)
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
