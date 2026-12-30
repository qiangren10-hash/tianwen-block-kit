#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""test_officiallib_regression.py — officialLib canonical 写法回归测试（P0-2）。

跑法：
  python test_officiallib_regression.py

覆盖：
  1. canonical 正例：officialLib="[{"id":154,"version":"0.0.3"}]" → 无错无警
  2. 缺库：officialLib 没带 → ERROR 缺官方库 + 可整行替换的修复片段
  3. 多余库：多带未使用的库 → WARN + 正确片段
  4. 版本不符：版本号与市场不一致 → WARN + 正确片段
  5. personalLib 写错：用了 asr_lu_mp3_* 但没带/带错 → ERROR 缺个人库 + 正确片段
  6. 非 canonical 写法：裸 id 数组 / 字符串 id → WARN 并给 canonical 修复片段
  7. who 片段：twen_kit.official_lib_line(154) 输出 canonical 整行
退出码 0 = 全过。
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import hd_lint  # noqa: E402
import twen_kit  # noqa: E402

FAILS = []
N = 0


def check(cond, msg):
    global N
    N += 1
    if not cond:
        FAILS.append(msg)
        print("    FAIL  %s" % msg)


def make_hd(block_xml, official="[]", personal="[]", board="asr_pro"):
    return ('<xml xmlns="http://www.w3.org/1999/xhtml">'
            '<block type="setup" id="setup1"><statement name="DO">' + block_xml + '</statement></block>'
            '</xml>\n'
            '<!-- edittype="%s" -->\n' % board +
            '<!-- officialLib="%s" -->\n' % official +
            '<!-- personalLib="%s" -->\n' % personal)


SERVO_BLOCK = ('<block type="servo_write" id="sw1">'
               '<value name="ioinput"><shadow type="pins_digital" id="p1"><field name="PIN">0</field></shadow></value>'
               '<value name="num"><shadow type="math_number" id="p2"><field name="NUM">0</field></shadow></value>'
               '</block>')
LUMP3_BLOCK = ('<block type="asr_lu_mp3_init" id="mp31">'
               '<field name="uart">uart1</field></block>')


def lint(src):
    return hd_lint.lint_xml(src, "t.hd", None)


def has(errs, sub):
    return any(sub in e for e in errs)


print("[1] canonical 正例：servo_write + [{\"id\":154,\"version\":\"0.0.3\"}]")
e, w, i, n = lint(make_hd(SERVO_BLOCK, '[{"id":154,"version":"0.0.3"}]'))
check(not e, "正例不应有 ERROR：%s" % e)
check(not w, "正例不应有 WARN：%s" % w)

print("[2] 缺库：officialLib=[]")
e, w, i, n = lint(make_hd(SERVO_BLOCK, '[]'))
check(has(e, "缺官方库") and "154" in "".join(e), "缺库应报 ERROR 缺官方库 id=154：%s" % e)
check(any('<!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->' in x for x in e),
      "缺库应给出可整行替换的 canonical 修复片段：%s" % e)

print("[3] 多余库：多带 id=146")
e, w, i, n = lint(make_hd(SERVO_BLOCK, '[{"id":154,"version":"0.0.3"},{"id":146,"version":"0.0.6"}]'))
check(not e, "多余库不应是 ERROR：%s" % e)
check(any("多带" in x and "146" in x for x in w), "多余库应 WARN 指出 id=146：%s" % w)
check(any('<!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->' in x for x in w),
      "多余库应给只含 154 的修复片段：%s" % w)

print("[4] 版本不符：154 写成 0.0.1")
e, w, i, n = lint(make_hd(SERVO_BLOCK, '[{"id":154,"version":"0.0.1"}]'))
check(any("版本号" in x and "0.0.1" in x for x in w), "版本不符应 WARN：%s" % w)
check(any('<!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->' in x for x in w),
      "版本不符应给正确版本的修复片段：%s" % w)

print("[5] personalLib 写错：asr_lu_mp3_init 没带/带错个人库")
e, w, i, n = lint(make_hd(LUMP3_BLOCK, '[]', '[]'))
check(any("缺个人库" in x for x in e), "没带 personalLib 应 ERROR：%s" % e)
check(any('<!-- personalLib="["ASR_LU_MP3"]" -->' in x for x in e),
      "缺个人库应给修复片段：%s" % e)
e, w, i, n = lint(make_hd(LUMP3_BLOCK, '[]', '["WRONG_LIB"]'))
check(any("缺个人库" in x for x in e), "带错 personalLib 仍应报缺：%s" % e)
check(any("多带" in x and "WRONG_LIB" in x for x in w), "应 WARN 指出多余的 WRONG_LIB：%s" % w)
e, w, i, n = lint(make_hd(LUMP3_BLOCK, '[]', '["ASR_LU_MP3"]'))
check(not any("个人库" in x for x in e), "带对 personalLib 不应报缺：%s" % e)

print("[6] 非 canonical：裸 id 数组 / 字符串 id")
e, w, i, n = lint(make_hd(SERVO_BLOCK, '[154]'))
check(any("canonical" in x for x in w), "裸 id 数组应 WARN canonical：%s" % w)
check(any('<!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->' in x for x in w),
      "裸 id 数组应给 canonical 修复片段：%s" % w)
e, w, i, n = lint(make_hd(SERVO_BLOCK, '[{"id":"154","version":"0.0.3"}]'))
check(any("canonical" in x for x in w), "字符串 id 应 WARN canonical：%s" % w)
check(any('<!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->' in x for x in w),
      "字符串 id 应给 canonical 修复片段：%s" % w)

print("[7] who 片段 canonical")
line = twen_kit.official_lib_line([154])
check(line == '<!-- officialLib="[{"id":154,"version":"0.0.3"}]" -->', "who 片段不对：%s" % line)

print("")
print("检查项 %d 个，失败 %d 个" % (N, len(FAILS)))
if FAILS:
    for f in FAILS:
        print("  - " + f)
    sys.exit(1)
print("ALL PASS")