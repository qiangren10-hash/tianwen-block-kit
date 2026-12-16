#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
天问Block知识包更新检查（国内镜像版）
用法:
    python check-update.py            # 自动读本目录旁的 VERSION
    python check-update.py --current 1.0.0
"""
import json
import os
import sys
import urllib.request

REPO = "qiangren10-hash/tianwen-block-kit"
BRANCH = "main"
RAW_PATH = "packs/update/version.json"
TIMEOUT = 10

# 优先级从上到下，第一个成功即用（2026-12 实测 gh-proxy.com 可用）
RAW_MIRRORS = [
    ("gh-proxy.com",  "https://gh-proxy.com/https://raw.githubusercontent.com/{repo}/{branch}/{path}"),
    ("jsDelivr",      "https://cdn.jsdelivr.net/gh/{repo}@{branch}/{path}"),
    ("ghfast.top",    "https://ghfast.top/https://raw.githubusercontent.com/{repo}/{branch}/{path}"),
    ("ghproxy.net",   "https://ghproxy.net/https://raw.githubusercontent.com/{repo}/{branch}/{path}"),
    ("raw直连(需代理)", "https://raw.githubusercontent.com/{repo}/{branch}/{path}"),
]
ZIP_MIRROR_PREFIXES = ["https://gh-proxy.com/", "https://ghfast.top/", "https://ghproxy.net/"]


def fetch_remote_version():
    for name, tpl in RAW_MIRRORS:
        url = tpl.format(repo=REPO, branch=BRANCH, path=RAW_PATH)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "tianwen-block-kit-updater"})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                data = json.loads(r.read().decode("utf-8"))
            return data, name
        except Exception:
            continue
    return None, None


def parse_ver(s):
    try:
        return tuple(int(x) for x in s.strip().split("."))
    except Exception:
        return (0, 0, 0)


def main():
    current = None
    if "--current" in sys.argv:
        current = sys.argv[sys.argv.index("--current") + 1]
    else:
        vfile = os.path.join(os.path.dirname(os.path.abspath(__file__)), os.pardir, "VERSION")
        if os.path.exists(vfile):
            with open(vfile, "r", encoding="utf-8") as f:
                current = f.read().strip()

    remote, via = fetch_remote_version()
    if remote is None:
        print("[更新检查] 所有镜像都连不上（网络受限？）。可手动查看：")
        print("  https://gh-proxy.com/https://github.com/%s/blob/%s/%s" % (REPO, BRANCH, RAW_PATH))
        sys.exit(1)

    latest = remote.get("version", "?")
    print("[更新检查] 当前版本: %s" % (current or "未知"))
    print("[更新检查] 最新版本: %s   (镜像源: %s)" % (latest, via))
    for n in remote.get("notes", []):
        print("  - " + n)

    if current and parse_ver(latest) > parse_ver(current):
        print("\n>>> 有新版本！更新方式：")
        for p in ZIP_MIRROR_PREFIXES:
            print("  下载: %shttps://github.com/%s/archive/refs/heads/%s.zip" % (p, REPO, BRANCH))
        print("  下载后用 packs/ 里对应平台的包覆盖旧版（各包 README 有覆盖步骤）。")
        sys.exit(2)
    print("\n已是最新版本。")


if __name__ == "__main__":
    main()
