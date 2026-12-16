# 通用包 · 给任何 AI 用

不做平台适配，把知识全量打包，任何能读文件的 AI（Cursor / Claude / 通义 / 任意对话窗口）都直接喂。

## 内容

```
generic/
├── AI-START-HERE.md        # 一页入口：任务路由表 + 6 条硬事实 + 目录地图
├── knowledge-base/         # 29 篇知识库（01 格式规范 → 28 ASRPRO 手册全文）
│   ├── golden-samples/     # 10 个黄金范本（含 .hd 原文）
│   └── sources-*           # 扩展库/pxt 协议溯源
├── blocks/                 # 15 板型块速查（3042 块直读表）
└── corpus/                 # 156 个真实 .hd 工程语料（INDEX.md 总表 + 溯源清单）
```

## 用法

1. 把整个 `generic/` 目录作为 AI 的工作区/上下文
2. AI 先读 `AI-START-HERE.md`，按任务路由表跳到对应文档
3. 写程序前查 `blocks/<板型>.md`，范例参考 `knowledge-base/golden-samples/`

## 更新

```bash
python ../update/check-update.py
```

或浏览器开镜像查版本：

```
https://gh-proxy.com/https://raw.githubusercontent.com/qiangren10-hash/tianwen-block-kit/main/packs/update/version.json
```

有新版重新下载 zip 覆盖即可。
