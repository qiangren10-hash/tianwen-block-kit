#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""resolve_paths.py — 给工具箱 bat 用的路径解析助手。

bat 里查中文文件名很脆弱（cmd 的编码/引号/特殊字符坑多），
所以把"找菜单文件/找使用说明"这类事交给 Python 做，bat 只取纯 ASCII 输出。

用法：
  python resolve_paths.py menu    <技能目录>   # 打印菜单文件绝对路径（找不到输出空行）
  python resolve_paths.py usage   <技能目录>   # 打印使用说明绝对路径
  python resolve_paths.py render  <菜单文件> <解释器路径> <技能目录>
                                            # 渲染菜单到 stdout（替换占位符）
"""
import glob
import os
import sys
import io
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

MENU_HINT = "菜单"      # 天问工具箱-菜单.txt
USAGE_HINT = "说明"     # 天问工具箱-使用说明.txt
BRAND = "天问工具箱"    # 优先匹配这个前缀，避开目录里其它中文 txt


def _pick(folder, hint, exclude_hints=()):
    """在 folder 里挑最合适的文件。优先"天问工具箱+hint"这种精确名。"""
    if not folder or not os.path.isdir(folder):
        return ""
    exact, loose = [], []
    for p in glob.glob(os.path.join(folder, "*")):
        if not os.path.isfile(p):
            continue
        base = os.path.basename(p)
        if not base.lower().endswith(".txt"):
            continue
        if any(h in base for h in exclude_hints):
            continue
        if hint in base:
            (exact if BRAND in base else loose).append(p)
    cands = exact or loose
    if not cands:
        return ""
    cands.sort(key=lambda p: (len(os.path.basename(p)), p))
    return os.path.abspath(cands[0])


def cmd_menu(folders):
    for f in folders:
        p = _pick(f, MENU_HINT)
        if p:
            return p
    for f in folders:
        p = _pick(f, "menu", exclude_hints=(USAGE_HINT,))
        if p:
            return p
    return ""


def cmd_usage(folders):
    for f in folders:
        p = _pick(f, USAGE_HINT)
        if p:
            return p
    for f in folders:
        p = _pick(f, "usage", exclude_hints=(MENU_HINT,))
        if p:
            return p
    return ""

def cmd_render(menu_path, pyexe, skill):
    if not menu_path or not os.path.isfile(menu_path):
        return 1
    try:
        text = io.open(menu_path, encoding="utf-8").read()
    except Exception:
        return 1
    text = text.replace("{{PYEXE}}", pyexe or "").replace("{{SKILL}}", skill or "")
    out = sys.stdout
    try:
        out.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    out.write(text)
    out.flush()
    return 0


def cmd_show(folders, pyexe, skill):
    """一步到位：自己找菜单 -> 渲染 -> 直接写 stdout。

    bat 不需要知道任何路径，因此不会碰到中文路径 + cmd 码页的双重坑。
    """
    menu = cmd_menu(folders)
    if not menu:
        out = sys.stdout
        try:
            out.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
        out.write("Tianwen Toolbox\n")
        out.write("  1. doctor        2. locate tianwen    3. deep scan\n")
        out.write("  4. lint .hd      5. error lookup      6. docs\n")
        out.write("  7. samples       8. gen keywords      9. help    0. exit\n")
        out.flush()
        return 0
    return cmd_render(menu, pyexe, skill)


def cmd_openusage(folders):
    """自己找使用说明并用系统默认程序打开（记事本）。"""
    p = cmd_usage(folders)
    if not p:
        print("[!] 找不到使用说明文件（toolbox-usage.txt / 天问工具箱-使用说明.txt）")
        return 1
    try:
        os.startfile(p)          # Windows: 用默认程序打开 .txt
    except AttributeError:
        # 非 Windows：退而求其次，直接把内容打出来
        try:
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
        sys.stdout.write(io.open(p, encoding="utf-8").read())
        return 0
    except Exception as e:
        print("[!] 打开失败：%s" % e)
        print("    使用说明在: %s" % p)
        return 1
    print("已打开使用说明: %s" % p)
    return 0

def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    cmd = sys.argv[1]
    if cmd == "menu":
        print(cmd_menu(sys.argv[2:]))
    elif cmd == "usage":
        print(cmd_usage(sys.argv[2:]))
    elif cmd == "render":
        if len(sys.argv) < 5:
            return 2
        return cmd_render(sys.argv[2], sys.argv[3], sys.argv[4])
    elif cmd == "show":
        # show <pyexe> <skill_dir> [extra_folder...]
        # 菜单搜索顺序：extra_folder（bat 同目录，用户本地） -> skill_dir（随包兜底）
        pyexe = sys.argv[2] if len(sys.argv) > 2 else ""
        skill = sys.argv[3] if len(sys.argv) > 3 else ""
        folders = sys.argv[4:] + ([skill] if skill else [])
        return cmd_show(folders, pyexe, skill)
    elif cmd == "openusage":
        # openusage <folder...> —— 自己找说明并用默认程序打开
        return cmd_openusage(sys.argv[2:])
    else:
        print(__doc__)
        return 2
    return 0

if __name__ == "__main__":
    sys.exit(main())
