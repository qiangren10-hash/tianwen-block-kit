#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""hd_lint.py — 天问Block 工程校验器（图形模式 + 字符模式双模）。

交付前把工程查一遍：假块名、缺库、库版本不对、字段名错、id 重复、缺头文件、
SDK 惯用法错误，全拦在导入/烧录前。

用法：
  python hd_lint.py <file.hd>            # 自动识别图形 / 字符两种形态
  python hd_lint.py <file.hd> --board asr_pro   # 手动指定板型（图形模式）
  python hd_lint.py <file.hd> --profile asrpro_v5   # 手动指定引脚 profile（见 data/pin_map.json；默认 asr_pro→asrpro_v5）

引脚校验：按 data/pin_map.json 的 profile 白名单校验所有引脚引用（pins_digital/pins_all/pins_pwm/
pins_adc/pins_interrupt/asr_event_pins_*/gpio_funmode_setup），不在白名单报错，雷区脚给警告/提示。

退出码：有 error 返回 1，全过返回 0。
"""
import json
import os
import re
import sys
import difflib
import random
import string
from xml.dom import minidom
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

def data_dirs():
    """数据目录候选：包内 data/ 与仓库 references/"""
    here = os.path.dirname(os.path.abspath(__file__))
    cands = [
        os.path.join(here, "data"),
        os.path.normpath(os.path.join(here, "..", "knowledge-base")),
        os.path.normpath(os.path.join(here, "..", "..", "knowledge-base")),
    ]
    return [c for c in cands if os.path.isdir(c)]

def load_json(name):
    for d in data_dirs():
        p = os.path.join(d, name)
        if os.path.exists(p):
            return json.load(open(p, encoding="utf-8"))
    return None

JS_ROOT_CANDS = []
def js_root():
    here = os.path.dirname(os.path.abspath(__file__))
    for c in (
        os.path.normpath(os.path.join(here, "..", "tools", "official-libs-js")),
        os.path.normpath(os.path.join(here, "official-libs-js")),
        os.path.normpath(os.path.join(here, "..", "..", "tools", "official-libs-js")),
    ):
        if os.path.isdir(c):
            return c
    return None

# ---- 个人库块家族 → personalLib 名 ----
PERSONAL_FAMILIES = {"asr_lu_mp3": "ASR_LU_MP3"}
# edittype → _blocks_raw.json 板键
BOARD_KEY = {"asr_pro": "asrpro", "asr_pro_e": "asrpro_e", "asr_mcu": "asr_mcu",
             "twen_asr": "twen_asr", "stc8": "stc8", "ch32v003": "ch32v003"}

def esc_unescape(s):
    s = str(s or "")
    return s.replace("\\u003C", "<").replace("\\u003E", ">").replace("\\u0022", '"').replace("\\/", "/").replace('\\"', '"')

def lib_block_defs(lib_ids):
    """解析已下载 JS 拿库块的 value/statement/field/dropdown 定义。"""
    root = js_root()
    out = {}
    if not root:
        return out
    DROPDOWN = re.compile(r"new Blockly\.FieldDropdown\((?:[\s\S]*?)\)\s*,\s*\"(\w+)\"")
    VALIN = re.compile(r"appendValueInput\(\"(\w+)\"\)")
    STIN = re.compile(r"appendStatementInput\(\"(\w+)\"\)")
    FIELD_NAMED = re.compile(r"appendField\([^,\)]+,\s*\"(\w+)\"\)")
    BLOCK_SEG = re.compile(r"Blockly\.Blocks\[\'([^\']+)\'\]\s*=")
    for lid in lib_ids:
        libdir = os.path.join(root, str(lid))
        if not os.path.isdir(libdir):
            continue
        for r, _, files in os.walk(libdir):
            for fn in files:
                p = os.path.join(r, fn)
                if "/blocks/" not in p.replace("\\", "/"):
                    continue
                try:
                    src = open(p, encoding="utf-8", errors="ignore").read()
                except Exception:
                    continue
                parts = BLOCK_SEG.split(src)
                for i in range(1, len(parts), 2):
                    t, body = parts[i], parts[i + 1]
                    d = {"values": set(), "statements": set(), "fields": set()}
                    for m in VALIN.finditer(body):
                        d["values"].add(m.group(1))
                    for m in STIN.finditer(body):
                        d["statements"].add(m.group(1))
                    for m in FIELD_NAMED.finditer(body):
                        d["fields"].add(m.group(1))
                    for m in DROPDOWN.finditer(body):
                        d["fields"].add(m.group(1))
                    out[t] = d
    return out

def closest(t, pool):
    m = difflib.get_close_matches(t, pool, n=3, cutoff=0.55)
    return ("，最接近: " + ", ".join("`%s`" % x for x in m)) if m else ""

# ============================================================================
# 公共：形态判定
# ============================================================================

def detect_form(src):
    """判定 .hd 形态：'xml' 图形积木工程 / 'char' 字符编程工程 / 'unknown'。

    判据只认文件内容（04 号文档立规）：
      1. 出现 <block type= 或 <xml 开头 → 图形积木工程
      2. 首行是 #include 或尾注释 edittype="asr_procode" → 字符编程工程
    """
    head = src.lstrip()[:4000]
    if re.search(r"<xml[\s>]", head) or re.search(r'<block\s+type=', head):
        return "xml"
    if re.match(r"\s*(#include|//|/\*|\*)", head) and "#include" in src[:2000]:
        return "char"
    if re.search(r'edittype="asr_procode"', src):
        return "char"
    if "<" in src and ">" in src:
        return "xml"
    return "unknown"

def parse_official_lib(inner):
    """解析 officialLib 两种写法：
       A. 纯数字列表  officialLib="[154, 725]"
       B. 对象列表    officialLib="[{"id":"433","version":"0.0.1"}]"
    返回 {lib_id: version 或 None}。
    """
    decl = {}
    # B: 对象形式
    for mm in re.finditer(r"\{[^{}]*\}", inner):
        seg = mm.group(0)
        mi = re.search(r'"id"\s*:\s*"?(\d+)"?', seg)
        if mi:
            mv = re.search(r'"version"\s*:\s*"([^"]+)"', seg)
            decl[mi.group(1)] = mv.group(1) if mv else None
    # A: 去掉对象后剩下的纯数字
    rest = re.sub(r"\{[^{}]*\}", "", inner)
    for mn in re.finditer(r'(?<![\w"])(\d+)(?![\w"])', rest):
        decl.setdefault(mn.group(1), None)
    return decl

def official_lib_comment(decl):
    """{lib_id: version} → canonical officialLib 尾注释整行（可直接粘贴）。

    canonical = 对象数组，id 为数字、version 为字符串、紧凑 JSON：
      <!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->
    """
    items = []
    for lid in sorted(decl, key=lambda x: int(x) if str(x).isdigit() else 0):
        sid = str(lid)
        items.append({"id": int(sid) if sid.isdigit() else sid, "version": decl.get(lid) or ""})
    return '<!-- officialLib="%s" -->' % json.dumps(items, ensure_ascii=False, separators=(",", ":"))

def personal_lib_comment(names):
    """个人库集合 → canonical personalLib 尾注释整行。"""
    arr = json.dumps(sorted(names), ensure_ascii=False, separators=(",", ":"))
    return '<!-- personalLib="%s" -->' % arr

def is_canonical_official_lib(inner):
    """officialLib 内容是否为唯一正确写法（canonical 对象数组）。

    合法：空数组 []，或每个元素都是 {"id": <int>, "version": "<非空字符串>"}。
    历史写法（裸 id 数组 [154, 725]、字符串 id {"id":"433",...}、带多余键）→ False。
    """
    t = (inner or "").strip()
    if not t:
        return True
    try:
        arr = json.loads("[" + t + "]")
    except Exception:
        return False
    if not isinstance(arr, list):
        return False
    for x in arr:
        if not isinstance(x, dict) or set(x.keys()) != {"id", "version"}:
            return False
        if isinstance(x.get("id"), bool) or not isinstance(x.get("id"), int):
            return False
        if not isinstance(x.get("version"), str) or not x["version"].strip():
            return False
    return True

# ============================================================================
# 字符编程工程（asr_procode）检查
# ============================================================================

# SDK 实锤的"用某 API 必须带某头文件"对照表
# 依据：C:/twenblock/asrpro 本地 SDK 头文件（传递依赖已核对）
#   asr.h   → system_msg_deal.h(vol_set) / wiring.h(setPinFun,set_state_enter_wakeup)
#            → command_info.h(prompt_is_playing) / prompt_player.h(prompt_play_by_cmd_id)
#            → system_hook.h(sys_sleep_hook)
#   setup.h → wiring.h / command_info.h（不含 system_msg_deal.h）
#   myLib/asr_event.h → play_audio（仅此一处，asr.h 不带）
#   myLib/asr_servo.h → Servo 类
#   myLib/asr_ws2812.h → WS2812 类
CHAR_HEADER_RULES = [
    # (说明, 调用正则, 必须出现的 include 之一)
    ("vol_set",        r"\bvol_set\s*\(",            ["system_msg_deal.h", "asr.h"]),
    ("setPinFun",      r"\bsetPinFun\s*\(",          ["wiring.h", "setup.h", "asr.h"]),
    ("prompt_is_playing", r"\bprompt_is_playing\s*\(", ["command_info.h", "asr.h", "setup.h"]),
    ("play_audio",     r"\bplay_audio\s*\(",         ["myLib/asr_event.h", "asr_event.h"]),
    ("Servo",          r"\bServo\b",                 ["myLib/asr_servo.h", "asr_servo.h"]),
    ("WS2812",         r"\bWS2812\b",                ["myLib/asr_ws2812.h", "asr_ws2812.h"]),
    ("set_state_enter_wakeup", r"\bset_state_enter_wakeup\s*\(", ["wiring.h", "setup.h", "asr.h"]),
    ("prompt_play_by_cmd_id", r"\bprompt_play_by_cmd_id\s*\(", ["command_info.h", "asr.h", "setup.h"]),
]

def _strip_comments_keep_lines(src):
    """去掉注释内容（保留行数），避免在注释里误判 API 调用。"""
    out = []
    for line in src.splitlines():
        l = re.sub(r"//.*$", "", line)
        l = re.sub(r"/\*.*?\*/", "", l)
        out.append(l)
    return "\n".join(out)

def lint_char(src, path):
    """字符编程工程（C/C++ 源码）检查。返回 (errors, warns, infos)。"""
    errors, warns, infos = [], [], []
    code = _strip_comments_keep_lines(src)

    # 1. 板型标识
    m = re.search(r'edittype="([a-z0-9_]+)"', src)
    board = m.group(1) if m else None
    if not board:
        errors.append("缺 edittype 注释：文件尾必须有 /** edittype=\"asr_procode\" */")
    elif board != "asr_procode":
        warns.append("edittype 是 %s，但文件内容是 C++ 源码（asr_procode）——两者不一致，确认是不是贴错文件" % board)
    else:
        infos.append("形态: 字符编程工程（asr_procode）")

    # 2. 必需头文件
    includes = set(re.findall(r'#include\s+"([^"]+)"', src))
    if "asr.h" not in includes:
        errors.append("缺核心头文件 `#include \"asr.h\"`（字符工程第一行必须是它）")
    if "setup.h" not in includes:
        errors.append("缺 `#include \"setup.h\"`（setPinFun / setup 框架来自它）")

    # 3. API ↔ 头文件对应
    for api, pat, need in CHAR_HEADER_RULES:
        if not re.search(pat, code):
            continue
        if any(n in includes for n in need):
            continue
        errors.append("用了 %s 但没包含对应头文件（编译会报未声明）：需加 %s"
                      % (api, " 或 ".join('#include "%s"' % n for n in need[:2])))

    # 4. 播放惯用法：play_audio 是异步起播，灯效/动作需等播完
    if re.search(r"\bplay_audio\s*\(", code):
        if not re.search(r"\bprompt_is_playing\s*\(", code):
            warns.append("用了 play_audio 但全工程没有 prompt_is_playing —— play_audio 是异步起播即返回，"
                         "播报没结束就切灯效/动作会被立刻掐掉（错误库 R11 同类）")
        else:
            waits = len(re.findall(r"\bprompt_is_playing\s*\(", code))
            plays = len(re.findall(r"\bplay_audio\s*\(", code))
            if waits < plays:
                warns.append("play_audio 调用 %d 次，prompt_is_playing 只有 %d 次 —— 有播报没等播完，"
                             "灯效/动作可能在播报中途被覆盖" % (plays, waits))

    # 5. 开机欢迎语 10001 由 SDK 自动播（PLAY_WELCOME_EN）
    if re.search(r"\bplay_audio\s*\(\s*10001\s*\)", code) or \
       re.search(r"prompt_play_by_cmd_id\s*\(\s*10001\s*", code):
        warns.append("代码里手动播 playid 10001 —— 10001 是开机欢迎语，SDK 会自动播，代码不要重复播")

    # 6. set_state_enter_wakeup 单位是毫秒
    for mm in re.finditer(r"set_state_enter_wakeup\s*\(\s*(\d+)\s*\)", code):
        v = int(mm.group(1))
        if 0 < v < 1000:
            warns.append("set_state_enter_wakeup(%d) —— 参数单位是毫秒，%d 实际只有 %.2f 秒，"
                         "想设 20 秒请写 20000" % (v, v, v / 1000.0))
        elif v >= 1000:
            infos.append("set_state_enter_wakeup(%d) = %.1f 秒（单位毫秒）" % (v, v / 1000.0))

    # 7. 常驻任务栈
    for mm in re.finditer(r"xTaskCreate\s*\([^,]+,[^,]+,\s*(\d+)\s*,", code):
        st = int(mm.group(1))
        if st < 512:
            warns.append("xTaskCreate 栈给 %d —— 常驻任务建议 512 以上，太小会任务起不来/莫名重启（错误库 C3）" % st)

    # 8. sys_sleep_hook 签名必须 void 无参
    for mm in re.finditer(r"void\s+sys_sleep_hook\s*\(([^)]*)\)", code):
        args = mm.group(1).strip()
        if args and args != "void":
            errors.append("sys_sleep_hook 签名错误：框架声明是 `void sys_sleep_hook()` 无参无返回值，"
                          "现在写成 (%s) —— 链接会报未定义（错误库 C2）" % args)

    # 9. 词条配置区
    kw_re = re.compile(r'\{\s*ID\s*:\s*(\d+)\s*,\s*keyword\s*:\s*"([^"]*)"\s*,\s*ASR\s*:\s*"([^"]*)"\s*,\s*ASRTO\s*:\s*"([^"]*)"\s*\}')
    kws = kw_re.findall(src)
    if not kws:
        warns.append("没找到词条配置区（形如 //{ID:0,keyword:\"唤醒词\",ASR:\"...\",ASRTO:\"...\"}）")
    else:
        ids = [int(k[0]) for k in kws]
        dup = sorted({i for i in ids if ids.count(i) > 1})
        if dup:
            errors.append("词条 ID 重复：%s（同一 ID 只能有一条）" % dup)
        over = [i for i in ids if i > 499]
        if over:
            errors.append("词条 ID 超出范围：%s（0-499 有效，500 起系统保留）" % sorted(set(over)))
        zero = [k for k in kws if int(k[0]) == 0]
        if zero and zero[0][1] != "唤醒词":
            errors.append("ID 0 必须是唤醒词，现在是 %s" % zero[0][1])
        infos.append("词条 %d 条（唤醒词 %d / 命令词 %d）"
                     % (len(kws),
                        sum(1 for k in kws if k[1] == "唤醒词"),
                        sum(1 for k in kws if k[1] == "命令词")))

    # 10. playid 配置区重复
    pid_re = re.compile(r"\{\s*playid\s*:\s*(\d+)\s*,\s*voice\s*:\s*\"([^\"]*)\"\s*\}")
    pids = pid_re.findall(src)
    if pids:
        pid_list = [p[0] for p in pids]
        dup = sorted({p for p in pid_list if pid_list.count(p) > 1})
        if dup:
            errors.append("playid 重复：%s" % dup)
        infos.append("playid %d 条" % len(pids))

    # 11. 入口函数
    if re.search(r"\bvoid\s+ASR_CODE\s*\(\s*\)\s*\{", code):
        infos.append("ASR_CODE() 已定义")
    elif re.search(r"\bvoid\s+ASR_CODE\s*\(\s*\)\s*;", code):
        errors.append("ASR_CODE() 只有声明没有定义 —— 命令分发入口必须实现")
    else:
        warns.append("没找到 ASR_CODE() —— 语音命令分发入口缺失")
    if re.search(r"\bvoid\s+setup\s*\(\s*\)\s*\{", code):
        infos.append("setup() 已定义")
    else:
        errors.append("没找到 setup() —— 上电初始化入口缺失")

    if "extern \"C\"" not in src or "__dso_handle" not in src:
        warns.append("缺少 `extern \"C\"{ void * __dso_handle = 0 ;}`（SDK 标准开头，缺了可能链接异常）")

    # 12. 舵机上电给中位
    if re.search(r"\bServo\b", code) and re.search(r"\battach\s*\(", code):
        if not re.search(r"\bwrite\s*\(\s*\w+\s*\)", code):
            warns.append("用了舵机但没找到 write(角度) —— attach 后不写中位，上电会乱转（错误库 R4）")

    return errors, warns, infos

# ============================================================================
# 图形积木工程检查
# ============================================================================

# ---- 引脚校验（pin_map.json 是唯一真源；lint 只读它，不硬编码引脚表）----
PIN_SELECTOR_TYPES = {
    "pins_digital", "pins_all", "pins_pwm", "pins_adc", "pins_interrupt",
    "asr_event_pins_digital", "asr_event_pins_pwm", "asr_event_pins_value",
    "gpio_funmode_setup",
}
# pins_value 带 field PIN，但它是 0/1 电平（父槽 hg/state），不是引脚 → 故意不在上面白名单
PIN_PROFILE_BY_BOARD = {"asr_pro": "asrpro_v5", "asr_pro_e": "asr_pro_e"}

def pin_num_to_name(n):
    if not isinstance(n, int) or n < 0 or n > 31:
        return None
    return "P%s%d" % ("ABCD"[n // 8], n % 8)

def parse_pin_token(raw):
    """把 .hd 里的 PIN 字段文本解析成 (PIN数字, 芯片脚名)。认不出返回 (None, None)。"""
    s = str(raw or "").strip()
    if not s:
        return None, None
    if re.fullmatch(r"\d{1,2}", s):
        n = int(s)
        return n, pin_num_to_name(n)
    m = re.fullmatch(r"P([A-D])_?([0-7])", s.upper())
    if m:
        return "ABCD".index(m.group(1)) * 8 + int(m.group(2)), "P%s%s" % (m.group(1), m.group(2))
    return None, None

def pin_profile_pins(pm, key):
    """展开 profile（支持 inherit / pins_from 继承）：返回 {pin: entry}。"""
    prof = pm["profiles"][key]
    pins = {}
    for base_key in [prof.get("inherit"), prof.get("pins_from")]:
        if base_key and base_key != key and base_key in pm.get("profiles", {}):
            pins.update(pin_profile_pins(pm, base_key))
    for p in prof.get("pins", []) or []:
        pins[int(p["pin"])] = p
    for p in prof.get("plus_pins", []) or []:
        pins.setdefault(int(p["pin"]), p)
    return pins

def resolve_pin_profile(pm, board, profile_arg=None):
    """返回 (profile_key 或 None, 错误文本 或 None)。"""
    if profile_arg:
        if profile_arg in pm.get("profiles", {}):
            return profile_arg, None
        return None, "未知引脚 profile `%s`（pin_map.json 里有：%s）" % (
            profile_arg, "、".join(pm.get("profiles", {})))
    if board and board in PIN_PROFILE_BY_BOARD:
        return PIN_PROFILE_BY_BOARD[board], None
    return None, None

def _pin_field_text(el):
    for c in el.childNodes:
        if c.nodeType == 1 and c.tagName == "field" and c.getAttribute("name") == "PIN":
            return "".join(n.data for n in c.childNodes if n.nodeType in (3, 4)).strip()
    return None

def lint_pins(dom, pm, profile_key):
    """按 pin_map.json 的 profile 白名单校验工程里所有引脚引用。返回 (errors, warns, infos)。"""
    errors, warns, infos = [], [], []
    prof = pm["profiles"][profile_key]
    pins = pin_profile_pins(pm, profile_key)
    allowed = sorted(pins)
    allowed_txt = "、".join("%s=%d" % (pins[p].get("name", pin_num_to_name(p) or "?"), p) for p in allowed)
    plus_only = set(pm.get("plus_only_pins", []))

    # 收集：raw -> {count, where:{块类型.槽}, pwm:bool}
    use = {}
    for tag in ("shadow", "block"):
        for el in dom.getElementsByTagName(tag):
            t = el.getAttribute("type") or ""
            if t not in PIN_SELECTOR_TYPES:
                continue
            val = _pin_field_text(el)
            if val is None:
                continue
            par = el.parentNode
            slot, ptype = "", ""
            if par is not None and par.nodeType == 1 and par.tagName == "value":
                slot = par.getAttribute("name")
                gp = par.parentNode
                if gp is not None and gp.nodeType == 1:
                    ptype = gp.getAttribute("type") or ""
            where = "%s.%s" % (ptype, slot) if (ptype and slot) else (t + (("." + slot) if slot else ""))
            pwm_ctx = (t in ("pins_pwm", "asr_event_pins_pwm") or "pwm" in t.lower()
                       or any(k in (ptype or "").lower() for k in ("pwm", "servo", "motor")))
            rec = use.setdefault(val, {"count": 0, "where": set(), "pwm": False})
            rec["count"] += 1
            rec["where"].add(where)
            rec["pwm"] = rec["pwm"] or pwm_ctx

    for raw in sorted(use, key=lambda x: (len(x), x)):
        rec = use[raw]
        n, name = parse_pin_token(raw)
        head = "引脚 PIN=%s%s[%s 共 %d 处]" % (
            raw if raw else "（空）",
            ("（%s）" % name) if name else "",
            "、".join(sorted(rec["where"])[:4]), rec["count"])
        if n is None:
            if not raw:
                errors.append("引脚字段为空（块 %s）：必须写 PIN 数字或 PA_x 字符串" % "、".join(sorted(rec["where"])[:3]))
            else:
                errors.append("%s 认不出：写 PIN 数字（如 20）或芯片脚字符串（如 PC_4 / PA4）；"
                              "profile %s 可用：%s" % (head, profile_key, allowed_txt))
            continue
        if name is None:
            errors.append("%s 越界：ASRPRO 合法编号 0-31（PA0-7=0-7、PB0-7=8-15、PC0-7=16-23、PD0-7=24-31）；"
                          "profile %s 可用：%s" % (head, profile_key, allowed_txt))
            continue
        if n not in pins:
            hint = ""
            if n in plus_only and profile_key != "asrpro_plus":
                hint = "；%s 是 ASRPRO-Plus 专属脚，V5 排针不引出（Plus 工程请加 --profile asrpro_plus）" % name
            errors.append("%s 不在 profile %s（%s）的可用引脚表：%s%s" % (
                head, profile_key, prof.get("title", ""), allowed_txt, hint))
            continue
        ent = pins[n]
        if rec["pwm"] and ent.get("pwm_msg"):
            warns.append("%s：%s" % (head, ent["pwm_msg"]))
        elif ent.get("level") == "warn":
            warns.append("%s：%s" % (head, ent.get("msg", "")))
        elif ent.get("level") == "info":
            infos.append("%s：%s" % (head, ent.get("msg", "")))

    return errors, warns, infos

def lint_xml(src, path, board_arg=None, profile_arg=None, raw_bytes=None):
    errors, warns, infos = [], [], []

    # P1-12 结构层：BOM / 尾注释位置 / 重复 id / 重复 officialLib / 未知 edittype
    if raw_bytes is not None and raw_bytes.startswith(b"\xef\xbb\xbf"):
        warns.append("文件带 UTF-8 BOM（导入可能异常）；修复：另存为 UTF-8 无 BOM（去掉开头 EF BB BF 三个字节）")
    if "\ufffd" in src:
        warns.append("文本含无法解码的替换字符 U+FFFD（编码可能损坏，建议确认原文件为 UTF-8 或 GBK 后重存）")
    last_close = src.rfind("</xml>")
    if last_close != -1:
        for cm, label in (("edittype=", "edittype"), ('officialLib="', "officialLib"), ('personalLib="', "personalLib")):
            idx = src.find(cm)
            if idx != -1 and idx < last_close:
                warns.append("%s 尾注释出现在 </xml> 之前（块内部）；修复：把 edittype/officialLib/personalLib 三行尾注释移到 </xml> 之后" % label)
                break

    try:
        dom = minidom.parseString(src)
    except Exception as e:
        errors.append("XML 解析失败：%s（检查标签闭合/转义）" % e)
        return errors, warns, infos, 0

    # edittype
    m = re.search(r'edittype="([a-z0-9_]+)"', src)
    board = board_arg or (m.group(1) if m else None)
    if not board:
        errors.append("缺 edittype 注释：文件尾必须有 <!-- edittype=\"板型\" -->")
    else:
        infos.append("板型: %s" % board)
        reg = load_json("board_registry.json") or {}
        known_et = {x.get("edittype") for x in reg.get("boards", []) if x.get("edittype")}
        known_et |= set(BOARD_KEY)
        if known_et and board not in known_et:
            warns.append("edittype=\"%s\" 不在板型注册表（data/board_registry.json）里；修复：核对板型名称，用 boards 命令查看合法板型" % board)

    # 引脚校验（pin_map.json 唯一真源；按 edittype/--profile 选硬件 profile）
    pm = load_json("pin_map.json")
    if not pm:
        errors.append("缺 data/pin_map.json：引脚校验没有真源，无法校验（不要手写引脚白名单）")
    else:
        pkey, perr = resolve_pin_profile(pm, board, profile_arg)
        if perr:
            errors.append(perr)
        elif pkey:
            infos.append("引脚 profile: %s（%s）" % (pkey, pm["profiles"][pkey].get("title", "")))
            pe, pw, pi = lint_pins(dom, pm, pkey)
            errors += pe
            warns += pw
            infos += pi

    # 收集块
    types = {}
    for blk in dom.getElementsByTagName("block"):
        t = blk.getAttribute("type")
        types[t] = types.get(t, 0) + 1
    ids = [b.getAttribute("id") for b in dom.getElementsByTagName("block") if b.getAttribute("id")]
    dup = sorted({i for i in ids if ids.count(i) > 1})
    if dup:
        errors.append("XML block id 重复 %d 个：%s（会导致联动/保存异常）；修复：给重复块换唯一 id（如加 _2 后缀）" % (len(dup), ", ".join(dup[:5])))
    no_type = [b.getAttribute("id") or "(无id)" for b in dom.getElementsByTagName("block") if not b.getAttribute("type")]
    if no_type:
        errors.append("有 %d 个 <block> 缺 type 属性：%s；修复：补上真实块 type（用 search 查询，禁止留空）" % (len(no_type), ", ".join(no_type[:5])))

    raw = load_json("_blocks_raw.json") or {}
    builtin_all = set()
    for k, blocks in raw.items():
        builtin_all |= set(blocks)
    core_types = set(load_json("_core_block_types.json") or [])
    known_all = builtin_all | core_types
    lmap = load_json("_lib_block_map.json") or {}
    libs_meta = load_json("_official_libs_all.json") or []
    ver_by_id = {str(i["id"]): str(i["version"]) for i in libs_meta}

    known_types = []
    need_official = {}   # lib id -> set(types)
    personal_need = set()
    unknown = []
    for t in types:
        # 个人库家族块（如 asr_lu_mp3_*）先记 personalLib 需求，再按普通块归类
        for fam, pname in PERSONAL_FAMILIES.items():
            if t.startswith(fam):
                personal_need.add(pname)
        if t in core_types:
            known_types.append(t)
            continue
        if t in lmap:
            entries = lmap[t]
            if board:
                b = board.lower()
                fit = [e for e in entries if b in [c.lower() for c in e.get("core", [])]]
                if fit:
                    entries = fit
            for e in entries:
                need_official.setdefault(str(e["id"]), set()).add(t)
            continue
        if t in builtin_all:
            known_types.append(t)
            continue
        unknown.append(t)
    for t in unknown:
        errors.append("假块名 `%s` ×%d（内置块库、核心块全集、813库反查表都查不到，禁止编块）%s"
                      % (t, types[t], closest(t, list(known_all) + list(lmap))))

    # 库引用核对（officialLib 唯一正确写法：canonical 对象数组）
    n_off_lines = len(re.findall(r'officialLib="', src))
    if n_off_lines > 1:
        warns.append("出现 %d 行 officialLib 尾注释（只应保留最后一行 canonical 写法）；修复：删除多余行" % n_off_lines)
    if n_off_lines and not re.search(r'officialLib="\[(.*?)\]"', src, re.S):
        warns.append("officialLib 写法无法解析：必须写成 officialLib=\"[...]\" 数组，如 [{\"id\":154,\"version\":\"0.0.3\"}]")
    n_pers_lines = len(re.findall(r'personalLib="', src))
    if n_pers_lines > 1:
        warns.append("出现 %d 行 personalLib 尾注释（只应保留最后一行）；修复：删除多余行" % n_pers_lines)
    official_decl = {}
    mo = re.search(r'officialLib="\[(.*?)\]"', src, re.S)
    if mo:
        official_decl = parse_official_lib(mo.group(1))
        if not is_canonical_official_lib(mo.group(1)):
            fixed = {lid: (v or ver_by_id.get(lid, "")) for lid, v in official_decl.items()}
            warns.append("officialLib 不是 canonical 写法：唯一正确写法是对象数组（id 数字、version 字符串，"
                         "例 [{\"id\":154,\"version\":\"0.0.3\"}]）；裸 id 数组/字符串 id 属历史格式，禁止生成。"
                         "修复片段（整行替换）：%s" % official_lib_comment(fixed))
    personal_raw = re.findall(r'personalLib="\[(.*?)\]"', src, re.S)
    personal_decl = set(re.findall(r'"([A-Za-z0-9_]+)"', ",".join(personal_raw)))

    # 期望的 officialLib / personalLib 整行（按实际用到的块回填市场版本）
    expect_decl = {lid: ver_by_id.get(lid, "") for lid in need_official}
    expect_official_line = official_lib_comment(expect_decl) if expect_decl else '<!-- officialLib="[]" -->'
    expect_personal_line = personal_lib_comment(personal_need) if personal_need else '<!-- personalLib="[]" -->'

    missing = []
    for lid, used in sorted(need_official.items(), key=lambda x: int(x[0]) if x[0].isdigit() else 0):
        if lid not in official_decl:
            vt = ver_by_id.get(lid, "?")
            missing.append(lid)
            errors.append("缺官方库：块 %s 需要 id=%s（市场版本 v%s），尾注释 officialLib 没带"
                          % (", ".join(sorted(used))[:60], lid, vt))
        else:
            expect = ver_by_id.get(lid)
            if expect and official_decl[lid] and official_decl[lid] != expect:
                warns.append("库 id=%s 版本号 %s 与市场版本 v%s 不一致（一般不影响，但建议对齐）；修复片段（整行替换）：%s"
                             % (lid, official_decl[lid], expect, expect_official_line))
    if missing:
        errors.append("officialLib 修复片段（把尾注释 officialLib 整行替换）：%s" % expect_official_line)

    extra_libs = sorted(lid for lid in official_decl if lid not in need_official)
    if extra_libs:
        warns.append("officialLib 多带了工程里没用到的库 id=%s → 修复片段（整行替换）：%s"
                     % ("、".join(extra_libs), expect_official_line))
    unknown_libs = sorted(lid for lid in official_decl if lid not in ver_by_id)
    if unknown_libs:
        warns.append("officialLib 里的 id=%s 在官方库市场清单（813库）查无此库 → 修复片段（整行替换）：%s"
                     % ("、".join(unknown_libs), expect_official_line))

    for pname in sorted(personal_need):
        if pname not in personal_decl:
            errors.append("缺个人库：用了 %s 家族块，尾注释 personalLib 必须带 [\"%s\"]；修复片段（整行替换）：%s"
                          % (pname, pname, expect_personal_line))
    extra_personal = sorted(personal_decl - set(personal_need))
    if extra_personal:
        warns.append("personalLib 多带了工程里没用到的个人库 %s → 修复片段（整行替换）：%s"
                     % ("、".join(extra_personal), expect_personal_line))

    # 板型匹配提示
    if board and board in BOARD_KEY and board != "asr_pro":
        key = BOARD_KEY[board]
        board_blocks = set(raw.get(key, {}))
        cross = [t for t in known_types if t not in board_blocks]
        if cross:
            warns.append("以下块不在 %s 板键里（可能是跨板型误用，导入前核对）：%s"
                         % (board, ", ".join("`%s`" % t for t in cross[:6])))

    # 字段名核对
    if need_official:
        defs = lib_block_defs(list(need_official))
        for blk in dom.getElementsByTagName("block"):
            t = blk.getAttribute("type")
            if t not in defs:
                continue
            d = defs[t]
            for v in blk.childNodes:
                if v.nodeType != 1:
                    continue
                nm = v.getAttribute("name")
                if v.tagName == "value" and nm and nm not in d["values"]:
                    warns.append("库块 `%s` 出现未定义值输入 `%s`" % (t, nm))
                if v.tagName == "statement" and nm and nm not in d["statements"]:
                    warns.append("库块 `%s` 出现未定义语句槽 `%s`" % (t, nm))
                if v.tagName == "field" and nm and nm not in d["fields"] and nm not in ("VAR",):
                    warns.append("库块 `%s` 出现未定义字段 `%s`" % (t, nm))

    # 词条链
    if board in ("asr_pro", "asr_pro_e", "twen_asr") and "asr_id" not in types and "myasr_while_snid" not in types:
        infos.append("没有词条块（asr_id）——纯控制类工程，仅提示")

    return errors, warns, infos, len(types)

def report(errors, warns, infos, nblocks, path):
    print("== hd_lint 校验报告：%s ==" % os.path.basename(path))
    if nblocks:
        print("块 type %d 种" % nblocks)
    for e in errors:
        print("[ERROR] %s" % e)
    for w in warns:
        print("[WARN]  %s" % w)
    for i in infos:
        print("[INFO]  %s" % i)
    if not errors and not warns:
        print("全部通过，可以导入软件。")
    elif not errors:
        print("无阻断错误（有 %d 条警告，可导入）" % len(warns))
    else:
        print("存在 %d 个阻断错误，修复后再导入。" % len(errors))

def read_text_auto(path):
    """自动识别文件编码：UTF-8 / UTF-8 BOM / GBK / GB18030 / Big5。

    工程文件可能来自各种来源（AI 生成、微信传输、cmd 重定向、旧编辑器），
    固定 utf-8 会在 GBK 文件上直接崩。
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
    as_json = "--json" in sys.argv[1:]
    argv = [a for a in sys.argv[1:] if a != "--json"]
    if not argv:
        print(__doc__)
        return 2
    path = argv[0]
    board_arg = None
    if "--board" in argv:
        board_arg = argv[argv.index("--board") + 1]
    profile_arg = None
    if "--profile" in argv:
        profile_arg = argv[argv.index("--profile") + 1]
    try:
        raw_bytes = open(path, "rb").read()
        src = read_text_auto(path)
    except Exception as e:
        print("ERROR: 读不了文件 %s（%s）" % (path, e))
        return 2

    form = detect_form(src)
    errors, warns, infos, n = [], [], [], 0
    if form == "char":
        errors, warns, infos = lint_char(src, path)
    elif form == "xml":
        errors, warns, infos, n = lint_xml(src, path, board_arg, profile_arg, raw_bytes=raw_bytes)
    else:
        errors = ["认不出这是什么工程：既不是图形积木（<block type=...>）也不是字符源码（#include ...）"]

    if as_json:
        structure_keys = ("XML 解析", "BOM", "id 重复", "缺 type", "尾注释", "edittype", "U+FFFD")
        semantic_keys = ("假块名", "缺官方库", "缺个人库", "版本号", "多带", "canonical", "缺 data")
        mapping_keys = ("引脚", "PIN", "profile", "不在")
        levels = {
            "structure": [x for x in errors + warns if any(k in x for k in structure_keys)],
            "semantic": [x for x in errors + warns if any(k in x for k in semantic_keys)],
            "mapping": [x for x in errors + warns if any(k in x for k in mapping_keys)],
        }
        print(json.dumps({"ok": not errors, "cmd": "lint", "path": os.path.abspath(path), "form": form,
                          "blocks": n, "error_count": len(errors), "warning_count": len(warns),
                          "errors": errors, "warnings": warns, "infos": infos, "levels": levels,
                          "next": ("先修 errors 再导入" if errors else ("可导入，有警告建议处理" if warns else "通过"))},
                         ensure_ascii=False, indent=1))
    else:
        report(errors, warns, infos, n, path)
    return 1 if errors else 0

if __name__ == "__main__":
    sys.exit(main())
