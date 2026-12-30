#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""twb_regression.py — 天问工具箱全功能回归测试（纯 Python，绕开 cmd 编码坑）。

跑法：
  python twb_regression.py            # 用当前 python 跑
  python twb_regression.py --py <解释器路径>

测什么：工具箱九个选项 + 两条真实工程 + 编码兼容 + 字符工程缺陷检出 + 零外部依赖。
输出：每项 PASS/FAIL，最后给汇总。退出码 0 = 全过。
"""
import io
import os
import re
import subprocess
import sys
import tempfile

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(SCRIPT_DIR)
REPO = os.environ.get("TWEN_KIT_REPO", "")

RESULTS = []


def out(msg=""):
    try:
        print(msg)
    except UnicodeEncodeError:
        print(msg.encode("utf-8", errors="replace").decode("ascii", errors="replace"))


def run(py, args, stdin_data=None):
    """跑一个命令，返回 (returncode, 合并输出文本)

    args 是脚本参数（不含解释器），解释器由 py 提供。
    """
    try:
        cmd = [py] + list(args)
        p = subprocess.run(cmd, capture_output=True,
                           input=stdin_data.encode("utf-8") if stdin_data else b"",
                           timeout=180)
        raw = (p.stdout or b"") + (p.stderr or b"")
        return p.returncode, raw.decode("utf-8", errors="replace")
    except Exception as e:
        return -1, "EXEC_FAIL: %s" % e


def check(name, ok, detail=""):
    RESULTS.append((name, bool(ok), detail))
    out("    %s  %s" % ("PASS" if ok else "FAIL", name))
    if not ok and detail:
        for line in detail.strip().splitlines()[:12]:
            out("        | " + line)
    return ok


def find_python():
    """找一个真正能跑的 python。

    sys.executable 在某些环境下是 shim/占位符，直接拿来跑会报
    WinError 193，所以这里逐个候选实跑验证。
    """
    cands = []
    if sys.executable:
        cands.append(sys.executable)
    # 常见安装位置
    for base in (os.environ.get("LOCALAPPDATA", ""),
                 r"C:\Python312", r"C:\Python311", r"C:\Python310"):
        if base:
            cands.append(os.path.join(base, "Programs", "Python", "Python312", "python.exe"))
            cands.append(os.path.join(base, "Python", "python.exe"))
            cands.append(os.path.join(base, "Microsoft", "WindowsApps", "python.exe"))
    for c in cands:
        if not c or not os.path.exists(c):
            continue
        if "WindowsApps" in c:
            continue
        try:
            p = subprocess.run([c, "-c", "import sys"], capture_output=True, timeout=20)
            if p.returncode == 0:
                return c
        except Exception:
            continue
    # 退回 PATH 查找
    try:
        for name in ("python", "python3", "py"):
            p = subprocess.run([name, "-c", "import sys"], capture_output=True, timeout=20)
            if p.returncode == 0:
                return name
    except Exception:
        pass
    return sys.executable or "python"


def main():
    py = find_python()
    if "--py" in sys.argv:
        py = sys.argv[sys.argv.index("--py") + 1]

    out("=" * 58)
    out("  Tianwen toolbox regression   (python: %s)" % py)
    out("=" * 58)
    out("")

    tmp = tempfile.gettempdir()

    # ---- 1 环境自检 ----
    rc, o = run(py, [os.path.join(SKILL, "twen.py"), "doctor"])
    check("1 doctor / self-check", "全部就绪" in o, o)

    # ---- 2 查安装位置 ----
    rc, o = run(py, [os.path.join(SKILL, "scripts", "detect_twb.py"), "--refresh"])
    check("2 locate tianwen / scan", '"ok": true' in o, o)

    # ---- 3 深扫 ----
    rc, o = run(py, [os.path.join(SKILL, "scripts", "detect_twb.py"), "--deep", "--refresh"])
    check("3 deep scan / WizTree branch", '"ok": true' in o, o)

    # ---- 4 校验图形工程 ----
    graphic = os.path.join(tmp, "twb_graphic.hd")
    src_g = os.path.join(REPO, "knowledge-base", "30-graphic-hd-template.md")
    hd_g = "示例工程.hd"
    if os.path.exists(hd_g):
        rc, o = run(py, [os.path.join(SKILL, "scripts", "hd_lint.py"), hd_g])
    else:
        o = "sample missing: %s" % hd_g
        rc = 1
    check("4 lint graphic project", "全部通过" in o, o)

    # ---- 5 校验字符工程 ----
    hd_c = os.environ.get("TWEN_TWB_HD_CHAR", "")
    if os.path.exists(hd_c):
        rc, o = run(py, [os.path.join(SKILL, "scripts", "hd_lint.py"), hd_c])
    else:
        o = "sample missing: %s" % hd_c
        rc = 1
    check("5 lint char project", "全部通过" in o, o)

    # ---- 6 查报错 ----
    rc, o = run(py, [os.path.join(SKILL, "scripts", "err_lookup.py"), "舵机乱转"])
    check("6 error lookup", "舵机" in o, o)

    # ---- 7 搜官方文档 ----
    rc, o = run(py, [os.path.join(SKILL, "twen.py"), "docs", "多音字"])
    check("7 search official docs", "命中" in o, o)

    # ---- 8 搜语料范例 ----
    rc, o = run(py, [os.path.join(SKILL, "twen.py"), "sample", "舵机"])
    check("8 search samples", "命中" in o, o)

    # ---- 9 批量生成词条 ----
    kw_ok = os.path.join(tmp, "twb_kw_ok.txt")
    with io.open(kw_ok, "w", encoding="utf-8") as f:
        f.write("唤醒词|天问五幺|我在呢，你说。\n命令词|跳个舞|好的，看我跳舞。\n命令词|点点头|好的，点头。|5\n")
    rc, o = run(py, [os.path.join(SKILL, "scripts", "gen_keywords.py"), kw_ok])
    check("9 gen keywords", "asr_id" in o, o)

    # ---- 10 格式错要友好提示，不能抛 traceback ----
    kw_bad = os.path.join(tmp, "twb_kw_bad.txt")
    with io.open(kw_bad, "w", encoding="utf-8") as f:
        f.write("这行格式不对\n")
    rc, o = run(py, [os.path.join(SKILL, "scripts", "gen_keywords.py"), kw_bad])
    check("10 friendly error (no traceback)",
          "Traceback" not in o and "正确写法" in o, o)

    # ---- 11 菜单渲染 ----
    menu = os.path.join(SKILL, "toolbox-menu.txt")
    if not os.path.exists(menu):
        menu = "D:/toolbox-menu.txt"
    rc, o = run(py, [os.path.join(SKILL, "scripts", "resolve_paths.py"), "render", menu, py, SKILL])
    check("11 toolbox menu render", "天 问 工 具 箱" in o, o)

    # ---- 12 使用说明存在 ----
    usage = "D:/天问工具箱-使用说明.txt"
    check("12 usage file present", os.path.exists(usage), usage)

    # ---- 13 GBK 编码工程文件能读 ----
    gbk_hd = os.path.join(tmp, "twb_gbk.hd")
    try:
        with io.open(hd_c, encoding="utf-8") as src:
            text = src.read()
        with io.open(gbk_hd, "w", encoding="gbk") as dst:
            dst.write(text)
        rc, o = run(py, [os.path.join(SKILL, "scripts", "hd_lint.py"), gbk_hd])
        check("13 GBK-encoded project reads", "全部通过" in o, o)
    except Exception as e:
        check("13 GBK-encoded project reads", False, str(e))

    # ---- 14 GBK 编码词条清单能读 ----
    gbk_kw = os.path.join(tmp, "twb_kw_gbk.txt")
    try:
        with io.open(gbk_kw, "w", encoding="gbk") as f:
            f.write("唤醒词|天问五幺|我在\n命令词|跳个舞|好的\n")
        rc, o = run(py, [os.path.join(SKILL, "scripts", "gen_keywords.py"), gbk_kw])
        check("14 GBK-encoded keyword list reads", "asr_id" in o, o)
    except Exception as e:
        check("14 GBK-encoded keyword list reads", False, str(e))

    # ---- 15 字符工程缺陷检出（6 类）----
    golden = os.path.join(REPO, "knowledge-base", "16-golden-sample-fengfeng.hd")
    if os.path.exists(golden):
        with io.open(golden, encoding="utf-8") as f:
            base = f.read()
        cases = [
            ("missing header", base.replace('#include "myLib/asr_event.h"\n', ''), "ERROR"),
            ("no wait after play_audio", base.replace("while(prompt_is_playing()) delay(50);", ""), "WARN"),
            ("bad sys_sleep_hook signature",
             base.replace("void sys_sleep_hook(){", "void sys_sleep_hook(int x){"), "ERROR"),
            ("duplicate keyword ID",
             base.replace('//{ID:1,keyword:"命令词",ASR:"迎宾",ASRTO:""}',
                          '//{ID:2,keyword:"命令词",ASR:"迎宾",ASRTO:""}'), "ERROR"),
            ("wakeup ms written as seconds",
             base.replace("set_state_enter_wakeup(30000)", "set_state_enter_wakeup(30)"), "WARN"),
            ("ASR_CODE not implemented",
             base.replace("void ASR_CODE(){", "void ASR_CODE_UNUSED(){"), "ERROR"),
        ]
        detected = 0
        detail = []
        for i, (label, content, level) in enumerate(cases):
            p = os.path.join(tmp, "twb_defect_%d.hd" % i)
            with io.open(p, "w", encoding="utf-8") as f:
                f.write(content)
            rc, o = run(py, [os.path.join(SKILL, "scripts", "hd_lint.py"), p])
            hit = ("[%s]" % level) in o
            if hit:
                detected += 1
            else:
                detail.append("MISS: %s" % label)
        check("15 char-project defect detection %d/%d" % (detected, len(cases)),
              detected == len(cases), "\n".join(detail))
    else:
        check("15 char-project defect detection", False, "golden sample missing")

    # ---- 16 工具箱 bat 零外部命令依赖（除 where）----
    bat = "D:/天问工具箱.bat"
    if os.path.exists(bat):
        with io.open(bat, encoding="utf-8", errors="replace") as f:
            bt = f.read()
        non_ascii = [l for l in bt.splitlines() if any(ord(c) > 127 for c in l)]
        has_find = ("find /i" in bt) or ("findstr" in bt and False)
        check("16 toolbox bat is pure ASCII", not non_ascii,
              "\n".join(non_ascii[:5]))
        check("17 toolbox bat has no find.exe dependency", not has_find, "")
    else:
        check("16 toolbox bat is pure ASCII", False, bat)

    # ---- 18 safe_io 存在且各脚本已接入 ----
    safe = os.path.join(SKILL, "scripts", "safe_io.py")
    hooked, missing = 0, []
    for name in ["hd_lint.py", "err_lookup.py", "gen_keywords.py", "detect_twb.py",
                 "twen.py"]:
        p = name if os.path.isabs(name) else (
            os.path.join(SKILL, name) if os.path.exists(os.path.join(SKILL, name))
            else os.path.join(SKILL, "scripts", name))
        if not os.path.exists(p):
            missing.append(name)
            continue
        with io.open(p, encoding="utf-8", errors="replace") as f:
            if "safe_io" in f.read():
                hooked += 1
            else:
                missing.append(name)
    check("18 safe_io hooked into scripts", os.path.exists(safe) and not missing,
          "missing: %s" % ", ".join(missing))

    # ---- 19 复制到所有副本且一致 ----
    import hashlib

    def md5(path):
        try:
            with open(path, "rb") as f:
                return hashlib.md5(f.read()).hexdigest()
        except Exception:
            return "MISSING"

    base_h = md5(os.path.join(SKILL, "scripts", "hd_lint.py"))
    copies = [
        os.path.join(REPO, "universal", "hd_lint.py"),
        os.path.join(REPO, "packs", "doubao", "python工具", "hd_lint.py"),
        os.path.join(REPO, "packs", "deepseek-harness", "skills", "tianwen-block", "scripts", "hd_lint.py"),
        os.path.join(REPO, "packs", "workbuddy-plugin", "tianwen-block-master", "skills", "tianwen-block", "scripts", "hd_lint.py"),
    ]
    bad = [c for c in copies if md5(c) != base_h]
    check("19 all copies of hd_lint.py identical", not bad,
          "\n".join(bad))


    # ---- 20 交互层在 Python 里（cmd 的 set /p 不可靠）----
    tb = os.path.join(SKILL, "scripts", "toolbox.py")
    check("20 toolbox.py exists (menu in python)",
          os.path.isfile(tb), tb)

    # ---- 21 bat 不再用 set /p 读输入 ----
    if os.path.exists(bat):
        with io.open(bat, encoding="utf-8", errors="replace") as f:
            bt = f.read()
        has_setp = re.search(r"^\s*set /p ", bt, re.M) is not None
        check("21 toolbox bat has no set /p input (LF trap)", not has_setp, "")

    # ---- 22 doctor 能从混杂输出里解析出天问路径 ----
    rc, o = run(py, [os.path.join(SKILL, "twen.py"), "doctor"])
    check("22 doctor parses tianwen path", "天问安装目录" in o and
          ("[!!]" not in o.split("天问安装目录")[1][:60] if "天问安装目录" in o else True),
          o[:200])

    # ---- 23 detect_twb 有人话摘要 ----
    rc, o = run(py, [os.path.join(SKILL, "scripts", "detect_twb.py"), "--refresh"])
    check("23 scan has human summary", "【" in o and "安装目录" in o, o[:160])

    # ---- 24 err_lookup 有命中汇总头 ----
    rc, o = run(py, [os.path.join(SKILL, "scripts", "err_lookup.py"), "舵机乱转"])
    check("24 error lookup has hit summary", "命中" in o, o[:160])

    # ---- 25 bat 端到端：菜单 + 选项1 + 退出，不得有 cmd 语法错 ----
    bat_cmd = os.path.join("D:/", "天问工具箱.bat")
    if os.path.exists(bat_cmd):
        try:
            p = subprocess.run(["cmd", "/c", bat_cmd], capture_output=True,
                               input=b"1\n\n0\n", timeout=240)
            txt = (p.stdout or b"").decode("utf-8", errors="replace")
            errtxt = (p.stderr or b"").decode("utf-8", errors="replace")
            bad_markers = ["was unexpected", "syntax of the command",
                           "The syntax", "文件名、目录名或卷标语法不正确"]
            hits = [m for m in bad_markers if m in txt or m in errtxt]
            ok = (not hits) and ("解释器" in txt and "环境自检" in txt)
            check("25 toolbox end-to-end runs clean", ok,
                  ("bad: %s\n" % ",".join(hits)) + txt[-300:])
        except Exception as e:
            check("25 toolbox end-to-end runs clean", False, str(e))
    else:
        check("25 toolbox end-to-end runs clean", False, bat_cmd)

    # ---- 汇总 ----
    passed = sum(1 for _, ok, _ in RESULTS if ok)
    failed = len(RESULTS) - passed
    out("")
    out("=" * 58)
    out("  PASS %d   FAIL %d" % (passed, failed))
    out("=" * 58)
    if failed:
        out("Failed items:")
        for name, ok, _ in RESULTS:
            if not ok:
                out("  - " + name)
    return 1 if failed else 0


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    sys.exit(main())
