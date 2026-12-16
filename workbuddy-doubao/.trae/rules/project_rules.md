---
description: 天问Block 单片机图形化编程项目规则。涉及 STC8/STC15/ASRPRO/ESP32C3/CH32V003 开发、.hd 图形工程、天问 C 代码时生效。
globs: **/*.hd,**/*.c,**/*.h,**/*.md
alwaysApply: false
---

# 天问Block 编程规则

本项目使用天问Block（好好搭搭）做单片机图形化编程。

## 芯片与标识

- 芯片标识用天问硬件英文标识：stc8（不是 stc8h）、stc12、stc15、stc32g、asrpro、esp32c3、ch32v003、apm32f103、c51。
- 不同芯片的寄存器、API、引脚定义完全不同，代码不可跨芯片照搬。
- 当前主板配置见 `C:\twenblock\board_config.json`（若在本机）。

## 查证优先（禁止臆造）

- 写程序前先查官方范例：`python universal/cli.py example-search <功能> <chip>` → `example-get`。
- 涉及寄存器/时序查手册：`manual-search` / `manual-get` 或 `stc-*` 系列。
- 第三方模块查 Arduino 库：`lib-search` / `lib-get` / `lib-code`。
- 知识库在本仓库 `knowledge-base/`，动手前读对应文档，不要凭记忆写 API、块类型、寄存器。

## .hd 图形工程

- `.hd` = 纯文本 Blockly XML（UTF-8），可直接生成/修改。
- 修改用 `python universal/hd_tool.py list|validate|set-field <工程.hd>`。
- 生成后必须 `validate` 校验；块类型对照 `knowledge-base/05-block-types-asrpro.md`，不要臆造。
- 保留文件尾部 edittype / officialLib / personalLib 注释。
- 成品 .hd 放 D 盘，告知用户在天问Block里"打开项目"加载。

## 语音芯片 ASRPRO

- 程序入口是 setup 块（语音配置）+ hardware_init + procedures_defnoreturn(ASR_CODE)。
- 识别分发用 controls_switch_case(asr_snid) 或 controls_if(logic_compare(asr_snid))。
- 语音伪注释 `//{speak:...}`、`//{vol:...}`、`//{ID:...}` 是编译配置，严禁删除。
- 中文显示用专用汉字函数，英文数字用普通 print，不可混用。
- 语音程序需先"生成模型"再下载，此步在软件内由用户完成。

## 能力边界

- 天问Block 无对外控制 API，无法远程操控 IDE 或烧录硬件。
- 只产出规范文件（.hd / C 源码 / 扩展库 / 技能），编译下载交由用户在软件内完成。
- 字符模式切图形模式前必须保存代码，否则丢失。
