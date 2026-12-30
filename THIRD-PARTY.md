# 第三方内容清单（THIRD-PARTY）

| 类别 | 位置 | 来源 | 获取日期 | 授权状态 | 处理建议 |
|---|---|---|---|---|---|
| 官方文档/例程 | `docs-twdocs/`（158 份） | 天问官方站/安装目录 | unknown（历史整理） | 未核实，版权归官方 | 仅学习/索引用，不单独再分发 |
| 官方库 XML/块定义 | `references/_official_libs*.json`、`references/_blocks_raw.json`、`scripts/data/` | 天问Block 安装目录 `libraris_company` 等 | unknown | 未核实，版权归官方 | 作为互操作数据随包引用需注明来源 |
| 官方出厂例程 | 不在包内；回归测试可用环境变量 `TWEN_V5_EXAMPLE` 指向本机官方例程 | 本机天问Block 安装目录 | — | 版权归官方 | 只在本地对照，不打包 |
| GitHub 社区 .hd 语料 | `corpus/`（153 个） | GitHub 公开仓库（逐条见 `corpus/PROVENANCE.md`） | unknown（历史采集） | **全部 unknown**，版权归各作者 | 再分发前逐条核实 LICENSE，或只保留链接 |
| 天问 AI 使用指南等说明 | `AI使用指南.md` 等 | 随包整理/官方说明混合 | unknown | 未核实 | 对外发布前复核 |
| 维护者原创脚本/模板 | `scripts/`、`profile/`、`docs-user/` | 本包维护者 | 2026-12 | MIT（见 `LICENSE`） | 可自由使用/修改 |

## 抽查可追溯性（10 条示例）

见 `corpus/PROVENANCE.md` 登记表（每条含 repo、path、size、source_url、license、collected_at）。
抽检方式：任选 10 行，浏览器打开 `source_url` 应能看到对应仓库与文件；`license` 均为 unknown，
需查该仓库根目录 LICENSE 后人工更新 `corpus/_provenance-manifest.json`。

## 来源标注规则

- 官方资料：标注“来源：天问官方（安装目录/官网），日期 unknown”。
- 社区工程：标注 repo + 原始路径 + 采集日期；未知就写 unknown，**不猜测许可证**。
- 论坛案例：保留帖子链接，不搬运正文。