# Changelog

## 1.1.0 — 2026-12-16

- **三平台分发包正式化**：`packs/` 下的 workbuddy-plugin / deepseek-harness / doubao / generic 四个包全部自包含，互不依赖仓库其他目录
- **更新机制**：`update/version.json`（远端真源）+ `update/check-update.py`（镜像降级链检查脚本），各包 README 附手动查版本方式
- **下载源改为国内镜像**：gh-proxy.com（实测可用）→ jsDelivr → ghfast.top → ghproxy.net → raw 直连，按序降级
- 豆包知识库子集：44 个纯 md 文件（1.3MB），块速查改名「块速查-板型.md」便于豆包检索
- WorkBuddy 插件版本号 1.0.0 → 1.1.0

## 1.0.0 — 2026-12

- 插件「天问Block编程大师」首次打包：1 技能 + 2 官方 MCP 连接器
- 知识库 29 篇、块速查 15 板型 3042 块、语料库 156 工程、黄金范本 10 个
