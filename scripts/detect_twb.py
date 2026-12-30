#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""detect_twb.py — 天问Block 安装位置扫描器（零依赖）。

SKILL.md「路径解析」的可执行实现。两级扫描：
  浅扫（秒级）：环境变量 → 常见位置 → 运行进程 → PATH → 各盘≤2层
  深扫（分钟级）：全盘递归搜 board_config.json（跳过系统目录），浅扫失败自动触发

扫到即永久注册：setx TIANWEN_HOME <路径>（用户级环境变量，重开终端/会话都在，
换盘重装后重跑一次即可）。结果缓存到技能根目录 .twb_home.json。

用法：
  python detect_twb.py            # 浅扫；失败自动深扫
  python detect_twb.py --deep     # 直接深扫
  python detect_twb.py --refresh  # 忽略缓存强制重扫

WizTree 加速（可选）：本机装有 WizTree 时（C://Program Files\WizTree\ 等），
深扫前先走 WizTree MFT 导出（全盘秒级），失败再退回 BFS。
注意：WizTree 读 MFT 需管理员权限，首次触发会弹 UAC 授权框，拒绝则自动回退 BFS。
"""
import json
import os
import shutil
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

MARK = "board_config.json"
SKIP_DIRS = {"windows", "$recycle.bin", "system volume information", "programdata",
             "node_modules", ".git", "appdata"}
TIME_BUDGET = 90  # 深扫秒数上限

def valid(d):
    return os.path.isfile(d + MARK)

def probe_env():
    for k in ("TIANWEN_HOME", "TWB_HOME"):
        d = os.environ.get(k)
        if d and valid(d):
            return d, "env:" + k
    return None, None

def probe_common():
    cands = [r"C:\twenblock", r"D:\twenblock", r"E:\twenblock", r"F:\twenblock",
             r"C:\Program Files\twenblock", r"C:\Program Files (x86)\twenblock",
             r"C:\Program Files (x86)\天问Block", r"D:\软件\twenblock", r"D:\软件\天问Block",
             r"D:\程序\twenblock", r"D:\应用软件\twenblock"]
    home = os.environ.get("USERPROFILE", "")
    for h in {home, os.path.expanduser("~")}:
        if h:
            cands += [os.path.join(h, "twenblock"), os.path.join(h, "Desktop", "twenblock")]
    for d in cands:
        if valid(d):
            return d, "common"
    return None, None

def probe_process():
    try:
        out = subprocess.run(
            ["powershell", "-NoProfile", "-Command",
             "(Get-Process twenblock -ErrorAction SilentlyContinue | Select-Object -First 1).Path"],
            capture_output=True, text=True, encoding="gbk", errors="ignore", timeout=15).stdout.strip()
        if out and os.path.isfile(out):
            d = os.path.dirname(out)
            if valid(d):
                return d, "process"
    except Exception:
        pass
    return None, None

def probe_path():
    exe = shutil.which("twenblock.exe")
    if exe and valid(os.path.dirname(exe)):
        return os.path.dirname(exe), "path"
    return None, None

def probe_shallow():
    drives = [d + ":/" for d in "CDEFGH" if os.path.exists(d + ":/")]
    for drv in drives:
        for name in ("twenblock", "天问Block", "TianWenBlock"):
            if valid(drv + name + "/"):
                return drv + name + "/", "shallow"
        for sub in ("Program Files", "Program Files (x86)", "软件", "soft", "tools",
                    "程序", "应用软件", "Downloads", "Desktop"):
            base = drv + sub + "/"
            if not os.path.isdir(base):
                continue
            try:
                for e in os.scandir(base):
                    if e.is_dir() and valid(e.path):
                        return e.path, "shallow"
            except OSError:
                pass
    return None, None

WIZTREE_CANDIDATES = [
    r"C://Program Files//WizTree//WizTree64.exe",
    r"C://Program Files//WizTree//WizTree.exe",
    r"D://Program Files//WizTree//WizTree64.exe",
    r"D://WizTree//WizTree64.exe",
]

def locate_wiztree():
    for p in WIZTREE_CANDIDATES:
        if os.path.isfile(p):
            return p
    exe = shutil.which("WizTree64.exe") or shutil.which("WizTree.exe")
    return exe

def probe_wiztree(timeout=120):
    """用 WizTree MFT 导出全盘文件清单（秒级），从中找天问安装目录。失败返回 None。"""
    exe = locate_wiztree()
    if not exe:
        return None, None
    tmp = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "_wt_export")
    os.makedirs(tmp, exist_ok=True)
    for drv in [d + ":/" for d in "CDEFGH" if os.path.exists(d + ":/")]:
        csv = os.path.join(tmp, drv[0] + ".csv")
        try:
            if os.path.isfile(csv):
                os.remove(csv)
            subprocess.run([exe, drv, "/export=" + csv, "/admin=1", "/exportfolders=1",
                            "/exportfiles=1", "/silent=1"],
                           capture_output=True, text=True, encoding="gbk", errors="ignore",
                           timeout=timeout)
            if not os.path.isfile(csv):
                continue
            with open(csv, encoding="utf-8", errors="ignore") as f:
                cfg_hit, exe_hit = None, set()
                for line in f:
                    low = line.lower()
                    if "twenblock" not in low and "\u5929\u95ee" not in low:
                        continue
                    path = line.split(",")[0].strip('"').replace("\\", "/")
                    if path.endswith("board_config.json"):
                        cfg_hit = path
                    if path.endswith("twenblock.exe"):
                        exe_hit.add(path[:path.rfind("/") + 1])
                if cfg_hit:
                    d = cfg_hit[:cfg_hit.rfind("/") + 1]
                    if valid(d) or (d.lower() in {x.lower() for x in exe_hit}):
                        return d, "wiztree-mft"
        except Exception:
            continue
    return None, None

def deep_scan():
    """全盘目录级 BFS 搜 board_config.json+twenblock.exe（只走目录不列文件，快）。"""
    from collections import deque
    drives = [d + ":/" for d in "CDEFGH" if os.path.exists(d + ":/")]
    deadline = time.time() + TIME_BUDGET
    for drv in drives:
        if time.time() > deadline:
            break
        q = deque([drv])
        while q:
            if time.time() > deadline:
                print("  深扫时间预算用尽", file=sys.stderr)
                return None, None
            d = q.popleft()
            try:
                entries = list(os.scandir(d))
            except OSError:
                continue
            # 命中判定：目录名含 twenblock/天问 且有 board_config.json；或目录里同时有两者
            has_mark = os.path.isfile(d + MARK)
            has_exe = os.path.isfile(d + "twenblock.exe")
            name_hit = any(k in d.lower() for k in ("twenblock", "天问"))
            if has_mark and (has_exe or name_hit):
                return d, "deep-scan"
            for e in entries:
                if e.is_dir(follow_symlinks=False) and e.name.lower() not in SKIP_DIRS:
                    ep = e.path if e.path.endswith("/") else e.path + "/"
                    q.append(ep)
    return None, None

def register(twb):
    """永久注册用户级环境变量 TIANWEN_HOME，跨会话不丢。"""
    try:
        subprocess.run(["setx", "TIANWEN_HOME", twb], capture_output=True, text=True, encoding="gbk", errors="ignore", timeout=15)
        os.environ["TIANWEN_HOME"] = twb
        return True
    except Exception:
        return False

def read_meta(twb):
    meta = {"version": None, "board": None}
    try:
        vj = os.path.join(twb, "version.json")
        if os.path.isfile(vj):
            meta["version"] = json.load(open(vj, encoding="utf-8")).get("version")
    except Exception:
        pass
    try:
        bj = os.path.join(twb, "board_config.json")
        if os.path.isfile(bj):
            cfg = json.load(open(bj, encoding="utf-8"))
            meta["board"] = cfg.get("board") or cfg.get("current") or cfg.get("edittype")
    except Exception:
        pass
    return meta

SOURCE_CN = {
    "common": "常规安装目录",
    "process": "正在运行的进程",
    "path": "系统 PATH",
    "shallow": "常规目录浅扫",
    "wiztree-mft": "WizTree 加速扫描（最快）",
    "deep-scan": "全盘深扫（最慢但最全）",
    "env": "环境变量 TWB_HOME",
}


def human_summary(out):
    """给人看的摘要——小白不该只看到一行 JSON"""
    if not out.get("ok"):
        print("【没找到】天问Block 的安装目录")
        print("  原因: %s" % out.get("reason", "未知"))
        print("  下一步: %s" % out.get("ask", "把桌面图标的路径发给 AI"))
        return
    print("【找到了】天问Block 安装目录: %s" % out.get("twb"))
    print("  查找方式: %s" % SOURCE_CN.get(out.get("source"), out.get("source")))
    if out.get("version"):
        print("  版本: %s" % out["version"])
    if out.get("board"):
        print("  主板: %s" % out["board"])
    print("  永久注册: %s" % ("已注册（以后不用再找）" if out.get("env_registered") else "未注册"))
    if out.get("cached"):
        print("  （这是上次的结果，加 --refresh 可强制重新扫描）")
    print()


def emit(out, quiet=False):
    if not quiet:
        human_summary(out)
    print("--- JSON ---")
    print(json.dumps(out, ensure_ascii=False))


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    cache = os.path.join(os.path.dirname(here), ".twb_home.json")
    if not os.path.isdir(os.path.dirname(cache)):
        cache = os.path.join(here, ".twb_home.json")
    quiet = "--quiet" in sys.argv
    deep_only = "--deep" in sys.argv
    if "--refresh" not in sys.argv and not deep_only and os.path.isfile(cache):
        try:
            c = json.load(open(cache, encoding="utf-8"))
            if c.get("twb") and valid(c["twb"]):
                c["cached"] = True
                emit(c, quiet)
                return 0
        except Exception:
            pass
    result, src = None, None
    if not deep_only:
        for fn in (probe_env, probe_common, probe_process, probe_path, probe_shallow):
            result, src = fn()
            if result:
                break
    if not result:
        print("  浅扫未命中，尝试 WizTree MFT 加速扫描（装有 WizTree 时秒级；会弹 UAC 授权框，拒绝则自动回退）…", file=sys.stderr)
        result, src = probe_wiztree()
    if not result:
        print("  WizTree 不可用或未命中，回退全盘 BFS 深扫（最长 %d 秒）…" % TIME_BUDGET, file=sys.stderr)
        result, src = deep_scan()
    if result:
        registered = register(result)
        meta = read_meta(result)
        out = {"ok": True, "twb": result, "source": src, "env_registered": registered,
               "time": time.strftime("%Y-%m-%d %H:%M:%S"), **meta}
        try:
            json.dump(out, open(cache, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        except Exception:
            pass
        emit(out, quiet)
        return 0
    out = {"ok": False, "reason": "浅扫+深扫均未找到天问Block安装目录",
           "ask": "天问Block 装在哪个盘？右键桌面图标→打开文件所在位置，把路径发我（发我后我会永久注册，下次不再问）"}
    emit(out, quiet)
    return 1

if __name__ == "__main__":
    sys.exit(main())
