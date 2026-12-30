#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""safe_io.py — 统一的终端输出编码兜底。

Windows 的 cmd 在不同环境下 stdout 编码不一样：简体中文系统是 GBK，
英文版系统是 cp437/cp1252，chcp 65001 后又变成 UTF-8。
Python 3.6+ 在非 UTF-8 环境下打印中文或路径里的中文/特殊字符会抛
UnicodeEncodeError 直接崩掉——用户看到的就是"程序闪退"。

这里统一处理：
  1. 优先把 stdout/stderr 换成 UTF-8（errors="replace" 保证永不因编码崩）
  2. 兜底再套一层：万一 reconfigure 不可用，改用 errors="replace" 的包装流
  3. 提供 safe_print()，任何异常都不允许打断业务流程

用法（每个脚本入口最前面调用一次）：
    import safe_io
    safe_io.setup()
"""
import io
import os
import sys


def _safe_reconfigure(stream, errors="replace"):
    """把流切到 UTF-8 + errors 兜底。"""
    if stream is None:
        return None
    try:
        stream.reconfigure(encoding="utf-8", errors=errors)
        return stream
    except Exception:
        pass
    try:
        buf = getattr(stream, "buffer", None)
        if buf is not None:
            new = io.TextIOWrapper(buf, encoding="utf-8", errors=errors, line_buffering=True)
            return new
    except Exception:
        pass
    return stream


def setup():
    """初始化安全输出环境。返回 True 表示已切到 UTF-8。"""
    ok = False
    try:
        if hasattr(sys.stdout, "reconfigure"):
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
            ok = True
        if hasattr(sys.stderr, "reconfigure"):
            sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    if not ok:
        try:
            sys.stdout = _safe_reconfigure(sys.stdout)
            sys.stderr = _safe_reconfigure(sys.stderr)
        except Exception:
            pass
    # 控制台代码页尽量切 UTF-8（失败无所谓，输出已经是 UTF-8 字节流）
    if os.name == "nt":
        try:
            import ctypes
            ctypes.windll.kernel32.SetConsoleOutputCP(65001)
            ctypes.windll.kernel32.SetConsoleCP(65001)
        except Exception:
            pass
    return ok


def safe_print(*args, **kwargs):
    """永远不会因编码问题抛异常的 print。"""
    try:
        print(*args, **kwargs)
    except UnicodeEncodeError:
        try:
            msg = " ".join(str(a) for a in args)
            enc = getattr(sys.stdout, "encoding", None) or "utf-8"
            sys.stdout.write(msg.encode(enc, errors="replace").decode(enc, errors="replace") + "\n")
        except Exception:
            pass
    except Exception:
        pass


if __name__ == "__main__":
    setup()
    safe_print("safe_io 自检：中文输出正常 ✓")
    safe_print("路径测试：示例工程.hd")
