# 26. 语料蒸馏报告（151 个 GitHub .hd 的块频率与范式分析）

> 2026-12-16 对 `tools/github-hd-corpus/`（139 个图形工程、10,940 块实例）做的统计分析。机器可读数据：`_distill_freq.json`（频率表）、`_unknown_blocks.json`（未知块观测定义）。135 个观测块已并入 `_blocks_raw.json` 新分组 `corpus-observed`（块定义总数 2890→3025）。

## 一、修正了一个错误结论（重要）

20 篇速查表曾写"ASRPRO 无温湿度/显示内置块"——**语料实测推翻**：

| 家族 | 块 | 用法 |
| --- | --- | --- |
| DHT 温湿度 | `asr_dhtxx_init`(type+PIN) / `asr_dhtxx_readtemperature`(Scale+PIN) / `asr_dhtxx_readhumidity`(PIN) | 直接读 DHT11/DHT22 |
| OLED SSD1306 | `ssd1306_init`/`ssd1306_init_hardiic`/`setcursor`/`showfont`(size+TEXT)/`display`/`clear`(color)/`drawcircle`/`drawrect`/`roundrect`/`print`(print_type+TEXT)/`settextsize` | 完整绘图+文字能力 |
| 彩屏 ST7735 | `st7735_soft_init`(PIN+reso)/`set_direction`/`rgb_gbr_order`/`setcursor`/`settextcolor`/`settextsize`/`showfont`/`print`/`clear`/`drawrect`/`triangle`/`roundrect` | 彩屏全家族 |
| 数码管 TM1650 | `asr_tm1650_begin`/`display_num`/`display_time`/`clear` | 4 位数码管 |
| 红外学习 | `ir_learn_init_new`(PIN+timer)/`ir_learn_driver_key_new`(play)/`ir_learn_driver_asr_new`(open+huifu)/`ir_learn_driver_dev_new`(id+commnd)/`ir_learn_air`/`ir_learn_ir_callback`/`ir_mibox_*` | 学习型红外遥控 |
| WiFi(ESP32 协同) | `espwifi_begin`/`setmode`/`connectap`/`check`/`getstate`/`getmessage`/`sendmessage`/`http_get`/`http_post`/`mqttclient`/`mqttconnect`/`mqttsubscribe`/`mqttpublish` | TCP/HTTP/MQTT 全套 |
| 蓝牙 BLE | `espble_begin`/`setmode`/`set_name`/`set_adv_data`/`adv_start`/`gatts_start`/`gatts_notify`/`getmessage` | BLE 外设模式 |
| MODBUS | `mbmasterinit`/`mbmasterreqwritecoil`/`mbmasterreqreadwriteholdingregister_s`/`mbslaveinit`/`mbslavesetholdreg`/`mbslavepoll` | 主机+从机 |
| 存储/其他 | `nvdata_init`/`read`/`write`（内部存储）、`asr_cjson_*`（JSON 解析）、`bluerf_*`（433M）、`rcswitch_*`（无线插座）、`asr_dnn` | |

**AI 生成规则更新**：查块顺序 = `asrpro`（本地快照）→ `corpus-observed`（语料观测）→ `official-extension`（官方扩展库）→ 都没有才走替代公式。

## 二、事实标准工程骨架（按使用频率）

ASRPRO 图形工程的"事实标准"块（语料 107 个 asr_pro 工程统计）：

| 块 | 次数 | 角色 |
| --- | --- | --- |
| `asr_id` | 891 | 识别词条绑定 ID（语音工程核心） |
| `asr_event_play_audio` | 356 | 事件→播报（动作标配） |
| `gpio_digitalw` | 278 | GPIO 输出（继电器/灯/风扇） |
| `asr_snid` | 257 | 识别词条 SNID |
| `serial_println` | 199 | 串口打印（调试+上报） |
| `asr_event_serial_print` | 242 | 事件→串口发送（主从协议标配） |
| `play_audio` | 27 | 播报变体（注意与 asr_event_play_audio 并存，字段不同） |
| `block_with_textarea` | 454 | **图形内嵌字符代码块**——纯逻辑用图形块，复杂逻辑内嵌代码，是官方认可的混合范式 |

其他高频信号：`asr_dnn`（神经网络识别开关）、`asr_add_id`（运行时加词条）、`c51_get_any`（51 板任意 IO 检测，27 分支巨型选择块）、`type_convert`（类型转换）。

## 三、板型差异实证（生成前必看 edittype）

| edittype | 识别块家族 | 其他特征块 |
| --- | --- | --- |
| `asr_pro` | `myasr_recognition` + `asr_id`/`asr_snid`/`asr_add_id` | 全量外设块 |
| `asr_pro_e` | `asr_easystart_setup` + `asr_easystart_recognize`/`asr_easystart_wakeup`/`asr_easystart_serial_rec` | **单一识别块内含 IO 直控+串口命令**（字段：ASR/IO/IO_mode/IO_status/serial/serial_bin/huifu），无 asr_id/asr_snid |
| `twen_asr`（LU-ASR01） | `myasr_main`/`myasr_main1`（字段：ASR/leibie×3/huifu，四分类词条） | `myasr_setup`(昵称/vol/speed)、`myasr_wakeup_mode`、`myasr_temp_sensor`（板载温感）、`myasr_serial_mode`(mode+baud)、`myasr_welcom`/`myasr_exit` |

**同一个"语音控制灯"需求，三种板型的块骨架完全不同**——AI 生成 .hd 时第一步必须确认 edittype，然后选对块家族。这正是 24 篇发现的延伸，现在有了三家族的完整字段对照。

## 四、未见过的编程模式（从语料提炼）

1. **`block_with_define`**：带 `NAME` 字段+语句体的定义块——用户自定义子块的官方形态（16 次），与 `procedures_defnoreturn` 并存
2. **`haodabit_DELAY1`**：好搭Bit 兼容延时块（135 次，出现在例程库中）
3. **巨型 switch-case**：`c51_get_any` + `controls_switch_case`（92 次）+ DO0~DO26 语句分支——51 板串口协议分发器写法
4. **工厂固件结构**：`hardware_init` + `thread_app` + `controls_repeat_forever` + `asr_welcom`/`asr_sleep`——出厂程序的多线程骨架

## 五、后续可做

- 官方例程库（songshuqiang 75 个）按目录主题做成"例程索引"：AI 收到需求 → 匹配最接近的例程 → 改词条/改引脚
- asr_procode 字符工程（12 个）喂给 `hd_understand.py` 验证字符形态解析
- `mambo_dog` 4 版本做 diff，看工程演化中的块改动模式
