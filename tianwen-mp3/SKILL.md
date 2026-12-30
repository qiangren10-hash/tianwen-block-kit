---
name: tianwen-mp3
description: 天问Block ASRPRO V5.0 鹿小班 MP3（ASR_LU_MP3 用户库）操作技能：根据“语音点歌/播放/切歌/音量控制”等需求生成可直接导入的 .hd 播放工程，校验 MP3 工程（personalLib、UART1 PA2/PA3 复用、初始化顺序、音量/播放模式库 BUG、引脚冲突），以及规划 TF 卡音频目录与拖拽写入顺序。用户提到 ASRPRO 播放 MP3、鹿小班 MP3、ASR_LU_MP3、TF 卡点歌、MP3 语音播放工程时使用。
---

# 天问 MP3 操作技能（ASRPRO V5.0 / ASR_LU_MP3）

目标：让 AI 用确定性脚本生成/检查 MP3 工程，不手写易错的 XML。

## 工作流

1. **明确需求**（缺参数先问，别猜）：
   - 播放哪个文件夹/第几首：**2026-12-30 实机验证只有 `file=0`（TF 卡根目录、纯 ASCII 名 `1.mp3`~`6.mp3`）这一条路线能点哪首放哪首**；`folder=1/2/…` 文件夹路线实测点哪首都落到第 1 首，别再用
   - 播放模式：`single`(默认单曲, 0x01 —— 可行组合) / 其余 `single_loop`/`folder_loop`/`folder_single_loop`/`all_random`/`folder_random`/`order` 均未验证可行
   - 音量 0–100、唤醒词（默认“软小枣”——是本项目 IP 名，2~5 个字最灵；换别的名字用 `--wake` 覆盖；鹿小班出厂默认词是“小鹿小鹿”，本项目不用）、播放命令词（默认“播放音乐”）
2. **生成工程**：
   ```bash
   python scripts/mp3_tool.py organize --src 源音频目录
   # 省略 --dest/--out 时默认在桌面建：天问MP3_整理\TF卡根目录 + 播放音乐.hd + 映射表
   # 也可显式指定：
   python scripts/mp3_tool.py organize --src 源音频目录 --dest TF根目录 --out 播放音乐.hd
   # 或单首模板（可行组合：file=0 + mode single）：
   python scripts/mp3_tool.py generate --out 播放音乐.hd --folder 0 --song 1 --mode single --volume 45
   ```
   生成内容：setup（语音欢迎/休眠/唤醒词 + 播放、停止、暂停、继续、下一曲、上一曲、音量加减）、hardware_init（Serial1 PA2/PA3 115200 → mp3_init → mp3_reset）、ASR_CODE（设置音量 + switch 分支）。
   **switch 分支结构（2026-12-30 实机踩坑）**：`<mutation elseif="N" else="1"/>` 的 N 必须等于命令条数；`IF0=asr_snid`、`IF1..IFN` 对应命令、`DO1..DON` 对应动作，**必须有 `DO0`（else 分支）**。少写 DO0 或 elseif 少算 1，会导致**最后一条命令只回话不执行**（实测：说「测试六」只回「好」不出声）。
3. **校验**：
   ```bash
   python scripts/mp3_tool.py check 播放音乐.hd --json
   ```
   若装了天问技能包，再跑强 lint（优先）：
   ```bash
   python <tianwen-block>/scripts/hd_lint.py 播放音乐.hd --profile asrpro_v5 --json
   ```
   `check` 报 ERROR 必须先修；WARN 给用户说明。
4. **TF 卡音频整理**：
   ```bash
   python scripts/mp3_tool.py tf-plan --manifest tf.json
   ```
   manifest 示例（**推荐单夹：一个项目一个文件夹，file 恒为 1**）：
   ```json
   {"root": [],
    "folders": [{"name": "1-软小枣", "folder": 1,
                 "files": ["1-淘汰.mp3", "2-稳稳的幸福.mp3", "3-最佳损友.mp3"]}]}
   ```
   只有曲目真超过 30 首（或分专辑）才写成多个 folders；那时 `folder` 号变了，`.hd` 里的 `file` 要同步改。
   输出拖拽顺序表和 `file/song` 参数映射；发现文件名带 `一二三四五六七八九`、重名、超量会警告。
5. **交付**：把 `.hd` 路径、参数摘要、校验结果、TF 卡写入顺序一起告诉用户；提醒在 Windows 天问Block 里导入并上板验证（未上板前不要声称已编译/已烧录通过）。

## 硬规则（脚本已检查，但 AI 必须记住）

- 板型尾注释：`<!-- edittype="asr_pro" -->`（V5.0 开发板）；使用 MP3 块必须 `<!-- personalLib="["ASR_LU_MP3"]" -->`；本库不需要 officialLib（保持 `[]`）。
- 串口：UART1，**PA2=TX、PA3=RX，115200**；必须保留 `serial_begin Serial1 PA_2 PA_3 115200` 或两个 `gpio_funmode FORTH_FUNCTION`（PIN 2/3），否则 MP3 通信失败。
- 初始化顺序：串口配置 → `asr_lu_mp3_init` →（可选模式）→ `asr_lu_mp3_reset`。
- **选曲（2026-12-30 实机踩坑，最高优先级）**：能点哪首放哪首的**唯一实测可行组合**是：TF 卡根目录放纯 ASCII 数字名 `1.mp3`~`6.mp3`，`asr_lu_mp3_file_song` 填 `file=0, song=1~6`，`asr_lu_mp3_set_mode` 填 `0x01`（单曲），且**选曲前不放 `stop()`**。实测：`file=1` 文件夹 + `mode 0x00`/`0x04` 全部只放第 1 首；选曲前带 `stop()` 也恒出第 1 首。`check` 已把「mode 必须 0x01、file 必须 0」做成 ERROR 级校验。
- **歌曲打断（两层）**：① 逻辑层：点歌分支写 `set_mode(0x01)`→`file_song(0,N)`→`start()`，不写 `stop()`（新歌直接顶掉旧歌，实测可行）；「停止播放/暂停播放/继续播放」单独用 stop/pause/start；② 声学层：播放中想用唤醒词打断长语音，需要按编程手册在 SDK `user_config.h` 打开回声消除（打断）并 rebuild 烧录，软件工程里改不了，只能提示用户。
- **库 BUG**：`asr_lu_mp3_set_vol` 和 `asr_lu_mp3_set_mode` 不能放在 `setup` / `hardware_init`（系统初始化），要放在 `ASR_CODE` 或命令分支；否则可能重复播报根目录 1 号文件。
- 音量两套：MP3 `volume(0–100)` 与 ASRPRO 播报音量 `vol_set(1–7)` 独立。
- TF 卡（2026-12-30 实测）：**根目录直接放 `1.mp3`、`2.mp3`…（纯 ASCII 数字名）**，`file=0`，`song` 即文件名里的数字。中文短名（如 `3-最佳~1.MP3`）会让模块认不到；`1-软小枣\` 这类文件夹路线实测失败，别再推荐。
- 引脚冲突：PA4 同时是下载/编程脚、板载 WS2812 灯、舵机座之一；PA2/PA3 被 MP3 的 UART1 占用，别再分配给其他串口外设；PC4 非 5V 耐压；3V3 输出 ≤10mA。
- 禁止自动操作 IDE/烧录/格式化 TF 卡；需要导入库或烧录时先让用户确认。

## 失败复盘（2026-12-30 点歌事故，必读，防复发）

> 事故：6 首点歌只有第 1 首能放，其余全落到第 1 首，反复 6 轮才修好。完整复盘见 `references/19-postmortem-pointsong.md`。
> 根因不是「参数没试对」，而是**流程错了**。以后做 MP3 点歌，下面 8 条是硬约束：

1. **先看现场**：TF 卡目录结构、文件名（含 FAT32 短名/中文名）、工程里真实写的 `file/song/mode/stop`，不要凭记忆先改参数。
2. **只相信实机**：任何参数结论必须有「对照探针 + 实机回放」；没有就只写「未验证」，**不得写成硬规则**，更不得写进 `check` 报 ERROR。
3. **一次只改一个变量**：卡结构 / 文件名 / `file` / `mode` / `stop` 分开测。
4. **不把未验证推断写进知识库**：写规则必须附「已验证（实测）」证据；推测标「待验证」。本包 2.1 曾把「必须 0x00」写成最高优先级硬规则，是典型反例。
5. **改规则时五件套一起改**：默认参数（`generate`/`organize`）、生成器模板、示例工程、校验脚本、文档——否则会出现「默认生成的工程连自己的 check 都过不了」。
6. **逐字段对照厂家例程**：`<mutation elseif="命令条数" else="1"/>`、`IF0=asr_snid`、`IF1..IFN`、`DO0..DON`（**缺 `DO0` 或 `elseif` 少 1，最后一条命令只回话不执行**）。
7. **交付前用自己生成的工程跑自己的 check**，必须 0 error；不把验证推给用户。
8. **失败后停止「换个参数再试」**：按「卡 → 文件名 → 参数 → 协议块结构 → 生成器」逐层定位，再动手。

## 文件

- `scripts/mp3_tool.py`：`generate` / `check` / `tf-plan`（全部支持 `--json` 的只有 check/tf-plan；generate 输出文本）。
- `references/mp3-playbook.md`：块定义、模式/控制取值、排错、需求示例、硬件要点。
- `references/19-postmortem-pointsong.md`：2026-12-30 点歌事故复盘（反面教材 + 防复发清单）。
- `scripts/test_mp3_tool.py`：自测（生成→check→tf-plan→可选 hd_lint）。