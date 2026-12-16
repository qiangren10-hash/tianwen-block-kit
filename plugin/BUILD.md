# 插件打包说明（天问Block编程大师）

本目录是 WorkBuddy 插件的清单源文件。技能内容即仓库本体（AI-START-HERE.md、blocks/、knowledge-base/、corpus/、universal/）。

## 一键构建
把仓库内容按 Agent Plugins 1.0.0 结构组装：
```
tianwen-block-master/
├── .codebuddy-plugin/plugin.json   ← plugin/plugin.json
├── mcp.json                        ← plugin/mcp.json
├── README.md                       ← plugin/README.md
├── ai.workbuddy/assets/icon.svg    ← plugin/ai.workbuddy/assets/icon.svg
└── skills/tianwen-block/
    ├── SKILL.md                    ← 仓库 AI-START-HERE.md 为骨架的技能正文
    ├── AI-START-HERE.md            ← 仓库根
    ├── blocks/                     ← 仓库 blocks/
    ├── references/                 ← 仓库 knowledge-base/ + corpus/INDEX.md
    └── scripts/                    ← 仓库 universal/
```
构建后执行 plugin-creator 技能的 validate + register。
