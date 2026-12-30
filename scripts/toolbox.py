#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""toolbox.py — 天问工具箱的交互主体

为什么菜单不写在 bat 里？
  cmd 的交互层天生脆：
    - set /p 读到的行会带上管道里的 LF，%var% 一展开就把 if 语法打断
    - for /f 反引号会剥掉命令行首尾引号
    - 中文路径 + cmd 码页 = 乱码
    - set /p var=（等号后为空）根本不读输入
  所以：bat 只负责找到解释器，菜单、输入、所有分支都在这里，
  输入用 input()（会正确吃掉行尾 CRLF），输出走 safe_io（UTF-8）。
"""

import io
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(HERE)
sys.path.insert(0, HERE)
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

TWEN = os.path.join(SKILL, "twen.py")
SCRIPTS = HERE
PY = sys.executable or "python"

# 菜单文件：bat 同目录优先（用户本地可改），技能目录兜底
MENU_CANDIDATES = [
    os.path.join(SKILL, "toolbox-menu.txt"),
    os.path.join(SKILL, "天问工具箱-菜单.txt"),
]


def toolbox_dir():
    """工具箱所在目录（bat 同目录）。

    bat 通过环境变量 TWB_TOOLBOX_DIR 传过来 —— 这样用户把菜单/说明放在
    bat 旁边就能生效，改菜单不用进技能目录。
    """
    d = os.environ.get("TWB_TOOLBOX_DIR", "")
    if d and os.path.isdir(d):
        return d
    return os.path.dirname(SKILL)


def _find(names, prefer):
    """按目录顺序找文件。prefer 是该目录优先的文件名。

    约定：bat 同目录用中文名（用户看得见、改得动），
          技能目录用 ASCII 名（跨平台安全、AI 好引用），每个目录只留一份。
    """
    for d in (toolbox_dir(), SKILL):
        order = list(prefer.get(d, []))
        for name in order:
            p = os.path.join(d, name)
            if os.path.isfile(p):
                return p
    return None


def find_menu():
    return _find(
        ("天问工具箱-菜单.txt", "toolbox-menu.txt"),
        {toolbox_dir(): ("天问工具箱-菜单.txt", "toolbox-menu.txt"),
         SKILL: ("toolbox-menu.txt", "天问工具箱-菜单.txt")},
    )


def clear():
    try:
        os.system("cls" if os.name == "nt" else "clear")
    except Exception:
        print("\n" * 3)


def run(args, stdin_text=None):
    """跑一个子命令。stdin 给 DEVNULL，免得它把用户下一次输入偷走。"""
    try:
        p = subprocess.run(args, stdin=subprocess.DEVNULL,
                           capture_output=True)
        out = (p.stdout or b"").decode("utf-8", errors="replace")
        err = (p.stderr or b"").decode("utf-8", errors="replace")
        if err.strip():
            out += ("\n--- STDERR ---\n" + err if out.strip() else err)
        return p.returncode, out
    except Exception as e:
        return -1, u"[执行失败] %s: %s" % (type(e).__name__, e)


def show_menu():
    clear()
    p = find_menu()
    if p:
        try:
            text = io.open(p, encoding="utf-8").read()
        except Exception:
            text = ""
        text = text.replace("{{PYEXE}}", PY).replace("{{SKILL}}", SKILL)
        if text.strip():
            sys.stdout.write(text)
            if not text.endswith("\n"):
                sys.stdout.write("\n")
            sys.stdout.flush()
            return
    print(u"========== 天问工具箱 ==========")
    print(u"  解释器: %s" % PY)
    print(u"  技能目录: %s" % SKILL)
    print(u"  1. 环境自检        2. 查天问装在哪    3. 全盘深扫")
    print(u"  4. 校验 .hd 工程   5. 查报错怎么解决  6. 搜官方文档")
    print(u"  7. 搜语料范例      8. 批量生成词条   9. 打开使用说明")
    print(u" 10. 跑全功能自测    0. 退出")
    print(u"请输入数字后回车:")


def ask(prompt, allow_empty=False):
    """问一句。空回车返回 None（= 取消该操作）。"""
    try:
        v = input(prompt)
    except EOFError:
        return None
    except KeyboardInterrupt:
        print("")
        return None
    v = v.strip()
    if not v and not allow_empty:
        return None
    return v


def pause():
    try:
        input(u"\n按回车继续...")
    except (EOFError, KeyboardInterrupt):
        print("")


def find_usage():
    return _find(
        ("天问工具箱-使用说明.txt", "toolbox-usage.txt"),
        {toolbox_dir(): ("天问工具箱-使用说明.txt", "toolbox-usage.txt"),
         SKILL: ("toolbox-usage.txt", "天问工具箱-使用说明.txt")},
    )


def do_open_usage():
    p = find_usage()
    if not p:
        print(u"[!] 找不到使用说明文件")
        return
    try:
        os.startfile(p)
        print(u"已打开使用说明: %s" % p)
    except AttributeError:
        print(io.open(p, encoding="utf-8").read())
    except Exception as e:
        print(u"[!] 打开失败：%s" % e)
        print(u"    文件在: %s" % p)


def main():
    if not os.path.isfile(TWEN):
        print(u"[!] 找不到 twen.py：%s" % TWEN)
        print(u"    请先安装天问Block 技能包。")
        return 2
    while True:
        show_menu()
        try:
            choice = input("")
        except EOFError:
            print("")
            return 0
        except KeyboardInterrupt:
            print("")
            return 0
        choice = choice.strip()

        if choice == "0":
            return 0
        if choice == "1":
            rc, out = run([PY, TWEN, "doctor"])
            print(out.rstrip())
            pause()
        elif choice == "2":
            rc, out = run([PY, os.path.join(SCRIPTS, "detect_twb.py"), "--refresh"])
            print(out.rstrip())
            pause()
        elif choice == "3":
            print(u"全盘扫描可能要几十秒，装了 WizTree 会更快（会弹 UAC 授权框）。")
            rc, out = run([PY, os.path.join(SCRIPTS, "detect_twb.py"),
                           "--deep", "--refresh"])
            print(out.rstrip())
            pause()
        elif choice == "4":
            p = ask(u"把 .hd 文件拖进窗口（或输入完整路径）：")
            if p:
                rc, out = run([PY, os.path.join(SCRIPTS, "hd_lint.py"), p])
                print(out.rstrip())
                pause()
        elif choice == "5":
            k = ask(u"输入报错原文或你的现象（例如：舵机乱转）：")
            if k:
                rc, out = run([PY, os.path.join(SCRIPTS, "err_lookup.py"), k])
                print(out.rstrip())
                pause()
        elif choice == "6":
            k = ask(u"输入关键词（例如：多音字）：")
            if k:
                rc, out = run([PY, TWEN, "docs", k])
                print(out.rstrip())
                pause()
        elif choice == "7":
            k = ask(u"输入功能关键词（例如：舵机）：")
            if k:
                rc, out = run([PY, TWEN, "sample", k])
                print(out.rstrip())
                pause()
        elif choice == "8":
            p = ask(u"把词条清单 .txt 拖进窗口（或输入完整路径）：")
            if p:
                rc, out = run([PY, os.path.join(SCRIPTS, "gen_keywords.py"), p])
                print(out.rstrip())
                pause()
        elif choice == "9":
            do_open_usage()
            pause()
        elif choice == "10":
            script = os.path.join(SCRIPTS, "twb_regression.py")
            if not os.path.isfile(script):
                print(u"该全量回归脚本未随发布包提供（它针对旧的 universal/ 目录结构，已过期）。")
            else:
                rc, out = run([PY, script])
                print(out.rstrip())
            pause()
        elif choice == "":
            continue
        else:
            print(u"没有这个选项：%s（输入 0 退出）" % choice)
            pause()


if __name__ == "__main__":
    sys.exit(main())
