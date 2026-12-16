---
name: tianwen-block
description: 天问Block（好好搭搭 twen51 出品的单片机图形化编程软件）开发接入技能。当需要给 STC8/STC15/STC12/STC32G/ASRPRO/ESP32C3/CH32V003 等开发板做图形化编程、查询天问官方范例或芯片手册、生成或修改 .hd 图形工程、制作天问自定义图形库或元智技能时，应使用本技能。提供官方 MCP 工具调用方法、.hd 工程生成能力、开发工作流与知识库索引。
---

# 天问Block 图形编程接入

## 概述

天问Block 是好好搭搭出品的单片机图形化 IDE，通过拖拽积木块自动生成 C 代码。本技能让 Agent 具备接入天问生态的能力：查官方范例/手册、生成 .hd 图形工程、制作扩展库与技能。

## 知识库

详细资料在仓库 `knowledge-base/`，按需读取对应文档，不要凭记忆臆造块类型或 API：

- `01-overview.md` 生态概览
- `02-boards-and-chips.md` 芯片标识对照
- `03-mcp-tools-reference.md` 16 个官方 MCP 工具参数
- `04-hd-project-format.md` .hd 图形工程格式（核心）
- `05-block-types-asrpro.md` ASRPRO 块类型速查
- `06-dev-workflow.md` 开发工作流
- `07-extension-library.md` 扩展库制作
- `08-tianwen-skill-spec.md` 元智技能规范
- `09-faq.md` FAQ
- `10-blocks-reference.md` 全部自带图形块的官方注释（2871 个，从软件源码提取）—— 确认块 type/参数/官方说明时必查
- `11-annotated-examples.md` 带逐行中文注释的官方示范代码 —— 理解代码↔图形块↔配置对应关系

块查询：`python universal/block_lookup.py search <关键词> [主板]` / `get <主板> <type>`，从 2871 个块里快速检索，数据源 `knowledge-base/_blocks_raw.json`。

字符转图形：`python universal/c2hd.py <代码.cpp> <输出.hd>`，把 C 代码反推回 .hd 图形工程（ASRPRO 高保真）。原理、可逆边界见 `12-code-to-blocks.md`。用户要"代码变积木/字符转图形"时用。

理解任意 .hd：`python universal/hd_understand.py <工程.hd>`，自动识别图形XML还是字符代码，解析语音配置/引脚/状态机/设计意图并判断转图形可行性。用户发来 .hd 要你看懂时先用它，详见 `13-hd-understanding.md`。

意图推断：`python universal/intent_trace.py <代码.hd> --prompt <提示词.txt>`，从代码+原始提示词反推用户意图（功能/硬件/架构/质量），输出对齐矩阵和固化经验。用户要"看懂我意图/对齐提示词"时用，详见 `14-intent-inference.md`。

## 接入能力

### 1. 查官方资料（MCP）

若会话中有 `tianwen-mtoken` / `stc-manual` MCP 工具，直接用；否则用 `universal/tianwen_mcp_client.py` 脚本降级：

```bash
python universal/cli.py example-search LED stc8
python universal/cli.py example-get stc8 "3-2.语音控制板载LED"
python universal/cli.py manual-search "PWM 分频" stc8
python universal/cli.py stc-files
```

写程序前先查范例，这是编译通过率的最高保障。chip 必须用硬件英文标识（stc8 而非 stc8h），见知识库 02。

### 2. 生成 / 修改 .hd 图形工程（核心）

天问图形工程 `.hd` = 纯文本 Blockly XML，可直接生成。用户在软件里"打开项目"加载即为图形编程模式。

- 格式规范见 `knowledge-base/04-hd-project-format.md`，动手前必读。
- 用 `universal/hd_tool.py` 处理：list 列块 / validate 校验 / set-field 改字段。
- 不确定块 type/字段时对照 `05-block-types-asrpro.md` + 真实样本，不要臆造。
- 生成文件放用户 D 盘，把路径告诉用户。

### 3. 制作扩展库与元智技能

- 图形扩展库 XML + 代码模板：见 `07-extension-library.md`。
- 天问元智 SKILL.md 技能（放 `C:\twenblock\twen\modules\<主板>\`）：见 `08-tianwen-skill-spec.md`。

## 工作流

1. 确认芯片（未指定用当前配置 `C:\twenblock\board_config.json`）。
2. `example_search` → `example_get` 取标准范例。
3. 涉及底层查 `manual_*` 或 `stc_*`。
4. 外接模块查 `arduino_*`。
5. 产出 .hd 工程或 C 源码（放 D 盘）。
6. 告知用户在软件内编译/烧录——Agent 无法远程烧录硬件。

## 边界

- 天问Block 无对外控制 API，不可远程操控 IDE 或烧录。
- 语音配置伪注释（如 `//{speak:...}`）看似注释实为配置，不可删。
- 字符模式切图形模式前须保存，否则代码丢失。
