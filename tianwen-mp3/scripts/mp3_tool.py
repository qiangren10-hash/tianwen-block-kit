#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""tianwen-mp3 工具：生成/校验 ASRPRO V5.0 + ASR_LU_MP3（鹿小班MP3）工程，以及 TF 卡音频整理计划。

用法：
  python mp3_tool.py generate --out 播放音乐.hd [--folder 1 --song 1 --mode single --volume 45]
  python mp3_tool.py check 播放音乐.hd [--json]
  python mp3_tool.py tf-plan --manifest tf.json [--json]
退出码：0 成功/无错误；1 校验有 error；2 用法或文件错误。
"""
import argparse
import json
import os
import re
import shutil
import sys
import xml.etree.ElementTree as ET

NS = "{http://www.w3.org/1999/xhtml}"
MODES = {
    "order": "0x00", "single": "0x01", "single_loop": "0x02",
    "folder_loop": "0x03", "folder_single_loop": "0x04",
    "all_random": "0x05", "folder_random": "0x06",
}
SETS = ["start()", "pause()", "stop()", "previous()", "next()", "volumeUp()", "volumeDown()"]


def desktop_dir():
    """获取当前用户桌面目录（Windows 走 Shell API，兼容 OneDrive 重定向）。"""
    env = os.environ.get("TIANWEN_MP3_DESKTOP")
    if env:
        return os.path.abspath(env)
    if os.name == "nt":
        try:
            import ctypes
            buf = ctypes.create_unicode_buffer(260)
            if ctypes.windll.shell32.SHGetFolderPathW(0, 0x0010, 0, 0, buf) == 0 and buf.value:
                return buf.value
        except Exception:
            pass
    for name in ("Desktop", "桌面"):
        p = os.path.join(os.path.expanduser("~"), name)
        if os.path.isdir(p):
            return p
    return os.path.join(os.path.expanduser("~"), "Desktop")


def resolve_organize_paths(dest, out):
    """支持省略 --dest/--out：默认在桌面建 天问MP3_整理\\TF卡根目录 + 播放音乐.hd。"""
    if not dest and not out:
        base = os.path.join(desktop_dir(), "天问MP3_整理")
        root = base
        n = 2
        while os.path.isdir(root) and os.listdir(root):
            root = base + "_" + str(n)
            n += 1
        return os.path.join(root, "TF卡根目录"), os.path.join(root, "播放音乐.hd"), root
    if dest and not out:
        dest = os.path.abspath(dest)
        return dest, os.path.join(os.path.dirname(dest), "播放音乐.hd"), None
    if out and not dest:
        out = os.path.abspath(out)
        return os.path.join(os.path.dirname(out), "TF卡根目录"), out, None
    return os.path.abspath(dest), os.path.abspath(out), None


def tag(e):
    return e.tag.replace(NS, "")


def esc(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            .replace('"', "&quot;"))


class IdGen:
    def __init__(self):
        self.n = 0

    def __call__(self):
        self.n += 1
        return "mp3_%04d" % self.n


def block(t, bid, fields=None, values=None, statements=None, mutation=None, next_xml="", disabled=False):
    out = ['<block type="%s" id="%s"%s>' % (t, bid, ' disabled="true"' if disabled else "")]
    if mutation:
        out.append(mutation)
    for k, v in (fields or []):
        out.append('<field name="%s">%s</field>' % (k, esc(v)))
    for k, v in (values or []):
        out.append('<value name="%s">%s</value>' % (k, v))
    for k, v in (statements or []):
        out.append('<statement name="%s">%s</statement>' % (k, v))
    if next_xml:
        out.append("<next>%s</next>" % next_xml)
    out.append("</block>")
    return "".join(out)


def math_num(n, ids):
    return block("math_number", ids(), fields=[("NUM", int(n))])


def shadow_math(n, ids):
    return ('<shadow type="math_number" id="%s"><field name="NUM">%d</field></shadow>'
            % (ids(), int(n)))


def shadow_baud(baud, ids):
    return ('<shadow type="baud" id="%s"><field name="baud">%d</field></shadow>'
            % (ids(), int(baud)))


def chain(items):
    """items: list of block-xml strings without next; nest backwards."""
    nxt = ""
    for it in reversed(items):
        # insert <next> before closing </block>
        if nxt:
            it = it[:-len("</block>")] + "<next>%s</next></block>" % nxt
        nxt = it
    return nxt


def build_hd_commands(commands, mode="single", volume=45, wake="软小枣"):
    """commands: [{"text","kind","folder","song","reply"}]；kind=play/stop/next/prev/volup/voldown

    实测结论（2026-12-30，探针5，V5.0 板）：
      可行 = TF 卡根目录纯 ASCII 名 1.mp3..6.mp3 + file=0 + set_mode(0x01 单曲) + start()
      不可行 = file=1（文件夹）+ 0x00/0x04 → 点哪首都落到目录第1首
    所以默认 mode=single(0x01)、folder 默认 0，选曲前不放 stop()（厂家例程也不放）。
    """
    ids = IdGen()
    mode_val = MODES.get(mode, "0x01")
    setup_items = [
        block("asr_speak", ids(), fields=[("VOICE_SET", "小蝶-清新女声"), ("vol", "10"), ("speed", "10")]),
        block("asr_welcom", ids(), fields=[("NAME", "欢迎使用语音助手，说%s唤醒我。" % wake)]),
        block("asr_sleep", ids(), fields=[("NAME", "我退下了，说%s唤醒我" % wake)]),
        block("asr_id", ids(), fields=[("ASR", wake), ("leibie", "唤醒词"), ("huifu", "我在"), ("id", "0")]),
    ]
    cases = []
    for idx, c in enumerate(commands, 1):
        text = c["text"]
        reply = c.get("reply") or "好的"
        setup_items.append(block("asr_id", ids(), fields=[
            ("ASR", text), ("leibie", "命令词"), ("huifu", reply), ("id", str(idx))]))
        kind = c.get("kind", "play")
        if kind == "play":
            # 顺序严格照探针5（实测可行）：set_mode → 选曲 → start；前面不放 stop()
            st = chain([
                block("asr_lu_mp3_set_mode", ids(), fields=[("uart", "Serial1"), ("mode", mode_val)]),
                block("asr_lu_mp3_file_song", ids(), fields=[("uart", "Serial1")],
                      values=[("file", shadow_math(c.get("folder", 0), ids)),
                              ("song", shadow_math(c.get("song", 1), ids))]),
                block("asr_lu_mp3_set", ids(), fields=[("uart", "Serial1"), ("set", "start()")]),
            ])
        else:
            cmd_map = {"stop": "stop()", "pause": "pause()", "resume": "start()",
                       "next": "next()", "prev": "previous()",
                       "volup": "volumeUp()", "voldown": "volumeDown()"}
            st = block("asr_lu_mp3_set", ids(), fields=[("uart", "Serial1"), ("set", cmd_map.get(kind, "start()"))])
        cases.append(st)
    setup = block("setup", ids(), statements=[("DO", chain(setup_items))])

    serial = block("serial_begin", ids(), fields=[("serial_select", "Serial1"), ("TX", "PA_2"), ("RX", "PA_3")],
                   values=[("CONTENT", shadow_baud(115200, ids))])
    mp3_init = block("asr_lu_mp3_init", ids(), fields=[("uart", "Serial1")])
    mp3_reset = block("asr_lu_mp3_reset", ids(), fields=[("uart", "Serial1")])
    hw = block("hardware_init", ids(), statements=[("DO", chain([serial, mp3_init, mp3_reset]))])

    sw = ['<block type="controls_switch_case" id="%s">' % ids(),
          '<mutation elseif="%d" else="1"></mutation>' % max(0, len(cases)),
          '<value name="IF0"><block type="asr_snid" id="%s"></block></value>' % ids(),
          '<statement name="ELSE"></statement>']
    for i, st in enumerate(cases, 1):
        sw.append('<value name="IF%d">%s</value>' % (i, math_num(i, ids)))
        sw.append('<statement name="DO%d">%s</statement>' % (i, st))
    sw.append("</block>")
    vol = block("asr_lu_mp3_set_vol", ids(), fields=[("uart", "Serial1")],
                values=[("vol", shadow_math(volume, ids))])
    asr_code = block("procedures_defnoreturn", ids(), fields=[("NAME", "ASR_CODE")],
                     statements=[("STACK", chain([vol, "".join(sw)]))])

    return ('<xml xmlns="http://www.w3.org/1999/xhtml">%s%s%s</xml>\n'
            '<!-- edittype="asr_pro" -->\n'
            '<!-- officialLib="[]" -->\n'
            '<!-- personalLib="["ASR_LU_MP3"]" -->\n' % (setup, hw, asr_code))


def build_hd(folder=1, song=1, mode="single", volume=45, wake="软小枣", play_word="播放音乐"):
    commands = [
        {"text": play_word, "kind": "play", "folder": folder, "song": song, "reply": "好的"},
        {"text": "停止播放", "kind": "stop", "reply": "已停止"},
        {"text": "暂停播放", "kind": "pause", "reply": "已暂停"},
        {"text": "继续播放", "kind": "resume", "reply": "好的"},
        {"text": "下一曲", "kind": "next"},
        {"text": "上一曲", "kind": "prev"},
        {"text": "增大音量", "kind": "volup"},
        {"text": "减小音量", "kind": "voldown"},
    ]
    return build_hd_commands(commands, mode=mode, volume=volume, wake=wake)


def parse_hd(path):
    raw = open(path, "rb").read()
    if raw.startswith(b"\xef\xbb\xbf"):
        return None, None, "文件带 BOM（需 UTF-8 无 BOM）"
    s = raw.decode("utf-8", errors="replace")
    end = s.rfind("</xml>")
    if end < 0:
        return None, s, "找不到 </xml>"
    try:
        root = ET.fromstring(s[:end + 6])
    except Exception as e:
        return None, s, "XML 解析失败：%s" % e
    return root, s, None


def all_blocks(root):
    return [e for e in root.iter() if tag(e) == "block"]


def parent_map(root):
    pm = {}
    for p in root.iter():
        for c in p:
            pm[c] = p
    return pm


def cmd_check(args):
    errors, warns, infos = [], [], []
    root, s, err = parse_hd(args.file)
    if err:
        errors.append(err)
        return finish(args, errors, warns, infos, {})
    blocks = all_blocks(root)
    types = [b.attrib.get("type") for b in blocks]
    # 1. tail comment / personalLib
    if 'edittype="asr_pro"' not in s:
        errors.append('缺少或错误 edittype：V5.0 板应为 <!-- edittype="asr_pro" -->')
    if 'personalLib="["ASR_LU_MP3"]"' not in s:
        errors.append('尾注释缺少 personalLib="["ASR_LU_MP3"]"（使用 MP3 块必须声明）')
    # duplicate IDs
    seen, dup = set(), set()
    for b in blocks:
        i = b.attrib.get("id")
        if i in seen: dup.add(i)
        seen.add(i)
    if dup:
        errors.append("存在重复 block id：%s" % ", ".join(sorted(dup)[:5]))
    # 2. init presence
    if "asr_lu_mp3_init" not in types:
        errors.append("缺少 asr_lu_mp3_init（MP3 初始化块）")
    if "serial_begin" not in types and "gpio_funmode" not in types:
        errors.append("缺少串口复用配置：需要 serial_begin 或两个 gpio_funmode(FORTH_FUNCTION)")
    # serial check
    serial_ok = False
    for b in blocks:
        if b.attrib.get("type") == "serial_begin":
            fields = {f.attrib.get("name"): (f.text or "") for f in b if tag(f) == "field"}
            baud = ""
            for v in b:
                if tag(v) == "value" and v.attrib.get("name") == "CONTENT":
                    for e in v.iter():
                        if tag(e) == "field" and e.attrib.get("name") == "baud":
                            baud = (e.text or "")
            if fields.get("serial_select") == "Serial1" and fields.get("TX") == "PA_2" and fields.get("RX") == "PA_3":
                serial_ok = True
            else:
                warns.append("serial_begin 建议用 Serial1 / TX=PA_2 / RX=PA_3（当前 %s/%s/%s）"
                             % (fields.get("serial_select"), fields.get("TX"), fields.get("RX")))
            if baud and baud != "115200":
                warns.append("serial_begin 波特率建议 115200（当前 %s；库初始化会重设，但建议对齐）" % baud)
    for b in blocks:
        if b.attrib.get("type") == "gpio_funmode":
            fun = ""
            pin = ""
            for f in b:
                if tag(f) == "field" and f.attrib.get("name") == "fun":
                    fun = f.text or ""
            for v in b:
                if tag(v) == "value" and v.attrib.get("name") == "PIN":
                    for e in v.iter():
                        if tag(e) == "field" and e.attrib.get("name") == "PIN":
                            pin = e.text or ""
            if fun == "FORTH_FUNCTION" and pin in ("2", "3"):
                infos.append("发现 gpio_funmode FORTH_FUNCTION PIN=%s" % pin)
    if not serial_ok and "serial_begin" in types:
        infos.append("未找到完全匹配的 Serial1/PA_2/PA_3 serial_begin")
    # 3. MP3 blocks checks
    var = None
    pm = parent_map(root)
    _has_song = any((b.attrib.get("type") or "") == "asr_lu_mp3_file_song" for b in blocks)
    _modes = sorted({f.text for b in blocks if (b.attrib.get("type") or "") == "asr_lu_mp3_set_mode"
                     for f in b if tag(f) == "field" and f.attrib.get("name") == "mode"})
    if _has_song and _modes and not set(_modes) <= {"0x01"}:
        errors.append(
            "指定曲目（asr_lu_mp3_file_song）必须配 set_mode 0x01（单曲），当前 mode=%s。"
            "2026-12-30 探针5 实测：根目录 file=0 + 0x01 才能点哪首放哪首；"
            "file=1 + 0x00/0x04 实测全部落到目录第1首" % "/".join(_modes))
    if _has_song:
        _files = sorted({e.text for b in blocks if (b.attrib.get("type") or "") == "asr_lu_mp3_file_song"
                         for v in b if tag(v) == "value" and v.attrib.get("name") == "file"
                         for e in v.iter() if tag(e) == "field" and e.attrib.get("name") == "NUM"})
        if [f for f in _files if f != "0"]:
            errors.append(
                "选曲 file 只能填 0（根目录），当前 file=%s。实测 file=1 文件夹路线点哪首都放第1首；"
                "根目录放 1.mp3、2.mp3… 纯 ASCII 数字名，file 填 0" % "/".join(_files))
    for b in blocks:
        t = b.attrib.get("type") or ""
        if not t.startswith("asr_lu_mp3_"):
            continue
        fields = {f.attrib.get("name"): (f.text or "") for f in b if tag(f) == "field"}
        if t == "asr_lu_mp3_init" and fields.get("uart") != "Serial1":
            warns.append("asr_lu_mp3_init uart=%s（V5.0 板默认用 Serial1）" % fields.get("uart"))
        if t == "asr_lu_mp3_set_mode" and fields.get("mode") not in MODES.values():
            errors.append("asr_lu_mp3_set_mode 非法 mode=%s（允许 0x00~0x06）" % fields.get("mode"))
        if t == "asr_lu_mp3_set" and fields.get("set") not in SETS:
            errors.append("asr_lu_mp3_set 非法 set=%s（允许 %s）" % (fields.get("set"), ", ".join(SETS)))
        # 检查是否放在 hardware_init / setup 内（库 BUG）
        p = b
        inside_init = False
        while p in pm:
            p = pm[p]
            if tag(p) == "block" and p.attrib.get("type") in ("setup", "hardware_init"):
                inside_init = True
                break
        if inside_init and t in ("asr_lu_mp3_set_vol", "asr_lu_mp3_set_mode"):
            errors.append("库 BUG：%s 不能放在 setup/hardware_init，请移到 ASR_CODE/命令分支" % t)
        if t == "asr_lu_mp3_file_song":
            for v in b:
                if tag(v) == "value" and v.attrib.get("name") in ("file", "song"):
                    for e in v.iter():
                        if tag(e) == "field" and e.attrib.get("name") == "NUM":
                            try:
                                int(e.text)
                            except Exception:
                                errors.append("asr_lu_mp3_file_song 的 %s 不是数字" % v.attrib.get("name"))
    # 4. duplicate officialLib lines / canonical format
    if len(re.findall(r'officialLib="', s)) > 1:
        warns.append("出现多行 officialLib 尾注释，只保留一行")
    mo = re.search(r'officialLib="\[(.*?)\]"', s, re.S)
    if mo and mo.group(1).strip():
        warns.append("本模板不需要官方库，officialLib 建议保持 []（当前 %s）" % mo.group(1)[:60])
    if not re.search(r'\n<!-- edittype="asr_pro" -->\s*\n', s):
        infos.append("确认 edittype 尾注释位于 </xml> 之后")
    return finish(args, errors, warns, infos, {"blocks": len(blocks), "types": sorted(set(types))})


def finish(args, errors, warns, infos, extra):
    ok = not errors
    if args.json:
        d = {"ok": ok, "cmd": "check", "path": os.path.abspath(args.file),
             "error_count": len(errors), "warning_count": len(warns),
             "errors": errors, "warnings": warns, "infos": infos}
        d.update(extra)
        print(json.dumps(d, ensure_ascii=False, indent=1))
    else:
        print("检查 %s：%s" % (args.file, "通过" if ok else "有问题"))
        for x in errors: print("  ERROR:", x)
        for x in warns: print("  WARN :", x)
        for x in infos: print("  INFO :", x)
        print("下一步：", "可导入天问Block 编译验证" if ok else "先按 ERROR 修复；详见 references/mp3-playbook.md")
    return 0 if ok else 1


def cmd_generate(args):
    out = args.out
    if os.path.exists(out) and not args.overwrite:
        print("目标已存在：%s（加 --overwrite 覆盖）" % out, file=sys.stderr)
        return 2
    if not (0 <= args.volume <= 100):
        print("volume 必须在 0~100", file=sys.stderr)
        return 2
    if args.folder < 0 or args.song < 1:
        print("folder 需 >=0（0=根目录），song 需 >=1", file=sys.stderr)
        return 2
    xml = build_hd(args.folder, args.song, args.mode, args.volume, args.wake, args.play_word)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    open(out, "w", encoding="utf-8", newline="\n").write(xml)
    print("已生成：%s" % os.path.abspath(out))
    print("包含：唤醒词“%s” + 播放/停止/下一曲/上一曲/音量加减，首播 folder=%s song=%s mode=%s volume=%s"
          % (args.wake, args.folder, args.song, args.mode, args.volume))
    print("下一步：python scripts/mp3_tool.py check %s" % out)
    return 0


def _has_cn_num(name):
    return bool(re.search(r"[一二三四五六七八九]", name))


def cmd_tf_plan(args):
    try:
        m = json.load(open(args.manifest, encoding="utf-8"))
    except Exception as e:
        print("读取 manifest 失败：%s" % e, file=sys.stderr)
        return 2
    warns, errors = [], []
    rows = []
    root_files = m.get("root") or []
    seq = 0
    for i, f in enumerate(root_files, 1):
        if _has_cn_num(f):
            warns.append("根目录文件名含中文数字：%s" % f)
        rows.append({"order": i, "place": "根目录", "folder": 0, "song": i, "filename": f})
        seq = i
    folders = m.get("folders") or []
    for fo in folders:
        fname = fo.get("name") or ""
        folder_no = fo.get("folder")
        if folder_no is None:
            mm = re.match(r"(\d+)-", fname)
            folder_no = int(mm.group(1)) if mm else None
        files = fo.get("files") or []
        if folder_no is None:
            errors.append("文件夹缺少 folder 编号或“数字-名称”命名：%s" % fname)
            continue
        if len(files) > 30:
            warns.append("文件夹 %s 有 %d 个文件（超过 30 可能异常）" % (fname, len(files)))
        for j, f in enumerate(files, 1):
            if _has_cn_num(f):
                warns.append("文件名含中文数字：%s" % f)
            seq += 1
            rows.append({"order": seq, "place": fname, "folder": folder_no, "song": j, "filename": f})
    # duplicate detect
    names = [os.path.basename(r["filename"]) for r in rows]
    for n in sorted(set(x for x in names if names.count(x) > 1)):
        warns.append("出现重名文件：%s" % n)
    if seq > 30:
        warns.append("总曲目 %d 超过 30：当前唯一实测可行路线是根目录平铺（file=0），建议控制在这个范围内；"
                     "不要改回已废弃的文件夹路线或已停用的 --group-by artist" % seq)
    if args.json:
        print(json.dumps({"ok": not errors, "errors": errors, "warnings": warns, "plan": rows},
                         ensure_ascii=False, indent=1))
        return 0 if not errors else 1
    print("# TF 卡音频写入计划（按序号一条一条拖入，别批量全选）\n")
    print("| 拖入顺序 | 放置位置 | 块参数 | 文件名 |")
    print("|---|---|---|---|")
    for r in rows:
        print("| %d | %s | file=%s, song=%s | %s |" % (r["order"], r["place"], r["folder"], r["song"], r["filename"]))
    if errors:
        print("\nERROR：")
        for x in errors: print(" -", x)
    if warns:
        print("\nWARN：")
        for x in warns: print(" -", x)
    print("\n提示：实测可行路线是 TF 卡根目录平铺 `1.mp3`、`2.mp3`…（file=0），不要建子文件夹，"
          "不要套用 DFPlayer 的 `01/001.mp3` 规则；文件名带中文数字的请改成纯 ASCII 数字名。")
    return 0 if not errors else 1


AUDIO_EXT = (".mp3", ".wav")


def split_title_artist(relpath):
    """从 "歌名-歌手.mp3" 或子目录/文件名解析标题与歌手。"""
    stem = os.path.splitext(os.path.basename(relpath))[0]
    stem = re.sub(r"^\s*\d+[\.、_-]+\s*", "", stem)  # 去开头编号
    m = re.match(r"^(.+?)\s*[-—_－]\s*([^-—_－]+)$", stem)
    if m:
        return m.group(1).strip(), m.group(2).strip()
    parts = os.path.dirname(relpath).split(os.sep)
    artist = parts[-1].strip() if parts and parts[-1].strip() else "未分类"
    return stem.strip(), artist


def _safe_name(name):
    return re.sub(r'[<>:"/\\|?*]', "_", name).strip() or "未命名"


def cmd_title(title):
    """命令词用短名：去掉括号里的版本/改编说明，避免被 12 字截断切出半截括号。
    例：'大东北我的家乡 (DJ何鹏版)' -> '大东北我的家乡'；'卡农（经典钢琴版）' -> '卡农'
    """
    t = re.sub(r"[（(].*?[)）]", "", title).strip()
    return t or title.strip()


def cmd_organize(args):
    src = os.path.abspath(args.src)
    dest, out, auto_root = resolve_organize_paths(args.dest, args.out)
    if auto_root:
        print("未指定输出目录，使用桌面默认整理目录：%s" % auto_root)
    if not os.path.isdir(src):
        print("源目录不存在：%s" % src, file=sys.stderr)
        return 2
    if not (0 <= args.volume <= 100):
        print("volume 必须在 0~100", file=sys.stderr)
        return 2
    if os.path.exists(dest) and os.listdir(dest) and not args.overwrite:
        print("目标目录非空：%s（防止误覆盖，加 --overwrite 再执行）" % dest, file=sys.stderr)
        return 2
    files = []
    for dp, dn, fn in os.walk(src):
        for f in fn:
            if f.lower().endswith(AUDIO_EXT):
                rel = os.path.relpath(os.path.join(dp, f), src)
                files.append(rel)
    if not files:
        print("源目录里没有 .mp3/.wav 文件：%s" % src, file=sys.stderr)
        return 2
    # 排序决定 song 号：name=按文件名（默认，文件名带 1-2- 前缀时就是数字序）
    #                mtime=按源文件修改时间（想按你自己放进文件夹的顺序，用这个）
    if getattr(args, "order", "name") == "mtime":
        files.sort(key=lambda x: (os.path.getmtime(os.path.join(src, x)), x.lower()))
    else:
        files.sort(key=lambda x: x.lower())

    parsed = []
    for rel in files:
        title, artist = split_title_artist(rel)
        parsed.append({"rel": rel, "title": title, "artist": artist})

    # 2026-12-30 实测：文件夹路线（1-xxx/ + file=1）点哪首都落到第 1 首，已停用。
    # organize 只产出「TF 卡根目录平铺 1.mp3 / 2.mp3 …」+ file=0 的工程。
    if args.group_by != "none":
        print("--group-by %s 已停用：文件夹路线（file=1）实测点哪首都放第 1 首；"
              "请用默认的根目录平铺（--group-by none）" % args.group_by, file=sys.stderr)
        return 2

    mapping = []
    commands = []
    used_text = set()

    def unique_cmd(base):
        t = re.sub(r"\s+", "", base)
        if len(t) > 12:
            t = t[:12]
        cand = t
        n = 2
        while cand in used_text:
            cand = "%s%d" % (t, n)
            n += 1
        used_text.add(cand)
        return cand

    os.makedirs(dest, exist_ok=True)
    for song_no, it in enumerate(parsed, 1):
        ext = os.path.splitext(it["rel"])[1].lower()
        # 根目录纯 ASCII 数字名：song 号就是文件名里的数字（实测中文名认不到）
        dst_name = "%d%s" % (song_no, ext)
        dst = os.path.join(dest, dst_name)
        shutil.copy2(os.path.join(src, it["rel"]), dst)
        mapping.append({"folder": 0, "folder_name": "根目录", "song": song_no, "file": dst_name,
                        "title": it["title"], "artist": it["artist"], "src": it["rel"]})
        if not args.no_song_commands:
            text = unique_cmd("播放" + cmd_title(it["title"]))
            commands.append({"text": text, "kind": "play", "folder": 0, "song": song_no,
                             "reply": "好的", "label": "歌曲:%s" % it["title"]})
    for text, kind, reply in (("停止播放", "stop", "已停止"), ("暂停播放", "pause", "已暂停"),
                              ("继续播放", "resume", "好的"), ("下一曲", "next", "好的"),
                              ("上一曲", "prev", "好的"), ("增大音量", "volup", "好的"),
                              ("减小音量", "voldown", "好的")):
        commands.append({"text": unique_cmd(text), "kind": kind, "reply": reply, "label": "控制"})

    if len(commands) + 1 > 200:
        print("命令词数量 %d 超过 ASRPRO 2M 200 条红线，请精简或加 --no-song-commands" % (len(commands) + 1),
              file=sys.stderr)
        return 2
    xml = build_hd_commands(commands, mode=args.mode, volume=args.volume, wake=args.wake)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and not args.overwrite:
        print("hd 已存在：%s（加 --overwrite 覆盖）" % out, file=sys.stderr)
        return 2
    open(out, "w", encoding="utf-8", newline="\n").write(xml)

    base_noext = os.path.splitext(out)[0]
    manifest = {"src": src, "dest": dest, "hd": out, "mapping": mapping,
                "commands": [{"text": c["text"], "kind": c["kind"],
                              "folder": c.get("folder"), "song": c.get("song"),
                              "label": c.get("label", "")} for c in commands]}
    with open(base_noext + "_tfmap.json", "w", encoding="utf-8", newline="\n") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)
    with open(base_noext + "_tfmap.md", "w", encoding="utf-8", newline="\n") as f:
        f.write("# TF 卡目录与语音命令映射\n\n")
        f.write("源目录：`%s`\nTF 目标：`%s`\n\n" % (src, dest))
        f.write("| 位置 | 曲目 | 放置文件 | 歌名 | 歌手 | 语音命令 |\n|---|---|---|---|---|---|\n")
        cmap = {(c.get("folder"), c.get("song")): c["text"] for c in commands if c.get("kind") == "play"}
        for r in mapping:
            cmd = cmap.get((r["folder"], r["song"]), "")
            f.write("| %s | %d | %s | %s | %s | %s |\n" % (
                r["folder_name"], r["song"], r["file"],
                r["title"], r["artist"], cmd))
        f.write("\n控制命令：%s\n" % "、".join(
            c["text"] for c in commands if c["kind"] != "play"))
        f.write("\n注意：把 TF 目标目录里的 1.mp3、2.mp3… 直接复制到 TF 卡【根目录】，不要放进子文件夹。\n")
    print("已建 TF 根目录平铺：%s（%d 首歌：1.mp3…）" % (dest, len(mapping)))
    print("已生成 hd：%s" % out)
    print("映射清单：%s / %s" % (base_noext + "_tfmap.json", base_noext + "_tfmap.md"))
    print("命令词：%d 条（含唤醒词 %d 条）" % (len(commands), len(commands) + 1))
    print("下一步：python scripts/mp3_tool.py check \"%s\"" % out)
    return 0


def main():
    ap = argparse.ArgumentParser(description="天问 ASRPRO V5.0 MP3（ASR_LU_MP3）操作工具")
    sub = ap.add_subparsers(dest="cmd")
    g = sub.add_parser("generate", help="生成 MP3 播放工程 .hd")
    g.add_argument("--out", required=True)
    g.add_argument("--folder", type=int, default=0, help="文件夹号，默认 0（根目录）；实测只有 file=0 能点歌")
    g.add_argument("--song", type=int, default=1)
    g.add_argument("--mode", default="single", choices=list(MODES.keys()),
                   help="播放模式，默认 single(0x01)；实测只有 single 配 file=0 能点哪首放哪首")
    g.add_argument("--volume", type=int, default=45)
    g.add_argument("--wake", default="软小枣")
    g.add_argument("--play-word", default="播放音乐")
    g.add_argument("--overwrite", action="store_true")
    c = sub.add_parser("check", help="校验 MP3 工程与库/串口/避坑规则")
    c.add_argument("file")
    c.add_argument("--json", action="store_true")
    t = sub.add_parser("tf-plan", help="生成 TF 卡音频拖拽写入计划")
    t.add_argument("--manifest", required=True)
    t.add_argument("--json", action="store_true")
    o = sub.add_parser("organize", help="扫描 mp3 文件夹→建 TF 卡目录→生成配套 hd")
    o.add_argument("--src", required=True, help="源音频文件夹（歌名-歌手.mp3）")
    o.add_argument("--dest", help="TF 卡根目录（输出文件夹）；省略则桌面默认 天问MP3_整理\\TF卡根目录")
    o.add_argument("--out", help="输出 .hd 路径；省略则桌面默认 天问MP3_整理\\播放音乐.hd")
    o.add_argument("--group-by", default="none", choices=["artist", "none"],
                   help="只支持 none：根目录平铺 1.mp3…（artist 已停用，文件夹路线实测点哪首都出第1首）")
    o.add_argument("--folder-name", default="全部歌曲",
                   help="已废弃（旧文件夹路线的残留参数，保留只为兼容旧命令行，不再生效）")
    o.add_argument("--order", default="name", choices=["name", "mtime"],
                   help="song 号怎么排：name=按文件名（默认）；mtime=按源文件修改时间（≈你放进文件夹的顺序）")
    o.add_argument("--mode", default="single", choices=list(MODES.keys()))
    o.add_argument("--volume", type=int, default=45)
    o.add_argument("--wake", default="软小枣")
    o.add_argument("--no-song-commands", action="store_true")
    o.add_argument("--no-folder-commands", action="store_true")
    o.add_argument("--overwrite", action="store_true")
    args = ap.parse_args()
    if args.cmd == "generate":
        return cmd_generate(args)
    if args.cmd == "check":
        return cmd_check(args)
    if args.cmd == "tf-plan":
        return cmd_tf_plan(args)
    if args.cmd == "organize":
        return cmd_organize(args)
    ap.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main())