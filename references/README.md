# 天问Block AI 编程知识库

本知识库是 tianwen-block-kit 的共享核心，收录天问Block图形化编程的权威资料，供 MCP Server、DeepSeek Harness、WorkBuddy、豆包等各平台版本共同引用。

所有内容均来自实测验证：官方 MCP 服务握手探测、真实 .hd 工程文件解析、官方语雀文档（https://www.yuque.com/twen51/ai）。

## 文档索引

| 编号 | 文档 | 内容 |
| --- | --- | --- |
| 01 | [天问Block生态概览](01-overview.md) | 软件、IDE、支持芯片、编程模式、官方资源 |
| 02 | [主板与芯片对照](02-boards-and-chips.md) | 15 种芯片标识、能力、选型 |
| 03 | [官方MCP工具参考](03-mcp-tools-reference.md) | 两个官方 MCP 共 16 个工具的完整参数与用法 |
| 04 | [.hd 图形工程格式](04-hd-project-format.md) | Blockly XML 结构、块类型字段表、生成/修改方法 |
| 05 | [ASRPRO 块类型速查](05-block-types-asrpro.md) | 语音开发常用块、字段、典型模式 |
| 06 | [开发工作流](06-dev-workflow.md) | 范例优先原则、编译烧录、调试流程 |
| 07 | [自定义扩展库制作](07-extension-library.md) | 图形块扩展库 XML + 代码模板 |
| 08 | [元智SKILL技能规范](08-tianwen-skill-spec.md) | 天问元智 AI 自定义技能制作规范 |
| 09 | [常见问题 FAQ](09-faq.md) | 环境、格式、工具调用排错 |
| 10 | [自带图形块完整注释](10-blocks-reference.md) | 2871 个内置块的 type/显示文字/官方 tooltip/参数（从软件源码提取） |
| 11 | [带注释示范代码库](11-annotated-examples.md) | 官方范例 + 逐行中文讲解，帮 AI 理解代码↔图形块↔配置 |

| 12 | [字符转图形逆向转换](12-code-to-blocks.md) | C 代码反推 .hd 图形工程的原理、可逆边界、用法（c2hd.py） |
| 13 | [.hd 两种形态与 AI 理解](13-hd-understanding.md) | .hd 后缀歧义（图形XML/字符代码）、读法、注释里的设计意图、真实案例 |
| 14 | [意图推断](14-intent-inference.md) | 从代码+原始提示词反推用户意图、对齐矩阵、经验固化（intent_trace.py） |
| 15 | [通用偏好模板](15-user-preference-profile.md) | 通用规则 + 空白模板（个人默认在本地 `profile/profile.json`，没有先问用户） |
| 16 | [黄金范本](16-golden-sample.md) | 丰丰字符工程完整范本（16-golden-sample-fengfeng.hd）+ play_audio 异步教训 + 工程模式解读 |
| 17 | [ASRPRO V5.0 模块](17-asrpro-v5-module.md) | V5.0 板载资源（WS2812B@PA4/MP3/锂电）、TF卡序号规则、MP3库BUG规避、播放指令ID表 |
| 18 | [ASR_LU_MP3 库参考](18-asr-lu-mp3-library.md) | 鹿小班MP3库6个块的type/字段/生成代码映射、播放模式0x01-0x06、出厂例程说明（块已并入_blocks_raw.json可查） |
| 19 | [开发板规格书要点](19-asrpro-board-spec.md) | ASRPRO 芯片参数、10 个 GPIO 完整管脚表（含 PA4=PG_EN 编程脚警示）、供电/电流约束、编程手册提取失败说明 |
| 20 | [外设场景速查表](20-peripheral-quick-map.md) | "想驱动某外设→用哪些块"按场景映射；内置块空白清单（温湿度/超声波/PIR/电机无专用块的替代方案），防幻觉块名 |
| 21 | [编译报错案例库](21-error-cases.md) | 真实报错→原因→解法→规避（play_audio 异步、PA4 烧录冲突、TF 序号、XML 非法字符等），持续追加 |
| 22 | [官方GitHub组织与模块协议](22-official-github-ecosystem.md) | Haohaodada-official 8 仓库盘点、两条产品线辨析、ASR-THREE/ASR-TWO/AI摄像头/DFPlayer/DHT11 协议（ASRPRO 对接参考）、.hd 搜索策略；源码副本见 sources-pxt/ |
| 23 | [.hd 范例资源清单](23-hd-sample-sources.md) | 范例获取路线实测：官方文档中心直链（CH32V003 迷你时钟=第二黄金范本+2个官方扩展库）、oshwhub 8 个带 .hd 作品清单（需登录下载）、跨板型 .hd 格式验证结论与 edittype 板型标记 |
| 24 | [系统级项目档案](24-system-projects-catalog.md) | 豆包交接批次实录：木鱼心声/兽装发光眼/ESP32 AI助手 3 个复杂工程 .hd 已验证入库（含 ASRPRO 语音从机、词表同义词对、串口协议范式提炼），MCS8051 误报结案，asr_pro_e 新板型标记 |
| 25 | [GitHub .hd 语料库](25-github-hd-corpus.md) | PAT 认证搜索批量采集：151 个 .hd（139 图形 10940 块 + 12 字符工程）、59 仓库、edittype 全谱系（asr_pro/asr_pro_e/twen_asr/asr_procode 字符形态实证）、官方风格例程库 75 件，语料在 tools/github-hd-corpus/ |
| 28 | [ASRPRO编程模式开发手册·网页版全文](28-asrpro-programming-manual.md) | 40MB 截图 PDF 的官方网页版全文直读版（17.4 万字符）：概述/界面/语音设置详解/基础·串口·多线程·扩展·综合·核心板范例/附录（语音识别注意事项·串口通讯·VS Code 全编译·一键语音替换） |
| 27 | [oshwhub 附件批次实录](27-oshwhub-batch.md) | 用户手动下载 7 项目 6 个 .hd 全部验证：STC8 板型实锤（374块 c51 万能IO+位运算运动控制）、CH32V003 专属 WS2812 块家族、语音台灯同义词词表教材（开灯4同义）、554 块串口协议解析重型范本（type_convert 70次）、robo 最小 asr_pro_e 骨架；块库增至 3042 |
| 26 | [语料蒸馏报告](26-corpus-distillation.md) | 151 工程 10940 块的频率统计：135 个观测块并入 corpus-observed 组（含 DHT/OLED/彩屏/红外学习/WiFi/BLE/MODBUS 家族，修正 20 篇），三板型识别块家族字段对照，事实标准工程骨架 |

机器可读数据：`_blocks_raw.json`（全部块定义的 JSON，供 `universal/block_lookup.py` 查询）。

## 快速结论

- 天问Block 是好好搭搭（twen51）出品的单片机图形化 IDE，支持 STC 全系列 51、32 位 ARM、RISC-V。
- 图形工程 `.hd` 文件 = 纯文本 Blockly XML，可直接读写生成——这是 AI 产出资深图形工程的关键。
- 字符工程 = C/C++ 源码；两者同一工程联动。
- 官方提供两个 MCP 服务（范例/手册/库 + STC 手册/论坛），无需登录即可查询。
- AI 无法远程操控天问 IDE 界面或烧录硬件，只能通过"产出规范文件让用户导入"协作。
