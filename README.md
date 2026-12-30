# 天问Block AI 技能包 v2.1

> 让 AI 接入天问Block 图形化编程：查块 / 查库 / 查报错 / 生成与校验 `.hd` 工程，并内置 **ASRPRO V5.0 MP3 语音点歌**子技能。
>
> **版本：2.1**（2026-12-30 合并版）
> **品牌声明**：本仓库是第三方社区整理的资料与工具集合，**非天问Block官方发布**，与好好搭搭 / twen51 官方无隶属或授权关系。软件与芯片文档著作权归各自权利人，详见 [NOTICE](NOTICE)、[LICENSE](LICENSE)、[THIRD-PARTY.md](THIRD-PARTY.md)。

---

## ✨ v2.1 有什么

- **完整知识库**：14 个真实板型 / 2 个伪分类，块原始条目 3207、去重 1052；官方库块条目 5748、并集块类型 4379；文档 158 篇、语料工程 153 个。
- **统一工具入口 `twen.py`**：`doctor / boards / search / who / libinfo / get / err / docs / sample / lint / twb / version`，全部支持 `--json` 与统一退出码。
- **强校验 `scripts/hd_lint.py`**：假块名、缺库、officialLib 写法、字段名、id 重复、缺头文件、SDK 惯用法、引脚白名单一次拦完。
- **P0–P2 工程化改造**：板型过滤、`officialLib` 唯一 canonical 写法、`pin_map.json` 引脚真源、中文同义词、板型注册表、统一计数、去重 blocks、数据更新/权限/来源授权说明、个人 profile 与包分离。
- **扩展板知识库**：`references/60-aspro-expansion-board-kb.md` —— ASRPRO V5.0 开发板 / 扩展板电气参数、16 脚定义、板载资源（PA4 WS2812、锂电、J1 麦克风跳线、3V3 ≤10mA）、MP3/TF 卡 BUG、6 路舵机扩展板引脚与排错。
- **MP3 语音点歌子技能 `tianwen-mp3/`**：
  - 输入“歌名-歌手.mp3”音频文件夹 → 自动按歌手建 TF 卡目录、重命名音频、生成映射表；
  - 联动生成可直接导入的 `.hd` 语音点歌工程（`ASR_LU_MP3` 个人库）；
  - 支持播放/停止/暂停/继续/上一曲/下一曲/音量加减；
  - **打断逻辑**：点歌分支先 `stop()` 再起播；声学打断（播放中说话唤醒）给出 SDK 开启回声消除的说明与边界。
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

## 🎵 MP3 语音点歌（v2.1 新增）

### 一键整理 TF 卡 + 生成配套 `.hd`

源文件夹放 `歌名-歌手.mp3`，运行：

```powershell
python -X utf8 tianwen-mp3/scripts/mp3_tool.py organize `
  --src "D:\music\我的歌曲" `
  --dest "D:\music\TF卡根目录" `
  --out "D:\music\播放音乐.hd" `
  --group-by artist --mode single --volume 60 --wake 小鹿小鹿
```

输出：
- TF 卡目录：`1-歌手A/1.mp3`、`2-歌手B/1.mp3`…（按歌手分组，可 `--group-by none`）
- 映射表：`播放音乐_tfmap.json` / `播放音乐_tfmap.md`
- 播放工程：`播放音乐.hd`（含每个歌手 / 每首歌的语音命令与控制命令）

### 校验

```powershell
python -X utf8 tianwen-mp3/scripts/mp3_tool.py check "D:\music\播放音乐.hd" --json
python -X utf8 scripts/hd_lint.py "D:\music\播放音乐.hd" --profile asrpro_v5 --json
```

### 关键约束（脚本会检查，AI 必须知道）

- 尾注释：`edittype="asr_pro"`、`officialLib="[]"`、`personalLib="["ASR_LU_MP3"]"`；
- UART1：`PA2=TX`、`PA3=RX`、`115200`；初始化顺序：串口配置 → `asr_lu_mp3_init` →（可选模式）→ `asr_lu_mp3_reset`；
- `set_vol` / `set_mode` 禁止放 `setup` / `hardware_init`（库 BUG，否则会重复播根目录 1 号歌）；
- TF 卡文件序号 = 拖入顺序，必须按映射**逐首复制**，文件名不能含中文数字“一二三四五六七八九”；
- 播放打断：逻辑层每分支 `stop()` 已内置；声学层需在 SDK `user_config.h` 打开回声消除并 rebuild 烧录，`.hd` 改不了。

详见 [tianwen-mp3/SKILL.md](tianwen-mp3/SKILL.md) 与 [tianwen-mp3/references/mp3-playbook.md](tianwen-mp3/references/mp3-playbook.md)。

---

## 📁 目录结构

```text
tianwen-block-kit/
├── README.md                     # 本文件
├── AI使用指南.md                 # ★ AI 完整使用指南（v2.1）
├── AI-START-HERE.md              # 一页入口与路由
├── SKILL.md                      # 天问Block 主技能
├── VERSION                       # 2.1
├── CHANGELOG.md                  # 版本记录
├── twen.py / twen.cmd / twen.sh  # Python 统一工具入口
├── scripts/
│   ├── hd_lint.py                # 工程强校验器
│   ├── twen_kit.py               # 查询/检索核心
│   ├── gen_counts.py             # 计数一致性检查
│   ├── data/                     # board_registry / synonyms / pin_map / 快照
│   └── test_*.py                 # 回归测试
├── tianwen-mp3/                  # ★ MP3 语音点歌子技能（已合并）
│   ├── SKILL.md
│   ├── references/mp3-playbook.md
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
| `tianwen-mp3/scripts/test_mp3_tool.py` | 0 失败（合并包内 + 独立/用户副本） |
| 端到端：假音频 `organize → check → hd_lint` | 0 error / 0 warning |

**尚未验证（明确边界）**：
- Windows 天问Block 导入 / 编译 / 烧录；
- ASRPRO V5.0 实板播放与听感测试；
- 真实歌曲文件夹实测；
- exe 重打包（当前仅源码包，按用户之前要求暂不重打包）。

---

## 🧭 文档导航

| 想做什么 | 去哪看 |
|---|---|
| 让 AI 快速会用整套工具 | [AI使用指南.md](AI使用指南.md) |
| 一页入口 / 任务路由 | [AI-START-HERE.md](AI-START-HERE.md) |
| 主技能能力与约束 | [SKILL.md](SKILL.md) |
| 语音点歌 / TF 卡整理 | [tianwen-mp3/SKILL.md](tianwen-mp3/SKILL.md) |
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

当前版本：**2.1**（见 [VERSION](VERSION) 与 [CHANGELOG.md](CHANGELOG.md)）。

## 📄 License

见 [LICENSE](LICENSE)、[NOTICE](NOTICE)、[THIRD-PARTY.md](THIRD-PARTY.md)。第三方资料与语料来源授权状态见 `corpus/PROVENANCE.md`。