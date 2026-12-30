---
name: tianwen-mp3
description: 天问Block ASRPRO V5.0 鹿小班 MP3（ASR_LU_MP3 用户库）操作技能：根据“语音点歌/播放/切歌/音量控制”等需求生成可直接导入的 .hd 播放工程，校验 MP3 工程（personalLib、UART1 PA2/PA3 复用、初始化顺序、音量/播放模式库 BUG、引脚冲突），以及规划 TF 卡音频目录与拖拽写入顺序。用户提到 ASRPRO 播放 MP3、鹿小班 MP3、ASR_LU_MP3、TF 卡点歌、MP3 语音播放工程时使用。
---

# 天问 MP3 操作技能（ASRPRO V5.0 / ASR_LU_MP3）

目标：让 AI 用确定性脚本生成/检查 MP3 工程，不手写易错的 XML。

## 工作流

1. **明确需求**（缺参数先问，别猜）：
   - 播放哪个目录/第几首（`folder=0` 根目录，`1/2/...` 对应 `1-文件夹/2-文件夹`；`song` 是该目录第几首）
   - 播放模式：`single`(默认单曲)/`single_loop`/`folder_loop`/`folder_single_loop`/`all_random`/`folder_random`/`order`
   - 音量 0–100、唤醒词（默认“小鹿小鹿”）、播放命令词（默认“播放音乐”）
2. **生成工程**：
   ```bash
   python scripts/mp3_tool.py organize --src 源音频目录 --dest TF根目录 --out 播放音乐.hd
   # 或单首模板：
   python scripts/mp3_tool.py generate --out 播放音乐.hd --folder 1 --song 1 --mode single --volume 45
   ```
   生成内容：setup（语音欢迎/休眠/唤醒词 + 播放、停止、暂停、继续、下一曲、上一曲、音量加减；每次切歌先 stop 打断）、hardware_init（Serial1 PA2/PA3 115200 → mp3_init → mp3_reset）、ASR_CODE（设置音量 + switch 分支）。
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
   manifest 示例：
   ```json
   {"root": ["开场.mp3"],
    "folders": [{"name": "1-陈奕迅", "folder": 1, "files": ["富士山下.mp3", "好久不见.mp3"]},
                {"name": "2-毛不易", "folder": 2, "files": ["消愁.mp3"]}]}
   ```
   输出拖拽顺序表和 `file/song` 参数映射；发现文件名带 `一二三四五六七八九`、重名、超量会警告。
5. **交付**：把 `.hd` 路径、参数摘要、校验结果、TF 卡写入顺序一起告诉用户；提醒在 Windows 天问Block 里导入并上板验证（未上板前不要声称已编译/已烧录通过）。

## 硬规则（脚本已检查，但 AI 必须记住）

- 板型尾注释：`<!-- edittype="asr_pro" -->`（V5.0 开发板）；使用 MP3 块必须 `<!-- personalLib="["ASR_LU_MP3"]" -->`；本库不需要 officialLib（保持 `[]`）。
- 串口：UART1，**PA2=TX、PA3=RX，115200**；必须保留 `serial_begin Serial1 PA_2 PA_3 115200` 或两个 `gpio_funmode FORTH_FUNCTION`（PIN 2/3），否则 MP3 通信失败。
- 初始化顺序：串口配置 → `asr_lu_mp3_init` →（可选模式）→ `asr_lu_mp3_reset`。
- **歌曲打断（两层）**：① 逻辑层：所有播放分支先发 `stop()` 再 `set_mode`→`file_song`→`start()`，模板已带“停止播放/暂停播放/继续播放”；② 声学层：播放中想用唤醒词打断长语音，需要按编程手册在 SDK `user_config.h` 打开回声消除（打断）并 rebuild 烧录，软件工程里改不了，只能提示用户。
- **库 BUG**：`asr_lu_mp3_set_vol` 和 `asr_lu_mp3_set_mode` 不能放在 `setup` / `hardware_init`（系统初始化），要放在 `ASR_CODE` 或命令分支；否则可能重复播报根目录 1 号文件。
- 音量两套：MP3 `volume(0–100)` 与 ASRPRO 播报音量 `vol_set(1–7)` 独立。
- TF 卡：文件 ID 由**拖拽进卡的先后顺序**决定，与文件名数字无关；按顺序一条一条复制，禁止批量全选；文件名不能含中文数字“一二三四五六七八九”。
- 引脚冲突：PA4 同时是下载/编程脚、板载 WS2812 灯、舵机座之一；PA2/PA3 被 MP3 的 UART1 占用，别再分配给其他串口外设；PC4 非 5V 耐压；3V3 输出 ≤10mA。
- 禁止自动操作 IDE/烧录/格式化 TF 卡；需要导入库或烧录时先让用户确认。

## 文件

- `scripts/mp3_tool.py`：`generate` / `check` / `tf-plan`（全部支持 `--json` 的只有 check/tf-plan；generate 输出文本）。
- `references/mp3-playbook.md`：块定义、模式/控制取值、排错、需求示例、硬件要点。
- `scripts/test_mp3_tool.py`：自测（生成→check→tf-plan→可选 hd_lint）。