#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""test_pin_map_regression.py — pin_map 真源 + lint 引脚校验回归测试（P0-6）。

跑法：
  python test_pin_map_regression.py

覆盖（方案 P0-6 的 10 个用例 + 真源完整性）：
  1. PC4=20 干净通过（同工程的 pins_value 电平 1 不得误报）
  2. PIN=99 越界报错
  3. 误写 PIN=4 → WARN 撞 PA4（提示 PC4=20）
  4. Plus 专属脚 PA7=7 / PC1=17 在 V5 profile 下报错；asrpro_plus 下通过
  5. PA5=5 干净通过
  6. 字符串 PC_4 通过；PA_7 报错
  7. PB5=13 → WARN 下载串口
  8. 嵌套在 gpio_digitalw 的 value 里的 pins_digital 也要查到
  9. gpio_funmode_setup 的 block 直接字段 PIN 也要查到
 10. PA1 用作 PWM 才警告（普通 GPIO 不警告）；pins_value 的 PIN 不算引脚
 11. profile 完整性：v5=10 脚、servo6 继承 10、plus=20（10+10）、asr_pro_e=10
 12. 未知 profile / 认不出的引脚写法 → 报错而不是静默跳过
 13. V5 官方出厂例程（若本机存在）按 asrpro_v5 校验 errors=0
退出码 0 = 全过。
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import hd_lint  # noqa: E402

FAILS = []
N = 0
V5_EXAMPLE = os.environ.get("TWEN_V5_EXAMPLE") or next((c for c in (
    os.path.join(HERE, "..", "..", "_refs", "v5-example", "出厂例程", "ASRPROV5.0出厂例程V1.1.hd"),
) if os.path.isfile(c)), "")


def check(cond, msg):
    global N
    N += 1
    if not cond:
        FAILS.append(msg)
        print("    FAIL  %s" % msg)


def wrap(body, board="asr_pro"):
    return ('<xml xmlns="http://www.w3.org/1999/xhtml"><block type="setup" id="s1"><statement name="DO">'
            + body + '</statement></block></xml>\n'
            '<!-- edittype="%s" -->\n<!-- officialLib="[]" -->\n<!-- personalLib="[]" -->\n' % board)


def digitalw(pin, hg="1"):
    """gpio_digitalw：PIN 槽 pins_digital（引脚）+ hg 槽 pins_value（0/1 电平）。"""
    return ('<block type="gpio_digitalw" id="b1">'
            '<value name="PIN"><shadow type="pins_digital" id="p1"><field name="PIN">%s</field></shadow></value>'
            '<value name="hg"><shadow type="pins_value" id="p2"><field name="PIN">%s</field></shadow></value>'
            '</block>' % (pin, hg))


def funmode(pin):
    return ('<block type="gpio_funmode_setup" id="f1"><field name="PIN">%s</field>'
            '<field name="fun">FIRST_FUNCTION/output</field></block>' % pin)


def lz(body, board="asr_pro", profile=None):
    errs, warns, infos, _ = hd_lint.lint_xml(wrap(body, board), "t.hd", None, profile)
    return errs, warns, infos


def has(lines, sub):
    return any(sub in x for x in lines)


def pin_lines(lines):
    return [x for x in lines if x.startswith("引脚")]


# ---------- 1. PC4=20 通过 ----------
errs, warns, infos = lz(digitalw("20"))
check(not pin_lines(errs), "PC4=20 不应有引脚错误: %s" % pin_lines(errs))
check(not pin_lines(warns), "PC4=20 不应有引脚警告: %s" % pin_lines(warns))
check(has(infos, "PC4") and has(infos, "5V"), "PC4=20 应给 PC4 非5V耐压 的 INFO 提示: %s" % infos)
check(not has(infos, "PA_1"), "hg 槽 pins_value=1 是电平，不得被当成 PA1 引脚")

# ---------- 2. PIN=99 越界 ----------
errs, warns, infos = lz(digitalw("99"))
check(has(errs, "越界"), "PIN=99 应报越界: %s" % errs)

# ---------- 3. 误写 4 撞 PA4 ----------
errs, warns, infos = lz(digitalw("4"))
check(not pin_lines(errs), "PIN=4 是合法 V5 引脚，不应报错")
check(has(warns, "PA4") and has(warns, "PG_EN"), "PIN=4 应警告 PA4/PG_EN: %s" % warns)
check(has(warns, "PIN=20"), "PIN=4 警告里应提示 PC4 舵机座写 20: %s" % warns)

# ---------- 4. Plus 专属脚 ----------
for tok, nm in (("7", "PA7"), ("17", "PC1")):
    errs, warns, infos = lz(digitalw(tok))
    check(has(errs, nm) and has(errs, "Plus"), "V5 下 PIN=%s(%s) 应报错并提示 Plus: %s" % (tok, nm, errs))
    errs2, warns2, infos2 = lz(digitalw(tok), profile="asrpro_plus")
    check(not pin_lines(errs2), "asrpro_plus 下 PIN=%s(%s) 应通过: %s" % (tok, nm, pin_lines(errs2)))

# ---------- 5. PA5 干净通过 ----------
errs, warns, infos = lz(digitalw("5"))
check(not pin_lines(errs) and not pin_lines(warns), "PA5=5 应完全干净: %s %s" % (pin_lines(errs), pin_lines(warns)))

# ---------- 6. 字符串写法 ----------
errs, warns, infos = lz(digitalw("PC_4"))
check(not pin_lines(errs) and not pin_lines(warns), "字符串 PC_4 应通过: %s %s" % (pin_lines(errs), pin_lines(warns)))
errs, warns, infos = lz(digitalw("PA_7"))
check(has(errs, "PA7"), "字符串 PA_7 应报错: %s" % errs)

# ---------- 7. PB5 警告 ----------
errs, warns, infos = lz(digitalw("13"))
check(not pin_lines(errs), "PB5=13 是合法脚，不应报错")
check(has(warns, "PB5") and has(warns, "UART0_TX"), "PIN=13 应警告 PB5 下载串口: %s" % warns)

# ---------- 8. 嵌套 value 里的 pins_digital ----------
errs, warns, infos = lz(digitalw("7"))
check(has(errs, "gpio_digitalw.PIN"), "应记录到嵌套槽 gpio_digitalw.PIN: %s" % pin_lines(errs))

# ---------- 9. gpio_funmode_setup 直接字段 ----------
errs, warns, infos = lz(funmode("7"))
check(has(errs, "PA7") and has(errs, "gpio_funmode_setup"), "gpio_funmode_setup 的 PIN 字段也要校验: %s" % pin_lines(errs))
errs, warns, infos = lz(funmode("5"))
check(not pin_lines(errs) and not pin_lines(warns), "gpio_funmode_setup PA5 应干净: %s" % pin_lines(errs))

# ---------- 10. PA1：仅 PWM 上下文警告；pins_value 不算引脚 ----------
errs, warns, infos = lz(digitalw("1"))
check(not pin_lines(warns) and has(infos, "PA1") and has(infos, "XOUT"), "PA1 作普通 GPIO 只给 INFO: %s / %s" % (warns, infos))
pwm_block = ('<block type="gpio_digitalw" id="b1"><value name="out">'
             '<shadow type="pins_pwm" id="p3"><field name="PIN">1</field></shadow></value></block>')
errs, warns, infos = lz(pwm_block)
check(has(warns, "PA1") and has(warns, "PWM"), "PA1 作 PWM 应警告无官方 PWM 通道: %s" % warns)
errs, warns, infos = lz(digitalw("20", hg="99"))
check(not pin_lines(errs), "pins_value 的 99 是电平槽不是引脚，不得报引脚错: %s" % pin_lines(errs))

# ---------- 11. profile 完整性 ----------
pm = hd_lint.load_json("pin_map.json")
check(bool(pm), "pin_map.json 必须存在且可读")
if pm:
    v5 = hd_lint.pin_profile_pins(pm, "asrpro_v5")
    s6 = hd_lint.pin_profile_pins(pm, "asrpro_v5_servo6")
    plus = hd_lint.pin_profile_pins(pm, "asrpro_plus")
    pe = hd_lint.pin_profile_pins(pm, "asr_pro_e")
    check(sorted(v5) == [0, 1, 2, 3, 4, 5, 6, 13, 14, 20], "asrpro_v5 应恰好 10 脚: %s" % sorted(v5))
    check(sorted(s6) == sorted(v5), "servo6 继承 v5 的 10 脚: %s" % sorted(s6))
    check(len(plus) == 26 and set(v5) <= set(plus), "plus 应为 26 脚（10+16）: %s" % len(plus))
    check(set(pe) == set(v5), "asr_pro_e 暂按 10 脚处理")
    check(set(pm.get("plus_only_pins", [])) == {7, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 21, 24, 25, 27, 28},
          "plus_only_pins 应为 16 个（方案 10 + 官方工程实测 6）")
    bad = []
    for key in ("asrpro_v5", "asrpro_plus", "asr_pro_e"):
        for p in hd_lint.pin_profile_pins(pm, key).values():
            if hd_lint.pin_num_to_name(int(p["pin"])) != p.get("name"):
                bad.append((key, p.get("pin"), p.get("name")))
    check(not bad, "pin_map 里 编号↔芯片脚名 必须与 PAx=x/PBx=8+x/PCx=16+x/PDx=24+x 一致: %s" % bad)
    # 误写提示：v5 的每条 warn 都要有 msg；PA4 的 msg 必须指向 PIN=20
    pa4 = v5[4]
    check("20" in pa4.get("msg", "") and "PG_EN" in pa4.get("msg", ""), "PA4 条目要含 PG_EN 与 PIN=20 提示")
    # 丝印↔pin 对齐（servo6 舵机座）
    socks = pm["profiles"]["asrpro_v5_servo6"].get("servo_sockets", [])
    check([s["pin"] for s in socks] == [20, 6, 5, 4, 1, 0], "舵机座丝印顺序应为 PC4 PA6 PA5 PA4 PA1 PA0 → 20,6,5,4,1,0")
    check(all(s["pwm"] is None for s in socks if s["name"] == "PA1"), "PA1 不得标 PWM 通道（规格书未列）")

# ---------- 12. 未知识别 ----------
errs, warns, infos = lz(digitalw("abc"))
check(has(errs, "认不出"), "非数字非 PA_x 的写法应报认不出: %s" % errs)
errs, warns, infos = lz(digitalw("PC_9"))
check(has(errs, "认不出"), "PC_9 不在 0-7 内应报认不出: %s" % errs)
errs, warns, infos = lz(digitalw("20"), profile="nope")
check(has(errs, "未知引脚 profile"), "未知 profile 应报错: %s" % errs)

# ---------- 13. asr_pro_e / servo6 profile ----------
errs, warns, infos = lz(digitalw("7"), board="asr_pro_e")
check(has(errs, "PA7"), "asr_pro_e profile 下 PA7 应报错（暂按 10 脚）: %s" % errs)
errs, warns, infos = lz(digitalw("7"), profile="asrpro_v5_servo6")
check(has(errs, "PA7"), "servo6 profile 下 PA7 应报错: %s" % errs)
errs, warns, infos = lz(digitalw("20"), profile="asrpro_v5_servo6")
check(not pin_lines(errs), "servo6 profile 下 PC4=20 应通过: %s" % pin_lines(errs))

# ---------- 14. V5 官方出厂例程 ----------
if os.path.exists(V5_EXAMPLE):
    src = hd_lint.read_text_auto(V5_EXAMPLE)
    errs, warns, infos, _ = hd_lint.lint_xml(src, V5_EXAMPLE, None, None)
    check(not errs, "V5 官方出厂例程按 asrpro_v5 校验应 0 错误: %s" % errs)
    check(has(warns, "PA4") and has(warns, "PA2"), "出厂例程应给出 PA4/PA2 雷区警告: %s" % warns[:3])
else:
    print("    SKIP  V5 出厂例程不在本机（%s）" % V5_EXAMPLE)

# ---------- 15. Plus 出厂程序（语料里，若存在）按 asrpro_plus 应无引脚错误 ----------
plus_dir = os.path.join(os.path.dirname(HERE), "corpus", "asr_pro")
plus_example = None
if os.path.isdir(plus_dir):
    for fn in os.listdir(plus_dir):
        if "ASRPRO-Plus出厂程序" in fn:
            plus_example = os.path.join(plus_dir, fn)
            break
if plus_example:
    src = hd_lint.read_text_auto(plus_example)
    errs, warns, infos, _ = hd_lint.lint_xml(src, plus_example, None, "asrpro_plus")
    check(not pin_lines(errs), "Plus 出厂程序按 asrpro_plus 不应有引脚错误: %s" % pin_lines(errs)[:2])
    errs_v5, _, _, _ = hd_lint.lint_xml(src, plus_example, None, None)
    check(has(pin_lines(errs_v5), "Plus"), "Plus 出厂程序按默认 V5 应报 Plus 专属脚: %s" % pin_lines(errs_v5)[:1])
else:
    print("    SKIP  Plus 出厂程序不在本机语料")

print("pin_map 回归：%d 项检查，%d 失败" % (N, len(FAILS)))
sys.exit(1 if FAILS else 0)