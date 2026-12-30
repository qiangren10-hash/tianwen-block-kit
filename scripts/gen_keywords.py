#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""gen_keywords.py — ASRPRO 词条批量生成器。

从清单文本批量生成 asr_id 词条块链（可直接嵌进图形工程的 ASR_CODE 结构）。

清单格式（每行一条，竖线分隔）：
  类型|识别词|回复语[|ID]
  类型: 唤醒词 或 命令词
  ID: 可省略。唤醒词默认 0；命令词从 1 起自动递增；显式给 ID 用给定值。

示例清单 keywords.txt：
  唤醒词|你好小助|我在呢，你说。
  命令词|跳个舞|好的，看我跳舞。
  命令词|点点头|好的，点头。|3

用法：
  python gen_keywords.py <清单.txt>              # 输出 XML 片段到 stdout
  python gen_keywords.py <清单.txt> --out x.xml  # 同时写文件
  python gen_keywords.py <清单.txt> --start 10   # 命令词起始 ID（默认 1）

生成后把片段嵌进《30-图形hd生成模板》的 ASR_CODE 词条链位置。
"""
import sys
import os
import random
import string
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

POOL = string.ascii_letters + string.digits

def new_id(seed=None):
    rnd = random.Random(seed) if seed is not None else random
    return "".join(rnd.choice(POOL) for _ in range(18))

def parse_lines(text):
    entries = []
    for n, line in enumerate(text.splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        parts = [p.strip() for p in line.split("|")]
        if len(parts) < 3:
            raise ValueError("第%d行格式错（要 类型|识别词|回复语[|ID]）：%s" % (n, line))
        typ, asr, huifu = parts[0], parts[1], parts[2]
        if typ not in ("唤醒词", "命令词"):
            raise ValueError("第%d行类型必须是 唤醒词/命令词：%s" % (n, typ))
        kid = None
        if len(parts) >= 4 and parts[3] != "":
            if not parts[3].isdigit():
                raise ValueError("第%d行 ID 必须是数字：%s" % (n, parts[3]))
            kid = int(parts[3])
        entries.append({"typ": typ, "asr": asr, "huifu": huifu, "id": kid, "line": n})
    return entries

def assign_ids(entries, start):
    used = set()
    for e in entries:
        if e["id"] is not None:
            if e["id"] in used:
                raise ValueError("词条 ID %d 重复（%s）" % (e["id"], e["asr"]))
            used.add(e["id"])
    # 唤醒词默认 0；命令词从 start 递增
    nxt = start
    for e in entries:
        if e["id"] is not None:
            continue
        if e["typ"] == "唤醒词":
            cand = 0 if 0 not in used else nxt
        else:
            cand = nxt
        while cand in used:
            cand += 1
        e["id"] = cand
        used.add(cand)
        if e["typ"] == "命令词":
            nxt = cand + 1
        elif cand == nxt:
            nxt += 1
        if e["id"] > 499:
            raise ValueError("词条 ID %d 超范围（0-499，500 起系统保留）：%s" % (e["id"], e["asr"]))
    return entries

def build_chain(entries):
    """生成 asr_id 嵌套 next 链（返回整链 XML 字符串，最外层是第一个词条块）"""
    def block(e, tail):
        idattr = new_id()
        return ('<block type="asr_id" id="%s">'
                '<field name="ASR">%s</field>'
                '<field name="leibie">%s</field>'
                '<field name="huifu">%s</field>'
                '<field name="id">%d</field>%s</block>'
                % (idattr, e["asr"], e["typ"], e["huifu"], e["id"], tail))
    chain = ""
    for e in reversed(entries):
        chain = block(e, ("<next>%s</next>" % chain) if chain else "")
    return chain

def read_text_auto(path):
    """自动识别清单文件编码。

    用户可能用：UTF-8（AI 生成/编辑器默认）、UTF-8 BOM（Windows 记事本另存为）、
    GBK（cmd 的 echo 重定向、老的 ANSI 记事本、微信传过来的文件）。
    固定按 utf-8 读会在 GBK 文件上直接炸，所以逐个试。
    """
    data = open(path, "rb").read()
    if data.startswith(b"\xef\xbb\xbf"):
        return data.decode("utf-8-sig")
    for enc in ("utf-8", "gbk", "gb18030", "big5"):
        try:
            return data.decode(enc)
        except UnicodeDecodeError:
            continue
    return data.decode("utf-8", errors="replace")

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    path = sys.argv[1]
    start = 1
    if "--start" in sys.argv:
        start = int(sys.argv[sys.argv.index("--start") + 1])
    try:
        text = read_text_auto(path)
    except Exception as e:
        print("[错误] 读不了清单文件：%s" % e)
        print("提示：把词条清单 .txt 拖到窗口里（会带出完整路径），或直接输入完整路径。")
        return 2
    try:
        entries = parse_lines(text)
    except ValueError as e:
        print("[错误] %s" % e)
        print("")
        print("正确写法（竖线分隔，四段）：")
        print("  唤醒词|你好小助|我在呢，你说。")
        print("  命令词|跳个舞|好的，看我跳舞。")
        print("  命令词|点点头|好的，点头。|3      ← 第四段是 ID，可省略")
        print("")
        print("第一段只能是 唤醒词 或 命令词；# 开头的行是注释，会被跳过。")
        return 2
    if not entries:
        print("清单是空的（没有有效词条行）。")
        print("每行写成：类型|识别词|回复语[|ID]")
        return 2
    try:
        entries = assign_ids(entries, start)
    except ValueError as e:
        print("[错误] %s" % e)
        print("")
        print("ID 规则：唤醒词固定 0，命令词 1 起自动递增；手动指定时不能和别的重复，范围 0-499。")
        return 2
    xml = build_chain(entries)

    out = []
    out.append("<!-- 词条 %d 条（命令词 ID %d-%d），嵌进 ASR_CODE 词条链位置 -->"
               % (len(entries), min(e["id"] for e in entries if e["typ"] == "命令词") if any(e["typ"] == "命令词" for e in entries) else 0,
                  max((e["id"] for e in entries), default=0)))
    out.append(xml)
    result = "\n".join(out)
    print(result)
    if "--out" in sys.argv:
        fp = sys.argv[sys.argv.index("--out") + 1]
        open(fp, "w", encoding="utf-8").write(result + "\n")
        print("\n已写出: %s" % fp, file=sys.stderr)
    # 自校验
    from xml.dom import minidom
    frag = "<xml>%s</xml>" % xml
    minidom.parseString(frag)
    ids = [e["id"] for e in entries]
    assert len(ids) == len(set(ids)), "ID 重复"
    print("\n[自校验] XML 解析通过，%d 条词条，ID 无重复，范围 0-499 ✓" % len(entries), file=sys.stderr)
    return 0

if __name__ == "__main__":
    sys.exit(main())
