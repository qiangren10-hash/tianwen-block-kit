# 09 常见问题 FAQ

## 环境与接入

Q：天问Block 装哪了？
A：默认 `C:\twenblock`，主程序 `twenblock.exe`，版本见 `version.json`。主板按目录分（asrpro、stc8 对应 twen 目录等）。

Q：AI 能直接操作天问软件、一键下载程序吗？
A：不能。天问Block 无对外控制 API。AI 只能查询资料、产出 `.hd`/C 源码文件、制作扩展库和技能，由用户在软件里导入/编译/烧录。

Q：官方 MCP 要登录吗？
A：查询类 MCP（范例、手册、库）无需登录，实测可直接调用。天问元智 AI 助手和云功能才需要登录账号（手机认证）。

## 文件与格式

Q：`.hd` 是二进制吗？能改吗？
A：不是，是纯文本 Blockly XML（UTF-8），可直接读写。本工具包 `universal/hd_tool.py` 提供 list/validate/set-field。

Q：`stc8h` 为什么查不到范例？
A：MCP 的 chip 标识要用 `stc8`，不是 `stc8h`。传错会返回支持列表。详见 [02](02-boards-and-chips.md)。

Q：字符模式切换图形模式代码丢了？
A：切换前必须手动保存代码，否则页面重置未保存代码会丢失。

Q：`.hd` 尾部的注释重要吗？
A：`edittype` / `officialLib` / `personalLib` 三行注释标注主板类型和依赖库，建议保留。用 ElementTree 解析写回会丢注释，需字符串级处理或补回。

## 工具调用

Q：MCP 工具在会话里没出现？
A：WorkBuddy 中新 MCP 需在连接器管理页点"信任"才激活。未激活时用本工具包 `universal/tianwen_mcp_client.py` 走脚本降级，照样能查。

Q：SSE 和 streamable-http 有什么区别？
A：mtoken-tools 是老式 SSE（先 GET 拿 endpoint，再 POST 消息）；stc-manual 两种都支持，推荐直接 POST JSON-RPC。`tianwen_mcp_client.py` 两种都实现了。

Q：生成 .hd 会不会用错块类型？
A：不要臆造块 type 和字段名。对照 [05](05-block-types-asrpro.md) 块表 + 真实样本（本地真实工程 *.hd，黄金样例见 references/16）。生成后用 `hd_tool.py validate` 校验。

## 语音芯片

Q：ASRPRO 程序为什么要"生成模型"？
A：语音识别词条需编译成 DNN 模型，与程序一起下载。需实名认证账号，联网 1-3 分钟。

Q：代码里 `//{speak:...}` 这些注释能删吗？
A：绝对不能。它们是编译系统读取的语音配置，看着像注释实为代码，删了语音功能失效。由 setup 里的 asr_speak/asr_id 块自动生成。

Q：语音播报中文乱码/显示重叠？
A：中文必须用专门的汉字显示函数（如 draw_hanzi_xx），英文数字用普通 print；显示重叠检查坐标规划，确保不越界、不重叠。
