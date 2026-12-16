# WorkBuddy + 豆包版

面向 WorkBuddy（腾讯）和豆包/Trae（字节）两个平台的适配。两者技能/规则格式相近，故放在同一目录。

## WorkBuddy 安装

1. 把 `skills/tianwen-block/` 复制到 WorkBuddy 用户技能目录：
   ```bash
   cp -r skills/tianwen-block ~/.workbuddy/skills/
   ```
2. （可选）把 MCP 配置合并进 `~/.workbuddy/mcp.json`：
   ```json
   {
     "mcpServers": {
       "tianwen-mtoken": {
         "type": "sse",
         "url": "http://zs.haohaodada.com/project/MTOKEN/mcp"
       },
       "stc-manual": {
         "type": "sse",
         "url": "https://help.stcaimcu.com/mcp"
       }
     }
   }
   ```
   新 MCP 需在连接器管理页点"信任"才激活。未激活时技能会自动用脚本降级。

技能内容：
- `SKILL.md`：入口
- `references/hd-project-format.md`：.hd 格式
- `references/tianwen-skill-spec.md`：元智技能规范
- `scripts/hd_tool.py`、`scripts/tianwen_mcp_client.py`：工具脚本

## 豆包智能体安装

本目录提供两个智能体人设：

- [doubao-agent-prompt.md](doubao-agent-prompt.md)：通用天问Block 编程助手
- [hd-reader-agent-prompt.md](hd-reader-agent-prompt.md)：专门的 **.hd 文件解读助手**，能区分图形/字符两种 .hd、读懂注释里的设计意图、和 c2hd 联动判断转图形可行性
- [intent-inference-agent-prompt.md](intent-inference-agent-prompt.md)：**意图推断助手**，输入代码 + 原始提示词，反推用户意图、做对齐矩阵、把反复提点的经验固化成可复用规格

复制人设指令到豆包智能体设定，把 `knowledge-base/*.md` 上传到知识库并开启知识库检索。

关键：豆包普通对话无法持久化知识库，必须"创建智能体 + 知识库"。

## Trae 项目规则安装

把 `.trae/rules/project_rules.md` 复制到你的项目 `.trae/rules/` 目录。Trae 规则字段为 `description`/`globs`/`alwaysApply`，后缀 `.md`。项目规则随 git 提交给团队，个人规则跟账号走，别混。

## 平台对照

| 平台 | 技能/规则形态 | 位置 |
| --- | --- | --- |
| WorkBuddy | SKILL.md | `~/.workbuddy/skills/` |
| 豆包 | 智能体人设 + 知识库 | 豆包网页/App 智能体管理 |
| Trae | 项目规则 .md | 项目 `.trae/rules/` |
| DeepSeek Harness | SKILL.md | dsh 技能目录（见 ../deepseek-harness）|
