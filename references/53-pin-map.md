# 53 · ASRPRO 引脚速查（pin_map 人读版）

> **唯一真源是 `scripts/data/pin_map.json`**；本页是给人看的速览，数字与 json 冲突时以 json 为准。
> `scripts/hd_lint.py` 的引脚校验直接读 json；语料子类标注见 `scripts/data/corpus_pin_labels.json`。
> 最后更新：2026-12-30（规格书 V1.1 表4 实读 + V5 出厂例程 + ASRPRO-Plus 官方工程 + 扩展板丝印样本）。

## 1. 编号规律（先记这条）

| 芯片脚 | .hd PIN 数字 | 例 |
|---|---|---|
| PAx | x | PA4=4、PA5=5、PA7=7 |
| PBx | 8+x | PB5=13、PB6=14、PB4=12 |
| PCx | 16+x | PC4=20、PC1=17、PC5=21 |
| PDx | 24+x | PD0=24、PD4=28 |

- .hd 的 PIN 字段存**数字**（`<field name="PIN">20</field>`）；写芯片脚字符串 `PC_4` / `PA4` 也能被 lint 认。
- 合法范围 0-31；“写得出数字”≠“板上有这脚”，还要过下面的 profile 白名单。

## 2. ASRPRO V5.0 开发板（TW-ASR-Pro V1.0）· 10 个可用 IO

来源：《ASRPRO 开发板规格书 V1.1》PDF 表4（p6-8）+ V5 出厂例程实测。

| 排针丝印 | PIN | 芯片脚 | 复用功能（规格书原文） | PWM | 5V 耐压 | 上电默认 | lint 级别 |
|---|---|---|---|---|---|---|---|
| 下排 PA0（序列号13） | **0** | PA0 | 外部晶振 XIN / GPIO PA0 / PWM5 | PWM5 | √ | XIN 晶振 | INFO（作 GPIO 需代码切回） |
| 下排 PA1（序列号12） | **1** | PA1 | 外部晶振 XOUT / GPIO PA1 | **无**（规格书未列） | √ | XOUT 晶振 | INFO；**PWM 场景 WARN** |
| 上排 PA2（序列号5） | **2** | PA2 | GPIO（上电默认）/ IIS0_SDI / IIC0_SDA / UART1_TX / PWM0 / RC_CLK_V | PWM0 | √ | GPIO | WARN（与板载 MP3/串口1/IIC0 共线） |
| 上排 PA3（序列号6） | **3** | PA3 | GPIO（上电默认）/ IIS0_LRCLK / IIC0_SCL / UART1_RX / PWM1 | PWM1 | √ | GPIO | WARN（同上） |
| 下排 PA4（序列号16） | **4** | PA4 | GPIO / **PG_EN**（上电高电平进编程模式）/ IIS0_SDO / PWM2 | PWM2 | √ | GPIO | WARN（PG_EN + V5 板载 WS2812B） |
| 上排 PA5（序列号7） | **5** | PA5 | GPIO（上电默认）/ IIS0_SCLK / PDM_DAT / UART2_TX / PWM3 | PWM3 | √ | GPIO | 干净 |
| 上排 PA6（序列号8） | **6** | PA6 | GPIO（上电默认）/ IIS0_MCLK / PDM_CLK / UART2_RX / PWM4 | PWM4 | √ | GPIO | 干净 |
| 上排 PB5（序列号3） | **13** | PB5 | GPIO / UART0_TX（串口0 默认，改不了） | — | √ | IN,T+U | WARN（下载串口） |
| 上排 PB6（序列号4） | **14** | PB6 | GPIO / UART0_RX（串口0 默认，改不了） | — | √ | IN,T+U | WARN（下载串口） |
| 下排 PC4（序列号11） | **20** | PC4 | GPIO（上电默认）/ IIC0_SCL / PWM0 / PDM_CLK | PWM0 | **✗** | GPIO | INFO（非5V耐压；PWM0 与 PA2 同名） |

其他排针：GND、5V、SPK+/SPK-（下排）、**3V3（序列号14）= 内部 3.3V LDO 输出，≤10mA，别给外设供电**。

板上资源：WS2812B 彩灯=PA4；板载 MP3（ASR_LU_MP3）=串口1 PA2/PA3、115200；下载/烧录=Type-C（串口0 PB5/PB6）。

## 3. 6路PWM舵机扩展板（常见丝印样本）· 舵机座丝印 → PIN

来源：2026-12-16 实物照片丝印（47 号档案）+ 规格书表4 PWM 通道。白名单与雷区继承 V5（同一个 10 脚）。

| 舵机座丝印（S/V/G 三针） | PIN | PWM 通道 | 说明 |
|---|---|---|---|
| PC4 | **20** | PWM0 | 非 5V 耐压；PWM0 与 PA2 同名，别同时当 PWM |
| PA6 | **6** | PWM4 | — |
| PA5 | **5** | PWM3 | 常规 PWM 脚（实测样本） |
| PA4 | **4** | PWM2 | PG_EN 共脚：外设上电瞬间不得拉高，烧录前拔掉；板载 WS2812B 也在 PA4 |
| PA1 | **1** | **无**（未验证） | 丝印标 PWM 但规格书只列 XOUT/GPIO → **禁止默认分配为 PWM**，要用先上板实测 |
| PA0 | **0** | PWM5 | 上电默认晶振 XIN，作 PWM 需代码切回 |

扩展板其它口：⑦ 串口0 = GND 5V PB6 PB5；⑧ IIC&串口1 = GND 5V PA3 PA2；① DC 12V 输入（VIN:5-30V）供舵机电源轨；④ 3.3V/5V 红排针给小电流传感器。PA2/PA3 在 ⑧ 号座、不在舵机座上。

## 4. ASRPRO-Plus · V5 10 脚 + 16 个专属脚（共 26）

- 方案给的 10 个：7=PA7、11=PB3、12=PB4、17=PC1、18=PC2、19=PC3、21=PC5、24=PD0、27=PD3、28=PD4
- 核对官方工程（语料 `ASRPRO-Plus出厂程序.hd`、4.扩展范例 7/8/9/19）又见 6 个：8=PB0、9=PB1、10=PB2、15=PB7、16=PC0、25=PD1 → 一并归 Plus 专属
- 板载：板载灯 PA_4(4)、继电器 PD_4(28)、彩屏背光 PC_5(21)、亮度传感器 PC_1(17) ADC、按键 KEY1=PC_2(18)/KEY2=PC_3(19)/KEY3=PA_4(4)

这些都只在 `--profile asrpro_plus` 下放行；**V5 工程写 7/11/12/17/18/19/21/24/27/28… 一律报错**，不得拿 Plus 脚当 V5 默认参考。

## 5. asr_pro_e

语料 13 个 `edittype="asr_pro_e"` 的 .hd 全部没有 `PIN` 字段（走 `asr_easystart_*` 块），没采集到它的引脚定义。`pin_map.json` 里 `asr_pro_e` profile 暂按同系列 10 脚处理并标注“未实测”，只做编号/雷区提示，**上板量过再改它，不要改 asrpro_v5**。

## 6. 常见误写（lint 会抓）

| 写法 | 实际落到 | 结果 |
|---|---|---|
| 想接舵机座 PC4，写了 `4` | PA4（PG_EN + 板载灯） | WARN，提示“PC4 请写 20” |
| `7`（以为是 PA7 的某个 V5 脚） | PA7 = Plus 脚 | ERROR（V5 没引出） |
| `PC_4` 字符串 | 20 ✅ | 通过 |
| `PA_7` 字符串 | 7 → Plus 脚 | ERROR |
| 在 `gpio_digitalw` 的 `hg` 槽里写 `1` | 那是**电平**（pins_value） | 不算引脚，不校验 |
| 99 / `abc` / `PC_9` | — | ERROR（越界 / 认不出） |

## 7. 怎么校验

```bash
python scripts/hd_lint.py 工程.hd                      # asr_pro → asrpro_v5；asr_pro_e → asr_pro_e
python scripts/hd_lint.py 工程.hd --profile asrpro_v5_servo6
python scripts/hd_lint.py 工程.hd --profile asrpro_plus
```

- 校验哪些块：`pins_digital` / `pins_all` / `pins_pwm` / `pins_adc` / `pins_interrupt` / `asr_event_pins_digital` / `asr_event_pins_pwm` / `asr_event_pins_value` / `gpio_funmode_setup`（含嵌套在 value 槽里的 shadow）。
- 不校验：`pins_value`（0/1 电平）、`asr_vol`、`timer_values`、`inout_onoff`（这些也带 `field name="PIN"` 但不是引脚）。
- 级别：ERROR=不在白名单/越界/认不出；WARN=雷区脚；INFO=上电默认/耐压提示（每个引脚每文件最多一条）。
- 2026-12-30 语料实测：`corpus/asr_pro` 109 个 .hd 按默认 V5 校验 **20 个报错（60 条引脚错误，全是 Plus 脚）**；加 `--profile asrpro_plus` 引脚错误 **0**；`corpus/asr_pro_e` 13 个 0 错 0 警。