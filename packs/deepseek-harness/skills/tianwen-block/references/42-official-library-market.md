# 42 - 官方扩展库市场全景（逆向自本地缓存）

> 来源：C:\twenblock\lib_cache 市场元数据缓存（asr_pro 版），共 94 个库。
> 每库含 id / 版本 / 适用芯片 / 块 type 清单。生成工程引用库块时，尾注释 officialLib 的 id 从这里查。
> 块的工具箱 XML 默认值（shadow 结构）在 _official_libs.json 的 toolboxXml 字段，脚本可查。

## 芯片缩写：twen_asr/asr_pro=ASRPRO 系列，twen32/ch32v*=CH32，asr_mcu=STC 等，core 字段为准

| id | 库名 | 版本 | 块数 | 适用核心 | 说明 | 星级 |
|---|---|---|---|---|---|---|
| 154 | 舵机 (asr_servo) | 0.0.3 | 1 | twen_asr,asr_pro | 0 ~180°舵机 | 83% |
| 137 | WS2812 (ASR_WS2812) | 0.0.8 | 12 | twen_asr,asr_pro | 可级联的全彩RGB灯 | 82% |
| 146 | DHTxx (ASR_DHTxx) | 0.0.6 | 3 | twen_asr,asr_pro | 温湿度传感器，湿度20-90%RH， 温度0~50℃ | 80% |
| 433 | 播放语音ID (play_audio) | 0.0.1 | 2 | twen_asr,asr_pro | 播放语音 | 52% |
| 255 | SSD1306 (ASR_SSD1306) | 0.0.8 | 17 | twen_asr,asr_pro | SSD1306驱动的OLED小体积显示屏 | 74% |
| 309 | 32位小工具 (32weixiaogongju) | 0.0.3 | 12 | twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v208,ch57x | 32位小工具 | 100% |
| 156 | 无线遥控 (blueRF) | 0.1.4 | 6 | twen_asr,asr_pro | 支持433M、315M等常用频段的2262、1527、Dooya等协议发送和解析 | 97% |
| 159 | ST7735 (ASR_ST7735) | 0.0.10 | 1 | twen_asr,asr_pro | st7735芯片驱动的spi彩屏 | 36% |
| 409 | ESP-WIFI (ASR_ESP_WIFI) | 0.0.2 | 25 | asr_pro | ESP32模块WIFI的AT库 | 80% |
| 138 | ✍补充库✌ (ai) | 8.8.8 | 15 | c51,stc12,stc15,stc8,stc16,stc32g,tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch57x,custom_51 | ʚ♡ɞ 补充扩展库✍代码工具合集 ʚ♡ɞ | 77% |
| 280 | TM1650 (ASR_TM1650) | 0.0.3 | 6 | twen_asr,asr_pro | 数码管显示，用于计时、仪表控制等 | 100% |
| 335 | 注释框 (annotating_code) | 0.0.4 | 9 | c51,stc12,stc15,stc8,stc16,stc32g,tw32f003,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch57x,custom_51,lv_python_4g | 注释框：可以框连需要注释的那一部分图形块。
方便对一部份图形块注释，
方便复制粘 | 93% |
| 315 | TM1637 (ASR_TM1637) | 0.0.5 | 9 | twen_asr,asr_pro,asr_mcu | 数码管显示，用于计时、仪表控制等 | 100% |
| 319 | ModbusMaster (ASR_ModbusMaster) | 0.0.2 | 11 | twen_asr,asr_pro | Modbus主机库 | 75% |
| 340 | ASR内部数据存储 (ASR_nv_flash) | 0.0.2 | 5 | twen_asr,asr_pro | ASR内部数据存储器 | 100% |
| 523 | 红外学习简易库 (twen_ir_leran_new) | 0.0.6 | 20 | asr_pro | 本库用于空调，电视、风扇设备的学码并控制红外设备。该库可以免费试用，超过次数限制 | 60% |
| 282 | 超声波 (ASR_Ultrasonic) | 0.0.6 | 2 | twen_asr,asr_pro | 支持SR04等四线、三线超声波 | 84% |
| 316 | IRSendRev (ASR_IRSendRev) | 0.0.2 | 7 | twen_asr,asr_pro,asr_mcu | 红外收发库 NEC协议 | 20% |
| 464 | [WS2812]彩灯 (newS2812) | 0.01 | 25 | twen_asr,asr_pro,asr_mcu | 用来驱动ws2812RGB彩灯。在官方库的基础上内置了一些灯光效果。内置了一个可 | 85% |
| 416 | cJSON (ASR_cJSON) | 0.0.2 | 20 | twen_asr,asr_pro | JSON解析库 | 20% |
| 212 | DS3231 (ASR_DS3231) | 0.0.7 | 14 | twen_asr,asr_pro,asr_mcu | 内置高精度温补的RTC芯片 | 100% |
| 417 | MiBox (asr_ir_MiBox) | 0.0.1 | 3 | twen_asr,asr_pro,asr_mcu | MiBox红外发射库 | 100% |
| 155 | DS18B20 (ASR_DS18B20) | 0.0.3 | 2 | twen_asr,asr_pro,asr_mcu | 温度传感器，测温范围-55℃~+125℃，误差1℃ | 70% |
| 446 | 天问红外学习库 (twen_ir_leran) | 0.0.5 | 14 | asr_pro | 本库用于空调，电视、风扇设备的学码并控制红外设备。该库可以免费试用，超过次数限制 | 96% |
| 534 | OLED12864 (oled12864_ASR) | 0.0.2 | 12 | asr_pro | 128*64像素，小体积显示屏。 | 100% |
| 310 | 无线接收 (RCSwitch) | 0.0.5 | 0 | twen_asr,asr_pro | 暂仅支持1527协议的接收。 | 20% |
| 485 | 常用算法 (common_algorithm) | 0.0.1 | 1 | c51,stc12,stc15,stc8,stc16,stc32g,tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch32v208,ch57x,custom_51 | 提供嵌入式开发中经常使用的算法，点击问号查看使用说明。 | 20% |
| 560 | SH1106 (ASR_SH1106) | 0.0.2 | 17 | twen_asr,asr_pro | ASRPRO-SH1106驱动的OLED小体积显示屏 | 20% |
| 305 | MP3模块 (asr_MP3) | 0.0.4 | 9 | twen_asr,asr_pro | 串口MP3模块 | 80% |
| 476 | 多功能按键 (OneButton) | 0.0.1 | 1 | tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch32v208,ch57x | 多功能按键库实例 | 60% |
| 459 | 结构体 (STRUCT) | 0.0.3 | 5 | c51,stc12,stc15,stc8,stc16,stc32g,tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch32v208,ch57x,custom_51 | 结构体 | 73% |
| 571 | LB语音基础库 (LBYuYinA) | 2.0.4 | 8 | asr_pro | ASRPRO相关增强功能
20241121添新，测试中 | 100% |
| 410 | ESP-BLE (ASR_ESP_BLE) | 0.0.2 | 25 | twen_asr,asr_pro,asr_mcu | ESP32模块BLE的AT库 | 20% |
| 320 | ModbusSlave (ASR_ModbusSlave) | 0.0.4 | 19 | twen_asr,asr_pro | Modbus从机库 | 20% |
| 469 | ESP-WIFI-EX (ASR_ESP_WIFI_EX) | 0.0.1 | 32 | asr_pro | ESP32/8266/01S/12F等,在官方ESP-WIFI扩展库的基础上,增 | 95% |
| 490 | I2C (asr_softiic) | 0.0.3 | 6 | twen_asr,asr_pro | I2C库 | 40% |
| 306 | 串口模块 (jq8900) | 0.0.4 | 2 | twen_asr,asr_pro,asr_mcu | MP3串口控制 | 100% |
| 540 | ST7789 (ASRPRO_ST7789) | 0.0.3 | 23 | asr_pro | asr_st7789彩屏驱动 | 100% |
| 431 | WS2812__A (ASR_WS2812__A) | 0.0.8 | 14 | twen_asr,asr_pro | 可级联的全彩RGB灯，加入ASR多线程和内部存储，使其在彩虹模式下可即刻响应语音 | 80% |
| 488 | DS1302实时时钟 (DS1302_clock_chip) | 0.0.1 | 5 | asr_pro | DS1302时钟/日历芯片驱动 | 60% |
| 371 | freertos库 (freertos) | 0.0.2 | 39 | twen_asr,asr_pro | 更多的freertos函数 | 100% |
| 626 | 小工具集（32） (xiaogongju) | 0.0.1 | 19 | tw32f003,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch57x | 小工具补充集合 | 100% |
| 725 | 同步舵机（延时控制） (sg90) | 0.0.2 | 2 | c51,asr_pro | 通过循环语句同步实现舵机控制 | 100% |
| 537 | 16位以上收发(串口或无线可用)mcu32 (tentohexmcu32) | 0.0.1 | 7 | tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch32v208 | 16位以上收发(串口或无线可用)32位单片机用 | 60% |
| 457 | [MIDI]无源蜂咛器 (midi_play) | 0.01 | 10 | twen_asr,asr_pro,asr_mcu | 用蜂咛器演奏MIDI音乐，一起动手制作一个属于自己的音乐八音盒吧！【蜂咛器有无源 | 92% |
| 366 | 好搭智眼 (asr_haodaAI) | 0.0.4 | 10 | asr_pro | 支持卡片、标签、人脸、颜色、物体等多种识别模式 | 100% |
| 547 | 端口电平转16进制计算 (duankoujishuan) | 0.02 | 1 | c51,stc12,stc15,stc8,stc16,stc32g,tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch32v208,ch57x,custom_51 | 端口电平转16进制计算器 | 60% |
| 493 | 1602液晶屏 (ASR_LiquidCrystal) | 0.0.2 | 12 | asr_pro | 基于PCF8574AT端口扩展芯片的I2C驱动 | 60% |
| 591 | W25QXX (W25QXX_ASR) | 0.0.1 | 10 | asr_pro | W25QXX  SPIFLASH 存储器驱动 | 20% |
| 418 | DNN类别 (ASR_DNN) | 0.0.2 | 1 | twen_asr,asr_pro | 设置DNN类别 | 20% |
| 338 | LED库 (led) | 0.0.5 | 5 | asr_pro | 打开关闭LED，控制板载LED亮度 | 100% |
| 352 | HC595控制 (ASR_HC595) | 0.0.3 | 2 | twen_asr,asr_pro,asr_mcu | HC595串转并模块 | 20% |
| 387 | ST7789 (ASR_ST7789) | 0.0.1 | 21 | twen_asr,asr_pro | st7789芯片驱动的spi彩屏 | 100% |
| 642 | ASR_RC522 (ASR_RFID_RC522) | 0.0.1 | 10 | asr_pro | ASRPRO 13.56MHz射频非接触式读写卡RC522 | 60% |
| 564 | NRF24L01 (ASR_NRF24L01) | 0.0.1 | 16 | asr_pro | ASR-2.4GHz无线通讯模块 | 20% |
| 808 | TW-TTS语音合成模块 (ASR_TW_TTS) | 0.01 | 12 | asr_pro | 语音合成模块，支持任意中文汉字（不支持繁体字， 生僻字） 文本合成， 英文按单个 | 100% |
| 627 | 语音合成 (TTS_ASR) | 0.01 | 10 | asr_pro | 语音合成模块，支持任意中文汉字（不支持繁体字， 生僻字） 文本合成， 英文按单个 | 20% |
| 341 | 且歌的LED (qiegeled_lib) | 0.0.1 | 1 | asr_pro | 板载LED打开 | 20% |
| 546 | 1602液晶屏 (LCD1602_asrpro) | 0.0.1 | 18 | asr_pro | 基于STC8端口扩展芯片的I2C驱动和并口驱动 | 80% |
| 587 | 拼图加速器 (LB_Fastest_FA) | 1.3.1 | 16 | stc8,stc32g,tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003 | 提供一些高级快捷功能.202501012-1.3测试中 | 100% |
| 478 | GC9A01A (ASR_GC9A01A) | 0.0.1 | 21 | twen_asr,asr_pro | gc9a01a芯片驱动的spi彩屏 | 100% |
| 660 | 播音 (boyin) | 0.0.3 | 5 | twen_asr,asr_pro | 播音 | 100% |
| 351 | ASR_TM1638 (ASR_TM1638_BOARD) | 0.0.4 | 12 | twen_asr,asr_pro | TM1638按键数码管LED显示模块 | 20% |
| 501 | 数码管直驱库 (asr_SMG) | 0.0.2 | 7 | asr_pro | 数码管直驱函数库 | 100% |
| 633 | 万能函数和寄存器 (wannengstructs) | 0.0.1 | 14 | stc8,stc16,stc32g,tw32f003,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003 | 万能函数,更新20250520，加了注释和增加某功能 | 100% |
| 608 | EC11编码器扫描库(32位) (TW32_EC11bianmaqi) | 0.1.4 | 3 | tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch57x | EC11编码器扫描库（轮询）用于32位芯片的版本。 | 100% |
| 511 | HC595控制 (ASRpro_HC595) | 0.0.2 | 6 | asr_pro | HC595串转并模块 | 100% |
| 784 | ASRPRO语音合成 (ASRPROTtsLibrary) | 0.0.3 | 1 | asr_pro | ASRPRO识别串口字符串并播报 | 20% |
| 658 | 超声波 (csb) | 0.0.2 | 1 | c51,stc12,stc15,stc8,stc16,stc32g,asr_pro | 超声波
更新20240605 | 20% |
| 339 | LED亮度库 (led_level) | 0.0.2 | 3 | asr_pro | led亮度调节 | 20% |
| 639 | MAX_7219_级联_全能版 (MAX_7219EWG) | 6.6.6 | 7 | c51,stc12,stc15,stc8,stc16,stc32g,tw32f003,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch57x,custom_51,lv_python_4g | 多多五星支持，创作艰难不易！ | 90% |
| 482 | 打开LED (LED_NO) | 0.0.1 | 1 | asr_pro | 打开LED | 20% |
| 613 |   位运算 (32bit_wise) | 0.0.3 | 8 | stc32g,asr_pro,ch32v103,ch32v003 | 位运算和算术运算 | 100% |
| 578 | smarthome (smarthome) | 0.0.2 | 1 | asr_pro | 智能管家语音识别处理库 | 20% |
| 584 | [WS2812]333 (S2812333) | 0.01 | 1 | twen_asr,asr_pro,asr_mcu | 拾音灯 呼吸效果 | 100% |
| 783 | 播放串口语音 (ASRPRO) | 0.0.1 | 2 | asr_pro | 通过串口传递给asrpro字符串，使asrpro播放串口字符串的字符 | 40% |
| 512 | My_IR (My_IR) | 0.0.2 | 8 | twen_asr,asr_pro,asr_mcu | 发送红外NEC码、脉冲串 | 20% |
| 582 | 进制转换twen版 (tw_dec_and_bcd) | 0.0.2 | 4 | tw32f003,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003 | 进制转换，编码转换
更新20240101 | 20% |
| 716 | 字符串自用库 (isStrEquals) | 0.0.4 | 6 | Air001,asr_pro,ESP32C3 | 字符串自用库 | 20% |
| 606 | TW32_NTC查表计算库 (TW32_chabiao) | 0.0.6 | 3 | tw32f003,Air001,twen32,twen_asr,asr_pro,asr_mcu,ch32v103,ch32v003,ch57x,apm32f103 | 用于32位芯片使用的NTC查表插值滑动滤波计算，本次移植更换了滤波算法。查表法不 | 100% |
| 609 | 射频模块收发库 (RfReceiveOrTransmitLib) | 0.0.1 | 18 | asr_pro | 射频接收模块、发射模块操作库 | 20% |
| 617 | 程序转向控制 (32CXZXJZ) | 0.01 | 5 | stc32g,asr_pro,ch32v103,ch32v003 | 程序运行方向控制 | 100% |
| 730 | 自学习语音 (zixuexi) | 1.0.0 | 1 | asr_pro | 扩展到32个自定义语音 | 20% |
| 623 | 宏定义 (define) | 0.0.3 | 3 | stc32g,asr_pro,ch32v103,ch32v003 | 宏定义 | 100% |
| 487 | [ASRPRO拓展板]工程分享 (asrpro_diy) | 0.01 | 3 | asr_pro | 这是一个我自己画的pcb，做了一个网络时钟，分享给大家[加载库右键帮助获取链接] | 100% |
| 731 | MIDI (ASR_MIDI) | 0.0.1 | 3 | asr_pro | MIDI数字音乐硬音源 | 20% |
| 652 | 字符串自用库 (isStringEquals) | 0.0.3 | 6 | asr_pro | 字符串自用库 | 100% |
| 650 | 软件IIC (moonwind_soft_I2C) | 0.04 | 6 | twen_asr,asr_pro | 简易版本软件I2C包，修复了0.03版本地址和读写操作的问题 | 20% |
| 618 | NTC温度传感器 (ntc_asrpro) | 0.01 | 4 | asr_pro | NTC温度传感器是一种基于热敏电阻原理的温度传感器，可用于测量环境温度。 | 100% |
| 790 | 好搭智眼Pro (asr_haodaAIPro) | 0.0.1 | 28 | asr_pro | 好搭智眼Pro驱动库 | 60% |
| 636 | BMP280（ASR版） (ASR_BMP280) | 0.0.2 | 1 | twen_asr,asr_pro,asr_mcu | BMP280气压传感器 | 100% |
| 782 | DNN类别（ASREASY专用） (ASR_DNN_ASREASY) | 0.0.1 | 1 | asr_pro,asreasy | 设置DNN类别（ASREASY专用） | 20% |
| 910 | 手势传感器 (ASRPRO_PAJ7620U2) | 0.0.1 | 0 | asr_pro | ASRPRO_PAJ7620U2 驱动库 | 20% |
| 989 | ILI9341 (ASR_ILI9341) | 0.0.3 | 22 | asr_pro | asr_ili9341彩屏驱动 | 20% |

## 每库块 type 明细

### 舵机（id=154, v0.0.3）块 1 个

- 类型清单：`servo_write`
- 分类：舵机
- 头文件：asr_servo.h

### WS2812（id=137, v0.0.8）块 12 个

- 类型清单：`asr_ws2812_pixel_clear` `asr_ws2812_pixel_init` `asr_ws2812_pixel_set_all_color` `asr_ws2812_pixel_set_all_color2` `asr_ws2812_pixel_set_color` `asr_ws2812_pixel_set_color2` `asr_ws2812_pixel_set_color2_range` `asr_ws2812_pixel_set_color_range` `asr_ws2812_pixel_show` `asr_ws2812_rainbow` `asr_ws2812_rainbowcycle` `asr_ws2812_setbrightness`
- 分类：WS2812
- 头文件：asr_ws2812.h

### DHTxx（id=146, v0.0.6）块 3 个

- 类型清单：`asr_dhtxx_init` `asr_dhtxx_readhumidity` `asr_dhtxx_readtemperature`
- 分类：DHTxx
- 头文件：asr_dhtxx.h asr_delay.h

### 播放语音ID（id=433, v0.0.1）块 2 个

- 类型清单：`play_audio` `play_audio_int`
- 分类：播放语音ID

### SSD1306（id=255, v0.0.8）块 17 个

- 类型清单：`ssd1306_clear` `ssd1306_display` `ssd1306_drawcircle` `ssd1306_drawline` `ssd1306_drawpoint` `ssd1306_drawrect` `ssd1306_init` `ssd1306_init_hardiic` `ssd1306_print` `ssd1306_roundrect` `ssd1306_set_text_color` `ssd1306_setcursor` `ssd1306_settextsize` `ssd1306_setwrap` `ssd1306_showfont` `ssd1306_showpicture` `ssd1306_triangle`
- 分类：SSD1306
- 头文件：twen_gfx.h asr_ssd1306.h twen_font.h QRCode.h

### 32位小工具（id=309, v0.0.3）块 12 个

- 类型清单：`asr_pinmode` `ch32_swd` `ch32_wfi` `ch573_pinmode` `hqzijia` `qhzj` `wei32_digitalread` `wei32_digitalwrite` `wei32_pinmode` `wei32_quwei` `zijia` `zj`
- 分类：32位小工具

### 无线遥控（id=156, v0.1.4）块 6 个

- 类型清单：`bluerf_1527_send` `bluerf_2262_send` `bluerf_dooya_cmd` `bluerf_dooya_set` `bluerf_init` `bluerf_matchcode`
- 分类：无线遥控
- 头文件：asr_blueRF.h

### ST7735（id=159, v0.0.10）块 1 个

- 类型清单：`st7735_soft_init`
- 分类：ST7735
- 头文件：twen_gfx.h twen_font.h QRCode.h asr_st7735.h

### ESP-WIFI（id=409, v0.0.2）块 25 个

- 类型清单：`espwifi_begin` `espwifi_check` `espwifi_checkmessage` `espwifi_connectap` `espwifi_connectserver` `espwifi_exitpuredatamode` `espwifi_getcwlap` `espwifi_getgmr` `espwifi_getip` `espwifi_getmessage` `espwifi_getstate` `espwifi_gettopicname` `espwifi_http_get` `espwifi_http_post` `espwifi_mqttclean` `espwifi_mqttclient` `espwifi_mqttconnect` `espwifi_mqttpublish` `espwifi_mqttsubscribe` `espwifi_mqttunsubscribe` `espwifi_reset` `espwifi_restore` `espwifi_sendmessage` `espwifi_setmode` `espwifi_setpuredatamode`
- 分类：ESP-WIFI
- 头文件：ESP_WIFI.h

### ✍补充库✌（id=138, v8.8.8）块 15 个

- 类型清单：`ai_block_define_int` `ai_block_include_int` `ai_block_include_sys_int` `ai_break_int` `ai_define_int` `ai_for_int` `ai_fuzhi` `ai_include_int` `ai_include_sys_int` `ai_io_int` `ai_kong` `ai_quanju_int` `ai_shuzu_int` `ai_shuzu_sys` `ai_static_int`
- 分类：✍补充库✌

### TM1650（id=280, v0.0.3）块 6 个

- 类型清单：`asr_tm1650_begin` `asr_tm1650_clear` `asr_tm1650_clear_bit` `asr_tm1650_display_bit` `asr_tm1650_display_num` `asr_tm1650_display_time`
- 分类：TM1650
- 头文件：asr_tm1650.h

### 注释框（id=335, v0.0.4）块 9 个

- 类型清单：`annotating_code` `annotating_code_bl` `annotating_code_ccp` `annotating_code_hdy01` `annotating_code_hdy02` `annotating_code_lsm` `annotating_code_tyj` `annotating_code_zx` `comment_picture_change`
- 分类：注释框

### TM1637（id=315, v0.0.5）块 9 个

- 类型清单：`digitnums` `inout_onoff` `math_number_bit` `setbrightness` `tm1637_begin` `tm1637_clear` `tm1637_display_bit` `tm1637_display_num` `tm1637_display_time`
- 分类：TM1637
- 头文件：asr_tm1637.h

### ModbusMaster（id=319, v0.0.2）块 11 个

- 类型清单：`mbmasterinit` `mbmasterinit1` `mbmasterreqreadcoils` `mbmasterreqreaddiscreteinputs` `mbmasterreqreadholdingregister` `mbmasterreqreadinputregister` `mbmasterreqreadwriteholdingregister_s` `mbmasterreqwritecoil` `mbmasterreqwritecoil_s` `mbmasterreqwriteholdingregister` `mbmasterreqwriteholdingregister_s`
- 分类：ModbusMaster
- 头文件：CRC_16.h MB_Master.h

### ASR内部数据存储（id=340, v0.0.2）块 5 个

- 类型清单：`nvdata_delete` `nvdata_init` `nvdata_read` `nvdata_write` `variables_get`
- 分类：ASR内部数据存储
- 头文件：pro_nvdata.h

### 红外学习简易库（id=523, v0.0.6）块 20 个

- 类型清单：`ar_return_id` `ir_data_init_code` `ir_data_init_setup` `ir_learn` `ir_learn_air` `ir_learn_air_1` `ir_learn_air_callback` `ir_learn_data_save` `ir_learn_deal_asr_msg` `ir_learn_driver_asr_new` `ir_learn_driver_dev_new` `ir_learn_driver_key_new` `ir_learn_init_new` `ir_learn_ir_callback` `ir_learn_return` `ir_learn_return_data` `ir_learn_send` `ir_learn_send_command` `learn_value_id` `tv_learn_send`
- 分类：红外学习简易库 / 更多
- 头文件：blueIr.h pro_nvdata.h

### 超声波（id=282, v0.0.6）块 2 个

- 类型清单：`ultrasonic_getdistance` `ultrasonic_getdistance_2`
- 分类：超声波
- 头文件：asr_ultrasonic.h

### IRSendRev（id=316, v0.0.2）块 7 个

- 类型清单：`irsendrev_available` `irsendrev_recv` `irsendrev_recv_addr` `irsendrev_recv_begin` `irsendrev_recv_callback` `irsendrev_send_begin` `irsendrev_send_nec`
- 分类：IRSendRev
- 头文件：asr_IRSendRev.h

### [WS2812]彩灯（id=464, v0.01）块 25 个

- 类型清单：`del_app` `delay` `new_app` `ws2812_all_hsv` `ws2812_all_set` `ws2812_clear` `ws2812_demo_0` `ws2812_demo_1` `ws2812_demo_10` `ws2812_demo_11` `ws2812_demo_12` `ws2812_demo_13` `ws2812_demo_2` `ws2812_demo_3` `ws2812_demo_4` `ws2812_demo_5` `ws2812_demo_6` `ws2812_demo_7` `ws2812_demo_8` `ws2812_demo_9` `ws2812_init` `ws2812_set_bright` `ws2812_set_hsv` `ws2812_set_one` `ws2812_show`
- 分类：[WS2812]彩灯
- 头文件：newS2812.h

### cJSON（id=416, v0.0.2）块 20 个

- 类型清单：`asr_cjson_addfalsetoobject` `asr_cjson_additemtoarray` `asr_cjson_additemtoobject` `asr_cjson_addnumbertoobject` `asr_cjson_addstringtoobject` `asr_cjson_addtruetoobject` `asr_cjson_createarray` `asr_cjson_createdoublearray` `asr_cjson_createintarray` `asr_cjson_createobject` `asr_cjson_delete` `asr_cjson_get` `asr_cjson_getarrayitem` `asr_cjson_getarraysize` `asr_cjson_getobjectitem_data` `asr_cjson_getobjectitem_obj` `asr_cjson_init` `asr_cjson_parse` `asr_cjson_parse_result` `asr_cjson_print`
- 分类：cJSON
- 头文件：cJSON.h

### DS3231（id=212, v0.0.7）块 14 个

- 类型清单：`ds3231_clear_interrupt` `ds3231_convert_temperature` `ds3231_date` `ds3231_disable_interrupts` `ds3231_enable_interrupts_mode1` `ds3231_enable_interrupts_mode2` `ds3231_get` `ds3231_get_temperature` `ds3231_hardiic_begin` `ds3231_read_rtc` `ds3231_set` `ds3231_softiic_begin` `ds3231_time` `ds3231_write_rtc`
- 分类：DS3231
- 头文件：asr_ds3231.h

### MiBox（id=417, v0.0.1）块 3 个

- 类型清单：`ir_mibox_begin` `ir_mibox_send` `ir_mibox_send_repeat`
- 分类：MiBox
- 头文件：ir_MiBox.h

### DS18B20（id=155, v0.0.3）块 2 个

- 类型清单：`asr_ds18b20_init` `asr_ds18b20_readtemperature`
- 分类：DS18B20
- 头文件：asr_ds18b20.h asr_delay.h

### 天问红外学习库（id=446, v0.0.5）块 14 个

- 类型清单：`ar_return_id` `ir_data_init_code` `ir_data_init_setup` `ir_learn` `ir_learn_data_save` `ir_learn_driver_asr` `ir_learn_driver_dev` `ir_learn_driver_key` `ir_learn_init` `ir_learn_return` `ir_learn_return_data` `ir_learn_send` `learn_value_id` `tv_learn_send`
- 分类：天问红外学习库

### OLED12864（id=534, v0.0.2）块 12 个

- 类型清单：`oled12864_clear_hd` `oled12864_display_hd` `oled12864_init_hd` `oled12864_show_bmp_hd` `oled12864_show_char_hd` `oled12864_show_circle_hd` `oled12864_show_float_hd` `oled12864_show_font_hd` `oled12864_show_line_hd` `oled12864_show_num_hd` `oled12864_show_string_hd` `oled12864_show_triangel_hd`
- 分类：OLED12864
- 头文件：twen_gfx.h SSD1306_OLED12864.h twen_font.h QRCode.h

### 常用算法（id=485, v0.0.1）块 1 个

- 类型清单：`ca_get_sum_check`
- 分类：常用算法
- 头文件：common_algorithm.h

### SH1106（id=560, v0.0.2）块 17 个

- 类型清单：`ssd1106_clear` `ssd1106_display` `ssd1106_drawcircle` `ssd1106_drawline` `ssd1106_drawpoint` `ssd1106_drawrect` `ssd1106_init` `ssd1106_init_har` `ssd1106_print` `ssd1106_roundrect` `ssd1106_set_text_color` `ssd1106_setcursor` `ssd1106_settextsize` `ssd1106_setwrap` `ssd1106_showfont` `ssd1106_showpicture` `ssd1106_triangle`
- 分类：SH1106
- 头文件：twen_gfx.h asr_sh1106.h twen_font.h QRCode.h

### MP3模块（id=305, v0.0.4）块 9 个

- 类型清单：`asr_mp3_cmd` `asr_mp3_cmd1` `asr_mp3_cmd2` `asr_mp3_cmd_sz` `asr_mp3_cmdzl` `asr_mp3_dq` `asr_mp3_dq1` `asr_mp3_init` `asr_mp3_rx`
- 分类：MP3模块
- 头文件：asr_mp3.h

### 多功能按键（id=476, v0.0.1）块 1 个

- 类型清单：`onebutton_interrupt`
- 分类：多功能按键
- 头文件：OneButton.h

### 结构体（id=459, v0.0.3）块 5 个

- 类型清单：`struct_declare` `struct_declare_member` `struct_definition` `struct_get_member` `struct_set_member`
- 分类：结构体

### LB语音基础库（id=571, v2.0.4）块 8 个

- 类型清单：`lb_yu_yin_ciss_get` `lb_yu_yin_gpio_super` `lb_yu_yin_task_boxa` `lb_yu_yin_task_queue_receive` `lb_yu_yin_task_queue_receive_new` `lb_yu_yin_task_queue_send` `lbm11_yuyinbobaoidjiudi` `lbm1a_yuyingongyongid_array`
- 分类：LB语音基础库
- 头文件：LB_YuYinKu1A.h

### ESP-BLE（id=410, v0.0.2）块 25 个

- 类型清单：`espble_adv_start` `espble_adv_stop` `espble_begin` `espble_check` `espble_checkmessage` `espble_exitsppmode` `espble_gatts_indicate` `espble_gatts_notify` `espble_gatts_set_attr` `espble_gatts_set_attrdesc` `espble_gatts_start` `espble_getcharid` `espble_getclientaddr` `espble_getmessage` `espble_getserverid` `espble_getstate` `espble_hidinit` `espble_hidsendkb` `espble_hidsendmus` `espble_reset` `espble_restore` `espble_set_adv_data` `espble_set_name` `espble_setmode` `espble_setsppmode`
- 分类：ESP-BLE
- 头文件：ESP_BLE.h

### ModbusSlave（id=320, v0.0.4）块 19 个

- 类型清单：`mbslavegetcoil` `mbslavegetdisc` `mbslavegetholdreg` `mbslavegetinputreg` `mbslaveinit` `mbslaveinit1` `mbslavepoll` `mbslavesetcoil` `mbslavesetdisc` `mbslavesetholdreg` `mbslavesetinputreg` `s_coil_ncoils` `s_coil_start` `s_discrete_input_ndiscretes` `s_discrete_input_start` `s_reg_holding_nregs` `s_reg_holding_start` `s_reg_input_nregs` `s_reg_input_start`
- 分类：ModbusSlave
- 头文件：MB_Slave.h

### ESP-WIFI-EX（id=469, v0.0.1）块 32 个

- 类型清单：`espwifi_ex_begin` `espwifi_ex_check` `espwifi_ex_checkconfigmessage` `espwifi_ex_checkmessage` `espwifi_ex_closesmartconfig` `espwifi_ex_closewebconfig` `espwifi_ex_connectap` `espwifi_ex_connectserver` `espwifi_ex_exitpuredatamode` `espwifi_ex_freertos_vtaskcreate` `espwifi_ex_getcwlap` `espwifi_ex_getgmr` `espwifi_ex_getip` `espwifi_ex_getmessage` `espwifi_ex_getstate` `espwifi_ex_gettopicname` `espwifi_ex_http_get` `espwifi_ex_http_post` `espwifi_ex_mqttclean` `espwifi_ex_mqttclient` `espwifi_ex_mqttconnect` `espwifi_ex_mqttpublish` `espwifi_ex_mqttsubscribe` `espwifi_ex_mqttunsubscribe` `espwifi_ex_null` `espwifi_ex_opensmartconfig` `espwifi_ex_openwebconfig` `espwifi_ex_reset` `espwifi_ex_restore` `espwifi_ex_sendmessage` `espwifi_ex_setmode` `espwifi_ex_setpuredatamode`
- 分类：ESP-WIFI-EX
- 头文件：ESP_WIFI_EX.h

### I2C（id=490, v0.0.3）块 6 个

- 类型清单：`ksoftiic_init` `ksoftiic_read` `ksoftiic_restart` `ksoftiic_start` `ksoftiic_stop` `ksoftiic_write`
- 分类：I2C
- 头文件：asr_softiic.h

### 串口模块（id=306, v0.0.4）块 2 个

- 类型清单：`asr_jq8900_cmd` `asr_jq8900_init`
- 分类：串口模块

### ST7789（id=540, v0.0.3）块 23 个

- 类型清单：`set_direction_n` `st7789_80_init` `st7789_clear` `st7789_color` `st7789_color_block` `st7789_drawcircle` `st7789_drawline` `st7789_drawpoint` `st7789_drawrect` `st7789_print` `st7789_roundrect` `st7789_set_direction` `st7789_set_rgb` `st7789_setbgmode` `st7789_setcursor` `st7789_settextcolor` `st7789_settextsize` `st7789_setwrap` `st7789_showfont` `st7789_showpicture` `st7789_showqrcode` `st7789_soft_init` `st7789_triangle`
- 分类：ST7789
- 头文件：twen_gfx.h twen_font.h ASPPRO_ST7789.h

### WS2812__A（id=431, v0.0.8）块 14 个

- 类型清单：`asr_ws2812_a_pixel_clear` `asr_ws2812_a_pixel_init` `asr_ws2812_a_pixel_set_all_color` `asr_ws2812_a_pixel_set_all_color2` `asr_ws2812_a_pixel_set_color` `asr_ws2812_a_pixel_set_color2` `asr_ws2812_a_pixel_show` `asr_ws2812_a_rainbow` `asr_ws2812_a_rainbow2` `asr_ws2812_a_rainbow3` `asr_ws2812_a_rainbowcycle` `asr_ws2812_a_rainbowcycle2` `asr_ws2812_a_rainbowcycle3` `asr_ws2812_a_setbrightness`
- 分类：WS2812__A

### DS1302实时时钟（id=488, v0.0.1）块 5 个

- 类型清单：`ds1302_init` `ds1302_read_rtc` `ds1302_set_rtc` `ds1302_set_rtc_t` `read_time`
- 分类：DS1302实时时钟
- 头文件：asr_ds1302.h

### freertos库（id=371, v0.0.2）块 39 个

- 类型清单：`asr_freertos_critical` `asr_freertos_pvportmalloc` `asr_freertos_taskfun` `asr_freertos_uxsemaphoregetcount` `asr_freertos_vportfree` `asr_freertos_vportmaxdelay` `asr_freertos_vtaskcreate` `asr_freertos_vtaskcreate2` `asr_freertos_vtaskdelete` `asr_freertos_vtaskdelete2` `asr_freertos_vtaskresume` `asr_freertos_vtaskresumefromisr` `asr_freertos_vtasksuspend` `asr_freertos_xeventgroupclearbits` `asr_freertos_xeventgroupclearbitsfromisr` `asr_freertos_xeventgroupcreate` `asr_freertos_xeventgroupgetbits` `asr_freertos_xeventgroupgetbitsfromisr` `asr_freertos_xeventgroupsetbits` `asr_freertos_xeventgroupsetbitsfromisr` `asr_freertos_xeventgroupwaitbits` `asr_freertos_xqueuecreate` `asr_freertos_xqueuereceive` `asr_freertos_xqueuesend` `asr_freertos_xqueuesendfromisr` `asr_freertos_xsemaphorecreatebinary` `asr_freertos_xsemaphorecreatecounting` `asr_freertos_xsemaphorecreatemutex` `asr_freertos_xsemaphorecreaterecursivemutex` `asr_freertos_xsemaphoregive` `asr_freertos_xsemaphoregivefromisr` `asr_freertos_xsemaphoregiverecursiv` `asr_freertos_xsemaphoretake` `asr_freertos_xsemaphoretakefromisr` `asr_freertos_xsemaphoretakerecursive` `asr_freertos_xtimercb` `asr_freertos_xtimercreate` `asr_freertos_xtimerstart` `asr_freertos_xtimerstop`
- 分类：freertos库

### 小工具集（32）（id=626, v0.0.1）块 19 个

- 类型清单：`wt_includ_6` `wt_include_1` `wt_include_2` `wt_jiegouti_1` `wt_minglin` `wt_minglinc` `wt_return` `wt_uintwei_bxie` `wt_uintwei_du` `wt_uintwei_xie` `wt_wanneng` `wt_wanneng1` `wt_wanneng2` `wt_zhushi_1` `wt_zhushi_2` `wt_zijia_a` `wt_zijia_b` `wt_zijia_c` `wt_zijia_d`
- 分类：小工具集（32）

### 同步舵机（延时控制）（id=725, v0.0.2）块 2 个

- 类型清单：`1` `222`
- 分类：同步舵机（延时控制）

### 16位以上收发(串口或无线可用)mcu32（id=537, v0.0.1）块 7 个

- 类型清单：`shou_fa_fa32` `shou_fa_fas32` `shou_fa_init32` `shou_fa_jieshou32` `shou_fa_num32` `shou_fa_shou32` `shou_fa_shuoming32`
- 分类：16位以上收发(串口或无线可用)mcu32

### [MIDI]无源蜂咛器（id=457, v0.01）块 10 个

- 类型清单：`midi_beat0` `midi_beat1` `midi_demo_0` `midi_demo_1` `midi_demo_2` `midi_demo_3` `midi_demo_4` `midi_diy` `midi_init` `midi_play`
- 分类：[MIDI]无源蜂咛器
- 头文件：MIDI.h

### 好搭智眼（id=366, v0.0.4）块 10 个

- 类型清单：`haodaai_20classes` `haodaai_begin` `haodaai_card` `haodaai_getlabel` `haodaai_getqrcodevalue` `haodaai_getresult` `haodaai_set_algorithm` `haodaai_set_param_blob` `haodaai_set_param_color` `haodaai_set_param_num`
- 分类：好搭智眼
- 头文件：asr_haodaAI.h

### 端口电平转16进制计算（id=547, v0.02）块 1 个

- 类型清单：`jishuan_kuang02`
- 分类：端口电平转16进制计算

### 1602液晶屏（id=493, v0.0.2）块 12 个

- 类型清单：`asr_liquidcrystal_backlight` `asr_liquidcrystal_begin` `asr_liquidcrystal_blink_off` `asr_liquidcrystal_blink_on` `asr_liquidcrystal_clear` `asr_liquidcrystal_cursor_off` `asr_liquidcrystal_cursor_on` `asr_liquidcrystal_display` `asr_liquidcrystal_nobacklight` `asr_liquidcrystal_nodisplay` `asr_liquidcrystal_printstr` `asr_liquidcrystal_setcursor`
- 分类：1602液晶屏
- 头文件：ASR_LiquidCrystal.h

### W25QXX（id=591, v0.0.1）块 10 个

- 类型清单：`id_control` `id_read` `w25q_soft_init` `w25qx_eraseblock` `w25qx_erasechip` `w25qx_erasesector` `w25qx_powerdown` `w25qx_read` `w25qx_write` `wakeup`
- 分类：W25QXX
- 头文件：W25Qxx.h asr_softspi.h

### DNN类别（id=418, v0.0.2）块 1 个

- 类型清单：`asr_dnn`
- 分类：DNN类别

### LED库（id=338, v0.0.5）块 5 个

- 类型清单：`asrpro_isa_led_large` `asrpro_isa_led_medium` `asrpro_isa_led_off` `asrpro_isa_led_on` `asrpro_isa_led_small`
- 分类：LED库

### HC595控制（id=352, v0.0.3）块 2 个

- 类型清单：`asr_hc595_init` `asr_hc595_send`
- 分类：HC595控制
- 头文件：asr_hc595.h

### ST7789（id=387, v0.0.1）块 21 个

- 类型清单：`asr_st7789_clear` `asr_st7789_color` `asr_st7789_color_block` `asr_st7789_drawcircle` `asr_st7789_drawline` `asr_st7789_drawpoint` `asr_st7789_drawrect` `asr_st7789_print` `asr_st7789_rgb_gbr_order` `asr_st7789_roundrect` `asr_st7789_set_direction` `asr_st7789_setbgmode` `asr_st7789_setcursor` `asr_st7789_settextcolor` `asr_st7789_settextsize` `asr_st7789_setwrap` `asr_st7789_show_qrcode` `asr_st7789_showfont` `asr_st7789_showpicture` `asr_st7789_soft_init` `asr_st7789_triangle`
- 分类：ST7789
- 头文件：asr_st7789.h

### ASR_RC522（id=642, v0.0.1）块 10 个

- 类型清单：`rc522_init` `rc522_pcd_anticoll` `rc522_pcd_auth_state` `rc522_pcd_bak_value` `rc522_pcd_code` `rc522_pcd_read` `rc522_pcd_request` `rc522_pcd_select` `rc522_pcd_value` `rc522_pcd_write`
- 分类：ASR_RC522
- 头文件：ASR_RC522.h asr_softspi.h

### NRF24L01（id=564, v0.0.1）块 16 个

- 类型清单：`nrf24l01_radio_rx_add` `nrf24l01_radio_rx_ch` `nrf24l01_radio_rx_name` `nrf24l01_radio_rx_nbyte` `nrf24l01_radio_rx_num` `nrf24l01_radio_rx_read` `nrf24l01_radio_rx_setup` `nrf24l01_radio_rx_str` `nrf24l01_radio_softspi_init` `nrf24l01_radio_tx_add` `nrf24l01_radio_tx_ch` `nrf24l01_radio_tx_name` `nrf24l01_radio_tx_nbyte` `nrf24l01_radio_tx_num` `nrf24l01_radio_tx_setup` `nrf24l01_radio_tx_str`
- 分类：NRF24L01
- 头文件：asr_NRF24L01.h

### TW-TTS语音合成模块（id=808, v0.01）块 12 个

- 类型清单：`tts_action` `tts_alert` `tts_init` `tts_msg` `tts_play` `tts_play_num` `tts_querystate` `tts_ring` `tts_speed` `tts_state` `tts_tone` `tts_volume`
- 分类：语音合成
- 头文件：TW_TTS.h

### 语音合成（id=627, v0.01）块 10 个

- 类型清单：`tts_action` `tts_alert` `tts_init` `tts_msg` `tts_play` `tts_play_num` `tts_ring` `tts_speed` `tts_tone` `tts_volume`
- 分类：语音合成
- 头文件：tts_asr.h

### 且歌的LED（id=341, v0.0.1）块 1 个

- 类型清单：`asrpro_qiege_led`
- 分类：且歌的LED

### 1602液晶屏（id=546, v0.0.1）块 18 个

- 类型清单：`liquidcrysta_clear_v103` `liquidcrysta_init_v103` `liquidcrysta_show_char_v103` `liquidcrysta_show_float_v103` `liquidcrysta_show_num_v103` `liquidcrysta_show_string_v103` `v103_liquidcrystal_backlight` `v103_liquidcrystal_begin` `v103_liquidcrystal_blink_off` `v103_liquidcrystal_blink_on` `v103_liquidcrystal_clear` `v103_liquidcrystal_cursor_off` `v103_liquidcrystal_cursor_on` `v103_liquidcrystal_display` `v103_liquidcrystal_nobacklight` `v103_liquidcrystal_nodisplay` `v103_liquidcrystal_printstr` `v103_liquidcrystal_setcursor`
- 分类：1602液晶屏
- 头文件：asr_lcd1602_IIC.h asr_lcd1602.h

### 拼图加速器（id=587, v1.3.1）块 16 个

- 类型清单：`lb_fma_math_array_get` `lb_fma_math_array_set` `lb_fma_math_define_chinese` `lb_fma_math_out_t_v_o` `lb_fma_math_t_v_o_in` `lb_fma_math_var_chinese` `lb_fma_math_var_create_chinese` `lb_mfb_countdown_do` `lb_mfb_countdown_get` `lb_mfb_countdown_set` `lb_mfc_superstring_geta` `lb_mfc_superstring_init` `lb_mfc_superstring_qa` `lb_mfc_superstring_savea` `lb_prg_ctrii_count_box` `lbmfa_luoji_x_to_y`
- 分类：拼图加速器

### GC9A01A（id=478, v0.0.1）块 21 个

- 类型清单：`gc9a01a_clear` `gc9a01a_color` `gc9a01a_color_block` `gc9a01a_drawcircle` `gc9a01a_drawline` `gc9a01a_drawpoint` `gc9a01a_drawrect` `gc9a01a_print` `gc9a01a_rgb_gbr_order` `gc9a01a_roundrect` `gc9a01a_set_direction` `gc9a01a_setbgmode` `gc9a01a_setcursor` `gc9a01a_settextcolor` `gc9a01a_settextsize` `gc9a01a_setwrap` `gc9a01a_show_qrcode` `gc9a01a_showfont` `gc9a01a_showpicture` `gc9a01a_soft_init` `gc9a01a_triangle`
- 分类：GC9A01A
- 头文件：twen_gfx.h twen_font.h QRCode.h GC9A01A.h

### 播音（id=660, v0.0.3）块 5 个

- 类型清单：`bo_shen` `bo_shen2` `bo_shen3` `bo_shen5` `bo_shen_int`
- 分类：播音

### ASR_TM1638（id=351, v0.0.4）块 12 个

- 类型清单：`asr_digitnums` `asr_inout_onoff` `asr_math_number_bit` `asr_tm1638_board_begin` `asr_tm1638_board_clear` `asr_tm1638_board_display_bit` `asr_tm1638_board_display_float` `asr_tm1638_board_display_num` `asr_tm1638_board_display_time` `asr_tm1638_board_read_key` `asr_tm1638_board_set_brightness` `asr_tm1638_board_write_all_led`
- 分类：ASR_TM1638
- 头文件：ASR_TM1638_BOARD.h ASR_TM1638.h

### 数码管直驱库（id=501, v0.0.2）块 7 个

- 类型清单：`display_xiaoshu` `shumaguan_clear` `shumaguan_dian` `shumaguan_displaybit` `shumaguan_displayzhengshu` `shumaguan_init` `shumaguan_shaomiao`
- 分类：数码管直驱库
- 头文件：asr_shumaguan.h

### 万能函数和寄存器（id=633, v0.0.1）块 14 个

- 类型清单：`bianliang32_tyes` `bianliang_tyes` `enuminits` `enumtbianliang` `hongdingyi` `structbianliang` `structinits` `structyes` `unioninits` `wnnhs` `wnnhsr` `wnnhsrbak` `wnnhsrun` `yiweicc`
- 分类：万能函数和寄存器

### EC11编码器扫描库(32位)（id=608, v0.1.4）块 3 个

- 类型清单：`tw32_ec11_jisuan` `tw32_ec11_kuaiman` `tw32_ec11_shezhi`
- 分类：EC11编码器扫描库(32位)
- 头文件：TW32_EC11.h

### HC595控制（id=511, v0.0.2）块 6 个

- 类型清单：`asr__hc595_send_x_y` `asr_hc595_qingchu_` `asr_hc595_sendarr_` `asr_hc595_sendbit_` `asr_hc595_sendbyte_` `asr_hc595init_`
- 分类：HC595控制
- 头文件：asr_ch595.h

### ASRPRO语音合成（id=784, v0.0.3）块 1 个

- 类型清单：`asrpro_yuyinhecheng`
- 分类：ASRPRO语音合成 / ASRPRO工具
- 头文件：asr_tts.h

### 超声波（id=658, v0.0.2）块 1 个

- 类型清单：`csb`
- 分类：超声波
- 头文件：C51_lcd12864.h

### LED亮度库（id=339, v0.0.2）块 3 个

- 类型清单：`asrpro_hsd_led_gao` `asrpro_hsd_led_wei` `asrpro_hsd_led_zhong`
- 分类：LED亮度库

### MAX_7219_级联_全能版（id=639, v6.6.6）块 7 个

- 类型清单：`pins_digital` `stc_init_7219` `stc_jilian_yinjiao` `stc_liang_du` `stc_qing_chu_shan` `stc_quankai_quanguan` `stc_xianshi_shuju`
- 分类：MAX_7219_级联_全能版
- 头文件：MAX_7219EWG.h

### 打开LED（id=482, v0.0.1）块 1 个

- 类型清单：`zd`
- 分类：打开LED

###   位运算（id=613, v0.0.3）块 8 个

- 类型清单：`add_ope` `add_wise` `and_ope` `and_wise` `or_ope` `or_wise` `sub_ope` `sub_wise`
- 分类：  位运算

### smarthome（id=578, v0.0.2）块 1 个

- 类型清单：`smarthome`
- 分类：smarthome
- 头文件：content.h smartHome.h

### [WS2812]333（id=584, v0.01）块 1 个

- 类型清单：`ws2812_demo_33`
- 分类：[WS2812]333

### 播放串口语音（id=783, v0.0.1）块 2 个

- 类型清单：`customserialvoice1` `init_serial_voice`
- 分类：播放串口语音 / 串口语音播放

### My_IR（id=512, v0.0.2）块 8 个

- 类型清单：`irsendrev_available` `irsendrev_recv` `irsendrev_recv_addr` `irsendrev_recv_begin` `irsendrev_recv_callback` `irsendrev_send_begin` `irsendrev_send_nec` `irsendrev_send_raw`
- 分类：My_IR
- 头文件：My_IR.h

### 进制转换twen版（id=582, v0.0.2）块 4 个

- 类型清单：`ascii_to_bcd` `bcd_to_ascii` `bcd_to_dec` `dec_to_bcd`
- 分类：进制转换twen版

### 字符串自用库（id=716, v0.0.4）块 6 个

- 类型清单：`freecharpoint` `insertnull` `inttocharpoint` `isstringequals` `newglobalcharpointtypevalue` `newlocalcharpointtypevalue`
- 分类：字符串自用库

### TW32_NTC查表计算库（id=606, v0.0.6）块 3 个

- 类型清单：`tw32__lvbo` `tw32_chabiao` `tw32_erweibiao`
- 分类：TW32_NTC查表计算库
- 头文件：TW32_chabiao.h

### 射频模块收发库（id=609, v0.0.1）块 18 个

- 类型清单：`rf_receive_init` `rf_receive_pin_available` `rf_receive_pin_disable` `rf_receive_pin_enable` `rf_receive_pin_received_bit_length` `rf_receive_pin_received_delay` `rf_receive_pin_received_protocol` `rf_receive_pin_received_rawdata` `rf_receive_pin_received_value` `rf_receive_pin_reset_available` `rf_receive_pin_set_receive_tolerance` `rf_transmit_init` `rf_transmit_pin_send_1527` `rf_transmit_pin_send_2262` `rf_transmit_pin_send_dooya` `rf_transmit_pin_send_dooya_cmd` `rf_transmit_pin_send_dooya_control` `rf_transmit_pin_send_dooya_match_code`
- 分类：射频模块收发库
- 头文件：433M&315M.h

### 程序转向控制（id=617, v0.01）块 5 个

- 类型清单：`break` `goto_mark` `goto_pro` `return_0` `return_1`
- 分类：程序转向控制

### 自学习语音（id=730, v1.0.0）块 1 个

- 类型清单：`zixuexi`
- 分类：自学习语音 / 自学习库

### 宏定义（id=623, v0.0.3）块 3 个

- 类型清单：`define_char` `define_name` `define_name2`
- 分类：宏定义

### [ASRPRO拓展板]工程分享（id=487, v0.01）块 3 个

- 类型清单：`asr_demo` `asr_img` `asr_pcb`
- 分类：[ASRPRO拓展板]工程分享

### MIDI（id=731, v0.0.1）块 3 个

- 类型清单：`hardware_midi_send` `hardware_midi_send_percussion` `hardware_midi_set_ins_type`
- 分类：MIDI
- 头文件：hdmidi.h

### 字符串自用库（id=652, v0.0.3）块 6 个

- 类型清单：`freecharpoint` `insertnull` `inttocharpoint` `isstringequals` `newglobalcharpointtypevalue` `newlocalcharpointtypevalue`
- 分类：字符串自用库

### 软件IIC（id=650, v0.04）块 6 个

- 类型清单：`ksoftiic_init` `ksoftiic_read` `ksoftiic_restart` `ksoftiic_start` `ksoftiic_stop` `ksoftiic_write`
- 分类：软件IIC

### NTC温度传感器（id=618, v0.01）块 4 个

- 类型清单：`ntcxx_init` `readfahrenheit` `readkelvin` `readtemper`
- 分类：NTC温度传感器
- 头文件：asr_NTC.h

### 好搭智眼Pro（id=790, v0.0.1）块 28 个

- 类型清单：`haodaaipro_card_recognizer_enum` `haodaaipro_card_recognizer_get` `haodaaipro_classifier_enum` `haodaaipro_classifier_get` `haodaaipro_color_recognizer_enum` `haodaaipro_color_recognizer_get` `haodaaipro_color_recognizer_set` `haodaaipro_color_recognizer_set_num` `haodaaipro_custom_get` `haodaaipro_face_recognizer_get` `haodaaipro_face_recognizer_set` `haodaaipro_find_apriltags_get` `haodaaipro_find_blobs_get` `haodaaipro_find_blobs_set` `haodaaipro_find_blobs_set_num` `haodaaipro_find_qrcode_get` `haodaaipro_find_sport_get` `haodaaipro_get_result` `haodaaipro_get_result_num` `haodaaipro_hand_keys_detection_get` `haodaaipro_init_soft_iic` `haodaaipro_line_tracking_get` `haodaaipro_ocr_get` `haodaaipro_pose_detection_get` `haodaaipro_self_learning_get` `haodaaipro_visionbegin` `haodaaipro_waitdevicereadyok` `variables_get`
- 分类：好搭智眼Pro
- 头文件：asr_haodaAIPro.h

### BMP280（ASR版）（id=636, v0.0.2）块 1 个

- 类型清单：`bmp280_begin`
- 分类：BMP280（ASR版）
- 头文件：asr_bmp280.h

### DNN类别（ASREASY专用）（id=782, v0.0.1）块 1 个

- 类型清单：`asr_dnn_asreasy`
- 分类：DNN类别（ASREASY专用）

### ILI9341（id=989, v0.0.3）块 22 个

- 类型清单：`ili9341_clear` `ili9341_color` `ili9341_color_block` `ili9341_drawcircle` `ili9341_drawline` `ili9341_drawpoint` `ili9341_drawrect` `ili9341_print` `ili9341_roundrect` `ili9341_set_direction` `ili9341_set_direction_n` `ili9341_set_rgb` `ili9341_setbgmode` `ili9341_setcursor` `ili9341_settextcolor` `ili9341_settextsize` `ili9341_setwrap` `ili9341_showfont` `ili9341_showpicture` `ili9341_showqrcode` `ili9341_soft_init` `ili9341_triangle`
- 分类：ILI9341
- 头文件：twen_gfx.h twen_font.h asr_ili9341.h

