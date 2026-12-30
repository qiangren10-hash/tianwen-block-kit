# 18 · ASR_LU_MP3（鹿小班MP3）用户库块参考

来源：扩展板资料包中的 ASR_LU_MP3.zip 完整解包（含块定义 JS/生成器 JS/C 头文件 asr_lu_mp3.h；总表见 `references/60-aspro-expansion-board-kb.md`）。出厂例程 `ASRPROV5.0出厂例程V1.1.hd`（253 积木、32 词条、WS2812+MP3，唤醒词"小鹿小鹿"，音色小蝶-清新女声）。

库引用：图形工程尾部 `personalLib=["ASR_LU_MP3"]` 即可（个人库，不需要 officialLib；旧文档误标 137——137 实为 WS2812 库，见 41 号）。

## 6 个图形块（type / 显示 / 字段 / 生成代码）

| type | 块上显示 | 字段 | 生成代码 |
|---|---|---|---|
| `asr_lu_mp3_init` | MP3初始化 [uart] | uart: Serial1/Serial2/Serial | `lxb_mp3_<uart>.begin(&<uart>,false);`（自动加 `#include "asr_lu_mp3.h"` 和全局对象） |
| `asr_lu_mp3_set_mode` | MP3 [uart] 设置播放模式 [mode] | 见下表 | `lxb_mp3_<uart>.playMode(<mode>);` |
| `asr_lu_mp3_file_song` | MP3 [uart] 选择 文件 [file] 歌曲 [song] | file/song 为 math_number | `lxb_mp3_<uart>.playMp3Folder(<file>,<song>);` |
| `asr_lu_mp3_set` | MP3 [uart] [set] | 见下表 | `lxb_mp3_<uart>.<set>;` |
| `asr_lu_mp3_reset` | MP3 [uart] 复位 | uart | `lxb_mp3_<uart>.reset();` |
| `asr_lu_mp3_set_vol` | MP3 [uart] 设置音量 [vol] (0~100) | vol 默认 30 | `lxb_mp3_<uart>.volume(<vol>);` |

块颜色 260。tooltip 基本为空（官方没写，本篇即权威参考；已并入 `_blocks_raw.json`，block_lookup 可查）。

## 播放模式 dropdown 值映射

| 显示 | 传给 playMode 的值 |
|---|---|
| 指定播放 | 0x00 |
| 单曲播放(默认) | 0x01 |
| 单曲循环 | 0x02 |
| 全文件循环 | 0x03 |
| 指定文件循环 | 0x04 |
| 全文件随机 | 0x05 |
| 指定文件随机 | 0x06 |

> **2026-12-30 实机定论（软小枣 探针5，V5.0 板）：点歌可行的只有 `file=0` 根目录纯 ASCII 名 `1.mp3`~`6.mp3` + `set_mode(0x01 单曲)` + `start()`，选曲前不放 `stop()`。**
> 实测不可行：`file=1` 文件夹 + `0x00`/`0x04` → 点哪首都落到第 1 首；选曲前带 `stop()` → 同样恒出第 1 首。
> 厂商例程里「mode→file_song→start()」的顺序是对的（例程样例 mode 多为 0x00/0x02/0x04，0x01 只出现在 file=0 场景），
> 关键是 **file 必须是 0、mode 必须 0x01、别加 stop()**。

## 播放控制 dropdown 值映射（asr_lu_mp3_set 的 set 字段）

播放/继续播放=`start()`、暂停播放=`pause()`、停止播放=`stop()`、上一曲=`previous()`、下一曲=`next()`、音量加一=`volumeUp()`、音量减一=`volumeDown()`

## 文件路径语义

`playMp3Folder(file, song)`：file=0 是根目录（实测唯一能点歌的）。实机验证：根目录放纯 ASCII 数字名 `1.mp3`~`6.mp3`，`song=N` 就是文件名里的数字；中文名（FAT32 短名 `3-最佳~1.MP3`）认不到。file=1/2/… 文件夹路线实测不可用（见上）。

## C 底层 API（asr_lu_mp3.h，DFPlayer 协议封装）

`begin(HardwareSerial*, isACK)`、`playMode(uint8_t)`、`playMp3Folder(uint8_t folder, uint16_t file)`、`volume(uint8_t)`、`volumeUp/Down()`、`start/pause/stop()`、`next/previous()`、`reset()`、`sleep()`、`waitAvailable/available()`、`readCommand/readType()`（回读串口反馈）。

## 使用注意（与 17 篇呼应）

1. MP3 音量 0-100 与 ASRPRO 播报音量 vol_set 1-7 是两套体系。
2. 音量设置词条不要放系统应用初始化（库 BUG）。
3. 小荷清清工程的多线程用法：MP3 块可以在任意任务里调用，但同一串口对象注意别并发发命令。

## 附件资产（扩展板资料包；未打进技能包）

| 文件 | 说明 |
|---|---|
| ASRPROV5.0出厂例程V1.1.hd | 图形工程范本（MP3 七种播放模式全例程） |
| ASRPRO编程模式开发手册.pdf | 40MB 官方编程手册（全文文本见仓库 tools/ASRPRO编程手册_全文.txt（技能包内同内容见 references/28-asrpro-programming-manual.md）） |
| ASRPRO开发板规格书V1.1.pdf | 板规格书 |
| ASRPRO V5.0原理图.pdf | 原理图 |
| ASR_LU_MP3.zip / SD卡根目录-短音频.zip | MP3 用户库 / 测试音频 |


---

## SD 卡目录规范（官方配套音频包实锤）

官方给的 TF 卡内容包（SD卡根目录-短音频.zip）结构如下，asr_lu_mp3 库块的 folder/song 参数与之一一对应：

```
SD卡根目录/
├── 1-文件.mp3          ← 根目录音频（播法以实测为准，教程建议统一进文件夹，见 50 号）
├── 2-文件.mp3
├── 1-软小枣/           ← 第 1 个文件夹（厂家样例写作 "1-文件夹"，只是占位名）
│   ├── 1-文件.mp3      ← playMp3Folder(folder=1, song=1) 播这个
│   ├── 2-文件.mp3      ← folder=1, song=2
│   ├── 3-文件.mp3
│   └── 4-文件.mp3
└── （可选）2-专辑B/
    ├── 1-文件.mp3      ← folder=2, song=1
    └── ...
```

> ⚠ **2026-12-30 实机定论（V5.0 板）**：上图和「一个项目一个文件夹」只是**厂商样例/文档口径**，实测点歌**不可用**（`file=1` + `0x00`/`0x04` 点哪首都出第 1 首）。点歌请用：**TF 卡根目录纯 ASCII 数字名 `1.mp3`~`6.mp3` + `file=0` + `set_mode(0x01)` + `start()`，且不先 `stop()`**。详见 `tianwen-mp3/references/19-postmortem-pointsong.md`。

要点：

- 厂商样例里 song 序号按拖入顺序；但实测点歌走**根目录 + ASCII 数字文件名**（`1.mp3`…，`song` 就是名字里的数字），中文名（FAT32 短名 `3-最佳~1.MP3`）会认不到。
- 根目录音频与文件夹音频是两套索引；图形块 `asr_lu_mp3_file_song` 的两个参数分别选文件夹号和文件序号。
- 音频容量红线：2M 板替换音频总量保持 1.5M 以下（R13 案例），voice 文件夹在安装路径 ASRPRO/voice 可查占用。


---

## 用户实际长音频包结构（2026-12-16 实录）

根目录 7 首单曲 + 3 个歌手文件夹（1-陈奕迅×4 / 2-毛不易×5 / 15-其他×5，"其他"文件名编号 10/22/100/500/1000 故意不连续——演示序号与文件名数字无关，只看复制顺序）。file_song 两参 = playMp3Folder(文件夹号, 文件夹内序号)，生成器源码实锤。使用教程见 50 号。
