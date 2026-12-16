# 天问Block知识包 · 三平台分发总入口

> 本目录是唯一分发出口。所有要给别的 AI / 平台用的东西，都在这四个包里，每个包自包含，互不依赖仓库其他目录。

## 选哪个？

| 你在哪用 | 下载哪个包 | 形态 |
| --- | --- | --- |
| WorkBuddy（本机已装） | `workbuddy-plugin/` | 完整 Agent Plugin（1技能+2官方MCP连接器），知识库全内嵌 |
| DeepSeek Harness (dsh) | `deepseek-harness/` | SKILL.md 技能包（Anthropic 风格），知识库+脚本全内嵌 |
| 豆包 | `doubao/` | 3 个智能体提示词 + 44 个知识库上传文件（纯 md） |
| 其他任何 AI（Cursor/Claude/任意对话） | `generic/` | 全量：知识库29篇 + 块速查15板型 + 156语料工程 + AI-START-HERE |

## 怎么下载（国内镜像）

整仓 zip（含全部四包 + 语料库）：

```
https://gh-proxy.com/https://github.com/qiangren10-hash/tianwen-block-kit/archive/refs/heads/main.zip
```

备用（按顺序试）：

```
https://ghfast.top/https://github.com/qiangren10-hash/tianwen-block-kit/archive/refs/heads/main.zip
https://ghproxy.net/https://github.com/qiangren10-hash/tianwen-block-kit/archive/refs/heads/main.zip
```

## 怎么检查更新

在 `packs/` 目录下运行：

```bash
python update/check-update.py
```

- 自动走镜像链（gh-proxy.com → jsDelivr → ghfast.top → ghproxy.net → raw直连），第一个通的生效
- 有新版本时打印下载镜像链接和覆盖步骤，退出码 2
- 各平台包内部也各带一份说明（豆包/通用包没有 Python 环境，按各自 README 手动查）

## 版本

当前 **1.1.0**（2026-12-16）。变更记录见 `CHANGELOG.md`，远端真源是 `update/version.json`。

## 注意

- 豆包普通对话无法持久知识库，必须"创建智能体 + 上传知识库"，见 `doubao/README.md`
- WorkBuddy 插件更新后需在连接器管理页重新信任激活；未激活 MCP 时技能自动脚本降级
- 本目录随 git 入库；豆包推送 main 之后，镜像下载和 version.json 才对外生效
