# Changelog

## [2.1] - 2026-12-30

### Added
- 新增 `tianwen-mp3/` 子技能并合并进主技能包：`organize`（歌名-歌手.mp3 文件夹 → TF 目录 + 映射 + 配套 `.hd`）、`generate`、`check`、`tf-plan`。
- 新增 `AI使用指南.md` 完整版指南。
- 新增扩展板综合知识库 `references/60-aspro-expansion-board-kb.md`。
- 新增 `README.md` / `VERSION` / `CHANGELOG.md` 仓库结构。
- MP3 播放打断：每点歌分支内置 `stop()`；提供声学打断（SDK 回声消除）说明。

### Changed
- P0–P2 改造落地：板型过滤、`officialLib` canonical、`pin_map` 引脚校验、中文同义词、板型注册表、统一计数、全命令 JSON/退出码、`who/get`、lint 加严、doctor 语义重构、去重 `blocks`、来源授权与 provenance、用户文档整理。
- 同步 4 个本机部署副本；清理一次性脚本、旧交付、临时目录与缓存文件。

### Verified
- 主技能 4 套回归 + `gen_counts --check` 全部通过。
- MP3 子技能三处副本自测 0 失败。
- 假音频端到端 `organize → check → hd_lint`：0 error / 0 warning。

### Not yet verified
- Windows 天问Block 导入/编译/烧录、ASRPRO V5.0 实板听感、真实歌曲文件夹、exe 重打包。