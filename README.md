# 天问Block AI 技能包 v2.4

> 让 AI 接入天问Block 图形化编程：查块 / 查库 / 查报错 / 生成与校验 `.hd` 工程，并内置 **ASRPRO V5.0 MP3 语音点歌**子技能。
>
> **版本：2.4**（2026-12-30）
> **品牌声明**：本仓库是第三方社区整理的资料与工具集合，**非天问Block官方发布**，与好好搭搭 / twen51 官方无隶属或授权关系。软件与芯片文档著作权归各自权利人，详见 [NOTICE](NOTICE)、[LICENSE](LICENSE)、[THIRD-PARTY.md](THIRD-PARTY.md)。

---

## 📦 下载（Releases）

| 版本 | 说明 | 下载 |
|---|---|---|
| **v2.4（Latest）** | 修正 switch 默认分支为 `ELSE`（`DO0` 无效），生成器/示例/测试/文档全量同步 | [tianwen-block_MP3_v2.4.zip](https://github.com/qiangren10-hash/tianwen-block-kit/releases/download/v2.4/tianwen-block_MP3_v2.4.zip) |
| v2.3 | 点歌事故复盘入包，文档/脚本防复发条款齐全 | [tianwen-block_MP3_v2.3.zip](https://github.com/qiangren10-hash/tianwen-block-kit/releases/download/v2.3/tianwen-block_MP3_v2.3.zip) |
| v2.2 | 推翻 v2.1 的「必须 0x00」结论，改为根目录 + `file=0` + `0x01` + 无 `stop()` | [tianwen-block_MP3_v2.2.zip](https://github.com/qiangren10-hash/tianwen-block-kit/releases/download/v2.2/tianwen-block_MP3_v2.2.zip) |
| v1.2.0 | 早期完整包（含语料/旧工具） | [tianwen-block-kit.zip](https://github.com/qiangren10-hash/tianwen-block-kit/releases/download/v1.2.0/tianwen-block-kit.zip) |

也可以直接 `git clone` 仓库，或用 `git checkout v2.2` / `git checkout v2.3` / `git checkout v2.4` 切到对应版本。

---

## 🆕 改了什么（v2.4 / v2.3 / v2.2）

### v2.4 —— 修正 switch 默认分支为 `ELSE`（2026-12-30）

- 经天问生成器源码复核，`controls_switch_case` 的默认分支字段是 **`ELSE`**；此前写的 `DO0` 不会被读取。
- 同步修改：`tianwen-mp3/scripts/mp3_tool.py`（`generate` / `organize`）、`scripts/c2hd.py`、示例工程 `tianwen-mp3/examples/播放音乐示例.hd`、`tianwen-mp3/scripts/test_mp3_tool.py`（新增 `ELSE`/无 `DO0` 断言）。
- 文档同步：`tianwen-mp3/SKILL.md`、`mp3-playbook.md`、`19-postmortem-pointsong.md`、`AI使用指南.md`、`README.md`、`CHANGELOG.md`；并更正 2.2 关于「测试六只回话是缺 DO0」的错误归因（实际是 `elseif` 少 1、缺 `IF6/DO6`）。

### v2.3 —— 点歌事故复盘入包（2026-12-30）

- 新增 `tianwen-mp3/references/19-postmortem-pointsong.md`：把「点哪首都放第一首」整场事故的经过、根因、修正、实机证据写成复盘。
- `tianwen-mp3/SKILL.md` 新增「失败复盘（必读，防复发）」章节，8 条硬约束。
- `AI使用指南.md` 铁律零追加第二次事故说明，新增 6.9 复盘表；根 `SKILL.md` 的 MP3 条目加必读提示；`mp3-playbook.md` 第 6 节前加复盘指引。
- 顺手修正 `references/18` 里残留的「文件夹 + 拖入顺序」旧口径，以及使用指南第 11 节的发布状态。

### v2.2 —— 推翻 v2.1 的 0x00 结论，改走根目录路线（2026-12-30）

**唯一实测能点歌的路线（ASRPRO V5.0，软小枣 探针5 六首全对）**：

```text
TF 卡根目录：1.mp3 ~ 6.mp3（纯 ASCII 数字名，中文名认不到）
选曲链：设音量 → set_mode(0x01 单曲) → file_song(file=0, song=N) → start()
硬要求：file 必须是 0、mode 必须是 0x01、选曲前不放 stop()
实测不可行：file=1 文件夹 + 0x00/0x04 → 点哪首都出第 1 首；选曲前带 stop() → 同样恒出第 1 首
```

- `tianwen-mp3/scripts/mp3_tool.py`：`generate` 默认 `--folder 0` / `--mode single`；`organize` 改为根目录平铺（`--group-by artist` 直接报错退出）；`check` 规则反转为「有 file_song 必须 mode=0x01 且 file=0」。
- `tianwen-mp3/scripts/test_mp3_tool.py`：新增 3 项断言（默认 folder=0 / 模式 single / 带 folder 或 mode 不符即报错）。
- `scripts/c2hd.py`：`switch` 的 `elseif="命令条数"` 改为 `elseif="命令条数" else="1"`，补齐末尾 `IFN/DON` 与默认 `ELSE` 分支——否则最后一条命令词执行不到（表现就是「只回好、不放歌」）。注：2.2 曾误写为 `DO0`，2.4 已更正为 `ELSE`。
- 文档全量改写：`tianwen-mp3/SKILL.md`、`mp3-playbook.md`、`AI使用指南.md`（6.2~6.8 / 7 / 10）、`references/18`、`references/17/48/50/60`、根 `SKILL.md`、`README.md`、`CHANGELOG.md`。
- 示例 `tianwen-mp3/examples/播放音乐示例.hd` 按新路线重新生成。
- 其它顺手修复：`twen.py` 系工具里 `detect_twb.py` 临时导出改到系统 temp、`toolbox.py` 缺 `twb_regression.py` 时不再报错、计数快照更新为语料 152。

完整记录见 [CHANGELOG.md](CHANGELOG.md)。

---

## ✨ 包里有什么

- **完整知识库**：14 个真实板型 / 2 个伪分类，块原始条目 3207、去重 1052；官方库块条目 5748、并集块类型 4379；文档 158 篇、语料工程 152 个。
- **统一工具入口 `twen.py`**：`doctor / boards / search / who / libinfo / get / err / docs / sample / lint / twb / version`，全部支持 `--json` 与统一退出码。
- **强校验 `scripts/hd_lint.py`**：假块名、缺库、officialLib 写法、字段名、id 重复、缺头文件、SDK 惯用法、引脚白名单一次拦完。
- **P0–P2 工程化改造**：板型过滤、`officialLib` 唯一 canonical 写法、`pin_map.json` 引脚真源、中文同义词、板型注册表、统一计数、去重 blocks、数据更新/权限/来源授权说明、个人 profile 与包分离。
- **扩展板知识库**：`references/60-aspro-expansion-board-kb.md` —— ASRPRO V5.0 开发板 / 扩展板电气参数、16 脚定义、板载资源（PA4 WS2812、锂电、J1 麦克风跳线、3V3 ≤10mA）、MP3/TF 卡 BUG、6 路舵机扩展板引脚与排错。
- **MP3 语音点歌子技能 `tianwen-mp3/`**：
  - 输入「歌名-歌手.mp3」音频文件夹 → 建 TF 卡目录（**根目录平铺 `1.mp3`、`2.mp3`… 纯 ASCII 数字名，`file` 恒 0**）、生成映射表；
  - 联动生成可直接导入的 `.hd` 语音点歌工程（`ASR_LU_MP3` 个人库）；
  - 支持播放/停止/暂停/继续/上一曲/下一曲/音量加减；
  - **点歌链**：`set_mode(0x01)` → `file_song(0, song)` → `start()`，**不先 stop()**；声学打断（播放中说话唤醒）给出 SDK 开启回声消除的说明与边界。
- **完整 AI 使用指南**：[AI使用指南.md](AI使用指南.md) —— 命令、工作流、MP3、TF 卡铁律、排错、验证层级、禁止项、回归清单。

---

## 🚀 快速开始

环境要求：Python 3.6+（Windows 推荐 `-X utf8` 避免中文输出乱码）；完整校验/烧录还需要本机安装天问Block（探测不到时由 `doctor` 提示，不影响知识库查询）。

```powershell
git clone https://github.com/qiangren10-hash/tianwen-block-kit.git
cd tianwen-block-kit

# 1. 自检（core.ok=true 即知识库可用；IDE 未装不算失败）
python -X utf8 twen.py doctor --json

# 2. 查板型、查块
python -X utf8 twen.py boards --json
python -X utf8 twen.py search 舵机 asrpro --json
python -X utf8 twen.py get asrpro servo_write --json

# 3. 校验 .hd
python -X utf8 scripts/hd_lint.py 你的工程.hd --profile asrpro_v5 --json
```

先读 **[AI使用指南.md](AI使用指南.md)**，新会话入口见 [AI-START-HERE.md](AI-START-HERE.md)，主技能说明见 [SKILL.md](SKILL.md)。

---

## 🎵 MP3 语音点歌

> 动手前必读：`tianwen-mp3/references/19-postmortem-pointsong.md`（事故复盘，防复发）。

### 一键整理 TF 卡 + 生成配套 `.hd`

源文件夹放 `歌名-歌手.mp3`，运行：

```powershell
python -X utf8 tianwen-mp3/scripts/mp3_tool.py organize `
  --src "D:\music\我的歌曲"
```

省略 `--dest/--out` 时默认输出到桌面：

```text
桌面\天问MP3_整理\
├── TF卡根目录\1.mp3、2.mp3、3.mp3…   # 根目录平铺纯 ASCII 数字名，直接复制到卡根目录
├── 播放音乐.hd
├── 播放音乐_tfmap.json
└── 播放音乐_tfmap.md
```

也可继续显式指定：

```powershell
python -X utf8 tianwen-mp3/scripts/mp3_tool.py organize `
  --src "D:\music\我的歌曲" `
  --dest "D:\music\TF卡根目录" `
  --out "D:\music\播放音乐.hd" `
  --order mtime --mode single --volume 60 --wake 软小枣
```

输出：
- TF 卡目录：`1.mp3`（淘汰）、`2.mp3`（稳稳的幸福）…（根目录平铺、`file=0`；文件夹路线实测不可用，`--group-by artist` 已停用）
- 映射表：`播放音乐_tfmap.json` / `播放音乐_tfmap.md`
- 播放工程：`播放音乐.hd`（含每首歌的语音命令与控制命令）

### 校验

```powershell
python -X utf8 tianwen-mp3/scripts/mp3_tool.py check "D:\music\播放音乐.hd" --json
python -X utf8 scripts/hd_lint.py "D:\music\播放音乐.hd" --profile asrpro_v5 --json
```

### 关键约束（脚本会检查，AI 必须知道）

- 尾注释：`edittype="asr_pro"`、`officialLib="[]"`、`personalLib="["ASR_LU_MP3"]"`；
- UART1：`PA2=TX`、`PA3=RX`、`115200`；初始化顺序：串口配置 → `asr_lu_mp3_init` →（可选模式）→ `asr_lu_mp3_reset`；
- `set_vol` / `set_mode` 禁止放 `setup` / `hardware_init`（库 BUG，否则会重复播根目录 1 号歌）；
- TF 卡：**根目录 `1.mp3`、`2.mp3`… 纯 ASCII 数字名**，`song` 就是文件名里的数字；不能含中文名（FAT32 短名认不到），也不能指望按文件夹或拖入顺序编号（实测恒出第 1 首）；
- 选曲链顺序固定：`set_mode(0x01 单曲)` → `set_file_song(file=0, song=N)` → `start()`；**选曲前不要放 `stop()`**；
- 播放打断：控制命令里的 `stop()` 可以保留（手动停止用）；声学层打断需在 SDK `user_config.h` 打开回声消除并 rebuild 烧录，`.hd` 改不了。

详见 [tianwen-mp3/SKILL.md](tianwen-mp3/SKILL.md)、[tianwen-mp3/references/mp3-playbook.md](tianwen-mp3/references/mp3-playbook.md)、[tianwen-mp3/references/19-postmortem-pointsong.md](tianwen-mp3/references/19-postmortem-pointsong.md)。

---

## 📁 目录结构

```text
tianwen-block-kit/
├── README.md                     # 本文件
├── AI使用指南.md                 # ★ AI 完整使用指南（v2.4）
├── AI-START-HERE.md              # 一页入口与路由
├── SKILL.md                      # 天问Block 主技能
├── VERSION                       # 2.4
├── CHANGELOG.md                  # 版本记录
├── twen.py / twen.cmd / twen.sh  # Python 统一工具入口
├── scripts/
│   ├── hd_lint.py                # 工程强校验器
│   ├── twen_kit.py               # 查询/检索核心
│   ├── gen_counts.py             # 计数一致性检查
│   ├── data/                     # board_registry / synonyms / pin_map / 快照
│   └── test_*.py                 # 回归测试
├── tianwen-mp3/                  # ★ MP3 语音点歌子技能
│   ├── SKILL.md
│   ├── references/mp3-playbook.md
│   ├── references/19-postmortem-pointsong.md   # 点歌事故复盘（必读）
│   ├── scripts/mp3_tool.py
│   ├── scripts/test_mp3_tool.py
│   └── examples/播放音乐示例.hd
├── references/                   # 板型块表 + 深度文档 + 扩展板总表
├── docs-twdocs/                  # 官方文档整理层
├── docs-user/                    # 用户向说明
├── corpus/                       # 语料工程与来源清单
├── profile/                      # 个人配置模板（不内置个人档案）
├── blocks/                       # 块数据指针说明
├── LICENSE / NOTICE / THIRD-PARTY.md
```

> 个人配置放包外 `profile/profile.json`（模板见 `profile/profile.example.json`），仓库不内置任何个人路径/硬件档案。

---

## ✅ 验证状态（2026-12-30）

| 项目 | 结果 |
|---|---|
| `test_twen_kit_regression.py` | 2186 项，0 失败 |
| `test_officiallib_regression.py` | 19 项，0 失败 |
| `test_pin_map_regression.py` | 41 项，0 失败（V5 出厂例程 SKIP） |
| `test_p2_features.py` | 57 项，0 失败 |
| `gen_counts.py --check` | 一致 |
| `tianwen-mp3/scripts/test_mp3_tool.py` | 0 失败（含 `ELSE` 默认分支、无 `DO0`、默认参数与 `organize` 回归） |
| `scripts/c2hd.py --demo` | `switch` 默认分支为 `ELSE`，无 `DO0` |
| 端到端：假音频 `organize → check → hd_lint` | 0 error / 0 warning |
| `hd_lint.py --profile asrpro_v5`（4 个软小枣工程） | 全部「可以导入软件」 |
| **实机：ASRPRO V5.0 + 探针5（六首点歌）** | **六首全对**：①淘汰 ②稳稳的幸福 ③最佳损友 ④指纹 ⑤卡农 ⑥大东北（含上次只回「好」的第 6 条） |

**尚未验证（明确边界）**：
- Windows 天问Block 里软小枣一体机的导入 / 编译 / 烧录；
- 一体机 33 条命令词的实板听感（目前只对点歌链做过探针5 实机验证）；
- exe 重打包（当前仅源码包，按之前约定暂不重打包）。

---

## 🧭 文档导航

| 想做什么 | 去哪看 |
|---|---|
| 让 AI 快速会用整套工具 | [AI使用指南.md](AI使用指南.md) |
| 一页入口 / 任务路由 | [AI-START-HERE.md](AI-START-HERE.md) |
| 主技能能力与约束 | [SKILL.md](SKILL.md) |
| 语音点歌 / TF 卡整理 | [tianwen-mp3/SKILL.md](tianwen-mp3/SKILL.md) |
| 点歌为什么总出错（复盘） | [tianwen-mp3/references/19-postmortem-pointsong.md](tianwen-mp3/references/19-postmortem-pointsong.md) |
| 扩展板参数 / 引脚 / MP3 坑 | [references/60-aspro-expansion-board-kb.md](references/60-aspro-expansion-board-kb.md) |
| 数据口径 | [references/55-data-counts.md](references/55-data-counts.md) |
| 数据更新流程 | [references/56-data-update.md](references/56-data-update.md) |
| 转载/来源授权 | [corpus/PROVENANCE.md](corpus/PROVENANCE.md)、[THIRD-PARTY.md](THIRD-PARTY.md) |

---

## 🛠 回归测试

```powershell
cd scripts
python -X utf8 test_twen_kit_regression.py
python -X utf8 test_officiallib_regression.py
python -X utf8 test_pin_map_regression.py
python -X utf8 test_p2_features.py
python -X utf8 gen_counts.py --check
cd ..
python -X utf8 tianwen-mp3/scripts/test_mp3_tool.py
```

---

## 📌 版本

当前版本：**2.4**（见 [VERSION](VERSION) 与 [CHANGELOG.md](CHANGELOG.md)）。

历史：`v2.4`（2026-12-30，switch 默认分支改为 `ELSE`）→ `v2.3`（2026-12-30，复盘入包）→ `v2.2`（2026-12-30，点歌路线改为根目录+0x01）→ `v2.1`（2026-12-30，合并 MP3 子技能）→ `v1.2.0`（2026-12-16）。

## 📄 License

见 [LICENSE](LICENSE)、[NOTICE](NOTICE)、[THIRD-PARTY.md](THIRD-PARTY.md)。第三方资料与语料来源授权状态见 `corpus/PROVENANCE.md`。
