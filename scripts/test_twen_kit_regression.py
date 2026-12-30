#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""test_twen_kit_regression.py — twen_kit 搜索板型过滤回归测试（P0-1）。

跑法：
  python test_twen_kit_regression.py

断言：
  A. 指定板型时 search() 的每一条库块结果，其 core 必须包含目标板型（库名命中不得绕过）；
  B. 固定对照数字（2026-12-30 本包数据快照实测）：
       search servo stc8      = 4   （库615×3 + 库769×1）
       search servo asr_pro   = 4   （内置×2 + 库154 + 库1010）
       search 舵机  asr_pro   = 6
  C. 不带板型全量结果数不变（本快照：servo=23）；
  D. 精确块 type 命中排最前；
  E. 每个真实板型 × 常用关键词 跨板回归（断言 A）。
退出码 0 = 全过。
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import twen_kit as tk  # noqa: E402

FAILS = []
CHECKS = 0


def check(cond, msg):
    global CHECKS
    CHECKS += 1
    if not cond:
        FAILS.append(msg)
        print("    FAIL  %s" % msg)


def _norm(b):
    return str(b).lower().replace("-", "_")


def core_has_board(cores, board):
    """独立于 twen_kit.match_board 的判定：core 列表里是否有目标板型。"""
    b = _norm(board)
    canon = "asr_pro" if b == "asrpro" else b
    return any(_norm(c) in (b, canon) for c in cores)


def lib_cores(hit):
    """从 search() 返回的 note 里还原库 core 列表（非库块返回 None）。"""
    note = hit[3]
    if isinstance(note, str) and note.startswith("适用: "):
        return note[len("适用: "):].split("/")
    return None


def is_lib(hit):
    return str(hit[0]).startswith("库")


# ---------------------------------------------------------------------------
# A + E：跨板型回归
# ---------------------------------------------------------------------------
BOARDS = ["asrpro", "asr_pro", "stc8", "stc12", "stc15", "stc32g", "stc32g144k",
          "c51", "ch32v003", "ch32v103", "tw32f003", "apm32f103", "twen_asr"]
KEYWORDS = ["servo", "舵机", "ws2812", "dht", "oled", "mp3", "pwm", "彩灯", "温湿度", "串口"]

print("[A/E] 跨板型过滤回归：%d 板型 × %d 关键词" % (len(BOARDS), len(KEYWORDS)))
for board in BOARDS:
    for kw in KEYWORDS:
        hits = tk.search(kw, board)
        for h in hits:
            if is_lib(h):
                cores = lib_cores(h)
                check(cores is not None and core_has_board(cores, board),
                      "板型 %s 搜 `%s` 混入非本板库块: %s | %s | 适用=%s"
                      % (board, kw, h[0], h[2], h[3]))
            else:
                check(h[1] == tk.norm_board(board),
                      "板型 %s 搜 `%s` 混入非本板内置块: %s" % (board, kw, h[1]))

# 指定板型时库名命中不得绕过 core：搜中文库名，只应出本板库
print("[A+] 库名命中不得绕过 core 过滤")
for board in ["stc8", "asr_pro", "twen_asr"]:
    hits = tk.search("舵机", board)
    for h in hits:
        if is_lib(h):
            check(core_has_board(lib_cores(h), board),
                  "库名命中绕过 core：%s 搜 舵机 出现 %s（适用 %s）" % (board, h[2], h[3]))

# ---------------------------------------------------------------------------
# B：方案对照数字
# ---------------------------------------------------------------------------
print("[B] 固定对照数字")
n = len(tk.search("servo", "stc8"))
check(n == 4, "search servo stc8 期望 4，实得 %d" % n)
n = len(tk.search("servo", "asr_pro"))
check(n == 4, "search servo asr_pro 期望 4，实得 %d" % n)
n = len(tk.search("舵机", "asr_pro"))
check(n == 6, "search 舵机 asr_pro 期望 6，实得 %d" % n)
# 明细核对：stc8 只剩库615/库769；asr_pro 是 2 内置 + 库154 + 库1010
s_stc8 = tk.search("servo", "stc8")
check(sorted(h[0] for h in s_stc8) == ["库615", "库615", "库615", "库769"],
      "servo stc8 来源应为 库615×3+库769×1，实得 %s" % [h[0] for h in s_stc8])
s_asr = tk.search("servo", "asr_pro")
check([h[0] for h in s_asr].count("内置") == 2 and
      any(h[0] == "库154" for h in s_asr) and any(h[0] == "库1010" for h in s_asr),
      "servo asr_pro 应为 2 内置 + 库154 + 库1010，实得 %s" % [h[0] for h in s_asr])

# ---------------------------------------------------------------------------
# C：不带板型全量不变
# ---------------------------------------------------------------------------
print("[C] 不带板型全量")
n_all = len(tk.search("servo"))
check(n_all == 23, "search servo（无板型）期望 23（本快照基线），实得 %d" % n_all)
# 无板型时不同板型的同名块都保留（不误杀）
src_all = {h[1] for h in tk.search("servo")}
check("asrpro" in src_all or any(h[0].startswith("库") for h in tk.search("servo")),
      "无板型搜索应保留多板结果")

# ---------------------------------------------------------------------------
# D：精确 type 命中排最前
# ---------------------------------------------------------------------------
print("[D] 精确 type 命中排序")
h = tk.search("servo_write")
check(bool(h) and h[0][2] == "servo_write", "search servo_write 首条应为 servo_write，实得 %s" % (h[:1],))
h = tk.search("asr_event_servo_write", "asr_pro")
check(bool(h) and h[0][2] == "asr_event_servo_write",
      "search asr_event_servo_write asr_pro 首条应为精确命中，实得 %s" % (h[:1],))
h = tk.search("servo_write", "asr_pro")
check(h and h[0][2] == "servo_write" and core_has_board(lib_cores(h[0]), "asr_pro"),
      "asr_pro 搜 servo_write 首条应为本板库154的 servo_write，实得 %s" % (h[:1],))

print("")
print("检查项 %d 个，失败 %d 个" % (CHECKS, len(FAILS)))
if FAILS:
    for f in FAILS[:20]:
        print("  - " + f)
    sys.exit(1)
print("ALL PASS")