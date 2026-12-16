# 通用版：MCP Server + CLI

任何支持 MCP 的 AI 客户端都能接入天问图形编程。两种用法，任选其一。

## 用法 A：MCP Server（推荐）

把天问两个官方服务的 16 个工具 + 3 个 .hd 工具，统一成一个标准 MCP Server（stdio）。

安装依赖：
```bash
cd universal
pip install -r requirements.txt
```

在各客户端配置 MCP（command 用你实际的 python 路径，args 用 server.py 绝对路径）：

Claude Desktop / Cline / Cursor / WorkBuddy：
```json
{
  "mcpServers": {
    "tianwen": {
      "command": "python",
      "args": ["D:/tianwen-block-kit/universal/server.py"]
    }
  }
}
```

配置后客户端会看到 19 个工具：

范例：`example_list` `example_search` `example_get`
手册：`manual_list_sections` `manual_get_section` `manual_search_content`
Arduino库：`arduino_search_libraries` `arduino_list_files` `arduino_get_file` `arduino_search_code`
STC手册：`stc_list_files` `stc_list_chapters` `stc_query_section` `stc_search_keyword` `stc_search_forum` `stc_read_forum_post`
.hd工程：`hd_list_blocks` `hd_validate` `hd_set_field`

工具参数与用法见 [knowledge-base/03-mcp-tools-reference.md](../knowledge-base/03-mcp-tools-reference.md)。

## 用法 B：CLI（零依赖）

不想装 MCP SDK？直接用命令行，只需 Python 3.8+：

```bash
python cli.py tools                              # 列出所有工具
python cli.py example-search LED stc8            # 搜 STC8 的 LED 范例
python cli.py example-get stc8 "1-2-P4_1高低电平闪烁控制LED"
python cli.py manual-search "PWM 分频" stc8
python cli.py lib-search "ssd1306 oled"
python cli.py stc-files                          # 列出 STC 手册
python cli.py hd-list D:/舵机测试.hd             # 列 .hd 积木
python cli.py hd-validate D:/舵机测试.hd         # 校验 .hd
```

完整命令见 `python cli.py`。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `server.py` | 标准 MCP Server（FastMCP，stdio），19 个工具 |
| `find_mcp.py` | 内置 MCP 接口发现器：自动从本机天问安装目录找 mcp.json，找不到用兜底地址 |
| `cli.py` | 零依赖命令行入口 |
| `tianwen_mcp_client.py` | 底层 MCP 客户端（SSE + streamable-http 两种传输握手） |
| `hd_tool.py` | .hd 工程处理（list / validate / set-field） |
| `requirements.txt` | MCP SDK 依赖 |

## 网络说明

官方 MCP 服务地址：
- MTOKEN-MCP：`http://zs.haohaodada.com/project/MTOKEN/mcp`（SSE）
- STC 手册：`https://help.stcaimcu.com/mcp`（streamable-http / SSE）

两个服务均无需登录。若服务不可达，工具会返回连接错误，不影响本地 .hd 工具使用。
