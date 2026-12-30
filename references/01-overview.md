# 01 天问Block 生态概览

## 是什么

天问Block 是好好搭搭（twen51 / haohaodada）出品的单片机图形化编程 IDE。通过拖拽图形积木块自动生成 C/C++ 代码，支持一键编译下载，面向 STC 全系列 51 单片机、32 位 ARM、RISC-V 内核开发板。

- 官网：https://www.twen51.com/  /  https://www.haohaodada.com/new/twen51
- 官方资料知识库：https://www.yuque.com/twen51
- AI 编程助手指南：https://www.yuque.com/twen51/ai
- 官方社区论坛：https://www.tianwen51.com/new/bbs/
- 官方 GitHub 组织：https://github.com/Haohaodada-official（8 个仓库，均为 pxt/好搭Bit 生态，非天问Block；协议价值见 [22 篇](22-official-github-ecosystem.md)）

## 两种编程模式

| 模式 | 工程文件 | 说明 |
| --- | --- | --- |
| 图形编程 | `.hd`（Blockly XML 文本） | 左侧拖拽积木，右侧实时生成 C 代码；本工具包核心能力 |
| 字符编程 | C/C++ 源码 | 直接写代码，支持补全、搜索 |

同一工程可在两模式间切换（切回图形前需保存代码，否则丢失）。

## 支持芯片

STC89/90、STC12、STC15、STC8、STC16、STC32G 等 51 系列；ASRPRO 语音芯片；ESP32C3；CH32V003/103/208 RISC-V；APM32F103；Vision 等。详见 [02-boards-and-chips.md](02-boards-and-chips.md)。

## 软件组成

- 内置编译器、下载器，STC8/STC16 一键编译下载
- 图形化串口绘图工具，绘制数据波形
- 汉字显示自动取模
- 项目云保存、个人中心、范例代码、项目中心
- 自定义图形库、字符库管理
- AI 版内置"天问元智"AI 编程助手（右侧机器人图标，需登录）

## 目录结构（安装版）

安装目录默认 `C:\twenblock`，主程序 `twenblock.exe`，版本配置见 `version.json`。顶层按主板分目录（asrpro / c51 / stc12 / stc15 / stc32g / esp32c3 / ch32v003 等），每个主板目录含：

- `lib/`：核心驱动库（.h）
- `memory/`：存储/掉电记忆相关
- `modules/`：元智 AI 自定义技能（SKILL.md）
- `myLib/`：用户自定义扩展库驱动
- `out/`：编译产物 hex/bin/map
- `tools/`：烧录/配置工具脚本
- `main.c`、`Makefile`、`build.bat`（编译）、`flash.bat`（烧录）、`rebuild.bat`
- `board_config.json`（顶层）：当前主板、下载方式、工作区、模式

## 版本快照锚点（2026-12-16 本机核对）

- 软件：天问Block AI版（主窗口标题「天问Block_AI_2026冬季正式版」）
- 版本号：**V0.2.12**（启动画面与 `version.json` 双核对一致）
- 安装路径：`C:\twenblock\twenblock.exe`；版本配置 `C:\twenblock\version.json` = `{"version":"0.2.12"}`
- 自带官方范例：`device\<板型>\local-example\`，共 14 板型 1376 个 `.hd`（官方范例，非网上用户分享例程）

| 板型目录 | .hd 数 | 板型目录 | .hd 数 |
| --- | --- | --- | --- |
| apm32f103 | 103 | stc12 | 13 |
| asr_pro | 152 | stc15 | 47 |
| asr_pro_e | 48 | stc32g | 122 |
| c51 | 66 | stc32g144k | 172 |
| ch32v003 | 139 | stc8 | 117 |
| ch32v103 | 106 | tw32f003 | 97 |
| ESP32C3 | 90 | Vision | 104 |

- 板型手册：`device\<板型>\doc\` 下为 PDF（`*_core.pdf` 核心手册、`*_axiom_doc.pdf` 图形库说明、数据手册 PDF）；**安装目录内没有 STC32G / ESP32 的 docx 资料**，docx 需另从官方站点或论坛获取。

## AI 如何接入天问

天问Block 本身没有对外控制 API，无法远程操控 IDE 或一键烧录。AI 的协作方式只有三类：

1. 查询资料：调用官方 MCP（范例代码、芯片手册、Arduino 库、STC 手册/论坛）。
2. 产出文件：生成 `.hd` 图形工程或 C 源码，用户导入软件。
3. 扩展生态：制作图形扩展库、元智 SKILL.md 技能，用户放到对应目录。

本工具包把这三类都封装好了。
