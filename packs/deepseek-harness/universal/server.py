#!/usr/bin/env python3
"""天问Block 通用 MCP Server (stdio)。

把天问官方两个 MCP 服务（MTOKEN-MCP 范例/手册/库、STC 数据手册）
共 16 个工具，加上本地 .hd 图形工程工具，统一封装为一个标准 MCP Server。
任何支持 MCP 的客户端（Claude Desktop / Cline / Cursor / WorkBuddy / 豆包 / dsh）均可接入。

传输：stdio（本地子进程）。依赖：mcp>=1.0（FastMCP）。

安装：
    pip install -r requirements.txt
配置（以 Claude Desktop 为例，claude_desktop_config.json）：
    {
      "mcpServers": {
        "tianwen": {
          "command": "python",
          "args": ["<本目录>/server.py"]
        }
      }
    }
"""
import json
import os
import sys
import threading
import queue
import time
import urllib.request
import urllib.error
from typing import Any

try:
    from mcp.server.fastmcp import FastMCP
except ImportError:
    sys.stderr.write(
        "缺少依赖 mcp，请先运行: pip install -r requirements.txt\n"
    )
    raise

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

# 内置"寻找 MCP 接口"：优先读本机天问 mcp.json，找不到才用兜底地址
try:
    from find_mcp import resolve as _resolve_mcp
    _mcp_urls = _resolve_mcp()
    MTOKEN_URL = _mcp_urls["tianwen"]["url"]
    STC_URL = _mcp_urls["stc"]["url"]
except Exception:
    MTOKEN_URL = "http://zs.haohaodada.com/project/MTOKEN/mcp"
    STC_URL = "https://help.stcaimcu.com/mcp"

mcp = FastMCP("tianwen-block")


# ---------- 底层：轻量 MCP 客户端（复用自 tianwen_mcp_client.py） ----------
class BaseClient:
    def __init__(self, url):
        self.url = url
        self.msgq = queue.Queue()
        self._id = 0

    def _nid(self):
        self._id += 1
        return self._id

    def initialize(self):
        rid = self._nid()
        self._send({"jsonrpc": "2.0", "id": rid, "method": "initialize", "params": {
            "protocolVersion": "2024-11-05", "capabilities": {},
            "clientInfo": {"name": "tianwen-block-kit", "version": "1.0"}}})
        return self._wait(rid)

    def notify_ready(self):
        self._send({"jsonrpc": "2.0", "method": "notifications/initialized", "params": {}})

    def call(self, name, arguments):
        rid = self._nid()
        self._send({"jsonrpc": "2.0", "id": rid, "method": "tools/call",
                    "params": {"name": name, "arguments": arguments}})
        return self._wait(rid, timeout=60)

    def _result_text(self, resp):
        if not resp or "error" in resp:
            return json.dumps(resp, ensure_ascii=False) if resp else "无响应"
        try:
            return "".join(x.get("text", "") for x in resp["result"]["content"])
        except Exception:
            return json.dumps(resp, ensure_ascii=False)

    def _wait(self, rid, timeout=60):
        end = time.time() + timeout
        while time.time() < end:
            try:
                m = self.msgq.get(timeout=0.5)
            except queue.Empty:
                continue
            if m.get("id") == rid:
                return m
            if "_error" in m:
                return {"error": m["_error"]}
        return {"error": "调用超时"}


class StreamableClient(BaseClient):
    def __init__(self, url):
        super().__init__(url)
        self.session = None

    def _send(self, payload):
        headers = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream"}
        if self.session:
            headers["Mcp-Session-Id"] = self.session
        req = urllib.request.Request(self.url, data=json.dumps(payload).encode(), headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                sid = r.headers.get("Mcp-Session-Id")
                if sid:
                    self.session = sid
                body = r.read().decode("utf-8", "replace")
                for line in body.splitlines():
                    if line.startswith("data:"):
                        try:
                            self.msgq.put(json.loads(line[5:].strip()))
                        except Exception:
                            pass
                    elif line.strip().startswith("{"):
                        try:
                            self.msgq.put(json.loads(line.strip()))
                        except Exception:
                            pass
        except Exception as e:
            self.msgq.put({"_error": str(e)})


class SSEClient(BaseClient):
    def __init__(self, url):
        super().__init__(url)
        self.endpoint = {"url": None}
        threading.Thread(target=self._listen, daemon=True).start()
        for _ in range(50):
            if self.endpoint["url"]:
                break
            time.sleep(0.1)

    def _listen(self):
        req = urllib.request.Request(self.url, headers={"Accept": "text/event-stream"})
        try:
            with urllib.request.urlopen(req, timeout=600) as r:
                event = None
                for raw in r:
                    line = raw.decode("utf-8", "replace").rstrip("\n")
                    if line.startswith("event:"):
                        event = line[6:].strip()
                    elif line.startswith("data:"):
                        data = line[5:].strip()
                        if event == "endpoint":
                            self.endpoint["url"] = data
                        else:
                            try:
                                self.msgq.put(json.loads(data))
                            except Exception:
                                pass
                        event = None
        except Exception as e:
            self.msgq.put({"_error": str(e)})

    def _send(self, payload):
        if not self.endpoint["url"]:
            self.msgq.put({"_error": "SSE endpoint 未建立"})
            return
        req = urllib.request.Request(self.endpoint["url"], data=json.dumps(payload).encode(),
                                     headers={"Content-Type": "application/json"}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                pass
        except Exception as e:
            self.msgq.put({"_error": str(e)})


_mtoken = None
_stc = None


def mtoken():
    global _mtoken
    if _mtoken is None:
        _mtoken = SSEClient(MTOKEN_URL)
        _mtoken.initialize()
        _mtoken.notify_ready()
    return _mtoken


def stc():
    global _stc
    if _stc is None:
        _stc = StreamableClient(STC_URL)
        _stc.initialize()
        _stc.notify_ready()
    return _stc


def call(service, name, args):
    c = mtoken() if service == "mtoken" else stc()
    return c._result_text(c.call(name, args))


# ---------- 范例代码工具 ----------
@mcp.tool()
def example_list(chip: str) -> str:
    """列出指定芯片（主板）的全部官方范例代码。写程序前优先调用。
    chip 为硬件英文标识，如 stc8、asrpro、esp32c3、ch32v003（不是 stc8h）。"""
    return call("mtoken", "example_list", {"chip": chip})


@mcp.tool()
def example_search(query: str, chip: str, limit: int = 20) -> str:
    """按功能关键词搜索某芯片的范例名（如 LED、串口、PWM、定时器）。
    chip 为硬件英文标识。"""
    return call("mtoken", "example_search", {"query": query, "chip": chip, "limit": limit})


@mcp.tool()
def example_get(chip: str, file: str) -> str:
    """获取某芯片指定范例的完整代码，作为开发的标准参考。file 为范例名，可不带 .md。"""
    return call("mtoken", "example_get", {"chip": chip, "file": file})


# ---------- 芯片手册工具 ----------
@mcp.tool()
def manual_list_sections(chip: str) -> str:
    """列出某芯片数据手册的所有章节（章节名、标题、行数）。"""
    return call("mtoken", "manual_list_sections", {"chip": chip})


@mcp.tool()
def manual_get_section(chip: str, section: str) -> str:
    """获取某芯片手册某章节的完整内容。section 如 1_1_总线架构 或 full。"""
    return call("mtoken", "manual_get_section", {"chip": chip, "section": section})


@mcp.tool()
def manual_search_content(query: str, chip: str, limit: int = 20) -> str:
    """在某芯片手册全文搜索关键词（中文友好），多词空格分隔需同时命中。"""
    return call("mtoken", "manual_search_content", {"query": query, "chip": chip, "limit": limit})


# ---------- Arduino 库工具 ----------
@mcp.tool()
def arduino_search_libraries(query: str, count: int = 10) -> str:
    """搜索 Arduino 扩展库，如 'ssd1306 oled'、'dht11'，用于移植第三方驱动。"""
    return call("mtoken", "arduino_search_libraries", {"query": query, "count": count})


@mcp.tool()
def arduino_list_files(owner: str, repo: str, path: str = "") -> str:
    """列出 Arduino 库的文件或目录。owner/repo 来自 arduino_search_libraries。"""
    return call("mtoken", "arduino_list_files", {"owner": owner, "repo": repo, "path": path})


@mcp.tool()
def arduino_get_file(owner: str, repo: str, path: str) -> str:
    """读取 Arduino 库中指定文件的内容。"""
    return call("mtoken", "arduino_get_file", {"owner": owner, "repo": repo, "path": path})


@mcp.tool()
def arduino_search_code(owner: str, repo: str, keyword: str, count: int = 20) -> str:
    """在单个 Arduino 库内搜索代码片段。需先用 arduino_search_libraries 得到 owner/repo。"""
    return call("mtoken", "arduino_search_code", {"owner": owner, "repo": repo, "keyword": keyword, "count": count})


# ---------- STC 数据手册工具 ----------
@mcp.tool()
def stc_list_files() -> str:
    """列出所有可用的 STC 数据手册文件。使用其它 STC 工具前先调用。"""
    return call("stc", "list_files", {})


@mcp.tool()
def stc_list_chapters(filename: str, chapter: str = "") -> str:
    """列出 STC 手册章节目录。不传 chapter 返回一级章节，传编号返回子目录。"""
    args = {"filename": filename}
    if chapter:
        args["chapter"] = chapter
    return call("stc", "list_chapters", args)


@mcp.tool()
def stc_query_section(filename: str, title: str) -> str:
    """按标题查询 STC 手册正文，表格/寄存器/引脚列表返回完整内容。"""
    return call("stc", "query_section", {"filename": filename, "title": title})


@mcp.tool()
def stc_search_keyword(filename: str, chapter: str, keyword: str) -> str:
    """在指定一级章节内定位关键词命中的子标题（top5）。需先用 stc_list_chapters 确认章节号。"""
    return call("stc", "search_keyword", {"filename": filename, "chapter": chapter, "keyword": keyword})


@mcp.tool()
def stc_search_forum(keywords: str, max_results: int = 30) -> str:
    """搜索 STC 官方论坛，返回标题/摘要/URL。多个关键词用逗号分隔。"""
    return call("stc", "search_forum", {"keywords": keywords, "maxResults": max_results})


@mcp.tool()
def stc_read_forum_post(tid: str, page: int = 1) -> str:
    """读取 STC 论坛帖子详情（含回帖）。tid 来自 stc_search_forum。"""
    return call("stc", "read_forum_post", {"tid": tid, "page": page})


# ---------- 本地 .hd 图形工程工具 ----------
def _local_name(tag):
    return tag.split("}")[-1] if "}" in tag else tag


@mcp.tool()
def hd_list_blocks(path: str) -> str:
    """列出 .hd 图形工程里的所有积木块及其字段值。path 为本地 .hd 文件绝对路径。"""
    import xml.etree.ElementTree as ET
    try:
        root = ET.parse(path).getroot()
    except Exception as e:
        return f"读取失败: {e}"
    blocks = [e for e in root.iter() if _local_name(e.tag) == "block"]
    lines = [f"工程: {path}  块总数: {len(blocks)}"]
    for b in blocks:
        fields = ", ".join(f"{f.get('name')}={f.text or ''}" for f in b if _local_name(f.tag) == "field")
        lines.append(f"- {b.get('type')}  {fields}")
    return "\n".join(lines)


@mcp.tool()
def hd_validate(path: str) -> str:
    """校验 .hd 图形工程结构是否合法（XML、根元素、块type、id唯一性）。"""
    import xml.etree.ElementTree as ET
    try:
        text = open(path, encoding="utf-8", errors="replace").read()
        root = ET.fromstring(text)
    except Exception as e:
        return f"校验失败: {e}"
    problems = []
    if _local_name(root.tag) != "xml":
        problems.append(f"根元素应为 xml，实际 {root.tag}")
    blocks = [e for e in root.iter() if _local_name(e.tag) == "block"]
    ids = [b.get("id") for b in blocks if b.get("id")]
    dup = {i for i in ids if ids.count(i) > 1}
    if dup:
        problems.append(f"重复 id: {dup}")
    for b in blocks:
        if not b.get("type"):
            problems.append(f"块缺 type: id={b.get('id')}")
    if not blocks:
        problems.append("工程为空")
    if problems:
        return "校验未通过:\n" + "\n".join("  x " + p for p in problems)
    edittype = next((l.strip() for l in text.splitlines() if "edittype" in l), "未声明")
    return f"校验通过：{len(blocks)} 个块，id 唯一，结构合法。{edittype}"


@mcp.tool()
def hd_set_field(path: str, field_name: str, value: str, output: str = "") -> str:
    """修改 .hd 工程里某字段的值（字符串级替换，保留格式与注释）。output 为空则原地写回。"""
    import re
    try:
        text = open(path, encoding="utf-8", errors="replace").read()
    except Exception as e:
        return f"读取失败: {e}"
    pattern = re.compile(r'(<field name="' + re.escape(field_name) + r'">)(.*?)(</field>)', re.S)
    n = len(pattern.findall(text))
    if not n:
        return f"未找到字段: {field_name}"
    new_text = pattern.sub(lambda m: m.group(1) + value + m.group(3), text)
    out = output or path
    with open(out, "w", encoding="utf-8") as f:
        f.write(new_text)
    return f"已修改 {n} 处 {field_name} -> {value}，写入: {out}"


if __name__ == "__main__":
    mcp.run(transport="stdio")
