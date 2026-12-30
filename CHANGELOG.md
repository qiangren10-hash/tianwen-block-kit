# Changelog

## [2.4] - 2026-12-30（修正 switch 默认分支：ELSE，不是 DO0）

### Fixed
- **`controls_switch_case` 默认分支字段修正**：天问生成器实际读取 `<statement name="ELSE">`，不读取 `DO0`。2.2/2.3 把默认分支写成 `DO0` 属于错误归因，`DO0` 会被静默忽略。现已统一改为 `ELSE`：
  - `tianwen-mp3/scripts/mp3_tool.py`：`generate` / `organize` 生成的点歌工程默认分支改为 `ELSE`。
  - `scripts/c2hd.py`：`switch` 反向生成同样改用 `ELSE`。
  - `tianwen-mp3/examples/播放音乐示例.hd`：按 2.4 生成器重新生成，switch 默认分支为 `ELSE`。
  - `tianwen-mp3/scripts/test_mp3_tool.py`：新增断言——`generate` 与 `organize` 生成的工程必须含 `ELSE` 且不得含 `DO0`。
  - 同步清理文档冲突：`tianwen-mp3/SKILL.md` 的 `tf-plan` 示例改为根目录平铺（`file=0`）；`mp3_tool.py` 的 `tf-plan` 提示不再推荐已废弃的文件夹路线与已停用的 `--group-by artist`。
- **历史归因更正**：2.2 的「测试六只回话是因为缺 DO0」更正为「`elseif` 少 1，末尾 `IF6/DO6` 缺失」；`DO0` 只是无效字段。文档同步修正：`tianwen-mp3/SKILL.md`、`tianwen-mp3/references/mp3-playbook.md`、`tianwen-mp3/references/19-postmortem-pointsong.md`、`AI使用指南.md`、`README.md`、`CHANGELOG.md`。

### Verified
- `tianwen-mp3/scripts/test_mp3_tool.py`：0 失败（含新 `ELSE`/`DO0` 断言）。
- `c2hd.py --demo`：生成工程的 switch 分支名为 `['ELSE', 'DO1', 'DO2']`，无 `DO0`。
- 示例工程 `check`：0 error / 0 warning。
- 全量回归：`test_twen_kit_regression.py` 2186 项、`test_officiallib_regression.py` 19 项、`test_pin_map_regression.py` 41 项、`test_p2_features.py` 57 项、`gen_counts.py --check` 全部 0 失败。

## [2.3] - 2026-12-30（点歌事故复盘入包）

### Added
- 新增 `tianwen-mp3/references/19-postmortem-pointsong.md`：点歌「点哪首都放第一首」事故复盘（正确/错误路线对照表、8 条失误与根因、8 条防复发硬动作）。
- `tianwen-mp3/SKILL.md` 新增「失败复盘（必读，防复发）」章节；`AI使用指南.md` 铁律零追加第二次事故说明 + 新增 6.9 复盘表；根 `SKILL.md` 的 MP3 子技能条目加了必读提示。
- 项目侧新增复盘报告：`D:\软小枣灯光秀\失误复盘_点歌问题_20261230.md`（桌面副本 `D:\软小枣_失误复盘_20261230.md`）。

### Changed
- 项目自检脚本健壮性：`check_combined.py` / `check_all.py` 在 TF 卡未插入时降级为提醒（不再误报 6 条“文件不存在”）；`软小枣一体机.hd` 重新生成并同步桌面（MD5 `A50389CDCE742745A1C9352DBE9AE909`）。

## [2.2] - 2026-12-30（推翻 2.1 的 0x00 结论）

> 2.1 写的「指定曲目必须 `set_mode 0x00`、每分支先 `stop()`、TF 卡用 `1-软小枣\` 文件夹 + `file=1`」是**错的**，以下为实机定论。

### Fixed
- **点歌可行路线（探针5 实测，V5.0 板；后续已复测六首全对）**：TF 卡**根目录**平铺纯 ASCII 数字名 `1.mp3`~`6.mp3` + `file=0` + `set_mode(0x01 单曲)` + `start()`，**选曲前不放 `stop()`**。
  - 实测不可行：`file=1` 文件夹 + `0x00`/`0x04` → 点哪首都落到第 1 首；选曲前带 `stop()` → 同样恒出第 1 首；中文名 FAT32 短名（`3-最佳~1.MP3`）认不到。
- `mp3_tool.py`：`generate` 默认 `--folder 0`、`--mode single`；`organize` 改为**根目录平铺输出 `1.mp3`/`2.mp3`…**（`--group-by artist` 停用并报错退出）；`check` 规则反转为「有 `file_song` 时必须 `mode=0x01` 且 `file=0`」。
- `test_mp3_tool.py`：新增「默认参数生成的工程直接过 check」「organize 产出根目录平铺 1..3.mp3 且 hd 过 check」「artist 分夹被拒绝」三项断言。
- **switch 结构 bug（生成器）**：`controls_switch_case` 的 `elseif` 少算 1，导致每个工程**最后一条命令只回话不执行**（实测「测试六」只回「好」）。现统一 `elseif=命令条数 else="1"` + `DO1..DON` + 默认 `ELSE`。**2.4 更正**：本版当时写的「缺 `DO0`」是错误归因，`DO0` 会被天问生成器忽略；正确默认分支字段是 `ELSE`。`scripts/c2hd.py` 也已同步修正。
- 技能包文档全量改写为新结论：`tianwen-mp3/SKILL.md`、`tianwen-mp3/references/mp3-playbook.md`（模式表/硬规则/第 4 节 TF 卡/4.5/5/5.5/6/7）、`AI使用指南.md`（6.2~6.8、7、10）、`references/18-asr-lu-mp3-library.md`、`SKILL.md`、`README.md`。

## [2.1] - 2026-12-30

### Added
- 新增 `tianwen-mp3/` 子技能并合并进主技能包：`organize`（歌名-歌手.mp3 文件夹 → TF 目录 + 映射 + 配套 `.hd`）、`generate`、`check`、`tf-plan`。
- 新增 `AI使用指南.md` 完整版指南。
- 新增扩展板综合知识库 `references/60-aspro-expansion-board-kb.md`。
- 新增 `README.md` / `VERSION` / `CHANGELOG.md` 仓库结构。
- MP3 播放打断：每点歌分支内置 `stop()`；提供声学打断（SDK 回声消除）说明。

### Changed
- **MP3 目录口径收口（重要）**：`organize` 的 `--group-by` 默认由 `artist` 改为 `none` —— 默认**一个项目一个文件夹**（`--folder-name 软小枣` → 卡上 `1-软小枣`，`file` 恒为 1），不再默认按歌手切夹（切夹会让 `file` 序号错位，正是「只有某一首能放」的诱因）。
- `organize` 生成文件名由 `1.mp3` 改为 `序号-歌名.mp3`（对齐厂家长音频样例 `1-兰亭序.mp3`）；新增 `--order name|mtime`（按文件名 / 按源文件修改时间≈放入顺序）；命令词自动去括号版本说明（`大东北我的家乡 (DJ何鹏版)` → `播放大东北我的家乡`，避免 12 字截断切出半截括号）。
- MP3 `organize` 省略 `--dest/--out` 时默认输出到桌面：`天问MP3_整理\`（TF卡根目录 + 播放音乐.hd + 映射表）；目录已存在时自动顺延 `_2`/`_3`，不覆盖旧结果。
- 文档口径统一：`mp3-playbook.md` 第 4 节、`17/18/60/48` 号参考文档、`tianwen-mp3/SKILL.md`、包 `README.md`、`AI使用指南.md` 6.2/6.3/6.4/6.7 —— 明确「厂家文档里的 `1-文件夹`/`2-文件夹` 只是**第 1/第 2 个文件夹**的占位示例名，真实目录可以是 `1-软小枣`、`1-陈奕迅`、`15-其他`；不要照抄成字面的 1-文件夹，也不要为凑 `file=2` 硬分两个夹」。三处副本已同步（MD5 校验一致）。
- P0–P2 改造落地：板型过滤、`officialLib` canonical、`pin_map` 引脚校验、中文同义词、板型注册表、统一计数、全命令 JSON/退出码、`who/get`、lint 加严、doctor 语义重构、去重 `blocks`、来源授权与 provenance、用户文档整理。
- 同步 4 个本机部署副本；清理一次性脚本、旧交付、临时目录与缓存文件。

### Fixed
- **选曲模式 0x01 导致"点哪首都放第一首"（根因级）**：点歌分支原来生成 `stop()` → `set_mode(0x01)` → `playMp3Folder(file,song)` → `start()`。实机复现：`set_mode` 为 `0x01` 时模块**忽略 folder/song**，一律从该目录第 1 首开始放，表现成"点歌没生效/点哪首都是第一首"（此前误判为采样率或卡结构问题）。厂家《出厂例程 V1.1》里凡指定 file/song 的样例 `set_mode` 全是 `0x00`/`0x02`/`0x04`，`0x01` 只出现在 `file=0` 根目录场景。
  - `mp3_tool.py`：`build_hd_commands` 的 `mode` 默认由 `single` 改为 `order`(0x00)，fallback 同步；`generate`/`tf-plan` 的 `--mode` 默认改 `order`；`check` 新增 ERROR 级校验「有 `asr_lu_mp3_file_song` 却把 `set_mode` 设成非 0x00/0x02/0x04」。
  - `check_combined.py`（项目侧）新增第 15 项：点歌工程 `set_mode` 必须全为 `0x00`。
  - 文档同步：`mp3-playbook.md` 2.1 表格加"能否配合选曲"列 + 硬规则框、5 节模板说明与示例、6 节失败对照加两行；`tianwen-mp3/SKILL.md` 硬规则新增最高优先级条目；`references/18-asr-lu-mp3-library.md` mode 表下补警告；`AI使用指南.md` 6 节 `--mode` 说明与 6.8 失败对照表改写（原"所有命令放同一首→folder 被忽略"的错误归因纠正为 mode=0x01）。
  - 三处 `mp3_tool.py` 副本已同步（MD5 一致），`test_mp3_tool.py` 0 失败，反例（人为改 0x01）能正确报 ERROR。
- **命名统一到「软小枣」**：`mp3_tool.py` 的 `wake` 默认值（4 处）与 12 个副本文档/脚本里的出厂词全部改为「软小枣」，文档层不再出现板厂出厂词；`AI使用指南.md` 补「命名口径：装置叫什么，唤醒词就叫什么」；6.6 的 `tf.json` 示例、6.7 长音频样例注、7 章交付模板统一改为「一个项目一个文件夹 `1-软小枣` / 1~6」口径，去掉按歌手分夹的示范。项目目录名与工程文件名保持原样（一次误改已完整恢复）。
- 新增项目 README：`D:\软小枣灯光秀\README.md`，写明命名规则、快速开始、TF 卡结构、文件地图与验证状态。
- `AI使用指南.md` 顶部新增「铁律零（最高优先级）」：先查本包知识库 → 知识库没有或与实测冲突**先问客户** → 客户也给不了才搜厂商一手资料 → 三级都拿不到就直接说“不确定”，禁止推断后讲成事实；附出口自检问句与禁止清单，并记录 2026-12-30 的真实事故。原「三句铁律」补为「四句铁律」。
- 重写 `AI使用指南.md` 6.7「TF 卡写入铁律」：明确 `song` 只由**复制进卡的先后顺序**决定；区分短音频样例与长音频样例；禁止套用 DFPlayer/DY-SV5W 的 `01`/`001` 规则；确立「`.hd` 映射表为唯一依据，卡跟着 hd 命名」的核对口径；收录 2026-12-30 的三次踩坑记录（拿短音频样例给歌定结构、套 DFPlayer 规则、把文件名数字当曲目号）。
- `AI使用指南.md` 6.8 失败对照表补充「只有某一首能放 / 所有命令放同一首」两行；修正「超 10/30 首乱 → 分文件夹」的错误归因。
- `references/50-tf-card-audio-guide.md` 补充「短音频 / 长音频 / DFPlayer 三类分开看」对照表与「以工程为准反查卡」核对方法。

### Removed
- 打包瘦身 1.6MB：移出与 `scripts/data/` 完全重复的 `references/_lib_block_map.json`、`_official_libs_all.json`、`_core_block_types.json`、`_errors.json`；移出旧快照 `references/_official_libs.json`、`_error_candidates.json`；移出抓取原始响应 `corpus/_provenance-search-results.json`；移出测试产物 `scripts/c2hd_test.hd`；移出重复语料 `corpus/.../Keil5代码__天问语音代码__天问语音代码.hd`；移出针对旧 `universal/` 目录结构、在当前包内恒失败的 `scripts/twb_regression.py`（`toolbox.py` 第 10 项改为"未随包提供"提示）。`corpus/_provenance-manifest.json` 因被 `test_p2_features.py` 引用而保留。
- 隐私清理：`mp3-playbook.md` 里的真实本机路径改为「厂家一手资料《ASRPRO V5.0 开发板资料说明》」，使 `test_p2_features.py` 的隐私标记检查恢复零命中。

### Verified
- 主技能 4 套回归 + `gen_counts --check` 全部通过。
- MP3 子技能三处副本自测 0 失败。
- 假音频端到端 `organize → check → hd_lint`：0 error / 0 warning。

### Not yet verified
- Windows 天问Block 导入/编译/烧录、ASRPRO V5.0 实板听感、真实歌曲文件夹、exe 重打包。