---
name: tianwen-block
description: 天问Block（好好搭搭 twen51 出品的单片机图形化编程软件）开发接入技能。当用户要用天问Block做图形化编程、给 STC8/STC15/STC12/STC32G/ASRPRO/ESP32C3/CH32V003 等开发板写程序、查询天问范例代码或芯片手册、制作天问自定义图形扩展库或天问元智 AI 技能时，应使用本技能。涵盖官方 MCP 工具调用方法、天问工程目录与编译烧录流程、图形块→代码生成机制、扩展库 XML 规范、SKILL.md 技能规范。
agent_created: true
---

# 天问Block 图形编程接入

> **品牌声明**：本技能包是第三方社区整理的资料与工具集合，**非天问Block官方发布**，与好好搭搭 / twen51 官方无隶属或授权关系；软件与芯片文档的著作权归各自权利人。

> **新版指南（2026-12-18，twen 1.3.0）**：先读同目录的 `AI使用指南.md`（v2.2）。它与本文件或 `references/` 里的旧文档（04/30/41/50 号、AI-START-HERE.md）冲突时，一律以 `AI使用指南.md` 和 `bin\twen.exe` 的实测输出为准（例如 `officialLib` 必须是 `[{"id":154,"version":"0.0.3"}]` 这样的 JSON 数组格式，块 type 与库 id 用 `twen.exe search/who/libinfo` 查询）。P0 改动后：引脚以 `scripts/data/pin_map.json` + 53 号文档为准，lint 校验以 `scripts/hd_lint.py` 为准。

## 工具入口：twen.exe（一双手，CLI + MCP，零依赖）

`bin\twen.exe` 是自包含单文件工具（数据仍在技能目录里，不依赖系统 Python）：

- 命令行：`twen.exe search 舵机 asrpro` / `lint x.hd` / `err 舵机乱转` / `docs 多音字` / `sample 舵机` / `who servo_write` / `libinfo 154` / `understand x.hd` / `c2hd in.cpp out.hd` / `twb` / `doctor`
- 任意子命令后加 `--json` 得结构化输出
- MCP Server：`twen.exe mcp`（stdio，15 个工具 `twen_*`，任何 MCP 客户端可挂）
- 打印客户端配置：`twen.exe mcp-config --client opencode|claude|cursor|vscode|workbuddy|generic`
- 源码：技能根目录 `twen_tool.py`（改完用 PyInstaller 重新打包）

## 概述

天问Block 是好好搭搭（twen51 / haohaodada）出品的单片机图形化编程 IDE，支持 STC 全系列 51 单片机、32 位 ARM、RISC-V 内核（ASRPRO 语音芯片、ESP32C3、CH32V003 等），通过拖拽图形积木块自动生成 C/C++ 代码，一键编译下载。本技能让 WorkBuddy 具备接入天问生态、产出符合天问规范的程序与扩展资源的能力。

## 路径解析（每次会话第一步）

本技能不写死任何绝对路径。所有占位符在会话开始时解析：

| 占位符 | 含义 | 来源 |
|---|---|---|
| {TWB} | 天问Block 安装根目录 | 按下方优先级探测 |
| {SAMPLE_DIR} | 用户自己的 .hd 样本目录 | samples.json 登记；缺失时跳过相关步骤，不报错 |
| {WECHAT_FILES} | 微信接收文件目录 | samples.json 登记；缺失时跳过 |
| {USER_HOME} | 当前用户主目录 | 环境变量（Windows: %USERPROFILE%） |

{TWB} 探测优先级（依次尝试，命中即停）：

**可执行实现：`python scripts/detect_twb.py`（零依赖，直接输出 JSON 结果并缓存到 .twb_home.json，优先用它，结果里的 version/board 即运行时读取值）。以下顺序供无 Python 环境时人工执行：**
1. 环境变量 `TIANWEN_HOME` 或 `TWB_HOME`
2. 常见安装位置：`C:\twenblock`、`D:\twenblock`、`C:\Program Files\twenblock`、`C:\Program Files (x86)\twenblock`
3. 正在运行的 twenblock 进程反推（tasklist /v 或 wmic process where name='twenblock.exe' get ExecutablePath）
4. PATH 中的 twenblock.exe
5. 各盘根目录与常见程序目录**浅层**（≤2 层）搜 board_config.json

探测成功的判定：目标目录下存在 `board_config.json`。
- 解析成功：把 {TWB} 代入所有占位符再执行任务；版本号读 `{TWB}\version.json`，当前主板读 `{TWB}\board_config.json`（正文出现的版本号/主板名一律以运行时读取为准，不作固定值）。
- 解析失败：**禁止猜路径**，直接问用户："天问Block 装在哪个盘？右键桌面图标 → 打开文件所在位置，把路径发我。"
- 任何写入安装目录的操作（放 .h 到 twen/myLib、改 board_config.json、写 modules/<主板>/ 等）执行前必须确认 {TWB} 已解析成功，否则中止。
- 交付给用户的成品文件：放到用户指定目录；未指定时放当前工作目录并把完整路径发给用户（不得假定任何盘符）。

## 环境事实（用户本机）

- 安装目录：运行时探测，见下节「路径解析」；版本读 `{TWB}\version.json`
- 当前主板：`asrpro`（语音芯片），下载方式串口，模式 `block`（图形），配置见 `{TWB}\board_config.json`
- 已装主板目录：`asrpro, c51, stc12, stc15, stc8(在twen下), stc32g, stc32g144k, tw32f003, esp32c3, apm32f103, ch32v003, ch32v103, vision`
- 每个主板目录结构：`lib/`（驱动库）、`memory/`、`modules/`（元智技能）、`myLib/`（自定义扩展库）、`out/`（编译产物 hex/bin/map）、`tools/`、`main.c`、`Makefile`、`build.bat`（编译）、`flash.bat`（烧录）、`rebuild.bat`
- 官方资料库：https://www.yuque.com/twen51 ；AI 编程助手指南：https://www.yuque.com/twen51/ai

## 接入天问的官方 MCP 工具（可选增强，非必需）

天问官方提供两个 MCP 服务：`tianwen-mtoken`（官方范例代码/芯片手册/扩展库源码）与 `stc-manual`（STC 手册）。**这些是可选增强，不是本技能的运行前提**——不同用户的设备连接的 MCP 各不相同，本技能必须在没有这两个 MCP 时也能完整工作。

会话开始时判定：工具名前缀 `mcp__tianwen-mtoken__`、`mcp__stc-manual__` 存在 → MCP 可用，查官方范例/手册时优先用；不存在 → 走"无 MCP 时的降级方案"，这是正常路径，不算错误、不需要提示用户"功能受限"。

注意：其他无关 MCP（用户装的各类第三方服务）不得用来回答天问相关问题，避免数据串台。


## 标准开发工作流

接到天问编程需求（如"用 ASRPRO 语音控制 LED""STC8H 点亮 LED""ESP32C3 读 DHT11"）时按此顺序：

0. **环境自检**：`python twen.py doctor`（确认安装目录/数据/文档/语料四项；缺项按提示处理）。新机器没有 Python 时：双击技能根目录 `bootstrap.bat`（自动选系统 Python，没有则离线解压内置便携 Python 3.12.8，最后才联网下载；完成后自动注册 TWB_PYTHON 环境变量并跑完 doctor）
1. 路径解析：`python scripts/detect_twb.py`（成功则 {TWB} 就位）

1. 确认芯片/主板：用户没说就用 `board_config.json` 的当前主板；跨芯片代码不通用，需切换主板重写。
2. 查范例：`example_search` 找功能范例 → `example_get` 取完整代码。这是保证编译通过的关键，禁止凭空写寄存器配置。
2. 查手册：涉及寄存器、时序、引脚复用时，用 `manual_search_content` 或 `manual_get_section`（或 stc-manual 工具）确认寄存器名、位定义、地址。
3. 查外设库：需要第三方模块（OLED、DHT11、舵机等）时用 `arduino_search_libraries` → `arduino_list_files` → `arduino_get_file` / `arduino_search_code`。
4. 产出代码：写到对应主板工作区，如 `{TWB}\<chip>\main.c`，遵循天问库函数与引脚定义。
5. 编译烧录：天问侧由 `build.bat` 编译、`flash.bat` 烧录；asrpro 类语音芯片需先"生成模型"再手动下载。WorkBuddy 只生成源码文件，实际编译下载在软件内完成或提示用户用软件一键操作。
6. 交付：把最终程序直接写回 `{TWB}\<chip>` 对应工程文件；成品若给用户留存，放到用户指定目录（未指定则当前工作目录），把完整路径发给用户。

## 核心能力 A：直接生成 / 修改 .hd 图形工程（图形编程模式）

天问"图形编程"工程保存为 `.hd` 文件，本质是标准 Blockly XML 纯文本，可读可写——因此可以直接产出图形块工程，用户在天问Block里"打开项目"加载后就是图形编程模式。这是本技能最重要的能力，优先于输出 C 代码。

- 格式规范、块类型字段表、连接结构、元数据说明见 `references/hd-project-format.md`，动手前先读。
- **找块顺序（别通读全部文档）**：`references/40-find-blocks-by-function.md` 按功能跳转 → 全表 `references/<板型>.md` → 库块查 `references/43`（ASRPRO）/ `references/45`（其他板型）→ 都没有就明说"没有现成块"，禁止编块名。
- **库引用**：只有真库块才写尾注释 `officialLib`；`asr_event_*` 全家族是内置块不带库。库 id/版本查 `references/42`（ASRPRO）/ `references/44`（其他板型），字段名与下拉取值查 `references/43`/`45`，缺库弹窗处置见 `references/41`。
- 生成新工程 / 修改现有 .hd：用 `scripts/hd_tool.py`（list-blocks 列出块、validate 校验、也可作为拼装模板）。
- 不确定某功能的块 type/字段时：① 读 `references/hd-project-format.md` 的 ASRPRO 块表；② 对照本机真实样本（`{SAMPLE_DIR}\课程教学\天问程序\*.hd`、`{SAMPLE_DIR}\舵机测试.hd` 等）；③ 不要臆造块类型。
- 生成的 .hd 放 D 盘，把路径发给用户；.hd 只含图形块，编译产物在主板 `out/` 目录，实际编译下载在软件内完成。
- 用户说"图形编程/积木块/拖拽/.hd 工程"时走这条；说"字符编程/直接写 C/代码模式"时才走纯代码流程。

## 重要规则

- 芯片标识必须精确匹配英文标识（小写），如 `stc8`、`asrpro`、`esp32c3`、`ch32v003`；写错芯片名工具会返回支持列表。
- 不同芯片寄存器/API/引脚不同，代码不可跨芯片照搬。
- ASRPRO 语音配置里的伪注释（如 `//{speak:...}`、`//{playid:...}`、`//{ID:...}`）是编译配置，不能删。
- 引脚冲突、RAM 限制、分辨率边界等硬件约束必须先确认再写代码。
- 开局问询：用户提模糊需求（"做个语音风扇""我不知道怎么开头"）时，按 references/51-project-intake-template.md 的"开局六问"一次性问全（零件板子/效果/新增/图纸/词条/验收），禁止挤牙膏式追问；用户硬件已在档案（47号）的先复述档案确认；问完复述需求+列实现方案，用户确认再动工；3~6 缺省项按合理默认出方案并标注"待确认"。
- 天问Block 软件本身无对外控制 API，外部 AI 只能通过"产出规范的程序/扩展库/技能文件让用户导入软件"协作，不能远程操控 IDE 界面或一键烧录硬件。

## 制作天问自定义图形扩展库

图形块本质是 Blockly XML；扩展库由「图形块 XML 定义 + 代码生成模板 + .h 驱动库」组成。流程：天问Block 左下角"添加扩展"→"新建库"→配置模块的输入参数（假输入/值输入/语句输入）与代码生成位置→"XML文件编辑"里点"导入编辑区代码"→"生成库"导出。驱动 .h 放 `{TWB}\twen\myLib`，用 `#include "myLib/xxx.h"` 引用。扩展库通过"添加扩展→用户库→本地导入"测试。要点：XML 决定图形块在菜单里的显示样式；"输入参数"和"在哪里生成什么代码"是核心；库配置会在重开窗口时丢失，需定期重新点"生成库"导出备份。

## 制作天问元智 AI 技能（SKILL.md）

天问Block AI 版内置"天问元智"助手，支持在 `{TWB}\twen\modules\<主板>\` 下放自定义 SKILL.md 技能供 AI 调用（如 stc8h、asrpro 目录）。规范详见 `references/tianwen-skill-spec.md`：技能名用小写+连字符（如 `stc8h-oled`）、单一职责、含元数据 name/description、重要规则、快速入门、完整示例、API 参考。驱动库放 myLib，技能文档放 modules，避免头文件路径错误。

## 无 MCP 时的降级方案（完整能力链，优先级从高到低）

MCP 缺失不影响核心能力，按此链路取官方资料：

1. `references/` 知识文档 + `docs-twdocs/`（158 篇官方文档中心全文，含各芯片手册、编程手册、常见问题——查手册/官方说法首选）
2. `corpus/`（152 个真实工程）与 `golden-samples/`（精选范本）——查"这种功能别人怎么搭"首选
3. 本机 `{TWB}\<主板>\` 下的 `lib/`、实际范例文件、`main.c`（{TWB} 已解析时）
4. `scripts/tianwen_mcp_client.py`——用 Python 直连官方 SSE/streamable-http 服务（同数据源，无需连接器授权）
5. 都没有 → 明确告知用户哪些资料查不到，禁止臆造芯片 API 或寄存器定义

核心能力（读/生成/校验 .hd、块速查、错误库、TF 卡教程）全部离线可用，与 MCP 无关。


## 资源

- `references/hd-project-format.md`：.hd 图形工程 XML 格式、块类型字段表、生成/修改方法（图形编程核心参考）。
- `references/10-blocks-reference.md`：**全部自带图形块的官方注释手册**（2871 个块，从软件块定义源码提取，含 type/显示文字/官方 tooltip/参数）。确认块 type、参数、官方说明时必查，不要臆造。
- `references/11-annotated-examples.md`：带逐行中文注释的官方示范代码，理解代码↔图形块↔配置对应关系。
- `references/12-code-to-blocks.md`：字符编程→图形编程逆向转换（c2hd.py）的原理、可逆边界、用法。用户要"字符转图形/代码变积木"时读这篇。
- `references/13-hd-understanding.md`：.hd 两种形态（图形XML/字符代码）区分与理解方法、注释里的设计意图、真实案例。用户发来任意 .hd 要你"看懂"时必读。
- `references/14-intent-inference.md`：意图推断方法——从代码+原始提示词反推用户意图、对齐矩阵、经验固化。用户要"看懂我的意图/逆向提示词/对齐推断"时读这篇。
- `references/15-user-preference-profile.md`：通用偏好模板（不含作者个人默认）。个人默认在本地 `profile/profile.json`；首次使用没有该文件时先问用户板型/扩展板/默认引脚，不得猜。字段见 `profile/README.md`。
- `references/16-golden-sample-fengfeng.hd` + `references/16-golden-sample.md`：黄金范本——带灯带/喷雾/RTOS 的复杂字符工程完整样本（修复版，含 play_audio 异步等待的正确写法）和工程模式解读。用户要生成复杂语音机器人程序时照这份的结构与安全模式写。
- `references/60-aspro-expansion-board-kb.md`：**ASRPRO V5.0 扩展板/开发板综合知识库总表**——规格书电气参数、16 脚定义与 5V 耐压、板载资源（PA4 WS2812/锂电/J1 麦克风跳线/3V3≤10mA）、MP3/TF 卡使用与 BUG、出厂例程 ID、6 路舵机扩展板引脚、排错速查。涉及 V5.0 板/扩展板/MP3 时先读它。
- `references/17-asrpro-v5-module.md`：ASRPRO V5.0 板资料——板载 WS2812B 在 PA4、MP3/TF 卡曲目号由**写入顺序**决定（文件名里的数字只是排序辅助）、MP3 库 BUG 规避（音量词条禁入初始化）、播放控制指令 ID 表。涉及 V5.0 板或 MP3 播放时必读。
- `references/18-asr-lu-mp3-library.md`：ASR_LU_MP3（鹿小班MP3）用户库块参考——6 个块的 type/字段/生成代码映射、播放模式值表。解读或生成含 MP3 块的工程时用；块定义已并入 `_blocks_raw.json`，block_lookup 可查。
- `tianwen-mp3/SKILL.md` + `tianwen-mp3/references/mp3-playbook.md` + `tianwen-mp3/scripts/mp3_tool.py`：**MP3 语音点歌子技能（已并入本包）**——`organize` 扫“歌名-歌手.mp3”文件夹自动建 TF 目录（**根目录平铺 `1.mp3`… 纯 ASCII 数字名**，`file=0`）+ 映射 + 配套 `.hd`；`generate` 单曲模板（默认 `folder=0`/`mode=single`）；`check` 校验 personalLib/UART1/初始化顺序/库 BUG 以及「点歌必须 `mode=0x01` 且 `file=0`、选曲前不许 `stop()`」；含停止/暂停/继续/切歌命令。用户要做语音点歌、TF 卡放歌、MP3 工程时先读它。**做点歌前还必须读 `tianwen-mp3/references/19-postmortem-pointsong.md`（2026-12-30 点歌事故复盘，8 条防复发硬约束）。**
- `references/19-asrpro-board-spec.md`：ASRPRO 开发板规格书要点——10 个 GPIO 完整管脚表、PA4=PG_EN 编程脚警示、3 路 UART/6 路 PWM 分配、供电电流约束。选引脚/接外设前先读。
- `references/53-pin-map.md` + `scripts/data/pin_map.json`：**ASRPRO 引脚唯一真源**（丝印↔芯片脚↔.hd PIN 数字↔PWM 通道↔复用↔雷区；profile：asrpro_v5 / asrpro_v5_servo6 / asrpro_plus / asr_pro_e）。`hd_lint.py <x.hd> [--profile ...]` 按它校验引脚：不在白名单报 ERROR、雷区脚 WARN（PA4 会提示 PC4 写 20）。写任何 PIN 字段前先查它，不要凭记忆填数字。
- `references/47-user-hardware-asrpro-expansion.md`：通用硬件参考（ASRPRO V5.0 主控 + 6路PWM舵机扩展板典型丝印/供电），引脚数字与 pin_map 对齐；个人装备以本地 `profile/profile.json` 为准。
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
- 官方 MCP 配置源：`{TWB}\mcp.json`、`{TWB}\twen\mcp.json`。
