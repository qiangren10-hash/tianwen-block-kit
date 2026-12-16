#!/usr/bin/env python3
"""天问Block 通用命令行工具（零第三方依赖，仅需 Python 3.8+）。

无需安装 MCP SDK，直接调用天问官方 MCP 服务 + 处理 .hd 工程。

用法：
  python cli.py tools
  python cli.py example-list stc8
  python cli.py example-search LED stc8
  python cli.py example-get stc8 "3-2.语音控制板载LED"
  python cli.py manual-sections stc8
  python cli.py manual-get stc8 full
  python cli.py manual-search "PWM 分频" stc8
  python cli.py lib-search "ssd1306 oled"
  python cli.py stc-files
  python cli.py stc-chapters STC8H-20260611.md
  python cli.py stc-query STC8H-20260611.md "23.2.4 ADC时序控制寄存器"
  python cli.py stc-forum "PWM,定时器"
  python cli.py hd-list <工程.hd>
  python cli.py hd-validate <工程.hd>
  python cli.py hd-set <工程.hd> <字段> <新值> [输出.hd]
"""
import json
import sys
from tianwen_mcp_client import get_client, text_of


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    cmd = sys.argv[1]
    args = sys.argv[2:]

    if cmd == "tools":
        for alias in ("tianwen", "stc"):
            print("=" * 50, "\n服务:", alias)
            try:
                c = get_client(alias)
                r = c.list_tools()
                for t in r.get("result", {}).get("tools", []):
                    print("  -", t["name"], "::", (t.get("description") or "")[:80])
            except Exception as e:
                print("  连接失败:", e)
        return

    if cmd in ("hd-list", "hd-validate", "hd-set"):
        import subprocess, os
        hdtool = os.path.join(os.path.dirname(os.path.abspath(__file__)), "hd_tool.py")
        mapping = {"hd-list": "list", "hd-validate": "validate", "hd-set": "set-field"}
        subprocess.run([sys.executable, hdtool, mapping[cmd]] + args)
        return

    # 远程工具调用
    mtoken_map = {
        "example-list": ("tianwen", "example_list", ["chip"]),
        "example-search": ("tianwen", "example_search", ["query", "chip"]),
        "example-get": ("tianwen", "example_get", ["chip", "file"]),
        "manual-sections": ("tianwen", "manual_list_sections", ["chip"]),
        "manual-get": ("tianwen", "manual_get_section", ["chip", "section"]),
        "manual-search": ("tianwen", "manual_search_content", ["query", "chip"]),
        "lib-search": ("tianwen", "arduino_search_libraries", ["query"]),
        "lib-files": ("tianwen", "arduino_list_files", ["owner", "repo"]),
        "lib-get": ("tianwen", "arduino_get_file", ["owner", "repo", "path"]),
        "lib-code": ("tianwen", "arduino_search_code", ["owner", "repo", "keyword"]),
    }
    stc_map = {
        "stc-files": ("stc", "list_files", []),
        "stc-chapters": ("stc", "list_chapters", ["filename"]),
        "stc-query": ("stc", "query_section", ["filename", "title"]),
        "stc-keyword": ("stc", "search_keyword", ["filename", "chapter", "keyword"]),
        "stc-forum": ("stc", "search_forum", ["keywords"]),
        "stc-post": ("stc", "read_forum_post", ["tid"]),
    }
    table = {**mtoken_map, **stc_map}
    if cmd not in table:
        print("未知命令:", cmd)
        print(__doc__)
        return
    alias, tool, keys = table[cmd]
    if len(args) < len(keys):
        print(f"用法: python cli.py {cmd} " + " ".join("<" + k + ">" for k in keys))
        return
    payload = dict(zip(keys, args[:len(keys)]))
    try:
        c = get_client(alias)
        r = c.call_tool(tool, payload)
        if isinstance(r, dict) and "error" in r:
            print("错误:", r["error"])
        else:
            print(text_of(r))
    except Exception as e:
        print("调用失败:", e)


if __name__ == "__main__":
    main()
