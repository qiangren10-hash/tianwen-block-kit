# 20. ASRPRO 外设场景速查表（想做什么 → 用哪个块）

> 本文回答"AI 要驱动某个外设时，该拖哪些块"。按场景组织，全部块 type 来自 `_blocks_raw.json` 中 asrpro 分组（162 个内置块 + 6 个 MP3 库块）的实测提取，**禁止使用本文之外的块名**。
>
> 查完整块定义（含参数、生成代码）：`universal/block_lookup.py <块名>`，或直接查 `_blocks_raw.json` 的 `asrpro` 分组。
>
> **引脚只认 `scripts/data/pin_map.json`**（速览 53 篇）：V5 排针可用 10 个 —— PA0=0、PA1=1、PA2=2、PA3=3、PA4=4、PA5=5、PA6=6、PB5=13、PB6=14、PC4=20；下文提到的 PC1/PC2/PC3/PD_* 等是 Plus 专属脚（`--profile asrpro_plus`），V5 工程不要用。写 .hd 的 PIN 字段写数字。

> **2026-12-16 语料蒸馏修正**：下表部分结论已被 GitHub 语料（151 个 .hd）实测推翻——ASRPRO 实际存在 `asr_dhtxx_*`（DHT 温湿度）、`ssd1306_*`/`st7735_*`（OLED/彩屏）、`ir_learn_*`（红外学习）、`espwifi_*`/`espble_*`（WiFi/蓝牙）、MODBUS、cJSON 等内置块家族，详见 26 篇。表中"❌"仅代表本地块定义快照缺失，AI 生成前应先查 `corpus-observed` 分组。

## ⚠️ 最重要的结论：ASRPRO 内置块没有这些

以下常见外设 **没有专用图形块**，AI 若"编"出下面的块名即为幻觉，正确做法见括号内：

- ~~❌ 温湿度传感器（DHT11/DS18B20/SHT30 等）→ 无块~~ **已修正（语料实证）**：存在 `asr_dhtxx_init`（type+PIN）、`asr_dhtxx_readtemperature`（Scale+PIN）、`asr_dhtxx_readhumidity`，DHT 系列**有内置块**，直接用；DS18B20/SHT30 等其他协议仍走串口或扩展库
- ❌ 超声波测距（HC-SR04）→ 无块。用 `asr_event_set_pulse` 发脉冲 + GPIO 读取脉宽，或放弃改用串口型模块
- ❌ 人体红外（PIR）→ 无专用块。PIR 输出就是高低电平，用 [GPIO 输入](#gpio-输入输出) 读取即可（这是最常见误区：以为有专门块）
- ❌ 电机驱动/步进/编码器 → 无块。电机调速用 [PWM](#pwm-调速调光)，方向用 GPIO；步进驱动板（A4988 等）用 GPIO 发脉冲
- ❌ 继电器/雾化器/风扇 → 无专用块。这些模块本质是 GPIO 开关，用 `asr_event_digital_write` 控制即可（例：HE-30A 雾化模块用 GPIO 开关控制）
- ~~❌ I2C/SPI 通用读写块 → asrpro 内置组里没有标准的 I2C 块~~ **已修正（语料实证）**：存在完整的 OLED `ssd1306_*` 家族（init/setcursor/showfont/display/clear/drawcircle/drawrect/roundrect/print，支持软件+硬件 I2C 两种 init）和彩屏 `st7735_*` 家族（soft_init/setcursor/showfont/print/drawrect/triangle/clear/settextsize），数码管 `asr_tm1650_*` 家族——显示类外设直接用内置块

**通用替代公式**：模块有 UART 接口 → 串口块；模块是高低电平输出 → GPIO 输入块；模块是开关控制 → GPIO 输出块；模块需要 PWM → PWM 块。

## GPIO 输入输出

| 想 | 用 |
| --- | --- |
| 设置引脚模式（输入/输出） | `asrpro_io_direction`（另有 `gpio_pinmode`） |
| 设置上拉/下拉 | `asrpro_io_pull` |
| 设置开漏模式 | `asrpro_io_open_drain` |
| 设置驱动强度 5/10/15/20mA | `asrpro_io_driver_strength` |
| 设置引脚为数字/模拟（ADC） | `asrpro_io_adio`（PA0/PA1 默认晶振输入；PC1-PC4 默认 ADC，作数字脚前必须切回数字模式！） |
| 输出高低电平 | `asr_event_digital_write`（tooltip 写“28 个引脚可用”指芯片全脚；V5 排针只引出 10 个，以 pin_map 为准；`asr_jiaxing_digital_write` 为旧版等价） |
| 读引脚电平 | `asr_event_digital_read` / `gpio_digitalr` |
| 输出 N 秒 N 个脉冲 | `asr_event_set_pulse` |
| 设置引脚复用功能 | `gpio_funmode` / `gpio_funmode_setup` |

引脚级批量操作：`asr_event_pins_digital` / `pins_value` / `pins_all`（可一次设置/读取多个引脚）。

**典型应用**：继电器、雾化片、风扇、LED 灯带开关、光耦隔离控制 → 全部用 `asr_event_digital_write`。

## PWM 调速调光

| 想 | 用 |
| --- | --- |
| 快速输出 PWM | `asr_event_analog_write`（占空比 1~999；建议频率 ≤2MHz，更高需改底层驱动） |
| 完整 PWM 初始化 | `pwm_init`（引脚/频率/最大占空比/初值）+ `pwm_duty`（运行中调整） |
| 旧版等价 | `asr_jiaxing_analog_write`（占空比按百分比 1~99%） |

**芯片限制**：共 **6 路 PWM 通道**，可映射到不同引脚。SG90 舵机走下面的舵机块（内部也是 PWM，50Hz）。

**典型应用**：直流电机调速（驱动板 EN 脚）、LED 调光、有源蜂鸣器变调。

## 舵机

| 想 | 用 |
| --- | --- |
| 舵机转到某角度 | `asr_event_servo_write`（角度 0~180°） |

⚠️ 官方 tooltip 原文提醒：**舵机电源必须单独供电**，不能从 ASRPRO 板 5V 取电带动多路舵机。多路 SG90 舵机示例均为独立供电、共地。

旧版等价：`asr_jiaxing_servo_write`。

## 板载 LED / RGB

| 板 | 块 | 引脚 |
| --- | --- | --- |
| ASRPRO | `asr_event_set_rgb` | 板载 LED 在 **PA4**（同时是 PG_EN 编程脚，见 19 篇警示） |
| ASR-ONE | `asr_jiaxing_set_rgb` | 共阴 RGB：P14(B) / P15(R) / P16(G)，只支持红绿蓝白四种 |

更多彩灯效果：官方 tooltip 明确建议"自己用 PWM 或 GPIO 控制引脚"。WS2812B 灯带无内置块（V5.0 板载 WS2812B 在 PA4，出厂程序由出厂固件自处理，用户程序里通常避开 PA4 改编程）。

## ADC 模拟量

| 想 | 用 |
| --- | --- |
| 读 ADC | `adc_read`（12 位，0~4095） |
| 判断某引脚模拟量条件 | `asr_event_analog_read` |

默认 ADC 引脚：PC1、PC2、PC3、PC4（PC1/PC2/PC3 是 Plus 脚，V5 排针只有 PC4=20；其余引脚需先 `asrpro_io_adio` 切为模拟）。

**典型应用**：光敏电阻、电位器、声音传感器模拟输出、锂电池电压检测。

## 串口（含软串口）

ASRPRO 共 3 路硬件串口 + 软串口：

| 串口 | TX（PIN） | RX（PIN） | 备注 |
| --- | --- | --- | --- |
| Serial | PB5(13) | PB6(14) | 程序下载/调试口，默认 9600 8N1 |
| Serial1 | PA2(2) | PA3(3) | 常用于接外设模块（MP3 库默认用这路） |
| Serial2 | PA5(5) | PA6(6) | 备用 |

| 想 | 用 |
| --- | --- |
| 初始化波特率 | `asr_event_serial_begin`（TX/RX/超时 ms，超时用于判定一帧结束，默认 10ms） |
| 打印/换行打印/16进制打印 | `serial_print` / `serial_println` / `serial_print_hex` |
| 原始输出 | `serial_write` |
| 有无可读数据 | `serial_available`（接收缓存 64 字节，无数据返回 -1） |
| 读字符串 | `serial_readstr` / `serial_readstr_until`（读到终止符或超时） |
| 收到指定一帧即触发 | `myasr_serial_readstring`（自动比对触发，适合 Modbus/固定协议） |
| 取 16 进制帧第 N 字节 | `myasr_serial_readstring_hex_get_byte` |
| 串口中断 | `serial_event` |
| 软串口全套 | `softserial_softserial`(初始化 RX/TX)、`softserial_begin`、`softserial_print*`、`softserial_readstr*`、`softserial_event` 等 |

**典型应用**：MP3 模块（详见 18 篇）、串口屏、温湿度模块（SHT30 转 Modbus 型）、另一块单片机通信。

## 外部中断

| 想 | 用 |
| --- | --- |
| 引脚触发中断 | `gpio_irq`（高/低电平、上升沿、下降沿、双边沿 5 种触发） |
| 读中断标志 | `pin_irq_read` |
| 清中断 | `clear_irq` |
| 中断内发消息（推荐跨中断通信方式） | `irq_send`（可带唤醒任务开关） |

⚠️ 中断服务里不要做播报/延时，用 `irq_send` 把事件抛给消息队列由主循环/线程处理。

## 定时器

| 想 | 用 |
| --- | --- |
| 硬件定时器周期回调 | `tim_attachinterrupt`（另有 `tim_enable`/`tim_disable`/`tim_duty_updata`/`tim_detachinterrupt`） |
| 软件定时器 | `softtimer`（单次/重复可选）+ `softtimer_start`/`softtimer_stop` |
| 微秒级延时 | `delay_us`（不精确，精确场合用 `controls_nop` 空指令） |
| 毫秒计时 | `haodabit_millis` |

## 多线程 / 消息队列（RTOS 能力，仅字符工程或块内线程块可用）

| 想 | 用 |
| --- | --- |
| 新建线程 | `thread_app`（可设优先级、占用内存） |
| 新建消息队列 | `create_queue`（消息长度字节、最大消息数） |
| 发/收消息 | `send_messga` / `rec_messga` |
| 临界保护（不被调度打断） | `critical` |

图形块体系支持这些块，但注意 12 篇所述：c2hd.py 逆向时 RTOS 逻辑无对应图形工程结构，仅字符工程可完整表达。

## 语音交互（ASRPRO 核心场景，详见 05/16/17 篇）

| 想 | 用 |
| --- | --- |
| 一站式上电配置 | `asr_easystart_setup`（音色 18 种/音量/语速/上下电播报/唤醒退出时间/10 个引脚初始态/3 串口波特率） |
| 添加唤醒词/命令词 | `asr_id`（设置回复语音 + 识别 ID，ID 范围见 tooltip；建议 3-5 个字 ABCD 格式） |
| 按 ID 触发 | `myasr_recognition`（当识别到 XX 时执行+回复）/ `myasr_while_snid`（当识别到 ID 为） |
| 取当前识别 ID | `asr_snid` |
| 播报文字 | `asr_event_play_audio`（**异步！必须接 `prompt_is_playing` 等待，见 16 篇教训**） |
| 播报数字/号码 | `asr_event_play_num`（2 位小数、最大 9 千亿、负数；号码/数字两种模式） |
| 播放指定播报 ID | `play_cmid` / `asr_add_id` |
| 设置音量 | `vol_set`；内置音量控制命令启用：`asr_volume_settings` |
| 唤醒控制 | `enter_wakeup`（马上唤醒+N 秒退出）/ `set_state_enter_wakeup`（⚠️ 单位毫秒）/ `exit_wakeup_deal`（马上退出，不可在中断用）/ `get_wakeup_state` |
| 欢迎/退出语音 | `asr_welcom` / `asr_sleep`（旧版 `asr_jiaxing_welcom`/`asr_jiaxing_exit`） |
| 音色设置 | `asr_speak`（39 种）/ `asr_speak_baidu`（百度 TTS 10 种）/ `asr_speak_ShrimpBrotherVoice`（虾哥语音） |
| 免编译自学习词条 | `asr_selflearning`（ID 10300 学习-唤醒词、10302 学习-命令词） |

## MP3 播放（ASR_LU_MP3 库，详见 18 篇）

`asr_lu_mp3_init` → `asr_lu_mp3_set_mode` → `asr_lu_mp3_file_song`（文件 N 歌曲 M，序号由 TF 卡拖拽顺序决定）→ `asr_lu_mp3_set`（start/pause/stop/previous/next/volumeUp/volumeDown）→ `asr_lu_mp3_set_vol`（0~100 默认 30）→ `asr_lu_mp3_reset`。

## 物联网（WiFi，haodabit 组）

| 想 | 用 |
| --- | --- |
| 连 WiFi | `haodabit_setwifi` |
| 上传字符串/数值/变量 | `haodabit_wifi_upload` / `_upload_number` / `_upload_name` |
| 发送到指定 MAC 设备 | `haodabit_wifi_publish` / `_publish_number` / `_publish_name` |
| 收消息 | `haodabit_wifi_available` / `_reads` / `_read` / `_read_number` / `_read_name` |

## 其他

- `asr_event_hz_table` / `asr_event_hz_duty_table`：频率/占空比查表块（PWM 变频场景）
- `setup`：上电初始化入口；`hardware_init`：系统应用初始化
- `sys_sleep_hook`：退出/休眠钩子
- `myasr_while_cond`：条件成立即触发的"当"块（比 if 更适合持续监控）
- `variables_declare`：声明变量并赋初值；列表/二维数组：`lists_create_*` / `create_array2_with_text` / `lists_array2_setup`

## AI 使用本表的规则

1. 先在此表找场景 → 找到就 **只** 用表中的块 type，块参数去 `_blocks_raw.json` 查原文。
2. 找不到 → 按"通用替代公式"换思路，**绝不发明块名**。
3. 写 .hd 时结合 04 篇（XML 结构）与 05 篇（字段名）；改完用 `universal/hd_tool.py validate` 校验。
4. 涉及播报一律检查异步等待（16 篇红线）；涉及 PA4 一律先想 PG_EN 冲突（19 篇）。
