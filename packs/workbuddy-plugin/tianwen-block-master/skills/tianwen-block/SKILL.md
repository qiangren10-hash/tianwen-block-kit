---
name: tianwen-block
description: 天问Block（好好搭搭 twen51 出品的单片机图形化编程软件）开发接入技能。当用户要用天问Block做图形化编程、给 STC8/STC15/STC12/STC32G/ASRPRO/ESP32C3/CH32V003 等开发板写程序、查询天问范例代码或芯片手册、制作天问自定义图形扩展库或天问元智 AI 技能时，应使用本技能。涵盖官方 MCP 工具调用方法、天问工程目录与编译烧录流程、图形块→代码生成机制、扩展库 XML 规范、SKILL.md 技能规范。
agent_created: true
---

# 天问Block 图形编程接入

## 概述

天问Block 是好好搭搭（twen51 / haohaodada）出品的单片机图形化编程 IDE，支持 STC 全系列 51 单片机、32 位 ARM、RISC-V 内核（ASRPRO 语音芯片、ESP32C3、CH32V003 等），通过拖拽图形积木块自动生成 C/C++ 代码，一键编译下载。本技能让 WorkBuddy 具备接入天问生态、产出符合天问规范的程序与扩展资源的能力。

## 环境事实（用户本机）

- 安装目录：`C:\twenblock`，版本 0.2.12，主程序 `twenblock.exe`
- 当前主板：`asrpro`（语音芯片），下载方式串口，模式 `block`（图形），配置见 `C:\twenblock\board_config.json`
- 已装主板目录：`asrpro, c51, stc12, stc15, stc8(在twen下), stc32g, stc32g144k, tw32f003, esp32c3, apm32f103, ch32v003, ch32v103, vision`
- 每个主板目录结构：`lib/`（驱动库）、`memory/`、`modules/`（元智技能）、`myLib/`（自定义扩展库）、`out/`（编译产物 hex/bin/map）、`tools/`、`main.c`、`Makefile`、`build.bat`（编译）、`flash.bat`（烧录）、`rebuild.bat`
- 官方资料库：https://www.yuque.com/twen51 ；AI 编程助手指南：https://www.yuque.com/twen51/ai

## 接入天问的官方 MCP 工具

天问官方提供两个 MCP 服务，已在 `~/.workbuddy/mcp.json` 配置为 `tianwen-mtoken` 与 `stc-manual`。若会话中工具可用（通常名为 `mcp__tianwen-mtoken__*` 与 `mcp__stc-manual__*`），优先用它们获取权威资料；若不可用，按"无 MCP 时的降级方案"处理。

### tianwen-mtoken（10 个工具）
- `example_list(chip)`：列出某芯片全部范例代码。**写程序前先调用**。
- `example_search(query, chip, limit)`：按功能关键词搜范例名（LED、串口、PWM、定时器…）。
- `example_get(chip, file)`：取某范例完整代码，作为实现标准参考。
- `manual_list_sections(chip)`：列芯片数据手册章节。
- `manual_get_section(chip, section)`：取某章节全文（section 传 `full` 取全部）。
- `manual_search_content(query, chip, limit)`：手册全文子串搜索（对中文友好，多词空格分隔需同时命中）。
- `arduino_search_libraries(query, count)` / `arduino_list_files(owner, repo, path)` / `arduino_get_file(owner, repo, path)` / `arduino_search_code(owner, repo, keyword, count)`：查 Arduino 生态扩展库源码，用于移植第三方传感器驱动。

### stc-manual（6 个工具，STC 官方数据手册）
- `list_files()`：列出所有可用 STC 手册文件。
- `list_chapters(filename, chapter?)`：列章节目录。
- `query_section(filename, title)`：按标题取正文。
- `search_keyword(filename, chapter, keyword)`：章内子标题定位。
- `search_forum(keywords, maxResults)` / `read_forum_post(tid, page)`：搜读 STC 官方论坛。

### 芯片标识 chip（大小写不敏感，但必须严格用英文标识）
支持：`apm32f103, asrpro, c51, ch32v003, ch32v103, esp32c3, PriStBoard, stc12, stc15, stc32g, stc32g144k, stc8, tw32f003, vision, wulink_python`。
注意坑点：`stc8h` / `STC8H` 无效，正确是 `stc8`；`ch32v003` 有效。参数必须用硬件英文标识，不能用中文名或开发板商品名。

### 无 MCP 时的降级方案
MCP 需用户在连接器页信任后才会激活。若工具不可用，可直接用 Python 走 SSE/streamable-http 调用同样服务。可运行的参考实现见 `scripts/tianwen_mcp_client.py`（含 SSE 握手与 streamable-http 两种客户端）。

## 标准开发工作流

接到天问编程需求（如"用 ASRPRO 语音控制 LED""STC8H 点亮 LED""ESP32C3 读 DHT11"）时按此顺序：

1. 确认芯片/主板：用户没说就用 `board_config.json` 的当前主板；跨芯片代码不通用，需切换主板重写。
2. 查范例：`example_search` 找功能范例 → `example_get` 取完整代码。这是保证编译通过的关键，禁止凭空写寄存器配置。
2. 查手册：涉及寄存器、时序、引脚复用时，用 `manual_search_content` 或 `manual_get_section`（或 stc-manual 工具）确认寄存器名、位定义、地址。
3. 查外设库：需要第三方模块（OLED、DHT11、舵机等）时用 `arduino_search_libraries` → `arduino_list_files` → `arduino_get_file` / `arduino_search_code`。
4. 产出代码：写到对应主板工作区，如 `C:\twenblock\<chip>\main.c`，遵循天问库函数与引脚定义。
5. 编译烧录：天问侧由 `build.bat` 编译、`flash.bat` 烧录；asrpro 类语音芯片需先"生成模型"再手动下载。WorkBuddy 只生成源码文件，实际编译下载在软件内完成或提示用户用软件一键操作。
6. 交付：把最终程序直接写回 `C:\twenblock\<chip>` 对应工程文件；成品若给用户留存，放 D 盘并把路径发给用户。

## 核心能力 A：直接生成 / 修改 .hd 图形工程（图形编程模式）

天问"图形编程"工程保存为 `.hd` 文件，本质是标准 Blockly XML 纯文本，可读可写——因此可以直接产出图形块工程，用户在天问Block里"打开项目"加载后就是图形编程模式。这是本技能最重要的能力，优先于输出 C 代码。

- 格式规范、块类型字段表、连接结构、元数据说明见 `references/hd-project-format.md`，动手前先读。
- **找块顺序（别通读全部文档）**：`references/40-find-blocks-by-function.md` 按功能跳转 → 全表 `blocks/<板型>.md` → 库块查 `references/43`（ASRPRO）/ `references/45`（其他板型）→ 都没有就明说"没有现成块"，禁止编块名。
- **库引用**：只有真库块才写尾注释 `officialLib`；`asr_event_*` 全家族是内置块不带库。库 id/版本查 `references/42`（ASRPRO）/ `references/44`（其他板型），字段名与下拉取值查 `references/43`/`45`，缺库弹窗处置见 `references/41`。
- 生成新工程 / 修改现有 .hd：用 `scripts/hd_tool.py`（list-blocks 列出块、validate 校验、也可作为拼装模板）。
- 不确定某功能的块 type/字段时：① 读 `references/hd-project-format.md` 的 ASRPRO 块表；② 对照本机真实样本（`D:\课程教学\天问程序\*.hd`、`D:\舵机测试.hd` 等）；③ 不要臆造块类型。
- 生成的 .hd 放 D 盘，把路径发给用户；.hd 只含图形块，编译产物在主板 `out/` 目录，实际编译下载在软件内完成。
- 用户说"图形编程/积木块/拖拽/.hd 工程"时走这条；说"字符编程/直接写 C/代码模式"时才走纯代码流程。

## 重要规则

- 芯片标识必须精确匹配英文标识（小写），如 `stc8`、`asrpro`、`esp32c3`、`ch32v003`；写错芯片名工具会返回支持列表。
- 不同芯片寄存器/API/引脚不同，代码不可跨芯片照搬。
- ASRPRO 语音配置里的伪注释（如 `//{speak:...}`、`//{playid:...}`、`//{ID:...}`）是编译配置，不能删。
- 引脚冲突、RAM 限制、分辨率边界等硬件约束必须先确认再写代码。
- 需求不明确时先追问引脚、传感器型号等关键点，不要臆造引脚。
- 天问Block 软件本身无对外控制 API，外部 AI 只能通过"产出规范的程序/扩展库/技能文件让用户导入软件"协作，不能远程操控 IDE 界面或一键烧录硬件。

## 制作天问自定义图形扩展库

图形块本质是 Blockly XML；扩展库由「图形块 XML 定义 + 代码生成模板 + .h 驱动库」组成。流程：天问Block 左下角"添加扩展"→"新建库"→配置模块的输入参数（假输入/值输入/语句输入）与代码生成位置→"XML文件编辑"里点"导入编辑区代码"→"生成库"导出。驱动 .h 放 `C:\twenblock\twen\myLib`，用 `#include "myLib/xxx.h"` 引用。扩展库通过"添加扩展→用户库→本地导入"测试。要点：XML 决定图形块在菜单里的显示样式；"输入参数"和"在哪里生成什么代码"是核心；库配置会在重开窗口时丢失，需定期重新点"生成库"导出备份。

## 制作天问元智 AI 技能（SKILL.md）

天问Block AI 版内置"天问元智"助手，支持在 `C:\twenblock\twen\modules\<主板>\` 下放自定义 SKILL.md 技能供 AI 调用（如 stc8h、asrpro 目录）。规范详见 `references/tianwen-skill-spec.md`：技能名用小写+连字符（如 `stc8h-oled`）、单一职责、含元数据 name/description、重要规则、快速入门、完整示例、API 参考。驱动库放 myLib，技能文档放 modules，避免头文件路径错误。

## 无 MCP 时的降级方案

若 MCP 工具未连接：① 优先读本机 `C:\twenblock\<主板>\` 下 `lib/`、实际范例文件和 `main.c` 作为参考；② 查本地知识文档 `references/` 与官方语雀；③ 明确告知用户哪些能力受限，不臆造芯片 API 或寄存器定义。

## 资源

- `references/hd-project-format.md`：.hd 图形工程 XML 格式、块类型字段表、生成/修改方法（图形编程核心参考）。
- `references/10-blocks-reference.md`：**全部自带图形块的官方注释手册**（2871 个块，从软件块定义源码提取，含 type/显示文字/官方 tooltip/参数）。确认块 type、参数、官方说明时必查，不要臆造。
- `references/11-annotated-examples.md`：带逐行中文注释的官方示范代码，理解代码↔图形块↔配置对应关系。
- `references/12-code-to-blocks.md`：字符编程→图形编程逆向转换（c2hd.py）的原理、可逆边界、用法。用户要"字符转图形/代码变积木"时读这篇。
- `references/13-hd-understanding.md`：.hd 两种形态（图形XML/字符代码）区分与理解方法、注释里的设计意图、真实案例。用户发来任意 .hd 要你"看懂"时必读。
- `references/14-intent-inference.md`：意图推断方法——从代码+原始提示词反推用户意图、对齐矩阵、经验固化。用户要"看懂我的意图/逆向提示词/对齐推断"时读这篇。
- `references/15-user-preference-profile.md`：用户偏好档案——真实对齐得出的 ASRPRO 语音机器人默认执行清单（7 条反复提点经验）。用户要写天问语音机器人程序时，先读这篇，默认带上这些经验。
- `references/16-golden-sample-fengfeng.hd` + `references/16-golden-sample.md`：黄金范本——带灯带/喷雾/RTOS 的复杂字符工程完整样本（修复版，含 play_audio 异步等待的正确写法）和工程模式解读。用户要生成复杂语音机器人程序时照这份的结构与安全模式写。
- `references/17-asrpro-v5-module.md`：ASRPRO V5.0 板资料——板载 WS2812B 在 PA4、MP3/TF 卡文件序号由拖拽顺序决定（文件名无效）、MP3 库 BUG 规避（音量词条禁入初始化）、播放控制指令 ID 表。涉及 V5.0 板或 MP3 播放时必读。
- `references/18-asr-lu-mp3-library.md`：ASR_LU_MP3（鹿小班MP3）用户库块参考——6 个块的 type/字段/生成代码映射、播放模式值表。解读或生成含 MP3 块的工程时用；块定义已并入 `_blocks_raw.json`，block_lookup 可查。
- `references/19-asrpro-board-spec.md`：ASRPRO 开发板规格书要点——10 个 GPIO 完整管脚表、PA4=PG_EN 编程脚警示、3 路 UART/6 路 PWM 分配、供电电流约束。选引脚/接外设前先读。
- `references/30-graphic-hd-template.md`：图形积木 `.hd` 生成模板（setup/hardware_init/ASR_CODE 骨架、next 串联、shadow、mutation、尾注释三件套）。出图形工程照这篇抄，用户要"积木工程"必读。
- `references/40-find-blocks-by-function.md`：按功能找块索引（舵机/灯光/音乐/温湿度/引脚/语音…按真实工程频次排序）——找块第一入口。
- `references/41-official-libs-and-missing-blocks.md`：官方库引用与"缺少库"弹窗处置（真块 vs 假块名判定、officialLib 补法）。
- `references/42-official-library-market.md`：ASRPRO 官方+共享库市场全景（94 库 id/版本/块清单 + 块→库反查）。
- `references/43-official-library-block-details.md`：ASRPRO 库块明细（每块 field 名、下拉取值、setup 注入、C 代码模板）。
- `references/44-market-all-boards.md`：其他板型库市场全景（stc8/stc32g/ch32v003/twen_asr 等）。
- `references/45-other-boards-block-details.md`：其他板型库块明细（field 真源）。
- `scripts/twen_kit.py`：一体化查询工具（search 搜块 / who 反查库 / libinfo 查库 / get 查内置块定义，内置 2871 块 + 813 库 3555 块），数据读 `data/` 三个 json；需要批量查块时优先用它。
- `references/_blocks_raw.json`：机器可读的块定义数据（block_lookup 的数据源）。
- `references/tianwen-skill-spec.md`：天问元智 SKILL.md 技能的完整制作规范（来自官方 Models 技能制作指南）。
- `scripts/hd_tool.py`：.hd 工程辅助（list 列块 / validate 校验 / set-field 改字段）。
- `scripts/block_lookup.py`：图形块注释查询（search 关键词 / get 块详情，覆盖 2871 块）。
- `scripts/c2hd.py`：字符编程→图形编程逆向转换器（C 代码反推 .hd 图形工程，ASRPRO 高保真）。
- `scripts/hd_understand.py`：.hd 文件 AI 理解器（自动识别图形/字符，解析配置/引脚/状态机/设计意图，输出可读报告）。拿到任意 .hd 先用它理解。
- `scripts/intent_trace.py`：意图推断器（代码+原始提示词 → 四类意图逆向 + 对齐矩阵 + 可复用规格）。用户要"看懂我的意图/对齐提示词"时用，可加 --prompt 给提示词。
- `scripts/find_mcp.py`：内置 MCP 接口发现器（自动找本机天问 mcp.json）。
- `scripts/tianwen_mcp_client.py`：官方 MCP 降级客户端（无连接器时仍能查范例/手册）。
- 官方 MCP 配置源：`C:\twenblock\mcp.json`、`C:\twenblock\twen\mcp.json`。
