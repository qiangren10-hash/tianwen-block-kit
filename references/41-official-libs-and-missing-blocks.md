# 41 - 官方库引用与"缺少库"弹窗处置

导入 .hd 时软件弹"缺少对应'库'的积木块"——两种原因，处置完全不同，先判别再动手。

> 权威来源：官方库市场全量元数据（94 库）+ 官网 186 个块定义/生成器 JS 逆向（见 42/43 号文档）。本文库 id 对照以此为准。

## 弹窗机理

软件打开工程时逐个核对块 type：块名不存在（谁也没定义过）或块名存在但来源库没加载，都会进这个弹窗。弹窗只是列表，不修工程。

## 原因 A：假块名（AI 编造，最常见）

特征：块名像是真块的"缩写"。AI 凭记忆简写块名是重灾区。软件视为未定义块，一律报缺库。

**关键实锤：asr_event_* 全家族（写引脚/读引脚/播语音/PWM/舵机动作）是内置块，不在任何扩展库里。用 asr_event_* 还报缺库 = 块名是假的（或拼写错一个字母）。**

高频假名 → 真名对照（生成工程前逐条自查，有则替换）：

| 假名（弹窗见过） | 真名 | 说明 |
|---|---|---|
| `digital_write` | `asr_event_digital_write` | 写引脚电平（内置） |
| `digital_read` | `asr_event_digital_read` | 读引脚电平（内置） |
| `digital_pin_digital` | `asr_event_pins_digital` | 数字引脚值（内置值块） |
| `digital_pin_value` / `pin_value` | `asr_event_pins_value` | 引脚电平值（内置值块） |
| `analog_write` | `asr_event_analog_write` | PWM 输出（内置） |
| `analog_read` | `asr_event_analog_read` | 读模拟量（内置） |
| `servo` / `servo_pin_write` | `servo_write`（库块，需 id=154） | 舵机角度 |
| `repeat` / `repeat_n` | `controls_repeat_ext` | 循环（内置） |
| `gpio_write` | `gpio_digitalw` | 写引脚（gpio 家族，内置） |
| `mp3_play` / `mp3_set_volume` | `asr_mp3_cmd*`（库 id=305）或 `asr_lu_mp3_*`（个人库） | MP3 控制 |

规律：ASRPRO 的引脚/语音动作块几乎都带 `asr_event_` 前缀；不确定就查《40-按功能找块索引》或《43-官方库块明细》，一个字都不能凭印象写。

## 原因 B：真缺库（块名是真的，工程没带库引用）

特征：弹窗里的块名在 43 号文档能查到，属于官方扩展库或个人库块。工程尾注释 officialLib / personalLib 没写或写错，软件就不加载。

官方库 id 实测对照（来源：官方库市场元数据，94 库全量，此处列常用）：

| 库 id | 名称 | 版本 | 块家族 |
|---|---|---|---|
| 154 | 舵机 | 0.0.3 | `servo_write` |
| 137 | WS2812 | 0.0.8 | `asr_ws2812_*`（12 块：init/set_color/rainbow/亮度…） |
| 431 | WS2812__A | 0.0.8 | `asr_ws2812_a_*`（另一版彩灯，含 rainbow2/3） |
| 146 | DHTxx | 0.0.6 | `asr_dhtxx_*`（温湿度） |
| 433 | 播放语音ID | 0.0.1 | `play_audio` / `play_audio_int` |
| 305 | MP3模块 | 0.0.4 | `asr_mp3_*`（cmd/cmd1/cmd2/sz…） |
| 255 | SSD1306 | 0.0.8 | `ssd1306_*`（0.96 寸 OLED） |
| 202 | 识别 | 0.0.9 | `myasr_recognition`（标准模式识别核心块） |
| 304 | IO拉 | 0.0.3 | `asrpro_io_pull`（IO 上下拉配置） |
| 534 | OLED12864 | 0.0.2 | `oled12864_*_hd`（0.91 寸 OLED） |

完整 94 库清单见《42-官方库市场全景》，每块的字段/下拉取值见《43-官方库块明细》。

个人库：`asr_lu_mp3_*`（鹿小班 MP3）不在官方库，尾注释要写 `personalLib="["ASR_LU_MP3"]"`。

## 推荐默认写法（直接抄）

按实际用到的库组合，文件尾三行注释（officialLib **唯一正确写法** = 对象数组，id 数字 + version 字符串，紧凑 JSON；version 由 `twen_kit.py who` / `libinfo` 回填，不要自己记）：

```
<!-- edittype="asr_pro" -->
<!-- officialLib="[{"id":433,"version":"0.0.1"}]" -->
<!-- personalLib="[]" -->
```

没用官方扩展库就写 `<!-- officialLib="[]" -->`。历史格式 `[433]`、`{"id":"433",...}` 已废弃，**禁止生成**。

追加规则（用哪个加哪个，按实际用到的库合并进同一行）：

- 彩灯 → `{"id":137,"version":"0.0.8"}`
- 舵机 → `{"id":154,"version":"0.0.3"}`
- 温湿度 → `{"id":146,"version":"0.0.6"}`
- 鹿小班 MP3 → officialLib 保持，personalLib 改 `["ASR_LU_MP3"]`
- MP3 模块（官方库）→ `{"id":305,"version":"0.0.4"}`

示例：同时用舵机 + 温湿度 → `<!-- officialLib="[{"id":154,"version":"0.0.3"},{"id":146,"version":"0.0.6"}]" -->`。
多带未使用的库、漏带、版本不符、写法不对，`hd_lint.py` 都会给出可直接替换的整行修复片段。

## 用户处置流程（遇到弹窗时）

1. 先看弹窗列表有没有"缩写感"的块名（digital_write 这类）→ 有就是 AI 编了假名，别点确认硬导，先让 AI 对照本篇替换成真名。
2. 块名全对 → 是库没带。两个办法任选：
   - 让 AI 在 .hd 尾注释补上面 id 对照表的 officialLib / personalLib，重新导入；
   - 或软件里点"添加扩展"→ 官方库，手动勾选对应库后再确认导入。
3. 导入后挨个检查红块字段是否完整。

## AI 生成规则（写进工作流）

1. 块 type 一律逐字复制自 40 号索引/43 号明细，禁止凭记忆缩写。
2. 内置块（asr_event_*、controls_*、gpio_*、math_*、variables_*）不需要任何库引用；库块（servo_write、asr_ws2812_*、asr_dhtxx_*、asr_mp3_*、play_audio 等）尾注释必须带对应库 id，缺一行导入就弹缺库。
3. 交付前自查：把工程里所有块 type 过一遍 40 号索引和 43 号明细，两边都查不到 = 假名 = 必须修。
