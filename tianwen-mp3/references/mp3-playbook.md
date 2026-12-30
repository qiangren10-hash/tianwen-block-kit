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

| 显示 | 值 |
|---|---|
| 指定播放 | `0x00` |
| 单曲播放（默认） | `0x01` |
| 单曲循环 | `0x02` |
| 全文件循环 | `0x03` |
| 指定文件循环 | `0x04` |
| 全文件随机 | `0x05` |
| 指定文件随机 | `0x06` |

### 播放控制 set

`start()` 播放/继续、`pause()` 暂停、`stop()` 停止、`previous()` 上一曲、`next()` 下一曲、`volumeUp()` 音量加一、`volumeDown()` 音量减一。

## 3. 初始化顺序与库 BUG

正确顺序（hardware_init）：
1. `serial_begin Serial1 TX=PA_2 RX=PA_3 baud=115200`（或两个 `gpio_funmode FORTH_FUNCTION` PIN=2、3）
2. `asr_lu_mp3_init`（Serial1）
3. （可选）`asr_lu_mp3_set_mode`
4. `asr_lu_mp3_reset`

**BUG**：`asr_lu_mp3_set_vol`、`asr_lu_mp3_set_mode` 不要放进 `setup` / `hardware_init`（系统应用初始化），否则可能重复播报根目录 1 号文件。模板把 `set_vol` 放在 `ASR_CODE` 开头，`set_mode` 放在播放命令分支里。

## 4. TF 卡规则

- 固件不读文件名里的数字，**文件序号 = 拖进 TF 卡的先后顺序**（第一首拖入=1，第二首=2…）。
- 一条一条复制，禁止全选批量拖入（会打乱顺序）。
- 目录：`0`=根目录；`1-文件夹`、`2-文件夹`=数字命名的子目录。
- 文件名不能含汉字“一二三四五六七八九”，会影响识别导致乱播报。
- 推荐结构：
  ```
  TF 根/
  ├─ 1-文件夹/ 1-文件.mp3 2-文件.mp3 ...
  └─ 2-文件夹/ 1-文件.mp3 2-文件.mp3 ...
  ```
  `asr_lu_mp3_file_song` 的 file=目录号（0 根目录/1/2…），song=该目录第几首。
- 9 张 2M 板注意总音频容量（历史经验：替换音频总量尽量 1.5MB 以内，以实测为准）。

## 4.5 歌曲打断播放（必须考虑）

1. **逻辑层打断（已内置在模板）**：任何点歌分支先执行 `asr_lu_mp3_set stop()`，再 `set_mode` → `file_song` → `start()`；停止播放=`stop()`、暂停播放=`pause()`、继续播放=`start()`；说“下一曲/上一曲”会直接切歌。这样上一首不会和新歌叠着播。
2. **声学层打断（播放中说话识别）**：ASRPRO 默认关闭回声消除打断，喇叭正在放歌时麦克风可能听不到唤醒词/命令。编程手册附录三：在 `asr_pro_sdk→projects→offline_asr_sample→src→user_config.h` 打开回声消除模块（1 开启，默认 0），再在 `project_file/Rebuild.bat` 执行 rebuild 全编译并烧录；之后才能用唤醒词打断正在播报的长语音。此项影响固件，图形 .hd 里改不了，需用户确认后另行操作。

## 5. 生成模板说明

`mp3_tool.py generate` 生成的工程：
- `setup`：语音配置（小蝶-清新女声）+ 欢迎/休眠 + `asr_id` 词条：
  - 0 唤醒词（默认“小鹿小鹿”）、1 “播放音乐”、2 “停止播放”、3 “下一曲”、4 “上一曲”、5 “增大音量”、6 “减小音量”
- `hardware_init`：`serial_begin` → `asr_lu_mp3_init` → `asr_lu_mp3_reset`
- `procedures_defnoreturn` `NAME=ASR_CODE`：`asr_lu_mp3_set_vol` + `controls_switch_case`（切换 `asr_snid`）
  - 1：set_mode → file_song(folder,song) → start()
  - 2：stop()；3：next()；4：previous()；5：volumeUp()；6：volumeDown()
- 尾注释：`edittype="asr_pro"`、`officialLib="[]"`、`personalLib="["ASR_LU_MP3"]"`。

参数：
```bash
python scripts/mp3_tool.py generate --out out.hd \
  --folder 1 --song 1 --mode single_loop --volume 45 --wake 小鹿小鹿 --play-word 播放音乐
```
注意：只生成模板，不会替你操作 IDE/烧录；改词条或换曲目请重新生成或让 AI 在模板上改（改后必须 `check`）。

## 6. 常见失败对照

| 现象 | 原因 | 处理 |
|---|---|---|
| 导入后缺块/缺库 | 没声明 `personalLib` 或没导入用户库 | 尾注释加 `personalLib="["ASR_LU_MP3"]"`；天问Block 添加扩展→用户库→本地导入 `ASR_LU_MP3.zip` |
| 播放无声/无反应 | 串口复用没配、PA2/PA3 被占、MP3 未初始化、喇叭没接 | 查硬件初始化顺序与接线；确认 UART1 115200 |
| 一开机重复播 1 号歌 | 音量/播放模式放在系统初始化 | 移到 `ASR_CODE`/命令分支 |
| 播错歌/乱播 | TF 卡文件批量拖入打乱顺序；文件名带中文数字 | 按 `tf-plan` 顺序逐个拖入；文件名避开中文数字 |
| 超过 10/30 首乱 | TF 顺序或数量问题 | 重做 TF 卡写入顺序，分文件夹 |
| 音量调了没用 | 把 MP3 的 0–100 与系统 vol_set 1–7 搞混 | 用 `asr_lu_mp3_set_vol` 或 volumeUp/Down |
| 导入失败报 XML/BOM | 文件被带 BOM 或手改坏 | 另存 UTF-8 无 BOM；运行 `mp3_tool.py check` 与 `hd_lint.py` |

## 7. 需求说法示例

- “烧个语音点歌：说小鹿小鹿唤醒，说播放音乐就放 1 号文件夹第 2 首，单曲循环，音量 60，支持停止/切歌/音量加减。”
  → `generate --folder 1 --song 2 --mode single_loop --volume 60 --wake 小鹿小鹿 --play-word 播放音乐`
- “帮我整理 TF 卡，让根目录和两个文件夹的歌对应 file/song。”
  → 写 `tf.json`，运行 `tf-plan --manifest tf.json`。

## 8. 验证边界

- 已做：生成与 `mp3_tool.py check`、天问技能包 `hd_lint.py --profile asrpro_v5` 静态校验（0 error/0 warn）。
- 未做：Windows 天问Block 导入、编译、真机烧录与听感测试 —— 需要用户 Windows 实机与硬件，不能口头保证。