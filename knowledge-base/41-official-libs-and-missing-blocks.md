# 41 - 官方库引用与"缺少库"弹窗处置

导入 .hd 时软件弹"缺少对应'库'的积木块"——两种原因，处置完全不同，先判别再动手。

## 弹窗机理

软件打开工程时逐个核对块 type：块名不存在（谁也没定义过）或块名存在但来源库没加载，都会进这个弹窗。弹窗只是列表，不修工程。

## 原因 A：假块名（AI 编造，最常见）

特征：块名像是真块的"缩写"。AI 凭记忆简写块名是重灾区。软件视为未定义块，一律报缺库。

高频假名 → 真名对照（生成工程前逐条自查，有则替换）：

| 假名（弹窗见过） | 真名 | 说明 |
|---|---|---|
| `digital_write` | `asr_event_digital_write` | 写引脚电平 |
| `digital_read` | `asr_event_digital_read` | 读引脚电平 |
| `digital_pin_digital` | `asr_event_pins_digital` | 数字引脚值（值块） |
| `digital_pin_value` / `pin_value` | `asr_event_pins_value` | 引脚电平值（值块） |
| `play_audio` | `asr_event_play_audio` | 播放语音 |
| `analog_write` | `asr_event_analog_write` | PWM 输出 |
| `analog_read` | `asr_event_analog_read` | 读模拟量 |
| `servo` / `servo_pin_write` | `servo_write` 或 `asr_event_servo_write` | 舵机角度 |
| `repeat` / `repeat_n` | `controls_repeat_ext` | 循环 |
| `gpio_write` | `gpio_digitalw` | 写引脚（gpio 家族） |

规律：ASRPRO 的引脚/语音动作块几乎都带 `asr_event_` 前缀；gpio 家族是 `gpio_digitalw`；不确定就查《40-按功能找块索引》或《块速查-asr_pro》，一个字都不能凭印象写。

## 原因 B：库块没加载（块名是真的，但工程没带库引用）

特征：弹窗里的块名在 40 号索引/块速查表里能查到（asr_event_*、asr_ws2812_*、asr_dhtxx_*、servo_write、asr_lu_mp3_* 等），属于官方扩展库块。工程文件尾注释 officialLib 没写或写错，软件就不加载这些库。

官方扩展库 id 实测对照（来源：语料库 156 工程反推）：

| 库 id | 版本 | 覆盖块家族 | 语料引用 |
|---|---|---|---|
| 433 | 0.0.1 | asr_event 全家 + asr_dhtxx + asr_ws2812 | 10 工程最高频 |
| 146 | 0.0.6 | asr_dhtxx + asr_event + asr_ws2812 + servo_write | 常与 433 同用 |
| 154 | 0.0.3 | servo_write（舵机） | 2 工程 |
| 137 | 0.0.6 | asr_lu_mp3_*（MP3，需配合 personalLib） | 出厂例程 |
| 309 | 0.0.3 | asr_event + asr_ws2812 | 2 工程 |

## 推荐默认写法（直接抄）

用官方常用块（引脚/语音/温湿度/彩灯）的工程，文件尾三行注释：

```
<!-- edittype="asr_pro" -->
<!-- officialLib="[{"id":"146","version":"0.0.6"},{"id":"433","version":"0.0.1"}]" -->
<!-- personalLib="[]" -->
```

用到 MP3 库追加 `{"id":137,"version":"0.0.6"}`，personalLib 改 `["ASR_LU_MP3"]`；
用到舵机追加 `{"id":154,"version":"0.0.3"}`。

## 用户处置流程（遇到弹窗时）

1. 先看弹窗列表有没有"缩写感"的块名（digital_write 这类）→ 有就是 AI 编了假名，别点确认硬导，先让 AI 对照本篇替换成真名。
2. 块名全对 → 是库没带。两个办法任选：
   - 让 AI 在 .hd 尾注释补上面对照表的 officialLib，重新导入；
   - 或软件里点"添加扩展"→ 官方库，手动勾选对应库后再确认导入。
3. 导入后挨个检查红块字段是否完整。

## AI 生成规则（写进工作流）

1. 块 type 一律逐字复制自 40 号索引/块速查表，禁止凭记忆缩写。
2. 工程用到 asr_event_*/asr_ws2812_*/asr_dhtxx_*/servo_write/asr_lu_mp3_* 的，尾注释 officialLib 必须按上面推荐写法带上库 id，缺一行导入就弹缺库。
3. 交付前自查：把工程里所有块 type 过一遍 40 号索引，查不到的 = 假名 = 必须修。
