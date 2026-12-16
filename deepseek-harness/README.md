# DeepSeek Harness 版

DeepSeek Harness（dsh）是开源可组合 Agent 框架，技能兼容 Anthropic 风格 SKILL.md。

## 安装

把 `skills/tianwen-block/` 整个目录复制到 dsh 的技能目录之一：

```bash
# 项目级（推荐，跟随仓库）
cp -r skills/tianwen-block <你的项目>/.dsh/skills/

# 或用户级
cp -r skills/tianwen-block ~/.dsh/skills/
```

不同 dsh 版本的技能目录可能为 `.dsh/skills/` 或 `skills/`，以你安装的版本为准（`dsh --profile web --dump-config` 可查看配置）。

## 组成

- `skills/tianwen-block/SKILL.md`：技能入口，含触发条件、工作流、知识库索引。
- 依赖的工具脚本在同仓库 `universal/` 目录，需让 dsh 能访问到（可把整个仓库作为工作区打开）。

## 知识库引用

SKILL.md 里引用的 `knowledge-base/*.md` 是相对本仓库根目录的路径。使用时确保 dsh 的工作区包含整个 tianwen-block-kit 仓库。

## 配套 MCP（可选）

如需在 dsh 里直接调用官方工具，可在 dsh 的 MCP 配置里加入：

```json
{
  "mcpServers": {
    "tianwen": {
      "command": "python",
      "args": ["<仓库>/universal/server.py"]
    }
  }
}
```

或用本仓库 `~/.workbuddy/mcp.json` 里的 SSE 直连配置。
