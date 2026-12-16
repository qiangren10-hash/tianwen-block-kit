#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""豆豆机器人 字符工程 → 图形积木工程 转换器
输出: D:\\豆豆机器人_图形版.hd  (edittype="asr_pro")
块来源全部实锤: voice-lamp 黄金范本 / servo语料(id154) / 出厂例程MP3(id137)
"""
import random
import string
from xml.dom import minidom

ID_POOL = string.ascii_letters + string.digits  # XML id 属性须是合法 NCName，禁符号

def nid():
    return "".join(random.choice(ID_POOL) for _ in range(18))

def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def shadow(type_, field, val):
    return '<shadow type="%s" id="%s"><field name="%s">%s</field></shadow>' % (
        type_, nid(), field, esc(str(val)))

def b(type_, fields=None, values=None, statements=None, x=None, y=None):
    a = '<block type="%s" id="%s"' % (type_, nid())
    if x is not None:
        a += ' x="%s" y="%s"' % (x, y)
    a += ">"
    for k, v in (fields or {}).items():
        a += '<field name="%s">%s</field>' % (k, esc(str(v)))
    for k, v in (values or {}).items():
        a += '<value name="%s">%s</value>' % (k, v)
    for k, v in (statements or {}).items():
        a += '<statement name="%s">%s</statement>' % (k, v)
    a += "</block>"
    return a

def chain(blocks):
    """串 next 链: [b1,b2,b3] -> b1<next>b2<next>b3"""
    out = blocks[-1]
    for blk in reversed(blocks[:-1]):
        # 把 next 插进块尾 </block> 前
        assert blk.endswith("</block>"), blk[-30:]
        out = blk[:-8] + "<next>" + out + "</next></block>"
    return out

# ---- 值/块快捷构造 ----
def num(n): return shadow("math_number", "NUM", n)
def pin_d(n): return shadow("pins_digital", "PIN", n)
def pin_v(n): return shadow("pins_value", "PIN", n)
def snid_val(n): return shadow("asr_selflearning_value", "PIN", n)
def vol_v(n): return shadow("asr_vol", "PIN", n)
def getvar(v): return b("variables_get", fields={"VAR": v})
def math_op(op, A, B):
    return b("math_arithmetic", fields={"OP": op}, values={"A": A, "B": B})
def cmp_(op, A, B):
    return b("logic_compare", fields={"OP": op}, values={"A": A, "B": B})

def textarea(t):
    return b("block_with_textarea", fields={"input": t})

def asr_id(asr, leibie, huifu, i):
    return b("asr_id", fields={"ASR": asr, "leibie": leibie, "huifu": huifu, "id": i})

def servo(pin, deg):
    return b("servo_write", values={"ioinput": pin_d(pin), "num": num(deg)})

def dw(pin, val):
    return b("gpio_digitalw", values={"PIN": pin_d(pin), "hg": pin_v(val)})

def delay(ms):
    return b("haodabit_DELAY1", values={"ioinput": num(ms)})

def mp3(kind, **kw):
    f = {"uart": "Serial1"}
    v = {}
    f.update({k: kw[k] for k in kw if k in ("mode", "set")})
    if "vol" in kw: v["vol"] = num(kw["vol"])
    if "file" in kw: v["file"] = num(kw["file"])
    if "song" in kw: v["song"] = num(kw["song"])
    return b("asr_lu_mp3_" + kind, fields=f, values=v)

def vol_set(inner):
    return b("vol_set", values={"num": inner})

def for_loop(times, do_blocks):
    return b("controls_for", fields={"VAR": "i"},
             values={"FROM": num(1), "TO": num(times), "BY": num(1)},
             statements={"DO": chain(do_blocks)})

def if_(cond, do_blocks):
    return b("controls_if", values={"IF0": cond},
             statements={"DO0": chain(do_blocks)})

def while_snid(snid, do_blocks):
    return b("myasr_while_snid",
             values={"snid": snid_val(snid)},
             statements={"DO": chain(do_blocks)})

# ================= 顶层组装 =================
WORDS = [
    (0, "唤醒词", "你好豆豆", "我在呢，你说。"),
    (1, "命令词", "你在干嘛", "对。"),
    (2, "命令词", "跳个舞", "好的，看我跳舞。"),
    (3, "命令词", "点点头", "好的，点头。"),
    (4, "命令词", "摇摇头", "好的，摇头。"),
    (5, "命令词", "转个圈", "好的，转个圈。"),
    (6, "命令词", "转一下", "好的，转一下。"),
    (7, "命令词", "喷雾", "好的，喷雾。"),
    (8, "命令词", "播放音乐", "好的，播放音乐。"),
    (9, "命令词", "停止音乐", "音乐已停止。"),
    (10, "命令词", "停止", "好的，已停止。"),
    (11, "命令词", "停", "好的，已停止。"),
    (12, "命令词", "别动了", "好的，已停止。"),
] + [(i, "命令词", "音量为%d" % (i - 12), "音量已调到%d。" % (i - 12)) for i in range(13, 20)] + [
    (20, "命令词", "音量加", "好的，音量调大一点。"),
    (21, "命令词", "音量减", "好的，音量调小一点。"),
]

# 引脚: 头=5(PA5) 左臂=6(PA6) 右臂=20(PC4) 底盘=0(PA0) 雾化=1(PA1)
setup_chain = [
    textarea("//豆豆机器人 图形积木版(由字符工程转换)。头PA5 左臂PA6 右臂PC4 底盘PA0 雾化PA1"),
    b("asr_speak", fields={"VOICE_SET": "小萌-可爱女童", "vol": 5, "speed": 5}),
    b("asr_welcom", fields={"NAME": "大家好，我是豆豆，一台ASRPRO语音机器人。我会跳舞、点头、摇头、转圈，会喷雾，还会播放音乐。先说你好豆豆叫醒我，再说命令就行。"}),
    b("variables_declare", fields={"VAR": "音量", "ioinput": "uint8_t"}, values={"VALUE": num(5)}),
] + [asr_id(a, l, h, i) for (i, l, a, h) in WORDS]

hw_chain = [
    textarea("//唤醒后保持对话30秒"),
    b("set_state_enter_wakeup", values={"num": num(30)}),
    b("gpio_funmode_setup", fields={"PIN": 1, "fun": "FIRST_FUNCTION/output"}),
    dw(1, 0),
    textarea("//四路舵机上电回中"),
    servo(5, 90), servo(6, 90), servo(20, 90), servo(0, 90),
    mp3("init"),
    mp3("set_vol", vol=25),
]

stop_actions = [mp3("set", set="stop()"), dw(1, 0),
                servo(5, 90), servo(6, 90), servo(20, 90), servo(0, 90)]

dance = [for_loop(3, [servo(6, 130), servo(20, 50), delay(600),
                      servo(6, 50), servo(20, 130), delay(600)]),
         servo(6, 90), servo(20, 90)]
nod = [for_loop(3, [servo(5, 60), delay(400), servo(5, 90), delay(400)])]
shake = [for_loop(3, [servo(5, 60), delay(300), servo(5, 120), delay(300), servo(5, 90), delay(300)])]
spin = [for_loop(2, [servo(0, 30), delay(500), servo(0, 150), delay(500)]), servo(0, 90)]
spray = [dw(1, 1), delay(4000), dw(1, 0)]
music = [mp3("set_vol", vol=25), mp3("set_mode", mode="0x01"), mp3("file_song", file=1, song=1)]
vol_up = [if_(cmp_("LT", getvar("音量"), num(7)),
              [b("variables_set", fields={"VAR": "音量"},
                 values={"VALUE": math_op("ADD", getvar("音量"), num(1))})]),
          vol_set(getvar("音量"))]
vol_down = [if_(cmp_("GT", getvar("音量"), num(1)),
                [b("variables_set", fields={"VAR": "音量"},
                   values={"VALUE": math_op("MINUS", getvar("音量"), num(1))})]),
            vol_set(getvar("音量"))]

TASKS = {
    2: dance, 3: nod, 4: shake, 5: spin, 6: spin, 7: spray,
    8: music, 9: [mp3("set", set="stop()")],
    10: stop_actions, 11: stop_actions, 12: stop_actions,
}
TASKS.update({i: [vol_set(vol_v(i - 12))] for i in range(13, 20)})
TASKS[20] = vol_up
TASKS[21] = vol_down

top = []
y = 0
top.append(b("setup", x=0, y=0, statements={"DO": chain(setup_chain)}))
y += 900
top.append(b("hardware_init", x=0, y=y, statements={"DO": chain(hw_chain)}))
y += 500
for snid_ in sorted(TASKS):
    top.append(while_snid(snid_, TASKS[snid_]).replace('<block ', '<block ', 1))
    # 加坐标
    blk = top[-1]
    top[-1] = blk[:blk.index(">")] .replace('"myasr_while_snid" id="%s"' % blk.split('id="')[1].split('"')[0],
                                            '"myasr_while_snid" id="%s"' % blk.split('id="')[1].split('"')[0]) if False else blk
    y += 150
    # 重新生成带坐标(简单起见直接改)
# 上面的 replace 逻辑绕且易错, 干脆重生成:
top = []
top.append(b("setup", x=0, y=0, statements={"DO": chain(setup_chain)}))
top.append(b("hardware_init", x=0, y=900, statements={"DO": chain(hw_chain)}))
y = 1400
for snid_ in sorted(TASKS):
    blk = while_snid(snid_, TASKS[snid_])
    blk = blk.replace('<block type="myasr_while_snid" id="',
                      '<block type="myasr_while_snid" x="0" y="%d" id="' % y, 1)
    top.append(blk)
    y += 200

xml_body = ('<xml xmlns="http://www.w3.org/1999/xhtml">' + "".join(top) + "</xml>\n"
            '<!-- edittype="asr_pro" -->\n'
            '<!-- officialLib="[{"id":154,"version":"0.0.3"},{"id":137,"version":"0.0.6"}]" -->\n'
            '<!-- personalLib="["ASR_LU_MP3"]" -->\n')

# ---- 校验1: XML 可解析 ----
minidom.parseString(xml_body.split("\n")[0])

OUT = r"D:\豆豆机器人_图形版.hd"
with open(OUT, "w", encoding="utf-8") as f:
    f.write(xml_body)

n_blocks = xml_body.count("<block ")
print("OK ->", OUT)
print("blocks:", n_blocks, "| words:", len(WORDS), "| tasks:", len(TASKS))
print("bytes:", len(xml_body.encode("utf-8")))
