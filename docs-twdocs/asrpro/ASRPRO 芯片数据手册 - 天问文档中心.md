# ASRPRO 芯片数据手册 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=asrpro%2F05-ASRPRO-%E8%8A%AF%E7%89%87%E6%95%B0%E6%8D%AE%E6%89%8B%E5%86%8C

文档 

# ASRPRO 芯片数据手册

 更新于 2026-12-04 · 文档路径 asrpro/05-ASRPRO-芯片数据手册

 文档分类：硬件开发 
 文档名称： ASRPRO 芯片数据手册 
 日期： 2022/08/16 
 一、芯片概述.................................................................3 
 二、引脚描述.................................................................6 
 三、系统描述................................................................13 
 四、系统控制单元SCU ........................................................ 20 
 五、DPMU .................................................................. 39 
 六、DMA ....................................................................50 
 七、通用定时器和PWM 输出................................................ 57 
 八、独立看门狗（IWTD）.................................................. 61 
 九、窗口看门狗（WWTD）.................................................. 64 
 十、DTR Flash .............................................................68 
 十一、IIC ...................................................................78 
 十二、GPIO ..................................................................85 
 十三、IIS ...................................................................90 
 十四、UART ..................................................................96 
 十五、ADC ..................................................................106 
 十六、硬件设计.............................................................119 
 十七、电气特性.............................................................123 
 十八、封装信息.............................................................125 
 十九、芯片订购信息.........................................................128 

# 一、芯片概述 
 ASRPRO 是新一代高性能神经网络智能语音芯片，集成了脑神经网络处理器和CPU 内核，系统主频可达 
 240MHz，内置高达640KByte 的SRAM，集成PMU 电源管理单元和高精度RC 振荡器，集成双通道高性能低 
 功耗Audio Codec 和多路UART、IIC、IIS、PWM、GPIO、PDM 等外围控制接口。芯片仅需少量电阻电容等 
 外围器件就可以实现各类智能语音产品硬件方案，性价比极高。 
 ASRPRO 使用工业级设计标准，具有较高的环境可靠性，芯片工作温度范围在-40°C 到+85°C 之间，符合 
 MSL3 级湿敏等级，符合IEC 61000-4-2 的4K 接触放电试验标准，符合FCC 电磁兼容标准，符合ROHS 和 
 REACH 环保标准。 
 ASRPRO 采用了3 代神经网络处理器技术，能支持DNN\TDNN\RNN 等神经网络及卷积运算，支持语音识别、 
 声纹识别、端侧NLP、语音增强、语音检测等功能，具备强劲的回声消除和环境噪声抑制能力，语音识别 
 效果优于其它语音芯片。该芯片方案还支持汉语、英语、日语等多种全球语言，可广泛应用于家电、照明、 
 玩具、可穿戴设备、工业、汽车等产品领域，实现语音交互及控制和各类智能语音方案应用。 
 表G-1 芯片信息 
 芯片型号 
 FLASH 容量 
 RAM 容量 
 封装信息 
 
 ASRPRO-2M 
 2MByte 
 640KByte 
 SSOP24(8.6mm 6mm 1.64mm) 
 
 ASRPRO-4M 
 4MByte 
 640KByte 
 SSOP24(8.6mm 6mm 1.64mm) 
 
 ASRPRO-4M 
 4MByte 
 640KByte 
 QFN40(5mm 5mm 0.85mm) 
 
 ASRPRO 可应用的部分产品领域： 
  智能家电 
  智能玩具 
  智能照明 
  智能可穿戴 
  智能工业 
  智能汽车 
 
 图G-1 芯片应用框图芯片特性如下： 
  神经网络处理器 
 o 采用硬件神经网络处理器进行神经网络运算 
 o 增强AI 语音处理功能，能支持DNN\TDNN\RNN 等神经网络及卷积运算o 支持语音识别、声纹识别、端侧NLP、语音增强、语音检测等功能 CPU o 32 位高性能CPU，运行频率最高支持220MHz、240MHz o 32-bit 单周期乘法器，支持DSP 扩展加速 存储器o 内置640KB SRAM o 内置512bit eFuse o 内置2MB Flash、4MB Flash 音频接口o 内置高性能低功耗Audio Codec 模块，支持双路ADC 采样和单路DAC 播放o 支持Automatic Level Control (ALC)功能o 支持8kHz/16kHz/24kHz/32kHz/44.1kHz/48kHz 采样率o 支持一路IIS 音频扩展通路o 支持一路PDM 接口，可对接单个或两个数字MEMS 麦克风 电源管理单元PMU o 内置3 个高性能LDO，无需外加电源芯片，外围仅需少量阻容器件o 支持5V 供电直接输入，供电范围最小支持3.6V 输入，最大支持5.5V 输入 时钟o 内置高精度RC 振荡器，无需外部晶体和电容，校准后精度误差小于2%o 也可以外接无源晶体，应用于对晶振精度有高要求的特殊场景 SAR ADC o 1、4 路12bit SAR ADC 输入通道，采样频率可达1MHz o ADC IO 可与数字GPIO 进行功能复用 外设和定时器o 3 路UART 接口，最高可支持3M 波特率o 1 路IIC 接口，可以外接IIC 器件进行扩展o 6 路PWM 接口，灯控和电机类应用可直接驱动o 内置4 组32-bit timer o 内置1 组独立看门狗（IWDG） 
 o 内置1 组窗口看门狗（WWDG） 
  GPIO 
 o 支持10、26 个GPIO 口，可以作为主控IC 使用o 除PD 对应的4 个GPIO 口外，其它GPIO 口可配置中断功能，全部GPIO 口支持上下 
 拉可配置o 部分GPIO 支持宽压5V 电平信号直接通信，无需外接电平转换 软件开发支持o 提供在线、离线语音开发平台和应用方案示例，详情请访问： http://twen51.com 固件烧录和保护o 支持UART 升级和固件保护 EMC 和ESD o 良好EMC 设计，支持FCC 标准o 内部ESD 增强设计，可通过4KV 接触放电试验 ROHS 和REACH o 采用环保材料，支持通过ROHS 和REACH 测试 封装和工作温度范围o 封装形式：SSOP24，尺寸为长8.6mm，宽6mm，高1.64mm；QFN40，尺寸为长5mm， 
 宽5mm，高0.85mm o 环境工作温度：-40℃到85℃ 

# 二、引脚描述 
 SSOP24 芯片引脚图如图P-1 所示： 
 
 图P-1 SSOP24 芯片引脚图SSOP24 芯片各个引脚功能如下表描述： 
 表P-1 SSOP24 芯片引脚功能描述 
 Pin Number 
 Pin name 
 Pin type 
 IO 5V-Tolerant 
 IO power-on default state 
 Description and alternate functions 
 
 1 
 AVDD 
 P 
 - 
 - 
 3.3V output or 3.3V analog power supply, output capacitance/input capacitance is 4.7uF 
 
 2 
 VIN5V 
 P 
 - 
 - 
 VIN5V is the PMU power supply input pin. The normal working input voltage range is 3.6V-5.5V. A 4.7uf input capacitor is connected externally. The maximum input voltage of this pin is 6.5V. Note that overvoltage and surge protection devices need to be added, such as a TVS and a 4.7 ohm resistor to protect against surge impact 
 
 3 
 VDD33 
 P 
 - 
 - 
 3.3V output, output capacitance/input capacitance is 4.7uF 
 
 4 
 VDD11 
 P 
 - 
 - 
 1.1V output or 1.1V Power supply, output apacitance/input capacitance is 4.7uF 
 
 5 
 GND 
 P 
 - 
 - 
 Ground PAD 
 
 6 
 XIN 
 I 
 - 
 - 
 1. XIN (external crystal and oscillator interface, initial state at startup, no external crystal oscillator is required for normal application)2. GPIO PA0 3. PWM5 
 
 7 
 XOUT 
 O 
 - 
 - 
 1. XOUT(external crystal and oscillator interface, initial state at startup, no external crystal oscillator is required for normal application）2. GPIO PA1 
 
 8 
 GND 
 P 
 - 
 - 
 Ground PAD 
 
 9 
 PA2 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA2（Initial state at startup）2. IIS SDI_3. IIC SDA_4. UART1 TX_5. PWM0 
 
 10 
 PA3 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA3（Initial state at startup）2. IIS LRCLK_3. IIC SCL_4. UART1 RX1_5. PWM1 
 
 11 
 PA5 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA5（Initial state at startup） 

 2. IIS SCLK_3. PDM DAT_4. UART2 TX_5. PWM3 
 
 12 
 PA4 
 IO 
 √ 
 IN,T+U 
 1. GPIO PA4（Initial state at startup）/PG EN_（Note1）2. IIS SDO_3. PWM2 
 
 13 
 PA6 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA6（Initial state at startup）2. IIS MCLK_3. PDM CLK_4. UART2 RX_5. PWM4 
 
 14 
 PB5 
 IO 
 √ 
 IN,T+U 
 1. GPIO PB5（Initial state at startup）2. UART0 TX_3. IIC SDA_4. PWM1 
 
 15 
 PB6 
 IO 
 √ 
 IN,T+U 
 1. GPIO PB6（Initial state at startup）2. UART0 RX_3. IIC SCL_4. PWM2 
 
 16 
 AIN2 
 IO 
 √ 
 IN,T+U 
 1. GPIO PC4（Initial state at startup）2. IIC SCL_3. PWM0 4. PDM CLK_5. ADC input channel 2 
 
 17 
 HPOUT 
 O 
 - 
 - 
 DAC output 
 
 18 
 MICPR 
 I 
 - 
 - 
 Right Microphone P input 
 
 19 
 MICNR 
 I 
 - 
 - 
 Right Microphone N input 
 
 20 
 MICNL 
 I 
 - 
 - 
 Left Microphone N input 
 
 21 
 MICPL 
 I 
 - 
 - 
 Left Microphone P input 
 
 22 
 MICBIAS 
 O 
 - 
 - 
 Microphone bias output 
 
 23 
 VCM 
 O 
 - 
 - 
 VCM Output 
 
 24 
 AGND 
 P 
 - 
 - 
 Analog ground 
 
 上表中IO引脚的状态定义如下： 
 I 输入 
 O 输出 
 IO 双向 
 P 电源或地T+D 三态正下拉 
 T+U 三态正上拉 
 OUT 上电默认为输出模式 
 IN 上电默认为输入模式 
 所有IO支持驱动能力可配，上下拉电阻可配。 
 Note1：PG_EN引脚根据上电时电平状态判断是否进行编程，高电平时启动编程功能。 
 QFN40芯片引脚图如图P-2所示： 
 
 图P-2 QFN40 芯片引脚图 
 QFN40 芯片各个引脚功能如下表描述： 
 表P-2 QFN40 芯片引脚功能描述 
 Pin Number 
 Pin name 
 Pin type 
 IO 5V-Tolerant 
 IO power-on default state 
 Description and alternate functions 
 
 1 
 VDD11 
 P 
 - 
 - 
 1.1V output or 1.1V Power supply, output 

 apacitance/input capacitance is 4.7uF 
 
 2 
 XIN 
 I 
 - 
 - 
 1. XIN (external crystal and oscillator interface, initial state at startup, no external crystal oscillator is required for normal application)2. GPIO PA0 3. PWM5 
 
 3 
 XOUT 
 O 
 - 
 - 
 1. XOUT(external crystal and oscillator interface, initial state at startup, no external crystal oscillator is required for normal application）2. GPIO PA1 
 
 4 
 PD0 
 IO 
 √ 
 IN,T+D 
 GPIO PD0 
 
 5 
 PD1 
 IO 
 √ 
 IN,T+D 
 GPIO PD1 
 
 6 
 PA2 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA2（Initial state at startup）2. IIS SDI_3. IIC SDA_4. UART1 TX_5. PWM0 
 
 7 
 PA3 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA3（Initial state at startup）2. IIS LRCLK_3. IIC SCL_4. UART1 RX1_5. PWM1 
 
 8 
 PA4 
 IO 
 √ 
 IN,T+U 
 1. GPIO PA4（Initial state at startup）/PG EN（Note1）_2. IIS SDO_3. PWM2 
 
 9 
 PA5 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA5（Initial state at startup）2. IIS SCLK_3. PDM DAT_4. UART2 TX_5. PWM3 
 
 10 
 PA6 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA6（Initial state at startup）2. IIS MCLK_3. PDM CLK_4. UART2 RX_5. PWM4 
 
 11 
 PA7 
 IO 
 √ 
 IN,T+D 
 1. GPIO PA7（Initial state at startup）2. PWM0 3. UART1 TX_4. EXT INT[0]_ 
 
 12 
 PB0 
 IO 
 √ 
 IN,T+D 
 1. GPIO PB0（Initial state at startup）2. PWM1 3. UART1 RX_4. EXT INT[1]_ 
 
 13 
 PB1 
 IO 
 √ 
 IN,T+D 
 1. GPIO PB1（Initial state at startup）2. PWM2 3. UART2 TX_ 
 
 14 
 PB2 
 IO 
 √ 
 IN,T+D 
 1. GPIO PB2（Initial state at startup）2. PWM3 3. UART2 RX_ 
 
 15 
 PB3 
 IO 
 √ 
 IN,T+D 
 1. GPIO PB3（Initial state at startup）2. PWM4 3. IIC SDA_ 
 
 16 
 PB4 
 IO 
 √ 
 IN,T+D 
 1. GPIO PB4（Initial state at startup）2. PWM5 3. IIC SCL_ 
 
 17 
 PB5 
 IO 
 √ 
 IN,T+U 
 1. GPIO PB5（Initial state at startup）2. UART0 TX_3. IIC SDA_4. PWM1 
 
 18 
 PB6 
 IO 
 √ 
 IN,T+U 
 1. GPIO PB6（Initial state at startup）2. UART0 RX_3. IIC SCL_4. PWM2 
 
 19 
 PB7 
 IO 
 √ 
 IN,T+U 
 1. GPIO PB7（Initial state at startup）2. UART1 TX_3. IIC SDA_4. PWM3 
 
 20 
 PC0 
 IO 
 √ 
 IN,T+U 
 1. GPIO PC0（Initial state at startup）2. UART1 RX_3. IIC SCL_4. PWM4 
 
 21 
 PD3 
 IO 
 - 
 IN,T+D 
 GPIO PD3 
 
 22 
 PD4 
 IO 
 - 
 IN,T+D 
 GPIO PD4 
 
 23 
 TEST EN_ 
 I 
 - 
 - 
 TEST Pin (Note2) 
 
 24 
 RSTn 
 I 
 - 
 - 
 Reset Pin ( Note3) 
 
 25 
 AIN5 
 IO 
 - 
 IN,T+D 
 1. GPIO PC1（Initial state at startup）2. UART2 TX_3. PWM3 4. PDM DAT_5. ADC input channel 5 
 
 26 
 AIN4 
 IO 
 - 
 IN,T+U 
 1. GPIO PC2（Initial state at startup）2. UART2 RX_3. PWM2 4. PDM CLK_5. ADC input channel 4 
 
 27 
 AIN3 
 IO 
 - 
 IN,T+D 
 1. GPIO PC3（Initial state at startup）2. IIC SDA_3. PWM1 4. PDM DAT_5. ADC input channel 3 
 
 28 
 AIN2 
 IO 
 - 
 IN,T+U 
 1. GPIO PC4（Initial state at startup）2. IIC SCL_3. PWM0 4. PDM CLK_5. ADC input channel 2 
 
 29 
 PC5 
 IO 
 √ 
 IN,T+D 
 GPIO PC5/BOOT SEL (Note4)_ 
 
 30 
 MICPL 
 I 
 - 
 - 
 Left Microphone P input 
 
 31 
 MICNL 
 I 
 - 
 - 
 Left Microphone N input 
 
 32 
 MICBIAS 
 O 
 - 
 - 
 Microphone bias output 
 
 33 
 MICNR 
 I 
 - 
 - 
 Right Microphone N input 
 
 34 
 MICPR 
 I 
 - 
 - 
 Right Microphone P input 
 
 35 
 VCM 
 O 
 - 
 - 
 VCM Output 
 
 36 
 AGND 
 P 
 - 
 - 
 Analog ground 
 
 37 
 HPOUT 
 O 
 - 
 - 
 DAC output 
 
 38 
 AVDD 
 P 
 - 
 - 
 3.3V output or 3.3V analog power supply,output capacitance/input capacitance is 4.7uF 
 
 39 
 VIN5V 
 P 
 - 
 - 
 VIN5V is the PMU power supply input pin.The normal working input voltage range is 3.6V-5.5V. A 4.7uf input capacitor is connected externally. The maximum input voltage of this pin is 6.5V. Note that overvoltage and surge protection devices need to be added, such as a TVS and a 4.7 ohm resistor to protect against surge impact 
 
 40 
 VDD33 
 P 
 - 
 - 
 3.3V output, output capacitance/input capacitance is 4.7uF 
 
 41 
 GND 
 P 
 - 
 - 
 Ground PAD （Note5） 
 
 上表中IO引脚的状态定义如下： 
 I 输入 
 O 输出 
 IO 双向 
 P 电源或地 
 T+D 三态正下拉 
 T+U 三态正上拉 
 OUT 上电默认为输出模式 
 IN 上电默认为输入模式 
 所有IO支持驱动能力可配，上下拉电阻可配。Note1：PG_EN 引脚根据上电时电平状态判断是否进行编程，高电平时启动编程功能。 
 Note2：TEST_EN是使能测试功能引脚，内部有下拉，当上电时检测该引脚输入电平，为低电平时芯片正常 
 启动，为高电平时进入测试模式。 
 Note3：RSTn是外部复位输入引脚，拉低时间大于100uS时使能芯片复位。 
 Note4：BOOT_SEL引脚根据上电时电平状态判断系统启动的入口设备，低电平时从Flash启动，高电平时从 
 SRAM启动。 
 Note5：QFN40封装底部有散热焊盘，使用时需要接到地。 

# 三、系统描述 
 ASRPRO芯片系统框图如图S-1所示，其内部由多个模块组成，包含脑神经网络处理器等，下面分别针对各个模块进行描述。 
 
 图S-1 ASRPRO 系统框图系统架构 
 芯片系统包含了神经网络处理器、CPU、ROM、SRAM、DMA和各类外设接口。各功能模块通过支 
 持多核并行处理架构的总线进行通信和控制，其架构如图S-2所示。 
 
 图S-2 ASRPRO系统架构寄存器映射 
 芯片寄存器映射如图S-3所示，内部ROM起始地址从0x00000000开始；SRAM起始地址从0x1FF00000开始到0x1FF7FFFF结束，共640Kbyte。其余是各外设接口的起始地址。 

 图S-3 ASRPRO寄存器映射启动模式配置 
 芯片有两种启动模式，一种为上电后从芯片内部的ROM 启动，该模式为正常工作的模式；另一种为上电后从芯片内部的SRAM 启动，该模式主要用于将代码下载到SRAM 中运行的调试模式。 
 两种启动模式通过芯片的BOOT_SEL 功能引脚（与芯片PC5 引脚复用）进行区分。在芯片复位阶 
 段，将BOOT_SEL 引脚置为0，为ROM 启动，上电后芯片将ROM 重映射到0x00000000 地址；置为1，为SRAM 启动，此时需要提前将代码下载到SRAM 中，进入调试模式后，芯片内部的SRAM 会自动映射到0x00000000 地址，CPU 会直接从SRAM 中进行取指访问。 
 表S-1 芯片启动模式配置 
 启动模式选择引脚（BOOT SEL）上电时电平_ 
 启动模式 
 说明 
 
 0 
 ROM 
 正常启动，内部ROM作为启动区域 
 
 1 
 SRAM 
 调试模式，内部SRAM作为启动区域 

## 中断 
 芯片集成了内核中断控制器，可进行高效的中断处理。该控制器功能描述如下： 
  支持软件中断、计时器中断和外部中断； 
  32 路可编程外部中断； 
  3 bits 中断优先级配置，即8 个优先级等级； 
  支持软件动态可编程修改中断级别和中断优先级的数值； 
  支持基于中断级别的中断嵌套； 
  支持快速向量中断处理机制； 
  支持快速中断咬尾机制； 
  支持NMI（Non-Maskable Interrupt）。 
 中断向量表如下表所示，发生相应中断后，CPU 会从对应的中断入口地址执行指令。 
 表S-2 芯片中断向量表 
 IRQ 号 
 中断源 
 说明 
 
 0 
 INT WWDG_ 
 窗口看门狗中断 
 
 1 
 INT SCU_ 
 SCU 中断 
 
 2 
 Reserved 
 保留 
 
 3 
 INT ADC_ 
 ADC 控制器中断 
 
 4 
 Reserved 
 保留 
 
 5 
 INT TIMER0_ 
 定时器0 中断 
 
 6 
 INT TIMER1_ 
 定时器1 中断 
 
 7 
 INT TIMER2_ 
 定时器2 中断 
 
 8 
 INT TIMER3_ 
 定时器3 中断 
 
 9 
 INT IIC_ 
 IIC 中断 
 
 10 
 INT GPIO0_ 
 GPIO0 中断 
 
 11 
 INT GPIO1_ 
 GPIO1 中断 
 
 12 
 INT UART0_ 
 UART0 中断 
 
 13 
 INT UART1_ 
 UART1 中断 
 
 14 
 INT UART2_ 
 UART2 中断 
 
 15 
 INT IIS0_ 
 IIS0 中断 
 
 16 
 Reserved 
 保留 
 
 17 
 Reserved 
 保留 
 
 18 
 Reserved 
 保留 
 
 19 
 Reserved 
 保留 
 
 20 
 INT PDM_ 
 PDM 中断 
 
 21 
 INT DTR_ 
 DTR Flash 控制器中断 
 
 22 
 Reserved 
 保留 
 
 23 
 INT VDT_ 
 低电压检测指示中断 
 
 24 
 INT EXT0_ 
 外部中断0 
 
 25 
 INT EXT1_ 
 外部中断1 
 
 26 
 INT IWDG_ 
 独立看门狗中断 
 
 27 
 Reserved 
 保留 
 
 28 
 Reserved 
 保留 
 
 29 
 INT EFUSE_ 
 EFUSE 控制器中断 
 
 30 
 INT GPIO2_ 
 GPIO2 中断 

## 模块概述 
 本文档会详细描述用户经常使用到的模块及寄存器说明，列举如下： 
  系统控制单元SCU DMA 通用定时器和PWM 输出 独立看门狗（IWTD） 
  窗口看门狗（WWTD） 
  DTR_FLASH IIC IIS UART GPIO PDM ADC EFUSE 
 其它如神经网络处理器、CODEC、PDM、电源管理和PLL、EFUSE 等模块的配置和使用已包含在基础组件内， 
 不建议用户直接修改驱动或者直接操作寄存器，以避免导致基础组件工作异常，建议直接使用提供的标准 
 驱动接口，如果确实有较特殊需求请联系我司技术支持人员进行支持。 

# 四、系统控制单元SCU 
 系统控制单元主要负责芯片的时钟来源、部分时钟信号的产生与控制、中断控制等功能，该模块和DPMU 
 模块一起提供芯片的时钟控制等基本功能。 

## SCU寄存器映射 
 系统控制单元寄存器映射基地址为0x40000000，详见表SCU-1。 
 表SCU-1 系统控制单元寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 SYS CTRL CFG_ _ 
 32 
 R/W 
 0x00000401 
 系统控制寄存器 
 
 0x0C 
 EXT INT CFG_ _ 
 32 
 R/W 
 0x00000000 
 外部中断配置寄存器 
 
 0x50 
 SYSCFG LOCK CFG_ _ 
 32 
 R/W 
 0x00000000 
 系统锁定配置寄存器 
 
 0x58 
 CKCFG LOCK CFG_ _ 
 32 
 R/W 
 0x00000000 
 时钟配置锁定配置寄存器 
 
 0x80 
 CLKDIV PARAM0 CFG_ _ 
 32 
 R/W 
 0x1001808C 
 分频参数寄存器0 
 
 0x84 
 CLKDIV PARAM1 CFG_ _ 
 32 
 R/W 
 0x00008208 
 分频参数寄存器1 
 
 0x88 
 CLKDIV PARAM2 CFG_ _ 
 32 
 R/W 
 0x03C0F03C 
 分频参数寄存器2 
 
 0xB0 
 CLK DIV PARAM EN CFG_ _ _ _ 
 32 
 R/W 
 0x00000000 
 分频参数使能寄存器 
 
 0xC0 
 SRC0 MCLK CFG_ _ 
 32 
 R/W 
 0x00000001 
 MCLK 来源时钟0 配置寄存器 
 
 0xC4 
 SRC1 MCLK CFG_ _ 
 32 
 R/W 
 0x00000001 
 MCLK 来源时钟1 配置寄存器 
 
 0xC8 
 SRC2 MCLK CFG_ _ 
 32 
 R/W 
 0x00000001 
 MCLK 来源时钟2 配置寄存器 
 
 0xD0 
 MCLK0 CFG_ 
 32 
 R/W 
 0x00000001 
 IIS0 MCLK 配置寄存器 
 
 0xE0 
 IIS0 CLK SEL CFG_ _ _ 
 32 
 R/W 
 0x00000001 
 IIS0 时钟选择配置寄存器 
 
 0xF0 
 PAD CLK SEL CFG_ _ _ 
 32 
 R/W 
 0x00000009 
 IIS 引脚时钟选择配置寄存器 
 
 0xF8 
 PDM CLK SEL CFG_ _ _ 
 32 
 R/W 
 0x00000001 
 PDM 时钟选择配置寄存器 
 
 0x11C 
 SYS CLKGATE CFG0_ _ 
 32 
 R/W 
 0x00000FFC 
 系统时钟门控配置寄存器 
 
 0x124 
 AHB CLKGATE CFG_ _ 
 32 
 R/W 
 0x0000007F 
 AHB 总线模块时钟门控配置寄存器 
 
 0x128 
 APB0 CLKGATE CFG_ _ 
 32 
 R/W 
 0x00007FFF 
 APB0 总线模块时钟门控配置寄存器 
 
 0x12C 
 APB1 CLKGATE CFG_ _ 
 32 
 R/W 
 0x000001FF 
 APB1 总线模块时钟门控配置寄存器 
 
 0x178 
 SCU STATE REG_ _ 
 32 
 R/W 
 0x00000001 
 SCU 状态寄存器 
 
 0x190 
 AHB RESET CFG_ _ 
 32 
 R/W 
 0x0000007E 
 AHB 总线模块软件复位配置寄存器 
 
 0x194 
 APB0 RESET CFG_ _ 
 32 
 R/W 
 0x00000FFF 
 APB0 总线模块软件复位配置寄存器 
 
 0x198 
 APB1 RESET CFG_ _ 
 32 
 R/W 
 0x000001FF 
 APB1 总线模块软件复位配置寄存器 
 
 0x1DC 
 WAKEUP MASK CFG_ _ 
 32 
 R/W 
 0x00000000 
 唤醒Mask 配置寄存器 
 
 0x1E4 
 EXT0 FILTER CFG_ _ 
 32 
 R/W 
 0x0000FFFF 
 外部中断0 滤波使能配置寄存器 
 
 0x1E8 
 EXT1 FILTER CFG_ _ 
 32 
 R/W 
 0x0000FFFF 
 外部中断1 滤波使能配置寄存器 
 
 0x1F4 
 INT STATE REG_ _ 
 32 
 R/W 
 0x00000000 
 中断状态寄存器 

## 系统控制寄存器（SYS_CTRL_CFG） 
 偏移量：0x00 
 复位值：0x00000401 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:11 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 10 
 DTR CLK SEL_ _ 
 0x1 
 RW 
 DTR 控制器时钟来源：0：PLL 倍频前的时钟1：PLL 时钟 
 
 9 
 RUN IN FLASH EN_ _ _ 
 0x1 
 RW 
 控制系统程序在FLASH 中运行（使能Flash XIP 功能）：1：在 FLASH 中运行0：不在 FLASH 中运行 
 
 8:5 
 Reserved 
 0x1 
 RW 
 Reserved 
 
 4:1 
 NMI INT CTRL_ _ 
 0x0 
 RW 
 将 CPU 快速中断配置为如下中断源：0：Reserved 1：INT IWDG_2：INT WWDG_3：INT EXT0_4：INT EXT1_5：INT TIMER0_6：INT TIMER1_7：INT UART0_8：INT UART1_9：INT UART2_ 

 10：INT GPIO0_11：INT GPIO1_12：INT GPIO2_13：INT VDT_14：Reserved 15：INT ADC_ 
 
 0 
 SPI BOOT_ 
 0x1 
 RW 
 Flash 对应的 QSPI 控制器 BOOT 模式使能：0：Flash 对应的 QSPI 控制器为正常模式，非启动模式，用于读写 Flash 中的数据1：Flash 对应的 QSPI 控制器为 BOOT 模式，从 Flash中读取代码并执行芯片上电后会通过上电时采集的相关引脚的高低电平状态，控制系统的 BOOT 方式，若设定了当前系统从Flash 中启动，则当系统完成启动后，需要把该SPI BOOT 位配置为 0，Flash 对应的 QSPI 控制器才_能恢复到正常模式，才能正常读写 Flash 中的数据 

## 外部中断配置寄存器（EXT_INT_CFG） 
 偏移量：0x0C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:4 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 3 
 EXT1 INT EN_ _ 
 0x0 
 RW 
 外部中断1 中断使能：1：发生外部中断请求时产生对应中断0：中断不使能 
 
 2 
 EXT0 INT EN_ _ 
 0x0 
 RW 
 外部中断0 中断使能：1：发生外部中断请求时产生对应中断0：中断不使能 
 
 1 
 EXT1 INT STATE_ _ 
 0x0 
 RW 
 外部中断1 状态位：1：发生外部中断请求0：未发生外部中断请求该位写1 清除 
 
 0 
 EXT0 INT STATE_ _ 
 0x0 
 RW 
 外部中断0 状态位：1：发生外部中断请求0：未发生外部中断请求该位写1 清除 

## 系统锁定配置寄存器（SYSCFG_LOCK_CFG） 
 偏移量：0x50复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 SYSCFG LOCK_ 
 0x0 
 RW 
 软件配置系统时需先向此寄存器写0x51AC0FFE 解锁，才能写入系统控制单元各寄存器的配置。读此寄存器的值有以下含义:1：本寄存器已解锁，可以写入0：本寄存器未解锁，不能写入 

## 时钟配置锁定配置寄存器（CKCFG_LOCK_CFG） 
 偏移量：0x58 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 CKCFG LOCK_ 
 0x0 
 RW 
 软件配置PLL 和时钟门控相关寄存器时需要先向此寄存器写0x51AC0FFE 解锁，然后才能进行配置，写其他任意值锁定。读此寄存器的值有以下含义：1：本寄存器已解锁，可以写入0：本寄存器未解锁，不能写入。 

## 分频参数寄存器0（CLKDIV_PARAM0_CFG） 
 偏移量：0x80 
 复位值：0x1001808C 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 30:24 
 TIMER GPWM DIV_ _ 
 0x10 
 RW 
 TIMER 和PWM 模块的时钟分频参数 
 
 23:12 
 ST DIV_ 
 0x18 
 RW 
 CPU 内核滴答(SysTick)时钟的分频参数 
 
 11:9 
 DTR RAM DIV_ _ 
 0x0 
 RW 
 DTR Flash 模块中RAM 的时钟分频参数 
 
 8:6 
 DTR DIV_ 
 0x2 
 RW 
 DTR Flash 模块的时钟分频参数 
 
 5:0 
 ADC DIV_ 
 0xC 
 RW 
 ADC 模块的时钟分频参数 

## 分频参数寄存器1（CLKDIV_PARAM1_CFG） 
 偏移量：0x84复位值：0x00008208 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:18 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 17:12 
 UART2 DIV_ 
 0x8 
 RW 
 UART2 模块的时钟分频参数 
 
 11:6 
 UART1 DIV_ 
 0x8 
 RW 
 UART1 模块的时钟分频参数 
 
 5:0 
 UART0 DIV_ 
 0x8 
 RW 
 UART0 模块的时钟分频参数 

## 分频参数寄存器2（CLKDIV_PARAM2_CFG） 
 偏移量：0x88 
 复位值：0x03C0F03C 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:30 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 29:20 
 SRC2 MCLK DIV_ _ 
 0x3C 
 RW 
 MCLK 来源时钟2 的分频参数 
 
 19:10 
 SRC1 MCLK DIV_ _ 
 0x3C 
 RW 
 MCLK 来源时钟1 的分频参数 
 
 9:0 
 SRC0 MCLK DIV_ _ 
 0x3C 
 RW 
 MCLK 来源时钟0 的分频参数 

## 分频参数使能寄存器（CLK_DIV_PARAM_EN_CFG） 
 偏移量：0xB0 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:11 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 10 
 SRC2 MCLK DIV EN_ _ _ 
 0x0 
 RW 
 分频参数SRC2 MCLK DIV 的更新使能：_ _1：使能0：不使能 
 
 9 
 SRC1 MCLK DIV EN_ _ _ 
 0x0 
 RW 
 分频参数SRC1 MCLK DIV 的更新使能：_ _1：使能0：不使能 
 
 8 
 SRC0 MCLK DIV EN_ _ _ 
 0x0 
 RW 
 分频参数SRC0 MCLK DIV 的更新使能：_ _1：使能0：不使能 
 
 7 
 UART2 DIV EN_ _ 
 0x0 
 RW 
 分频参数UART2 DIV 的更新使能：_1：使能0：不使能 
 
 6 
 UART1 DIV EN_ _ 
 0x0 
 RW 
 分频参数UART1 DIV 的更新使能：_ 

 1：使能0：不使能 
 
 5 
 UART0 DIV EN_ _ 
 0x0 
 RW 
 分频参数UART0 DIV 的更新使能：_1：使能0：不使能 
 
 4 
 TIMER GPWM DIV EN_ _ _ 
 0x0 
 RW 
 分频参数TIMER GPWM DIV 的更新使能：_ _1：使能0：不使能 
 
 3 
 ST DIV EN_ _ 
 0x0 
 RW 
 分频参数ST DIV 的更新使能：_1：使能0：不使能 
 
 2 
 DTR RAM DIV EN_ _ _ 
 0x0 
 RW 
 分频参数DTR RAM DIV 的更新使能：_ _1：使能0：不使能 
 
 1 
 DTR DIV EN_ _ 
 0x0 
 RW 
 分频参数DTR DIV 的更新使能：_1：使能0：不使能 
 
 0 
 ADC DIV EN_ _ 
 0x0 
 RW 
 分频参数ADC DIV 的更新使能：_1：使能0：不使能 

## MCLK来源时钟0配置寄存器（SRC0_MCLK_CFG） 
 偏移量：0xC0 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:3 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 2:1 
 SRC0 MCLK SEL_ _ 
 0x0 
 RW 
 MCLK 的来源0 的时钟：0：系统内核时钟1：外部晶振时钟2：内部RC 晶振时钟3：芯片MCLK 引脚输入时钟 
 
 0 
 SRC0 MCLK CKEN_ _ 
 0x1 
 RW 
 MCLK 的来源0 的时钟门控：0：关闭该时钟1：打开该时钟 

## MCLK来源时钟1配置寄存器（SRC1_MCLK_CFG） 
 偏移量：0xC4 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:3 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 2:1 
 SRC1 MCLK SEL_ _ 
 0x0 
 RW 
 MCLK 的来源1 的时钟：0：系统内核时钟1：外部晶振时钟2：内部RC 晶振时钟3：芯片MCLK 引脚输入时钟 
 
 0 
 SRC1 MCLK CKEN_ _ 
 0x1 
 RW 
 MCLK 的来源1 的时钟门控：0：关闭该时钟1：打开该时钟 

## MCLK来源时钟2配置寄存器（SRC2_MCLK_CFG） 
 偏移量：0xC8 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:3 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 2:1 
 SRC2 MCLK SEL_ _ 
 0x0 
 RW 
 MCLK 的来源2 的时钟：0：系统内核时钟1：外部晶振时钟2：内部RC 晶振时钟3：芯片MCLK 引脚输入时钟 
 
 0 
 SRC2 MCLK CKEN_ _ 
 0x1 
 RW 
 MCLK 的来源2 的时钟门控：0：关闭该时钟1：打开该时钟 

## IIS0 MCLK配置寄存器（MCLK0_CFG） 
 偏移量：0xD0 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 5:4 
 MCLK0 FS SEL_ _ 
 0x0 
 RW 
 配置IIS0 的MCLK 的过采样率：0：128FS 1：192FS 2：256FS 3：384FS 
 
 3 
 MCLK0 WID SEL_ _ 
 0x0 
 RW 
 配置SCK 和LRCK 的频率关系比值： 

 1：SCK/LRCK=64 0：SCK/LRCK=32 
 
 2:1 
 MCLK0 SEL_ 
 0x0 
 RW 
 配置IIS0 的MCLK 来源：0：MCLK0 1：MCLK1 2：MCLK2 3：芯片MCLK 引脚输入时钟 
 
 0 
 MCLK0 CKEN_ 
 0x1 
 RW 
 IIS0 的MCLK 的时钟门控：0：关闭该时钟1：打开该时钟 

## IIS0时钟选择配置寄存器（IIS0_CLK_SEL_CFG） 
 偏移量：0xE0 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:4 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 3:1 
 IIS0 CLK SEL_ _ 
 0x0 
 RW 
 SCK/LRCK 输出来源：0：MCLK0 产生的SCK/LRCK 1：MCLK1 产生的SCK/LRCK 2：MCLK2 产生的SCK/LRCK 3：芯片引脚输入的外部SCK/LRCK 4：内部Codec 的ADC 输入时钟5：内部Codec 的DAC 输入时钟6：PDM 的输入时钟7：PDM 的输入时钟（和6 功能相同） 
 
 0 
 IIS0 CLK MUX CKEN_ _ _ 
 0x1 
 RW 
 IIS0 模块选择上述时钟来源后的时钟门控：0：关闭该时钟1：打开该时钟 

## IIS引脚时钟选择配置寄存器（PAD_CLK_SEL_CFG） 
 偏移量：0xF0 
 复位值：0x00000009 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:9 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 8 
 PAD SCK LRCK PAD OEN_ _ _ _ 
 0x0 
 RW 
 SCK 和LRCK 的芯片引脚的方向选择：0：输出 

 1：输入 
 
 7 
 PAD MCLK PAD OEN_ _ _ 
 0x0 
 RW 
 MCLK 的芯片引脚的方向选择：0：输出1：输入 
 
 6:4 
 PAD IIS CLK SEL_ _ _ 
 0x0 
 RW 
 SCK/LRCK 引脚输出来源：0：MCLK0 产生的SCK/LRCK 1：MCLK1 产生的SCK/LRCK 2：MCLK2 产生的SCK/LRCK 3：Reserved 4：内部Codec 的ADC 输入时钟5：内部Codec 的DAC 输入时钟6：PDM 的输入时钟7：PDM 的输入时钟（和6 功能相同） 
 
 3 
 PAD IIS CLK MUX CKEN_ _ _ _ 
 0x1 
 RW 
 SCK 和LRCK 选择上述时钟来源后的时钟门控：0：关闭该时钟1：打开该时钟 
 
 2:1 
 PAD MCLK SEL_ _ 
 0x0 
 RW 
 MCLK 引脚输出来源：0：MCLK0 1：MCLK1 2：MCLK2 3：低电平 
 
 0 
 PAD MCLK MUX CKEN_ _ _ 
 0x1 
 RW 
 MCLK 选择上述时钟来源后的时钟门控：0：关闭该时钟1：打开该时钟 

## PDM时钟选择配置寄存器（PDM_CLK_SEL_CFG） 
 偏移量：0xF8 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:3 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 2:1 
 PDM MCLK SEL_ _ 
 0x0 
 RW 
 PDM 模块的MCLK 来源：0：MCLK0 1：MCLK1 2：MCLK2 3：MCLK 硬件输入的时钟 
 
 0 
 PDM MCLK MUX CKEN_ _ _ 
 0x1 
 RW 
 PDM 模块的MCLK 选择上述时钟来源后的时钟门控：0：关闭该时钟1：打开该时钟 

## 系统时钟门控配置寄存器（SYS_CLKGATE_CFG0） 
 偏移量：0x11C 
 复位值：0x00000FFC 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 11 
 ROM CKEN_ 
 0x1 
 RW 
 ROM 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 10 
 SRAM6 CLKEN_ 
 0x1 
 RW 
 SRAM6 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 9 
 SRAM5 CLKEN_ 
 0x1 
 RW 
 SRAM5 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 8 
 SRAM4 CLKEN_ 
 0x1 
 RW 
 SRAM4 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 7 
 SRAM3 CLKEN_ 
 0x1 
 RW 
 SRAM3 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 6 
 SRAM2 CLKEN_ 
 0x1 
 RW 
 SRAM2 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 5 
 SRAM1 CLKEN_ 
 0x1 
 RW 
 SRAM1 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 4 
 SRAM0 CLKEN_ 
 0x1 
 RW 
 SRAM0 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 3 
 STCLK 
 0x1 
 RW 
 系统滴答时钟STCLK 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 2 
 CPU CORECLK_ 
 0x1 
 RW 
 CPU 内核时钟模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 1 
 SLEEPDEEP 
 0x0 
 RW 
 CPU 处于深度睡眠时的时钟门控：0：关闭该时钟1：打开该时钟 
 
 0 
 SLEEPING 
 0x0 
 RW 
 CPU 睡眠时的时钟门控：0：关闭该时钟 
 
 1：打开该时钟 
 注1：上述SRAM0 到SRAM6 共同组成芯片内部的640KB SRAM，正常使用时请全部设置时钟为打开状态 
 ***注2：上述深度睡眠和睡眠是CPU 的两种休眠模式，可以通过直接写CPU 内置的寄存器实现， 
 使用该模式时需提前打开对应的时钟，用户可自行查阅CPU 的相关资料进行设置*** 

## AHB总线模块时钟门控配置寄存器（AHB_CLKGATE_CFG） 
 偏移量：0x124 
 复位值：0x0000007F 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:5 
 Reserved 
 0x3 
 RW 
 Reserved 
 
 4 
 DTR CKEN_ 
 0x1 
 RW 
 DTR Flash 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 3 
 Reserved 
 0x1 
 RW 
 Reserved 
 
 2 
 ADC CKEN_ 
 0x1 
 RW 
 ADC 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 1 
 GDMA CKEN_ 
 0x1 
 RW 
 DMA 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 0 
 Reserved 
 0x1 
 RW 
 Reserved 

## APB0总线模块时钟门控配置寄存器（APB0_CLKGATE_CFG） 
 偏移量：0x128 
 复位值：0x00007FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:14 
 Reserved 
 0x3 
 RW 
 Reserved 
 
 13 
 WWDG CPU HALT CKEN_ _ _ 
 0x1 
 RW 
 窗口看门狗WWDG 模块在CPU 处于HALT 状态时的时钟门控：0：关闭该时钟1：打开该时钟 
 
 12 
 CODEC DA CKEN_ _ 
 0x1 
 RW 
 CODEC 模块DAC 的时钟门控： 

 0：关闭该时钟1：打开该时钟 
 
 11 
 CODEC AD CKEN_ _ 
 0x1 
 RW 
 CODEC 模块ADC 的时钟门控：0：关闭该时钟1：打开该时钟 
 
 10 
 TIMER3 CKEN_ 
 0x1 
 RW 
 TIMER3 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 9 
 TIMER2 CKEN_ 
 0x1 
 RW 
 TIMER2 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 8 
 TIMER1 CKEN_ 
 0x1 
 RW 
 TIMER1 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 7 
 TIMER0 CKEN_ 
 0x1 
 RW 
 TIMER0 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 6 
 GPWM3 CKEN_ 
 0x1 
 RW 
 PWM3 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 5 
 GPWM2 CKEN_ 
 0x1 
 RW 
 PWM2 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 4 
 GPWM1 CKEN_ 
 0x1 
 RW 
 PWM1 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 3 
 GPWM0 CKEN_ 
 0x1 
 RW 
 PWM0 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 2 
 PDM CKEN_ 
 0x1 
 RW 
 PDM 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 1 
 IIC CKEN_ 
 0x1 
 RW 
 IIC 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 0 
 WWDG CKEN_ 
 0x1 
 RW 
 WWDG 模块的时钟门控：0：关闭该时钟1：打开该时钟 

## APB1总线模块时钟门控配置寄存器（APB1_CLKGATE_CFG） 
 偏移量：0x12C 
 复位值：0x000001FF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:9 
 Reserved 
 0x3 
 RW 
 Reserved 
 
 8:6 
 Reserved 
 0x7 
 RW 
 Reserved 
 
 5 
 IIS0 CKEN_ 
 0x1 
 RW 
 IIS0 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 4 
 UART2 CKEN_ 
 0x1 
 RW 
 UART2 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 3 
 UART1 CKEN_ 
 0x1 
 RW 
 UART1 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 2 
 UART0 CKEN_ 
 0x1 
 RW 
 UART0 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 1 
 GPIO1 CKEN_ 
 0x1 
 RW 
 GPIO1 模块的时钟门控：0：关闭该时钟1：打开该时钟 
 
 0 
 GPIO0 CKEN_ 
 0x1 
 RW 
 GPIO0 模块的时钟门控：0：关闭该时钟1：打开该时钟 

## SCU状态寄存器（SCU_STATE_REG） 
 偏移量：0x178 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:5 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 4 
 CPU DEEPSLEEP_ 
 0x0 
 RW 
 CPU 的深度睡眠状态查询：0：不处于深度睡眠状态1：处于深度睡眠状态 
 
 3 
 CPU SLEEP_ 
 0x0 
 RW 
 CPU 的睡眠状态查询：0：不处于睡眠状态1：处于睡眠状态 
 
 2 
 PLL LOCK STATE_ _ 
 0x0 
 RW 
 PLL 的锁定状态查询：0：不处于锁定状态1：处于锁定状态 
 
 1 
 BOOT MODE_ 
 0x0 
 RW 
 系统启动模式查询：0：片内ROM 启动1：片内SRAM 启动 
 
 0 
 Reserved 
 0x1 
 RW 
 Reserved 

## AHB总线模块软件复位配置寄存器（AHB_RESET_CFG） 
 偏移量：0x190 
 复位值：0x0000007E 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:5 
 Reserved 
 0x3 
 RW 
 Reserved 
 
 4 
 DTR RSTEN_ 
 0x1 
 RW 
 DTR Flash 模块软件复位控制：0：复位1：不复位 
 
 3 
 Reserved 
 0x1 
 RW 
 Reserved 
 
 2 
 ADC RSTEN_ 
 0x1 
 RW 
 ADC 模块软件复位控制：0：复位1：不复位 
 
 1 
 GDMA RSTEN_ 
 0x1 
 RW 
 DMA 模块软件复位控制：0：复位1：不复位 
 
 0 
 Reserved 
 0x1 
 RW 
 Reserved 

## APB0总线模块软件复位配置寄存器（APB0_RESET_CFG） 
 偏移量：0x194 
 复位值：0x00000FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 11 
 TIMER23 RSTEN_ 
 0x1 
 RW 
 TIMER2 和TIMER3 模块软件复位控制：0：复位1：不复位 
 
 10 
 Reserved 
 0x1 
 RW 
 Reserved 
 
 9 
 TIMER01 RSTEN_ 
 0x1 
 RW 
 TIMER0 和TIMER1 模块软件复位控制：0：复位1：不复位 
 
 8 
 Reserved 
 0x1 
 RW 
 Reserved 
 
 7 
 GPWM23 RSTEN_ 
 0x1 
 RW 
 PWM2 和PWM3 模块软件复位控制：0：复位1：不复位 
 
 6 
 Reserved 
 0x1 
 RW 
 Reserved 
 
 5 
 GPWM01 RSTEN_ 
 0x1 
 RW 
 PWM0 和PWM1 模块软件复位控制：0：复位1：不复位 
 
 4 
 Reserved 
 0x1 
 RW 
 Reserved 
 
 3 
 CODEC RSTEN_ 
 0x1 
 RW 
 CODEC 模块软件复位控制：0：复位1：不复位 
 
 2 
 PDM RSTEN_ 
 0x1 
 RW 
 PDM 模块软件复位控制：0：复位1：不复位 
 
 1 
 IIC RSTEN_ 
 0x1 
 RW 
 IIC 模块软件复位控制：0：复位1：不复位 
 
 0 
 WWDG RSTEN_ 
 0x1 
 RW 
 窗口看门狗WWDG 模块软件复位控制：0：复位1：不复位 

## APB1总线模块软件复位配置寄存器（APB1_RESET_CFG） 
 偏移量：0x198 
 复位值：0x000001FF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 5 
 IIS0 RSTEN_ 
 0x1 
 RW 
 IIS0 模块软件复位控制：0：复位1：不复位 
 
 4 
 UART2 RSTEN_ 
 0x1 
 RW 
 UART2 模块软件复位控制：0：复位1：不复位 
 
 3 
 UART1 RSTEN_ 
 0x1 
 RW 
 UART1 模块软件复位控制：0：复位1：不复位 
 
 2 
 UART0 RSTEN_ 
 0x1 
 RW 
 UART0 模块软件复位控制：0：复位1：不复位 
 
 1 
 GPIO1 RSTEN_ 
 0x1 
 RW 
 GPIO1 模块软件复位控制：0：复位1：不复位 
 
 0 
 GPIO0 RSTEN_ 
 0x1 
 RW 
 GPIO0 模块软件复位控制：0：复位1：不复位 

## 唤醒Mask配置寄存器（WAKEUP_MASK_CFG） 
 偏移量：0x1DC 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:17 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 16 
 ADC INT_ 
 0x0 
 RW 
 ADC 模块中断唤醒使能：0：禁止1：使能 
 
 15 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 14 
 VDT INT_ 
 0x0 
 RW 
 VDT 模块中断唤醒使能：0：禁止1：使能 
 
 13 
 IIS INT_ 
 0x0 
 RW 
 IIS 模块中断唤醒使能：0：禁止1：使能 
 
 12 
 GPIO2 INT_ 
 0x0 
 RW 
 GPIO2 模块中断唤醒使能：0：禁止1：使能 
 
 11 
 GPIO1 INT_ 
 0x0 
 RW 
 GPIO1 模块中断唤醒使能：0：禁止1：使能 
 
 10 
 GPIO0 INT_ 
 0x0 
 RW 
 GPIO0 模块中断唤醒使能：0：禁止1：使能 
 
 9 
 UART2 INT_ 
 0x0 
 RW 
 UART2 模块中断唤醒使能：0：禁止1：使能 
 
 8 
 UART1 INT_ 
 0x0 
 RW 
 UART1 模块中断唤醒使能：0：禁止1：使能 
 
 7 
 UART0 INT_ 
 0x0 
 RW 
 UART0 模块中断唤醒使能：0：禁止1：使能 
 
 6 
 TIMER1 INT_ 
 0x0 
 RW 
 TIMER1 模块中断唤醒使能：0：禁止1：使能 
 
 5 
 TIMER0 INT_ 
 0x0 
 RW 
 TIMER0 模块中断唤醒使能：0：禁止1：使能 
 
 4 
 WWDG INT_ 
 0x0 
 RW 
 窗口看门狗WWDG 模块中断唤醒使能：0：禁止1：使能 
 
 3 
 IWDG INT_ 
 0x0 
 RW 
 独立看门狗IWDG 模块中断唤醒使能：0：禁止1：使能 
 
 2 
 EXT INT1_ 
 0x0 
 RW 
 外部中断1 模块中断唤醒使能：0：禁止1：使能 
 
 1 
 EXT INT0_ 
 0x0 
 RW 
 外部中断0 模块中断唤醒使能：0：禁止1：使能 
 
 0 
 SCU INT_ 
 0x0 
 RW 
 SCU 模块中断唤醒使能：0：禁止1：使能 

## 外部中断0滤波使能配置寄存器（EXT0_FILTER_CFG） 
 偏移量：0x1E4 
 复位值：0x0000FFFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:21 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 20 
 FILTER0 EN_ 
 0x0 
 RW 
 外部中断0 输入信号滤波功能使能：0：禁止1：使能 
 
 19:0 
 EXT0 FILTER_ 
 0xFFFF 
 RW 
 外部中断0 滤波参数 

## 外部中断1 滤波使能配置寄存器（EXT1_FILTER_CFG） 
 偏移量：0x1E8 
 复位值：0x0000FFFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:21 
 Reserved 
 0x0 
 RW 
 Reserved 
 
 20 
 FILTER1 EN_ 
 0x0 
 RW 
 外部中断1 输入信号滤波功能使能：0：禁止1：使能 
 
 19:0 
 EXT1 FILTER_ 
 0xFFFF 
 RW 
 外部中断1 滤波参数 
 
 注：外部中断0 和外部中断1 可以进行数字滤波，滤波时以一个晶振时钟周期进行计数，累计计数值大于等于EXT0_FILTER/EXT1_FILTER 的值时，才会触发对应的外部中断。 
 EXT0_FILTER/EXT1_FILTER 的值越大，需要外部中断保持有效触发电平的时间越长。 

## 中断状态寄存器（INT_STATE_REG） 
 偏移量：0x1F4 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:17 
 Reserved 
 0x0 
 W1C 
 Reserved 
 
 16 
 ADC INT WAKE_ _ 
 0x0 
 W1C 
 ADC 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 15 
 Reserved 
 0x0 
 W1C 
 Reserved 
 
 14 
 VDT INT WAKE_ _ 
 0x0 
 W1C 
 VDT 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 13 
 IIS INT WAKE_ _ 
 0x0 
 W1C 
 IIS 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 12 
 GPIO2 INT WAKE_ _ 
 0x0 
 W1C 
 GPIO2 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 11 
 GPIO1 INT WAKE_ _ 
 0x0 
 W1C 
 GPIO1 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 10 
 GPIO0 INT WAKE_ _ 
 0x0 
 W1C 
 GPIO0 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 9 
 UART2 INT WAKE_ _ 
 0x0 
 W1C 
 UART2 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 8 
 UART1 INT WAKE_ _ 
 0x0 
 W1C 
 UART1 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 7 
 UART0 INT WAKE_ _ 
 0x0 
 W1C 
 UART0 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 6 
 TIMER1 INT WAKE_ _ 
 0x0 
 W1C 
 TIMER1 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 5 
 TIMER0 INT WAKE_ _ 
 0x0 
 W1C 
 TIMER0 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 4 
 WWDG INT WAKE_ _ 
 0x0 
 W1C 
 窗口看门狗WWDG 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 3 
 IWDG INT WAKE_ _ 
 0x0 
 W1C 
 独立看门狗IWDG 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 2 
 EXT INT1 WAKE_ _ 
 0x0 
 W1C 
 外部中断1 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 1 
 EXT INT0 WAKE_ _ 
 0x0 
 W1C 
 外部中断0 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 
 
 0 
 SCU INT WAKE_ _ 
 0x0 
 W1C 
 SCU 模块中断唤醒状态：0：中断未引起系统唤醒1：中断引起系统唤醒，向该位写1 清除该状态 

# 五、DPMU 
 DPMU 模块主要负责芯片的模拟PMU 的控制、时钟门控和复位、PLL、系统唤醒、IO 引脚复用的切换控制等 
 功能，该模块和SCU 模块一起提供芯片的时钟控制等基本功能。因为系统模拟部分对芯片工作非常重要， 
 不推荐用户自行配置，建议使用我司提供的默认配置，本文档不阐述模拟PMU 相关的寄存器说明，仅针对 
 复位、时钟门控、IO 引脚复用等寄存器做说明。 

## DPMU 寄存器映射 
 DPMU 寄存器映射基地址为0x40030000，详见表DPMU-1。 
 表DPMU-1 DPMU 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 CFG LOCK CFG_ _ 
 32 
 R/W 
 0x00000000 
 配置锁定寄存器 
 
 0x10 
 SYS RESET CFG_ _ 
 32 
 R/W 
 0x00000000 
 系统复位配置寄存器 
 
 0x14 
 SYS SOFTRST CFG_ _ 
 32 
 R/W 
 0x00000000 
 系统软件复位配置寄存器 
 
 0x20 
 SYS CLK SEL CFG_ _ _ 
 32 
 R/W 
 0x00000004 
 系统时钟选择配置寄存器 
 
 0x30 
 PLL CFG_ 
 32 
 R/W 
 0x00001407 
 PLL 配置寄存器 
 
 0x34 
 AON CLK PARAM CFG_ _ _ 
 32 
 R/W 
 0x00204080 
 时钟分频配置寄存器 
 
 0x40 
 AON CLK PARAM EN CFG_ _ _ _ 
 32 
 R/W 
 0x00000000 
 时钟分频使能配置寄存器 
 
 0x50 
 AON CLKGATE CFG_ _ 
 32 
 R/W 
 0x0000007F 
 时钟门控配置寄存器 
 
 0x70 
 AON RESET CFG_ _ 
 32 
 R/W 
 0x0000001F 
 复位配置寄存器 
 
 0x140 
 IOREUSE CFG0_ 
 32 
 R/W 
 0x00000000 
 IO 复用配置寄存器0 
 
 0x144 
 IOREUSE CFG1_ 
 32 
 R/W 
 0x00000000 
 IO 复用配置寄存器1 
 
 0x14C 
 OD CFG0_ 
 32 
 R/W 
 0x00000000 
 IO 开漏状态配置寄存器0 
 
 0x150 
 PD CFG0_ 
 32 
 R/W 
 0x00000000 
 IO 下拉状态配置寄存器0 
 
 0x158 
 PU CFG0_ 
 32 
 R/W 
 0x00000000 
 IO 上拉状态配置寄存器0 
 
 0x160 
 DS CFG0_ 
 32 
 R/W 
 0x00000000 
 IO 驱动能力配置寄存器0 
 
 0x164 
 DS CFG1_ 
 32 
 R/W 
 0x00000000 
 IO 驱动能力配置寄存器1 
 
 0x190 
 AD CFG0_ 
 32 
 R/W 
 0x00000000 
 IO 复用AD 配置寄存器0 
 
 0x194 
 OD CFG1_ 
 32 
 R/W 
 0x00000000 
 IO 开漏状态配置寄存器1 
 
 0x198 
 PD CFG1_ 
 32 
 R/W 
 0x00000000 
 IO 下拉状态配置寄存器1 
 
 0x19C 
 PU CFG1_ 
 32 
 R/W 
 0x00000000 
 IO 上拉状态配置寄存器1 
 
 0x1A0 
 DS CFG2_ 
 32 
 R/W 
 0x00000000 
 IO 驱动能力配置寄存器2 
 
 0x1C0 
 RST STATE REG_ _ 
 32 
 R/W 
 0x00000001 
 复位状态寄存器 

## 配置锁定寄存器（CFG_LOCK_CFG） 
 偏移量：0x00 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 CFG LOCK CFG_ _ 
 0x00000000 
 R/W 
 寄存器LOCK 命令。软件配置其他寄存器时需先向此寄存器写0x51AC0FFE 时解锁。读此寄存器时：1：已解锁，可以写入；0:未解锁，不能写入。 

## 系统复位配置寄存器（SYS_RESET_CFG） 
 偏移量：0x10 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:10 
 Reserved 
 0 
 R/W 
 Reserved 
 
 9:8 
 wwdg rst sel_ _ 
 0 
 R/W 
 WWDG 模块检测到系统喂狗异常时的复位范围：2’b10：复位全系统（PLL\CPU\外设\SCU 内部时钟分频器被复位）2’b11：复位系统总线（CPU\外设\SCU 内部时钟分频器被复位）other value：无复位操作 
 
 7:6 
 iwdg rst sel_ _ 
 0 
 R/W 
 IWDG 模块检测到系统喂狗异常时的复位范围：2’b10：复位全系统（PLL\CPU\外设\SCU 内部时钟分频器被复位）2’b11：复位系统总线（CPU\外设\SCU 内部时钟分频器被复位）other value：无复位操作 
 
 5:4 
 soft rst sel_ _ 
 0 
 R/W 
 软件复位的复位范围：2’b10：复位全系统（PLL\CPU\外设\SCU 内部时钟分频器被复位）2’b11：复位系统总线（CPU\外设\SCU 内部时钟分频器被复位）other value：无复位操作 
 
 3:2 
 Reserved 
 0 
 R/W 
 Reserved 
 
 1:0 cpu_rstreq_rst_sel 0 R/W CPU 内核发出复位请求时的复位范围： 
 2’b10：复位CPU 内核2’b11：复位系统总线（CPU\外设\SCU 内部时钟分频器被复位）other value：无复位操作 

## 系统软件复位配置寄存器（SYS_SOFTRST_CFG） 
 偏移量：0x14 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 SOFT SOFTRST CFG_ _ 
 0 
 R/W 
 为提供软件可操作的系统复位方式，设置此寄存器，当软件写入参数与固定特征值0xdeadbeef 匹配时，产生软件复位请求 

## 系统时钟选择配置寄存器（SYS_CLK_SEL_CFG） 
 偏移量：0x20 
 复位值：0x00000004 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:3 
 Reserved 
 0 
 R/W 
 Reserved 
 
 2 
 sys clk sel_ _ 
 0x1 
 R/W 
 系统时钟选择：0：采用系统SRC 时钟，该时钟来源由本寄存器1：0 位的配置决定1：PLL 产生的时钟 
 
 1:0 
 src clk sel_ _ 
 0 
 R/W 
 系统SRC 时钟来源选择：2’b01：内部RC 振荡器产生的时钟2’b11：外部晶体振荡器产生的时钟other：Reserved 

## PLL 配置寄存器（PLL_CFG） 
 偏移量：0x30 
 复位值：0x00001407 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:15 
 Reserved 
 0 
 R/W 
 Reserved 
 
 14 
 BYPASS 
 0x0 
 R/W 
 PLL 时钟bypass 使能：0：输出PLL 处理（倍频、分频）后的时钟1：输出PLL 处理前的时钟 
 
 13:6 
 M 
 0x50 
 R/W 
 PLL 系数M 
 
 5:2 
 N 
 0x1 
 R/W 
 PLL 系数N 
 
 1:0 
 OD 
 0x3 
 R/W 
 PLL 系数OD 
 
 PLL 倍频频率可以按以下公式计算：PLL 时钟= 输入时钟× M 的值/N 的值× 1/NO 其中，NO = 2 的 
 （OD 的值）次方 

## 时钟分频配置寄存器（AON_CLK_PARAM_CFG） 
 偏移量：0x34 
 复位值：0x00204080 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:24 
 Reserved 
 0 
 R/W 
 Reserved 
 
 23:17 
 timer pwm div_ _ 
 0x10 
 R/W 
 TIMER 和PWM 模块的时钟分频系数 
 
 16:10 
 iwdg div_ 
 0x10 
 R/W 
 IWDG 模块时钟分频系数 
 
 9:6 
 apb div_ 
 0x2 
 R/W 
 APB 总线时钟分频系数，该分频影响APB 总线上的全部外设 
 
 5:0 
 ipcore div_ 
 0x0 
 R/W 
 IP 内核时钟分频系数 

## 时钟分频使能配置寄存器（AON_CLK_PARAM_EN_CFG） 
 偏移量：0x40 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:5 
 Reserved 
 0 
 R/W 
 Reserved 
 
 4 
 timer gpwm div en_ _ _ 
 0x0 
 R/W 
 TIMER 和PWM 模块时钟分频系数更新使能：0：不更新1：更新该位配置为1 生效后，自动清除为0 
 
 3 
 iwdg div en_ _ 
 0x0 
 R/W 
 IWDG 模块时钟分频系数更新使能：0：不更新1：更新该位配置为1 生效后，自动清除为0 
 
 2 
 apb div en_ _ 
 0x0 
 R/W 
 APB 总线时钟分频系数更新使能：0：不更新1：更新 

 该位配置为1 生效后，自动清除为0 
 
 1 
 ipcore div en_ _ 
 0x0 
 R/W 
 IP 内核时钟分频系数更新使能：0：不更新1：更新该位配置为1 生效后，自动清除为0 
 
 0 
 pll cfg en_ _ 
 0x0 
 R/W 
 PLL 配置更新使能：0：不更新1：更新该位配置为1 生效后，自动清除为0 

## 时钟门控配置寄存器（AON_CLKGATE_CFG） 
 偏移量：0x50 
 复位值：0x0000007F 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x3 
 R/W 
 Reserved 
 
 5 
 iwdg cpu halt cken_ _ _ 
 0x1 
 R/W 
 CPU 处于halt 状态时IWDG 模块时钟门控使能：0：自动关闭时钟1：不自动关闭时钟 
 
 4 
 timer1 gpwm1 cken_ _ 
 0x1 
 R/W 
 TIMER1 和PWM1 模块时钟门控使能：0：关闭时钟1：打开时钟 
 
 3 
 timer0 gpwm0 cken_ _ 
 0x1 
 R/W 
 TIMER0 和PWM0 模块时钟门控使能：0：关闭时钟1：打开时钟 
 
 2 
 efuse cken_ 
 0x1 
 R/W 
 EFUSE 模块时钟门控使能：0：关闭时钟1：打开时钟 
 
 1 
 iwdg cken_ 
 0x1 
 R/W 
 IWDG 模块时钟门控使能：0：关闭时钟1：打开时钟 
 
 0 
 gpio cken_ 
 0x1 
 R/W 
 GPIO 模块时钟门控使能：0：关闭时钟1：打开时钟 

## 复位配置寄存器（AON_RESET_CFG） 
 偏移量：0x70 
 复位值：0x0000001F 
 位域 名称 复位值 类型 描述 
 31:5 
 Reserved 
 0x3 
 R/W 
 Reserved 
 
 4 
 pll rsten_ 
 0x1 
 R/W 
 PLL 模块复位使能：0：复位1：不复位 
 
 3 
 timer01 gpwm01 rsten_ _ 
 0x1 
 R/W 
 TIMER0/1 和PWM0/1 模块复位使能：0：复位1：不复位 
 
 2 
 efuse rsten_ 
 0x1 
 R/W 
 EFUSE 模块复位使能：0：复位1：不复位 
 
 1 
 iwdg rsten_ 
 0x1 
 R/W 
 IWDG 模块复位使能：0：复位1：不复位 
 
 0 
 gpio rsten_ 
 0x1 
 R/W 
 GPIO 模块复位使能：0：复位1：不复位 
 
 下述是IO 相关的寄存器组，列举全部寄存器后再说明具体的使用方法。 

## IO 复用配置寄存器0（IOREUSE_CFG0） 
 偏移量：0x140 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31 
 Reserved 
 0 
 R/W 
 Reserved 
 
 30:0 
 IOREUSE CFG0_ 
 0x0 
 R/W 
 IOREUSE CFG0 配置项，具体功能请参考下面的说明和表格_ 

## IO 复用配置寄存器1（IOREUSE_CFG1） 
 偏移量：0x144 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:21 
 Reserved 
 0 
 R/W 
 Reserved 
 
 20:0 
 IOREUSE CFG1_ 
 0x0 
 R/W 
 IOREUSE CFG1 配置项，具体功能请参考下面的说明和表格_ 

## IO 开漏状态配置寄存器0（OD_CFG0） 
 偏移量：0x14C复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:15 
 Reserved 
 0 
 R/W 
 Reserved 
 
 14:0 
 OD CFG0_ 
 0x0 
 R/W 
 OD CFG0 配置项，具体功能请参考下面的说明和表格_ 

## IO 下拉状态配置寄存器0（PD_CFG0） 
 偏移量：0x150 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31 
 Reserved 
 0 
 R/W 
 Reserved 
 
 30:0 
 PD CFG0_ 
 0x0 
 R/W 
 PD CFG0 配置项，具体功能请参考下面的说明和表格_ 

## IO 上拉状态配置寄存器0（PU_CFG0） 
 偏移量：0x158 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31 
 Reserved 
 0 
 R/W 
 Reserved 
 
 30:0 
 PU CFG0_ 
 0x0 
 R/W 
 PU CFG0 配置项，具体功能请参考下面的说明和表格_ 

## IO 驱动能力配置寄存器0（DS_CFG0） 
 偏移量：0x160 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 DS CFG0_ 
 0x0 
 R/W 
 DS CFG0 配置项，具体功能请参考下面的说明和表格_ 

## IO 驱动能力配置寄存器1（DS_CFG1） 
 偏移量：0x164 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 DS CFG1_ 
 0x0 
 R/W 
 DS CFG1 配置项，具体功能请参考下面的说明和表格_ 

## IO 复用AD 配置寄存器0（AD_CFG0） 
 偏移量：0x190 
 复位值：0x00000003 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0 
 R/W 
 Reserved 
 
 11:0 
 AD CFG0_ 
 0x3 
 R/W 
 AD CFG0 配置项，具体功能请参考下面的说明和表格_ 

## IO 开漏状态配置寄存器1（OD_CFG1） 
 偏移量：0x194 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 Reserved 
 0 
 R/W 
 Reserved 
 
 15:0 
 OD CFG1_ 
 0x0 
 R/W 
 OD CFG1 配置项，具体功能请参考下面的说明和表格_ 

## IO 下拉状态配置寄存器1（PD_CFG1） 
 偏移量：0x198 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 Reserved 
 0 
 R/W 
 Reserved 
 
 15:0 
 PD CFG0_ 
 0x0 
 R/W 
 PD CFG0 配置项，具体功能请参考下面的说明和表格_ 

## IO 上拉状态配置寄存器1（PU_CFG1） 
 偏移量：0x19C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 Reserved 
 0 
 R/W 
 Reserved 
 
 15:0 PU_CFG1 0x0 R/W PU_CFG1 配置项，具体功能请参考下面的说明和表格 

## IO 驱动能力配置寄存器2（DS_CFG2） 
 偏移量：0x1A0 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 DS CFG2_ 
 0x0 
 R/W 
 DS CFG2 配置项，具体功能请参考下面的说明和表格_ 
 
 上述IO 相关的寄存器组，每个位都是配置为1 时有效，IO 复用决定了对应的IO 处于何种功能状态，AD 
 复用决定对应的IO 是否配置为模拟ADC 输入口，上下拉和开漏寄存器决定了对应的IO 是否开启内部上拉、 
 下拉或开漏状态（IO 开漏时支持外部5V 输入），DS 寄存器决定了对应的IO 的驱动能力，有两位有效数 
 据，当温度在25 度，芯片工作在3.3V 和1.1V 电压情况下，DS 值和对应的标称驱动能力如下表所示： 
 DS | Ioh（高电平2.4V 时输出电流）| Iol（低电平2.4V 时输入电流）:–: | :–: | :–: | 0 | 33.1mA 
 | 19.3mA 1 | 39.7mA | 23.1mA 2 | 46.4mA | 26.9mA 3 | 53mA | 30.8mA 
 芯片各个IO 和对应的IO 配置寄存器的控制关系表如下图所示： 
 
 图D-1 IO 和寄存器位对应关系 
 上述IO 复用配置中，该IO 配置的IOREUSE 寄存器位的值决定了该IO 当前处于第几个工作模式，工作模 
 式和IO 的关系如下图所示： 
 
 图D-2 IO 功能复用关系 

## 复位状态寄存器（RST_STATE_REG） 
 偏移量：0x1C0 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0 
 W1C 
 Reserved 
 
 5 
 SOFT RST STATE_ _ 
 0x0 
 W1C 
 软件造成复位的状态位，1 为复位状态，该位写1 时清除为0 
 
 4 
 WWDG RST STATE_ _ 
 0x0 
 W1C 
 WWDG 造成复位的状态位，1 为复位状态，该位写1 时清除为0 
 
 3 
 IWDG RST STATE_ _ 
 0x0 
 W1C 
 IWDG 造成复位的状态位，1 为复位状态，该位写1 时清除为0 
 
 2 
 Reserved 
 0 
 W1C 
 Reserved 
 
 1 
 CPU REQ RST STATE_ _ _ 
 0x0 
 W1C 
 CPU 复位请求造成复位的状态位，1 为复位状态，该位写1 时清除为0 
 
 1 
 POWER ON RST STATE_ _ _ 
 0x1 
 W1C 
 上电造成复位的状态位，1 为复位状态，该位写1 时清除为0 

# 六、DMA 
 DMA 实现了一种无需CPU 参与、完全依靠硬件的在外设及/或存储器之间传递数据的工作方式，从而极大 
 地解放了CPU，提升了效率。通过DMA，系统可以在外设与存储器之间、存储器与存储器之间快速传输数 
 据，无需CPU 的任何干涉。 

## 功能介绍 
 DMA 控制器主要特征如下： 
  1 个DMA 通道，4 个DMA 请求，每个通道只支持单向传输 支持single 请求和burst 请求 支持存储器-存储器、存储器-外设、外设-存储器传输 通过使用链表，支持分散/连续地址的DMA 传输 硬件DMA 通道优先级，通道0 具有最高优先级，通道2 具有最低优先级 两个AHB 总线master 支持DMA 源地址与目的地址递增或不递增 DMA burst size 可配置 每个通道内部具有4 字的FIFO 支持8-bit、16-bit 以及32-bit 宽度的传输 DMA 传输完成或者DMA 传输错误产生中断请求 DMA 中断请求可屏蔽 DMA 屏蔽前中断请求状态可查询 
 为使DMA 正常工作，软件配置时需满足下列配置顺序： 
 配置 DMACCxSrcAddr 、DMACCxDestAddr 、DMACCxLLI 、DMACCxControl 、 
 DMACCxConfiguration 等通道寄存器 
 使能DMA 通道3. 使能DMA 控制器 
 芯片的DMA 支持2 个通道，通道的source 和destination 可根据传输的方向配置，每个请求传输数据时 
 使用哪个DMA 通道由软件根据DMA 控制器来配置决定。 
 DMA 请求为burst 请求，相关寄存器为DMACBREQ[15:0]。DMA 请求可以通过软件（DMACSoftBReq、 
 DMACSoftSReq）和硬件来产生。硬件DMA 请求的分配如表D-1 所示。 
 表D-1 DMA burst 传输请求分配 
 偏移量 
 名称 
 描述 
 
 0 
 DTR Flash 
 DTR Flash 通道 
 
 1-3 
 Reserved 
 保留 
 
 4 
 UART0 RX_ 
 UART0 接收 
 
 5 
 UART0 TX_ 
 UART0 发送 
 
 6 
 UART1 RX_ 
 UART1 接收 
 
 7 
 UART1 TX_ 
 UART1 发送 
 
 8 
 UART2 RX_ 
 UART1 接收 
 
 9 
 UART2 TX_ 
 UART1 发送 
 
 10-15 
 Reserved 
 保留 
 
 上述DMA 支持的模块，都有独立的访问地址，DTR Flash 模块是0x60000000，UART0 是0x61000000，UART1 
 是0x62000000，UART3 是0x63000000。 

## 寄存器映射 
 DMA 控制器DMAC 的寄存器映射基地址为0x40001000，详见表D-2。 
 表D-2 DMA 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x000 
 DMACIntStatus 
 8 
 RO 
 0x00 
 中断状态寄存器 
 
 0x004 
 DMACIntTCStatus 
 8 
 RO 
 0x00 
 传输计数中断状态寄存器 
 
 0x008 
 DMACIntTCClear 
 8 
 WO 
 0x00 
 传输计数中断清除寄存器 
 
 0x00C 
 DMACIntErrorStatus 
 8 
 RO 
 0x00 
 传输错误中断状态寄存器 
 
 0x010 
 DMACIntErrClr 
 8 
 WO 
 0x00 
 传输错误中断清除寄存器 
 
 0x014 
 DMACRawIntTCStatus 
 8 
 RO 
 0x00 
 传输计数原始中断状态寄存器 
 
 0x018 
 DMACRawIntErrorStatus 
 8 
 RO 
 0x00 
 传输错误原始中断状态寄存器 
 
 0x01C 
 DMACEnbldChns 
 8 
 RO 
 0x00 
 通道使能状态寄存器 
 
 0x030 
 DMACConfiguration 
 3 
 R/W 
 0x0 
 配置寄存器 
 
 0x100 
 DMACCxSrcAddr 
 32 
 R/W 
 0x00000000 
 通道源地址寄存器 
 
 0x104 
 DMACCxDestAddr 
 32 
 R/W 
 0x00000000 
 通道目的地址寄存器 
 
 0x108 
 DMACCxLLI 
 32 
 R/W 
 0x00000000 
 通道链表寄存器 
 
 0x10C 
 DMACCxControl 
 32 
 R/W 
 0x00000000 
 通道控制寄存器 
 
 0x110 
 DMACCxConfiguration 
 20 
 R/W 
 0x00000 
 通道配置寄存器 

## 中断状态寄存器（DMACIntStatus） 
 偏移量：0x000 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 R 
 Reserved 
 
 7:0 
 IntStatus 
 0x00 
 R 
 掩蔽后DMA 中断的状态，低3 位有效，1 表示发生中断 

## 传输计数中断状态寄存器（DMACIntTCStatus） 
 偏移量：0x004 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 R 
 Reserved 
 
 7:0 
 IntTCStatus 
 0x00 
 R 
 中断终端计数请求状态，低3 位有效，1 表示发生传输计数中断 

## 传输计数中断清除寄存器（DMACIntTCClear） 
 偏移量：0x008 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 W 
 Reserved 
 
 7:0 
 IntTCClear 
 0x00 
 W 
 终端计数请求清除，低3 位有效，写1 清除传输计数中断状态 

## 传输错误中断状态寄存器（DMACIntErrorStatus） 
 偏移量：0x00C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 R 
 Reserved 
 
 7:0 
 IntErrorStatus 
 0x00 
 R 
 中断错误状态，低3 位有效，1 表示发生传输错误中断 

## 传输错误中断清除寄存器（DMACIntErrClr） 
 偏移量：0x010 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 W 
 Reserved 
 
 7:0 
 IntErrClr 
 0x00 
 W 
 中断错误清除，低3 位有效，写1 表示清除传输错误中断 

## 传输计数原始中断状态寄存器（DMACRawIntTCStatus） 
 偏移量：0x014 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 R 
 Reserved 
 
 7:0 
 RawIntTCStatus 
 0x00 
 R 
 屏蔽前终端计数中断的状态，低3 位有效，1 表示发生传输计数原始中断 

## 传输错误原始中断状态寄存器（DMACRawIntErrorStatus） 
 偏移量：0x018 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 R 
 Reserved 
 
 7:0 
 RawIntErrorStatus 
 0x00 
 R 
 掩蔽前错误中断的状态，低3 位有效，1 表示发生传输错误原始中断 

## 通道使能状态寄存器（DMACEnbldChns） 
 偏移量：0x01C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0 
 R 
 Reserved 
 
 7:0 
 EnabledChannels 
 0x00 
 R 
 通道使能状态，低3 位有效，1 表示对应通道使能 

## 配置寄存器（DMACConfiguration） 
 偏移量：0x030 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0 
 R/W 
 Reserved 
 
 0 
 E 
 0 
 R/W 
 DMAC 使能:0：不使能1：使能该位重置为0，禁用DMAC 可降低功耗。 

## 通道源地址寄存器（DMACCxSrcAddr） 
 偏移量：0x100 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 SrcAddr 
 0 
 R/W 
 DMA 源地址 

## 通道目的地址寄存器（DMACCxDestAddr） 
 偏移量：0x104 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 DestAddr 
 0 
 R/W 
 DMA 目的地址 

## 通道链表寄存器（DMACCxLLI） 
 偏移量：0x108 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:2 
 LLI 
 0x00000000 
 R/W 
 链接列表项。下一个LLI 地址的位[31:2]，地址位[1:0]为0。 
 
 1 
 Reserved 
 0 
 R/W 
 Reserved 
 
 0 
 LM 
 0 
 R/W 
 AHB 主选择用于加载下一个LLI 0：AHB 主1 1：AHB 主2 

## 通道控制寄存器（DMACCxControl） 
 偏移量：0x10C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31 
 I 
 0 
 R/W 
 终端计数中断启用位。它控制当前LLI 是否会触发终端计数中断。 
 
 30:28 
 Prot 
 0x0 
 R/W 
 保护 
 
 27 
 DI 
 0 
 R/W 
 终端计数中断启用位。它控制当前LLI 是否预期触发终端计数中断。目的地增量：每次传输后，目标地址都会递增。 
 
 26 
 SI 
 0 
 R/W 
 源增量。设置后，源地址在每次传输后递增。 
 
 25 
 D 
 0 
 R/W 
 目的地AHB 主机选择：0：为目的地传输选择AHB 主机1 1：为目的地传输选择AHB 主机2 
 
 24 
 S 
 0 
 R/W 
 源AHB 主机选择：0：源传输选择AHB 主机1 1：源传输选择AHB 主机2 
 
 23:21 
 DWidth 
 0x0 
 R/W 
 目标传输宽度。传输宽度超过AHB 主总线宽度是非法的。源和目标宽度可以彼此不同。硬件会在需要时自动打包和解包数据。 
 
 20:18 
 SWidth 
 0x0 
 R/W 
 源传输宽度。传输宽度超过AHB 主总线宽度是非法的。源和目标宽度可以彼此不同。硬件会在需要时自动打包和解包数据。 
 
 17:15 
 DBSize 
 0x0 
 R/W 
 源传输大小。传输大小超过AHB 主总线大小是非法的。源和目标大小可以彼此不同。硬件会在需要时自动打包和解包数据。 
 
 14:12 
 SBSize 
 0x0 
 R/W 
 源突发大小。指示组成源突发的传输数。必须将此值设置为源外围设备的突发大小，如果源是内存，则设置为内存边界大小。 
 
 11:0 
 TransferSize 
 0x000 
 R/W 
 传输大小。当DMAC 是流量控制器时，写入此字段可设置传输的大小。从该字段读取的数据表示在目标总线上完成的传输数。当通道处于活动状态时读取寄存器并不能提供有用的信息，因为当软件处理读取的值时，通道可能已经进行了处理。您应该只在通道启用然后禁用时使用它。 

## 通道配置寄存器（DMACCxConfiguration） 
 偏移量：0x110 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:19 
 EN 
 0x0000 
 R/W 
 POR power down 控制位0：开启 

 1：关闭，POR RESET=POR VDD_ _ 
 
 18 
 H 
 0 
 R/W 
 暂停：0：启用DMA 请求1：忽略额外的源DMA 请求通道FIFO 的内容被排出。您可以将此值与活跃位和通道使能位一起使用，以完全禁用DMA 通道。 
 
 17 
 A 
 0 
 R 
 活跃：0：FIFO 通道中没有数据1：通道的FIFO 有数据您可以将此值与暂停位和通道使能位一起使用，以完全禁用DMA 通道。 
 
 16 
 L 
 0 
 R/W 
 锁定：设置为1 时，此位启用锁定传输。 
 
 15 
 ITC 
 0 
 R/W 
 终端计数中断掩码。清除时，该位屏蔽相关通道的终端计数中断。 
 
 14 
 IE 
 0 
 R/W 
 中断错误掩码。清除时，该位掩盖了相关通道的错误中断。 
 
 13:11 
 FlowCntrl 
 0x0 
 R/W 
 流量控制和传输类型。此值表示流量控制器和传输类型。流量控制器可以是DMAC、源外围设备或目标外围设备。传输类型可以是存储器到存储器、存储器到外围设备、外围设备到存储器或外围设备到外围设备。 
 
 10 
 Reserved 
 0 
 R/W 
 Reserved 
 
 9:6 
 DestPeripheral 
 0x0 
 R/W 
 目标外围设备。此值选择DMA 目标请求外设。如果传输的目标是内存，则忽略此字段。 
 
 5 
 Reserved 
 0 
 R/W 
 Reserved 
 
 4:1 
 SrcPeripheral 
 0x0 
 R/W 
 目标外围设备。此值选择DMA 目标请求外设。如果传输的目标是内存，则忽略此字段。 
 
 0 
 E 
 0 
 R/W 
 通道使能位。读取此位表示通道当前是否使能或不使能：0：通道不使能1：通道使能 

# 七、通用定时器和PWM输出 

## 功能介绍 
 通用定时器可产生PWM 波输出以及定时器中断信号，两个定时器单元可独立作为单独的定时器工作 
 也可以组合成一个级联的定时器。定时器单元进行32 位定时器的递减计数，可产生周期性的中断或 
 者PWM 波形，两个定时器单元进行级联工作时，需将TIMER_UNIT_0的周期性的中断作为TIMER_UNIT_1 
 的计数时钟。定时器单元从寄存器TIMER_SC 递减TIMER_SPWMC 时，PWM 输出置高，递减到0 时PWM 
 输出置低，同时产生可配宽度的中断信号，每个定时器单元具有如下一些特征： 
  多种计数方式：单周期、自动重新开始以及自由计数模式 PWM 输出 计数时钟分频 级联模式 可产生周期性中断 
 芯片有四个专用TIMER（TIMER0 到TIMER3），六个专用PWM（PWM0 到PWM5）。 

## 寄存器映射 
 TIMER0 / 1 / 2 / 3 寄存器映射的基地址分别为0x40018000、0x40019000、0x4001A000、0x4001B000， 
 PWM0 / 1 / 2 / 3 / 4 / 5 寄存器映射的基地址分别为0x40014000、0x40015000、0x40016000、 
 0x40017000、0x40034000、0x40035000，具体的寄存器映射见表T-1。 
 表T-1 TIMER 和PWM 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 TIMER CFG_ 
 32 
 R/W 
 0x00000000 
 配置寄存器 
 
 0x04 
 TIMER CFG1_ 
 32 
 R/W 
 0x00000010 
 配置寄存器1 
 
 0x08 
 TIMER EW_ 
 32 
 R/W 
 0x00000000 
 事件寄存器 
 
 0x0C 
 TIMER SC_ 
 32 
 R/W 
 0x00000000 
 周期寄存器 
 
 0x10 
 TIMER CC_ 
 32 
 RO 
 0x00000000 
 计数值寄存器 
 
 0x14 
 TIMER SPWMC_ 
 32 
 R/W 
 0x00000000 
 PWM 周期寄存器（PWM 专用） 
 
 0x18 
 TIMER CFG0_ 
 32 
 R/W 
 0x00000000 
 配置寄存器0 

## 配置寄存器（TIMER_CFG） 
 偏移量：0x00 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:9 
 Reserved 
 0x00 0000_ 
 R/W 
 保留 
 
 8:7 
 TM 
 0x0 
 R/W 
 定时器中断信号宽度：0x0：由TIMER CFG1[CT]清除_0x1：2 个时钟周期0x2：4 个时钟周期0x3：8 个时钟周期 
 
 6 
 TP 
 0 
 R/W 
 定时器中断极性：0：高有效1：低有效 
 
 5 
 CS 
 0 
 R/W 
 计数时钟源：0：PCLK 1：EXT CLK（专用PWM 接PCLK）_ 
 
 4:2 
 CM 
 0x0 
 R/W 
 计数模式：0x0：单周期模式0x1：自动重新计数模式0x2：自由计数模式0x3：事件计数模式0x4-0x7：预留 
 
 1:0 
 TS 
 0x0 
 R/W 
 计数时钟分频：0x0：不分频0x1：2 分频0x2：4 分频0x3：16 分频 

## 配置寄存器1（TIMER_CFG1） 
 偏移量：0x04 
 复位值：0x00000010 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:4 
 Reserved 
 0x0000001 
 R/W 
 保留 
 
 3 
 RU 
 0 
 R/W 
 TIMER CC 寄存器所保存的值：_0：该位置位前的计数值1：当前计数值 
 
 2 
 CT 
 0 
 R 
 清除定时器中断：0：无影响1：清除定时器中断 
 
 1 
 PC 
 0 
 R/W 
 暂停计数： 

 0：正常计数1：暂停计数 
 
 0 
 RES 
 0 
 R 
 重新计数：0：无影响1：从TIMER SPWMC 和TIMER SC 重载，递减计数_ _ 

## 事件寄存器（TIMER_EW） 
 偏移量：0x08 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0x0000000 
 R/W 
 保留 
 
 0 
 EW 
 0 
 R/W 
 事件计数重载，一个时钟周期后自清该位事件计数模式：0：无影响1：计数器减1 

## 周期寄存器（TIMER_SC） 
 偏移量：0x0C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 TIMER SC_ 
 0x0000000 
 R/W 
 定时器周期值 

## 计数值寄存器（TIMER_CC） 
 偏移量：0x10 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 TIMER CC_ 
 0x0000000 
 R/W 
 当前计数值 

## PWM周期寄存器（TIMER_SPWMC） 
 偏移量：0x14复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 TIMER SPWMC_ 
 0x0000000 
 R/W 
 PWM 周期值 

## 配置寄存器0（TIMER_CFG0） 
 偏移量：0x18 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:3 
 Reserved 
 0x0000000 
 R/W 
 保留 
 
 2 
 TRU EN_ 
 0 
 R/W 
 输入信号TIMER RU 使能： 0：TIMER RU 无效_1：TIMER RU 为1 时，TIMER CC 更新 _ 
 
 1 
 Reversed 
 0 
 R/W 
 保留 
 
 0 
 TSEL CLK_ 
 0 
 R/W 
 计数时钟选择：0：PCLK 或者EXT CLK_1：级联时钟 

# 八、独立看门狗（IWTD） 

## 功能介绍 
 看门狗定时器是一种硬件定时电路，主要用于监测系统是否发生由软件工作异常而引发的故障。独 
 立看门狗模块基于一个32-bit 递减计数器，使用独立于PCLK 的时钟计数，当计数器递减计数到0 
 时，产生中断请求，计数器重载初值再次进行递减计数，再递减计数到0 之前若中断未被清除，将 
 产生复位请求，同时计数器停止计数。中断请求和复位请求都可以通过寄存器配置为使能或者禁止， 
 当禁止中断请求时，计数器停止计数，当中断请求重新使能后，计数器重载初值进行递减计数。 
 软件配置时需向锁定寄存器中写入0x1ACCE551，才能访问相关的其余寄存器。 

## 寄存器映射 
 IWTD 寄存器映射的基地址为0x40032000，具体的寄存器映射见表I-1。 
 表I-1 IWTD 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 WdogLoad 
 32 
 R/W 
 0xFFFFFFFF 
 计数初值寄存器 
 
 0x04 
 WdogValue 
 32 
 RO 
 0xFFFFFFFF 
 计数值寄存器 
 
 0x08 
 WdogControl 
 32 
 R/W 
 0x00000000 
 控制寄存器 
 
 0x0C 
 WdogIntClr 
 32 
 WO 
 - 
 中断清除寄存器 
 
 0x10 
 WdogRIS 
 32 
 RO 
 0x00000000 
 原始中断状态寄存器 
 
 0x14 
 WdogMIS 
 32 
 RO 
 0x00000000 
 屏蔽中断状态寄存器 
 
 0xC00 
 WdogLock 
 32 
 R/W 
 0x00000000 
 锁定寄存器 

## 计数初值寄存器（WdogLoad） 
 偏移量：0x00 
 复位值：0xFFFFFFFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WdogLoad 
 0xFFFFFFFF 
 R/W 
 计数初值寄存器 

## 计数值寄存器（WdogValue） 
 偏移量：0x04 
 复位值：0xFFFFFFFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WdogValue 
 0xFFFFFFFF 
 R/W 
 计数值寄存器 

## 控制寄存器（WdogControl） 
 偏移量：0x08 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:2 
 Reserved 
 0x00000000 
 R/W 
 保留 
 
 1 
 RESEN 
 0 
 R/W 
 复位请求使能：0：禁止1：使能 
 
 0 
 INTEN 
 0 
 R/W 
 中断请求使能：0：禁止1：使能 

## 中断清除寄存器（WdogIntClr） 
 偏移量：0x0C 
 复位值：- 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WdogIntClr 
 - 
 WO 
 中断清除寄存器：向此寄存器写入任何值可清除中断请求，计数器重载初值进行递减计数。 

## 原始中断状态寄存器（WdogRIS） 
 偏移量：0x10 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0x00000000 
 RO 
 保留 
 
 0 
 WdogRIS 
 0 
 RO 
 原始中断状态 

## 原始中断状态寄存器（WdogRIS） 
 偏移量：0x14 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0x00000000 
 RO 
 保留 
 
 0 
 WdogMIS 
 0 
 RO 
 屏蔽中断状态 

## 锁定寄存器（WdogLock） 
 偏移量：0xC00 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:2 
 WdogLock 
 0x00000000 
 R/W 
 锁定寄存器：向此寄存器写入0x1ACCE551 才能写该模块相关其他所有的寄存器，否则不能写其他所有的寄存器。读此寄存器时：0x00000000：可以写其他所有寄存器0x00000001：不能写其他所有寄存器 

# 九、窗口看门狗（WWTD） 

## 功能介绍 
 窗口看门狗的时钟是从APB 时钟PCLK 分频得到的，当使用后假如软件在计数器到达指定值之前未能及时 
 “喂狗”，就会产生复位或者中断。此外，WWTD 还具有一个可配置的窗口值，假如软件在计数值达到窗 
 口下限值之前或者上限值之后“喂狗”，也会产生中断或复位。因此软件必须在一个限定的时间窗口内“喂 
 狗”。 
 窗口看门狗的主要特征有： 
  时钟来自于PCLK 分频 支持基于窗口的service 支持正常模式和pre-warning alarm 模式 正常模式下，喂狗时机错误、计数器越界、喂狗值写错可立即产生复位请求 Pre-warning alarm 模式下，第一次越上界产生中断，第二次越上界产生复位请求；喂狗值错或 
 者喂狗时机在下界之前产生复位请求 锁定寄存器，避免寄存器误操作 

## 寄存器映射 
 WWTD 寄存器映射的基地址为0x40010000，具体的寄存器映射见表W-1。 
 表W-1 WWTD 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 WDT CTR_ 
 32 
 R/W 
 0x00000000 
 控制寄存器 
 
 0x04 
 WDT SCALE_ 
 32 
 R/W 
 0x00000001 
 分频寄存器 
 
 0x08 
 WDT SRV_ 
 32 
 WO 
 - 
 喂狗值寄存器 
 
 0x0C 
 WDT WLB_ 
 32 
 R/W 
 0x00000000 
 窗口下界寄存器 
 
 0x10 
 WDT WUB_ 
 32 
 R/W 
 0xFFFFFFFF 
 窗口上界寄存器 
 
 0x14 
 WDT LOCK_ 
 32 
 R/W 
 0x00000000 
 解锁命令寄存器 
 
 0x18 
 WDT COUNT_ 
 32 
 RO 
 0x00000000 
 计数值寄存器 
 
 0x1C 
 WDT STATUS_ 
 32 
 RO 
 0x00000000 
 状态寄存器 

## 控制寄存器（WDT_CTR） 
 偏移量：0x00复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:7 
 Reserved 
 0x0000000 
 R/W 
 保留 
 
 6 
 INT EN_ 
 0 
 R/W 
 中断产生使能：0：禁止1：使能 
 
 5 
 RST EN_ 
 0 
 R/W 
 复位产生使能：0：禁止1：使能 
 
 4 
 WIND EN_ 
 0 
 R/W 
 Window 功能开关：0：在上限以内的范围内喂狗即可1：必须在窗口范围内喂狗 
 
 3 
 HALT EN_ 
 0 
 R/W 
 保留 
 
 2 
 MODE 
 0 
 R/W 
 工作模式：0：正常模式1：pre-warning alarm 模式 
 
 1 
 CLK SEL_ 
 0 
 R/W 
 时钟选择：0：PCLK 分频后时钟1：外部输入时钟 
 
 0 
 GLB ENB_ 
 0 
 R/W 
 WWTD 使能：0：禁止1：使能 

## 分频寄存器（WDT_SCALE） 
 偏移量：0x04 
 复位值：0x00000001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 15:0 
 WDT SCALE_ 
 0x0001 
 R/W 
 分频寄存器。当选择PCLK 分频后的时钟作为计时参考时钟时，此寄存器作为PCLK 的分频系数。当配置为0 或1 时即不分频 

## 喂狗值寄存器（WDT_SRV） 
 偏移量：0x08 
 复位值：- 
 位域 名称 复位类型 描述 

 值 

 31:0 
 WDT SRV_ 
 - 
 WO 
 喂狗值寄存器：在窗口内向该寄存器写入0xABADC0DE 即表示喂狗，若写入其他值会产生复位请求。如果中断请求已经产生，写入0xABADC0DE 会清除中断请求 

## 窗口下界寄存器（WDT_WLB） 
 偏移量：0x0C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WDT WLB_ 
 0x00000000 
 R/W 
 窗口下界寄存器 

## 窗口上界寄存器（WDT_WUB） 
 偏移量：0x10 
 复位值：0xFFFFFFFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WDT WUB_ 
 0xFFFFFFFF 
 R/W 
 窗口上界寄存器 

## 解锁命令寄存器（WDT_LOCK） 
 偏移量：0x14 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WDT LOCK_ 
 0x00000000 
 R/W 
 解锁命令寄存器：向此寄存器写入0x51ACCE55 才能写该模块相关其他所有的寄存器，否则不能写其他所有的寄存器。读此寄存器时：0x00000000：不能写其他所有寄存器0x00000001：可以写其他所有寄存器 

## 计数值寄存器（WDT_COUNT） 
 偏移量：0x18复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WDT COUNT_ 
 0x00000000 
 RO 
 计数值寄存器 

## 状态寄存器（WDT_STATUS） 
 偏移量：0x1C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0x00000000 
 RO 
 保留 
 
 0 
 CNT EXT_ 
 0 
 RO 
 计数值计数越界状态：1：已越上界0：未越上界 

# 十、DTR Flash 
 芯片内置了支持以DTR、单线、四线方式工作的Nor Flash 控制器，可以支持各类Nor Flash 器件。芯片 
 已内置有Nor Flash，用户使用时可以直接调用相应驱动代码，来实现Flash 烧写和读取等功能。 

## 功能介绍 
 DMA 控制器主要特征如下： 
  数据总线接口： 
 o 支持BIT/HALF-WORD/WORD 读写操作o 支持SINGLE/BURST4/BURST8/BUSRT16 操作 
  SPI 接口： 
 o 支持4 线SPI o 支持SPI（单线）/OCTAL（4 线）/DTR（4 线双沿）三种传输模式o 兼容FLASH 各种命令操作o 支持发送操作的相位调整o 支持采集数据时的采集时钟相位调整及delayline 微调o 支持DQS 方式采集数据 
  三种控制器操作模式： 
 o 预取读操作模式（XIP） 
 o 通用操作模式 
  传输支持寄存器或FIFO 缓存 
 o 一个读操作异步FIFO，数据宽度32BIT，深度64，触发阈值可配置o 一个写操作异步FIFO，数据宽度32BIT，深度64，触发阈值可配置o 两个32BIT 的数据配置寄存器o 两个32BIT 的数据读取寄存器 
  支持的中断类型： 
 o 通用操作模式完成标志中断源o 错误的写操作中断源o FIFO underflow\overflow 中断源o 复位期间操作中断源 
  支持DMA 传输 

## 寄存器映射 
 DTR Flash 控制器的寄存器映射基地址为0x40004000，详见表F-1。 
 表F-1 DTR Flash 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 GLOBE CFG_ 
 32 
 R/W 
 0x00000000 
 全局配置寄存器 
 
 0x04 
 GLOBE1 CFG_ 
 32 
 R/W 
 0x00000000 
 全局配置寄存器1 
 
 0x08 
 RX CLK CFG_ _ 
 32 
 R/W 
 0x00000010 
 接收时钟配置寄存器 
 
 0x0C 
 ADDR MASK CFG_ _ 
 32 
 R/W 
 0x00000FFF 
 地址屏蔽配置寄存器 
 
 0x10 
 GM CFG_ 
 32 
 R/W 
 0x00000000 
 通用模式配置寄存器 
 
 0x14 
 GM1 CFG_ 
 32 
 R/W 
 0x00000000 
 通用模式配置寄存器1 
 
 0x18 
 GM ADDR CFG_ _ 
 32 
 R/W 
 0x00000000 
 通用模式读写地址配置寄存器 
 
 0x1C 
 GM DATA SIZE CFG_ _ _ 
 32 
 R/W 
 0x00000000 
 通用模式数据大小配置寄存器 
 
 0x20 
 RD CFG_ 
 32 
 R/W 
 0x00000000 
 预取读模式配置寄存器 
 
 0x24 
 RD1 CFG_ 
 32 
 R/W 
 0x00000000 
 预取读模式配置寄存器1 
 
 0x30 
 FIFO LEVEL CFG_ _ 
 32 
 R/W 
 0x00000000 
 FIFO 级别配置寄存器 
 
 0x34 
 R/W DATA0 CFG_ _ 
 32 
 R/W 
 0x00000000 
 读写缓存寄存器0 
 
 0x38 
 R/W DATA1 CFG_ _ 
 32 
 R/W 
 0x00000000 
 读写缓存寄存器1 
 
 0x3C 
 INT CTRL CFG_ _ 
 32 
 R/W 
 0x00000000 
 中断控制配置寄存器 
 
 0x40 
 STATE REG_ 
 32 
 R/W 
 0x00000040 
 状态寄存器 

## 全局配置寄存器（GLOBE_CFG） 
 偏移量：0x000 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:14 
 Reserved 
 0 
 R/W 
 Reserved 
 
 13 
 flash clk bypass_ _ 
 0x0 
 R/W 
 Flash 器件时钟旁路，可以使控制器核Flash 采用同一个外部时钟，配置为1 有效。当使能此功能时，需要tx data shift_ 发送数据相位配置为0、rx nege en 和rx nege sample 配置 _ _ _ 

 为1。 
 
 12 
 dpm en_ 
 0x0 
 R/W 
 发送的dpm 模式使能，配置为1 有效 
 
 11 
 dtr tx nege en_ _ _ 
 0x0 
 R/W 
 DTR 模式下发送数据时钟下降沿相位调整，配置为1 有效 
 
 10:8 
 dtr tx data shift_ _ _ 
 0x0 
 R/W 
 DTR 模式下发送数据时钟相位平移的周期数 
 
 7 
 dtr tx nege en_ _ _ 
 0x0 
 R/W 
 正常模式下发送数据时钟下降沿相位调整，配置为1 有效 
 
 6:4 
 dtr tx data shift_ _ _ 
 0x0 
 R/W 
 正常模式下发送数据时钟相位平移的周期数 
 
 3:2 
 ram clk md_ _ 
 0x0 
 R/W 
 fifo 的flash 侧时钟与内部sram 时钟频率关系:0：同频1：2 分频2：4 分频 
 
 1:0 
 flash clk div_ _ 
 0x0 
 R/W 
 Flash 器件时钟的频率：0：内核时钟的2 分频1：内核时钟的4 分频2：内核时钟的6 分频3：内核时钟的8 分频 

## 全局配置寄存器1（GLOBE1_CFG） 
 偏移量：0x004 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:11 
 Reserved 
 0 
 R/W 
 Reserved 
 
 10 
 flash R/Wdata maxnum en_ _ _ 
 0x0 
 R/W 
 单次传输限制使能，配置为1 有效 
 
 9:2 
 flash R/Wdata maxnum_ _ 
 0x0 
 R/W 
 单次传输最大的读写数据个数，其值为该寄存器配置值再加1 个Word 
 
 1 
 flash hw reset_ _ 
 0x0 
 R/W 
 flash 硬件复位，配置为1 有效 
 
 0 
 ecc dect en_ _ 
 0x0 
 R/W 
 ECC 信号检测使能，配置为1 有效 

## 接收时钟配置寄存器（RX_CLK_CFG） 
 偏移量：0x08 
 复位值：0x00000010 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:22 
 Reserved 
 0 
 R/W 
 Reserved 
 
 21 
 rx nege sample_ _ 
 0x0 
 R/W 
 非DTR 模式下，接收时钟使用下降沿采样，配置为1 有效 
 
 20 
 rx dqs en_ _ 
 0x0 
 R/W 
 接收时钟选择外部dps 信号，配置为1 有效 
 
 19:4 
 rx clk delay sel_ _ _ 
 0x1 
 R/W 
 delay line 选择： [19]RX CLK 时域，rx wptr 相位选择 0x0:下降沿采样0x1:上升沿采样[18]RX CLK 时域，rx wptr 输出选择 0x0:原始rx wptr 输出_0x1:相位调整rx wptr 输出 [17]core clk 时域，rx wptr 相位选择_ 0x0:下降沿采样0x1:上升沿采样[16]core clk 时域，rx wptr 输出选择 0x0:原始rx wptr 输出_0x1:相位调整rx wptr 输出 [15:12]保留[11:4]delay line 的级数范围（1-32）级_ 
 
 3 
 rx nege en_ _ 
 0x0 
 R/W 
 接收时钟下降沿相位调整使能，配置为1 有效 
 
 2:0 
 rx clk shift_ _ 
 0x0 
 R/W 
 接收时钟相位平移的周期数 

## 地址屏蔽配置寄存器（ADDR_MASK_CFG） 
 偏移量：0x0C 
 复位值：0x00000FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0 
 R/W 
 Reserved 
 
 11:0 
 addr mask_ 
 0xFFF 
 R/W 
 配置地址的屏蔽，系统默认Flash 的低16bit 地址位（15:0）为有效，该寄存器每一位顺序对应Flash 从第16bit 地址的对应位，如bit0 对应的是Flash 地址的第16bit 位，对该位写1 为屏蔽，0 为不屏蔽例：器件大小2MB，器件有效地址共21 位，addr mask = 0xFE0；_器件大小4MB，器件有效地址共22 位，addr mask = 0xFC0；_器件大小16MB，器件有效地址共24 位，ddr mask = 0xF00； 器件大小32MB，器件有效地址共25 位,addr mask = 0xE00。 

## 通用模式配置寄存器（GM_CFG） 
 偏移量：0x10 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:29 
 Reserved 
 0 
 R/W 
 Reserved 
 
 28:24 
 gm dummy cycle_ _ 
 0x0 
 R/W 
 Dummy 等待flash 的周期数 
 
 23 
 gm data store md_ _ _ 
 0x0 
 R/W 
 读写数据存放方式：0：fifo 1：rw data reg(不支持dma 模式）_ _ 
 
 22 
 gm dma wreq md_ _ _ 
 0x0 
 R/W 
 DMA 写请求发送方式：0：写fifo amempty（快空状态）时发送写请求1：写fifo empty（空状态）时发送写请求 
 
 21 
 gm dma en_ _ 
 0x0 
 R/W 
 DMA 模式使能，配置为1 有效 
 
 20 
 Reserved 
 0x0 
 R/W 
 Reserved 
 
 19 
 gm crm en_ _ 
 0x0 
 R/W 
 连续读模式使能，配置为1 有效 
 
 18:15 
 gm data md sel_ _ _ 
 0x0 
 R/W 
 读写数据的模式选择：4’b0000：单线模式4’b0001：4 线模式4’b0100：单线merge 模式4’b0101：4 线merge 模式4’b1000：DTR 单线模式4’b1001：DTR4 线模式4’b1100：DTR 单线merge 模式4’b1101：DTR4 线merge 模式其它：Reseverd 
 
 14 
 gm write en_ _ 
 0x0 
 R/W 
 写数据使能，配置为1 有效 
 
 13 
 gm read en_ _ 
 0x0 
 R/W 
 读数据使能，配置为1 有效 
 
 12 
 gm dummy en_ _ 
 0x0 
 R/W 
 Dummy 等待使能，配置为1 有效 
 
 11 
 gm crb en_ _ 
 0x0 
 R/W 
 连续读bit 发送使能，配置为1 有效 
 
 10:7 
 gm data md sel_ _ _ 
 0x0 
 R/W 
 发送地址的模式选择：4’b0000：单线模式4’b0001：4 线模式4’b0100：单线merge 模式4’b0101：4 线merge 模式4’b1000：DTR 单线模式4’b1001：DTR4 线模式4’b1100：DTR 单线merge 模式4’b1101：DTR4 线merge 模式其它：Reseverd 
 
 6 
 gm addr en_ _ 
 0x0 
 R/W 
 发送地址使能，配置为1 有效 
 
 5:2 
 gm cmd md sel_ _ _ 
 0x0 
 R/W 
 发送命令的模式选择：4’b0000：单线模式4’b0001：4 线模式4’b0100：单线merge 模式4’b0101：4 线merge 模式4’b1000：DTR 单线模式4’b1001：DTR4 线模式4’b1100：DTR 单线merge 模式4’b1101：DTR4 线merge 模式其它：Reseverd 
 
 1 
 gm cmd en_ _ 
 0x0 
 R/W 
 发送命令使能，配置为1 有效 
 
 0 
 gm en_ 
 0x0 
 R/W 
 通用模式总使能，配置为1 有效，写1 后生效后该bit位自清除为0 

## 通用模式配置寄存器1（GM1_CFG） 
 偏移量：0x14 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:27 
 Reserved 
 0 
 R/W 
 Reserved 
 
 26 
 gm cmd size_ _ 
 0x0 
 R/W 
 命令的数据长度，该长度为该位的值+1 个Byte 
 
 25:24 
 gm addr size_ _ 
 0x0 
 R/W 
 地址的数据长度，该长度为该位的值+1 个Byte 
 
 23:16 
 gm crb code_ _ 
 0x0 
 R/W 
 发送的连续读bit 数据 
 
 15:8 
 gm cmd code1_ _ 
 0x0 
 R/W 
 发送的命令编码数据1 
 
 7:0 
 gm cmd code0_ _ 
 0x0 
 R/W 
 发送的命令编码数据0 

## 通用模式读写地址配置寄存器（GM_ADDR_CFG） 
 偏移量：0x18 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 gm address_ 
 0 
 R/W 
 通用模式读写地址 

## 通用模式数据大小配置寄存器（GM_DATA_SIZE_CFG） 
 偏移量：0x1C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:20 
 Reserved 
 0 
 R/W 
 Reserved 
 
 19:0 
 rw data size_ _ 
 0 
 R/W 
 读写的数据字节个数，单位为Byte 

## 预取读模式配置寄存器（RD_CFG） 
 偏移量：0x20复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:23 
 Reserved 
 0 
 R/W 
 Reserved 
 
 22 
 prefetch en_ 
 0 
 R/W 
 预取读模式总使能，配置为1 有效 
 
 21:17 
 rd dummy cycle_ _ 
 0 
 R/W 
 Dummy 等待flash 的周期 
 
 16 
 Reserved 
 0 
 R/W 
 Reserved 
 
 15:12 
 rd data md sel_ _ _ 
 0x0 
 R/W 
 读数据的模式选择：4’b0000：单线模式4’b0001：4 线模式4’b0100：单线merge 模式4’b0101：4 线merge 模式4’b1000：DTR 单线模式4’b1001：DTR4 线模式4’b1100：DTR 单线merge 模式4’b1101：DTR4 线merge 模式其它：Reseverd 
 
 11 
 rd dummy en_ _ 
 0 
 R/W 
 Dummy 等待使能，配置为1 有效 
 
 10 
 rd crb en_ _ 
 0 
 R/W 
 连续读bit 发送使能，配置为1 有效 
 
 9:6 
 rd addr md sel_ _ _ 
 0x0 
 R/W 
 发送地址的模式选择：4’b0000：单线模式4’b0001：4 线模式4’b0100：单线merge 模式4’b0101：4 线merge 模式4’b1000：DTR 单线模式4’b1001：DTR4 线模式4’b1100：DTR 单线merge 模式4’b1101：DTR4 线merge 模式其它：Reseverd 
 
 5:2 
 rd cmd md sel_ _ _ 
 0x0 
 R/W 
 发送命令的模式选择：4’b0000：单线模式4’b0001：4 线模式4’b0100：单线merge 模式4’b0101：4 线merge 模式4’b1000：DTR 单线模式4’b1001：DTR4 线模式4’b1100：DTR 单线merge 模式4’b1101：DTR4 线merge 模式其它：Reseverd 
 
 1 
 rd cmd en_ _ 
 0 
 R/W 
 发送命令使能，配置为1 有效 
 
 0 
 rd en_ 
 0 
 R/W 
 预取读模式总使能，配置为1 有效 

## 预期读模式配置寄存器1（RD1_CFG） 
 偏移量：0x24复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:27 
 Reserved 
 0 
 R/W 
 Reserved 
 
 26 
 rd cmd size_ _ 
 0x0 
 R/W 
 命令的数据长度，该长度为该位的值+1 个Byte 
 
 25:24 
 rd addr size_ _ 
 0x0 
 R/W 
 地址的数据长度，该长度为该位的值+1 个Byte 
 
 23:16 
 rd crb code_ _ 
 0x0 
 R/W 
 发送的连续读bit 数据 
 
 15:8 
 rd cmd code1_ _ 
 0x0 
 R/W 
 发送的命令编码数据1 
 
 7:0 
 rd cmd code0_ _ 
 0x0 
 R/W 
 发送的命令编码数据0 

## FIFO 级别配置寄存器（FIFO_LEVEL_CFG） 
 偏移量：0x30 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:19 
 Reserved 
 0 
 R/W 
 Reserved 
 
 18:13 
 rfifo amfull level_ _ 
 0x0 
 R/W 
 配置读FIFO 中，amfull（几乎满）的数据个数阈值标准，达到时即触发对应条件 
 
 12:7 
 rd arfifo amempty levelddr size_ _ _ _ 
 0x0 
 R/W 
 配置读FIFO 中，amempty（几乎空）的数据个数阈值标准，达到时即触发对应条件 
 
 6:0 
 wfifo amfull level_ _ 
 0x0 
 R/W 
 配置写FIFO 中，amfull（几乎满）的数据个数阈值标准，达到时即触发对应条件 

## 读写缓存寄存器0（RW_DATA0_CFG） 
 偏移量：0x34 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 rw data reg0_ _ 
 0 
 R/W 
 读写缓存，选择数据储存为寄存器时的第一个WORD 数据 

## 读写缓存寄存器1（RW_DATA1_CFG） 
 偏移量：0x38复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 rw data reg1_ _ 
 0 
 R/W 
 读写缓存，选择数据储存为寄存器时的第二个WORD 数据 

## 中断控制配置寄存器（INT_CTRL_CFG） 
 偏移量：0x3C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0 
 R/W 
 Reserved 
 
 5 
 hready error int en_ _ _ 
 0 
 R/W 
 hready 错误中断使能，配置为1 有效 
 
 4 
 ecc error int en_ _ _ 
 0 
 R/W 
 ECC 错误中断使能，配置为1 有效 
 
 3 
 gm done int en_ _ _ 
 0 
 R/W 
 通用模式处理完成中断使能，配置为1 有效 
 
 2 
 prefetch md close int en_ _ _ _ 
 0 
 R/W 
 预取模式命令完成中断使能，配置为1 有效 
 
 1 
 rfifo under flow int en_ _ _ _ 
 0 
 R/W 
 读FIFO 低于预设值中断使能，配置为1 有效 
 
 0 
 wfifo overflow int en_ _ _ 
 0 
 R/W 
 写FIFO 高于预设值中断使能，配置为1 有效 

## 状态寄存器（STATE_REG） 
 偏移量：0x40 
 复位值：0x00000040 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:9 
 Reserved 
 0 
 R/W 
 Reserved 
 
 8 
 main ctrl busy_ _ 
 0 
 R 
 主控制忙状态，只读，1 为忙 
 
 7 
 arbt busy_ 
 0 
 R 
 arbt 忙状态，只读，1 为忙 
 
 6 
 data if hready_ _ 
 1 
 R 
 数据处于hready 错状态，只读，1 为该状态 
 
 5 
 hready error int_ _ 
 0 
 R/W 
 hready 错误中断状态，1 为触发中断，该位写1 清除 
 
 4 
 ecc error int_ _ 
 0 
 R/W 
 ECC 错误中断状态，1 为触发中断，该位写1 清除 
 
 3 
 gm done int_ _ 
 0 
 R/W 
 通用模式处理完成中断状态，1 为触发中断，该位写1清除 
 
 2 
 prefetch md close int_ _ _ 
 0 
 R/W 
 预取模式命令完成中断状态，1 为触发中断，该位写1清除 
 
 1 
 rfifo under flow int_ _ _ 
 0 
 R/W 
 读FIFO 低于预设值中断状态，1 为触发中断，该位写1 清除 
 
 0 wfifo_overflow_int 0 R/W 写FIFO 高于预设值中断状态，1 为触发中断，该位写 
 1 清除 

# 十一、IIC 

## 功能介绍 
 芯片内置IICC（Inter IC Controller，IIC 总线控制器），支持标准传输模式速率100Kbit/s 和快 
 速传输模式速率400Kbit/s。其主要特征如下： 
  支持IIC Master 模式，master 时支持7 位和10 位寻址 支持IIC transmitter 和receiver 功能 IIC 总线速率可配置，支持Standard-100Kbps/Fast-400Kbps 速率 支持多master 总线仲裁功能 支持SCL 总线时钟同步和握手机制 支持中断和查询操作方式操作 

## 寄存器映射 
 IIC 寄存器映射的基地址为0x40011000，详细的寄存器映射见表IIC-1。 
 表IIC-1 IIC 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 IIC SCLDIV_ 
 32 
 R/W 
 0x00FA00FA 
 IIC SCL 分频参数寄存器 
 
 0x04 
 IIC SRHLD_ 
 32 
 R/W 
 0x00FA00FA 
 IIC Start 条件hold time 
 
 0x08 
 IIC DTHLD_ 
 32 
 R/W 
 0x00040004 
 IIC SDA Data time 
 
 0x0C 
 IIC GLBCTRL_ 
 32 
 R/W 
 0x00040080 
 IIC 全局控制寄存器 
 
 0x10 
 IIC CMD_ 
 32 
 R/W 
 0x00000000 
 IIC 命令寄存器 
 
 0x14 
 IIC INTEN_ 
 32 
 R/W 
 0x00000000 
 IIC 中断使能控制寄存器 
 
 0x18 
 IIC INTCLR_ 
 32 
 WO 
 0x00000000 
 IIC 中断清除寄存器 
 
 0x20 
 IIC TXDR_ 
 32 
 R/W 
 0x00000000 
 IIC 发送数据寄存器 
 
 0x24 
 IIC RXDR_ 
 32 
 RO 
 0x00000000 
 IIC 接收数据寄存器 
 
 0x28 
 IIC TIMEOUT_ 
 32 
 R/W 
 0x05F5E100 
 IIC Timeout 寄存器 
 
 0x2C 
 IIC STATUS_ 
 32 
 RO 
 0x00001004 
 IIC 状态寄存器 

## SCL分频参数寄存器（IIC_SCLDIV） 
 偏移量：0x00复位值：0x00FA00FA 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 IIC SCLHWID_ 
 0x00FA 
 R/W 
 SCL 高电平宽度，仅master 有效，以PCLK 为时钟进行计数。默认按50MHz-100Kbps 设置5us。 
 
 15:0 
 IIC SCLLWID_ 
 0x00FA 
 R/W 
 SCL 低电平宽度，以PCLK 为时钟进行计数。默认按50MHz-100Kbps 设置5us。1. Master 时，用于SCL 时钟产生；2. 数据传输完后硬件会自动拉低SCL 等待TB 为高，当TB 为高后会继续拉低SCL 此寄存器设置的时间，然后再输出SCL 高电平，用此确保数据在SCL 高电平时稳定。 

## START/STOP HOLD TIME寄存器（IIC_SRHLD） 
 偏移量：0x04 
 复位值：0x00FA00FA 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 IIC SPHLD_ 
 0x00FA 
 R/W 
 stop 条件的hold time 时间（即stop 条件到确认为空闲状态的这段时间），以PCLK 时钟计数，仅master 有效。默认按50MHz-100kbps 处理，5us。 
 
 15:0 
 IIC SRHLD_ 
 0x00FA 
 R/W 
 Start/repeat-start 条件的hold time 时间，以PCLK 时钟计数，仅master 有效。默认按50MHz-100kbps 处理，5us。 

## DATA Sample/HOLD TIME寄存器（IIC_DHLD） 
 偏移量：0x08 
 复位值：0x00040004 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 IIC DTSAMPLE_ 
 0x0004 
 R/W 
 SCL 上升沿后间隔此配置时间后才采样SDA 信号。因SDA在SCL 高电平有效，所以设置此寄存器用来控制采样时机，最快在SCL 上升沿处采样数据。 
 
 15:0 
 IIC DHLD_ 
 0x0004 
 R/W 
 Data hold time。作为transmitter 时，SCL 下降沿发生时，等待此时间后才发送新的SDA 到总线。最快SCL下降沿时发送数据。 

## 全局控制寄存器（IIC_GLBCTRL） 
 偏移量：0x0C复位值：0x00040080 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:24 
 Reserved 
 0x00 
 R/W 
 保留 
 
 23:16 
 BUS FILTWID_ 
 0x04 
 R/W 
 I2C 总线信号滤波宽度，最大支持256 个PCLK 周期的SCL和SDA 滤波。 
 
 7 
 SW RSTn_ 
 0x1 
 R/W 
 模块软复位，低有效。先写0，后写1 完成复位。 
 
 3 
 TIMEOUT EN_ 
 0 
 R/W 
 Timeout 功能使能，高有效。 
 
 2 
 Reversed 
 0 
 R/W 
 保留 
 
 1 
 GLB EN_ 
 0 
 R/W 
 模块全局使能，高有效。 
 
 0 
 MSTSLV 
 0 
 R/W 
 Master 模式选择0：保留1：Master 模式，软件需等到I2C 总线处于IDLE 状态才能进入master 模式。 

## 命令寄存器（IIC_CMD） 
 偏移量：0x10 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:5 
 Reserved 
 0x00000000 
 R/W 
 保留 
 
 4 
 START 
 0 
 R/W 
 产生start/re-start 条件，仅在master 模式时有效，需等到I2C 总线IDLE 时才能发起此命令。Start 条件产生后硬件会自动清零。0：不产生start 条件；1：产生start 条件。 
 
 3 
 STOP 
 0 
 R/W 
 产生stop 条件，仅在master 时有效，stop 条件产生后硬件会自动清零。0：不产生stop 条件；1：产生stop 条件。 
 
 2 
 ACK 
 0 
 R/W 
 作为receiver 时，当前byte 数据传输完后给transmitter的响应控制。软件需在读当前接收完的1byte 数据时配置下一byte 数据的ACK。0：发送ACK 给transmitter；1：发送NOACK 给transmitter。 
 
 0 
 TB 
 0 
 R/W 
 命令配置有效。0：在1byte 数据传输完后硬件自动清零，表示命令寄存器中的值失效，即数据传输完成等待CPU 响应；1：命令寄存器的配置有效，可以进行新的数据传输。 

## 中断使能控制寄存器（IIC_INTEN） 
 偏移量：0x14 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:7 
 Reserved 
 0x0000000 
 R/W 
 保留 
 
 6 
 SLVADIE 
 0 
 R/W 
 Slave 地址被寻中中断使能。0：disable 此种中断；1：当此slave 被寻中或有general call 时向CPU 产生中断。 
 
 5 
 ARBLSTIE 
 0 
 R/W 
 仲裁丢失中断使能。0：禁止仲裁丢失中断产生；1：master 模式当仲裁丢失总线控制权时向CPU 产生中断。 
 
 4 
 SSTOPIE 
 0 
 R/W 
 停止条件检测中断。0：禁止停止条件检测中断产生；1：slave 模式当检测到有stop 条件时向CPU 产生中断。 
 
 3 
 BEIE 
 0 
 R/W 
 总线错误中断使能。0：disable 此中断；1：当总线出错时向CPU 产生中断。在1Byte data+ACK期间产生了start/stop 条件视为总线错误。 
 
 2 
 TXDEPTIE 
 0 
 R/W 
 发送寄存器空中断使能。0：disable 此中断；1：当完成1byte 数据发送（包括ACK 位）后向CPU 产生中断。 
 
 1 
 RXDFULIE 
 0 
 R/W 
 接收寄存器满中断使能。0：disable 此中断；1：当完成1byte 数据接收（包括ACK 位）后向CPU 产生中断，通知CPU 将数据读走。 
 
 0 
 TIMEOUTIE 
 0 
 R/W 
 Timeout 中断使能。0：禁止此种中断；1：当总线在start 和stop 之间的高/低电平时间长度超过预设值后产生timeout 中断给CPU，由CPU 处理此模块的行为。 

## 中断/状态清除寄存器（IIC_INTCLR） 
 偏移量：0x18 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:7 
 Reserved 
 0x0000000 
 W 
 保留 
 
 6 
 CLR SLVAD_ 
 0 
 W 
 当向此位写1 时清除slave 被寻中/general call 状态/中断。 
 
 5 
 CLR ARBLST_ 
 0 
 W 
 当向此位写1 时清除仲裁丢失状态/中断。 
 
 4 
 CLR SSTOP_ 
 0 
 W 
 当向此位写1 时清除slave 检测到stop 条件状态/中断。 
 
 3 
 CLR BE_ 
 0 
 W 
 当向此位写1 时清除总线错误状态/中断。 
 
 2 
 CLR TXDEPT_ 
 0 
 W 
 当向此位写1 时清除发送数据寄存器空状态/中断。 
 
 1 
 CLR RXDFUL_ 
 0 
 W 
 当向此位写1 时清除接收数据寄存器满状态/中断。 
 
 0 
 CLR TIMEOUT_ 
 0 
 W 
 当向此位写1 时清除timeout 状态/中断。 

## 发送数据寄存器（IIC_TXDR） 
 偏移量：0x20 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0x0000000 
 R/W 
 保留 
 
 7:0 
 IIC TXDR_ 
 0 
 R/W 
 需向IIC 总线发送的数据。[0]：master 时在start 后作为R/nW 位，其余时候作为数据的最低位；[7:1]：master 时在start 后作为要寻址的slave 地址，其余时候作为数据的[7:1]。 

## 接收数据寄存器（IIC_RXDR） 
 偏移量：0x24 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0x0000000 
 R 
 保留 
 
 7:0 
 IIC RXDR_ 
 0 
 R 
 从IIC 总线接收到的数据 

## 总线TIMEOUT 寄存器（IIC_TIMEOUT） 
 偏移量：0x28 
 复位值：0x05F5E100 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 TIMEOUT VALUE_ 
 0x05F5E100 
 R/W 
 Timeout 时长预设值。当总线SCL 高电平时长超过此设置则发生timeout，以PCLK 作为参考时钟进行计数。 

## 状态寄存器（IIC_STATUS） 
 偏移量：0x2C 
 复位值：0x00001004 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 Reserved 
 0x0000 
 R 
 保留 
 
 15 
 I2CBUS BUSY_ 
 0 
 R 
 I2C 总线IDLE/BUSY 状态。0：I2C bus 处于IDLE 状态；1：I2C bus 处于busy 状态，在start 和stop 条件之间为高。 
 
 14 
 ACK STAT_ 
 0 
 R 
 ACK 周期的响应状态。0：receiver 向transmitter 发送了ACK；1：receiver 向transmitter 发送了NOACK。 
 
 13 
 REWR 
 0 
 R 
 读写状态，为slave 地址后的R/nW 位，stop 后自动清零。0：此模块作为master-transmitter 或slave-receiver；1：此模块作为master-receiver 或slave-transmitter。 
 
 12 
 TBCMPLT 
 1 
 R 
 1byte 数据传输完成状态，在IIC CMD[TB]有效后自动清_零。0：未完成1 个byte 的数据传输（发送/接收）；1：完成1 个byte 的数据传输（发送/接收）； 
 
 11 
 TRANMITTER 
 0 
 R 
 Transmitter 标志，内部逻辑根据总线上的R/nW 位及master/slave 模式自动生成的transmitter 标志，Stop后自动清零。1：此模块作为master/slave-transmitter；0：此模块作为master/slave-receiver； 
 
 10 
 MST SLV_ 
 0 
 R 
 当前模块工作的master/slave 模式状态，由于存在总线竞争，所以模块不一定工作在master 模式下。1：此模块工作在master 模式下；0：此模块工作在slave 模式下。 
 
 9:8 
 Reserved 
 0 
 R 
 保留 
 
 7 
 GENCALL 
 0 
 R 
 广播呼叫检测状态。0：无广播呼叫；1：总线有广播呼叫。 
 
 6 
 SLVAD 
 0 
 R 
 Slave 被寻中状态。0：此slave 未被寻中；1：此slave 被总线上其他master 寻中。 
 
 5 
 ARBLST 
 0 
 R 
 Master 总线仲裁丢失状态。0：总线仲裁未丢失；1：总线仲裁丢失了总线控制权。 
 
 4 
 SSTOP 
 0 
 R 
 停止条件检测状态，master/slave 均能使用。0：总线无stop 条件发生；1：总线有stop 条件发生。 
 
 3 
 BERR 
 0 
 R 
 总线错误状态。0：总线正常；1：总线发生错误，有不符合IIC 协议的行为发生。 
 
 2 
 TXDEPT 
 1 
 R 
 发送完1byte 数据状态。0：未发送完1byte 数据；1：发送完1byte 数据。 
 
 1 
 RXDFUL 
 0 
 R 
 接收完1byte 数据状态。0：数据接收寄存器空；1：数据接收寄存器满。 
 
 0 
 TIMEOUT 
 0 
 R 
 Timeout 状态。0：无timeout；1：SCL 高电平宽度超过预设值，timeout 发生。 

# 十二、GPIO 

## 功能介绍 
 通用I/O 接口支持超多个可编程的输入/输出管脚，每个GPIO 端口都有相应的控制寄存器和配置寄存器， 
 以满足不同应用的要求，共分为4 组，每组最多可控制8 个。其中，GPIO0 对应的是芯片的PA 口，GPIO1 
 对应的是PB 口，GPIO2 对应的是PC 口，GPIO3 对应的是PD 口。 
  可编程控制的GPIO 中断 
 o 中断屏蔽控制o 上升沿、下降沿或双边沿触发o 高电平或低电平触发 每个GPIO 管脚都可由软件单独配置为输入或输出 可单独打开/关闭每个GPIO 管脚 
 GPIO 是作为第三功能与其他功能复用，复用关系由寄存器IO_REUSE_CFG 配置，该寄存器的具体说明请查 
 看DPMU 模块里面的对应内容。复用关系由系统控制单元的寄存器IO_REUSE_CFG 配置。。每一组管脚功能 
 使用时需要配置对应的IO_REUSE_CFG 寄存器位。模拟管脚需要根据复用情况先选择该管脚是作为模拟管 
 脚使用，还是数字管脚使用。具体复用关系如下图所示： 
 
 图GPIO-1 ASRPRO GPIO 复用关系寄存器映射 
 GPIO0 / 1 / 2 / 3 寄存器映射基地址为0x40020000、0x40021000、0x40031000、0x40028000，每组寄 
 存器详见表GPIO-1。 
 表GPIO-1 GPIO 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x000~0x3FC 
 GPIODATA 
 8 
 R/W 
 0x00 
 数据寄存器 
 
 0x400 
 GPIODIR 
 8 
 R/W 
 0x00 
 数据方向寄存器 
 
 0x404 
 GPIOIS 
 8 
 R/W 
 0x00 
 中断源（电平/边沿）寄存器 
 
 0x408 
 GPIOIBE 
 8 
 R/W 
 0x00 
 中断源双沿触发寄存器 
 
 0x40C 
 GPIOIEV 
 8 
 R/W 
 0x00 
 中断事件寄存器 
 
 0x410 
 GPIOIE 
 8 
 R/W 
 0x00 
 中断屏蔽寄存器 
 
 0x414 
 GPIORIS 
 8 
 R 
 0x00 
 中断原始状态寄存器 
 
 0x418 
 GPIOMIS 
 8 
 R 
 0x00 
 中断屏蔽状态寄存器 
 
 0x41C 
 GPIOIC 
 8 
 W 
 0x00 
 中断清除寄存器 

## 数据寄存器（GPIODATA） 
 偏移量：0x000 ~ 0x3FC 
 复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 7:0 
 GPIODATA 
 0x00 
 R/W 
 GPIO 数据寄存器。GPIO 配置为输入时，读此寄存器GPIO 配置为输出时，写此寄存器 
 
 注意本寄存器和地址偏移量配合使用，可以用一个寄存器对GPIO 的8 位数据，进行有效性区分和具体数 
 据的操作。操作方式为：本寄存器的地址偏移量是地址位[11:0]，其中[9:2]为有效位，若地址[9:2]内某 
 bit 为高（设该bit 位为第X 位），则对应的寄存器数据为[7:0]的对应该位（第X-2 位）为有效，若地 
 址[9:2]内某bit 为低，则对应的寄存器数据为[7:0]的对应该位为无效，读写操作都不会影响该位。 
 举例：如果要对某GPIO 口写一个0xFF 字节数据，在该GPIO 口已配置为输出时，则本寄存器的地址偏移 
 量应设置为0x3FC，即将地址[9:2]内所有bit 设为高，GPIO 的全部数据位[7:0]才有效；如果只是需要对 
 GPIO 的第0 位写1，则地址偏移量应设置为0x004，此时对本寄存器不管写0x01，还是0xFF，都只会对 
 GPIO 的第0 位写1，其余位不会变化。读的时候操作也相同。 

## 数据方向寄存器（GPIODIR） 
 偏移量：0x400 
 复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 7:0 
 GPIODIR 
 0x00 
 R/W 
 GPIO 数据方向寄存器。0：输入1：输出 

## 中断源寄存器（GPIOIS） 
 偏移量：0x404 
 复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 7:0 
 GPIOIS 
 0x00 
 R/W 
 GPIO 中断源寄存器。0：边沿1：电平 

## 中断源双沿触发寄存器（GPIOIBE） 
 偏移量：0x408 
 复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 7:0 
 GPIOIBE 
 0x00 
 R/W 
 GPIO 中断源双沿寄存器。0：中断触发事件由GPIOIEV 控制1：为双沿触发（GPIOIS 配置为0） 

## 中断事件寄存器（GPIOIEV） 
 偏移量：0x40C 
 复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 7:0 
 GPIOIEV 
 0x00 
 R/W 
 GPIO 中断事件寄存器。0：下降沿或低电平1：上升沿或高电平 

## 中断屏蔽寄存器（GPIOIE） 
 偏移量：0x410 
 复位值：0x00 
 位域7:0 
 名称 
 复位值 
 类型 
 描述 

 GPIOIE 
 0x00 
 R/W 
 GPIO 中断屏蔽寄存器。0：屏蔽中断1：不屏蔽中断 

## 中断原始状态寄存器（GPIORIS） 
 偏移量：0x414复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 7:0 
 GPIORIS 
 0x00 
 R 
 GPIO 中断原始状态寄存器。反映了屏蔽之前的中断状态。 

## 中断屏蔽状态寄存器（GPIOMIS） 
 偏移量：0x418 
 复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 7:0 
 GPIOMIS 
 0x00 
 R 
 GPIO 中断屏蔽状态寄存器。反映了屏蔽之后的中断状态。 

## 中断清除寄存器（GPIOIC） 
 偏移量：0x41C 
 复位值：0x00 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 :0 
 GPIOIC 
 0x00 
 W 
 GPIO 中断清除寄存器。1：清除相应中断状态0：不影响 

## 使能寄存器（GPIOEN） 
 偏移量：0x420 
 复位值：0x00 
 名称 
 复位值 
 类型 
 描述 
 
 GPIOEN 
 0x00 
 R/W 
 GPIO 使能寄存器。0：禁止1：使能 

# 十三、IIS 

## 功能介绍 
 芯片内置多路IIS，外部可使用的为IIS0，该接口可以用来对接外部16/24/32 位立体声数字音频信号编解码电路，可用于芯片内部CODEC 无法满足应用需求的场合。 
  接收端特征如下： 
 o 支持AHB 总线进行数据传输和APB 总线进行寄存器配置； 
 o 支持对LRCK、SCK 和接收数据后对DMA 请求信号的异常检测，并产生中断信号， 
 可通过软件写1 清除； 
 o 支持连续与不连续传输； 
 o 软件可配收发数据格式：IIS、左对齐和右对齐； 
 o 软件可配收发数据的位宽：16bit、20bit、24bit、32bit； 
 o LRCK 与SCK 比例软件可配：1:32、1:64； 
 o 声道数据合并可配（单、双声道独立配置）：接收时两个16bit 的数据合并成 
 32bit，发送时两个16bit 的数据压缩成一个32bit 数据发送，合并使能可以通 
 过软件配置； 
 o 软件可配接收或发送时左右声道数据对调； 
 o 软件可配发送FIFO 将空触发阈值：半空和四分之一空； 
 o 软件可配接收FIFO 将满触发阈值：¼满，⅛满，1/16 满和1/32 满； 
 o 收发通道开关使能可通过软件配置； 
 o 收发数据通道支持静音功能（数据发送时左右声道可独立静音）、单声道和双声 
 道立体声功能； 
 o 发送FIFO 深度为32，宽度为32，接收FIFO 深度为128，宽度为32； 
 o 支持DMA 方式数据传输； 
 o 支持FIFO 溢出中断； 
 o 接收和发送通道完全独立，分别使用一套IIS SCK 和LRCK 时钟。 
 IIS 传输有专用的DMA 通道，此处不进行详细描述，芯片配套中已有完整的功能示例和驱动代码， 
 用户可直接调用。 

## 寄存器映射 
 IIS0 寄存器映射的基地址为0x40025000，详细的寄存器映射见表IIS-1。 
 表IIS-1 IIS0 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 IISINT 
 32 
 R/W 
 0x00000000 
 IIS 中断查询寄存器 
 
 0x10 
 IISTX0CTRL 
 32 
 R/W 
 0x00000000 
 IIS0 发送控制寄存器 
 
 0x20 
 IISRX0CTRL 
 32 
 R/W 
 0x00000000 
 IIS0 接收控制寄存器 
 
 0x30 
 IISLOADCTRL 
 32 
 R/W 
 0x00000000 
 IIS 装载使能控制寄存器 
 
 0x34 
 IISCHKEN DMA RX0_ _ 
 32 
 R/W 
 0x00000000 
 IIS0 接收DMA 请求检测寄存器 
 
 0x40 
 IISCHKEN RX0_ 
 32 
 R/W 
 0x00000000 
 IIS0 接收时钟检测寄存器 
 
 0x50 
 IISCHKEN TX0_ 
 32 
 R/W 
 0x00000000 
 IIS0 发送时钟检测寄存器 

## IIS中断查询寄存器（IISINT） 
 偏移量：0x00 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:27 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 26 
 tt0 err int_ _ 
 0 
 R/W 
 发送通道0 数据使能信号产生太快中断标志位，写1 清除 
 
 25:24 
 Reserved 
 0 
 R/W 
 保留 
 
 23 
 tt0 err int_ _ 
 0 
 R/W 
 接收通道0 数据使能信号产生太快中断标志位，写1 清除 
 
 22:9 
 Reserved 
 0 
 R/W 
 保留 
 
 8 
 rx0 fifo down int_ _ _ 
 0 
 R/W 
 rx0 fifo 下溢出中断标志位，写1 清除_ 
 
 7 
 rx0 fifo over int_ _ _ 
 0 
 R/W 
 rx0 fifo 上溢出中断标志位，写1 清除_ 
 
 6 
 tx0 fifo down int_ _ _ 
 0 
 R/W 
 tx0 fifo 下溢出中断标志位，写1 清除_ 
 
 5 
 tx0 fifo over int_ _ _ 
 0 
 R/W 
 tx0 fifo 上溢出中断标志位，写1 清除_ 
 
 4 
 lrck tx0 int_ _ 
 0 
 R/W 
 发送通道0 LRCK 时钟CHK 中断标志位，写1 清除 
 
 3 
 sck tx0 int_ _ 
 0 
 R/W 
 发送通道0 LRCK 时钟CHK 中断标志位，写1 清除 
 
 2 
 dma rx0 int_ _ 
 0 
 R/W 
 dma rx0 req 检测的中断标志位，写1 清除_ _ 
 
 1 
 lrck rx0 int_ _ 
 0 
 R/W 
 接收通道0 LRCK 时钟CHK 中断标志位，写1 清除 
 
 0 
 sck rx0 int_ _ 
 0 
 R/W 
 接收通道0 SCK 时钟CHK 中断标志位，写1 清除 

## IIS0 发送控制寄存器（IISTX0CTRL） 
 偏移量：0x10 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:17 
 Reserved 
 0 
 R/W 
 保留 
 
 16 
 tx swap_ 
 0 
 R/W 
 发送时左右声道数据对调（单声道下左声道发送变为右声道），设置为1 有效 
 
 15 
 tx merge mono_ _ 
 0 
 R/W 
 单声道merge 在一起（只有tx mono 为1 时才能配置，_且必须为16bit），设置为1 有效 
 
 14 
 tx merge_ 
 0 
 R/W 
 双声道merge 在一起（只有tx mono 为0 时才能配置，_且必须为16bit），设置为1 有效 
 
 13 
 tx mono_ 
 0 
 R/W 
 单双声道选择：1：单声道0：双声道 
 
 12:11 
 tx df_ 
 0 
 R/W 
 数据传输格式：0：IIS 1：左对齐2：右对齐 
 
 10 
 tx sck lrck_ _ 
 0 
 R/W 
 IIS 总线上SCK 与LRCK 的比例关系（master 和slave 都有效）：1：SCK = 64 LRCK 0：SCK = 32 LRCK(只有16bit 才能配) 
 
 9 
 txch copy_ 
 0 
 R/W 
 发送通道复制功能，单通道数据复制到双通道送出（只有tx mono 为1 时才能配置），设置为1 有效_ 
 
 8 
 txch r mute_ _ 
 0 
 R/W 
 发送右声道数据静音，设置为1 有效 
 
 7 
 txch l mute_ _ 
 0 
 R/W 
 发送左声道数据静音，设置为1 有效 
 
 6:4 
 txch dw_ 
 0 
 R/W 
 发送数据宽度：0：16bit 1：24bit 2：32bit 3：20bit 
 
 3 
 txfifo trig_ 
 0 
 R/W 
 发送FIFO 触发等级配置：0：半空1：¼空 
 
 2:1 
 Reserved 
 0 
 R/W 
 保留 
 
 0 
 tx en_ 
 0 
 R/W 
 发送通道使能，设置为1 有效 

## IIS0 接收控制寄存器（IISRX0CTRL） 
 偏移量：0x20 
 复位值：0x00000000 
 位域 名称 复位 
 类型 描述值 
 31 
 Reserved 
 0 
 R/W 
 保留 
 
 30 
 rx ch merge_ _ 
 0 
 R/W 
 是否参与merge(不能只配置一路ch merge 有效)，设置_为1 有效 
 
 29:28 
 rx df_ 
 0 
 R/W 
 数据传输格式：0：IIS 1：左对齐2：右对齐 
 
 27 
 rx sck lrck_ _ 
 0 
 R/W 
 IIS 总线上SCK 与LRCK 的比例关系（master 和slave 都有效）：1：SCK = 64 LRCK 0：SCK = 32 LRCK(只有16bit 才能配) 
 
 26 
 rx mute_ 
 0 
 R/W 
 接收通道静音使能：1：静音，接收为0 0：正常模式 
 
 25 
 rx merge mono_ _ 
 0 
 R/W 
 单声道的两个16bit 的数据合并在一起（rx mono 必须_为1 才能配置，且必须为16bit），设置为1 有效 
 
 24 
 rx merge_ 
 0 
 R/W 
 双通道的两个16bit 的数据合并在一起（rx mono 必须_为0 才能配置，且必须为16bit），设置为1 有效 
 
 23:18 
 Reserved 
 0 
 R/W 
 保留 
 
 17 
 rx swap_ 
 0 
 R/W 
 数据对调使能，设置为1 有效 
 
 16 
 rx mono_ 
 0 
 R/W 
 接收声道设置：0：立体声1：单声道 
 
 15:9 
 Reserved 
 0 
 R/W 
 保留 
 
 8:6 
 rxch dw_ 
 0 
 R/W 
 接收数据宽度：0：16bit 1：24bit 2：32bit 3：20bit 
 
 5:4 
 rxfifo trig_ 
 0 
 R/W 
 接收FIFO 触发等级配置：0：¼满1：⅛满2：1/16 满3：1/32 满 
 
 3:1 
 Reserved 
 0 
 R/W 
 保留 
 
 0 
 rx en_ 
 0 
 R/W 
 接收通道使能，设置为1 有效 

## IIS 装载使能控制寄存器（IISLOADCTRL） 
 偏移量：0x30 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:11 
 Reserved 
 0 
 R/W 
 保留 
 
 10 
 tx load en_ _ 
 0 
 R/W 
 数据发送通道配置信息装载使能信号，，设置为1 有效（先读取该寄存器全部为0 才能配置）；即使配置发送通道开启或者关闭，该位没有配置也不会生效 
 
 9:1 
 Reserved 
 0 
 R/W 
 保留 
 
 0 
 rx load en_ _ 
 0 
 R/W 
 数据接收通道配置信息装载使能信号，，设置为1 有效（先读取该寄存器全部为0 才能配置）；即使配置接收通道开启或者关闭，该位没有配置也不会生效 

## IIS0 接收DMA 请求检测寄存器（IISCHKEN_DMA_RX0） 
 偏移量：0x34 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:17 
 Reserved 
 0 
 R/W 
 保留 
 
 16 
 chk dma en_ _ 
 0 
 R/W 
 RX1 DMA REQ 请求检测使能，设置为1 有效_ _ 
 
 15:0 
 chk dma num_ _ 
 0 
 R/W 
 DMA 计数值的阈值 

## IIS0 接收时钟检测寄存器（IISCHKEN_RX0） 
 偏移量：0x40 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:21 
 Reserved 
 0 
 R/W 
 保留 
 
 20:1 
 chk rx num_ _ 
 0 
 R/W 
 IIS 的接收时钟（LRCK 与SCK 共用）检测计数值的阈值 
 
 0 
 chk rx en_ _ 
 0 
 R/W 
 IIS 的接收时钟（LRCK 与SCK 共用）检测使能，设置为1有效 

## IIS0 发送时钟检测寄存器（IISCHKEN_TX0） 
 偏移量：0x50 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:21 
 Reserved 
 0 
 R/W 
 保留 
 
 20:1 
 chk tx num_ _ 
 0 
 R/W 
 IIS 的发送时钟（LRCK 与SCK 共用）检测计数值的阈值 
 
 0 
 chk tx en_ _ 
 0 
 R/W 
 IIS 的发送时钟（LRCK 与SCK 共用）检测使能，设置为1有效 

# 十四、UART 

## 功能介绍 
 系芯片有三路UART：UART0 - UART2。UART 模块的主要特征如下： 
  独立的发送FIFO 和接收FIFO 波特率可编程，支持DMA 接口 支持标准的UART 协议 开始bit 错误检测 支持奇偶校验 数据帧可以配置为5，6，7，8bits stop 位可配置为1bit，1.5bit，2bit 支持Timeout 中断机制，且Timeout 大小可配置 FIFO 大小为64 * 8 bit，支持FIFO 上溢出下溢出错误检测 支持FIFO 空满中断和传输错误中断 最高可达3M 波特率 

## 寄存器映射 
 UART0 / 1 / 2 寄存器映射的基地址分别为0x40022000，0x40023000，0x40024000，详细的寄存器映 
 射见表U-1。 
 表U-1 UART 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 UART RdD R_ _ 
 32 
 RO 
 0x00000000 
 读数据寄存器 
 
 0x04 
 UART WrD R_ _ 
 32 
 WO 
 0x00000000 
 写数据寄存器 
 
 0x08 
 UART Rx Er R_ _ _ 
 32 
 R/W 
 0x00000000 
 接收错误标志寄存器 
 
 0x0C 
 UART Flag R_ _ 
 32 
 RO 
 0x0000034F 
 标志寄存器 
 
 0x10 
 UART I BRD_ _ 
 32 
 R/W 
 0x00000000 
 波特率分频计数器整数部分寄存器 
 
 0x14 
 UART F BRD_ _ 
 32 
 R/W 
 0x00000000 
 波特率分频计数器小数部分寄存器 
 
 0x18 
 UART LCR_ 
 32 
 RO 
 0x00000000 
 线性控制寄存器 
 
 0x1C 
 UART CR_ 
 32 
 RO 
 0x00000300 
 控制寄存器 
 
 0x20 
 UART FLS_ 
 32 
 R/W 
 0x00000012 
 FIFO 触发深度配置寄存器 
 
 0x24 
 UART Mask Int_ _ 
 32 
 R/W 
 0x00000FFF 
 中断屏蔽寄存器 
 
 0x28 
 UART RIS_ 
 32 
 RO 
 0x00000020 
 原始的中断状态寄存器 
 
 0x2C 
 UART MIS_ 
 32 
 RO 
 0x00000000 
 屏蔽后的中断状态寄存器 
 
 0x30 
 UART ICR_ 
 32 
 WO 
 0x00000000 
 中断清零寄存器 
 
 0x34 
 UART DMA CR_ _ 
 32 
 R/W 
 0x00000000 
 DMA 控制寄存器 
 
 0x38 
 UART TIMEOUT R_ _ 
 32 
 R/W 
 0x00000020 
 接收时延寄存器 
 
 0x50 
 UART DMA BYTE EN_ _ _ 
 32 
 R/W 
 0x00000000 
 DMA 模式支持byte 传输 

## 读数据寄存器（UART_RdD_R） 
 偏移量：0x00 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:8 
 Reserved 
 0x000000 
 R 
 保留 
 
 7:0 
 DATA 
 0x00 
 R 
 读数据 

## 写数据寄存器（UART_WrD_R） 
 偏移量：0x04 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 WDATA 
 0x00000000 
 W 
 32 位写数据 

## 接收错误标志寄存器（UART_Rx_Er_R） 
 偏移量：0x08 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:4 
 Reserved 
 0x00000000 
 R/W 
 保留 
 
 3 
 OE 
 0 
 R/W 
 Overrun 错误标志 
 
 2 
 BE 
 0 
 R/W 
 Break 错误标志 
 
 1 
 PE 
 0 
 R/W 
 奇偶校验错误标志 
 
 0 
 FE 
 0 
 R/W 
 传输Frame 错误标志 

## 标志寄存器（UART_Flag_R） 
 偏移量：0x0C 
 复位值：0x0000034F 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:11 
 Reserved 
 0x00000 
 R 
 保留 
 
 10 
 Error Data Flag(EDF) 
 0 
 R 
 为1 时表示当前FIFO 中错误数据还没有被读出，CPU 应继续出RXFIFO 中的数据 
 
 9 
 End of current trans(EOC) 
 1 
 R 
 完成当前传输的标志信号 
 
 8 
 Transmit FIFO Empty(TXFE) 
 1 
 R 
 发送FIFO 空标志位 
 
 7 
 Transmit FIFO Full(TXFF) 
 0 
 R 
 发送FIFO 满标志位 
 
 6 
 Receive FIFO Empty(RXFE) 
 1 
 R 
 接收FIFO 空标志位 
 
 5 
 Receive FIFO Full(RXFF) 
 0 
 R 
 接收FIFO 满标志位 
 
 4 
 UART Busy(BUSY) 
 0 
 R 
 UART 忙标志，当TXFIFO 不空时该信号为1 
 
 3:1 
 Reversed 
 - 
 R 
 保留 
 
 0 
 Clear To Send(CTS) 
 1 
 R 
 当外部modem 的CTS 信号有效时，该bit 位为1 

## 波特率分频计数器整数部分寄存器（UART_I_BRD） 
 偏移量：0x10 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:0 
 Baud Rate Integer 
 0x00000000 
 R/W 
 波特率分频寄存器整数部分 

## 波特率分频计数器小数部分寄存器（UART_F_BRD） 
 偏移量：0x14 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x0000000 
 R/W 
 保留 
 
 5:0 Baud Rate Integer 0x00 R/W 波特率分频寄存器小数部分 

## 线性控制寄存器（UART_LCR） 
 偏移量：0x18 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x000000 
 R/W 
 保留 
 
 8 
 Byte select(BS)_ 
 0 
 R/W 
 向给bit 写1，表示APB 和AHB 以byte 方式向TXFIFO发送数据。为0 时表示以word 的方式向TXFIFO 发送数据。 
 
 7 
 Stick Parity Select(SPS) 
 0 
 R/W 
 固定奇偶校验位 
 
 6:5 
 Word length 1:0 
 0x0 
 R/W 
 每帧中有效数据的个数00=5bit 01=6bit 10=7bit 11=8bit 
 
 4 
 FIFOs Clear(FIFO CLR)_ 
 0 
 R/W 
 向该bit 写1，FIFO 将清零。 
 
 3:2 
 Two Stop Bits Select(STP) 
 0x0 
 R/W 
 停止位的个数00=1bit 01=1.5bit 10=2bit 11=reserved 
 
 1 
 Even Parity Select(EPS) 
 0 
 R/W 
 偶校验选择，为1 时为偶校验，为0 时为奇校验 
 
 0 
 Parity Enable (PEN) 
 0 
 R/W 
 奇偶检验enable 信号 

## 控制寄存器（UART_CR） 
 偏移量：0x1C 
 复位值：0x00000300 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:16 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 15 
 CTS Hardware Flow Control Enable (CTSEn) 
 0 
 R/W 
 该bit 位写1，由硬件判断CTS 信号：采样到CTS有效则继续向外发送数据。 
 
 14 
 RTS Hardware Flow Control 
 0 
 R/W 
 该bit 位写1，由硬件产生RTS 信号，当RXFIFO 

 Enable (RTSEn) 

 没有达到域值时RTS 信号就一直有效，请求外部继续发送数据。 
 
 13 
 Out2 
 0 
 R/W 
 当该bit 写1 时，在输出端口nUARTOUT2 上输出0。在用作modem 时，该端口可作为响铃信号RI 
 
 12 
 Out1 
 0 
 R/W 
 当该bit 写1 时，在输出端口nUARTOUT1 上输出0。在用作modem 时，该端口可作为数据载波检测信号DCD 
 
 11 
 Request to Send (RTS) 
 0 
 R/W 
 该位是UART 请求发送（nUARTRTS）调制解调器状态输出的补充。当该位编程为1 时，输出为 0 
 
 10 
 Data Transmit Ready (DTR) 
 0 
 R/W 
 该位是UART 数据传输就绪（nUARTDTR）调制解调器状态输出的补充。当该位编程为1 时，输出为0 
 
 9 
 Receive Enable (RXE) 
 1 
 R/W 
 当该bit 位写1，表示允许接收，如果在一帧传输的中间disable，要先完成当前的传输然后再停止接收 
 
 8 
 Transmit Enable (TXE) 
 1 
 R/W 
 当该bit 位写1，表示允许发送，如果在一帧传输的中间disable，要先完成当前的传输然后再停止发送 
 
 7:2 
 Reversed 
 0 
 R/W 
 保留 
 
 1 
 Don’t care error data(NCED) 
 0 
 R/W 
 该bit 位写1 时，不管RXFIFO 是否有错误数据（奇偶校验错误、帧错误、break 错误和overrun 错误），只要RXFIFO 达到域值就发送DMA 请求或CPU 接收中断。 
 
 0 
 UART Enable(UARTEN) 
 0 
 R/W 
 UART enable 信号。当该bit 写1 时，表示enabled。如果在一次传输的中间disable UART，要等当前传输完成后，UART 才停止工作。 

## FIFO触发深度配置寄存器（UART_FLS） 
 偏移量：0x20 
 复位值：0x00000012 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x000000 
 R/W 
 保留 
 
 5:3 
 Receive Interrupt FIFO Level Select (RXIFLSEL) 
 0x2 
 R/W 
 接收FIFO 触发深度选择000 = Receive FIFO becomes >= ⅛ full 001 = Receive FIFO becomes >= ¼ full 010 = Receive FIFO becomes >= ½ full 011 = Receive FIFO becomes >= ¾ full 100 = Receive FIFO becomes >= ⅞ full 101 = Receive FIFO 中只要有>=1 个byte数据就触发110 = Receive FIFO 中只要有>=2 个byte 

 数据就触发111 = reserved. 
 
 2:0 
 Transmit Interrupt FIFO Level Select (TXIFLSEL) 
 0x2 
 R/W 
 发送FIFO 触发深度选择000 = Transmit FIFO becomes < ⅛full(有大于⅞的空间为空)001 = Transmit FIFO becomes < ¼full(有大于¾的空间为空)010 = Transmit FIFO becomes < ½full(有大于½的空间为空)011 = Transmit FIFO becomes < ¾full(有大于¼的空间为空)100 = Transmit FIFO becomes < ⅞full(有大于⅛的空间为空)101:111 = reserved. 

## 中断屏蔽寄存器（UART_Mask_Int） 
 偏移量：0x24 
 复位值：0x00000FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0x00000 
 R/W 
 保留 
 
 11 
 Error data interrupt Mask (EDIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽Error Data Interrupt 
 
 10 
 Overrun Error Interrupt Mask(OEIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽Overrun Error Interrupt 
 
 9 
 Break Error Interrupt Mask (BEIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽Break Error Interrupt 
 
 8 
 Parity Error Interrupt Mask(PEIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽Parity Error Interrupt 
 
 7 
 Framing Error Interrupt Mask(FEIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽Framing Error Interrupt 
 
 6 
 Receive Timeout Interrupt Mask(RTIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽Receive Timeout Interrupt 
 
 5 
 Transmit Interrupt Mask (TXIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽Transmit Interrupt 
 
 4 
 Receive Interrupt Mask (RXIM) 
 1 
 R/W 
 该bit写1表示屏蔽Receive Interrupt 
 
 3:2 
 Reversed 
 0x3 
 R/W 
 保留 
 
 1 
 nUARTCTS Modem Interrupt Mask(CTSMIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽nUARTCTS Modem Interrupt 
 
 0 
 nUARTRI Modem Interrupt Mask(RIMIM) 
 1 
 R/W 
 该bit 写1 表示屏蔽nUARTRI Modem Interrupt 

## 原始的中断状态寄存器（UART_RIS） 
 偏移量：0x28 
 复位值：0x00000020 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0x00000 
 R/W 
 保留 
 
 11 
 Error data interrupt Status(EDRIS) 
 0 
 R/W 
 原始的Error Data Interrupt 状态 
 
 10 
 Overrun Error Interrupt Status(OERIS) 
 0 
 R/W 
 原始的Overrun Error Interrupt状态 
 
 9 
 Break Error Interrupt Status (BERIS) 
 0 
 R/W 
 原始的Break Error Interrupt 状态 
 
 8 
 Parity Error Interrupt Status(PERIS) 
 0 
 R/W 
 原始的Parity Error Interrupt状态 
 
 7 
 Framing Error Interrupt Status(FERIS) 
 0 
 R/W 
 原始的Framing Error Interrupt状态 
 
 6 
 Receive Timeout Interrupt Status(RTRIS) 
 0 
 R/W 
 原始的Receive Timeout Interrupt 状态 
 
 5 
 Transmit Interrupt Status (TXRIS) 
 1 
 R/W 
 原始的Transmit Interrupt 状态 
 
 4 
 Receive Interrupt Status (RXRIS) 
 0 
 R/W 
 原始的Receive Interrupt 状态 
 
 3 
 nUARTDSR Modem Interrupt Status(DSRRMIS) 
 0 
 R/W 
 原始的nUARTDSR Modem Interrupt状态 
 
 2 
 nUARTDCD Modem Interrupt Status(DCDRMIS) 
 0 
 R/W 
 原始的nUARTDCD Modem Interrupt状态 
 
 1 
 nUARTCTS Modem Interrupt Status(CTSRMIS) 
 0 
 R/W 
 原始的nUARTCTS Modem Interrupt状态 
 
 0 
 nUARTRI Modem Interrupt Status(RIRMIS) 
 0 
 R/W 
 原始的nUARTRI Modem Interrupt状态 

## 屏蔽后的中断状态寄存器（UART_MIS） 
 偏移量：0x2C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0x00000 
 R 
 保留 
 
 11 
 Error data Masked interrupt Status（EDMIS） 
 0 
 R 
 屏蔽后的Error Data Interrupt状态 
 
 10 
 Overrun Error Masked Interrupt Status(OEMIS) 
 0 
 R 
 屏蔽后的Overrun Error Interrupt 状态 
 
 9 
 Break Error Masked Interrupt Status(BEMIS) 
 0 
 R 
 屏蔽后的Break Error Interrupt状态 
 
 8 
 Parity Error Masked Interrupt Status(PEMIS) 
 0 
 R 
 屏蔽后的Parity Error Interrupt状态 
 
 7 
 Framing Error Masked Interrupt Status(FEMIS) 
 0 
 R 
 屏蔽后的Framing Error Interrupt 状态 
 
 6 
 Receive Timeout Masked Interrupt Status (RTMIS) 
 0 
 R 
 屏蔽后的Receive Timeout Interrupt 状态 
 
 5 
 Transmit Masked Interrupt Status(TXMIS) 
 0 
 R 
 屏蔽后的Transmit Interrupt 状态 
 
 4 
 Receive Masked Interrupt Status(RXMIS) 
 0 
 R 
 屏蔽后的Receive Interrupt 状态 
 
 3 
 nUARTDSR Modem Masked Interrupt Status(DSRMMIS) 
 0 
 R 
 屏蔽后的nUARTDSR Modem Interrupt 状态 
 
 2 
 nUARTDCD Modem Masked Interrupt Status(DCDMMIS) 
 0 
 R 
 屏蔽后的nUARTDCD Modem Interrupt 状态 
 
 1 
 nUARTCTS Modem Masked Interrupt Status(CTSMMIS) 
 0 
 R 
 屏蔽后的nUARTCTS Modem Interrupt 状态 
 
 0 
 nUARTRI Modem Masked Interrupt Status(RIMMIS) 
 0 
 R 
 屏蔽后的nUARTRI Modem Interrupt 状态 

## 中断清零寄存器（UART_ICR） 
 偏移量：0x30 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0x00000 
 W 
 保留 
 
 11 
 Error data interrupt Clear（EDIC） 
 0 
 W 
 向该bit 写1 清除Error Data Interrupt 
 
 10 
 Overrun Error Interrupt Clear(OEIC) 
 0 
 W 
 向该bit 写1 清除Overrun Error Interrupt 
 
 9 
 Break Error Interrupt Clear (BEIC) 
 0 
 W 
 向该bit 写1 清除Break Error Interrupt 
 
 8 
 Parity Error Interrupt Clear(PEIC) 
 0 
 W 
 向该bit 写1 清除Parity Error Interrupt 
 
 7 
 Framing Error Interrupt Clear(FEIC) 
 0 
 W 
 向该bit 写1 清除Framing Error Interrupt 
 
 6 
 Receive Timeout Interrupt Clear(RTIC) 
 0 
 W 
 向该bit 写1 清除Receive Timeout Interrupt 
 
 5 
 Transmit Interrupt Clear (TXIC) 
 0 
 W 
 向该bit 写1 清除Transmit Interrupt 
 
 4 
 Receive Interrupt Clear (RXIC) 
 0 
 W 
 向该bit 写1 清除Receive Interrupt 
 
 3 
 nUARTDSR Modem Interrupt Clear(DSRMIC) 
 0 
 W 
 向该bit 写1 清除nUARTDSR Modem Interrupt 
 
 2 
 nUARTDCD Modem Interrupt Clear(DCDMIC) 
 0 
 W 
 向该bit 写1 清除nUARTDCD Modem Interrupt 
 
 1 
 nUARTCTS Modem Interrupt Clear(CTSMIC) 
 0 
 W 
 向该bit 写1 清除nUARTCTS Modem Interrupt 
 
 0 
 nUARTRI Modem Interrupt Clear(RIMIC) 
 0 
 W 
 向该bit 写1 清除nUARTRI Modem Interrupt 

## DMA 控制寄存器（UART_DMA_CR） 
 偏移量：0x34 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:12 
 Reserved 
 0x00000000 
 R/W 
 保留 
 
 1 
 Transmit DMA Enable(TXDMAE) 
 0 
 R/W 
 如果此位设置为1，则启用传输FIFO 的DMA 请求 
 
 0 
 Receive DMA Enable (RXDMAE) 
 0 
 R/W 
 如果此位设置为1，则启用接收FIFO 的DMA 请求 

## 接收时延寄存器（UART_timeout_R） 
 偏移量：0x38 
 复位值：0x00000020 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:10 
 Reserved 
 0x000000 
 R/W 
 保留 
 
 9:0 
 Timeout size(TS) 
 0x020 
 R/W 
 Timeout 延时的大小寄存器，默认为32 个波特bit 的大小，最大支持1023 个波特bit 的大小 

## DMA 传输模式控制寄存器（UART_DMA_BYTE_EN） 
 偏移量：0x50 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0x00000000 
 R/W 
 保留 
 
 0 
 EN 
 0x00 
 R/W 
 使用DMA 模式传输时，使能支持最小传输单位为BYTE，否则最小单位为WORD 

# 十五、ADC 

## 功能介绍 
 芯片集成了一个12 位的ADC，其主要特点如下： 
  ADC 分辨率为12-bit； 
  采样率可达1MSPS（一次转换需15cycles，所以若要达到1MSPS 的采样速率，必须保证 
 时钟频率为15MHz）； 
  6 通道单端输入，注意芯片上只引出了通道2-通道5，通道0 和通道1 为芯片内部使用， 
 用户无需配置； 
  1MSPS 时，工作电流450μA；关闭时电流小于1μA； 
  具有单次采样和连续采样模式，采样模式时序如下图所示。 
 
 图A-1 ADC 单次采样模式时序图 
 
 图A-2 ADC 连续采样模式时序图寄存器映射 
 ADC 寄存器映射的基地址为0x40002000，具体的寄存器映射见表A-1。 
 表A-1 ADC 寄存器映射 
 偏移量 
 名称 
 位宽 
 类型 
 复位值 
 描述 
 
 0x00 
 ADCCTRL 
 32 
 R/W 
 0x00000000 
 ADC 控制寄存器 
 
 0x04 
 ADCINTMASK 
 16 
 R/W 
 0x0000 
 ADC 中断屏蔽寄存器 
 
 0x08 
 ADCINTFLG 
 16 
 RO 
 0x0000 
 ADC 中断标志寄存器 
 
 0x0C 
 ADCINTCLR 
 16 
 WO 
 0x0000 
 ADC 中断清除寄存器 
 
 0x10 
 ADCSOFTSOC 
 16 
 R/W 
 0x0000 
 ADC 软件触发寄存器 
 
 0x14 
 ADCSOCCTRL 
 32 
 R/W 
 0x00000000 
 ADC 转换控制寄存器 
 
 0x18-0x24 
 ADCRESULT2-ADCRESULT5 
 16 
 R/W 
 0x0000 
 ADC 转换结果寄存器 
 
 0x38 
 CH0PERIOD 
 16 
 RO 
 0x0000 
 通道0 采样周期 
 
 0x3C 
 CH1PERIOD 
 16 
 R/W 
 0x0000 
 通道1 采样周期 
 
 0x40 
 CH2PERIOD 
 16 
 R/W 
 0x0000 
 通道2 采样周期 
 
 0x44 
 CH3PERIOD 
 16 
 R/W 
 0x0000 
 通道3 采样周期 
 
 0x48 
 CH0MINVALUE 
 16 
 R/W 
 0x0000 
 通道0 下限阈值 
 
 0x4C 
 CH0MAXVALUE 
 16 
 R/W 
 0x0FFF 
 通道0 上限阈值 
 
 0x50 
 CH1MINVALUE 
 16 
 R/W 
 0x0001 
 通道1 下限阈值 
 
 0x54 
 CH1MAXVALUE 
 16 
 R/W 
 0x0FFF 
 通道1 上限阈值 
 
 0x58 
 CH2MINVALUE 
 16 
 R/W 
 0x0001 
 通道2 下限阈值 
 
 0x5C 
 CH2MAXVALUE 
 16 
 R/W 
 0x0FFF 
 通道2 上限阈值 
 
 0x60 
 CH3MINVALUE 
 16 
 R/W 
 0x0001 
 通道3 下限阈值 
 
 0x64 
 CH3MAXVALUE 
 16 
 R/W 
 0x0FFF 
 通道3 上限阈值 
 
 0x68 
 ADCSTAT 
 16 
 R 
 0x0000 
 ADC 状态寄存器 
 
 0x6C 
 ADCCTRLa 
 32 
 R/W 
 0x00000000 
 ADC 控制寄存器a 
 
 0x70 
 ADCRSTN 
 32 
 R/W 
 0x00000000 
 ADC 复位配置寄存器 
 
 0x74 
 ADCOFFSET 
 32 
 R/W 
 0x00000000 
 ADC 偏移校准寄存器 
 
 0x78 
 ADCLOADEN 
 32 
 R/W 
 0x00000000 
 ADC 装载寄存器 
 
 0x7C 
 ADCPWRRDY 
 32 
 R/W 
 0x00000000 
 ADC 复位状态寄存器 
 
 0x80 
 CH4PERIOD 
 16 
 R/W 
 0x0000 
 通道4 采样周期 
 
 0x84 
 CH5PERIOD 
 16 
 R/W 
 0x0000 
 通道5 采样周期 
 
 0x88 
 CH4MINVALUE 
 16 
 R/W 
 0x0000 
 通道4 下限阈值 
 
 0x8C 
 CH4MAXVALUE 
 16 
 R/W 
 0x0FFF 
 通道4 上限阈值 
 
 0x90 
 CH5MINVALUE 
 16 
 R/W 
 0x0000 
 通道5 下限阈值 
 
 0x94 
 CH5MAXVALUE 
 16 
 R/W 
 0x0FFF 
 通道5 上限阈值 

## ADC控制寄存器（ADCCTRL） 
 偏移量：0x00 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:24 
 Reserved 
 0x00 
 R/W 
 保留 
 
 23 
 CH3MAXEN 
 0 
 R/W 
 CH3 采样结果阈值上限中断使能0：关闭1：开启 
 
 22 
 CH2MAXEN 
 0 
 R/W 
 CH2 采样结果阈值上限中断使能0：关闭1：开启 
 
 21 
 CH1MAXEN 
 0 
 R/W 
 CH1 采样结果阈值上限中断使能0：关闭1：开启 
 
 20 
 CH0MAXEN 
 0 
 R/W 
 CH0 采样结果阈值上限中断使能0：关闭1：开启 
 
 19 
 CH3MINEN 
 0 
 R/W 
 CH3 采样结果阈值下限中断使能0：关闭1：开启 
 
 18 
 CH2MINEN 
 0 
 R/W 
 CH2 采样结果阈值下限中断使能0：关闭1：开启 
 
 17 
 CH1MINEN 
 0 
 R/W 
 CH1 采样结果阈值下限中断使能0：关闭1：开启 
 
 16 
 CH0MINEN 
 0 
 R/W 
 CH0 采样结果阈值下限中断使能0：关闭1：开启 
 
 15:13 
 Reserved 
 0x0 
 R/W 
 保留 
 
 12 
 INTSEL 
 0 
 R/W 
 中断产生条件选择0：每次采样结束都产生中断请求1：采样值异常（超过阈值）时产生中断请求必须在监测模式下，即ADCCTRL[8]配置为1 时，此位才能被配置为1 
 
 11:9 
 Reserved 
 0x0 
 R/W 
 保留 
 
 8 
 PERIODEN 
 0 
 R/W 
 周期监测使能（只能工作于单次采样模式下）0：关闭1：开启 
 
 7 
 CH3EN 
 0 
 R/W 
 通道3 周期监测使能0：关闭1：开启 
 
 6 
 CH2EN 
 0 
 R/W 
 通道2 周期监测使能0：关闭1：开启 
 
 5 
 CH1EN 
 0 
 R/W 
 通道1 周期监测使能0：关闭1：开启 
 
 4 
 CH0EN 
 0 
 R/W 
 通道0 周期监测使能0：关闭1：开启 
 
 2 
 Reserved 
 0 
 R/W 
 保留 
 
 1 
 CONTEN 
 0 
 R/W 
 连续转换使能0：单次转换模式1：如果SOCSOFT 位保持为高，则ADC 连续转换 
 
 0 
 ADCEN 
 0 
 R/W 
 ADC 电路使能0：关闭ADC 1：正常工作（置1 后需等待3 个AD cycle） 

## ADC 中断屏蔽寄存器（ADCINTMSK） 
 偏移量：0x04 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:1 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 0 
 EOC INT EN_ _ 
 0 
 R/W 
 ADC 中断屏蔽位0：不屏蔽1：屏蔽 

## ADC 中断标志寄存器（ADCINTFLG） 
 偏移量：0x08 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:4 
 Reserved 
 0x000 
 RO 
 保留 
 
 3 
 ADCFLG3 
 0 
 RO 
 ADC 通道3 转换完成中断标志位，高有效 
 
 2 
 ADCFLG2 
 0 
 RO 
 ADC 通道2 转换完成中断标志位，高有效 
 
 1 
 ADCFLG1 
 0 
 RO 
 ADC 通道1 转换完成中断标志位，高有效 
 
 0 
 ADCFLG0 
 0 
 RO 
 ADC 通道0 转换完成中断标志位，高有效 

## ADC 中断清除寄存器（ADCINTCLR） 
 偏移量：0x0C 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:9 
 Reserved 
 0x00 
 WO 
 保留 
 
 8 
 ADCINT CLR_ 
 0 
 WO 
 清除所有通道中断标志，高有效 
 
 7:4 
 Reserved 
 0x0 
 WO 
 保留 
 
 3 
 ADCCLR3 
 0 
 WO 
 ADC 通道3 转换完成中断标志清除，高有效 
 
 2 
 ADCCLR2 
 0 
 WO 
 ADC 通道2 转换完成中断标志清除，高有效 
 
 1 
 ADCCLR1 
 0 
 WO 
 ADC 通道1 转换完成中断标志清除，高有效 
 
 0 
 ADCCLR0 
 0 
 WO 
 ADC 通道0 转换完成中断标志清除，高有效 

## ADC 软件触发寄存器（SOCSOFTCTRL） 
 偏移量：0x10 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:1 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 0 
 SOCSOFT 
 0 
 R/W 
 ADC 开始转换0：无动作1：ADC 开始转换 

## ADC 转换控制寄存器（ADCSOCCTRL） 
 偏移量：0x14 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:15 
 Reserved 
 0x00000 
 R/W 
 保留 
 
 14:12 
 SHTIME 
 0x0 
 R/W 
 采样保持时间选择：0：SOC 长度为1 个AD CLK cycle_1：SOC 长度为2 个AD CLK cycle_2：SOC 长度为3 个AD CLK cycle_3：SOC 长度为4 个AD CLK cycle_4：SOC 长度为5 个AD CLK cycle_other：invalid value 
 
 11:8 
 Reserved 
 0x0 
 R/W 
 保留 
 
 7:5 
 CHSEL 
 0x0 
 R/W 
 转换通道选择0：ADC IN0_1：ADC IN1_2：ADC IN2_3：ADC IN3_ 
 
 4:0 
 Reserved 
 0x00 
 R/W 
 保留 

## ADC 转换结果寄存器（ADCRESULTx） 
 偏移量：0x18-0x24 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:12 
 Reserved 
 0x0 
 R/W 
 保留 
 
 11:0 ADCOUT 0x000 R/W ADC 转换结果 
 注：x=2,3,4,5，ADCRESULTx 分别对应通道x 的转换结果。 

## 通道0 采样周期寄存器（CH0PERIOD） 
 偏移量：0x38 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 CH0PERIOD 
 0x0000 
 R/W 
 通道0 采样周期：(CH0PERIOD+1) * 512 

## 通道1 采样周期寄存器（CH1PERIOD） 
 偏移量：0x3C 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 CH1PERIOD 
 0x0000 
 R/W 
 通道1 采样周期：(CH1PERIOD+1) * 512 

## 通道2 采样周期寄存器（CH2PERIOD） 
 偏移量：0x40 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 CH2PERIOD 
 0x0000 
 R/W 
 通道2 采样周期：(CH2PERIOD+1) * 512 

## 通道3 采样周期寄存器（CH3PERIOD） 
 偏移量：0x44 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 CH3PERIOD 
 0x0000 
 R/W 
 通道3 采样周期：(CH3PERIOD+1) * 512 

## 通道0 下限阈值寄存器（CH0MINVALUE） 
 偏移量：0x48 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MINVALUE 
 0x0000 
 R/W 
 通道0 下限阈值 

## 通道0 上限阈值寄存器（CH0MAXVALUE） 
 偏移量：0x4C 
 复位值：0x0FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MAXVALUE 
 0x0FFF 
 R/W 
 通道0 上限阈值 

## 通道1 下限阈值寄存器（CH1MINVALUE） 
 偏移量：0x50 
 复位值：0x0001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MINVALUE 
 0x0001 
 R/W 
 通道1 下限阈值 

## 通道1 上限阈值寄存器（CH1MAXVALUE） 
 偏移量：0x54 
 复位值：0x0FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MAXVALUE 
 0x0FFF 
 R/W 
 通道1 上限阈值 

## 通道2 下限阈值寄存器（CH2MINVALUE） 
 偏移量：0x58 
 复位值：0x0001 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MINVALUE 
 0x0001 
 R/W 
 通道2 下限阈值 

## 通道2 上限阈值寄存器（CH2MAXVALUE） 
 偏移量：0x5C 
 复位值：0x0FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MAXVALUE 
 0x0FFF 
 R/W 
 通道2 上限阈值 

## 通道3 下限阈值寄存器（CH3MINVALUE） 
 偏移量：0x60 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MINVALUE 
 0x0001 
 R/W 
 通道3 下限阈值 

## 通道3 上限阈值寄存器（CH3MAXVALUE） 
 偏移量：0x64 
 复位值：0x0FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 MAXVALUE 
 0x0FFF 
 R/W 
 通道3 上限阈值 

## ADC 状态寄存器（ADCSTAT） 
 偏移量：0x68 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:1 
 Reserved 
 0x0000 
 RO 
 保留 
 
 0 
 PRDBSY 
 0 
 RO 
 当前ADC 工作状态0：ADC 转换完成，处于空闲状态1：ADC 正在工作中 

## ADC 控制寄存器a（ADCCTRLa） 
 偏移量：0x6C复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:10 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 9 
 CH5MAXEN 
 0 
 R/W 
 CH5 采样结果阈值下限中断使能0：关闭1：开启 
 
 8 
 CH4MAXEN 
 0 
 R/W 
 CH4 采样结果阈值下限中断使能0：关闭1：开启 
 
 7 
 CH5MINEN 
 0 
 R/W 
 CH5 采样结果阈值下限中断使能0：关闭1：开启 
 
 6 
 CH4MINEN 
 0 
 R/W 
 CH4 采样结果阈值下限中断使能0：关闭1：开启 
 
 5 
 CH5EN 
 0 
 R/W 
 通道5 周期监测使能0：关闭1：开启 
 
 4 
 CH4EN 
 0 
 R/W 
 通道4 周期监测使能0：关闭1：开启 
 
 3 
 RSTN 
 0 
 R/W 
 ADC 复位功能0：启动复位1：正常模式 
 
 2 
 SDIF 
 0 
 R/W 
 模拟采样信号模式选择0：单端模式1：差分模式，该功能为偏移校准模式中使用 
 
 1 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 0 
 DISH 
 0 
 R/W 
 正常模式和偏移校准选择0：正常模式1：偏移校准模式 
 
 注1：ADC 在上电后默认是复位状态，要使用时，必须先把RSTN 位设置为1，同时ADC 模块上电有时序要求，需要启动后保持复位信号一段时间，因此增加了下面的复位配置寄存器，当该配置为0 时，RSTN 信号在ADCEN 信号有效后6 个ADC CLK 周期后释放。当配置为其他数值时，RSTN信号在ADCEN 信号有效后配置值加6 个ADC CLK 周期后释放，以保障ADC 功能正常。 
 注2：ADC 增加了偏移校准的功能，以适应因芯片生产或环境造成的个体误差。使用时设置DISH和SDIF 为1，使内部的VIP 和VIN 信号短路，此时计算ADC 对应的通道端口读取的采样值与理想转换值800H 的差值，将该差值作为校准的偏移值，写入ADC 偏移校准寄存器的OFFSET 位。注意该位的值存在补码，如该位的值设成2F，2F 是-17 的补码，此时ADC 将DISH 和SDIF 设为0恢复为正常工作模式时，采样值会自动计算减去17；如该位的值设为1A，1A 是26 的补码，此时ADC 将DISH 和SDIF 设为0 恢复为正常工作模式时，采样值会自动计算加上26。 

## ADC 复位配置寄存器（ADCRSTN） 
 偏移量：0x70 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 5:0 
 ADCRSTN 
 0 
 R/W 
 复位信号在ADCEN 信号使能后增加保持为低电平的周期数 

## ADC 偏移校准寄存器（ADCOFFSET） 
 偏移量：0x74 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:6 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 5:0 
 OFFSET 
 0 
 R/W 
 设置ADC 的偏移校准值 

## ADC 装载寄存器（ADCLOADEN） 
 偏移量：0x78 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0x0000 
 R/W 
 保留 
 
 0 
 LOADEN 
 0 
 R/W 
 使能装载信号，写1 装载，装载完成自清除 
 
 注：该寄存器需要在ADC 模块复位成功正常功能前，要配置LOADEN 位为0，将寄存器的值生效， 
 然后才配置ADCCTRL 控制寄存器第0 位EN_ADC 为1，启动ADC 模块开始工作 

## ADC 复位状态寄存器（ADCPWRRDY） 
 偏移量：0x7C 
 复位值：0x00000000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 31:1 
 Reserved 
 0x0000 
 R 
 保留 
 
 0 
 PWRRDY 
 0 
 R 
 ADC 复位释放标志，高有效 

## 通道4 采样周期寄存器（CH4PERIOD） 
 偏移量：0x80 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 CH4PERIOD 
 0x0000 
 R/W 
 通道4 采样周期：(CH4PERIOD+1) * 512 

## 通道5 采样周期寄存器（CH5PERIOD） 
 偏移量：0x84 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:0 
 CH5PERIOD 
 0x0000 
 R/W 
 通道5 采样周期：(CH5PERIOD+1) * 512 

## 通道4 下限阈值寄存器（CH4MINVALUE） 
 偏移量：0x88 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:12 
 Reserved 
 0x0 
 R 
 保留 
 
 11:0 
 MINVALUE 
 0x000 
 R/W 
 通道4 下限阈值 

## 通道4 上限阈值寄存器（CH4MAXVALUE） 
 偏移量：0x8C 
 复位值：0x0FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:12 
 Reserved 
 0x0 
 R 
 保留 
 
 11:0 
 MAXVALUE 
 0xFFF 
 R/W 
 通道4 上限阈值 

## 通道5 下限阈值寄存器（CH5MINVALUE） 
 偏移量：0x90 
 复位值：0x0000 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:12 
 Reserved 
 0x0 
 R 
 保留 
 
 11:0 
 MINVALUE 
 0x000 
 R/W 
 通道5 下限阈值 

## 通道5 上限阈值寄存器（CH5MAXVALUE） 
 偏移量：0x94 
 复位值：0x0FFF 
 位域 
 名称 
 复位值 
 类型 
 描述 
 
 15:12 
 Reserved 
 0x0 
 R 
 保留 
 
 11:0 
 MAXVALUE 
 0xFFF 
 R/W 
 通道5 上限阈值 

# 十六、硬件设计 
 ASRPRO 芯片外围仅需要少量器件就可以支持各类语音应用。针对语音部分，该芯片可以支持双麦克风输入或单麦克风输入+AEC 回声消除的方案。用户可以根据设计的应用方案功能、功耗和成本要求选择合适的电路，下面对该芯片一个单麦克风输入+AEC 回声消除方案的应用参考电路图做具体描述。 

## 应用参考电路图 
 应用参考电路图如图H-1，是ASRPRO 一个支持单麦克风输入+AEC 回声消除和功放输出的应用方案电路图。 
 
 图H-1 ASRPRO 应用参考电路图 
 该芯片可以采用5V 直接供电，用户可按照上图中对应的外围器件规格来进行设计。ASRPRO 芯片推荐采用外部晶振，但芯片也内置了高精度RC 振荡器，对成本有较高要求且支持算法功能不多时，可直接采用内部的高精度RC 振荡器。 
 原理图设计时如果要考虑板级在线升级功能，可以将UART0 引脚引出，以方便PCB 板贴片完成后通过UART0 对主芯片内部的Flash 进行固件升级。芯片的PA4（PG_EN）引脚内部带上拉，上电默认为升级模式，开机后要检测外部UART0 口发来的升级信号，如果有则直接启动升级。芯片默认的开机时间因为增加了升级模式的检测而延长，大概约850mS；如果用户对开机时间有很高的要求，可以将PA4 脚引出，增加两个2.2K 的下拉电阻到地，两个2.2K 电阻连接的中间增 
 加一个测试点，此时芯片开机为正常模式，开机时间大概约350mS，可以缩短开机时间。如果此时要在线升级可以通过外部给两个2.2K 电阻连接的中间测试点供高电平，将PA4 引脚拉高， 
 再通过UART0 升级。 
 该芯片方案可选用差分麦克风设计或单端麦克风设计，推荐采用上图中的差分麦克风设计。如果用户对成本有要求，可以将上图中麦克风部分修改为单端麦克风设计，可以比差分麦克风少使用一些被动器件，但该方式仅推荐应用在麦克风线长小于20 厘米的场合中，否则会因为线太 
 长，抗干扰效果不够，导致语音识别效果没有差分麦克风设计的方式好。上图中功放采用的是AB 类的功放，推荐采用8002 功放芯片，用户也可以按照方案的要求自行选择功放芯片，如果不需要功放功能时也可以去掉该部分电路以降低成本。用户如果不用AEC 回声消除功能，也可以去掉该部分电路以降低成本。 
 用户如果对方案的功耗没有特殊要求时，建议直接采用芯片内部的PMU 供电，如果有功耗要求， 
 可以采用增加外部DCDC 芯片给芯片1.1V 供电，以降低功耗。芯片的UART 口均支持5V 通信， 
 上图中的UART0 口是接的3.3V 信号，如果要接5V，在UART0 的RX 和TX 管脚外围增加连接到5V 的上拉电阻即可，不用额外增加电压转换电路。 
 天问五幺提供了多种方案参考原理图，可以满足大多数通常应用场景。客户在实际应用开发中需要根据具体产品功能性能要求，系统特性及应用场景等审慎选择参考其中一种最适合产品的参考原理图进行参考和设计优化。由于天问五幺无法掌握所有产品系统和应用知识，望客户或方案合作方在量产前结合产品系统和应用场景对产品功能性能（含语音芯片及模块与产品系统的匹配性）进行充分的测试验证。如果在设计修改过程中有不清楚不确定的问题点，请联系天问五幺工程师进行充分沟通。用户可参考如下文件： 
 方案名称 
 方案功能 
 方案应用场景 
 
 典型方案 
 单麦差分麦克风输入，带回声消除功能 
 适合广泛通用产品、带播音、带回声消除的产品 
 
 双麦 AEC 方案 
 双麦差分麦克风输入，带回声消除功能 
 有双麦克风输入、回声消除需求的产品 
 
 该原理图原文件和PCB 参考资料可以到天问五幺平台中下载并使用。 

## PCB Layout设计 

### 电源电路 
 1.电源走线电源输入注意防护过压及浪涌防护，在5V 输入设计TVS 器件和4.7 欧姆电阻，走线先经过TVS 再经过电阻到芯片。电源走线直径依据实际电路电流大小而定，3.3V 电源的走线线宽不小于15mil，1.2V 电源的走线线宽不小于15mil。尽量使用覆铜方式走线，电源走线尽量短而粗，电源走线最窄处不低于8mil 线宽，避免电源走线形成闭环线路。 
 2.电源退耦电容电源退耦电容，布局时靠近对应的管脚。 

### 静电防护要求 
 两层板设计时，尽量走线在TOP 层，保持BOTTOM 地平面的完整性。如设计有ESD 器件，将ESD器件尽量靠近插件的引脚，提高防护效果。 

## 应用其它注意事项 
 芯片集成了PMU 管理单元，PMU 包含三个LDO，分别给芯片提供3.3V 和1.1V 电压，如对 
 功耗无特殊要求，方案无需外部电源芯片。 
 芯片采用无铅环保工艺制造，SMT 焊接时请按照无铅标准设置炉温和时间等参数。 
 芯片取用、包装时需注意静电影响，建议采用抗静电材料隔离。 
 
# 十七、电气特性 
 ASRPRO 电气特性参数见下表。 
 表E-1 电气参数表 
 符号 
 参数 
 最小值 
 典型值 
 最大值 
 单位 
 
 VIN5V 
 PMU 输入管脚电压，一般为5V 
 3.6 
 5 
 5.5 
 V 
 
 AVDD 
 模拟和Codec 供电电压 
 2.97 
 3.3 
 3.63 
 V 
 
 VDD33 
 芯片IO 供电电压 
 2.97 
 3.3 
 3.63 
 V 
 
 VDD11 
 芯片内核供电电压 
 0.99 
 1.1 
 1.22 
 V 
 
 VIH 
 输入高电压，3.0V ≤ VDD33 ≤ 3.6V 
 0.7*VDD33 
 - 
 - 
 V 
 
 VIL 
 输入低电压，3.0V ≤ VDD33 ≤ 3.6V 
 - 
 - 
 0.3*VDD33 
 V 
 
 VOL 
 输出低电压 @IOL = 12mA 
 - 
 - 
 0.4 
 V 
 
 VOH 
 输出高电压 @IOH = 20mA 
 2.4 
 - 
 - 
 V 
 
 I5VIO 
 IO（5V 耐压）输出3.3V 时驱动电流 
 5 
 - 
 23 
 mA 
 
 I33VIO 
 IO（3.3V 耐压）输出3.3V 时驱动电流 
 12 
 - 
 26 
 mA 
 
 ΣIVDD 
 芯片所有IO 总电流之和 
 - 
 - 
 180 
 mA 
 
 Pde 
 采用5V 供电，芯片1.1V 采用外部DC-DC 芯片供电，正常识别时5V 输入的总功耗（环境温度TA = 25 °C） 
 75 
 - 
 175 
 mW 
 
 Pdi 
 采用5V 给芯片供电，芯片采用内部PMU，正常识别时5V 输入的总功耗（环境温度TA = 25 °C） 
 165 
 - 
 265 
 mW 
 
 ACCHSI 
 RC 温漂 TA = -40 to 85°C 
 -2 
 - 
 +2 
 % 
 
 Ta 
 芯片工作环境温度 
 -40 
 - 
 +85 
 ℃ 
 
 Tst 
 芯片储存环境温度 
 -55 
 - 
 +150 
 ℃ 
 
 ASRPRO 进行SMT 焊接时请控制炉温和时间，一个SMT 焊接的温度曲线如下图所示。 
 
 图E-1 ASRPRO SMT 焊接温度曲线 
 ASRPRO 的潮湿敏感度等级为MSL3 级，使用前请按照MSL3 级条件存储。如果开包装后存放时间超过 
 MSL3 级的要求，请在SMT 焊接前先进行烘烤。 

# 十八、封装信息 
 
 图P-1 芯片封装外形图 
 上图是芯片的封装外形图，具体尺寸参数见下表所示。 
 表P-1 封装尺寸参数（单位为毫米） 
 SYMBOL 
 最小值 
 典型值 
 最大值 
 
 A 
 - 
 - 
 1.75 
 
 A1 
 0.10 
 0.15 
 0.25 
 
 A2 
 1.30 
 1.48 
 1.50 
 
 A3 
 0.60 
 0.65 
 0.70 
 
 b 
 0.23 
 - 
 0.31 
 
 c 
 0.20 
 - 
 0.24 
 
 D 
 8.55 
 8.6 
 8.75 
 
 E 
 5.80 
 6.00 
 6.20 
 
 E1 
 3.80 
 3.90 
 4.00 
 
 e 
 - 
 0.635BSC 
 - 
 
 h 
 0.30 
 - 
 0.50 
 
 L 
 0.50 
 - 
 0.80 
 
 L1 
 - 
 1.05REF 
 - 
 
 θ 
 0 
 - 
 8° 

 图P-2 QFN40 芯片封装外形图 
 上图是QFN40 芯片的封装外形图，具体尺寸参数见下表所示。 
 表P-2 封装尺寸参数（单位为毫米） 
 SYMBOL 
 最小值 
 典型值 
 最大值 
 
 A 
 0.80 
 0.85 
 0.90 
 
 A1 
 0.00 
 0.02 
 0.05 
 
 b 
 0.15 
 0.20 
 0.25 
 
 c 
 0.18 
 0.20 
 0.25 
 
 D 
 4.90 
 5.00 
 5.10 
 
 D2 
 3.60 
 3.70 
 3.80 
 
 e 
 - 
 0.40BSC 
 - 
 
 Nd 
 - 
 3.60BSC 
 - 
 
 E 
 4.90 
 5.00 
 5.10 
 
 E2 
 3.60 
 3.70 
 3.80 
 
 L 
 0.35 
 0.40 
 0.45 
 
 K 
 0.20 
 - 
 - 
 
 h 
 0.30 
 0.35 
 0.40 

# 十九、芯片订购信息 
 表F-1 ASRPRO 订购信息表 
 IC Model 
 Flash 
 Status 
 Packaging Dimensions 
 Packing 
 Package Qty 
 Eco Plan 
 MSL Peak Temp 
 Op Temp(℃) 
 
 ASRPRO-2M 
 2MByte 
 MP 
 SSOP24(8.6mm 6mm 1.64mm) 
 Tube 
 50 
 RoHS &Green 
 Level-3 260C-UNLIM 
 -40 to 85 
 
 ASRPRO-4M 
 4MByte 
 MP 
 SSOP24(8.6mm 6mm 1.64mm) 
 Tube 
 50 
 RoHS &Green 
 Level-3 260C-UNLIM 
 -40 to 85 
 
 ASRPRO-4M 
 4MByte 
 MP 
 QFN40(5mm 5mm 0.85mm) 
 Tape &Reel 
 TBD 
 RoHS &Green 
 Level-3 260C-UNLIM 
 -40 to 85 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 【ASRPRO 编程模式】使用手册 
 下一篇 智能语音红外伴侣使用说明+资源汇总
