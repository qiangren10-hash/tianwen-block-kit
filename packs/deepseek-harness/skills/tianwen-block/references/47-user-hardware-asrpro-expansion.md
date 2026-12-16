# 47 - 用户硬件档案 · ASRPRO V5.0 主控 + 6路舵机扩展板

> 用户的实际装备。AI 生成工程时引脚分配必须符合本档案，接线表精确到板上接口。
> 数据来源：官方 ASRPRO 开发板规格书（twen51.com ASRPROV1.1.pdf）+ 用户购板截图。

## 一、用户装备清单

| 装备 | 说明 |
|---|---|
| ASRPRO 主控板 | ASR-PRO 开发板（V5.0 主控兼容版），板载麦克风/喇叭口/TF卡MP3/CH340下载 |
| 6路PWM舵机扩展板 | "ASR-PRO开发板专用扩展板"：双电源输入、6路PWM舵机驱动，兼容 V2.0/V5.0 主控 |
| 12V1A 电源适配器 | DC 口给扩展板供电（双电源 = USB 供主控 + DC 供舵机电源轨） |

## 二、供电架构（重要）

- USB / 排针 5V → 主控逻辑电源
- DC 12V 输入 → 扩展板降压 → 舵机电源轨（独立供电）
- 结论：舵机电流不走主控 USB 电源，多个舵机同时动不会把主控拉到重启。工程里不需要再为舵机单独设计供电，但主控 USB 线也要插着（或扩展板排针供电）。

## 三、ASRPRO 芯片引脚全表（官方规格书实锤）

ASRPRO 可用 IO 共 10 个：

| 管脚 | 序号 | 复用功能 | 上电默认 |
|---|---|---|---|
| PB5 | 3 | UART0_TX | 下载串口 TX |
| PB6 | 4 | UART0_RX | 下载串口 RX |
| PA2 | 5 | GPIO / IIS0_SDI / IIC0_SDA / UART1_TX / **PWM0** | GPIO |
| PA3 | 6 | GPIO / IIS0_LRCLK / IIC0_SCL / UART1_RX / **PWM1** | GPIO |
| PA5 | 7 | GPIO / IIS0_SCLK / PDM_DAT / UART2_TX / **PWM3** | GPIO |
| PA6 | 8 | GPIO / IIS0_MCLK / PDM_CLK / UART2_RX / **PWM4** | GPIO |
| SPKL+/SPKL- | 9/10 | 喇叭输出 | — |
| PC4 | 11 | GPIO / IIC0_SCL / **PWM04** | GPIO |
| PA1 | 12 | 外部晶振 XOUT / GPIO PA1 | 晶振（用 GPIO 需代码切回） |
| PA0 | 13 | 外部晶振 XIN / GPIO / **PWM5** | 晶振（用 GPIO 需代码切回） |
| 3V3 | 14 | 内部 LDO 输出，**电流不超过 10mA** | — |
| PA4 | 16 | GPIO / PG_EN（高电平进编程模式）/ IIS0_SDO / **PWM2** | GPIO |

### 雷区（生成工程前必查）

- PB5/PB6：下载串口，别接外设。
- PA4：PG_EN 编程判断脚，接外设时确保上电不拉高，否则进不了烧录模式。
- PA0/PA1：默认晶振脚，用作 GPIO 需代码切回（asr_procode 用 dpmu_osc_pad_for_gpio）。
- PA2/PA3：芯片复用含 IIS/IIC/UART1，**板载 MP3 解码占线**，主控板自带 MP3 时不要挪用。
- 3V3：只能带 10mA，别给外设供电。
- 舵机库注意：信号脚 5~8 号在 asr_procode 里要 setPinFun(pin, FIRST_FUNCTION) 拉回 GPIO（图形块自动处理）。

## 四、6路PWM舵机座与引脚对应（候选，待实测确认）

扩展板标称"6路PWM舵机驱动"，芯片恰好有 PWM0~PWM5 六路。候选对应：

| PWM 通道 | 芯片脚 | 状态 |
|---|---|---|
| PWM3 | PA5 | 高概率（豆豆工程 PA5 舵机已验证可用） |
| PWM4 | PA6 | 高概率（同上） |
| PWM2 | PA4 | 需实测（与 PG_EN 共脚，注意上电电平） |
| PWM5 | PA0 | 需实测 |
| PWM0 | PA2 | 存疑（板载 MP3 占线，扩展板可能绕开） |
| PWM1 | PA3 | 存疑（同上） |

**实测确认法**：天问Block 里新建 ASRPRO 工程，放一个舵机块选 PA5，烧录后看扩展板上哪个舵机座在动，逐路试完填实这张表，回填本档案。

## 五、工程生成约束（AI 遵守）

1. 给用户出工程时，舵机/电机类块引脚优先从第四节已验证通道选。
2. 接线表精确到扩展板丝印（舵机座 S/V/G：信号/5V/GND）。
3. 外设电源尽量走舵机电源轨/DC 侧，3V3 只给小电流传感器。
4. 涉及 MP3 的工程，PA2/PA3 保持 MP3 用途。
