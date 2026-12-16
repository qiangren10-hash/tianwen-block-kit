# 18 · ASR_LU_MP3（鹿小班MP3）用户库块参考

来源：附件 ASR_LU_MP3.zip 完整解包（`tools/attachments_v5/`，含块定义 JS/生成器 JS/C 头文件 asr_lu_mp3.h）。出厂例程 `tools/attachments_v5/ASRPROV5.0出厂例程V1.1.hd`（253 积木、32 词条、WS2812+MP3，唤醒词"小鹿小鹿"，音色小蝶-清新女声）。

库引用：图形工程尾部 `officialLib=[{"id":137,"version":"0.0.6"}]`、`personalLib=["ASR_LU_MP3"]`。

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

## 播放控制 dropdown 值映射（asr_lu_mp3_set 的 set 字段）

播放/继续播放=`start()`、暂停播放=`pause()`、停止播放=`stop()`、上一曲=`previous()`、下一曲=`next()`、音量加一=`volumeUp()`、音量减一=`volumeDown()`

## 文件路径语义

`playMp3Folder(file, song)`：file=0 是根目录，1/2/… 对应 TF 卡里"1-文件夹""2-文件夹"；song 是该目录内第 M 个文件。**序号由拖拽进卡的顺序决定，与文件名无关**（见 17 篇）。

## C 底层 API（asr_lu_mp3.h，DFPlayer 协议封装）

`begin(HardwareSerial*, isACK)`、`playMode(uint8_t)`、`playMp3Folder(uint8_t folder, uint16_t file)`、`volume(uint8_t)`、`volumeUp/Down()`、`start/pause/stop()`、`next/previous()`、`reset()`、`sleep()`、`waitAvailable/available()`、`readCommand/readType()`（回读串口反馈）。

## 使用注意（与 17 篇呼应）

1. MP3 音量 0-100 与 ASRPRO 播报音量 vol_set 1-7 是两套体系。
2. 音量设置词条不要放系统应用初始化（库 BUG）。
3. 小荷清清工程的多线程用法：MP3 块可以在任意任务里调用，但同一串口对象注意别并发发命令。

## 附件资产（tools/attachments_v5/）

| 文件 | 说明 |
|---|---|
| ASRPROV5.0出厂例程V1.1.hd | 图形工程范本（MP3 七种播放模式全例程） |
| ASRPRO编程模式开发手册.pdf | 40MB 官方编程手册（全文文本见 tools/ASRPRO编程手册_全文.txt） |
| ASRPRO开发板规格书V1.1.pdf | 板规格书 |
| ASRPRO V5.0原理图.pdf | 原理图 |
| ASR_LU_MP3.zip / SD卡根目录-短音频.zip | MP3 用户库 / 测试音频 |
