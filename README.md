# tianwen-block-kit

> 天问Block 图形化编程 AI 接入工具包：一套共享知识库 + 通用 MCP Server + 多平台适配，让各类 AI 都能查官方资料、读写 `.hd` 图形工程。

天问Block 是好好搭搭（twen51）出品的单片机图形化编程 IDE，覆盖 STC 全系列 51、32 位 ARM、RISC-V（ASRPRO 语音、ESP32C3、CH32V003 等）。本工具包把"查官方资料、生成图形工程、字符转图形、图形块注释查询"封装成可复用能力：同一套知识库提供四种形态——标准 MCP Server、零依赖 CLI、SKILL.md 技能、智能体提示词与项目规则，适配豆包、WorkBuddy、Trae、DeepSeek Harness、Claude 等客户端。

## 核心能力

1. 查官方资料：封装天问官方两个 MCP 服务的 16 个工具（范例代码、芯片手册、Arduino 库、STC 手册/论坛），无需登录。
2. 生成图形工程：天问 `.hd` 工程是纯文本 Blockly XML，可直接读写生成——用户在软件里打开即为图形编程模式。
3. 字符转图形：c2hd.py 把 C 代码反推回 .hd 图形工程，对天问自己生成的 ASRPRO 代码高保真还原（官方软件本身不支持此功能）。
4. 完整块注释：从软件源码提取 2871 个自带图形块的官方注释，AI 可精确查询。
5. 多平台适配：同一套知识库，提供 MCP Server / SKILL.md / 智能体提示词 / 项目规则四种形态。

## 仓库结构

```
tianwen-block-kit/
├── knowledge-base/          # 共享知识库（9 篇 + 索引）
│   ├── README.md
│   ├── 01-overview.md       生态概览
│   ├── 02-boards-and-chips.md  芯片标识对照
│   ├── 03-mcp-tools-reference.md  16 个官方 MCP 工具
│   ├── 04-hd-project-format.md  .hd 图形工程格式（核心）
│   ├── 05-block-types-asrpro.md  ASRPRO 块类型速查
│   ├── 06-dev-workflow.md    开发工作流
│   ├── 07-extension-library.md  扩展库制作
│   ├── 08-tianwen-skill-spec.md 元智技能规范
│   ├── 09-faq.md             FAQ
│   ├── 10-blocks-reference.md   2871个自带图形块的官方注释手册
│   ├── 11-annotated-examples.md 带逐行中文注释的官方示范代码
│   └── _blocks_raw.json         机器可读块定义数据
├── universal/               # 通用版：任何 MCP 客户端
│   ├── server.py           标准 MCP Server（stdio，19 个工具）
│   ├── cli.py              零依赖命令行工具
│   ├── find_mcp.py          内置 MCP 接口发现器（自动寻找接口位置）
│   ├── block_lookup.py      图形块注释查询器（2871个块）
│   ├── c2hd.py              字符编程→图形编程逆向转换器
│   ├── hd_understand.py     .hd 文件 AI 理解器（识别图形/字符，输出可读报告）
│   ├── intent_trace.py      意图推断器（代码+提示词→意图逆向+对齐+经验固化）
│   ├── tianwen_mcp_client.py  底层 MCP 客户端
│   ├── hd_tool.py           .hd 工程处理
│   ├── requirements.txt
│   └── README.md
├── deepseek-harness/        # DeepSeek Harness 版
│   ├── README.md
│   └── skills/tianwen-block/SKILL.md
└── workbuddy-doubao/        # WorkBuddy + 豆包版
    ├── README.md
    ├── doubao-agent-prompt.md   豆包智能体人设 + 知识库清单
    ├── .trae/rules/project_rules.md  Trae 项目规则
    └── skills/tianwen-block/    WorkBuddy 技能
        ├── SKILL.md
        ├── references/
        └── scripts/
└── packs/                   # ★ 分发出口（1.1.0 起）：三平台自包含包 + 更新检查
    ├── README.md            # 选哪个包、怎么下载（国内镜像）、怎么查更新
    ├── workbuddy-plugin/    # WorkBuddy 完整插件（知识库全内嵌）
    ├── deepseek-harness/    # dsh 技能包（自包含）
    ├── doubao/              # 豆包智能体提示词 ×3 + 知识库上传文件 44 个
    ├── generic/             # 通用全量包（知识库+块速查+语料库）
    └── update/              # version.json（远端真源）+ check-update.py（镜像降级检查）
```

## 快速开始

### 通用 MCP Server（推荐）

```bash
cd universal
pip install -r requirements.txt
```

客户端配置（command 用你的 python 路径）：
```json
{
  "mcpServers": {
    "tianwen": {
      "command": "python",
      "args": ["/绝对路径/universal/server.py"]
    }
  }
}
```

### 零依赖 CLI

```bash
python universal/cli.py tools
python universal/cli.py example-search LED stc8
python universal/cli.py example-get stc8 "3-2.语音控制板载LED"
python universal/cli.py hd-validate D:/your_project.hd
```

### 各平台安装（1.1.0 起统一走 packs/，自包含包）

- WorkBuddy：复制 `packs/workbuddy-plugin/tianwen-block-master/` 到本地市场目录，详见 [packs/workbuddy-plugin/安装说明.md](packs/workbuddy-plugin/安装说明.md)
- 豆包：按 [packs/doubao/README.md](packs/doubao/README.md) 建智能体并上传知识库（提示词×3 + 44 个 md）
- Trae：复制 `.trae/rules/project_rules.md` 到项目规则目录
- DeepSeek Harness：按 [packs/deepseek-harness/README.md](packs/deepseek-harness/README.md) 安装技能
- 其他 AI：直接用 [packs/generic/](packs/generic/README.md) 全量包
- 更新检查：`python packs/update/check-update.py`（走国内镜像降级链）

## 重要说明

- 天问Block 无对外控制 API，AI 无法远程操控 IDE 或烧录硬件，只能产出规范文件由用户在软件内导入/编译。
- 官方 MCP 服务地址：`http://zs.haohaodada.com/project/MTOKEN/mcp`、`https://help.stcaimcu.com/mcp`，无需登录。
- 芯片标识用硬件英文标识（stc8 而非 stc8h）。
- 所有资料来自实测验证，详见知识库。

## License

MIT
