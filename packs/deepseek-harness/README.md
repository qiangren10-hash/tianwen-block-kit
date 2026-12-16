# DeepSeek Harness (dsh) 包

Anthropic 风格 SKILL.md 技能包，**自包含**：知识库、块速查、工具脚本全在 `skills/tianwen-block/` 里，不需要额外挂仓库。

## 安装

把 `skills/tianwen-block/` 整个目录复制到 dsh 的技能目录之一：

```bash
# 项目级（推荐，跟随仓库）
cp -r skills/tianwen-block <你的项目>/.dsh/skills/

# 或用户级
cp -r skills/tianwen-block ~/.dsh/skills/
```

不同 dsh 版本的技能目录可能为 `.dsh/skills/` 或 `skills/`，以你安装的版本为准（`dsh --profile web --dump-config` 可查看）。

## 内容

- `SKILL.md`：技能入口，触发条件、工作流、知识库索引
- `references/`：29 篇知识库 + 黄金范本（含 .hd 原文）
- `blocks/`：15 板型块速查
- `scripts/`：hd_tool / c2hd / block_lookup / hd_understand 等（零依赖 Python）

## 可选 MCP（直连官方工具）

在 dsh 的 MCP 配置里加：

```json
{
  "mcpServers": {
    "tianwen": {
      "command": "python",
      "args": ["<本包路径>/skills/tianwen-block/scripts/tianwen_mcp_client.py"]
    }
  }
}
```

不加也行——SKILL.md 会在没有 MCP 时自动用脚本降级。

## 更新

```bash
python ../update/check-update.py
```

有新版本就重新下载 zip，覆盖技能目录即可（版本号看 SKILL.md 顶部或 packs/VERSION）。
