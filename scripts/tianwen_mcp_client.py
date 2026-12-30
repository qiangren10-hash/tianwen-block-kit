#!/usr/bin/env python3
"""天问官方 MCP 客户端（无 WorkBuddy MCP 连接器时的降级方案）。

支持两种传输：
  - SSE（mtoken-tools）：http://zs.haohaodada.com/project/MTOKEN/mcp
  - streamable-http（stc-manual）：https://help.stcaimcu.com/mcp

用法：
  python tianwen_mcp_client.py list                       # 列出两个服务的所有工具
  python tianwen_mcp_client.py call <服务> <工具> '<JSON参数>'
  python tianwen_mcp_client.py call tianwen example_list '{"chip":"stc8"}'
  python tianwen_mcp_client.py call tianwen example_get '{"chip":"stc8","file":"1-01-24MHz"}'

服务别名：tianwen = mtoken-tools，stc = stc-manual。
"""
import json
import sys
import threading
import queue
import time
import urllib.request
import urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

# 内置"寻找 MCP 接口"：优先读本机天问 mcp.json，找不到才用兜底地址
try:
    import os as _os
    _sys_path = _os.path.dirname(_os.path.abspath(__file__))
    if _sys_path not in sys.path:
        sys.path.insert(0, _sys_path)
    from find_mcp import resolve as _resolve_mcp
    _urls = _resolve_mcp()
    SERVICES = {
        "tianwen": {"name": "mtoken-tools", "url": _urls["tianwen"]["url"], "transport": _urls["tianwen"]["transport"]},
        "stc": {"name": "stc-manual", "url": _urls["stc"]["url"], "transport": _urls["stc"]["transport"]},
    }
except Exception:
    SERVICES = {
        "tianwen": {"name": "mtoken-tools", "url": "http://zs.haohaodada.com/project/MTOKEN/mcp", "transport": "sse"},
        "stc": {"name": "stc-manual", "url": "https://help.stcaimcu.com/mcp", "transport": "streamable"},
    }


class BaseClient:
    def __init__(self, url):
        self.url = url
        self.msgq = queue.Queue()
        self._id = 0

    def _next_id(self):
        self._id += 1
        return self._id

    def initialize(self):
        rid = self._next_id()
        self._send({"jsonrpc": "2.0", "id": rid, "method": "initialize", "params": {
            "protocolVersion": "2024-11-05", "capabilities": {},
            "clientInfo": {"name": "workbuddy-tianwen", "version": "1.0"}}})
        return self._wait(rid)

    def notify_ready(self):
        self._send({"jsonrpc": "2.0", "method": "notifications/initialized", "params": {}})

    def list_tools(self):
        rid = self._next_id()
        self._send({"jsonrpc": "2.0", "id": rid, "method": "tools/list", "params": {}})
        return self._wait(rid)

    def call_tool(self, name, arguments):
        rid = self._next_id()
        self._send({"jsonrpc": "2.0", "id": rid, "method": "tools/call", "params": {
            "name": name, "arguments": arguments}})
        return self._wait(rid, timeout=60)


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
                self._ingest(body)
        except urllib.error.HTTPError as e:
            self.msgq.put({"_error": e.read().decode("utf-8", "replace")})

    def _ingest(self, body):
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

    def _wait(self, rid, timeout=30):
        end = time.time() + timeout
        while time.time() < end:
            try:
                m = self.msgq.get(timeout=0.5)
            except queue.Empty:
                continue
            if m.get("id") == rid:
                return m
            if "_error" in m:
                return m
        return {"_error": "timeout"}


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
            with urllib.request.urlopen(req, timeout=120) as r:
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

    def _wait(self, rid, timeout=30):
        end = time.time() + timeout
        while time.time() < end:
            try:
                m = self.msgq.get(timeout=0.5)
            except queue.Empty:
                continue
            if m.get("id") == rid:
                return m
            if "_error" in m:
                return m
        return {"_error": "timeout"}


def get_client(alias):
    cfg = SERVICES[alias]
    c = SSEClient(cfg["url"]) if cfg["transport"] == "sse" else StreamableClient(cfg["url"])
    c.initialize()
    c.notify_ready()
    return c


def text_of(resp):
    try:
        return "".join(x.get("text", "") for x in resp["result"]["content"])
    except Exception:
        return json.dumps(resp, ensure_ascii=False)


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    cmd = sys.argv[1]
    if cmd == "list":
        for alias in SERVICES:
            print("=" * 60, "\n服务:", alias, "-", SERVICES[alias]["name"])
            try:
                c = get_client(alias)
                r = c.list_tools()
                tools = r.get("result", {}).get("tools", [])
                print("工具数:", len(tools))
                for t in tools:
                    print("  -", t["name"], "::", (t.get("description") or "")[:100])
            except Exception as e:
                print("  连接失败:", e)
    elif cmd == "call":
        if len(sys.argv) < 5:
            print("用法: call <服务> <工具> '<JSON参数>'")
            return
        alias, tool = sys.argv[2], sys.argv[3]
        args = json.loads(sys.argv[4])
        try:
            c = get_client(alias)
            r = c.call_tool(tool, args)
            print(text_of(r))
        except Exception as e:
            print("调用失败:", e)
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
