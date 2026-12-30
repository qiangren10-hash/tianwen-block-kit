#!/usr/bin/env python3
"""天问 MCP 接口发现器 —— 内置在本工具包里，自动寻找官方 MCP 接口的位置。

解决什么问题：天问官方 MCP 服务地址可能变化，且不同电脑的安装目录不同。
本模块让工具包自己去找接口在哪，而不是把地址写死在代码里。

发现顺序（优先级从高到低）：
  1. 环境变量 TIANWEN_HOME 指向的天问安装目录里的 mcp.json
  2. 常见安装路径（Windows: C:\\twenblock 等；Linux/Mac: ~/.twenblock 等）的 mcp.json
  3. 内置已知默认地址（兜底，永远可用）

被 server.py / tianwen_mcp_client.py 调用，也可单独运行查看。

用法：
  python find_mcp.py              # 列出发现的接口
  python find_mcp.py --probe      # 带连通性探测
  python find_mcp.py --json       # JSON 输出（供其它程序解析）
"""
import json
import os
import sys
import urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

# 内置默认地址（兜底）
DEFAULT_SERVERS = {
    "tianwen": {
        "aliases": ["mtoken-tools", "tianwen-mtoken", "MTOKEN-MCP"],
        "url": "http://zs.haohaodada.com/project/MTOKEN/mcp",
        "transport": "sse",
    },
    "stc": {
        "aliases": ["stc-manual"],
        "url": "https://help.stcaimcu.com/mcp",
        "transport": "streamable",
    },
}


def candidate_config_paths():
    """生成可能存放 mcp.json 的路径列表。"""
    paths = []
    env_home = os.environ.get("TIANWEN_HOME")
    if env_home:
        paths += [os.path.join(env_home, "mcp.json"),
                  os.path.join(env_home, "twen", "mcp.json")]
    if sys.platform == "win32":
        uname = os.environ.get("USERNAME", "")
        roots = [
            "C:\\twenblock",
            os.path.join(os.environ.get("ProgramFiles", "C:\\Program Files"), "twenblock"),
            os.path.join("C:\\Users", uname, "AppData", "Local", "twenblock"),
            os.path.join("C:\\Users", uname, "AppData", "Roaming", "twenblock"),
        ]
        for root in roots:
            paths += [os.path.join(root, "mcp.json"),
                      os.path.join(root, "twen", "mcp.json")]
    else:
        paths += [
            os.path.expanduser("~/.twenblock/mcp.json"),
            os.path.expanduser("~/.config/twenblock/mcp.json"),
            "/opt/twenblock/mcp.json",
        ]
    seen, out = set(), []
    for p in paths:
        ap = os.path.abspath(p)
        if ap not in seen:
            seen.add(ap)
            out.append(p)
    return out


def read_local_servers():
    """读取本机所有 mcp.json 里的服务定义。返回 (servers字典, 找到的文件列表)。"""
    servers, found = {}, []
    for p in candidate_config_paths():
        if not os.path.isfile(p):
            continue
        try:
            with open(p, encoding="utf-8") as f:
                data = json.load(f)
        except Exception:
            continue
        found.append(p)
        for name, cfg in (data.get("mcpServers") or {}).items():
            url = cfg.get("url")
            if not url:
                continue
            servers[name] = {
                "url": url,
                "transport": cfg.get("type", "sse"),
                "source": p,
            }
    return servers, found


def resolve():
    """返回统一接口字典：{"tianwen": {...}, "stc": {...}}。
    优先用本机 mcp.json 的配置，找不到则回退内置默认地址。"""
    local, _ = read_local_servers()
    out = {}
    for alias, default in DEFAULT_SERVERS.items():
        chosen = None
        for name in default["aliases"]:
            if name in local:
                chosen = local[name]
                break
        out[alias] = chosen if chosen else {
            "url": default["url"],
            "transport": default["transport"],
            "source": "builtin-default",
        }
    return out


def probe(url, transport):
    """轻量探测接口是否可达（只建连，不握手）。"""
    try:
        if transport == "sse":
            req = urllib.request.Request(url, headers={"Accept": "text/event-stream"})
        else:
            req = urllib.request.Request(url, method="HEAD")
        with urllib.request.urlopen(req, timeout=8):
            return True
    except Exception:
        # SSE 会保持长连接导致超时，能收到响应头即视为可达
        return False


def main():
    args = sys.argv[1:]
    do_probe = "--probe" in args
    as_json = "--json" in args
    resolved = resolve()
    if as_json:
        print(json.dumps(resolved, ensure_ascii=False, indent=2))
        return
    _, found = read_local_servers()
    print("天问 MCP 接口发现结果")
    print("=" * 60)
    if found:
        print("本机找到的配置:")
        for p in found:
            print("  -", p)
    else:
        print("本机未找到 mcp.json，使用内置默认地址。")
    print()
    for alias, cfg in resolved.items():
        line = f"[{alias}] {cfg['url']}\n       传输: {cfg['transport']}  来源: {cfg['source']}"
        if do_probe:
            line += f"  可达: {'是' if probe(cfg['url'], cfg['transport']) else '否'}"
        print(line)
    print()
    print("提示：设置环境变量 TIANWEN_HOME 指向天问安装目录可自定义搜索位置。")


if __name__ == "__main__":
    main()
