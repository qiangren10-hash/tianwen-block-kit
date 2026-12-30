# 19 · ASRPRO 开发板规格书要点（芯片级硬件参考）

来源：《ASRPRO 开发板规格书 V1.1》PDF（2026-12-30 重新实读表4；包内旧副本 `tools/attachments_v5/`）
> **引脚唯一真源：`scripts/data/pin_map.json`（V5 profile `asrpro_v5`）；速览见 53 篇。本页数字与 pin_map 冲突时以 pin_map 为准。**

## 芯片核心参数

- ASRPRO 芯片：32 位 CPU 最高 240MHz，神经网络处理器（DNN/TDNN/RNN），内置 640KB SRAM、2MB/4MB Flash 两档（ASRPRO-2M 支持命令词 200 条以内，-4M 支持 300 条/自学习）
- 识别能力：离线识别率 98%+，10 米远场，响应 <0.1s，单麦降噪+回声消除，360° 拾音
- 音频：Audio Codec 双路 ADC 单路 DAC，采样率 8k-48kHz，一路 IIS 扩展、一路 PDM 数字麦
- 外设：**3 路 UART（最高 3M 波特率）**、1 路 IIC、**6 路 PWM**、4 组 32-bit timer、独立+窗口看门狗、1 路 12bit SAR ADC
- **可用 GPIO 仅 10 个**，部分 5V 耐压可直接通信
- 供电 3.6-5V（>500mA），超 5.5V 有损坏风险；播音最大 250mA，静音监听 35mA
- 板尺寸 30×28mm，工作温度 -40℃~85℃

## 管脚定义表（表4，10 个可用 IO 全列）

| 管脚 | .hd PIN 数字 | 复用功能（规格书表4） | 5V 耐压 | 备注 |
|---|---|---|---|---|
| PB5 / PB6 | 13 / 14 | UART0_TX / RX（串口0 默认，改不了） | √ | 下载串口 |
| PA2 | 2 | GPIO / IIS0_SDI / IIC0_SDA / UART1_TX / **PWM0** / RC_CLK_V | √ | 上电默认 GPIO |
| PA3 | 3 | GPIO / IIS0_LRCLK / IIC0_SCL / UART1_RX / **PWM1** | √ | 上电默认 GPIO |
| PA5 | 5 | GPIO / IIS0_SCLK / PDM_DAT / UART2_TX / **PWM3** | √ | 上电默认 GPIO |
| PA6 | 6 | GPIO / IIS0_MCLK / PDM_CLK / UART2_RX / **PWM4** | √ | 上电默认 GPIO |
| PA4 | 4 | GPIO / **PG_EN** / IIS0_SDO / **PWM2** | √ | **PG_EN：上电高电平进入编程模式**，接外设注意别拉高；V5 板载 WS2812B 也在此脚 |
| PC4 | 20 | GPIO / IIC0_SCL / PWM0 / PDM_CLK | ✗ | 非 5V 耐压；PWM0 与 PA2 同名 |
| PA0 | 0 | 外部晶振 XIN / GPIO / **PWM5** | √ | 上电默认晶振，作 GPIO 需代码切回 |
| PA1 | 1 | 外部晶振 XOUT / GPIO PA1（**无 PWM 通道**） | √ | 上电默认晶振；6路舵机座丝印标 PWM 但未实测 |

上电默认状态：IO 均为输入（IN），T=5V 耐压，U=上拉，D=下拉。

## 对工程生成的直接指导

1. **PA4 是编程判断脚**：给 PA4 接外设时，上电瞬间外设若输出高电平会让板子误进编程模式——V5.0 板载 WS2812B 就在 PA4，属官方设计已处理好，但外接 PA4 外设要评估。
2. UART 资源紧张（3 路）：Serial0 默认调试，Serial1 给 MP3，Serial2 可给其他模块。
3. PWM 共 6 路（PWM0-5），但 PC4 不耐 5V。
4. 供电必须 >500mA，4 舵机+喷雾类外设务必独立供电（与 15 篇偏好档案一致）。
5. IO 上电默认输入态：驱动外设的引脚在 setup 里先 pinMode(output) 再写电平。
6. 引脚白名单按 `pin_map.json`：V5 只有 10 个脚（PIN 0,1,2,3,4,5,6,13,14,20）；Plus 专属脚 7/8/9/10/11/12/15/16/17/18/19/21/24/25/27/28 不得用于 V5 工程，`hd_lint.py` 会拦。

## 40MB 编程手册说明

`ASRPRO编程模式开发手册.pdf`（40MB）本地 PDF CLI 提取两次段错误（139），疑似扫描页导致，暂未能文本化；原文件已归档 `tools/attachments_v5/`。需要查手册内容时用 PDF 技能针对性阅读或让用户提供网页版。
