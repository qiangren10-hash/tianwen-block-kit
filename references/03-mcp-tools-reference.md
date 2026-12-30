# 03 官方 MCP 工具参考

天问官方提供两个 MCP 服务，均无需登录、实测可连通。本工具包已封装，也可直接调用。

## 服务一：mtoken-tools（MTOKEN-MCP）

传输：SSE，端点 `http://zs.haohaodada.com/project/MTOKEN/mcp`。共 10 个工具。

### 范例代码（写程序优先查）
- `example_list(chip)`：列出某芯片全部范例。返回表格（范例名/标题/行数/大小）。实测 `chip=asrpro` 返回 139 个范例。
- `example_search(query, chip, limit=20)`：按标题关键词搜范例名（LED、串口、PWM、定时器…），不搜代码正文。
- `example_get(chip, file)`：取范例完整代码。`file` 为范例名，可不带 .md 后缀，如 `1-01-24MHz`、`3-2.语音控制板载LED`。

### 芯片手册
- `manual_list_sections(chip)`：列手册所有章节（章节名、标题、行数）。
- `manual_get_section(chip, section)`：取某章节完整内容。`section` 如 `1_1_总线架构` 或 `full`；大小写不敏感。
- `manual_search_content(query, chip, limit=20)`：全文子串搜索（中文友好），多词空格分隔需同时命中。不支持跨芯片。

### Arduino 扩展库
- `arduino_search_libraries(query, count=10)`：搜索库，如 "ssd1306 oled"、"dht11"。
- `arduino_list_files(owner, repo, path="")`：列库文件/目录。
- `arduino_get_file(owner, repo, path)`：读库文件内容。
- `arduino_search_code(owner, repo, keyword, count=20)`：在单个库内搜代码片段，需先用 search_libraries 拿到 owner/repo。

## 服务二：stc-manual（STC 数据手册 MCP）

传输：streamable-http（推荐）/ SSE，端点 `https://help.stcaimcu.com/mcp`。共 6 个工具。协议版本 2025-11-25。

- `list_files()`：列出所有可用 STC 数据手册文件（如 STC8H-20260611.md、AI8051U-20260601.md）。调用其它工具前先执行。
- `list_chapters(filename, chapter?)`：列手册章节目录。不传 chapter 返回一级章节；传编号返回子目录。
- `query_section(filename, title)`：按标题查正文，表格/寄存器/引脚列表返回完整内容。
- `search_keyword(filename, chapter, keyword)`：在一级章节内统计关键词命中子标题排名（top5），非全文搜索，需先 list_chapters 确认章节号。
- `search_forum(keywords, maxResults=30)`：搜 STC 论坛，返回标题/摘要/URL，可多关键词逗号分隔。
- `read_forum_post(tid, page=1)`：读论坛帖子详情（含回帖），tid 来自 search_forum。

## 调用顺序建议

1. 写某芯片程序 → `example_search` 找范例 → `example_get` 取代码。
2. 需要寄存器/时序 → `manual_list_sections` 定位 → `manual_get_section` 读取。
3. STC 芯片疑难 → `list_files` → `list_chapters` → `search_keyword` → `query_section`；或 `search_forum` → `read_forum_post`。
4. 外接传感器/模块 → `arduino_search_libraries` → `arduino_list_files` / `arduino_get_file` / `arduino_search_code`。

## MCP 握手参考（SSE）

1. GET 端点，Accept: text/event-stream，读 `event: endpoint` 的 `data:` 得到 message URL（含 session_id）。
2. POST initialize 到 message URL，拿到 session。
3. POST `notifications/initialized`。
4. POST `tools/list` / `tools/call`。

streamable-http 更简单：直接 POST JSON-RPC 到 /mcp，响应头 `Mcp-Session-Id` 存会话，Accept 设 `application/json, text/event-stream`。

本工具包的 `universal/tianwen_mcp_client.py` 已实现两种传输的完整握手，可直接复用。

## 内置"寻找 MCP 接口位置"

服务地址可能变化、不同电脑安装目录不同，工具包内置了自动发现机制 `universal/find_mcp.py`（WorkBuddy 技能版在 `skills/tianwen-block/scripts/find_mcp.py`）：

```bash
python universal/find_mcp.py            # 列出发现的接口
python universal/find_mcp.py --probe    # 带连通性探测
python universal/find_mcp.py --json     # JSON 输出供程序解析
```

发现顺序（优先级从高到低）：
1. 环境变量 `TIANWEN_HOME` 指向目录里的 `mcp.json`
2. 常见安装路径：`C:\twenblock\mcp.json`、`C:\twenblock\twen\mcp.json`（Win）；`~/.twenblock/mcp.json`（Linux/Mac）等
3. 内置默认地址兜底（永远可用）

`server.py` 和 `tianwen_mcp_client.py` 启动时都会自动调用它解析地址，不写死。`resolve()` 返回 `{"tianwen": {...}, "stc": {...}}`，每项含 url / transport / source。实测能自动找到本机 `C:\twenblock\twen\mcp.json`。
