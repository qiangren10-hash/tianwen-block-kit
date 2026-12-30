# MP3 操作手册（ASRPRO V5.0 + ASR_LU_MP3 鹿小班 MP3）

## 1. 硬件前提

- 板子：ASRPRO V5.0 开发板（板载 MP3 芯片 + TF 卡槽 + 喇叭 + 麦克风）；主控参数见天问技能包 `references/60-aspro-expansion-board-kb.md`。
- 供电：3.6–5.5V，建议 >500mA；喇叭接 2.00 间距 SPK 口；电池不要插麦克风口。
- 串口：UART1 与 MP3 芯片通信，**PA2=TX、PA3=RX，115200**。
- 代码引用：个人库 `personalLib="["ASR_LU_MP3"]"`，无需 officialLib。

## 2. 六个图形块（type）

| type | 字段 | 说明 |
|---|---|---|
| `asr_lu_mp3_init` | `uart`=Serial1（也支持 Serial2/Serial） | 初始化 MP3 串口 |
| `asr_lu_mp3_set_mode` | `uart`, `mode` | 设置播放模式（见下表） |
| `asr_lu_mp3_file_song` | `uart`, `file`(math_number), `song`(math_number) | 选择目录/曲目 |
| `asr_lu_mp3_set` | `uart`, `set` | 播放控制（见下表） |
| `asr_lu_mp3_reset` | `uart` | 复位 MP3 |
| `asr_lu_mp3_set_vol` | `uart`, `vol`(0~100) | 设置 MP3 音量（与系统播报音量独立） |

### 播放模式 mode

| 显示 | 值 | 2026-12-30 实测结论 |
|---|---|---|
| 指定播放 | `0x00` | 配 `file=1` 文件夹路线时：**点哪首都出第 1 首**（已弃用） |
| 单曲播放 | `0x01` | ✅ **可行**：配 `file=0` 根目录 `1.mp3`~`6.mp3`，点哪首放哪首（探针5 六首全对） |
| 单曲循环 | `0x02` | 未验证 |
| 全文件循环 | `0x03` | 未验证 |
| 指定文件循环 | `0x04` | 配 `file=1` 实测仍出第 1 首（已弃用） |
| 全文件随机 | `0x05` | 未验证 |
| 指定文件随机 | `0x06` | 未验证 |

> **硬规则（2026-12-30 实机验证）**：唯一可行组合是
> **TF 卡根目录纯 ASCII 数字名 `1.mp3`~`6.mp3` + `file=0` + `set_mode(0x01)` + `start()`，且选曲前不放 `stop()`**。
> 实测：带 `stop()` 的、走 `file=1` 文件夹的（配 0x00/0x04）全部只放第 1 首。
> `mp3_tool.py check` 已把「mode 必须 0x01、file 必须 0」做成 ERROR 级校验。

### 播放控制 set

`start()` 播放/继续、`pause()` 暂停、`stop()` 停止、`previous()` 上一曲、`next()` 下一曲、`volumeUp()` 音量加一、`volumeDown()` 音量减一。

## 3. 初始化顺序与库 BUG

正确顺序（hardware_init）：
1. `serial_begin Serial1 TX=PA_2 RX=PA_3 baud=115200`（或两个 `gpio_funmode FORTH_FUNCTION` PIN=2、3）
2. `asr_lu_mp3_init`（Serial1）
3. （可选）`asr_lu_mp3_set_mode`
4. `asr_lu_mp3_reset`

**BUG**：`asr_lu_mp3_set_vol`、`asr_lu_mp3_set_mode` 不要放进 `setup` / `hardware_init`（系统应用初始化），否则可能重复播报根目录 1 号文件。模板把 `set_vol` 放在 `ASR_CODE` 开头，`set_mode` 放在播放命令分支里。

## 4. TF 卡规则（2026-12-30 实机定论）

**唯一实测可行的写法**：

```
SD卡根目录/
├─ 1.mp3   ← 淘汰
├─ 2.mp3   ← 稳稳的幸福
├─ 3.mp3   ← 最佳损友
├─ 4.mp3   ← 指纹
├─ 5.mp3   ← 卡农
└─ 6.mp3   ← 大东北
```

- 文件名**纯 ASCII 数字** `1.mp3`~`6.mp3`，`song` 就是名字里的数字，`file` 固定填 `0`。
- 中文名（`1-淘汰.mp3` 这种，FAT32 短名会变成 `3-最佳~1.MP3`）实测认不到。
- 文件夹路线（`1-软小枣\` + `file=1`）配 `0x00`/`0x04` 实测**点哪首都落到第 1 首**，已废弃。
- 不要把根目录的 `1.mp3` 和文件夹里的同名混为一谈 —— 工程只认 `file=0` 根目录。

⚠ **不要套用 DFPlayer / DY-SV5W 的 `01` / `001.mp3` 规则**。

## 4.5 歌曲打断播放（必须考虑）

1. **逻辑层打断（已内置在模板）**：点歌分支 = `set_mode(0x01)` → `file_song(0, song)` → `start()`，**不写 `stop()`**（实测带 stop 恒出第 1 首，新歌靠 start 直接顶掉旧歌）。停止播放=`stop()`、暂停播放=`pause()`、继续播放=`start()`；“下一曲/上一曲”直接切歌。
2. **声学层打断（播放中说话识别）**：ASRPRO 默认关闭回声消除打断，喇叭正在放歌时麦克风可能听不到唤醒词/命令。编程手册附录三：在 `asr_pro_sdk→projects→offline_asr_sample→src→user_config.h` 打开回声消除模块（1 开启，默认 0），再在 `project_file/Rebuild.bat` 执行 rebuild 全编译并烧录；之后才能用唤醒词打断正在播报的长语音。此项影响固件，图形 .hd 里改不了，需用户确认后另行操作。

## 5. 生成模板说明

`mp3_tool.py generate` 生成的工程：
- `setup`：语音配置（小蝶-清新女声）+ 欢迎/休眠 + `asr_id` 词条：
  - 0 唤醒词（默认“软小枣”）、1 “播放音乐”、2 “停止播放”、3 “下一曲”、4 “上一曲”、5 “增大音量”、6 “减小音量”
- `hardware_init`：`serial_begin` → `asr_lu_mp3_init` → `asr_lu_mp3_reset`
- `procedures_defnoreturn` `NAME=ASR_CODE`：`asr_lu_mp3_set_vol` + `controls_switch_case`（切换 `asr_snid`）
  - 1：set_mode(0x01) → file_song(0, song) → start()（默认 mode=single，file=0，见 2.1 硬规则）
  - 2：stop()；3：next()；4：previous()；5：volumeUp()；6：volumeDown()
  - **switch 结构**：`<mutation elseif="N" else="1"/>`（N=命令条数）、`IF0=asr_snid`、`IF1..IFN` + `DO1..DON`、默认分支必须是 **`ELSE`**；`DO0` 会被生成器忽略。最后一条命令只回话时应查 `elseif` 和末尾 `IFN/DON`
- 尾注释：`edittype="asr_pro"`、`officialLib="[]"`、`personalLib="["ASR_LU_MP3"]"`。

参数：
```bash
python scripts/mp3_tool.py generate --out out.hd \
  --folder 0 --song 1 --mode single --volume 45 --wake 软小枣 --play-word 播放音乐
```
注意：只生成模板，不会替你操作 IDE/烧录；改词条或换曲目请重新生成或让 AI 在模板上改（改后必须 `check`）。

## 5.5 organize 默认输出

```bash
python scripts/mp3_tool.py organize --src 源音频目录
```

省略 `--dest` / `--out` 时自动在桌面创建 `天问MP3_整理\`：`TF卡根目录\1.mp3、2.mp3…`（**根目录平铺，纯 ASCII 数字名**）、`播放音乐.hd`、`播放音乐_tfmap.json`、`播放音乐_tfmap.md`。若该目录已存在且非空，自动顺延为 `天问MP3_整理_2`、`_3`…，不覆盖旧结果。也可显式传 `--dest`、`--out`。

关键参数：

| 参数 | 默认 | 说明 |
|---|---|---|
| `--group-by` | `none` | 只支持 `none`（根目录平铺 `file=0`）；`artist` 已停用（文件夹路线实测不可用，传了直接报错退出） |
| `--folder-name` | — | 已废弃（旧文件夹路线残留参数，不再生效） |
| `--order` | `name` | `name`=按文件名；`mtime`=按源文件修改时间（≈你放进文件夹的顺序） |
| `--mode` | `single` | 默认 `single`(0x01)，与 `file=0` 搭配 |
| `--dest` 文件放置 | — | 把 `TF卡根目录\` 里的 `1.mp3`… 直接复制到 TF 卡**根目录**，不要建子文件夹 |

命令词自动去掉括号里的版本说明（`大东北我的家乡 (DJ版)` → `播放大东北我的家乡`）。

> 本节是 2026-12-30 点歌事故（点哪首都放第一首）的沉淀，完整根因与防复发清单见 `references/19-postmortem-pointsong.md`。

## 6. 常见失败对照

| 现象 | 原因 | 处理 |
|---|---|---|
| 导入后缺块/缺库 | 没声明 `personalLib` 或没导入用户库 | 尾注释加 `personalLib="["ASR_LU_MP3"]"`；天问Block 添加扩展→用户库→本地导入 `ASR_LU_MP3.zip` |
| 播放无声/无反应 | 串口复用没配、PA2/PA3 被占、MP3 未初始化、喇叭没接 | 查硬件初始化顺序与接线；确认 UART1 115200 |
| 一开机重复播 1 号歌 | 音量/播放模式放在系统初始化 | 移到 `ASR_CODE`/命令分支 |
| 播错歌/全放第 1 首 | TF 卡用了中文文件名或放进子文件夹；或 `mode` 不是 0x01；或选曲前有 `stop()` | 根目录 `1.mp3`… + `file=0` + `0x01` + 无 stop；`check` 直接报 ERROR |
| **点哪首都放第一首** | `file=1` 文件夹路线、或 `mode` 0x00/0x04、或带 `stop()` | 改根目录路线（见 2.1 硬规则）；`check` 报 ERROR |
| 某首没声、别的正常 | `.hd` 的 `song` 在卡上根目录找不到对应 `N.mp3` | 对表：`song=N` ↔ 根目录 `N.mp3` |
| 最后一条命令只回话不执行 | `controls_switch_case` 的 `elseif` 少 1、末尾 `IFN/DON` 缺失 | `elseif=命令条数`、`IF0=asr_snid`、补齐 `DO1..DON`；默认分支用 `ELSE` 而非 `DO0` |
| 音量调了没用 | 把 MP3 的 0–100 与系统 vol_set 1–7 搞混 | 用 `asr_lu_mp3_set_vol` 或 volumeUp/Down |
| 导入失败报 XML/BOM | 文件被带 BOM 或手改坏 | 另存 UTF-8 无 BOM；运行 `mp3_tool.py check` 与 `hd_lint.py` |

## 7. 需求说法示例

- “烧个语音点歌：说软小枣唤醒，说播放 2 号歌就放 2 号曲，音量 60，支持停止/切歌/音量加减。”
  → `generate --folder 0 --song 2 --mode single --volume 60 --wake 软小枣 --play-word 播放音乐`
- “帮我整理 TF 卡目录并配套生成 .hd。”
  → `organize --src 源目录`（产出根目录 `1.mp3…` + 配套 .hd）

## 8. 验证边界

- 已做：生成与 `mp3_tool.py check`、天问技能包 `hd_lint.py --profile asrpro_v5` 静态校验（0 error/0 warn）。
- 未做：Windows 天问Block 导入、编译、真机烧录与听感测试 —— 需要用户 Windows 实机与硬件，不能口头保证。