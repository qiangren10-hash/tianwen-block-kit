# 43 - ASRPRO 官方库块明细（field/下拉取值/C代码映射）

> 逆向自官网块定义/生成器 JS（ASRPRO 适用官方库全量）。
> 生成库块前查本篇拿 field 名和下拉取值；C 代码列是软件编译时该块生成的真实代码。
> 原始 JS 存 tools/official-libs-js/<库id>/，需要更细节直接读文件。

## 舵机（id=154, v0.0.3, 适用: twen_asr/asr_pro）— 1 块

### `servo_write`

- 显示：设置舵机 角度为（0~180°）
- 值输入：`ioinput`, `num`
- 自动包含：#include "myLib/asr_servo.h" Servo servo_
- setup 注入：servo_
- 生成代码：`include_asr_servo#include "myLib/asr_servo.h"var_declare_servo_Servo servo_servo_attach_servo_.attach();servo_.write();`

## WS2812（id=137, v0.0.8, 适用: twen_asr/asr_pro）— 12 块

### `asr_ws2812_pixel_clear`

- 显示：RGB清除在
- 值输入：`port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_clear();`

### `asr_ws2812_pixel_init`

- 显示：初始化RGB共 个在
- 值输入：`num_leds`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_init();`

### `asr_ws2812_pixel_set_all_color`

- 显示：全部RGB写入 亮度 (0~255) 在
- 值输入：`light`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.setBrightness();ASR_WS2812_.pixel_set_all_color(,,);`

### `asr_ws2812_pixel_set_all_color2`

- 显示：全部RGB写入 (0~255) R G B 在
- 值输入：`R`, `G`, `B`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_set_all_color(,,);`

### `asr_ws2812_pixel_set_color`

- 显示：第 个RGB写入 亮度 (0~255) 在
- 值输入：`num`, `light`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.setBrightness();ASR_WS2812_.pixel_set_color(,,,);`

### `asr_ws2812_pixel_set_color2`

- 显示：第 个RGB写入 (0~255) R G B 在
- 值输入：`num`, `R`, `G`, `B`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_set_color(,,,);`

### `asr_ws2812_pixel_set_color2_range`

- 显示：第 个到第 个RGB写入 (0~255) R G B 在
- 值输入：`num`, `num2`, `R`, `G`, `B`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();for (uint pixel_num =; pixel_num <=; pixel_num++) {ASR_WS2812_.pixel_set_color(pixel_num,,,);}`

### `asr_ws2812_pixel_set_color_range`

- 显示：第 个到第 个RGB写入 亮度 (0~255) 在
- 值输入：`num`, `num2`, `light`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.setBrightness();for (uint pixel_num =; pixel_num <=; pixel_num++) {ASR_WS2812_.pixel_set_colo`

### `asr_ws2812_pixel_show`

- 显示：RGB显示在
- 值输入：`port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_show();`

### `asr_ws2812_rainbow`

- 显示：RGB彩虹循环呼吸效果间隔 毫秒 在
- 值输入：`wait`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbowCycle();`

### `asr_ws2812_rainbowcycle`

- 显示：RGB流光溢彩效果间隔 毫秒 在
- 值输入：`wait`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbow();`

### `asr_ws2812_setbrightness`

- 显示：RGB设置亮度 亮度 (0~255) 在
- 值输入：`light`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.setBrightness();`

## DHTxx（id=146, v0.0.6, 适用: twen_asr/asr_pro）— 3 块

### `asr_dhtxx_init`

- 显示：DHTXX初始化类型 在
- 值输入：`PIN`
- 下拉 `type` 取值：DHT11=DHT11；DHT21=DHT21；DHT22=DHT22
- 自动包含：#include "myLib/asr_dhtxx.h" DHTxx asr_dht_
- 生成代码：`include_ASR_DHTxx#include "myLib/asr_dhtxx.h"declare_ASR_DHTxxDHTxx asr_dht_(,);asr_dht_.init();`

### `asr_dhtxx_readhumidity`

- 显示：DHTXX读取湿度在
- 值输入：`PIN`
- 自动包含：#include "myLib/asr_dhtxx.h"
- 生成代码：`include_ASR_DHTxx#include "myLib/asr_dhtxx.h"asr_dht_.readHumidity()`

### `asr_dhtxx_readtemperature`

- 显示：DHTXX读取温度 在
- 值输入：`PIN`
- 下拉 `Scale` 取值：℃=0；℉=1
- 自动包含：#include "myLib/asr_dhtxx.h"
- 生成代码：`include_ASR_DHTxx#include "myLib/asr_dhtxx.h"asr_dht_.read_temperature()`

## 播放语音ID（id=433, v0.0.1, 适用: twen_asr/asr_pro）— 2 块

### `play_audio`

- 显示：播放语音 ID
- 值输入：`arg1`
- 自动包含：#include "myLib/asr_event.h"
- 生成代码：`include_mylib_asr_event#include "myLib/asr_event.h"play_audio();`

### `play_audio_int`

- 显示：初始化 语音播放ID块
- 自动包含：#include "myLib/asr_event.h"
- 生成代码：`include_mylib_asr_event#include "myLib/asr_event.h"`

## ASR简易库（id=157, v0.0.7, 适用: twen_asr/asr_pro）— 14 块

### `baudrate`

- 下拉 `baud` 取值：9600=9600；1200=1200；2400=24000；4800=4800；14400=14400；19200=19200；28800=28800；38400=38400；57600=57600；115200=115200

### `hz_select`

- 下拉 `hz` 取值：50=50；10=10；100=100；1K=1000；10K=10000；100K=100000；1M=1000000

### `pulse_state`

- 下拉 `state` 取值：高脉冲=1；低脉冲=0

### `simpleasr_exit`

- 显示：退出语音
- 生成代码：`//{playid:10002,voice:}`

### `simpleasr_main_io`

- 显示：添加命令词 语音回复词 引脚 为
- 值输入：`ioinput`, `state`
- 自动包含：#include "myLib/asr_simple_lib.h"
- 生成代码：`include_asr_simple_lib#include "myLib/asr_simple_lib.h"//{ID:NULL,keyword:"命令词",ASR:"",ASRTO:""}if(snid == NULL){asr_simple_digital_write(,);}`

### `simpleasr_main_pulse`

- 显示：添加命令词 语音回复词 引脚 为 毫秒
- 值输入：`ioinput`, `state`, `time`
- 自动包含：#include "myLib/asr_simple_lib.h"
- setup 注入：asr_simple_timer_init();
- 生成代码：`include_asr_simple_lib#include "myLib/asr_simple_lib.h"asr_simple_timer_initasr_simple_timer_init();//{ID:NULL,keyword:"命令词",ASR:"",ASRTO:""}if(snid == NULL){asr_simple_pulse(,,);}`

### `simpleasr_main_pwm`

- 显示：添加命令词 语音回复词 引脚 PWM 频率 占空比%
- 值输入：`ioinput`, `hz`, `percent`
- 自动包含：#include "myLib/asr_simple_lib.h"
- 生成代码：`include_asr_simple_lib#include "myLib/asr_simple_lib.h"//{ID:NULL,keyword:"命令词",ASR:"",ASRTO:""}if(snid == NULL){asr_simple_set_pwm(,,);}`

### `simpleasr_main_serial`

- 显示：添加命令词 语音回复词   波特率 输出方式 串口输出
- 值输入：`baud`
- 下拉 `serial_select` 取值：Serial=Serial；Serial1=Serial1
- 下拉 `mode` 取值：16进制=HEX；字符=String
- 自动包含：#include "myLib/asr_simple_lib.h"
- 生成代码：`include_asr_simple_lib#include "myLib/asr_simple_lib.h"setup_serial_.begin();String.println("");.write(0x);if(snid == NULL){}//{ID:NULL,keyword:"命令词",ASR:"",ASRTO:""}`

### `simpleasr_main_softserial`

- 显示：添加命令词 语音回复词 软串口 RX# TX# 波特率
- 值输入：`NUM`, `RX`, `TX`, `baud`
- 下拉 `mode` 取值：16进制=HEX；字符=String
- 自动包含：#include "myLib/asr_simple_lib.h" SoftwareSerial 
- 生成代码：`mySerialinclude_asr_simple_lib#include "myLib/asr_simple_lib.h"var_SoftwareSerial(,);setup_serial_.begin();String.println("");.write((uint8_t)0x);if(snid == NULL){}//{ID:NULL,keywo`

### `simpleasr_pins_digital`

- 下拉 `PIN` 取值：P0_0=0；P0_1=1；P0_2=2；P0_3=3；P0_4=4；P0_5=5；P0_6=6；P0_7=7；P1_0=8；P1_1=9；P1_2=10；P1_3=11；P1_4=12；P1_5=13；P1_6=14；P1_7=15；P2_0=16；P2_1=17；P2_2=18；P2_3=19；P2_4=20；P2_5=21；P2_6=22；P2_7=23；P3_0=24；P3_1=25

### `simpleasr_pins_pwm`

- 下拉 `PIN` 取值：P0_0(PWM0)=0；P0_1(PWM1)=1；P0_2(PWM2)=2；P0_3(PWM3)=3；P0_4(PWM4)=4；P0_7(PWM3)=7；P1_0(PWM4)=8；P1_1(PWM0)=9；P1_2(PWM1)=10；P1_3(PWM2)=11；P1_4(PWM3)=12；P1_5(PWM4)=13；P1_6(WPM5)=14

### `simpleasr_setup`

- 显示：播报音设置 音量 语速
- 下拉 `NAME` 取值：小蝶-清新女声=小蝶-清新女声；云儿-温柔女声=云儿-温柔女声；橙子-甜美客服=橙子-甜美客服；娇娇-邻家女声=娇娇-邻家女声；小美-娇美女声=小美-娇美女声；阿栋-浑厚男声=阿栋-浑厚男声；阿文-温和男声=阿文-温和男声；程程-标准男童=程程-标准男童；可可-欢快女童=可可-欢快女童；小萌-可爱女童=小萌-可爱女童
- 下拉 `vol` 取值：10=10；2=2；4=4；6=6；8=8；12=12；14=14；16=16；18=18；20=20
- 下拉 `speed` 取值：10=10；2=2；4=4；6=6；8=8；12=12；14=14；16=16；18=18；20=20
- 自动包含：//{ID:250,keyword:"命令词",ASR:"最大音量",ASRTO:"音量调整到最大"} //{ID:251,keyword:"命令词",ASR:"中等音量",ASRTO:"音量调整到中等"}
- 生成代码：`volmax//{ID:250,keyword:"命令词",ASR:"最大音量",ASRTO:"音量调整到最大"}volmed//{ID:251,keyword:"命令词",ASR:"中等音量",ASRTO:"音量调整到中等"}volmin//{ID:252,keyword:"命令词",ASR:"最小音量",ASRTO:"音量调整到最小"}//{speak:`

### `simpleasr_wakeup`

- 显示：添加唤醒词 语音回复词
- 生成代码：`//{ID:NULL,keyword:"唤醒词",ASR:"",ASRTO:""}`

### `simpleasr_welcom`

- 显示：添加欢迎词
- 生成代码：`//{playid:10001,voice:}`

## SSD1306（id=255, v0.0.8, 适用: twen_asr/asr_pro）— 21 块

### `ssd1306_clear`

- 显示：SSD1306清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.clear();`

### `ssd1306_color`

- 下拉 `color` 取值：亮=1；灭=0
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"`

### `ssd1306_display`

- 显示：SSD1306更新显示
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.display();`

### `ssd1306_drawcircle`

- 显示：SSD1306绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306._circle(,,,);`

### `ssd1306_drawline`

- 显示：SSD1306画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.draw_line(,,,,);`

### `ssd1306_drawpoint`

- 显示：SSD1306画点坐标 X Y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.draw_point(,,);`

### `ssd1306_drawrect`

- 显示：SSD1306绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306._rectangle(,,,,);`

### `ssd1306_hardiic_scl`

- 下拉 `sclpin` 取值：P3_0(IIC0_SCL/UART1_TX)=24

### `ssd1306_hardiic_sda`

- 下拉 `sdapin` 取值：P3_1(IIC0_SDA/UART1_RX)=25

### `ssd1306_init`

- 显示：SSD1306初始化（模拟IIC） 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `addr`
- 自动包含：#define  #include "myLib/asr_ssd1306.h"
- 生成代码：`define_ASC2_12#defineASC2_12include_ssd1306#include "myLib/asr_ssd1306.h"include_ssd1306_classSSD1306 ssd1306(,,,);ssd1306.begin();`

### `ssd1306_init_hardiic`

- 显示：SSD1306初始化（硬件IIC） 宽度 高度 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `addr`
- 自动包含：#define  #include "myLib/asr_ssd1306.h"
- 生成代码：`define_ASC2_12#defineASC2_12include_ssd1306#include "myLib/asr_ssd1306.h"include_ssd1306_classSSD1306 ssd1306(,);ssd1306.begin();//SCL(PA3) SDA(PA2)`

### `ssd1306_print`

- 显示：SSD1306打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.();`

### `ssd1306_roundrect`

- 显示：SSD1306绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306._round_rect(,,,,,);`

### `ssd1306_set_direction`

- 显示：SSD1306设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.set_direction();`

### `ssd1306_set_text_color`

- 显示：SSD1306设置打印状态
- 值输入：`color`
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.set_text_color(,);`

### `ssd1306_setcursor`

- 显示：SSD1306设置光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.set_cursor(,);`

### `ssd1306_settextsize`

- 显示：SSD1306设置打印字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define  #include "myLib/asr_ssd1306.h"
- 生成代码：`define_ASC2_#defineASC2_include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.set_text_size();`

### `ssd1306_setwrap`

- 显示：SSD1306打印自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.set_text_wrap();`

### `ssd1306_showfont`

- 显示：SSD1306显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.draw_hanzi_();`

### `ssd1306_showpicture`

- 显示：SSD1306显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306.show_picture(,,,,);`

### `ssd1306_triangle`

- 显示：SSD1306绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_ssd1306.h"
- 生成代码：`include_ssd1306#include "myLib/asr_ssd1306.h"ssd1306._triangle(,,,,,,);`

## 32位小工具（id=309, v0.0.3, 适用: twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v208/ch57x）— 12 块

### `asr_pinmode`

- 显示：ASR定义 到引脚 设置引脚模式 复用功能为
- 值输入：`PIN`
- 下拉 `GPIO_Mode_Out_PP` 取值：输入=input；输出=output
- 下拉 `setPinFun` 取值：FIRST_FUNCTION=FIRST_FUNCTION；SECOND_FUNCTION=SECOND_FUNCTION；THIRD_FUNCTION=THIRD_FUNCTION；FORTH_FUNCTION=FORTH_FUNCTION
- 生成代码：`var_declare_`

### `ch32_swd`

- 显示：关闭CH32_SWD功能(放在初始化)启用PA14,PA13

### `ch32_wfi`

- 显示：CH32休眠

### `ch573_pinmode`

- 显示：CH573定义 到引脚 设置引脚模式
- 值输入：`PIN`
- 下拉 `GPIO_Mode_Out_PP` 取值：浮空输入=GPIO_ModeIN_Floating；下拉输入=GPIO_ModeIN_PD；上拉输入=GPIO_ModeIN_PU；推挽输出5ma=GPIO_ModeOut_PP_5mA；推挽输出20ma=GPIO_ModeOut_PP_20mA
- 生成代码：`var_declare_`

### `hqzijia`

- 下拉 `NAME` 取值：++=++；--=--

### `qhzj`

- 下拉 `NAME` 取值：++=++；--=--

### `wei32_digitalread`

- 显示：读端口

### `wei32_digitalwrite`

- 显示：写端口   =   电平(1高0低)
- 值输入：`num`

### `wei32_pinmode`

- 显示：CH32,TWEN32定义 到引脚 设置引脚模式
- 值输入：`PIN`
- 下拉 `GPIO_Mode_Out_PP` 取值：模拟输入= GPIO_Mode_AIN；浮空输入= GPIO_Mode_IN_FLOATING；下拉输入= GPIO_Mode_IPD；上拉输入= GPIO_Mode_IPU；通用推挽输出= GPIO_Mode_Out_PP；通用开漏输出= GPIO_Mode_Out_DD；复用推挽输出= GPIO_Mode_AF_PP；复用开漏输出= GPIO_Mode_AF_OD
- 生成代码：`var_declare_`

### `wei32_quwei`

- 显示：取 的第 位
- 值输入：`SHU`, `WEI`

### `zijia`

- 下拉 `i` 取值：++=++；--=--

### `zj`

- 显示：+=
- 值输入：`NAME`
- 生成代码：`+=`

## 无线遥控（id=156, v0.1.4, 适用: twen_asr/asr_pro）— 6 块

### `bluerf_1527_send`

- 显示：无线发送-1527 地址(20位) 数据(4位)
- 值输入：`arg1`, `arg2`
- 生成代码：`my_rf1527.send(,);`

### `bluerf_2262_send`

- 显示：无线发送-2262 数据(12位三态)
- 值输入：`arg1`
- 生成代码：`my_rf2262.sendTriState();`

### `bluerf_dooya_cmd`

- 显示：无线遥控杜亚电机
- 下拉 `cmd` 取值：正转=motorCW；反转=motorCCW；停止=motorStop；正向点动=motorInchingCW；反向点动=motorInchingCCW
- 生成代码：`my_dooya.();`

### `bluerf_dooya_set`

- 显示：设置杜亚电机无线遥控 地址(28位) 通道(4位)
- 值输入：`arg1`, `arg2`
- 生成代码：`my_dooya.setAddress();my_dooya.setChannel();`

### `bluerf_init`

- 显示：无线发送初始化 引脚 占用定时器 编码
- 值输入：`ioinput`
- 下拉 `Timer` 取值：TIMER0=0；TIMER1=1；TIMER2=2；TIMER3=3
- 下拉 `Protocol` 取值：1527=rf1527；2262=rf2262；杜亚电机=dooya
- 自动包含：#include "asr_blueRF.h"
- 生成代码：`include_blueRF.h#include "asr_blueRF.h"define__classmy_(,TIMER);`

### `bluerf_matchcode`

- 显示：无线遥控杜亚电机对码(P2键)
- 生成代码：`my_dooya.matchCode();`

## ST7735（id=159, v0.0.10, 适用: twen_asr/asr_pro）— 22 块

### `st7735_backlight`

- 显示：彩屏背光
- 下拉 `enabled` 取值：打开=1；关闭=0
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.backlight();`

### `st7735_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.clear();`

### `st7735_color`

- 下拉 `color` 取值：白色=TFT_LCD_WHITE；黑色=TFT_LCD_BLACK；蓝色=TFT_LCD_BLUE；淡紫色=TFT_LCD_BRED；青蓝色=TFT_LCD_GBLUE；红色=TFT_LCD_RED；洋红色=TFT_LCD_MAGENTA；绿色=TFT_LCD_GREEN；青色=TFT_LCD_CYAN；黄色=TFT_LCD_YELLOW；棕色=TFT_LCD_BROWN；棕红色=TFT_LCD_BRRED；灰色=TFT_LCD_GRAY；深蓝色=TFT_LCD_DARKBLUE；浅蓝色=TFT_LCD_LIGHTBLUE；灰蓝色=TFT_LCD_GRAYBLUE；浅绿色=TFT_LCD_LIGHTGREEN；浅灰色=TFT_LCD_LGRAY；浅灰蓝色=TFT_LCD_LGRAYBLUE；浅棕蓝色=TFT_LCD_LBBLUE
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"`

### `st7735_color_block`

- 生成代码：`0x`

### `st7735_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft._circle(,,,);`

### `st7735_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.draw_line(,,,,);`

### `st7735_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.draw_point(,,);`

### `st7735_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft._rectangle(,,,,);`

### `st7735_print`

- 显示：彩屏打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.();`

### `st7735_rgb_gbr_order`

- 显示：彩屏运行时颜色顺序
- 下拉 `bool` 取值：RGB=0；BGR=1
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.set_color_order(1truefalse);`

### `st7735_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标 X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft._round_rect(,,,,,);`

### `st7735_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.set_direction();`

### `st7735_setbgmode`

- 显示：彩屏文本颜色与背景色
- 下拉 `bool` 取值：叠加=1；无叠加=0
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.set_bg_mode();`

### `st7735_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.set_cursor(,);`

### `st7735_settextcolor`

- 显示：彩屏设置文本颜色 背景颜色
- 值输入：`textcolor`, `textbgcolor`
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.set_text_color(,);`

### `st7735_settextsize`

- 显示：彩屏设置文本字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define  #include "myLib/asr_st7735.h"
- 生成代码：`define_ASC2_#defineASC2_include_spitft#include "myLib/asr_st7735.h"spi_tft.set_text_size();`

### `st7735_setwrap`

- 显示：彩屏文本自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.set_text_wrap();`

### `st7735_show_qrcode`

- 显示：彩屏显示二维码 X Y 版本 纠错等级 信息
- 值输入：`x`, `y`, `mesg`
- 下拉 `size` 取值：1(21x21)=1；2(25x25)=2；3(29x29)=3；4(33x33)=4；5(37x37)=5；6(41x41)=6；7(45x45)=7；8(49x49)=8；9(53x53)=9；10(57x57)=10；11(61x61)=11；12(65x65)=12；13(69x69)=13；14(73x73)=14；15(77x77)=15；16(81x81)=16；17(85x85)=17；18(89x89)=18；19(93x93)=19；20(101x101)=20；21(101x101)=21；22(105x105)=22；23(109x109)=23；24(113x113)=24；25(117x117)=25；26(121x121)=26；27(125x125)=27；28(129x129)=28；29(133x133)=29；30(137x137)=30；31(141x141)=31；32(145x145)=32；33(149x149)=33；34(153x153)=34；35(157x157)=35；36(161x161)=36；37(165x165)=37；38(169x169)=38；39(173x173)=39；40(177x177)=40
- 下拉 `level` 取值：0=0；1=1；2=2；3=3
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.show_qrcode(,,,,);`

### `st7735_showfont`

- 显示：彩屏显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "myLib/asr_st7735.h" #define 
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"define_ASC2_#defineASC2_spi_tft.draw_hanzi_();`

### `st7735_showpicture`

- 显示：彩屏显示图片 X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.show_picture(,,,,);`

### `st7735_soft_init`

- 显示：彩屏初始化（模拟SPI） 分辨率 颜色顺序 CS SCL SDA
- 值输入：`CS`, `SCK`, `MOSI`, `DC`, `RST`, `BLK`
- 下拉 `reso` 取值：128*128=128, 128；128*160=128, 160；80*160=80, 160
- 下拉 `ORDER` 取值：BGR=1；RGB=0
- 自动包含：#define  #include "myLib/asr_st7735.h"
- 生成代码：`PB_1PA_3PA_2PA_1PD_1-10truefalsedefine_ASC2_12#defineASC2_12include_spitft#include "myLib/asr_st7735.h"include_spitft_classSPITFT spi_tft(,,,,,,,);spi_tft.init(); spi_tft.backlight`

### `st7735_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft._triangle(,,,,,,);`

## ESP-WIFI（id=409, v0.0.2, 适用: asr_pro）— 31 块

### `asr_esp8266_getworkingid`

- 显示：ESP-WIFI 获取多连接ID
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.getWorkingID()`

### `espwifi_begin`

- 显示：ESP-WIFI 初始化
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include " ESPWIFI wifi_
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"var_declare_ESPWIFI wifi__&ESPWIFI wifi_(&);wifi_.begin();`

### `espwifi_check`

- 显示：ESP-WIFI 是否连接
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.check()`

### `espwifi_checkmessage`

- 显示：ESP-WIFI 处理消息并返回当前状态
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.checkMessage()`

### `espwifi_checkmode`

- 显示：ESP-WIFI 获取工作模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.checkMode()`

### `espwifi_connectap`

- 显示：ESP-WIFI 连接WIFI 账号 密码
- 值输入：`ssid`, `passwd`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.connectAP(,)`

### `espwifi_connectserver`

- 显示：ESP-WIFI 连接服务器   网络类型 服务器IP 服务器端口
- 值输入：`ip`, `ComNum`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `enumE` 取值：TCP=enumTCP；UDP=enumUDP
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.connectServer(,,)`

### `espwifi_enable_multipleid`

- 显示：ESP-WIFI 设置为
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `enumEnUnvarnishTx` 取值：单连接=Single；多连接=Multi
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.setConnect();`

### `espwifi_enableap`

- 显示：ESP-WIFI 配置AP参数   账号 密码 通道号 加密方式
- 值输入：`ssid`, `pwd`, `chl`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `ecn` 取值：OPEN=OPEN；WPA_PSK=WPA_PSK；WPA2_PSK=WPA2_PSK；WPA_WPA2_PSK=WPA_WPA2_PSK
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.enableAP(,,,);`

### `espwifi_exitpuredatamode`

- 显示：ESP-WIFI 退出透传模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.exitPureDataMode();`

### `espwifi_getcwlap`

- 显示：ESP-WIFI 查询附近WIFI
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.getCWLAP()`

### `espwifi_getgmr`

- 显示：ESP-WIFI 查询版本信息
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.getGMR()`

### `espwifi_getip`

- 显示：ESP-WIFI 查询本地IP地址
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.getIP()`

### `espwifi_getmessage`

- 显示：ESP-WIFI 获取消息
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.getMessage()`

### `espwifi_getstate`

- 下拉 `stus` 取值：空闲=ESP_IDLE；接收到服务器数据=TCPIP_NEW_MESSAGE；服务已关闭=TCPIP_CLOSED；客户端连接(模块作为服务器)=TCPIP_CLIENT_ON；MQTT接收到主题消息=MQTT_RECV_TOPIC

### `espwifi_gettopicname`

- 显示：ESP-WIFI 获取接收到的主题名
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.getTopicName()`

### `espwifi_http_get`

- 显示：ESP-WIFI GET请求网址
- 值输入：`url`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.http_get()`

### `espwifi_http_post`

- 显示：ESP-WIFI POST请求网址 提交的数据
- 值输入：`url`, `dat`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.http_post(,)`

### `espwifi_mqttclean`

- 显示：ESP-WIFI MQTT断开连接
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.MQTTClean();`

### `espwifi_mqttclient`

- 显示：ESP-WIFI MQTT client_id user password keepalive
- 值输入：`id`, `user`, `pswd`, `keepalive`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.MQTTClient(,,,);`

### `espwifi_mqttconnect`

- 显示：ESP-WIFI 连接MQTT server port
- 值输入：`server`, `port`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.MQTTConnect(,);`

### `espwifi_mqttpublish`

- 显示：ESP-WIFI MQTT发送 至   主题
- 值输入：`str`, `topic`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.MQTTPublish(,);`

### `espwifi_mqttsubscribe`

- 显示：ESP-WIFI MQTT订阅主题
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.MQTTSubscribe();`

### `espwifi_mqttunsubscribe`

- 显示：ESP-WIFI MQTT取消订阅主题
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.MQTTUnSubscribe();`

### `espwifi_opentcpserver`

- 显示：ESP-WIFI 创建TCP服务器 端口 超时时间
- 值输入：`port`, `timeout`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.openTCPServer(,);`

### `espwifi_reset`

- 显示：ESP-WIFI 模块复位
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.reset()`

### `espwifi_restore`

- 显示：ESP-WIFI 恢复出厂设置
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.restore()`

### `espwifi_sendmessage`

- 显示：ESP-WIFI 发送字符串(非透传模式)
- 值输入：`pStr`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.sendMessage();`

### `espwifi_sendmessage_index`

- 显示：ESP-WIFI 发送字符串(多连接) 网络连接号
- 值输入：`pStr`, `ucid`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.sendMessage(,)`

### `espwifi_setmode`

- 显示：ESP-WIFI 设置工作模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `mode` 取值：STA=WIFI_MODE_STATION；AP=WIFI_MODE_AP；STA+AP=WIFI_MODE_BOTH
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.setMode()`

### `espwifi_setpuredatamode`

- 显示：ESP-WIFI 进入透传模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI#include "myLib/ESP_WIFI.h"wifi_.setPureDataMode();`

## ✍补充库✌（id=138, v8.8.8, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/custom_51）— 37 块

### `ai_assign_call`

- 显示：📦 📝 🔣 赋值为 🏷️
- 值输入：`CALL`
- 下拉 `DTYPE` 取值：无符号8位整数=uint8 ；无符号16位整数=uint16 ；无符号32位整数=uint32 ；8位整数=int8 ；16位整数=int16 ；32位整数=int32 ；字符=char ；比特=bit ；浮点数=float 
- 生成代码：`typeuint8decluint8varDNAME_VARvalvalvarNAME_VARvalval0()CALLai_call_funcstr=//`

### `ai_box`

- 显示：条件编译选项

### `ai_break_int`

- 下拉 `yu` 取值：ʚ♡ɞ continue；开始下一次的循环,结束本次循环 ʚ♡ɞ=continue；ʚ♡ɞ break；本结构体终止循环,直接跳出循环 ʚ♡ɞ=break；ʚ♡ɞ return；无值函数到此处结束并退出,有值函数到此处结束并返零退出 ʚ♡ɞ=return
- 生成代码：`;//放在判断语句的结构里作为语句的跳出和下一次的开始。`

### `ai_call_func`

- 显示：函数名 参数 ✍注释✌//
- 值输入：`hsname`, `hsdef`
- 生成代码：`()ret; //`

### `ai_define_int`

- 显示：✍注释✌// 声明初始化✍执行 为 📝 🔣
- 生成代码：`TRUEp_mo_shiMS_INNAMEtextvarYJ_VARYJ_VARp_yin_jiao`

### `ai_elif_item`

- 显示：#elif  否则如果

### `ai_else_item2`

- 显示：#else  否则

### `ai_extern_int`

- 显示：✍注释✌// extern 声明✍执行 📝 🔣
- 下拉 `TYPE` 取值：无符号8位整数=uint8 ；无符号16位整数=uint16 ；无符号32位整数=uint32 ；8位整数=int8 ；16位整数=int16 ；32位整数=int32 ；字符=char ；比特=bit ；浮点数=float 
- 生成代码：`TRUEtextvarNAME_VARiii`

### `ai_extern_wrap`

- 显示：extern 模式 extern 用于声明:一个变量或函数是在其他文件中定义的，实现跨文件共享使用。 声明 返回类型 函数调用
- 自动包含：extern  extern 
- 生成代码：`voidCALLai_call_funchsnamefunchsdefstrextern();//extern_func__extern();extern_func_BLOCKai_call_funchsnamefunchsdefMODEvoidretvoidretuint8strextern_func__extern();//BLOCKexternexte`

### `ai_for_int`

- 显示：🔁 for循环 ✍注释✌// 🔣 循环变量为 📝 🔣 ▶️ 重复循序执行
- 值输入：`TIMES`, `yu`, `RSTART`, `END`, `jun`, `STEP`, `wei`
- 语句槽：`NAME`
- 下拉 `END_MODE` 取值：包含=include；不含=exclude
- 生成代码：`customVMODE_TvarivarVARiVAR_TEXTiiNAME$1$2-repeat10= 0<=+ 1range091STEP_DIREND_MODEexclude>>=<<==-1=-+1=+-1=-=+foreverfor () {//}calltext_char`

### `ai_func_def`

- 显示：✍注释✌// 返回类型 函数名 参数 执行
- 值输入：`hstype`, `hsname`, `hsdef`, `hstype`, `hsname`, `hsdef`
- 语句槽：`hsrun`, `hsrun`
- 字段：`LINK`
- 生成代码：`hsrunretvoidfunc_decl_();//func_def_() {//}undefinedai_func_defhsnameai_get_nameNAMEhsnameai_get_nameNAMEundefinedundefinedfunction`

### `ai_fuzhi`

- 显示：✨ 变量
- 值输入：`jun`
- 生成代码：`yui=functionfullundefinedcond1==initcondval+=++--++p--p//&&/^&==!=<<=>>=<<>>+-*/%+=-=*/*=/=10$1$1$2$3([)]////&&&&<<>>==!=<=>===??//^^&&<>+-*/%+*&/^&&//()`

### `ai_get_name`


### `ai_ifdef_defined`

- 显示：defined( )
- 值输入：`MACRO`
- 生成代码：`defined()`

### `ai_ifdef_logic`

- 显示：条件
- 生成代码：`undefined0()0()OP&&`

### `ai_ifdef_logic_container`

- 显示：条件组选项

### `ai_ifdef_logic_mut_item`

- 显示：条件 [defined]

### `ai_ifdef_not`

- 显示：!
- 值输入：`COND`
- 生成代码：`true()!`

### `ai_ifdef_switch`

- 显示：#if 条件 执行 #elif #else
- 生成代码：`0#ifs00#elifs#elsese#endififdef_`

### `ai_include_int`

- 显示：✍注释✌//
- 生成代码：`TRUE`

### `ai_include_sys_int`

- 显示：✍注释✌// #include  < .h> 使用 < > 包含的头文件时:编译器会先进入到软件安装包里的文件夹处开始搜索这个头文件
- 生成代码：`TRUE`

### `ai_io_int`

- 显示：✍注释✌// 声明 选定引脚为 引脚模式为 并 初始化✍执行
- 值输入：`PIN`
- 下拉 `IO` 取值：双向IO口=双向IO口/M1&=~//M0&=~/；高阻输入口=高阻输入口/M1|=)//M0&=~/；推挽输出口=推挽输出口/M1&=~//M0|=(/；开漏输出口=开漏输出口/M1|=)//M0|=(/
- 生成代码：`TRUETRUETRUE`

### `ai_kong`

- 显示：㊙
- 生成代码：`exec_nop_();`

### `ai_pin_define`

- 显示：#define 📝 🔣 引脚为 ✍注释✌//
- 值输入：`PINP`
- 生成代码：`varNAME_VARIMIMNP`

### `ai_quanju_int`

- 显示：ʚ♡ɞ 全局宏定义容器 ʚ♡ɞ 📄 头文件引用 🔧 宏定义 🔌 IO引脚定义 ⬇ #️⃣ 条件编译
- 自动包含：#include " #include <
- 生成代码：`INCLUDEai_include_intai_include_sys_intDEFINEai_define_intai_pin_defineai_volatile_intai_volatile_wrapai_extern_intai_typedef_intIOai_io_intINCLUDEDEFINEIOai_include_intKUMZSDYTRUE`

### `ai_quanju_int_container`

- 显示：✍全局宏定义选项✌

### `ai_quanju_int_item`

- 显示：✍全局宏定义选项✌ 📄 头文件引用选项 🔧 宏定义选项 🔌 IO引脚定义选项

### `ai_shuzu_int`

- 显示：✍语句后方注释✌// ʚ♡ɞ 行数 [ ] 列数 [ ] ʚ♡ɞ 从｛
- 下拉 `MSZ` 取值：ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ=static；ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ=
- 下拉 `JC` 取值：ʚ♡ɞ data ʚ♡ɞ= ；ʚ♡ɞ code ʚ♡ɞ= code ；ʚ♡ɞ xdata ʚ♡ɞ= xdata 
- 生成代码：`[][]={};//`

### `ai_shuzu_sys`

- 显示：✍语句后方注释✌// ʚ♡ɞ [ ] ʚ♡ɞ 从｛ ｝创建
- 下拉 `yu` 取值：ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ=static；ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ=
- 下拉 `JC` 取值：ʚ♡ɞ data ʚ♡ɞ= ；ʚ♡ɞ code ʚ♡ɞ= code ；ʚ♡ɞ xdata ʚ♡ɞ= xdata 
- 生成代码：`[]={};//`

### `ai_static_int`

- 显示：✍语句后方注释✌// 变量 赋值为
- 值输入：`yu`
- 下拉 `MSM` 取值：ʚ♡ɞ 子函数内部静态变量声明 ʚ♡ɞ=static；ʚ♡ɞ 子函数内部变量声明 ʚ♡ɞ=
- 下拉 `JC` 取值：ʚ♡ɞ data ʚ♡ɞ= ；ʚ♡ɞ code ʚ♡ɞ= code ；ʚ♡ɞ xdata ʚ♡ɞ= xdata 
- 生成代码：`BLichar"`\s]/g,);
        value = chRaw ? "" : "";
    } else {
        value = Blockly.Arduino.<yu>;
    }
    var code = (dropdown_msm + dropdown_jc + dropdown_sz + variable_bl +`

### `ai_switch_name`

- 显示：🏷️ 📦 📝 🗑 删除 🔣
- 生成代码：`functionFALSEMODE_textvarNAME_V_valNAME_T_valvarDTYPE_V_DTYPE_uint8,,functionvolatile_00_typedef_extern_ifdef_func_decl_stringstring/*$1$1  $2$1$1 $2func_decl_string()()undefinedai`

### `ai_switch_name_container`

- 显示：参数组选项

### `ai_switch_name_mut_item`

- 显示：参数项

### `ai_ternary`

- 显示：❓如果 (?) ✅就取 (:) ❌则取
- 值输入：`COND`, `TRUE_VAL`, `FALSE_VAL`
- 生成代码：`000?`

### `ai_typedef_int`

- 显示：✍注释✌// typedef 📝 🔣 typedef 用于为已有的数据类型取一个新名字:让代码更易读、更易移植。
- 下拉 `TYPE` 取值：无符号8位整数=uint8 ；无符号16位整数=uint16 ；无符号32位整数=uint32 ；8位整数=int8 ；16位整数=int16 ；32位整数=int32 ；字符=char ；比特=bit ；浮点数=float 
- 下拉 `TYPE_VAR` 取值：无符号8位整数=uint8 ；无符号16位整数=uint16 ；无符号32位整数=uint32 ；8位整数=int8 ；16位整数=int16 ；32位整数=int32 ；字符=char ；比特=bit ；浮点数=float 
- 自动包含：typedef 
- 生成代码：`textvar_VARDYTRUETYPEvarNAME_VARu8u8u800_typedef_typedef; //h0hai_quanju_intai_ifdef_switchai_quanju_intai_ifdef_switch`

### `ai_volatile_int`

- 显示：✍注释✌// volatile 声明✍执行 📝 = 🔣
- 下拉 `TYPE` 取值：无符号8位整数=uint8 ；无符号16位整数=uint16 ；无符号32位整数=uint32 ；8位整数=int8 ；16位整数=int16 ；32位整数=int32 ；字符=char ；比特=bit ；浮点数=float 
- 生成代码：`TRUEvarNAME_VARiiivarVALUE_VAR_INVALUE_IN0`

### `ai_volatile_wrap`

- 显示：volatile 模式 volatile 提醒编译器:这个变量的值可能随时被外部改变，请每次从内存读取，不要被优化掉。 声明 ✍注释✌// 声明✍执行
- 下拉 `STORE` 取值：全局态=global；函数内静态=static；函数态=func
- 下拉 `TYPE` 取值：无符号8位整数=uint8 ；无符号16位整数=uint16 ；无符号32位整数=uint32 ；8位整数=int8 ；16位整数=int16 ；32位整数=int32 ；字符=char ；比特=bit ；浮点数=float 
- 自动包含：volatile 
- 生成代码：`decltextglobalvarNAME_VARiivar0staticstatic volatilevolatileglobalvolatile_=; //=; //BLOCKvolatilevolatile\tstatic volatilevolatilevolatilestatic volatilevolatile`

## TM1650（id=280, v0.0.3, 适用: twen_asr/asr_pro）— 9 块

### `asr_tm1650_begin`

- 显示：TM1650初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_tm1650.h" TM1650 tm1650_
- 生成代码：`include_ASR_TM1650#include "myLib/asr_tm1650.h"ASR_TM1650__TM1650 tm1650__(,);tm1650__.begin();`

### `asr_tm1650_clear`

- 显示：TM1650 SDA SCL 清除
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_tm1650.h"
- 生成代码：`include_ASR_TM1650#include "myLib/asr_tm1650.h"tm1650__.clear();`

### `asr_tm1650_clear_bit`

- 显示：TM1650 SDA SCL 清除位
- 值输入：`SDA`, `SCL`, `bit`
- 自动包含：#include "myLib/asr_tm1650.h"
- 生成代码：`include_ASR_TM1650#include "myLib/asr_tm1650.h"tm1650__.clear_bit(-1);`

### `asr_tm1650_display_bit`

- 显示：TM1650 SDA SCL 第 位显示 小数点
- 值输入：`SDA`, `SCL`, `bit`, `num`, `point`
- 自动包含：#include "myLib/asr_tm1650.h"
- 生成代码：`include_ASR_TM1650#include "myLib/asr_tm1650.h"tm1650__.display_bit(,,);`

### `asr_tm1650_display_num`

- 显示：TM1650 SDA SCL 显示数字
- 值输入：`SDA`, `SCL`, `num`
- 下拉 `state` 取值：整数=num；小数=float
- 自动包含：#include "myLib/asr_tm1650.h"
- 生成代码：`include_ASR_TM1650#include "myLib/asr_tm1650.h"tm1650__.display_();`

### `asr_tm1650_display_time`

- 显示：TM1650 SDA SCL 显示时间 时 分
- 值输入：`SDA`, `SCL`, `h`, `m`, `point`
- 自动包含：#include "myLib/asr_tm1650.h"
- 生成代码：`include_ASR_TM1650#include "myLib/asr_tm1650.h"tm1650__.display_time(,,);`

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

## 注释框（id=335, v0.0.4, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/custom_51/lv_python_4g）— 10 块

### `annotating_code`

- 显示：注释
- 语句槽：`NAME1`
- 生成代码：`NAME1`

### `annotating_code_bl`

- 显示：定义变量
- 语句槽：`BL_NAME`
- 自动包含：/*
- 生成代码：`BL_NAMEvar_declare__**_/**/`

### `annotating_code_ccp`

- 显示：初始化
- 语句槽：`CCH_NAME1`
- setup 注入：/*
- 生成代码：`CCH_NAME1_**_/**/`

### `annotating_code_hdy`

- 显示：#define宏定义注释
- 自动包含：#define 
- 生成代码：`define___#define//`

### `annotating_code_hdy01`

- 显示：#define 注释
- 自动包含：#define 
- 生成代码：`define___#define//`

### `annotating_code_hdy02`

- 显示：宏定义#define注释
- 自动包含：#define 
- 生成代码：`define___#define//`

### `annotating_code_lsm`

- 显示：类声明
- 语句槽：`LSM_NAME`
- 自动包含：/*
- 生成代码：`LSM_NAMEvar_declare__**_/**/`

### `annotating_code_tyj`

- 显示：头文件
- 语句槽：`TYJ_NAME`
- 自动包含：#include "
- 生成代码：`TYJ_NAMEinclude___#include "//"`

### `annotating_code_zx`

- 显示：执行代码
- 语句槽：`ZX_NAME`
- 生成代码：`ZX_NAME/**/`

### `comment_picture_change`

- 显示：插入图片 宽度 高度 (修改宽度和高度，可以调整图片显示的大小) 请在下面输入图片的网络地址

## TM1637（id=315, v0.0.5, 适用: twen_asr/asr_pro/asr_mcu）— 9 块

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `setbrightness`

- 显示：TM1637 SDA SCL 调整亮度（0~7）
- 值输入：`SDA`, `SCL`, `level`
- 生成代码：`tm1637__.SetBrightness();`

### `tm1637_begin`

- 显示：TM1637 SDA SCL 初始化 亮度（0~7）
- 值输入：`SDA`, `SCL`, `brightness`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_asr_tm1637#include "myLib/asr_tm1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.begin();`

### `tm1637_clear`

- 显示：TM1637 SDA SCL 清除
- 值输入：`SDA`, `SCL`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_asr_tm1637#include "myLib/asr_tm1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.clear();`

### `tm1637_display_bit`

- 显示：TM1637 SDA SCL 第 位显示 小数点
- 值输入：`SDA`, `SCL`, `bit`, `num`, `point`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib/asr_tm1637#include "myLib/asr_tm1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.display_bit(,-1,);`

### `tm1637_display_num`

- 显示：TM1637 SDA SCL 显示数字
- 值输入：`SDA`, `SCL`, `num`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_asr_tm1637#include "myLib/asr_tm1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.display_num();`

### `tm1637_display_time`

- 显示：TM1637 SDA SCL 显示时间 分 秒
- 值输入：`SDA`, `SCL`, `m`, `s`, `point`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_asr_tm1637#include "myLib/asr_tm1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.display_time(,,);`

## ModbusMaster（id=319, v0.0.2, 适用: twen_asr/asr_pro）— 12 块

### `mb_func_enabled`

- 显示：Modbus 主机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbmasterinit`

- 显示：Modbus 主机初始化 波特率 校验方式
- 值输入：`baud`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `eparity` 取值：无校验=UART_Parity_No；偶校验=UART_Parity_Even；奇校验=UART_Parity_Odd
- 自动包含：#include "mylib/MB_Master.h" MBMaster mbMaster_
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"var_declare_class_modbus_mb_mMBMaster mbMaster_(&,,);mbMaster_.Init();`

### `mbmasterinit1`

- 显示：Modbus 主机初始化 波特率 校验方式 RS485控制脚 发送有效电平
- 值输入：`baud`, `rs485_pin`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `eparity` 取值：无校验=UART_Parity_No；偶校验=UART_Parity_Even；奇校验=UART_Parity_Odd
- 下拉 `level` 取值：1=1；0=0
- 自动包含：#include "mylib/MB_Master.h" MBMaster mbMaster_
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"var_declare_class_modbus_mb_mMBMaster mbMaster_(&,,,,);mbMaster_.Init();`

### `mbmasterreqreadcoils`

- 显示：Modbus主机 请求读取线圈 从机地址 起始地址 数量 超时时间(ms)
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqReadCoils(,,,,)`

### `mbmasterreqreaddiscreteinputs`

- 显示：Modbus主机 请求读离散量输入 从机地址 起始地址 数量 超时时间(ms)
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqReadDiscreteInputs(,,,,)`

### `mbmasterreqreadholdingregister`

- 显示：Modbus主机 请求读保持寄存器 从机地址 起始地址 数量 超时时间(ms)
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqReadHoldingRegister(,,,,)`

### `mbmasterreqreadinputregister`

- 显示：Modbus主机 请求读输入寄存器 从机地址 起始地址 数量 超时时间(ms)
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqReadInputRegister(,,,,)`

### `mbmasterreqreadwriteholdingregister_s`

- 显示：Modbus主机 请求读写多个保持寄存器 从机地址 读起始地址 数量 写起始地址
- 值输入：`id`, `raddr`, `ruslen`, `waddr`, `wuslen`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqReadWriteHoldingRegister_S(,,,,,,)`

### `mbmasterreqwritecoil`

- 显示：Modbus主机 请求写单个线圈 从机地址 线圈地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `coildata` 取值：0=0；1=1
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqWriteCoil(,,,)`

### `mbmasterreqwritecoil_s`

- 显示：Modbus主机 请求写多个线圈 从机地址 起始地址 数量 超时时间(ms)
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqWriteCoil_S(,,,,)`

### `mbmasterreqwriteholdingregister`

- 显示：Modbus主机 请求写单个保持寄存器 从机地址 起始地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`, `dat`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqWriteHoldingRegister(,,,)`

### `mbmasterreqwriteholdingregister_s`

- 显示：Modbus主机 请求写多个保持寄存器 从机地址 起始地址 数量 超时时间(ms)
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_asr_modbus_mb_m#include "mylib/MB_Master.h"mbMaster_.ReqWriteHoldingRegister_S(,,,,)`

## ASR内部数据存储（id=340, v0.0.2, 适用: twen_asr/asr_pro）— 4 块

### `nvdata_delete`

- 显示：删除ID为 存储数据
- 值输入：`id`
- 自动包含：#include "
- 生成代码：`include_pro_nvdata#include "pro_nvdata.h"cinv_item_delete();`

### `nvdata_init`

- 显示：初始化变量 到存储数据   ID
- 值输入：`data`, `id`
- 自动包含：#include "
- 生成代码：`include_pro_nvdata#include "pro_nvdata.h"asrpro_nvdata_init(&,sizeof(),);`

### `nvdata_read`

- 显示：从存储ID 读数据到变量
- 值输入：`id`, `data`
- 自动包含：#include "
- 生成代码：`include_pro_nvdata#include "pro_nvdata.h"asrpro_nvdata_read(,sizeof(),&);`

### `nvdata_write`

- 显示：写变量 到存储ID
- 值输入：`data`, `id`
- 自动包含：#include "
- 生成代码：`include_pro_nvdata#include "pro_nvdata.h"asrpro_nvdata_write(&,sizeof(),);`

## 红外学习简易库（id=523, v0.0.6, 适用: asr_pro）— 11 块

### `ir_learn_air`

- 显示：添加空调设备    匹配命令    回复语   学习结束  播报语音
- 自动包含：stDevice dev_AIR; //{ID:10800,keyword:"命令词",ASR:"
- 生成代码：`var_declare_stDevice dev_AIR;stDevice dev_AIR;var_declare___{ID:10800_keyword:"命令词"_ASR:""_ASRTO:""}__{playid:10801_voice:}//{ID:10800,keyword:"命令词",ASR:"",ASRTO:""}//{playid:10801`

### `ir_learn_air_1`

- 显示：添加空调设备    匹配命令    回复语 设置 打开空调 命令词 
- 自动包含：stDevice dev_AIR; //{ID:10800,keyword:"命令词",ASR:"
- 生成代码：`var_declare_stDevice dev_AIR;stDevice dev_AIR;var_declare___{ID:10800_keyword:"命令词"_ASR:""_ASRTO:""}__{playid:10801_voice:}//{ID:10800,keyword:"命令词",ASR:"",ASRTO:""}//{playid:10801`

### `ir_learn_air_callback`

- 显示：空调设备匹配 时执行
- 语句槽：`do`
- 下拉 `state` 取值：超时=Timeout；成功=Success
- 自动包含：void blueIrMatchAir
- setup 注入：blueIrRegisterAir
- 生成代码：`dovar_declare_void blueIrMatchAirCB_) {}void blueIrMatchAirCB() {}blueIrRegisterAirFun_blueIrMatchAirCB);  __红外自学习注册回调函数blueIrRegisterAirFun(blueIrMatchAirCB);  //红外自学习注册回调函数`

### `ir_learn_deal_asr_msg`

- 显示：红外学习库处理语音数据
- 生成代码：`blueIrDealASRMsg(snid);`

### `ir_learn_driver_asr_new`

- 显示：控制设备命令   回复语
- 生成代码：`//{ID:99999,keyword:"命令词",ASR:"",ASRTO:""}`

### `ir_learn_driver_asr_none_new`

- 显示：无语音控制

### `ir_learn_driver_dev_new`

- 显示：添加设备 ID    匹配命令   学习结束   播报语音
- 语句槽：`driver_dev_name`
- 下拉 `id` 取值：13000=3000；14000=4000；15000=5000；16000=6000；17000=7000；18000=8000；19000=9000
- 自动包含：stDevice dev_ //{ID:
- 生成代码：`driver_dev_name//{playid:99999,voice://{ID:,keyword:}//{playid:,voice://{ID:99999,keyword://{ID:,keyword:var_declare_stDevice dev_stDevice dev_var_declare___{ID:_keyword:"命令词"_ASR:`

### `ir_learn_driver_key_new`

- 显示：匹配按键
- 值输入：`ASR`
- 生成代码：`//{playid:99999,voice:}`

### `ir_learn_init_new`

- 显示：  红外学习库初始化 发送引脚 接收引脚 定时器
- 值输入：`out`, `rev`
- 下拉 `timer` 取值：0=0；1=1；2=2；3=3
- 自动包含：#include " extern "C"\n{\n #include "ir_data.h"\n}\n
- 生成代码：`include_myLib_blueIr#include "myLib/blueIr.h"include_ir_data_hextern "C" {  #include "ir_data.h" }var_declare___{ID:10802_keyword:"命令词"_ASR:"退出匹配"_ASRTO:"好的，已退出匹配"}//{ID:10802,keyw`

### `ir_learn_ir_callback`

- 显示：红外设备匹配 时执行
- 语句槽：`do`
- 下拉 `state` 取值：超时=Timeout；成功=Success
- 自动包含：void blueIrMatchIr
- setup 注入：blueIrRegisterIr
- 生成代码：`dovar_declare_void blueIrMatchIrCB_stDevice *device) {}void blueIrMatchIrCB(stDevice *device) {}blueIrRegisterIrFun_blueIrMatchIrCB);  __红外自学习注册回调函数blueIrRegisterIrFun(blueIrMatchI`

### `ir_learn_send_command`

- 显示：红外设备   发送第 条控制命令
- 值输入：`command`
- 下拉 `device` 取值：空调=dev_AIR；ID13000=dev_3000；ID14000=dev_4000；ID15000=dev_5000；ID16000=dev_6000；ID17000=dev_7000；ID18000=dev_8000；ID19000=dev_9000
- 自动包含：#include " extern "C"\n{\n #include "ir_data.h"\n}\n
- 生成代码：`dev_1$1000include_myLib_blueIr#include "myLib/blueIr.h"include_ir_data_hextern "C" {  #include "ir_data.h" }blueIrSendAllCommand(&,);`

## 超声波（id=282, v0.0.6, 适用: twen_asr/asr_pro）— 2 块

### `ultrasonic_getdistance`

- 显示：读超声波传感器在
- 值输入：`PIN`
- 自动包含：#include "myLib/asr_ultrasonic.h" Ultrasonic Ultrasonic_
- 生成代码：`include_asr_ultrasonic#include "myLib/asr_ultrasonic.h"var_declare_Ultrasonic_Ultrasonic Ultrasonic_();Ultrasonic_.getDistance(400)`

### `ultrasonic_getdistance_2`

- 显示：读超声波传感器在 TRIG ECHO
- 值输入：`TRIG`, `ECHO`
- 自动包含：#include "myLib/asr_ultrasonic.h" Ultrasonic Ultrasonic_
- 生成代码：`include_asr_ultrasonic#include "myLib/asr_ultrasonic.h"var_declare_Ultrasonic__Ultrasonic Ultrasonic__(,);Ultrasonic__.getDistance(400)`

## IRSendRev（id=316, v0.0.2, 适用: twen_asr/asr_pro/asr_mcu）— 7 块

### `irsendrev_available`

- 显示：红外接收到数据？
- 自动包含：#include "myLib/asr_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/asr_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.available()`

### `irsendrev_recv`

- 显示：红外接收数据
- 自动包含：#include "myLib/asr_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/asr_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv()`

### `irsendrev_recv_addr`

- 显示：红外接收地址
- 自动包含：#include "myLib/asr_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/asr_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv_addr()`

### `irsendrev_recv_begin`

- 显示：红外接收初始化 引脚
- 值输入：`PIN`
- 自动包含：#include "myLib/asr_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/asr_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.begin();`

### `irsendrev_recv_callback`

- 显示：红外接收回调函数
- 自动包含：#include "myLib/asr_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/asr_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv_callback();`

### `irsendrev_send_begin`

- 显示：红外发送初始化 引脚
- 下拉 `channel` 取值：PWM0=PWM0；PWM1=PWM1；PWM2=PWM2；PWM3=PWM3；PWM4=PWM4；PWM5=PWM5
- 自动包含：#include "myLib/asr_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/asr_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.begin();`

### `irsendrev_send_nec`

- 显示：红外发送NEC码 地址 命令
- 值输入：`address`, `command`
- 自动包含：#include "myLib/asr_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/asr_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.send_nec(,);`

## [WS2812]彩灯（id=464, v0.01, 适用: twen_asr/asr_pro/asr_mcu）— 25 块

### `del_app`

- 显示：销毁名为 的灯光线程
- 生成代码：`s = 0;`

### `delay`

- 显示：延时 毫秒
- 生成代码：`delay();`

### `new_app`

- 显示：创建一个名为 的灯光线程，占用空间
- 语句槽：`star`
- 自动包含：uint8_t  void 
- 生成代码：`starvar_declare_uint8_ts = 1;uint8_ts = 1;var_declare_void_){ \trandomSeed_millis_)); \twhile_s == 1){ \t\t} \tws2812_clear_); \tvTaskDelete_NULL); }void(){ \trandomSeed(millis());`

### `ws2812_all_hsv`

- 显示：设置所有灯珠HSV颜色为 【 H S V 】
- 值输入：`so_r`, `so_g`, `so_b`
- 生成代码：`ws2812.set_hsv(1,,,,1);`

### `ws2812_all_set`

- 显示：设置所有灯珠RGB颜色为 【 红 绿   蓝 】
- 值输入：`r`, `g`, `b`
- 生成代码：`ws2812.pixel_set_all_color(,,);`

### `ws2812_clear`

- 显示：熄灭所有灯
- 生成代码：`ws2812.clear();//`

### `ws2812_demo_0`

- 显示：内置灯效：【流光溢彩】  速度
- 生成代码：`ws2812.rainbowCycle();`

### `ws2812_demo_1`

- 显示：内置灯效：【呼吸流光】  速度
- 生成代码：`ws2812.rainbow();`

### `ws2812_demo_10`

- 显示：内置灯效：【左右跑动】  速度
- 生成代码：`ws2812.demo_10();`

### `ws2812_demo_11`

- 显示：内置灯效：【多彩呼吸】  速度
- 生成代码：`ws2812.demo_11();`

### `ws2812_demo_12`

- 显示：内置灯效：【随机跑动】  速度
- 生成代码：`ws2812.demo_12();`

### `ws2812_demo_13`

- 显示：内置灯效：【单色扩散】  速度
- 生成代码：`ws2812.demo_13();`

### `ws2812_demo_2`

- 显示：内置灯效：【繁星闪烁】  速度
- 生成代码：`ws2812.demo_2();`

### `ws2812_demo_3`

- 显示：内置灯效：【单色流水】   定义颜色 （ 红 绿 蓝 ） 速度
- 生成代码：`ws2812.demo_3(,,,);`

### `ws2812_demo_4`

- 显示：内置灯效：【多彩流水】  速度
- 生成代码：`ws2812.demo_4();`

### `ws2812_demo_5`

- 显示：内置灯效：【多彩单灯】  速度
- 生成代码：`ws2812.demo_5();`

### `ws2812_demo_6`

- 显示：内置灯效：【多彩流水1️⃣】  速度
- 生成代码：`ws2812.demo_6();`

### `ws2812_demo_7`

- 显示：内置灯效：【多彩流水2️⃣】  速度
- 生成代码：`ws2812.demo_7();`

### `ws2812_demo_8`

- 显示：内置灯效：【横向拾音灯】   速度  ， 声音传感器在引脚 上
- 下拉 `pin` 取值：PC4=20
- 生成代码：`ws2812.demo_8(,);`

### `ws2812_demo_9`

- 显示：内置灯效：【纵向拾音灯】   速度  ， 声音传感器在引脚 上
- 下拉 `pin` 取值：PC4=20
- 生成代码：`ws2812.demo_9(,);`

### `ws2812_init`

- 显示：ws2812初始化  在 引脚   共有 颗灯珠   设置亮度为
- 下拉 `init_pin` 取值：PA5=5；PA6=6；PA4=4；PA3=3；PA2=2；PA1=1；PA0=0；PB5=13；PB6=14；PC4=20
- 自动包含：#include " WS2812 ws2812 = WS2812(
- 生成代码：`include_#include ""var_declare_WS2812 ws2812 = WS2812___);WS2812 ws2812 = WS2812(,,);define_N_PIXELS#defineN_PIXELS`

### `ws2812_set_bright`

- 显示：设置灯珠亮度
- 值输入：`bright`
- 生成代码：`ws2812.setBrightness();`

### `ws2812_set_hsv`

- 显示：在第 颗灯珠   设置HSV颜色为 【 H: S V 】
- 值输入：`so_leds`, `so_r`, `so_g`, `so_b`
- 生成代码：`ws2812.set_hsv(,,,,0);`

### `ws2812_set_one`

- 显示：在第 颗灯珠   设置RGB颜色为 【 红:  绿: 蓝: 】
- 值输入：`so_leds`, `so_r`, `so_g`, `so_b`
- 生成代码：`ws2812.pixel_set_color(,,,);`

### `ws2812_show`

- 显示：显示rgb
- 生成代码：`ws2812.pixel_show();`

## cJSON（id=416, v0.0.2, 适用: twen_asr/asr_pro）— 20 块

### `asr_cjson_addfalsetoobject`

- 显示：cJSON添加逻辑值False  名称 到对象 中
- 值输入：`key`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_additemtoarray`

- 显示：cJSON添加对象     到数组 中
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_additemtoobject`

- 显示：cJSON添加项目   名称 值(对象、数组)     到对象
- 值输入：`key`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_addnumbertoobject`

- 显示：cJSON添加数字  名称 值 到对象 中
- 值输入：`key`, `value`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_addstringtoobject`

- 显示：cJSON添加字符串  名称 值 到对象 中
- 值输入：`key`, `value`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_addtruetoobject`

- 显示：cJSON添加逻辑值True  名称 到对象 中
- 值输入：`key`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_createarray`

- 显示：cJSON创建一个数组对象
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_createdoublearray`

- 显示：cJSON创建一个双浮点型数组 长度 从
- 值输入：`length`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_createintarray`

- 显示：cJSON创建一个整型数组 长度 从
- 值输入：`length`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_createobject`

- 显示：cJSON创建一个对象
- 自动包含：#include "
- 生成代码：`include_myLib/cJSON#include "myLib/cJSON.h"cJSON *=cJSON_CreateObject();//创建一个对象`

### `asr_cjson_delete`

- 显示：cJSON对象 清除
- 自动包含：#include "
- 生成代码：`include_myLib/cJSON#include "myLib/cJSON.h"cJSON_Delete();`

### `asr_cjson_get`

- 显示：cJSON获取对象 的 到新对象
- 下拉 `behavior` 取值：子对象=child；下一个对象=next；上一个对象=prev
- 自动包含：#include "
- 生成代码：`include_myLib/cJSON#include "myLib/cJSON.h"cJSON *=->`

### `asr_cjson_getarrayitem`

- 显示：cJSON数组对象 解析   名称
- 值输入：`key`
- 下拉 `behavior` 取值：字符串=valuestring；整型=valueint；双浮点型=valuedouble；逻辑值=type
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_getarraysize`

- 显示：cJSON数组对象 获取成员个数
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_getobjectitem_data`

- 显示：cJSON对象 解析   名称
- 值输入：`key`
- 下拉 `behavior` 取值：字符串=valuestring；整型=valueint；双浮点型=valuedouble；逻辑值=type
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_getobjectitem_obj`

- 显示：cJSON对象 解析对象/数组   名称   到新对象
- 值输入：`key`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_init`

- 显示：cJSON初始化内存分配方式（用于freertos）
- 自动包含：#include "
- 生成代码：`include_myLib_cJSON#include "myLib/cJSON.h"cJSON_Hooks cJSON_mem;cJSON_mem.malloc_fn = pvPortMalloc;cJSON_mem.free_fn = vPortFree;cJSON_InitHooks(&cJSON_mem);`

### `asr_cjson_parse`

- 显示：将字符串 转换成cJSON对象
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_parse_result`

- 显示：cJSON对象 是否转换成功？
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_cjson_print`

- 显示：cJSON将数据结构对象 转换为字符串
- 自动包含：#include "
- 生成代码：`include_#include ""`

## DS3231（id=212, v0.0.7, 适用: twen_asr/asr_pro/asr_mcu）— 14 块

### `ds3231_clear_interrupt`

- 显示：DS3231清中断
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.clear_interrupt();`

### `ds3231_convert_temperature`

- 显示：DS3231开启温度转换
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.convert_temperature();`

### `ds3231_date`

- 显示：年 月 日
- 值输入：`year`, `month`, `day`
- 生成代码：`"//"`

### `ds3231_disable_interrupts`

- 显示：DS3231禁止中断
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.disable_interrupts();`

### `ds3231_enable_interrupts_mode1`

- 显示：DS3231使能中断
- 下拉 `state` 取值：每秒钟触发=DS3231_EVERYSECOND；每分钟触发=DS3231_EVERYMINUTE；每小时触发=DS3231_EVERYHOUR
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.enable_interrupts_mode1();`

### `ds3231_enable_interrupts_mode2`

- 显示：DS3231使能中断 时 分 秒
- 值输入：`hour`, `minute`, `second`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.enable_interrupts_mode2(,,);`

### `ds3231_get`

- 显示：DS3231读取时间
- 下拉 `state` 取值：年=year；月=month；日=day；周=weekday；时=hour；分=minute；秒=second
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.`

### `ds3231_get_temperature`

- 显示：DS3231获取温度
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.get_temperature()`

### `ds3231_hardiic_begin`

- 显示：DS3231初始化（硬件I2C） 地址
- 值输入：`addr`
- 自动包含：#include " DS3231 ds3231(
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"var_declare_DS3231 ds3231_DS3231 ds3231();ds3231.begin();`

### `ds3231_read_rtc`

- 显示：DS3231读取数据
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"ds3231.read_rtc();`

### `ds3231_set`

- 显示：RTC设置    周
- 值输入：`num`

### `ds3231_softiic_begin`

- 显示：DS3231初始化（软件I2C） SDA SCL 地址
- 值输入：`SDA`, `SCL`, `addr`
- 自动包含：#include " DS3231 ds3231(
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"var_declare_DS3231 ds3231___DS3231 ds3231(,,);ds3231.begin();`

### `ds3231_time`

- 显示：时 分 秒
- 值输入：`hour`, `minute`, `second`
- 生成代码：`""`

### `ds3231_write_rtc`

- 显示：RTC设置时间 日期 周（1~7） 时间
- 值输入：`date`, `weekday`, `time`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ds3231#include "myLib/asr_ds3231.h"1ds3231.year =; ds3231.month =; ds3231.day =ds3231.weekday =ds3231.hour =; ds3231.minute =; ds3231.second =ds3231.write_rtc(); `

## MiBox（id=417, v0.0.1, 适用: twen_asr/asr_pro/asr_mcu）— 4 块

### `ir_mibox_begin`

- 显示：MiBox红外发射初始化 引脚
- 下拉 `channel` 取值：PWM0=PWM0；PWM1=PWM1；PWM2=PWM2；PWM3=PWM3；PWM4=PWM4；PWM5=PWM5
- 自动包含：#include "myLib/ir_MiBox.h" IRMiBox mibox;
- 生成代码：`include_myLib_ir_MiBox#include "myLib/ir_MiBox.h"var_declare_miboxIRMiBox mibox;mibox.begin();//MiBox红外发送初始化`

### `ir_mibox_data_code`

- 下拉 `data_code` 取值：电源键=MiBOX_POWER_KEY；上键=MiBOX_UP_KEY；下键=MiBOX_DOWN_KEY；左键=MiBOX_LEFT_KEY；右键=MiBOX_RIGHT_KEY；确认键=MiBOX_CONFIRM_KEY；主页键=MiBOX_HOMEPAGE_KEY；返回键=MiBOX_GOBACK_KEY；菜单键=MiBOX_MENU_KEY；音量加键=MiBOX_VOL_UP_KEY；音量减键=MiBOX_VOL_DOWN_KEY

### `ir_mibox_send`

- 显示：MiBox红外发射 数据码
- 值输入：`data_code`
- 自动包含：#include "myLib/ir_MiBox.h" IRMiBox mibox;
- 生成代码：`include_myLib_ir_MiBox#include "myLib/ir_MiBox.h"var_declare_miboxIRMiBox mibox;mibox.send_MiBox();//MiBox红外单次发送`

### `ir_mibox_send_repeat`

- 显示：MiBox红外发射 数据码 发射次数
- 值输入：`data_code`, `t`
- 自动包含：#include "myLib/ir_MiBox.h" IRMiBox mibox;
- 生成代码：`include_myLib_ir_MiBox#include "myLib/ir_MiBox.h"var_declare_miboxIRMiBox mibox;mibox.send_MiBox_repeat(,);//MiBox红外循环多次发送`

## DS18B20（id=155, v0.0.3, 适用: twen_asr/asr_pro/asr_mcu）— 2 块

### `asr_ds18b20_init`

- 显示：DS18B20模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#include " DS18B20 DS18B20_
- 生成代码：`include_myLib/asr_ds18b20#include "myLib/asr_ds18b20.h"var_declare_DS18B20 DS18B20__DS18B20 DS18B20_();DS18B20_.init();`

### `asr_ds18b20_readtemperature`

- 显示：DS18B20读取温度在
- 值输入：`PIN`
- 自动包含：#include " DS18B20 DS18B20_
- 生成代码：`include_myLib/asr_ds18b20#include "myLib/asr_ds18b20.h"var_declare_DS18B20 DS18B20__DS18B20 DS18B20_();DS18B20_.read_temperature()`

## 天问红外学习库（id=446, v0.0.5, 适用: asr_pro）— 17 块

### `ar_return_id`

- 显示：从 获取匹配空调的ID
- 值输入：`NAME`
- 生成代码：`(*(int*))`

### `commond_id`

- 下拉 `NAME` 取值：打开空调=5；关闭空调=6；空调高速风=7；空调中速风=8；空调低速风=9；自动风速=10；停止扫风=11；开启扫风=12；十九度=13；二十度=14；二十一度=15；二十二度=16；二十三度=17；二十四度=18；二十五度=19；二十六度=20；二十七度=21；二十八度=22；二十九度=23；三十度=24；制冷模式=25；制热模式=26；送风模式=27；除湿模式=28；自动模式=29；十六度=30；十七度=31；十八度=32

### `ir_data_init_code`

- 显示：ir_data_t 局部变量
- 值输入：`var`
- 自动包含：extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n
- 生成代码：`var_declare_extern "C" {     #include "ir_data_h" } extern stIrPinInfo ir_driver_info;extern "C" {     #include "ir_data.h" } extern stIrPinInfo ir_driver_info;ir_data_t;//初始化一个红外数`

### `ir_data_init_setup`

- 显示：ir_data_t 全局变量
- 值输入：`var`
- 自动包含：extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n ir_data_t 
- 生成代码：`var_declare_extern "C" {     #include "ir_data_h" } extern stIrPinInfo ir_driver_info;extern "C" {     #include "ir_data.h" } extern stIrPinInfo ir_driver_info;var_declare_ir_data_`

### `ir_learn`

- 显示：  红外学习 类型   超时时间
- 下拉 `type` 取值：匹配空调=IR_START_AIR_KEY_MATCH；匹配电视=IR_START_KEY_LEARN；匹配机顶盒=IR_START_KEY_LEARN；匹配固定码设备=IR_START_KEY_LEARN；停止空调匹配=IR_STOP_AIR_KEY_MATCH；停止其他匹配=IR_STOP_KEY_LEARN
- 下拉 `times` 取值：10秒=10；20秒=20；50秒=50；100秒=100
- 自动包含：extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n int ir_lern_times=10;\n
- 生成代码：`var_declare_extern "C" {     #include "ir_data_h" } extern stIrPinInfo ir_driver_info;extern "C" {     #include "ir_data.h" } extern stIrPinInfo ir_driver_info;var_declare_int ir_l`

### `ir_learn_data_save`

- 显示：写 ir_data_t 红外数据 到存储ID
- 值输入：`data`, `id`
- 生成代码：`asrpro_nvdata_write(,sizeof(ir_data_t),);`

### `ir_learn_driver_asr`

- 显示：控制设备命令   回复语
- 生成代码：`//{ID:99999,keyword:"命令词",ASR:"",ASRTO:""}`

### `ir_learn_driver_asr_none`

- 显示：无语音控制

### `ir_learn_driver_dev`

- 显示：添加设备 ID    匹配命令   学习结束   播报语音
- 语句槽：`driver_dev_name`
- 下拉 `id` 取值：13000=3000；14000=4000；15000=5000；16000=6000；17000=7000；18000=8000；19000=9000
- 自动包含：typedef struct {\n typedef struct\n
- setup 注入：main_dev.dev_ main_dev.dev_
- 生成代码：`driver_dev_namevar_declare_typedef struct {uint32_t id;uint32_t end_id;}dev;__单个设备的起始ID和结束IDtypedef struct {uint32_t id;uint32_t end_id;}dev;//单个设备的起始ID和结束IDvar_declare_struct_M_de`

### `ir_learn_driver_end`

- 显示：添加学习结束 ID   播报语音
- 自动包含：//{playid:
- 生成代码：`var_declare___{playid:_voice:}//{playid:,voice:}`

### `ir_learn_driver_key`

- 显示：匹配按键
- 值输入：`ASR`
- 生成代码：`//{playid:99999,voice:}`

### `ir_learn_init`

- 显示：  红外学习库初始化
- 自动包含：extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n //{ID:10805,keyword:"命令词",ASR:"打开空调",ASRTO:"马上打开空调"}\n//{ID:10806,keyword:"命令词",ASR:"关闭空调",ASRTO:"关闭空调"}\n//{ID:10807,keyword:"命令词",ASR:"空调高速风",ASRTO:"马上执行"}\n//{ID:10808,keyword:"命令词",ASR:"空调中速风",ASRTO:"马上执行"}\n//{ID:10809,keyword:"命令词",ASR:"空调低速风",ASRTO:"马上执行"}\n//{ID:10810,keyword:"命令词",ASR:"自动风速",ASRTO:"马上执行"}\n//{ID:10811,keyword:"命令词",ASR:"停止扫风",ASRTO:"马上执行"}\n//{ID:10812,keyword:"命令词",ASR:"开启扫风",ASRTO:"马上执行"}\n//{ID:10813,keyword:"命令词",ASR:"十九度",ASRTO:"马上执行"}\n//{ID:10814,keyword:"命令词",ASR:"二十度",ASRTO:"马上执行"}\n//{ID:10815,keyword:"命令词",ASR:"二十一度",ASRTO:"马上执行"}\n//{ID:10816,keyword:"命令词",ASR:"二十二度",ASRTO:"马上执行"}\n//{ID:10817,keyword:"命令词",ASR:"二十三度",ASRTO:"马上执行"}\n//{ID:10818,keyword:"命令词",ASR:"二十四度",ASRTO:"马上执行"}\n//{ID:10819,keyword:"命令词",ASR:"二十五度",ASRTO:"马上执行"}\n//{ID:10820,keyword:"命令词",ASR:"二十六度",ASRTO:"马上执行"}\n//{ID:10821,keyword:"命令词",ASR:"二十七度",ASRTO:"马上执行"}\n//{ID:10822,keyword:"命令词",ASR:"二十八度",ASRTO:"马上执行"}\n//{ID:10823,keyword:"命令词",ASR:"二十九度",ASRTO:"马上执行"}\n//{ID:10824,keyword:"命令词",ASR:"三十度",ASRTO:"马上执行"}\n//{ID:10825,keyword:"命令词",ASR:"制冷模式",ASRTO:"马上执行"}\n//{ID:10826,keyword:"命令词",ASR:"制热模式",ASRTO:"马上执行"}\n//{ID:10827,keyword:"命令词",ASR:"送风模式",ASRTO:"马上执行"}\n//{ID:10828,keyword:"命令词",ASR:"除湿模式",ASRTO:"马上执行"}\n//{ID:10829,keyword:"命令词",ASR:"自动模式",ASRTO:"马上执行"}\n//{ID:10830,keyword:"命令词",ASR:"十六度",ASRTO:"马上执行"}\n//{ID:10831,keyword:"命令词",ASR:"十七度",ASRTO:"马上执行"}\n//{ID:10832,keyword:"命令词",ASR:"十八度",ASRTO:"马上执行"}\n//{ID:10868,keyword:"命令词",ASR:"上下扫风",ASRTO:"马上执行"}\n//{ID:10869,keyword:"命令词",ASR:"左右扫风",ASRTO:"马上执行"}\n//{ID:10870,keyword:"命令词",ASR:"停止上下扫风",ASRTO:"马上执行"}\n//{ID:10871,keyword:"命令词",ASR:"停止左右扫风",ASRTO:"马上执行"}\n//{ID:10872,keyword:"命令词",ASR:"升高温度",ASRTO:"马上执行"}\n//{ID:10873,keyword:"命令词",ASR:"降低温度",ASRTO:"马上执行"} \n//{ID:10874,keyword:"命令词",ASR:"增加风速",ASRTO:"马上执行"} \n//{ID:10875,keyword:"命令词",ASR:"减小风速",ASRTO:"马上执行"} \n
- 生成代码：`var_declare_extern "C" {     #include "ir_data_h" } extern stIrPinInfo ir_driver_info;extern "C" {     #include "ir_data.h" } extern stIrPinInfo ir_driver_info;var_declare___{ID:10`

### `ir_learn_return`

- 显示：红外返回类型 红外返回值指针*
- 值输入：`type`, `value`
- 语句槽：`name`
- 自动包含：extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n extern "C"\n{\n   int device_common_sendmsg(int  
- 生成代码：`namevar_declare_extern "C" {     #include "ir_data_h" } extern stIrPinInfo ir_driver_info;extern "C" {     #include "ir_data.h" } extern stIrPinInfo ir_driver_info;var_declare_exte`

### `ir_learn_return_data`

- 显示：从 获取匹配设备的红外数据
- 值输入：`NAME`
- 生成代码：`((ir_data_t*))`

### `ir_learn_send`

- 显示：空调红外发送 ID   指令
- 值输入：`id`, `commond`
- 生成代码：`ir_data_Air_Send_Ctl(,);`

### `learn_value_id`

- 下拉 `NAME` 取值：空调类型=2；其他类型=1

### `tv_learn_send`

- 显示：红外码发送数据  &
- 值输入：`data`
- 生成代码：`ir_Send_IR(&);`

## OLED12864（id=534, v0.0.2, 适用: asr_pro）— 13 块

### `oled12864_bmp_hd`


### `oled12864_clear_hd`

- 显示：OLED清屏
- 自动包含：#include "
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"OLED12864.oled_clear();//OLED清屏`

### `oled12864_display_hd`

- 显示：OLED更新显示
- 自动包含：#include "
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"OLED12864.oled_display();//OLED更新显示`

### `oled12864_init_hd`

- 显示：OLED初始化 SDA SCL 设备地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#include " SSD_OLED12864 
- setup 注入：OLED12864.begin(
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"var_declare_SSD_OLED12864OLED12864__);SSD_OLED12864OLED12864(,);OLED12864_begin_OLED12864.begin();`

### `oled12864_show_bmp_hd`

- 显示：OLED显示图片 起始坐标X Y 图片宽度 图片高度
- 值输入：`bmp`, `x0`, `y0`, `x1`, `y1`
- 自动包含：#include "
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"OLED12864.show_picture(,,,,);`

### `oled12864_show_char_hd`

- 显示：OLED显示字符 坐标X Y 字符大小
- 值输入：`char`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include " #define 
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"define_ASC2_#defineASC2_OLED12864.oled_show_char(,,,);`

### `oled12864_show_circle_hd`

- 显示：OLED 圆心坐标X0 Y0 半径
- 值输入：`x0`, `y0`, `r`
- 下拉 `FILL` 取值：绘制圆形=draw_circle；填充圆形=fill_circle
- 自动包含：#include "
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"OLED12864.(,,,1);`

### `oled12864_show_float_hd`

- 显示：OLED显示小数 精度 坐标X Y 字符大小
- 值输入：`num`, `x`, `y`
- 下拉 `precision` 取值：1位=1；2位=2；3位=3；4位=4
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include " #define 
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"define_ASC2_#defineASC2_OLED12864.oled_show_float(,,,,);`

### `oled12864_show_font_hd`

- 显示：OLED显示汉字 坐标X Y 字体大小
- 值输入：`string`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include " #define 
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"define_ASC2_#defineASC2_OLED12864.OLED12864_draw_hanzi_(,,);`

### `oled12864_show_line_hd`

- 显示：OLED 坐标X0 Y0 坐标X1 Y1
- 值输入：`x0`, `y0`, `x1`, `y1`
- 下拉 `NAME` 取值：绘制线段=draw_line；绘制矩形框=draw_rectangle；填充矩形=fill_rectangle
- 自动包含：#include "
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"OLED12864.(,,,,1);`

### `oled12864_show_num_hd`

- 显示：OLED显示数字 坐标X Y 字符大小
- 值输入：`num`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include " #define 
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"define_ASC2_#defineASC2_OLED12864.oled_show_num(,,,);`

### `oled12864_show_string_hd`

- 显示：OLED显示字符串 坐标X Y 字符大小
- 值输入：`string`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include " #define 
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"define_ASC2_#defineASC2_OLED12864.oled_show_string(,,,);`

### `oled12864_show_triangel_hd`

- 显示：OLED 坐标X0 Y0 坐标X1 Y1 坐标X2
- 值输入：`x0`, `y0`, `x1`, `y1`, `x2`, `y2`
- 下拉 `NAME` 取值：绘制三角形=draw_triangle；填充三角形=fill_triangle
- 自动包含：#include "
- 生成代码：`include_myLib_SSD1306_OLED12864#include "myLib/SSD1306_OLED12864.h"OLED12864.(,,,,,,1);`

## 无线接收（id=310, v0.0.5, 适用: twen_asr/asr_pro）— 6 块

### `rcswitch_available`

- 显示：无线接收到数据?
- 值输入：`ioinput`
- 生成代码：`myswitch_.available()`

### `rcswitch_bitlen`

- 显示：获取接收数据的长度 在引脚
- 值输入：`ioinput`
- 生成代码：`myswitch_.getReceivedBitlength()`

### `rcswitch_init`

- 显示：无线接收初始化 引脚 编码
- 值输入：`ioinput`
- 下拉 `Protocol` 取值：1527=RCSwitch
- 自动包含：#include "
- 生成代码：`include_asr_rcswitch#include "asr_rcswitch.h"var_declare_myswitch_myswitch_myswitch_.enableReceive();\r`

### `rcswitch_protocol`

- 显示：获取接收的协议类型 在引脚
- 值输入：`ioinput`
- 生成代码：`myswitch_.getReceivedProtocol()`

### `rcswitch_resetavailable`

- 显示：无线清空接收标志
- 值输入：`ioinput`
- 生成代码：`myswitch_.resetAvailable();\r`

### `rcswitch_value`

- 显示：获取无线接收数值 引脚
- 值输入：`ioinput`
- 生成代码：`myswitch_.getReceivedValue()`

## 常用算法（id=485, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch32v208/ch57x/custom_51）— 1 块

### `ca_get_sum_check`

- 显示：获取 校验 数组 长度
- 值输入：`ptr`, `size`
- 下拉 `algorithm` 取值：累加和=sum_check；CRC8=crc8；CRC8(0xBA)=crc8_BA；CRC16=crc16；CRC32=crc32；djb2=djb2
- 自动包含：#include "
- 生成代码：`include_myLib_common_algorithm#include "myLib/common_algorithm.h"ca_get_(,)`

## SH1106（id=560, v0.0.2, 适用: twen_asr/asr_pro）— 19 块

### `ssd1106_clear`

- 显示：SH1106清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.clear();`

### `ssd1106_color`

- 下拉 `color` 取值：灭=0；亮=1
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"`

### `ssd1106_display`

- 显示：SH1106更新显示
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.display();`

### `ssd1106_drawcircle`

- 显示：SH1106绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106._circle(,,,);`

### `ssd1106_drawline`

- 显示：SH1106画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.draw_line(,,,,);`

### `ssd1106_drawpoint`

- 显示：SH1106画点坐标 X Y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.draw_point(,,);`

### `ssd1106_drawrect`

- 显示：SH1106绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106._rectangle(,,,,);`

### `ssd1106_init`

- 显示：SH1106初始化(软件IIC) 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `ADDR`
- 自动包含：#define  #include "myLib/asr_sh1106.h"
- 生成代码：`define_ASC2_12#defineASC2_12include_SH1106#include "myLib/asr_sh1106.h"include_SH1106_classSH1106 sh1106(,,,);sh1106.begin();`

### `ssd1106_init_har`

- 显示：SH1106初始化(硬件IIC) 宽度 高度 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `ADDR`
- 自动包含：#define  #define 
- 生成代码：`define_ASC2_12#defineASC2_12define_SH1106_USE_HARDIIC#defineSH1106_USE_HARDIICinclude_SH1106#include "myLib/asr_sh1106.h"include_SH1106_classSH1106 sh1106(,);sh1106.begin();//CH32V`

### `ssd1106_print`

- 显示：SH1106打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.();`

### `ssd1106_roundrect`

- 显示：SH1106绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106._round_rect(,,,,,);`

### `ssd1106_set_direction`

- 显示：SH1106设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.set_direction();`

### `ssd1106_set_text_color`

- 显示：SH1106设置打印状态
- 值输入：`color`
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.set_text_color(,);`

### `ssd1106_setcursor`

- 显示：SH1106设置光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.set_cursor(,);`

### `ssd1106_settextsize`

- 显示：SH1106设置打印字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define  #include "myLib/asr_sh1106.h"
- 生成代码：`define_ASC2_#defineASC2_include_SH1106#include "myLib/asr_sh1106.h"sh1106.set_text_size();`

### `ssd1106_setwrap`

- 显示：SH1106打印自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.set_text_wrap();`

### `ssd1106_showfont`

- 显示：SH1106显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.draw_hanzi_();`

### `ssd1106_showpicture`

- 显示：SH1106显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106.show_picture(,,,,);`

### `ssd1106_triangle`

- 显示：SH1106绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/asr_sh1106.h"
- 生成代码：`include_SH1106#include "myLib/asr_sh1106.h"sh1106._triangle(,,,,,,);`

## MP3模块（id=305, v0.0.4, 适用: twen_asr/asr_pro）— 9 块

### `asr_mp3_cmd`

- 显示：MP3模块
- 下拉 `chuankou` 取值：UART0= Serial；UART1= Serial1；UART2= Serial2
- 下拉 `CMD` 取值：下一首=0x01；上一首=0x02；音量+=0x04；音量-=0x05；播放=0x0D；暂停=0x0E；停止播放=0x16；进入睡眠=0x0A；模块复位=0x0C；停止插播，播放背景=0x15；查询音量=0x43；查询当前 EQ=0x44；TF 当前曲目=0x4C

### `asr_mp3_cmd1`

- 显示：MP3模块 命令反馈(0关1开) 数据
- 值输入：`dta`
- 下拉 `chuankou` 取值：UART0= Serial；UART1= Serial1；UART2= Serial2
- 下拉 `CMD` 取值：指定曲目(1~2999)=0x03；音量(1~30)=0x06；指定 EQ0/1/2/3/4/5=0x07；环指定曲目播放(1~2999)=0x08；指定播放设1/2/3/4/5(U/SD/AUX/SLEEP/FLASH)=0x09；指定文件夹播放1-10(需要自己设定)=0x0F；全部循环播放(0停1开始）=0x11；指定 MP3文件夹曲目(0~9999)=0x12；插播广告(0~9999)=0x13；查询文件夹曲目总数=0x4E
- 下拉 `DEL` 取值：0=0x00；1=0x01

### `asr_mp3_cmd2`

- 显示：命令反馈(0关1开) 文件夹(1~10) 曲目(1~1999)
- 值输入：`wjj`, `dta`
- 下拉 `chuankou` 取值：UART0= Serial；UART1= Serial1；UART2= Serial2
- 下拉 `CMD` 取值：指定文件夹和曲目播放=0x14
- 下拉 `DEL` 取值：0=0x00；1=0x01

### `asr_mp3_cmd_sz`

- 显示：CMD值
- 下拉 `cmd` 取值：初始化中=0x01；当前处于睡眠模式=0x02；串口接收错误=0x03；校验出错=0x04；指定文件超范围=0x05；未找到指定的文件=0x06；插播指令错误=0x07；插入优盘=0x01；插入内存卡=0x02；插入内存卡优盘=0x03；拔出优盘=0x01；拔出内存卡=0x02

### `asr_mp3_cmdzl`

- 显示：CMD
- 下拉 `cmd` 取值：错误=0x40；应答=0x41；播放结束=0x3D；TF卡插入=0x3A；TF卡拔出=0x3B；音量=0x43；当前 EQ=0x44；文件夹曲目总数=0x4C

### `asr_mp3_dq`

- 显示：读取MP3返回CMD指令

### `asr_mp3_dq1`

- 显示：读取MP3返回CMD值

### `asr_mp3_init`

- 显示：初始化MP3模块
- 下拉 `mcu` 取值：TWEN_ASR(UART0)=Serial.begin(9600);  ；TWEN_ASR(UART1)=Serial1.begin(9600);  ；ASRPRO(UART0)=  Serial.begin(9600);     setPinFun(13,SECOND_FUNCTION);   setPinFun(14,SECOND_FUNCTION);；ASRPRO(UART1)=   Serial1.begin(9600);       setPinFun(2,FORTH_FUNCTION);   setPinFun(3,FORTH_FUNCTION);；ASRPRO(UART3)=   Serial2.begin(9600);     setPinFun(5,FORTH_FUNCTION);   setPinFun(6,FORTH_FUNCTION);
- 自动包含：#include " unsigned char i;
- 生成代码：`include_myLib_asr_mp3#include "myLib/asr_mp3.h"var_declare_unsigned char i;unsigned char i;`

### `asr_mp3_rx`

- 显示：查询MP3是否有返回数据
- 下拉 `chuankou` 取值：UART0= Serial；UART1= Serial1；UART2= Serial2

## 多功能按键（id=476, v0.0.1, 适用: tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch32v208/ch57x）— 1 块

### `onebutton_interrupt`

- 显示：多功能按键 电平触发 执行
- 值输入：`PIN`, `STATE`
- 语句槽：`DO`
- 下拉 `mode` 取值：单击=attachClick；双击=attachDoubleClick；多击=attachMultiClick；长按开始=attachLongPressStart；长按中=attachDuringLongPress；长按结束=attachLongPressStop
- 自动包含：#include " OneButton button_
- setup 注入：button_ button_
- 生成代码：`DOinclude_myLib_OneButton#include "myLib/OneButton.h"button__beginbutton_.begin();button____button_.(_);var_declare_OneButton button_OneButton button_(,falsetrue);_void_() {}asr_pr`

## 结构体（id=459, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch32v208/ch57x/custom_51）— 5 块

### `struct_declare`

- 显示：声明 为结构体
- 生成代码：`**var_declare_variables_`

### `struct_declare_member`

- 显示：声明 为
- 生成代码：`**`

### `struct_definition`

- 显示：初始化结构体
- 语句槽：`DO`
- 自动包含：typedef struct {\n
- 生成代码：`DOvar_declare_typedef struct {}typedef struct {}`

### `struct_get_member`

- 显示：结构体变量 成员
- 生成代码：`****.`

### `struct_set_member`

- 显示：赋值结构体变量 成员 为
- 值输入：`VALUE`
- 生成代码：`****.=`

## LB语音基础库（id=571, v2.0.4, 适用: asr_pro）— 8 块

### `lb_yu_yin_ciss_get`

- 下拉 `N0` 取值：获取播报状态(1播报中,0无播报)=ciss_get(16)；待开发=0；... ...=0
- 自动包含：#define  #include "
- 生成代码：`define_LB_YU_YIN_CISS_EN 1#defineLB_YU_YIN_CISS_EN 1include_mylib_LB_YuYinKu1A#include "mylib/LB_YuYinKu1A.h"`

### `lb_yu_yin_gpio_super`

- 显示：LB 引脚 立即设为
- 下拉 `OPT0` 取值：PA0(不支持开漏)=0；PA1(不支持开漏)=1；PA2=2；PA3=3；PA4(板上已有5V外部上拉)=4；PA5=5；PA6=6；PB5(下载口不推荐)=13；PB6(下载口不推荐)=14；PC4(不支持开漏)=20
- 下拉 `OPT1` 取值：强推高(近似3.3V,最大2mA)=0；强拉低(近似0V,最大2mA)=1；开漏悬空(适合低电平吸合型继电器模块的关闭,但PA0,1,PC4无效)=2；开漏强拉低(PA0,1,PC4无效,最大3mA)=3；输入模式悬空(适合低电平吸合型继电器模块的关闭)=4；输入模式(内上拉)=5；输入模式(内下拉)=6
- 生成代码：`,FIRST_FUNCTION,SECOND_FUNCTION)setPinFun();,output),input)pinMode(dpmu_set_adio_reuse(,DIGITAL_MODE);],DPMU_IO_PULL_DISABLE)],DPMU_IO_PULL_UP)],DPMU_IO_PULL_DOWN)dpmu_set_io_pull(`

### `lb_yu_yin_task_boxa`

- 显示：LB独立程序框 命名为 此框适合执行高强度独立任务。循环执行间隔mS
- 值输入：`PIN0`, `PIN1`
- 语句槽：`N0`
- 下拉 `OP0` 取值：有消息时,触发执行一次=0；循环执行,无需消息触发=1
- 自动包含：QueueHandle_t LB_ms void LB_TaskFun_
- 生成代码：`N0var_declare_QueueHandle_t LB_ms=NULL;QueueHandle_t LB_ms=NULL;var_declare_void LB_TaskFun__);void LB_TaskFun_();,"LB_TaskFun_"var_declare_void LB_TaskFunInit_LB_ms=xQueueCreate(5`

### `lb_yu_yin_task_queue_receive`

- 显示：当前消息值
- 生成代码：`LB_Tmp_msData`

### `lb_yu_yin_task_queue_receive_new`

- 显示：强行读取独立程序框 中的消息值,存入
- 值输入：`PIN0`, `PIN1`
- 生成代码：`xQueueReceive(LB_ms,&,0)`

### `lb_yu_yin_task_queue_send`

- 显示：向LB独立框 发送消息
- 值输入：`PIN0`, `PIN1`
- 自动包含：uint32_t  LB_TmpmsDat
- 生成代码：`var_declare_uint32_t  LB_TmpmsDatuint32_t  LB_TmpmsDatLB_TmpmsDat=xQueueSend(LB_ms,&LB_TmpmsDat,0);`

### `lbm11_yuyinbobaoidjiudi`

- 显示：LB就地播报语音ID : 等播报完 打断播报
- 值输入：`mIDHao`
- 下拉 `mDengDai` 取值：否=,false；是=,true
- 下拉 `mDaDuan` 取值：否=,false);；是=,true);
- 自动包含：#include "
- 生成代码：`include_mylib_LB_YuYinKu1A#include "mylib/LB_YuYinKu1A.h"F11_BoBaoIDJiuDi0(`

### `lbm1a_yuyingongyongid_array`

- 显示：识别ID分组名(不能与其它组名重复) 内容如下 如果识别ID为以上数组中之一，执行下列程序
- 语句槽：`codetxt`
- 自动包含：uint32_t 
- 生成代码：`codetxtG1A__Listvar_declare_uint32_t[]={};//识别ID分组for(uint32_t i=0;i<sizeof()/4;i++){if(snid==[i]){break;} }`

## ESP-BLE（id=410, v0.0.2, 适用: twen_asr/asr_pro/asr_mcu）— 28 块

### `espble_adv_start`

- 显示：ESP-BLE 开始广播
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.adv_start()`

### `espble_adv_stop`

- 显示：ESP-BLE 停止广播
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.adv_stop()`

### `espble_begin`

- 显示：ESP-BLE 初始化
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include " ESPBLE ble_
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"var_declare_ESPBLE ble__&ESPBLE ble_(&);ble_.begin();`

### `espble_check`

- 显示：ESP-BLE 是否连接
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.check()`

### `espble_checkmessage`

- 显示：ESP-BLE 处理消息并返回消息类型
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.checkMessage()`

### `espble_exitsppmode`

- 显示：ESP-BLE 退出SPP模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.exitSPPMode()`

### `espble_gatts_indicate`

- 显示：ESP-BLE 发送indicate
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.GATTS_indicate()`

### `espble_gatts_notify`

- 显示：ESP-BLE 发送notify
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.GATTS_notify()`

### `espble_gatts_set_attr`

- 显示：ESP-BLE 设置特征值 服务序号 服务特征序号 数据
- 值输入：`srv`, `char`, `str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.GATTS_set_ATTR(,,)`

### `espble_gatts_set_attrdesc`

- 显示：ESP-BLE 设置特征描述符值 服务序号 服务特征序号 特征描述符序号 数据
- 值输入：`srv`, `char`, `desc`, `str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.GATTS_set_ATTRdesc(,,,)`

### `espble_gatts_start`

- 显示：ESP-BLE 创建并开启内置服务
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.GATTS_start()`

### `espble_getcharid`

- 显示：ESP-BLE 获取特征序号
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.getCharID()`

### `espble_getclientaddr`

- 显示：ESP-BLE 获取客户端设备地址
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.getClientAddr()`

### `espble_getgmr`

- 显示：ESP-BLE 查询版本信息
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.getGMR()`

### `espble_getmessage`

- 显示：ESP-BLE 获取消息
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.getMessage()`

### `espble_getserverid`

- 显示：ESP-BLE 获取服务序号
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.getServerID()`

### `espble_getstate`

- 下拉 `stus` 取值：客户端连接=BLE_CONNECTED；接收到消息=BLE_NEW_MESSAGE；NOTIFY开启=BLE_NOTIFY_OPEN；NOTIFY关闭=BLE_NOTIFY_CLOSE；INDICATE开启=BLE_INDICATE_OPEN；INDICATE关闭=BLE_INDICATE_CLOSE；空闲=ESPBLE_IDLE

### `espble_hidinit`

- 显示：ESP-BLE HID初始化
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.HIDInit()`

### `espble_hidsendkb`

- 显示：ESP-BLE 发送键盘信息
- 值输入：`skey1`, `skey2`, `key`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.HIDSendKB(,,0,0,0,0,0);`

### `espble_hidsendmus`

- 显示：ESP-WIFI 发送鼠标信息 X Y 滑轮滚动 后
- 值输入：`x`, `y`, `wheel`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `buttons` 取值：无点击事件=0；单击左键=1；单击右键=2；单击中键=4
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.HIDSendMus(,,,)`

### `espble_kb1_enum`

- 下拉 `port` 取值：无=0；Ctrl=1；Shift=2；Alt=4；Windows=8

### `espble_kb2_enum`


### `espble_reset`

- 显示：ESP-BLE 复位
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.reset()`

### `espble_restore`

- 显示：ESP-BLE 恢复出厂设置
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.restore()`

### `espble_set_adv_data`

- 显示：ESP-BLE 设置广播数据
- 值输入：`dat`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.set_adv_data()`

### `espble_set_name`

- 显示：ESP-BLE 设置设备名称
- 值输入：`name`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.set_name()`

### `espble_setmode`

- 显示：ESP-BLE 设置模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `mode` 取值：注销BLE=ESPBLE_CANCE；client角色=ESPBLE_CLIENT；server角色=ESPBLE_SERVER
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.setMode()`

### `espble_setsppmode`

- 显示：ESP-BLE 进入SPP模式 TX服务序号 TX服务特征序号 RX服务序号 RX服务特征序号
- 值输入：`tx_service_index`, `tx_char_index`, `rx_service_index`, `rx_char_index`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_BLE#include "myLib/ESP_BLE.h"ble_.setSPPMode(,,,)`

## ModbusSlave（id=320, v0.0.4, 适用: twen_asr/asr_pro）— 20 块

### `mb_func_enabled`

- 显示：Modbus 从机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbslavegetcoil`

- 显示：Modbus从机 获取线圈值 地址
- 值输入：`addr`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.GetCoil()`

### `mbslavegetdisc`

- 显示：Modbus从机 获取离散量值 地址
- 值输入：`addr`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.GetDisc()`

### `mbslavegetholdreg`

- 显示：Modbus从机 获取保持寄存器值 地址
- 值输入：`addr`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.GetHoldReg()`

### `mbslavegetinputreg`

- 显示：Modbus从机 获取输入寄存器值 地址
- 值输入：`addr`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.GetInputReg()`

### `mbslaveinit`

- 显示：Modbus 从机初始化 波特率 校验方式 从机地址
- 值输入：`baud`, `slaveaddr`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `eparity` 取值：无校验=UART_Parity_No；偶校验=UART_Parity_Even；奇校验=UART_Parity_Odd
- 自动包含：#include "mylib/MB_Slave.h" MBSlave mbSlave_
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"include_modbus_slave_classMBSlave mbSlave_(,&,,);mbSlave_.Init();`

### `mbslaveinit1`

- 显示：Modbus 从机初始化 波特率 校验方式 从机地址 RS485控制脚 发送有效电平
- 值输入：`baud`, `slaveaddr`, `rs485_pin`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `eparity` 取值：无校验=UART_Parity_No；偶校验=UART_Parity_Even；奇校验=UART_Parity_Odd
- 下拉 `level` 取值：1=1；0=0
- 自动包含：#include "mylib/MB_Slave.h" MBSlave mbSlave_
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"include_modbus_slave_classMBSlave mbSlave_(,&,,,,);mbSlave_.Init();`

### `mbslavepoll`

- 显示：Modbus从机 轮询函数
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.Poll();`

### `mbslavesetcoil`

- 显示：Modbus从机 设置线圈值 地址 值
- 值输入：`addr`, `vol`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.SetCoil(,);`

### `mbslavesetdisc`

- 显示：Modbus从机 设置离散量值 地址 值
- 值输入：`addr`, `vol`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.SetDisc(,);`

### `mbslavesetholdreg`

- 显示：Modbus从机 设置保持寄存器值 地址 值
- 值输入：`addr`, `vol`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.SetHoldReg(,);`

### `mbslavesetinputreg`

- 显示：Modbus从机 设置输入寄存器值 地址 值
- 值输入：`addr`, `vol`
- 下拉 `UART` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave_.SetInputReg(,);`

### `s_coil_ncoils`

- 显示：Modbus从机 设置线圈数量
- 自动包含：#define S_COIL_NCOILS 
- 生成代码：`include_mylib_coilsnum#define S_COIL_NCOILS`

### `s_coil_start`

- 显示：Modbus从机 设置线圈初始地址
- 值输入：`addr`
- 自动包含：#define S_COIL_START 
- 生成代码：`include_mylib_coils_start#define S_COIL_START`

### `s_discrete_input_ndiscretes`

- 显示：Modbus从机 设置离散量输入数量
- 自动包含：#include "mylib/MB_Slave.h" #define S_DISCRETE_INPUT_NDISCRETES 
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"include_mylib_discnum#define S_DISCRETE_INPUT_NDISCRETES`

### `s_discrete_input_start`

- 显示：Modbus从机 设置离散量初始地址
- 值输入：`addr`
- 自动包含：#define S_DISCRETE_INPUT_START 
- 生成代码：`include_mylib_disc_start#define S_DISCRETE_INPUT_START`

### `s_reg_holding_nregs`

- 显示：Modbus从机 设置保持寄存器数量
- 自动包含：#include "mylib/MB_Slave.h" #define S_REG_HOLDING_NREGS 
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"include_mylib_holdnum#define S_REG_HOLDING_NREGS`

### `s_reg_holding_start`

- 显示：Modbus从机 设置保持寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_HOLDING_START 
- 生成代码：`include_mylib_holdreg_start#define S_REG_HOLDING_START`

### `s_reg_input_nregs`

- 显示：Modbus从机 设置输入寄存器数量
- 自动包含：#include "mylib/MB_Slave.h" #define S_REG_INPUT_NREGS 
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"include_mylib_reginnum#define S_REG_INPUT_NREGS`

### `s_reg_input_start`

- 显示：Modbus从机 设置输入寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_INPUT_START 
- 生成代码：`include_mylib_inputreg_start#define S_REG_INPUT_START`

## ESP-WIFI-EX（id=469, v0.0.1, 适用: asr_pro）— 37 块

### `asr_esp8266_ex_getworkingid`

- 显示：ESP-WIFI-EX 获取多连接ID
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.getWorkingID()`

### `espwifi_ex_begin`

- 显示：ESP-WIFI-EX 初始化
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include " ESPWIFI wifi_
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"var_declare_ESPWIFI wifi__&ESPWIFI wifi_(&);wifi_.begin();`

### `espwifi_ex_check`

- 显示：ESP-WIFI-EX 是否连接
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.check()`

### `espwifi_ex_checkconfigmessage`

- 显示：ESP-WIFI-EX 检测配网消息并返回当前状态
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.checkConfigMessage()`

### `espwifi_ex_checkmessage`

- 显示：ESP-WIFI-EX 处理消息并返回当前状态
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.checkMessage()`

### `espwifi_ex_closesmartconfig`

- 显示：ESP-WIFI-EX 关闭智能配网
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.closeSmartConfig();`

### `espwifi_ex_closewebconfig`

- 显示：ESP-WIFI-EX 关闭网页配网
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.closeWebConfig();`

### `espwifi_ex_connectap`

- 显示：ESP-WIFI-EX 连接WIFI 账号 密码
- 值输入：`ssid`, `passwd`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.connectAP(,)`

### `espwifi_ex_connectserver`

- 显示：ESP-WIFI-EX 连接服务器   网络类型 服务器IP 服务器端口
- 值输入：`ip`, `ComNum`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `enumE` 取值：TCP=enumTCP；UDP=enumUDP
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.connectServer(,,)`

### `espwifi_ex_enable_multipleid`

- 显示：ESP-WIFI-EX 设置为
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `enumEnUnvarnishTx` 取值：单连接=Single；多连接=Multi
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.setConnect();`

### `espwifi_ex_enableap`

- 显示：ESP-WIFI-EX 配置AP参数   账号 密码 通道号 加密方式
- 值输入：`ssid`, `pwd`, `chl`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `ecn` 取值：OPEN=OPEN；WPA_PSK=WPA_PSK；WPA2_PSK=WPA2_PSK；WPA_WPA2_PSK=WPA_WPA2_PSK
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.enableAP(,,,);`

### `espwifi_ex_exitpuredatamode`

- 显示：ESP-WIFI-EX 退出透传模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.exitPureDataMode();`

### `espwifi_ex_freertos_vtaskcreate`

- 显示：新建线程 任务函数 任务名 任务句柄 堆栈大小 优先级
- 值输入：`usStackDepth`, `uxPriotiry`
- 自动包含：static TaskHandle_t 
- 生成代码：`var_declare_static TaskHandle_t= NULL; __任务句柄static TaskHandle_t= NULL; //任务句柄xTaskCreate(,"",,NULL,,&);`

### `espwifi_ex_getcwlap`

- 显示：ESP-WIFI-EX 查询附近WIFI
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.getCWLAP()`

### `espwifi_ex_getgmr`

- 显示：ESP-WIFI-EX 查询版本信息
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.getGMR()`

### `espwifi_ex_getip`

- 显示：ESP-WIFI-EX 查询本地IP地址
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.getIP()`

### `espwifi_ex_getmessage`

- 显示：ESP-WIFI-EX 获取消息
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.getMessage()`

### `espwifi_ex_getstate`

- 下拉 `stus` 取值：空闲=ESP_IDLE；接收到服务器数据=TCPIP_NEW_MESSAGE；服务已关闭=TCPIP_CLOSED；客户端连接(模块作为服务器)=TCPIP_CLIENT_ON；MQTT接收到主题消息=MQTT_RECV_TOPIC；智能配网已成功连接=WIFI_SMARTCONFIG_COMPLETE；网页配网已成功连接=WIFI_WEBCONFIG_COMPLETE；网页配网处理中=WIFI_WEBCONFIG_EXECUTEING；智能配网处理中=WIFI_AIRKISSING

### `espwifi_ex_gettopicname`

- 显示：ESP-WIFI-EX 获取接收到的主题名
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.getTopicName()`

### `espwifi_ex_http_get`

- 显示：ESP-WIFI-EX GET请求网址
- 值输入：`url`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.http_get()`

### `espwifi_ex_http_post`

- 显示：ESP-WIFI-EX POST请求网址 提交的数据
- 值输入：`url`, `dat`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.http_post(,)`

### `espwifi_ex_mqttclean`

- 显示：ESP-WIFI-EX MQTT断开连接
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.MQTTClean();`

### `espwifi_ex_mqttclient`

- 显示：ESP-WIFI-EX MQTT client_id user password keepalive
- 值输入：`id`, `user`, `pswd`, `keepalive`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.MQTTClient(,,,);`

### `espwifi_ex_mqttconnect`

- 显示：ESP-WIFI-EX 连接MQTT server port
- 值输入：`server`, `port`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.MQTTConnect(,);`

### `espwifi_ex_mqttpublish`

- 显示：ESP-WIFI-EX MQTT发送 至   主题
- 值输入：`str`, `topic`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.MQTTPublish(,);`

### `espwifi_ex_mqttsubscribe`

- 显示：ESP-WIFI-EX MQTT订阅主题
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.MQTTSubscribe();`

### `espwifi_ex_mqttunsubscribe`

- 显示：ESP-WIFI-EX MQTT取消订阅主题
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.MQTTUnSubscribe();`

### `espwifi_ex_null`

- 显示：NULL
- 生成代码：`NULL`

### `espwifi_ex_opensmartconfig`

- 显示：ESP-WIFI-EX 开启智能配网
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.openSmartConfig()`

### `espwifi_ex_opentcpserver`

- 显示：ESP-WIFI-EX 创建TCP服务器 端口 超时时间
- 值输入：`port`, `timeout`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.openTCPServer(,);`

### `espwifi_ex_openwebconfig`

- 显示：ESP-WIFI-EX 开启网页配网
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.openWebConfig()`

### `espwifi_ex_reset`

- 显示：ESP-WIFI-EX 模块复位
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2

### `espwifi_ex_restore`

- 显示：ESP-WIF-EX 恢复出厂设置
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.restore()`

### `espwifi_ex_sendmessage`

- 显示：ESP-WIFI-EX 发送字符串(非透传模式)
- 值输入：`pStr`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.sendMessage();`

### `espwifi_ex_sendmessage_index`

- 显示：ESP-WIFI-EX 发送字符串(多连接) 网络连接号
- 值输入：`pStr`, `ucid`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.sendMessage(,)`

### `espwifi_ex_setmode`

- 显示：ESP-WIFI-EX 设置工作模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `mode` 取值：STA=WIFI_MODE_STATION；AP=WIFI_MODE_AP；STA+AP=WIFI_MODE_BOTH
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.setMode()`

### `espwifi_ex_setpuredatamode`

- 显示：ESP-WIFI-EX 进入透传模式
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include "
- 生成代码：`include_myLib_ESP_WIFI_EX#include "myLib/ESP_WIFI_EX.h"wifi_.setPureDataMode();`

## I2C（id=490, v0.0.3, 适用: twen_asr/asr_pro）— 6 块

### `ksoftiic_init`

- 显示：软件I2C初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include " KSoftIIC KSoftIIC_
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"var_declare_KSoftIIC KSoftIIC__KSoftIIC KSoftIIC__KSoftIIC__.begin(,);`

### `ksoftiic_read`

- 显示：软件I2C读数据 SDA SCL  
- 值输入：`SDA`, `SCL`
- 下拉 `last` 取值：应答=0；非应答=1
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.read()`

### `ksoftiic_restart`

- 显示：软件I2C发送重复起始信号 SDA SCL 地址
- 值输入：`SDA`, `SCL`, `addr`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.restart();`

### `ksoftiic_start`

- 显示：软件I2C发送起始信号 SDA SCL 地址
- 值输入：`SDA`, `SCL`, `addr`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.start();`

### `ksoftiic_stop`

- 显示：软件I2C发送停止信号 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.stop();`

### `ksoftiic_write`

- 显示：软件I2C写数据 SDA SCL 数据
- 值输入：`SDA`, `SCL`, `value`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.write();`

## 串口模块（id=306, v0.0.4, 适用: twen_asr/asr_pro/asr_mcu）— 2 块

### `asr_jq8900_cmd`

- 显示：JQ8900模块
- 下拉 `CMD` 取值：播放=Serial1.write(0xAA);Serial1.write(0x02);Serial1.write(0x00);Serial1.write(0xAC);；暂停=Serial1.write(0xAA);Serial1.write(0x03); Serial1.write(0x00);Serial1.write(0xAD);；停止播放=Serial1.write(0xAA);Serial1.write(0x04);Serial1.write(0x00);Serial1.write(0xAE);；上一文件夹目录=Serial1.write(0xAA);Serial1.write(0x0E);Serial1.write(0x00);Serial1.write(0xB8);；下一文件夹目录=Serial1.write(0xAA);Serial1.write(0x0F);Serial1.write(0x00);Serial1.write(0xB9);；下一首=Serial1.write(0xAA);Serial1.write(0x06);Serial1.write(0x00);Serial1.write(0xB0);；上一首=Serial1.write(0xAA); Serial1.write(0x05);Serial1.write(0x00);Serial1.write(0xAF);；音量+=Serial1.write(0xAA);Serial1.write(0x14);Serial1.write(0x00);Serial1.write(0xBE);；音量-=Serial1.write(0xAA);Serial1.write(0x15);Serial1.write(0x00);Serial1.write(0xBF);

### `asr_jq8900_init`

- 显示：初始化JQ8900_MP3模块
- 下拉 `chuankou` 取值：Serial1=Serial1.begin(9600);
- 自动包含：#include "
- 生成代码：`include_setup#include "setup.h"`

## ST7789（id=540, v0.0.3, 适用: asr_pro）— 23 块

### `set_direction_n`

- 显示：彩屏设置显示方向 列偏移量 行偏移量
- 值输入：`OFFSET_1`, `OFFSET_2`
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.set_direction(,,);`

### `st7789_80_init`

- 显示：ST7789初始化（80并口） W H RD WR RS
- 值输入：`W`, `H`, `RD`, `WR`, `RS`, `CS`, `RST`
- 下拉 `DATA` 取值：GPIOA=PA；GPIOB=PB
- 下拉 `H_l` 取值：(低8位)0-7=0
- 自动包含：#include " #define 
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"define_ST7789_DATA_PORT_TYPE#defineST7789_DATA_PORT_TYPEdefine_ST7789_USE_SPI_80_MODE 0#defineST7789_USE_SPI_80_MODE 0def`

### `st7789_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.clear();`

### `st7789_color`

- 下拉 `color` 取值：白色=ST7789_WHITE；黑色=ST7789_BLACK；蓝色=ST7789_BLUE；淡紫色=ST7789_BRED；青蓝色=ST7789_GBLUE；红色=ST7789_RED；洋红色=ST7789_MAGENTA；绿色=ST7789_GREEN；青色=ST7789_CYAN；黄色=ST7789_YELLOW；棕色=ST7789_BROWN；棕红色=ST7789_BRRED；灰色=ST7789_GRAY；深蓝色=ST7789_DARKBLUE；浅蓝色=ST7789_LIGHTBLUE；灰蓝色=ST7789_GRAYBLUE；浅绿色=ST7789_LIGHTGREEN；浅灰色=ST7789_LGRAY；浅灰蓝色=ST7789_LGRAYBLUE；浅棕蓝色=ST7789_LBBLUE
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"`

### `st7789_color_block`

- 生成代码：`0x`

### `st7789_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789._circle(,,,);`

### `st7789_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.draw_line(,,,,);`

### `st7789_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.draw_point(,,);`

### `st7789_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789._rectangle(,,,,);`

### `st7789_print`

- 显示：彩屏打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.();`

### `st7789_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789._round_rect(,,,,,);`

### `st7789_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.set_direction();`

### `st7789_set_rgb`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1

### `st7789_setbgmode`

- 显示：彩屏文本颜色与背景色
- 下拉 `bool` 取值：叠加=1；无叠加=0
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.set_bg_mode();`

### `st7789_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.set_cursor(,);`

### `st7789_settextcolor`

- 显示：彩屏设置文本颜色 背景颜色
- 值输入：`textcolor`, `textbgcolor`
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.set_text_color(,);`

### `st7789_settextsize`

- 显示：彩屏设置文本字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define 
- 生成代码：`define_ASC2_#defineASC2_tftlcd_ST7789.set_text_size();`

### `st7789_setwrap`

- 显示：彩屏文本自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.set_text_wrap();`

### `st7789_showfont`

- 显示：彩屏显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include " #define 
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"define_ASC2_#defineASC2_tftlcd_ST7789.draw_hanzi_();`

### `st7789_showpicture`

- 显示：彩屏显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789.show_picture(,,,,);`

### `st7789_showqrcode`

- 显示：彩屏显示二维码X Y 版本 纠错等级 信息
- 值输入：`x`, `y`
- 下拉 `size` 取值：1(21x21)=1；2(25x25)=2；3(29x29)=3；4(33x33)=4；5(37x37)=5；6(41x41)=6；7(45x45)=7；8(49x49)=8；9(53x53)=9；10(57x57)=10；11(61x61)=11；12(65x65)=12；13(69x69)=13；14(73x73)=14；15(77x77)=15；16(81x81)=16；17(85x85)=17；18(89x89)=18；19(93x93)=19；20(101x101)=20；21(101x101)=21；22(105x105)=22；23(109x109)=23；24(113x113)=24；25(117x117)=25；26(121x121)=26；27(125x125)=27；28(129x129)=28；29(133x133)=29；30(137x137)=30；31(141x141)=31；32(145x145)=32；33(149x149)=33；34(153x153)=34；35(157x157)=35；36(161x161)=36；37(165x165)=37；38(169x169)=38；39(173x173)=39；40(177x177)=40
- 下拉 `ecc` 取值：0=0；1=1；2=2；3=3
- 自动包含：#define 
- 生成代码：`define_QRCodeEnable#defineQRCodeEnabletftlcd_ST7789.show_qrcode(,,,,);`

### `st7789_soft_init`

- 显示：彩屏初始化（模拟SPI） W H SCL SDA RST
- 值输入：`W`, `H`, `SCL`, `SDA`, `RST`, `DC`, `CS`, `BLK`
- 下拉 `v` 取值：ST7789=ST7789_driver_command 1；ST7789_V2=ST7789_driver_command 0
- 自动包含：#define  #define 
- 生成代码：`define_ST7789_USE_SPI_80_MODE 1#defineST7789_USE_SPI_80_MODE 1define_#defineinclude_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"var_declare_ST7789 tftlcd_ST7789________);ST7`

### `st7789_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_ASPPRO_ST7789#include "myLib/ASPPRO_ST7789.h"tftlcd_ST7789._triangle(,,,,,,);`

## WS2812__A（id=431, v0.0.8, 适用: twen_asr/asr_pro）— 14 块

### `asr_ws2812_a_pixel_clear`

- 显示：RGB清除在
- 值输入：`port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_clear();`

### `asr_ws2812_a_pixel_init`

- 显示：初始化RGB共 个在
- 值输入：`num_leds`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812_A ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812_A ASR_WS2812_();ASR_WS2812_.pixel_init();`

### `asr_ws2812_a_pixel_set_all_color`

- 显示：全部RGB写入 亮度 (0~255) 在
- 值输入：`light`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.setBrightness();ASR_WS2812_.pixel_set_all_color(,,);`

### `asr_ws2812_a_pixel_set_all_color2`

- 显示：全部RGB写入 (0~255) R G B 在
- 值输入：`R`, `G`, `B`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_set_all_color(,,);`

### `asr_ws2812_a_pixel_set_color`

- 显示：第 个RGB写入 亮度 (0~255) 在
- 值输入：`num`, `light`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.setBrightness();ASR_WS2812_.pixel_set_color(,,,);`

### `asr_ws2812_a_pixel_set_color2`

- 显示：第 个RGB写入 (0~255) R G B 在
- 值输入：`num`, `R`, `G`, `B`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_set_color(,,,);`

### `asr_ws2812_a_pixel_show`

- 显示：RGB显示在
- 值输入：`port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.pixel_show();`

### `asr_ws2812_a_rainbow`

- 显示：RGB彩虹循环呼吸效果间隔 毫秒 在
- 值输入：`wait`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbowCycle();`

### `asr_ws2812_a_rainbow2`

- 显示：RGB彩虹循环呼吸效果间隔 毫秒 在  当前指令ID
- 值输入：`wait`, `port`, `curr_snid`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbowCycle2(,);`

### `asr_ws2812_a_rainbow3`

- 显示：RGB彩虹循环呼吸效果间隔 毫秒 在  当前指令ID  识别ID的存储ID是
- 值输入：`wait`, `port`, `curr_snid`, `storage_id`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbowCycle3(,,);`

### `asr_ws2812_a_rainbowcycle`

- 显示：RGB流光溢彩效果间隔 毫秒 在
- 值输入：`wait`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbow();`

### `asr_ws2812_a_rainbowcycle2`

- 显示：RGB流光溢彩效果间隔 毫秒 在  当前指令ID
- 值输入：`wait`, `port`, `curr_snid`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbow2(,);`

### `asr_ws2812_a_rainbowcycle3`

- 显示：RGB流光溢彩效果间隔 毫秒 在  当前指令ID  识别ID的存储ID是
- 值输入：`wait`, `port`, `curr_snid`, `storage_id`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.rainbow3(,,);`

### `asr_ws2812_a_setbrightness`

- 显示：RGB设置亮度 亮度 (0~255) 在
- 值输入：`light`, `port`
- 自动包含：#include "myLib/asr_ws2812.h" WS2812 ASR_WS2812_
- 生成代码：`include_ASR_WS2812#include "myLib/asr_ws2812.h"WS2812_WS2812 ASR_WS2812_();ASR_WS2812_.setBrightness();`

## DS1302实时时钟（id=488, v0.0.1, 适用: asr_pro）— 5 块

### `ds1302_init`

- 显示：DS1302初始化 SCK RST IO
- 值输入：`SCK`, `RST`, `IO`
- 自动包含：#include " SYSTEMTIME TIME_RTC;
- setup 注入：ds1302
- 生成代码：`include_myLib_asr_ds1302#include "myLib/asr_ds1302.h"var_declare_SYSTEMTIME TIME_RTC;SYSTEMTIME TIME_RTC;var_declare_DS1302ds1302___DS1302ds1302(,,);ds1302_initds1302.init();`

### `ds1302_read_rtc`

- 显示：DS1302读取时间 轮询函数
- 自动包含：#include " SYSTEMTIME TIME_RTC;
- 生成代码：`include_myLib_asr_ds1302#include "myLib/asr_ds1302.h"var_declare_SYSTEMTIME TIME_RTC;SYSTEMTIME TIME_RTC;ds1302.read_rtc(&TIME_RTC);`

### `ds1302_set_rtc`

- 显示：设置日期 20 年 月 日 周
- 值输入：`year`, `mon`, `day`, `week`
- 自动包含：#include " SYSTEMTIME TIME_RTC;
- 生成代码：`include_myLib_asr_ds1302#include "myLib/asr_ds1302.h"var_declare_SYSTEMTIME TIME_RTC;SYSTEMTIME TIME_RTC;ds1302.set_rtc(,,,);`

### `ds1302_set_rtc_t`

- 显示：设置时间 时 分 秒
- 值输入：`hour`, `min`, `sec`
- 自动包含：#include " SYSTEMTIME TIME_RTC;
- 生成代码：`include_myLib_asr_ds1302#include "myLib/asr_ds1302.h"var_declare_SYSTEMTIME TIME_RTC;SYSTEMTIME TIME_RTC;ds1302.set_rtc(,,);`

### `read_time`

- 显示：DS1302获取
- 下拉 `tim` 取值：年=TIME_RTC.Year；月=TIME_RTC.Month；日=TIME_RTC.Day；时=TIME_RTC.Hour；分=TIME_RTC.Minute；秒=TIME_RTC.Second；周=TIME_RTC.Week
- 自动包含：#include " SYSTEMTIME TIME_RTC;
- 生成代码：`include_myLib_asr_ds1302#include "myLib/asr_ds1302.h"var_declare_SYSTEMTIME TIME_RTC;SYSTEMTIME TIME_RTC;`

## freertos库（id=371, v0.0.2, 适用: twen_asr/asr_pro）— 39 块

### `asr_freertos_critical`

- 显示：临界保护
- 语句槽：`fun`
- 生成代码：`funtaskENTER_CRITICAL();taskEXIT_CRITICAL();`

### `asr_freertos_pvportmalloc`

- 显示：内存申请 大小(字节)
- 值输入：`xWantedSize`
- 生成代码：`pvPortMalloc()`

### `asr_freertos_taskfun`

- 显示：线程
- 语句槽：`NAME`
- 自动包含：void  void 
- 生成代码：`NAMEvar_declare_voidvoid();function_taskfun_void(){}`

### `asr_freertos_uxsemaphoregetcount`

- 显示：获取计数型信号量值
- 生成代码：`uxSemaphoreGetCount()`

### `asr_freertos_vportfree`

- 显示：内存释放
- 生成代码：`vPortFree();`

### `asr_freertos_vportmaxdelay`

- 下拉 `delay` 取值：portMAX_DELAY=portMAX_DELAY

### `asr_freertos_vtaskcreate`

- 显示：新建线程 任务函数 任务名 堆栈大小 优先级
- 值输入：`usStackDepth`, `uxPriotiry`
- 生成代码：`xTaskCreate(, "",,NULL,,NULL);`

### `asr_freertos_vtaskcreate2`

- 显示：新建线程 任务函数 任务名 任务句柄 堆栈大小 优先级
- 值输入：`usStackDepth`, `uxPriotiry`
- 自动包含：static TaskHandle_t 
- 生成代码：`var_declare_static TaskHandle_t= NULL;  __创建任务句柄static TaskHandle_t= NULL;  //创建任务句柄xTaskCreate(, "",,NULL,,(TaskHandle_t *));`

### `asr_freertos_vtaskdelete`

- 显示：删除自身线程
- 生成代码：`vTaskDelete(NULL);`

### `asr_freertos_vtaskdelete2`

- 显示：删除线程 任务句柄
- 生成代码：`vTaskDelete();`

### `asr_freertos_vtaskresume`

- 显示：恢复任务运行 任务句柄
- 生成代码：`vTaskResume();`

### `asr_freertos_vtaskresumefromisr`

- 显示：恢复任务运行(中断内) 任务句柄

### `asr_freertos_vtasksuspend`

- 显示：挂起任务 任务句柄
- 生成代码：`vTaskSuspend();`

### `asr_freertos_xeventgroupclearbits`

- 显示：事件标志组 位 清零
- 下拉 `bit` 取值：0=0x01；1=0x02；2=0x04；3=0x08；4=0x10；5=0x20；6=0x40；7=0x80
- 生成代码：`xEventGroupClearBits(,);`

### `asr_freertos_xeventgroupclearbitsfromisr`

- 显示：中断内 事件标志组 位 清零
- 下拉 `bit` 取值：0=0x01；1=0x02；2=0x04；3=0x08；4=0x10；5=0x20；6=0x40；7=0x80
- 生成代码：`xEventGroupClearBitsFromISR(,);`

### `asr_freertos_xeventgroupcreate`

- 显示：新建事件标志组
- 自动包含：#include " EventGroupHandle_t 
- 生成代码：`include_event_groups#include "event_groups.h"var_declare_EventGroupHandle_t=  NULL;EventGroupHandle_t=  NULL;=  xEventGroupCreate();`

### `asr_freertos_xeventgroupgetbits`

- 显示：获取事件标志组 值
- 生成代码：`xEventGroupGetBits()`

### `asr_freertos_xeventgroupgetbitsfromisr`

- 显示：中断内 获取事件标志组 值
- 生成代码：`xEventGroupGetBitsFromISR()`

### `asr_freertos_xeventgroupsetbits`

- 显示：事件标志组 位 置一
- 下拉 `bit` 取值：0=0x01；1=0x02；2=0x04；3=0x08；4=0x10；5=0x20；6=0x40；7=0x80
- 生成代码：`xEventGroupSetBits(,);`

### `asr_freertos_xeventgroupsetbitsfromisr`

- 显示：中断内 事件标志组 位 置一 标记是否任务切换
- 下拉 `bit` 取值：0=0x01；1=0x02；2=0x04；3=0x08；4=0x10；5=0x20；6=0x40；7=0x80
- 生成代码：`xEventGroupSetBitsFromISR(,,&);`

### `asr_freertos_xeventgroupwaitbits`

- 显示：等待指定事件    事件标志组值 退出后事件位 等待事件 阻塞时间
- 值输入：`bit`, `time`
- 下拉 `clr` 取值：清零=pdTRUE；不变=pdFALSE
- 下拉 `waitforall` 取值：全置1=pdTRUE；任意一个置1=pdFALSE
- 生成代码：`xEventGroupWaitBits(,,,,);`

### `asr_freertos_xqueuecreate`

- 显示：新建队列消息 单消息长度(字节) 队列消息数
- 值输入：`ItemSize`, `len`
- 自动包含：QueueHandle_t 
- 生成代码：`var_declare_QueueHandle_t=NULL;QueueHandle_t=NULL;=xQueueCreate(,);`

### `asr_freertos_xqueuereceive`

- 显示：接收消息 存入& 等待时间
- 值输入：`time`
- 生成代码：`xQueueReceive(, &,)`

### `asr_freertos_xqueuesend`

- 显示：向消息 发送& 等待时间
- 值输入：`time`
- 生成代码：`xQueueSend(, &,)`

### `asr_freertos_xqueuesendfromisr`

- 显示：中断内 向消息 发送& 是否唤醒任务
- 值输入：`woken`
- 生成代码：`xQueueSendFromISR(, &,)`

### `asr_freertos_xsemaphorecreatebinary`

- 显示：新建二值信号量
- 自动包含：#include " SemaphoreHandle_t 
- 生成代码：`include_semphr#include "semphr.h"var_declare_SemaphoreHandle_t= NULL;SemaphoreHandle_t= NULL;= xSemaphoreCreateBinary();`

### `asr_freertos_xsemaphorecreatecounting`

- 显示：新建计数型信号量 最大计数值 初始值
- 值输入：`uxMaxCount`, `uxInitialCount`
- 自动包含：#include " SemaphoreHandle_t  
- 生成代码：`include_semphr#include "semphr.h"var_declare_SemaphoreHandle_t= NULL;SemaphoreHandle_t= NULL;= xSemaphoreCreateCounting(,);`

### `asr_freertos_xsemaphorecreatemutex`

- 显示：新建互斥信号量
- 自动包含：#include " SemaphoreHandle_t  
- 生成代码：`include_semphr#include "semphr.h"var_declare_SemaphoreHandle_t= NULL;SemaphoreHandle_t= NULL;= xSemaphoreCreateMutex();`

### `asr_freertos_xsemaphorecreaterecursivemutex`

- 显示：创建递归互斥信号量
- 自动包含：#include " SemaphoreHandle_t  
- 生成代码：`include_semphr#include "semphr.h"var_declare_SemaphoreHandle_t= NULL;SemaphoreHandle_t= NULL;= xSemaphoreCreateRecursiveMutex();`

### `asr_freertos_xsemaphoregive`

- 显示：释放信号量(二值/计数型/互斥)
- 生成代码：`xSemaphoreGive()`

### `asr_freertos_xsemaphoregivefromisr`

- 显示：中断内 释放信号量(二值/计数型/互斥) 标记是否任务切换
- 生成代码：`xSemaphoreGiveFromISR(,&)`

### `asr_freertos_xsemaphoregiverecursiv`

- 显示：释放递归互斥信号量
- 生成代码：`xSemaphoreGiveRecursive();`

### `asr_freertos_xsemaphoretake`

- 显示：获取信号量(二值/计数型/互斥) 阻塞时间
- 值输入：`xBlockTime`
- 生成代码：`xSemaphoreTake(,(uint32_t))`

### `asr_freertos_xsemaphoretakefromisr`

- 显示：中断内 获取信号量(二值/计数型/互斥) 标记是否任务切换
- 生成代码：`xSemaphoreTakeFromISR(,&)`

### `asr_freertos_xsemaphoretakerecursive`

- 显示：获取递归互斥信号量 阻塞时间
- 值输入：`xBlockTime`
- 生成代码：`xSemaphoreTakeRecursive(,)`

### `asr_freertos_xtimercb`

- 显示：软件定时器 回调函数
- 语句槽：`timer_cb`
- 下拉 `timex` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8
- 生成代码：`timer_cbvar_declare_`

### `asr_freertos_xtimercreate`

- 显示：新建软件定时器 每隔 ms
- 值输入：`time`
- 下拉 `timex` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8
- 下拉 `type` 取值：单次运行=0；重复运行=1
- 生成代码：`var_declare_softtimer_=xTimerCreate("stimer_",,,0,stimer_);`

### `asr_freertos_xtimerstart`

- 显示：启动软件定时器
- 下拉 `timex` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8
- 生成代码：`xTimerStart(softtimer_,0);`

### `asr_freertos_xtimerstop`

- 显示：停止软件定时器
- 下拉 `timex` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8
- 生成代码：`xTimerStop(softtimer_,0)`

## 小工具集（32）（id=626, v0.0.1, 适用: tw32f003/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x）— 20 块

### `wt_bian_liang`


### `wt_includ_6`

- 显示：#define   
- 自动包含：#define   
- 生成代码：`include_#define`

### `wt_include_1`

- 自动包含：#include   "
- 生成代码：`include_t#include   ".h"`

### `wt_include_2`

- 显示：#include   < .h>
- 自动包含：#include   <
- 生成代码：`include_t#include   <.h>`

### `wt_jiegouti_1`

- 显示：声明 为结构体 初始成员值为
- 生成代码：`var_declare_={};__声明结构体并赋初值。={};//声明结构体并赋初值。`

### `wt_minglin`

- 显示：( );
- 生成代码：`();`

### `wt_minglinc`

- 显示：( )
- 生成代码：`()`

### `wt_return`

- 显示：函数退出并返回
- 值输入：`NAME`
- 生成代码：`return;//放在函数结构里作为函数的结束接口，返回值可以为空。`

### `wt_uintwei_bxie`

- 显示：变量 的第 位,写
- 值输入：`NAME`, `NAME1`
- 下拉 `FU` 取值：0=&= (~(0x0001<<；1= |= ((0x0001<<
- 生成代码：`));`

### `wt_uintwei_du`

- 显示：读二进制数 的第 位
- 值输入：`NAME`, `NAME1`
- 生成代码：`(>>)&0x0001`

### `wt_uintwei_xie`

- 显示：计算二进制数 的第 位,写入 后的值
- 值输入：`SHU`, `WEI`
- 下拉 `FU` 取值：0= & (~(0x0001<<；1=| ((0x0001<<
- 生成代码：`))`

### `wt_wanneng`


### `wt_wanneng1`


### `wt_wanneng2`

- 显示：= ;
- 值输入：`NAME`
- 生成代码：`=`

### `wt_zhushi_1`

- 显示：↓↓↓注释：
- 生成代码：`//`

### `wt_zhushi_2`

- 显示：//=========================== ===========================
- 生成代码：`//======================================================`

### `wt_zijia_a`

- 下拉 `BIAN` 取值：++=++；--=--

### `wt_zijia_b`

- 下拉 `LIAN` 取值：++=++；--=--

### `wt_zijia_c`

- 下拉 `LIAN` 取值：++=++；--=--

### `wt_zijia_d`

- 值输入：`NAME`, `CAN`
- 下拉 `LIAN` 取值：+==+=；-==-=；*==*=；/==/=；&==&=；|==|=；!==!=；<<==<<=；>>==>>=

## 同步舵机（延时控制）（id=725, v0.0.2, 适用: c51/asr_pro）— 2 块

### `_1`

- 显示：设置舵机 角度随时间变化（-180~180)
- 值输入：`PIN`, `2`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `_222`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

## 16位以上收发(串口或无线可用)mcu32（id=537, v0.0.1, 适用: tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch32v208）— 7 块

### `shou_fa_fa32`

- 显示：N位数据发(队列)  执行符号 数组长度
- 值输入：`shoufa_zhi`, `shuzu_cd`
- 下拉 `shoufa_fuhao` 取值：>>=>>；<<=<<；|=|；^=^；&=&
- 生成代码：`is_fa_bl = (fa_num&0xff);   is_fa_sz[] = is_fa_bl;`

### `shou_fa_fas32`

- 显示：N位数据发送-数组长度
- 值输入：`nweifasongsz`
- 生成代码：`is_fa_sz[]`

### `shou_fa_init32`

- 显示：16位以上数据收发初始化 串口或无线可用 发送数组 长度 接收数组
- 值输入：`imfashuzu`, `imshoushuzu`
- 下拉 `imfaxiala` 取值：8位无符号=uint8_t；16位无符号=uint16_t；32位无符号=uint32_t；8位有符号=int8_t；16位有符号=int16_t；32位有符号=int32_t；字符=char
- 下拉 `imshouxiala` 取值：8位无符号=uint8_t；16位无符号=uint16_t；32位无符号=uint32_t；8位有符号=int8_t；16位有符号=int16_t；32位有符号=int32_t；字符=char
- 生成代码：`var_declare_fa_num=0;fa_num=0;var_declare_is_fa_bl=0;is_fa_bl=0;var_declare_is_shou_bl=0;is_shou_bl=0;var_declare_shou_num=0;shou_num=0;var_declare_is_fa_sz[];is_fa_sz[];var_declar`

### `shou_fa_jieshou32`

- 显示：N位数据-接收处理
- 生成代码：`shou_num`

### `shou_fa_num32`

- 显示：加载N位数据存到变量 -数值
- 值输入：`nweifajia`
- 生成代码：`fa_num=`

### `shou_fa_shou32`

- 显示：N位数据收(队列)  执行符号 数组长度
- 值输入：`shoufa_zhi`, `shuzu_cd`
- 下拉 `shoufa_fuhao` 取值：>>=>>；<<=<<；|=|；^=^；&=&
- 生成代码：`is_shou_bl = is_shou_sz[];   shou_num /= is_shou_bl`

### `shou_fa_shuoming32`

- 显示：说明：初始化-加载数值-队列-发送 说明：接收队列-接收处理

## [MIDI]无源蜂咛器（id=457, v0.01, 适用: twen_asr/asr_pro/asr_mcu）— 11 块

### `midi_beat0`

- 显示：节拍器：滴答滴答.. T = 
- 生成代码：`midi.beat0();`

### `midi_beat1`

- 显示：节拍器：哒哒哒哒. T = 
- 生成代码：`midi.beat1();`

### `midi_demo_0`

- 显示：MIDI 播放【沧海一声笑】 T = 
- 生成代码：`midi.play_demo(0,);`

### `midi_demo_1`

- 显示：MIDI 播放【别知己】 T = 
- 生成代码：`midi.play_demo(1,);`

### `midi_demo_2`

- 显示：MIDI 播放【孤勇者】 T = 
- 生成代码：`midi.play_demo(2,);`

### `midi_demo_3`

- 显示：MIDI 播放【赛马】 T = 
- 生成代码：`midi.play_demo(3,);`

### `midi_demo_4`

- 显示：MIDI 播放【早安隆回】 T = 
- 生成代码：`midi.play_demo(4,);`

### `midi_diy`

- 显示：编辑midi代码:
- 生成代码：`var_declare_int midi_array[] ={};int midi_array[] ={};`

### `midi_init`

- 显示：初始化无源蜂鸣器 在引脚 上
- 下拉 `init` 取值：PA4=4；PA2=2；PA3=3；PA0=0；PA5=5；PA6=6；PB5=13；PB6=14；PC4=20
- 自动包含：#include " MIDI midi = MIDI(
- 生成代码：`include_MIDI#include "MIDI.h"var_declare_MIDI midi = MIDI_);__自定义代码MIDI midi = MIDI();//自定义代码`

### `midi_play`

- 显示：MIDI演奏音符 演奏时长
- 生成代码：`midi.play(,);//自定义代码`

### `midi_play_diy`

- 显示：播放编好的MIDI代码   T = 
- 生成代码：`midi.play_diy(midi_array ,(sizeof(midi_array) / sizeof(midi_array[0])),);//自定义代码`

## 好搭智眼（id=366, v0.0.4, 适用: asr_pro）— 14 块

### `haodaai_20classes`

- 显示：好搭智眼物体识别结果为
- 下拉 `class20` 取值：飞机=Airplane；自行车=Bicycle；鸟=Bird；船=Boat；瓶子=Bottle；巴士=Bus；汽车=Car；猫=Cat；椅子=Chair；奶牛=Cow；桌子=Table；狗=Dog；马=Horse；摩托车=MotorBike；人=Person；植物=Plant；绵羊=Sheep；沙发=Sofa；火车=Train；显示器=Monitor
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"k`

### `haodaai_begin`

- 显示：好搭智眼初始化
- 自动包含：#include " haodaAI haodaai(0x60);
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"var_declare_haodaAI haodaai_0x60haodaAI haodaai(0x60);taskENTER_CRITICAL();haodaai.begin();taskEXIT_CRITICAL();`

### `haodaai_card`

- 显示：好搭智眼卡片识别结果为
- 下拉 `card` 取值：前进=Forward；左=Left；右=Right；掉头=TurnAround；暂停=Park；绿灯=GreenLight；红灯=RedLight；速度40=Speed40；速度60=Speed60；速度80=Speed80；√=Check；×=Cross；圆圈=Circle；正方形=Square；三角形=Triangle；+=Plus；-=Minus；÷=Divide；==Equal；0=Zero；1=One；2=Two；3=Three；4=Four；5=Five；6=Six；7=Seven；8=Eight；9=Nine；A=A；B=B；C=C；D=D；E=E；F=F；G=G；F=F；H=H；I=I；G=G；K=K；L=L；M=M；N=N；O=O；P=P；Q=Q；R=R；S=S；T=T；U=U；V=V；W=W；X=X；Y=Y；Z=Z
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"kCard`

### `haodaai_getlabel`

- 显示：获取好搭智眼检测结果标签
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"haodaai.getLabel()`

### `haodaai_getqrcodevalue`

- 显示：获取好搭智眼二维码识别结果
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"haodaai.getQrCodeValue()`

### `haodaai_getresult`

- 显示：获取好搭智眼检测结果数量
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"haodaai.getResult()`

### `haodaai_getresult_buf`

- 显示：获取好搭智眼全部检测结果实际数据 参数编号
- 值输入：`index`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"var_declare_uint8_t haodaai_result[10];uint8_t haodaai_result[10];haodaai.getResult(, haodaai_result);`

### `haodaai_getresult_buf_get1`

- 显示：好搭智眼获取检测结果的
- 下拉 `info` 取值：横坐标=1；纵坐标=2；宽度=3；高度=4；标签=5
- 生成代码：`var_declare_uint8_t haodaai_result[10];uint8_t haodaai_result[10];((uint16_t)haodaai_result[] << 8) + haodaai_result[]`

### `haodaai_getresult_buf_get2`

- 显示：好搭智眼获取颜色识别检测结果的
- 下拉 `info` 取值：红色通道=1；绿色通道=2；蓝色通道=3；标签=5
- 生成代码：`var_declare_uint8_t haodaai_result[10];uint8_t haodaai_result[10];((uint16_t)haodaai_result[] << 8) + haodaai_result[]`

### `haodaai_getresult_buf_get3`

- 显示：好搭智眼获取线条识别检测结果的
- 下拉 `info` 取值：线条终点横坐标=1；线条终点纵坐标=2；线条起点横坐标=3；线条起点纵坐标=4；线条倾斜角度=5
- 生成代码：`var_declare_uint8_t haodaai_result[10];uint8_t haodaai_result[10];((uint16_t)haodaai_result[] << 8) + haodaai_result[]`

### `haodaai_set_algorithm`

- 显示：设置好搭智眼切换到 算法
- 下拉 `algorithm` 取值：物体分类=oc；物体识别=20Classes；颜色识别=cr；标签识别=tr；人脸识别=fr；卡片识别=card；色块识别=Blob；线条识别=Line；二维码识别=qr；运动物体侦测=Motion
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"haodaai.set_algorithm_();`

### `haodaai_set_param_blob`

- 显示：设置好搭智眼色块检测 参数 最小宽度 最小高度 待检测颜色
- 值输入：`index`, `w`, `h`
- 下拉 `color` 取值：黑色=Black；白色=White；红色=Red；绿色=Green；蓝色=Blue；黄色=Yellow
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"haodaai.set_param_Blob(,,, kColor);`

### `haodaai_set_param_color`

- 显示：设置好搭智眼颜色识别 参数 ROI区域中心点 横坐标 纵坐标 宽度
- 值输入：`index`, `x`, `y`, `w`, `h`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"haodaai.set_param_Color(,,,,);`

### `haodaai_set_param_num`

- 显示：设置好搭智眼参数个数为
- 值输入：`num`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_haodaAI#include "myLib/asr_haodaAI.h"haodaai.set_param_Num();`

## 端口电平转16进制计算（id=547, v0.02, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch32v208/ch57x/custom_51）— 1 块

### `jishuan_kuang02`

- 显示：端口 16进制值输出在代码界面 P x.0 电平 P x.1 P x.2
- 下拉 `NAME0` 取值：低=0；高=1
- 下拉 `NAME1` 取值：低=0；高=1
- 下拉 `NAME2` 取值：低=0；高=1
- 下拉 `NAME3` 取值：低=0；高=1
- 下拉 `NAME4` 取值：低=0；高=1
- 下拉 `NAME5` 取值：低=0；高=1
- 下拉 `NAME6` 取值：低=0；高=1
- 下拉 `NAME7` 取值：低=0；高=1
- 生成代码：`//10进制转换结果//16进制转换结果`

## 1602液晶屏（id=493, v0.0.2, 适用: asr_pro）— 12 块

### `asr_liquidcrystal_backlight`

- 显示：1602液晶屏 SDA SCL 开启背光
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal  ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal  ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.backlight();`

### `asr_liquidcrystal_begin`

- 显示：1602液晶屏初始化 SDA SCL 设备地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.begin();`

### `asr_liquidcrystal_blink_off`

- 显示：1602液晶屏 SDA SCL 关闭光标闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.blink_off();`

### `asr_liquidcrystal_blink_on`

- 显示：1602液晶屏 SDA SCL 开启光标闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.blink_on();`

### `asr_liquidcrystal_clear`

- 显示：1602液晶屏 SDA SCL 清屏
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.clear();`

### `asr_liquidcrystal_cursor_off`

- 显示：1602液晶屏 SDA SCL 关闭下划线闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.cursor_off();`

### `asr_liquidcrystal_cursor_on`

- 显示：1602液晶屏 SDA SCL 开启下划线闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.cursor_on();`

### `asr_liquidcrystal_display`

- 显示：1602液晶屏 SDA SCL 开启显示
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.display();`

### `asr_liquidcrystal_nobacklight`

- 显示：1602液晶屏 SDA SCL 关闭背光
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.noBacklight();`

### `asr_liquidcrystal_nodisplay`

- 显示：1602液晶屏 SDA SCL 关闭显示
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.noDisplay();`

### `asr_liquidcrystal_printstr`

- 显示：1602液晶屏 SDA SCL 显示字符串
- 值输入：`SDA`, `SCL`, `str`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.printstr();`

### `asr_liquidcrystal_setcursor`

- 显示：1602液晶屏 SDA SCL 设置坐标 X Y
- 值输入：`SDA`, `SCL`, `X`, `Y`
- 自动包含：#include "myLib/ASR_LiquidCrystal.h" ASR_LiquidCrystal ASR_LiquidCrystal_
- 生成代码：`include_ASR_LiquidCrystal#include "myLib/ASR_LiquidCrystal.h"declare_ASR_LiquidCrystal__ASR_LiquidCrystal ASR_LiquidCrystal__(,);ASR_LiquidCrystal__.setCursor(,);`

## W25QXX（id=591, v0.0.1, 适用: asr_pro）— 10 块

### `id_control`

- 下拉 `devid` 取值：W25Q80=W25Q80；W25Q16=W25Q16；W25Q32=W25Q32；W25Q64=W25Q64；W25Q128=W25Q128
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"`

### `id_read`

- 显示：W25Qxx读取芯片ID
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.readId()`

### `w25q_soft_init`

- 显示：W25Qxx初始化（模拟SPI） CS SCK MOSI MISO
- 值输入：`CS_PIN`, `SCK_PIN`, `MOSI_PIN`, `MISO_PIN`
- 自动包含：#define  #include "
- setup 注入：W25Qx_dev.begin();
- 生成代码：`define_W25Qxx_USE_HARDSPI  1#defineW25Qxx_USE_HARDSPI  0include_myLib_W25Qxx#include "myLib/W25Qxx.h"var_declare_W25Qxx W25Qx_dev_W25Qxx W25Qx_dev(,,,);W25Qx_dev_beginW25Qx_dev.beg`

### `w25qx_eraseblock`

- 显示：W25Qxx 擦除指定块
- 值输入：`block`
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.eraseblock();`

### `w25qx_erasechip`

- 显示：W25Qxx 全片擦除，需要等待很长时间
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.eraseChip();`

### `w25qx_erasesector`

- 显示：W25Qxx 擦除指定扇区
- 值输入：`Sector`
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.eraseSector();`

### `w25qx_powerdown`

- 显示：W25Qxx 进入掉电模式
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.powerDown();`

### `w25qx_read`

- 显示：W25Qxx 从地址 开始读长度 的数据到
- 值输入：`addr`, `len`
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.read(,,);`

### `w25qx_write`

- 显示：W25Qxx 在地址 开始写长度 的数据从
- 值输入：`addr`, `len`
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.w25qxx_write(,,);`

### `wakeup`

- 显示：W25Qxx 唤醒
- 自动包含：#include "
- 生成代码：`include_myLib_W25Qxx#include "myLib/W25Qxx.h"W25Qx_dev.wakeUp();`

## DNN类别（id=418, v0.0.2, 适用: twen_asr/asr_pro）— 1 块

### `asr_dnn`

- 显示：设置模型DNN类别
- 下拉 `dnn` 取值：中文普通话通用V4_0.6M_V00591=00591；中文普通话通用V12_0.9M_V00681=00681；中文普通话通用V2_1M_V00485=00485；中文普通话通用V13_1.3M_V00729=00729；中文普通话通用V9_1.3M_V00626=00626；中文普通话低误识V1_1.25M_V00557_不支持自学习和优化=00557；中文普通话中控V2_1M_V00638=00638；中文普通话烟机V1_1M_V00546=00546；中文普通话烟机V2_1.3M_V00567=00567；中文普通话晾衣杆V2_1.1M_V00633=00633；中文普通话晾衣杆V1_1.3M_V00584=00584；中文普通话取暖桌V1_1M_V00547=00547；中文普通话取暖桌V4_1.3M_V00571=00571；中文普通话取暖器V8_1.3M_V00807_仅在打开模型优化时可用=00807；中文普通话风扇V3_0.6M_V00670=00670；中文普通话风扇V1_1.3M_V00569=00569；中文普通话卫浴V1_1.3M_V00583=00583；中文普通话风扇卫浴V3_0.6M_V00761=00761；中文普通话风扇卫浴V1_0.9M_V00709_仅在打开模型优化时可用=00709；中文普通话灯具V12_0.5M_V00694=00694；中文普通话灯具V10_0.6M_V00688=00688；中文普通话灯具_V8_0.6M_V00676_不支持自学习=00676；中文普通话灯具V2_0.6M_V00602=00602；中文普通话灯具V4_1.3M_V00657=00657
- 自动包含：//{DNN:
- 生成代码：`var_declare_DNN_type//{DNN:}`

## LED库（id=338, v0.0.5, 适用: asr_pro）— 5 块

### `asrpro_isa_led_large`

- 显示：LED高亮
- 自动包含：#include "
- 生成代码：`include_asr_event.h#include "asr_event.h"set_pwm((4),1000,1000);`

### `asrpro_isa_led_medium`

- 显示：LED中亮
- 自动包含：#include "
- 生成代码：`include_asr_event.h#include "asr_event.h"set_pwm((4),1000,700);`

### `asrpro_isa_led_off`

- 显示：关闭LED
- 自动包含：#include "
- 生成代码：`include_asr_event.h#include "asr_event.h"digital_write(4,1);`

### `asrpro_isa_led_on`

- 显示：打开LED
- 自动包含：#include "
- 生成代码：`include_asr_event.h#include "asr_event.h"digital_write(4,0);`

### `asrpro_isa_led_small`

- 显示：LED微亮
- 自动包含：#include "
- 生成代码：`include_asr_event.h#include "asr_event.h"set_pwm((4),1000,500);`

## HC595控制（id=352, v0.0.3, 适用: twen_asr/asr_pro/asr_mcu）— 2 块

### `asr_hc595_init`

- 显示：HC595初始化  引脚SI RCK SCK
- 值输入：`SI_PIN`, `RCK_PIN`, `SCK_PIN`
- 自动包含：#include " HC595
- 生成代码：`include_myLib/asr_hc595#include "myLib/asr_hc595.h"var_declare_HC595hc595_____HC595hc595__(,,);hc595__.begin();`

### `asr_hc595_send`

- 显示：HC595  引脚SI RCK SCK 发送数组  长度
- 值输入：`SI_PIN`, `RCK_PIN`, `SCK_PIN`, `LEN`
- 自动包含：#include " HC595
- 生成代码：`include_myLib/asr_hc595#include "myLib/asr_hc595.h"var_declare_HC595hc595_____HC595hc595__(,,);hc595__.send_multi_byte(,);`

## ST7789（id=387, v0.0.1, 适用: twen_asr/asr_pro）— 21 块

### `asr_st7789_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 生成代码：`spi_tft.clear();`

### `asr_st7789_color`

- 下拉 `color` 取值：白色=TFT_LCD_WHITE；黑色=TFT_LCD_BLACK；蓝色=TFT_LCD_BLUE；淡紫色=TFT_LCD_BRED；青蓝色=TFT_LCD_GBLUE；红色=TFT_LCD_RED；洋红色=TFT_LCD_MAGENTA；绿色=TFT_LCD_GREEN；青色=TFT_LCD_CYAN；黄色=TFT_LCD_YELLOW；棕色=TFT_LCD_BROWN；棕红色=TFT_LCD_BRRED；灰色=TFT_LCD_GRAY；深蓝色=TFT_LCD_DARKBLUE；浅蓝色=TFT_LCD_LIGHTBLUE；灰蓝色=TFT_LCD_GRAYBLUE；浅绿色=TFT_LCD_LIGHTGREEN；浅灰色=TFT_LCD_LGRAY；浅灰蓝色=TFT_LCD_LGRAYBLUE；浅棕蓝色=TFT_LCD_LBBLUE

### `asr_st7789_color_block`

- 生成代码：`0x`

### `asr_st7789_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 生成代码：`spi_tft._circle(,,,);`

### `asr_st7789_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/asr_st7735.h"
- 生成代码：`include_spitft#include "myLib/asr_st7735.h"spi_tft.draw_line(,,,,);`

### `asr_st7789_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 生成代码：`spi_tft.draw_point(,,);`

### `asr_st7789_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 生成代码：`spi_tft._rectangle(,,,,);`

### `asr_st7789_print`

- 显示：彩屏打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 生成代码：`spi_tft.();`

### `asr_st7789_rgb_gbr_order`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `bool` 取值：0=0；1=1
- 自动包含：#define ST7789_RGB_GBR_ORDER   
- 生成代码：`include_spitft_RGB_OREDR#define ST7789_RGB_GBR_ORDER`

### `asr_st7789_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标 X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 生成代码：`spi_tft._round_rect(,,,,,);`

### `asr_st7789_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 生成代码：`spi_tft.set_direction();`

### `asr_st7789_setbgmode`

- 显示：彩屏文本颜色与背景色
- 下拉 `bool` 取值：叠加=1；无叠加=0
- 生成代码：`spi_tft.set_bg_mode();`

### `asr_st7789_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 生成代码：`spi_tft.set_cursor(,);`

### `asr_st7789_settextcolor`

- 显示：彩屏设置文本颜色 背景颜色
- 值输入：`textcolor`, `textbgcolor`
- 生成代码：`spi_tft.set_text_color(,);`

### `asr_st7789_settextsize`

- 显示：彩屏设置文本字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define 
- 生成代码：`define_ASC2_#defineASC2_spi_tft.set_text_size();`

### `asr_st7789_setwrap`

- 显示：彩屏文本自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 生成代码：`spi_tft.set_text_wrap();`

### `asr_st7789_show_qrcode`

- 显示：彩屏显示二维码 X Y 版本 纠错等级 信息
- 值输入：`x`, `y`, `mesg`
- 下拉 `size` 取值：1(21x21)=1；2(25x25)=2；3(29x29)=3；4(33x33)=4；5(37x37)=5；6(41x41)=6；7(45x45)=7；8(49x49)=8；9(53x53)=9；10(57x57)=10；11(61x61)=11；12(65x65)=12；13(69x69)=13；14(73x73)=14；15(77x77)=15；16(81x81)=16；17(85x85)=17；18(89x89)=18；19(93x93)=19；20(101x101)=20；21(101x101)=21；22(105x105)=22；23(109x109)=23；24(113x113)=24；25(117x117)=25；26(121x121)=26；27(125x125)=27；28(129x129)=28；29(133x133)=29；30(137x137)=30；31(141x141)=31；32(145x145)=32；33(149x149)=33；34(153x153)=34；35(157x157)=35；36(161x161)=36；37(165x165)=37；38(169x169)=38；39(173x173)=39；40(177x177)=40
- 下拉 `level` 取值：0=0；1=1；2=2；3=3
- 生成代码：`spi_tft.show_qrcode(,,,,);`

### `asr_st7789_showfont`

- 显示：彩屏显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 生成代码：`spi_tft.draw_hanzi_();`

### `asr_st7789_showpicture`

- 显示：彩屏显示图片 X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 生成代码：`spi_tft.show_picture(,,,,);`

### `asr_st7789_soft_init`

- 显示：彩屏初始化（模拟SPI） 分辨率 CS SCL SDA DC
- 值输入：`CS`, `SCK`, `MOSI`, `DC`, `RST`
- 下拉 `reso` 取值：128*128=128, 128；128*160=128, 160；80*160=80, 160；240*320=240, 320
- 自动包含：#define ST7789_CS_PIN  #define ST7789_CS_GPIO_PIN gpio_pin_
- 生成代码：`define_spitft_cspin#define ST7789_CS_PINdefine_spitft_csgpio#define ST7789_CS_GPIO_PIN gpio_pin_define_spitft_dcpin#define ST7789_DC_PINdefine_spitft_dcgpio#define ST7789_DC_GPIO_P`

### `asr_st7789_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 生成代码：`spi_tft._triangle(,,,,,,);`

## ASR_RC522（id=642, v0.0.1, 适用: asr_pro）— 10 块

### `rc522_init`

- 显示：RC522初始化 SDA(NSS) SCK MOSI MISO RST
- 值输入：`NSS`, `SCK`, `MOSI`, `MISO`, `RST`
- 自动包含：#include "mylib/ASR_RC522.h" RC522 rc522(
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"class_rc522RC522 rc522(,,,,);rc522.begin();//RC522初始化`

### `rc522_pcd_anticoll`

- 显示：RC522防冲撞 获取到卡片序列号(4字节)
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_anticoll()`

### `rc522_pcd_auth_state`

- 显示：RC522验证卡密码 模式 块地址 密码 卡片序列号(4字节)
- 值输入：`addr`
- 下拉 `auth_mode` 取值：验证A密钥=0x60；验证B密钥=0x61
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_auth_state(,,,)`

### `rc522_pcd_bak_value`

- 显示：RC522备份钱包 源地址 目标地址
- 值输入：`sourceaddr`, `goaladdr`
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_bak_value(,)`

### `rc522_pcd_code`

- 下拉 `code` 取值：MI_OK=MI_OK；MI_NOTAGERR=MI_NOTAGERR；MI_ERR=MI_ERR
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"`

### `rc522_pcd_read`

- 显示：RC522读取一块数据 块地址 到
- 值输入：`addr`
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_read(,)`

### `rc522_pcd_request`

- 显示：RC522寻卡 获取到卡片类型(2字节)
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_request(0x52,)`

### `rc522_pcd_select`

- 显示：RC522选卡 卡片序列号(4字节)
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_select()`

### `rc522_pcd_value`

- 显示：RC522扣款和充值 命令字 钱包地址 数据(4字节)
- 值输入：`addr`
- 下拉 `dd_mode` 取值：扣款=0xC0；充值=0xC1
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_value(,,)`

### `rc522_pcd_write`

- 显示：RC522写入一块数据 块地址 从
- 值输入：`addr`
- 自动包含：#include "mylib/ASR_RC522.h"
- 生成代码：`include_rc522#include "mylib/ASR_RC522.h"rc522.rc522_pcd_write(,)`

## NRF24L01（id=564, v0.0.1, 适用: asr_pro）— 16 块

### `nrf24l01_radio_rx_add`

- 显示：设置无线接收地址
- 值输入：`add`, `add1`, `add2`, `add3`, `add4`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"var_declare_uint8_t nrf24l01_rx_add[5];uint8_t nrf24l01_rx_add[5];nrf24l01_rx_add[0]=;nrf24l01_rx_add[1]=;nrf24l01_rx_add[2]`

### `nrf24l01_radio_rx_ch`

- 显示：设置无线接收通道
- 值输入：`channal`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.set_rx_ch();`

### `nrf24l01_radio_rx_name`

- 显示：无线读取变量
- 值输入：`name`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.read_name()`

### `nrf24l01_radio_rx_nbyte`

- 显示：无线通讯有数据接收到
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.read()`

### `nrf24l01_radio_rx_num`

- 显示：无线读取数值
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.read_num()`

### `nrf24l01_radio_rx_read`

- 显示：无线通讯有数据接收到？
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.read()`

### `nrf24l01_radio_rx_setup`

- 显示：配置无线接收
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.rx_setup();`

### `nrf24l01_radio_rx_str`

- 显示：无线读取字符串
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.read_str()`

### `nrf24l01_radio_softspi_init`

- 显示：NRF24L01初始化（模拟spi） CE CSN IRQ SCK MISO
- 值输入：`CE`, `CSN`, `IRQ`, `SCK`, `MISO`, `MOSI`
- 自动包含：#include  NRF24L01 nrf24l01(
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"var_declare_NRF24L01 nrf24l01______NRF24L01 nrf24l01(,,,,,);nrf24l01.begin();`

### `nrf24l01_radio_tx_add`

- 显示：设置无线发送地址
- 值输入：`add`, `add1`, `add2`, `add3`, `add4`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"var_declare_uint8_t nrf24l01_tx_add[5];uint8_t nrf24l01_tx_add[5];nrf24l01_tx_add[0]=;nrf24l01_tx_add[1]=;nrf24l01_tx_add[2]`

### `nrf24l01_radio_tx_ch`

- 显示：设置无线发送通道
- 值输入：`channal`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.set_tx_ch();`

### `nrf24l01_radio_tx_name`

- 显示：无线发送变量 =
- 值输入：`name`, `num`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.write(,);`

### `nrf24l01_radio_tx_nbyte`

- 显示：无线发送数组
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.write();`

### `nrf24l01_radio_tx_num`

- 显示：无线发送数值
- 值输入：`num`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.write();`

### `nrf24l01_radio_tx_setup`

- 显示：配置无线发送
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.tx_setup();`

### `nrf24l01_radio_tx_str`

- 显示：无线发送字符串
- 值输入：`str`
- 自动包含：#include 
- 生成代码：`include_myLib_asr_NRF24L01#include"myLib/asr_NRF24L01.h"nrf24l01.write();`

## TW-TTS语音合成模块（id=808, v0.01, 适用: asr_pro）— 12 块

### `tts_action`

- 显示：语音合成TTS  
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `action` 取值：停止播放=.tts_stop();；暂停播放=.tts_pause();；继续播放=.tts_resume();
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_`

### `tts_alert`

- 显示：语音合成TTS 警示音(1s)
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `alert` 取值：警示音1=1；警示音2=2；警示音3=3；警示音4=4；警示音5=5
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_play_alert();`

### `tts_init`

- 显示：语音合成TTS 初始化
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"var_declare_TW_TTS tts__&TW_TTS tts_(&);tts_.begin();`

### `tts_msg`

- 显示：语音合成TTS 提示音(1s)
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `msg` 取值：提示音1=1；提示音2=2；提示音3=3；提示音4=4；提示音5=5
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_play_msg();`

### `tts_play`

- 显示：语音合成TTS 播报
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_play();`

### `tts_play_num`

- 显示：语音合成TTS 播报
- 值输入：`val`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_play("");`

### `tts_querystate`

- 显示：语音合成TTS 当前状态
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_queryState()`

### `tts_ring`

- 显示：语音合成TTS 铃声(1s)
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `ring` 取值：铃声1=1；铃声2=2；铃声3=3；铃声4=4；铃声5=5
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_play_ring();`

### `tts_speed`

- 显示：语音合成TTS 速度(0-9)
- 值输入：`spd`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_speed();`

### `tts_state`

- 显示：语音合成TTS 状态
- 下拉 `state` 取值：播放=TTS_STATE_PLAYING；空闲=TTS_STATE_IDLE；初始化=TTS_STATE_INIT；正确帧检查=TTS_STATE_CHECK；查询失败/命令错误=TTS_STATE_ERROR
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"`

### `tts_tone`

- 显示：语音合成TTS 语调(0-9)
- 值输入：`tone`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_tone();`

### `tts_volume`

- 显示：语音合成TTS 音量(0-9)
- 值输入：`vol`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"tts_.tts_volume();`

## 语音合成（id=627, v0.01, 适用: asr_pro）— 10 块

### `tts_action`

- 显示：语音合成TTS  
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `action` 取值：停止播放=.tts_stop();；暂停播放=.tts_pause();；继续播放=.tts_resume();
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_`

### `tts_alert`

- 显示：语音合成TTS 警示音(1s)
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `alert` 取值：警示音1=1；警示音2=2；警示音3=3；警示音4=4；警示音5=5
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_play_alert();`

### `tts_init`

- 显示：语音合成TTS 初始化
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"var_declare_TTS_ASR tts__&TTS_ASR tts_(&);tts_.begin();`

### `tts_msg`

- 显示：语音合成TTS 提示音(1s)
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `msg` 取值：提示音1=1；提示音2=2；提示音3=3；提示音4=4；提示音5=5
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_play_msg();`

### `tts_play`

- 显示：语音合成TTS 播报
- 值输入：`str`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_play();`

### `tts_play_num`

- 显示：语音合成TTS 播报
- 值输入：`val`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_play("");`

### `tts_ring`

- 显示：语音合成TTS 铃声(1s)
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 下拉 `ring` 取值：铃声1=1；铃声2=2；铃声3=3；铃声4=4；铃声5=5
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_play_ring();`

### `tts_speed`

- 显示：语音合成TTS 速度(0-9)
- 值输入：`spd`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_speed();`

### `tts_tone`

- 显示：语音合成TTS 语调(0-9)
- 值输入：`tone`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_tone();`

### `tts_volume`

- 显示：语音合成TTS 音量(0-9)
- 值输入：`vol`
- 下拉 `port` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_tts_asr#include "mylib/tts_asr.h"tts_.tts_volume();`

## 且歌的LED（id=341, v0.0.1, 适用: asr_pro）— 7 块

### `asrpro_qiege_led`

- 显示：打开板载LED
- 生成代码：`TM1650_Init();//TM1650初始化`

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm1650_clear`

- 显示：TM1650清除
- 自动包含：#include "mylib/TM1650.h"
- 生成代码：`include_TM1650#include "mylib/TM1650.h"TM1650_clear();//TM1650清除`

### `tm1650_display`

- 显示：TM1650显示
- 值输入：`num`
- 下拉 `state` 取值：整数=Num；小数=Float
- 自动包含：#include "mylib/TM1650.h"
- 生成代码：`include_TM1650#include "mylib/TM1650.h"TM1650_display();`

### `tm1650_displaybit`

- 显示：TM1650第 位显示 小数点
- 值输入：`digit`, `bit`, `dot`
- 自动包含：#include "mylib/TM1650.h"
- 生成代码：`include_TM1650#include "mylib/TM1650.h"TM1650_displayBit(,,);`

## 1602液晶屏（id=546, v0.0.1, 适用: asr_pro）— 18 块

### `liquidcrysta_clear_v103`

- 显示：1602（并口）液晶屏清除
- 自动包含：#include "
- 生成代码：`include_myLib_asr_lcd1602#include "myLib/asr_lcd1602.h"asr_lcd1602_.clear();`

### `liquidcrysta_init_v103`

- 显示：1602（并口）液晶屏初始化 RS RW E DATA
- 值输入：`RS`, `RW`, `E`
- 下拉 `DATA` 取值：PA=PA；PB=PB
- 自动包含：#include " asr_lcd1602 asr_lcd1602_
- 生成代码：`include_myLib_asr_lcd1602#include "myLib/asr_lcd1602.h"var_declare_asr_lcd1602 asr_lcd1602_____);asr_lcd1602 asr_lcd1602_(,,,);asr_lcd1602_.init();`

### `liquidcrysta_show_char_v103`

- 显示：1602（并口）液晶屏显示字符 坐标X 坐标Y
- 值输入：`char`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_lcd1602#include "myLib/asr_lcd1602.h"asr_lcd1602_.show_char(,,);`

### `liquidcrysta_show_float_v103`

- 显示：1602（并口）液晶屏显示小数 精度 坐标X 坐标Y
- 值输入：`num`, `x`, `y`
- 下拉 `precision` 取值：保留一位=1；保留二位=2；保留三位=3；保留四位=4
- 自动包含：#include "
- 生成代码：`include_myLib_asr_lcd1602#include "myLib/asr_lcd1602.h"asr_lcd1602_.show_float(,,,);`

### `liquidcrysta_show_num_v103`

- 显示：1602（并口）液晶屏显示数字 坐标X 坐标Y
- 值输入：`num`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_lcd1602#include "myLib/asr_lcd1602.h"asr_lcd1602_.show_num(,,);`

### `liquidcrysta_show_string_v103`

- 显示：1602（并口）液晶屏显示字符串 坐标X 坐标Y
- 值输入：`string`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_lcd1602#include "myLib/asr_lcd1602.h"asr_lcd1602_.show_string(,,);`

### `v103_liquidcrystal_backlight`

- 显示：1602液晶屏（IIC） SDA SCL 开启背光
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC  CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC  CH32V_IIC__(,);CH32V_IIC__.backlight();`

### `v103_liquidcrystal_begin`

- 显示：1602液晶屏（IIC）初始化 SDA SCL 设备地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.begin();`

### `v103_liquidcrystal_blink_off`

- 显示：1602液晶屏（IIC） SDA SCL 关闭光标闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.blink_off();`

### `v103_liquidcrystal_blink_on`

- 显示：1602液晶屏（IIC） SDA SCL 开启光标闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.blink_on();`

### `v103_liquidcrystal_clear`

- 显示：1602液晶屏（IIC） SDA SCL 清屏
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.clear();`

### `v103_liquidcrystal_cursor_off`

- 显示：1602液晶屏（IIC） SDA SCL 关闭下划线闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.cursor_off();`

### `v103_liquidcrystal_cursor_on`

- 显示：1602液晶屏（IIC） SDA SCL 开启下划线闪烁
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.cursor_on();`

### `v103_liquidcrystal_display`

- 显示：1602液晶屏（IIC） SDA SCL 开启显示
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.display();`

### `v103_liquidcrystal_nobacklight`

- 显示：1602液晶屏（IIC） SDA SCL 关闭背光
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.noBacklight();`

### `v103_liquidcrystal_nodisplay`

- 显示：1602液晶屏（IIC） SDA SCL 关闭显示
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.noDisplay();`

### `v103_liquidcrystal_printstr`

- 显示：1602液晶屏（IIC） SDA SCL 显示字符串
- 值输入：`SDA`, `SCL`, `str`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.printstr();`

### `v103_liquidcrystal_setcursor`

- 显示：1602液晶屏（IIC） SDA SCL 设置坐标 X Y
- 值输入：`SDA`, `SCL`, `X`, `Y`
- 自动包含：#include "myLib/asr_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_asr_LCD1602_IIC#include "myLib/asr_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.setCursor(,);`

## 拼图加速器（id=587, v1.3.1, 适用: stc8/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003）— 16 块

### `lb_fma_math_array_get`

- 显示：LB数组 第 项
- 值输入：`P0`
- 生成代码：`__*(+)*(+)`

### `lb_fma_math_array_set`

- 显示：LB数组 第 项为
- 值输入：`P0`, `P1`
- 生成代码：`__[]=[]=`

### `lb_fma_math_define_chinese`

- 显示：LB 宏替换为
- 自动包含：#define 
- 生成代码：`__define_#define`

### `lb_fma_math_out_t_v_o`

- 值输入：`P0`, `P1`
- 下拉 `opt0` 取值：加=+；减=-；乘=*；除=/；相等===；不等=!=；>=>；<=<；>==>=；<==<=；或=||；且=&&；自写=0
- 生成代码：`0`

### `lb_fma_math_t_v_o_in`

- 显示：LB 
- 值输入：`P0`
- 下拉 `opt0` 取值：赋值==；自增:=+=；自减:=-=；自增1;//=1；自减1;//=2
- 生成代码：`__1++;2--;`

### `lb_fma_math_var_chinese`

- 显示：LB
- 生成代码：`__`

### `lb_fma_math_var_create_chinese`

- 显示：LB声明 为 自定义
- 下拉 `opt2` 取值：全局=0；私有=1
- 下拉 `opt0` 取值：位于只读区(51核)=0x0；位于可读写区(51核)=0x1；位于可读写扩展区(51核)=0x2；只读32核=0x3；可读写32核=0x4；自定义=0x20
- 下拉 `opt1` 取值：无符号8位=0x0；无符号16位=0x1；无符号32位=0x2；有符号8位=0x3；有符号16位=0x4；有符号32位=0x5；单精度浮点=0x6；开关(51核)=0x7；开关(32核)=0x8；空=0x20
- 生成代码：`__codedataxdatauint8_tuint16_tuint32_tint8_tint16_tint32_tfloatbitboolvar_declare_`

### `lb_mfb_countdown_do`

- 显示：命名新计数器为 并启用 上框内程序,计数达标时执行一次
- 值输入：`v0`
- 语句槽：`ctxt`
- 自动包含：uint32_t 
- 生成代码：`ctxtvar_declare_uint32_tGC_=0xFFFFFFFF;//倒计数单元声明if(GC_&& GC_< 0XFFFFFFFF){GC_--;}else if(!GC_){GC_--;}`

### `lb_mfb_countdown_get`

- 显示：获取计数器 状态
- 值输入：`v0`
- 下拉 `op` 取值：已结束并关闭=0；剩余次数=1
- 生成代码：`// GC_==0xFFFFFFFF)GC_+1`

### `lb_mfb_countdown_set`

- 显示：重置计数器 计数 次
- 值输入：`v0`, `v1`
- 生成代码：`GC_=`

### `lb_mfc_superstring_geta`

- 显示：字符串管家
- 值输入：`v0`
- 下拉 `opt0` 取值：获取字节数=fun0；获取字符指针=fun1；====fun2
- 自动包含：String *
- 生成代码：`var_declare_String *pStr_;//托管字符串用的指针pStr_=&`

### `lb_mfc_superstring_init`

- 显示：LB新建 代理,命名为 并托管
- 值输入：`v0`, `v1`
- 下拉 `n0` 取值：字符串(限C++)=String；8位无符号数组=unsigned char
- 生成代码：`LB_MFC_Point_StringLB_MFC_SuperString_var_declare_*;//托管数组或字符串用的指针String=&=`

### `lb_mfc_superstring_qa`

- 显示：LB字符串管家
- 值输入：`v0`, `v1`
- 下拉 `opt0` 取值：是否包含此文本:=0；暂无功能=1；暂无功能=2
- 生成代码：`(uint32_t)(LB_MFC_SuperString_->indexOf(,0)+1)//暂无功能`

### `lb_mfc_superstring_savea`

- 显示：字符串管家
- 值输入：`v0`, `v1`
- 下拉 `opt0` 取值：其文本写入数组=0；暂无功能=1；-----=fun2
- 生成代码：`LB_MFC_SuperString_if(){->toCharArray(,sizeof(),0);}`

### `lb_prg_ctrii_count_box`

- 显示：LB 倒计数执行框 命名为: 初值为
- 值输入：`v0`, `v1`
- 语句槽：`ctxt`
- 下拉 `opt0` 取值：计数为0后,框内程序仅执行一次,并重新计数=0；计数为0后,框内程序一直可执行,不重新计数=1；计数为0后,框内程序只执行一次,不重新计数=2
- 自动包含：uint32_t 
- 生成代码：`ctxtGSC_var_declare_uint32_t=0xFFFFFFFF;//约定执行单元的计数器定义if(&&< 0XFFFFFFFF){--; }else if(!){=}if(&&< 0XFFFFFFFF){--; }else if(!){}if(&&< 0XFFFFFFFF){--; }else if(!){--;}`

### `lbmfa_luoji_x_to_y`

- 显示：到 之间(含)
- 值输入：`v1`, `v2`, `v3`
- 下拉 `m` 取值：在=y；不在=n
- 生成代码：`y(>=)&&(<=)(<)//(>)`

## GC9A01A（id=478, v0.0.1, 适用: twen_asr/asr_pro）— 21 块

### `gc9a01a_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.clear();`

### `gc9a01a_color`

- 下拉 `color` 取值：白色=GC9A01A_LCD_WHITE；黑色=GC9A01A_LCD_BLACK；蓝色=GC9A01A_LCD_BLUE；淡紫色=GC9A01A_LCD_BRED；青蓝色=GC9A01A_LCD_GBLUE；红色=GC9A01A_LCD_RED；洋红色=GC9A01A_LCD_MAGENTA；绿色=GC9A01A_LCD_GREEN；青色=GC9A01A_LCD_CYAN；黄色=GC9A01A_LCD_YELLOW；棕色=GC9A01A_LCD_BROWN；棕红色=GC9A01A_LCD_BRRED；灰色=GC9A01A_LCD_GRAY；深蓝色=GC9A01A_LCD_DARKBLUE；浅蓝色=GC9A01A_LCD_LIGHTBLUE；灰蓝色=GC9A01A_LCD_GRAYBLUE；浅绿色=GC9A01A_LCD_LIGHTGREEN；浅灰色=GC9A01A_LCD_LGRAY；浅灰蓝色=GC9A01A_LCD_LGRAYBLUE；浅棕蓝色=GC9A01A_LCD_LBBLUE
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"`

### `gc9a01a_color_block`

- 生成代码：`0x`

### `gc9a01a_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a._circle(,,,);`

### `gc9a01a_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.draw_line(,,,,);`

### `gc9a01a_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.draw_point(,,);`

### `gc9a01a_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a._rectangle(,,,,);`

### `gc9a01a_print`

- 显示：彩屏打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.();`

### `gc9a01a_rgb_gbr_order`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `bool` 取值：0=0；1=1
- 自动包含：#define GC9A01A_RGB_GBR_ORDER   #include 
- 生成代码：`include_spitft_RGB_OREDR#define GC9A01A_RGB_GBR_ORDERinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"`

### `gc9a01a_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标 X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a._round_rect(,,,,,);`

### `gc9a01a_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.set_direction();`

### `gc9a01a_setbgmode`

- 显示：彩屏文本颜色与背景色
- 下拉 `bool` 取值：叠加=1；无叠加=0
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.set_bg_mode();`

### `gc9a01a_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.set_cursor(,);`

### `gc9a01a_settextcolor`

- 显示：彩屏设置文本颜色 背景颜色
- 值输入：`textcolor`, `textbgcolor`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.set_text_color(,);`

### `gc9a01a_settextsize`

- 显示：彩屏设置文本字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define  #include 
- 生成代码：`define_ASC2_#defineASC2_include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.set_text_size();`

### `gc9a01a_setwrap`

- 显示：彩屏文本自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.set_text_wrap();`

### `gc9a01a_show_qrcode`

- 显示：彩屏显示二维码 X Y 版本 纠错等级 信息
- 值输入：`x`, `y`, `mesg`
- 下拉 `size` 取值：1(21x21)=1；2(25x25)=2；3(29x29)=3；4(33x33)=4；5(37x37)=5；6(41x41)=6；7(45x45)=7；8(49x49)=8；9(53x53)=9；10(57x57)=10；11(61x61)=11；12(65x65)=12；13(69x69)=13；14(73x73)=14；15(77x77)=15；16(81x81)=16；17(85x85)=17；18(89x89)=18；19(93x93)=19；20(101x101)=20；21(101x101)=21；22(105x105)=22；23(109x109)=23；24(113x113)=24；25(117x117)=25；26(121x121)=26；27(125x125)=27；28(129x129)=28；29(133x133)=29；30(137x137)=30；31(141x141)=31；32(145x145)=32；33(149x149)=33；34(153x153)=34；35(157x157)=35；36(161x161)=36；37(165x165)=37；38(169x169)=38；39(173x173)=39；40(177x177)=40
- 下拉 `level` 取值：0=0；1=1；2=2；3=3
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.show_qrcode(,,,,);`

### `gc9a01a_showfont`

- 显示：彩屏显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.draw_hanzi_();`

### `gc9a01a_showpicture`

- 显示：彩屏显示图片 X Y 宽度 高度 从
- 值输入：`x`, `y`, `width`, `height`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a.show_picture(,,,,);`

### `gc9a01a_soft_init`

- 显示：彩屏初始化（模拟SPI） 分辨率 CS SCK SDA A0
- 值输入：`CS`, `SCK`, `MOSI`, `DC`, `RST`
- 下拉 `reso` 取值：240*240=240, 240
- 自动包含：#define GC9A01A_CS_PIN  #define GC9A01A_CS_GPIO_PIN gpio_pin_
- 生成代码：`define_gc9a01a_cspin#define GC9A01A_CS_PINdefine_gc9a01a_csgpio#define GC9A01A_CS_GPIO_PIN gpio_pin_define_gc9a01a_dcpin#define GC9A01A_A0_PINdefine_gc9a01a_dcgpio#define GC9A01A_A`

### `gc9a01a_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a._triangle(,,,,,,);`

## 播音（id=660, v0.0.3, 适用: twen_asr/asr_pro）— 5 块

### `bo_shen`

- 显示：播放语音 ID
- 值输入：`arg1`
- 自动包含：#include "myLib/asr_event.h"
- 生成代码：`include_mylib_asr_event#include "myLib/asr_event.h"play_audio();`

### `bo_shen2`

- 显示：播放语音 ID
- 值输入：`arg2`
- 自动包含：#include "myLib/asr_event.h"
- 生成代码：`include_mylib_asr_event#include "myLib/asr_event.h"prompt_play_by_cmd_id(, -1, play_end_callback, false)`

### `bo_shen3`

- 显示：就地播报 ID： 是否播报完 是否打断播报
- 值输入：`arg2`
- 下拉 `NAME` 取值：是=true；否=false
- 下拉 `NAME2` 取值：是=true；否=false
- 自动包含：#include "myLib/LB_YuYinKu1A.h"
- 生成代码：`include_mylib_LB_YuYinKu1A#include "myLib/LB_YuYinKu1A.h"F11_BoBaoIDJiuDi0(,,);`

### `bo_shen5`

- 显示：播报 数字 播报模式
- 值输入：`arg2`
- 下拉 `NAME` 取值：数值=1；号码=0
- 自动包含：#include "myLib/asr_event.h"
- 生成代码：`include_mylib_asr_event#include "myLib/asr_event.h"play_num((int64_t)(* 100),);`

### `bo_shen_int`

- 显示：初始化 语音播放ID块
- 自动包含：#include "myLib/LB_YuYinKu1A.h" #include "myLib/asr_event.h"
- 生成代码：`include_mylib_LB_YuYinKu1A#include "myLib/LB_YuYinKu1A.h"include_mylib_asr_event#include "myLib/asr_event.h"`

## ASR_TM1638（id=351, v0.0.4, 适用: twen_asr/asr_pro）— 13 块

### `asr_digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8

### `asr_flatbitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `asr_inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `asr_math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `asr_tm1638_board_begin`

- 显示：TM1638 SCK DIO STB 初始化
- 值输入：`SCK`, `DIO`, `STB`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.begin();`

### `asr_tm1638_board_clear`

- 显示：TM1638 SCK DIO STB 清除
- 值输入：`SCK`, `DIO`, `STB`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.clear();`

### `asr_tm1638_board_display_bit`

- 显示：TM1638 SCK DIO STB 第 位显示
- 值输入：`SCK`, `DIO`, `STB`, `bit`, `num`, `point`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.display_bit(, (- 1 ),);`

### `asr_tm1638_board_display_float`

- 显示：TM1638 SCK DIO STB 显示小数 精度
- 值输入：`SCK`, `DIO`, `STB`, `num`, `precision`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.display_float(,);`

### `asr_tm1638_board_display_num`

- 显示：TM1638 SCK DIO STB 显示数字
- 值输入：`SCK`, `DIO`, `STB`, `num`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.display_num();`

### `asr_tm1638_board_display_time`

- 显示：TM1638 SCK DIO STB 显示时间 时
- 值输入：`SCK`, `DIO`, `STB`, `h`, `m`, `s`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.display_time(,,);`

### `asr_tm1638_board_read_key`

- 显示：TM1638 SCK DIO STB 读取按键
- 值输入：`SCK`, `DIO`, `STB`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.read_key()`

### `asr_tm1638_board_set_brightness`

- 显示：TM1638 SCK DIO STB 设置亮度(0-7)
- 值输入：`SCK`, `DIO`, `STB`, `num`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.set_brightness();`

### `asr_tm1638_board_write_all_led`

- 显示：TM1638 SCK DIO STB 写入所有LED
- 值输入：`SCK`, `DIO`, `STB`, `num`
- 自动包含：#include " TM1638_BOARD tm1638_
- 生成代码：`include_myLib_ASR_TM1638_BOARD#include "myLib/ASR_TM1638_BOARD.h"var_declare_TM1638_BOARD tm1638______TM1638_BOARD tm1638___(,,);tm1638___.write_all_LED();`

## 数码管直驱库（id=501, v0.0.2, 适用: asr_pro）— 7 块

### `display_xiaoshu`

- 显示：数码管第 位开始显示小数(1位小数)
- 值输入：`num`
- 生成代码：`smg_display_float(-1,);`

### `shumaguan_clear`

- 显示：数码管清屏
- 下拉 `NAME` 取值：第1位=0；第2位=1；第3位=2；第4位=3；第5位=4；第6位=5；第7位=6；第8位=7；全部=0xff
- 生成代码：`smg_display_clear_bit();//数码管清指定位`

### `shumaguan_dian`

- 显示：数码管指定第 位小数点
- 下拉 `NAME1` 取值：亮=1；灭=0
- 生成代码：`smg_display_dian(-1,);//数码管指定位控制小数点`

### `shumaguan_displaybit`

- 显示：数码管指定位 显示
- 下拉 `NAME1` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9；a=10；b=11；C=12；d=13；E=14；F=15；-=16；H=18；L=19；J=20；b=21；c=22；d=23；n=24；h=25；一=26；二=27；三=28
- 生成代码：`smg_display_update_buf(-1,);//数码管指定位显示字符`

### `shumaguan_displayzhengshu`

- 显示：数码管第 位开始显示整数
- 值输入：`num`
- 生成代码：`smg_display_num(-1,);`

### `shumaguan_init`

- 显示：初始化数码管 段输出 第8位 第7位 第6位 第5位(万)
- 值输入：`sr8`, `sr7`, `sr6`, `sr5`, `sr4`, `sr3`, `sr2`, `sr1`
- 下拉 `type` 取值：共阳(段码高电平点亮)=smg_yang；共阴(段码低电平点亮)=smg_ying
- 下拉 `GpIO` 取值：PA=HAL_PA_BASE；PB=HAL_PB_BASE
- 下拉 `saomiao` 取值：低四位(4-1)=0；高四位(8-5)=1；整8位(8-1)=2
- 自动包含：#include " #define 
- 生成代码：`TRUETRUETRUETRUETRUETRUETRUETRUEinclude_myLib_asr_shumaguan#include "myLib/asr_shumaguan.h"define_#definedefine_SAOMIAO_WEISHU#defineSAOMIAO_WEISHUdefine_SMG_PORT#defineSMG_PORTdef`

### `shumaguan_shaomiao`

- 显示：数码管扫描1MS调用 详情右键帮助
- 生成代码：`smg_scan_callback();//数码管扫描回调`

## 万能函数和寄存器（id=633, v0.0.1, 适用: stc8/stc16/stc32g/tw32f003/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003）— 14 块

### `bianliang32_tyes`

- 显示：变量类型(32位) 变量名 注释
- 值输入：`blsme`
- 下拉 `type` 取值：无符号8位=uint8_t；无符号16位=uint16_t；无符号32位=uint32_t；有符号8位=int8_t；有符号16位=int16_t；有符号32位=int32_t；小数/浮点=float；双浮点=double；长整数=long；长长整数=long long
- 生成代码：`/**/`

### `bianliang_tyes`

- 显示：变量类型(STC) 变量名 注释
- 值输入：`blsme`
- 下拉 `type` 取值：无符号8位=uint8；无符号16位=uint16；无符号32位=uint32；有符号8位=int8；有符号16位=int16；有符号32位=int32；小数/浮点=float
- 生成代码：`/**/`

### `enuminits`

- 显示：enum结构体  注释
- 语句槽：`yujunames`
- 自动包含：typedef enum {//
- 生成代码：`yujunamesvar_declare_typedef enum {__}typedef enum {//}`

### `enumtbianliang`

- 显示：静态数据(enum) 声明 序号 注释
- 生成代码：`=,//`

### `hongdingyi`

- 显示：宏定义 指向 注释
- 自动包含：#define 
- 生成代码：`define___#define//`

### `structbianliang`

- 显示：共同体或结构体 声明  变量名 注释
- 生成代码：`;//`

### `structinits`

- 显示：struct结构体   
- 语句槽：`yujunames`
- 自动包含：struct   
- 生成代码：`yujunamesvar_declare_struct{__};struct{//};`

### `structyes`

- 显示：声明 指向结构体 注释
- 生成代码：`struct;//`

### `unioninits`

- 显示：union共用体   注释
- 语句槽：`yujunames`
- 自动包含：typedef union 
- 生成代码：`yujunamesvar_declare_typedef union{__};typedef union{//};`

### `wnnhs`

- 显示：函数名 变量定义 注释 执行
- 值输入：`hsname`, `hsdef`
- 语句槽：`hsrun`
- 自动包含：void  void 
- 生成代码：`hsrunvar_declare_void_void();var_declare_void_)__{}void()//{}`

### `wnnhsr`

- 显示：返回类型 函数名 变量 注释 执行
- 值输入：`hstype`, `hsname`, `hsdef`
- 语句槽：`hsrun`
- 生成代码：`hsrunvar_declare__);();var_declare__)__{}()//{}`

### `wnnhsrbak`

- 显示：返回函数 变量定义 注释
- 值输入：`hsname`, `hsdef`
- 生成代码：`()`

### `wnnhsrun`

- 显示：函数名 变量定义 注释
- 值输入：`hsname`, `hsdef`
- 生成代码：`();//`

### `yiweicc`

- 显示：位值(或定义名) 二进制位 注释
- 值输入：`CFGSS`
- 下拉 `HEXTOBIT` 取值：B7=<< 7；B6=<<6；B5=<<5；B4=<<4；B3=<<3；B2=<<2；B1=<<1；B0=<<0
- 生成代码：`()/**/`

## EC11编码器扫描库(32位)（id=608, v0.1.4, 适用: tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x）— 3 块

### `tw32_ec11_jisuan`

- 显示：EC11 放定时器1~5MS调用 KA KB KD 请自己把IO初始化为输入模式，因芯片引脚设置不通用 正转执行
- 值输入：`ka`, `kb`, `kd`
- 语句槽：`zhenzhuan`, `fanzhuan`, `anzhenzhuan`, `anfanzhuan`, `danji`, `shuangji`, `changan`, `changankai`
- 自动包含：#include "myLib/TW32_EC11.h"//声明库头文件 TW32_EC11 TW32_EC11_
- 生成代码：`zhenzhuanfanzhuananzhenzhuananfanzhuandanjishuangjichanganchangankaiinclude_TW32EC11#include "myLib/TW32_EC11.h"//声明库头文件TW32_EC11TW32_EC11 TW32_EC11_;//实例化对象var_declare_uint8_t  EC`

### `tw32_ec11_kuaiman`

- 显示：设置判断间隔 MS KA KB KD 慢转执行
- 值输入：`ka`, `kb`, `kd`
- 语句槽：`IF0`, `IF1`
- 生成代码：`IF0IF1if(EC11_) {}     else{}     EC11_=`

### `tw32_ec11_shezhi`

- 显示：EC11初始设置 消抖 MS;双击 MS;长按 MS;长按回报 MS;
- 自动包含：#define KEY_COUNT_DESHAKING  #define KEY_COUNT_LONGT 
- 生成代码：`defineKEY_COUNT_DESHAKING#define KEY_COUNT_DESHAKING//按键消抖时间MSdefineKEY_COUNT_LONGT#define KEY_COUNT_LONGT//长按按键判断时间MSdefineKEY_COUNT_DUAL#define KEY_COUNT_DUAL//双击按键判断时间MSdefineKE`

## 无线发送-1527（id=133, v0.1.2, 适用: twen_asr/asr_pro）— 2 块

### `rf1527_init`

- 显示：无线发送-1527 初始化 引脚 占用定时器 地址
- 值输入：`ioinput`, `arg1`
- 下拉 `Timer` 取值：TIMER0=0；TIMER1=1；TIMER2=2；TIMER3=3
- 自动包含：#include "asr_rf1527.h" rf1527 rf_
- 生成代码：`include_rf1527.h#include "asr_rf1527.h"define_rf1527_classrf1527 rf_(,TIMER,);`

### `rf1527_send`

- 显示：引脚 无线发送-1527 数据 重复次数
- 值输入：`pin`, `arg1`, `arg2`
- 生成代码：`rf_.send(,);`

## HC595控制（id=511, v0.0.2, 适用: asr_pro）— 6 块

### `asr__hc595_send_x_y`

- 显示：HC595 从第 位到 位输出（0或1）
- 值输入：`BIT1`, `BIT2`, `DATA`
- 生成代码：`_HC595_Send_x_y(,,);`

### `asr_hc595_qingchu_`

- 显示：HC595清除所有端口
- 生成代码：`_HC595_disable();`

### `asr_hc595_sendarr_`

- 显示：HC595发送数组 发送数组长度
- 生成代码：`_HC595_Send_arr(,);`

### `asr_hc595_sendbit_`

- 显示：HC595 第 端口 第 位变成
- 下拉 `bit` 取值：1=0；2=1；3=2；4=3；5=4；6=5；7=6；8=7
- 下拉 `dainping` 取值：高电平=1；低电平=0
- 生成代码：`_HC595_Send_Bit(-1,,);`

### `asr_hc595_sendbyte_`

- 显示：HC595向端口 发送数据
- 值输入：`PORT`, `DATA`
- 生成代码：`_HC595_Send_Updata(-1,);`

### `asr_hc595init_`

- 显示：HC595初始化 级联 SDA RCK SCK
- 值输入：`JL`, `SDA`, `RCK`, `SCK`
- 自动包含：#define  #define 
- setup 注入：_HC595_Init();
- 生成代码：`define_HC595_DS#defineHC595_DSdefine_HC595_STCP#defineHC595_STCPdefine_HC595_SHCP#defineHC595_SHCPdefine_hc595_num#definehc595_numinclude_myLib_asr_ch595#include "myLib/asr_ch595.h`

## ASRPRO语音合成（id=784, v0.0.3, 适用: asr_pro）— 1 块

### `asrpro_serial`

- 显示：ASRPRO播放串口
- 值输入：`TEXT`
- 自动包含：#include "HardwareSerial.h"
- setup 注入：Serial.begin(9600);
- 生成代码：`asrpro_serial_initasrpro_serial_init#include "HardwareSerial.h"asrpro_serial_setupSerial.begin(9600);// 发送语音合成指令到ASRPRO模块Serial.print("TEXT:");  // 指令前缀Serial.print();  // 用户输入文本Se`

## 超声波（id=658, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g/asr_pro）— 1 块

### `csb`

- 显示：超声波 距离
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

## LED亮度库（id=339, v0.0.2, 适用: asr_pro）— 3 块

### `asrpro_hsd_led_gao`

- 显示：led高亮

### `asrpro_hsd_led_wei`

- 显示：led微亮

### `asrpro_hsd_led_zhong`

- 显示：led中亮

## MAX_7219_级联_全能版（id=639, v6.6.6, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/custom_51/lv_python_4g）— 6 块

### `stc_init_7219`

- 显示：MAX7219初始化 CLK = SCK LOAD/CS = RCK DIN = SI  级联 个 
- 值输入：`PIN_CLK`, `PIN_CS`, `PIN_DIN`
- 下拉 `INIT1` 取值：译码器关闭=0x00；译码器打开=0x01
- 下拉 `INIT2` 取值：1=0x00；2=0x01；3=0x02；4=0x03；5=0x04；6=0x05；7=0x06；8=0x07；9=0x08；10=0x09；11=0x0a；12=0x0b；13=0x0c；14=0x0d；15=0x0e；16=0x0f
- 下拉 `INIT3` 取值：8=0x07；7=0x06；6=0x05；5=0x04；4=0x03；3=0x02；2=0x01；1=0x00
- 下拉 `INIT4` 取值：设断电=0x00；设显示=0x01
- 下拉 `INIT5` 取值：设正常=0x00；设测试=0x01
- 自动包含：#define  #define Max7219_pin_CLK_MODE {
- 生成代码：`define_Max7219_pin_CLK#defineMax7219_pin_CLK0x00xdefine_Max7219_pin_CLK_MODE#define Max7219_pin_CLK_MODE {M1&=~M0/=;} //推挽输出define_Max7219_pin_CS#defineMax7219_pin_CS0x00xdefine_Ma`

### `stc_jilian_yinjiao`

- 下拉 `duoxin` 取值：16=0x10；15=0x0F；14=0x0E；13=0x0D；12=0x0C；11=0x0B；10=0x0A；9=0x09；8=0x08；7=0x07；6=0x06；5=0x05；4=0x04；3=0x03；2=0x02；1=0x01；“0”全部=0x00

### `stc_liang_du`

- 显示：亮度设
- 下拉 `liang_du` 取值：1=0x00；2=0x01；3=0x02；4=0x03；5=0x04；6=0x05；7=0x06；8=0x07；9=0x08；10=0x09；11=0x0a；12=0x0b；13=0x0c；14=0x0d；15=0x0e；16=0x0f
- 生成代码：`liang_du();`

### `stc_qing_chu_shan`

- 显示：注：选第“0”为全级联芯片清零并灭屏！！！→ 选第 个级联芯片   灭屏并清零
- 值输入：`shan`
- 下拉 `wei` 取值：全=0x00；第一个=0x01；第二个=0x02；第三个=0x03；第四个=0x04；第五个=0x05；第六个=0x06；第七个=0x07；第八个=0x08
- 生成代码：`qing_chu(,);`

### `stc_quankai_quanguan`

- 显示：注：选第“0”为全级联芯片统一模式！！！→ 选第 个级联芯片   模式
- 值输入：`quan`
- 下拉 `mei` 取值：设掉电清零=0x00；设显示数据=0x01
- 生成代码：`quankai_quanguan(,);`

### `stc_xianshi_shuju`

- 显示：MAX7219显示数据位  选第 个级联芯片  打开 位/行  显示
- 值输入：`xian`, `hang`, `lie`
- 下拉 `dian` 取值：不显=0x00；显示=0x80
- 生成代码：`Write_hang_lie_Max7219(,,,);`

## 打开LED（id=482, v0.0.1, 适用: asr_pro）— 1 块

### `zd`

- 显示：打开LED

##   位运算（id=613, v0.0.3, 适用: stc32g/asr_pro/ch32v103/ch32v003）— 8 块

### `add_ope`

- 显示：+=
- 值输入：`NAME`, `NAME1`
- 生成代码：`+=`

### `add_wise`

- 显示：变量  ++ 
- 值输入：`PIN`
- 生成代码：`++`

### `and_ope`

- 显示：&=
- 值输入：`NAME`, `NAME1`
- 生成代码：`&=`

### `and_wise`

- 显示：&=
- 值输入：`NAME`
- 生成代码：`&=`

### `or_ope`

- 显示：|=
- 值输入：`NAME`, `NAME1`
- 生成代码：`/=`

### `or_wise`

- 显示：|=
- 值输入：`NAME`
- 生成代码：`/=`

### `sub_ope`

- 显示：-=
- 值输入：`NAME`, `NAME1`
- 生成代码：`-=`

### `sub_wise`

- 显示：变量  -- 
- 值输入：`PIN`
- 生成代码：`--`

## smarthome（id=578, v0.0.2, 适用: asr_pro）— 3 块

### `smarthome`

- 显示：语音识别id 结构体
- 值输入：`snid`, `data`
- 自动包含：#include " SystemData sysData;
- 生成代码：`include_myLib_smartHome#include "myLib/smartHome.h"var_declare_SystemData sysData;SystemData sysData;action(,&)`

### `xxx2_init`

- 显示：xxx2_初始化或输出 参数1 参数2
- 值输入：`ARG1`, `ARG2`
- 自动包含：#include "mylib/xxx2.h"
- 生成代码：`include_mylib_xxx2#include "mylib/xxx2.h"xxx2_init(,);//xxx2_初始化或输出`

### `xxx_init`

- 显示：xxx_初始化或输出
- 自动包含：#include "mylib/xxx.h"
- 生成代码：`include_mylib_xxx#include "mylib/xxx.h"xxx_init();//xxx初始化或输出`

## [WS2812]333（id=584, v0.01, 适用: twen_asr/asr_pro/asr_mcu）— 1 块

### `ws2812_demo_33`

- 显示：内置灯效：【拾音呼吸流光】   亮度  ， 声音传感器在引脚 上
- 下拉 `pin` 取值：PC4=20
- 生成代码：`ws2812.rainbow(,);`

## 播放串口语音（id=783, v0.0.1, 适用: asr_pro）— 1 块

### `customserialvoice`

- 显示：播放串口语音
- 自动包含：#include "CustomSerialVoice.h" void initCustomSerialVoice();
- 生成代码：`include_CustomSerialVoice#include "CustomSerialVoice.h"declare_initCustomSerialVoicevoid initCustomSerialVoice();var_receivedStringString receivedString = "";initCustomSerialVoice(`

## My_IR（id=512, v0.0.2, 适用: twen_asr/asr_pro/asr_mcu）— 8 块

### `irsendrev_available`

- 显示：红外接收到数据？
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.available()`

### `irsendrev_recv`

- 显示：红外接收数据
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv()`

### `irsendrev_recv_addr`

- 显示：红外接收地址
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv_addr()`

### `irsendrev_recv_begin`

- 显示：红外接收初始化 引脚
- 值输入：`PIN`
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.begin();`

### `irsendrev_recv_callback`

- 显示：红外接收回调函数
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv_callback();`

### `irsendrev_send_begin`

- 显示：红外发送初始化 引脚
- 下拉 `channel` 取值：PWM0=PWM0；PWM1=PWM1；PWM2=PWM2；PWM3=PWM3；PWM4=PWM4；PWM5=PWM5
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.begin();`

### `irsendrev_send_nec`

- 显示：红外发送NEC码 地址 命令
- 值输入：`address`, `command`
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.send_nec(,);`

### `irsendrev_send_raw`

- 显示：红外发送脉冲串 数组 长度
- 值输入：`buf`, `length`
- 自动包含：#include "myLib/My_IR.h" IRSendRev irsendrev;
- 生成代码：`include_asr_IRSendRev#include "myLib/My_IR.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.sendRaw(,, 38000);`

## 进制转换twen版（id=582, v0.0.2, 适用: tw32f003/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003）— 4 块

### `ascii_to_bcd`

- 显示：进制ASCII转16
- 值输入：`btod`
- 自动包含：uint8_t ascii_to_hex(uint8_t dat); \n uint8_t ascii_to_hex(uint8_t dat) {if((dat >= \
- 生成代码：`var_declare_uint8_t ascii_to_hex_uint8_t dat);uint8_t ascii_to_hex(uint8_t dat);var_declare_uint8_t ascii_to_hex_uint8_t dat) {if__dat >= '0') && _dat <= '9')) return _dat-'0');if_`

### `bcd_to_ascii`

- 显示：进制16转ASCII
- 值输入：`btod`
- 自动包含：uint8_t hex_to_ascii(uint8_t dat); \n uint8_t hex_to_ascii(uint8_t dat) {dat &= 0x0f; if(dat < 10)return (dat+\
- 生成代码：`var_declare_uint8_t hex_to_ascii_uint8_t dat);uint8_t hex_to_ascii(uint8_t dat);var_declare_uint8_t hex_to_ascii_uint8_t dat) {dat &= 0x0f; if_dat < 10)return _dat+'0'); return _da`

### `bcd_to_dec`

- 显示：进制16转10
- 值输入：`btod`
- 自动包含：uint8_t bcd_to_dec(uint8_t val); \n uint8_t bcd_to_dec(uint8_t val) {return((val/16*10) + (val%16));} \n
- 生成代码：`var_declare_uint8_t bcd_to_dec_uint8_t val);uint8_t bcd_to_dec(uint8_t val);var_declare_uint8_t bcd_to_dec_uint8_t val) {return__val_16*10) + _val%16));}uint8_t bcd_to_dec(uint8_t `

### `dec_to_bcd`

- 显示：进制10转16
- 值输入：`dtob`
- 自动包含：uint8_t dec_to_bcd(uint8_t val); \n uint8_t dec_to_bcd(uint8_t val) {return((val/10*16)+(val%10));}\n
- 生成代码：`var_declare_uint8_t dec_to_bcd_uint8_t val);uint8_t dec_to_bcd(uint8_t val);var_declare_uint8_t dec_to_bcd_uint8_t val) {return__val_10*16)+_val%10));}uint8_t dec_to_bcd(uint8_t va`

## 字符串自用库（id=716, v0.0.4, 适用: Air001/asr_pro/ESP32C3）— 6 块

### `freecharpoint`

- 显示：如果  不为空，则释放资源
- 值输入：`PIN`
- 生成代码：`if(NULL !=){     free();= NULL ; }`

### `insertnull`

- 显示： NULL 
- 生成代码：`NULL`

### `inttocharpoint`

- 显示：数字转字符指针 结果赋值给传入的字符指针                   传入一个 int                    传入一个 char*
- 值输入：`PIN1`, `PIN2`
- 生成代码：`if(1){     char buffer[20];     sprintf(buffer, "%d",);     size_t length = strlen(buffer);= (char*)malloc((length + 1) * sizeof(char));     strcpy(, buffer); }`

### `isstringequals`

- 显示：等于
- 值输入：`PIN1`, `PIN2`
- 生成代码：`.equals()`

### `newglobalcharpointtypevalue`

- 显示：定义全局   char*   并赋值为 
- 值输入：`gcpn`, `gcpv`
- 自动包含：char* 
- 生成代码：`var_declare_char*= NULL;char*= NULL;=`

### `newlocalcharpointtypevalue`

- 显示：定义局部  char*   并赋值为 
- 值输入：`lcpn`, `lcpv`
- 生成代码：`char*=`

## ASR_EEPROM（id=242, v0.0.6, 适用: twen_asr/asr_pro）— 6 块

### `zly188_eeprom_read_data`

- 显示：EEPROM读 地址
- 值输入：`addr`
- 下拉 `data` 取值：无符号8位整数=one_uchar；无符号16位整数=one_ushort；无符号32位整数=one_uint32；8位整数=one_char；16位整数=one_short；32位整数=one_int32
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `zly188_eeprom_read_data_buf`

- 显示：EEPROM读 从地址 长度 到
- 值输入：`addr`, `len`
- 下拉 `data` 取值：无符号8位整数=_uchar；无符号16位整数=_ushort；无符号32位整数=_uint32；8位整数=_char；16位整数=_short；32位整数=_int32
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `zly188_eeprom_sector_erase`

- 显示：EEPROM擦除 第 扇区
- 值输入：`addr`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `zly188_eeprom_write_data`

- 显示：EEPROM写 到地址
- 值输入：`dat`, `addr`
- 下拉 `data` 取值：无符号8位整数=_one_uchar；无符号16位整数=_one_ushort；无符号32位整数=_one_uint32；8位整数=_one_char；16位整数=_one_short；32位整数=_one_int32
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `zly188_eeprom_write_data_buf`

- 显示：EEPROM写 到地址 长度 从
- 值输入：`addr`, `len`
- 下拉 `data` 取值：无符号8位整数=_uchar；无符号16位整数=_ushort；无符号32位整数=_uint32；8位整数=_char；16位整数=_short；32位整数=_int32
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `zly_eeprom_init`

- 显示：EEPROM初始化
- 自动包含：#include "
- 生成代码：`include_#include ""eeprom_init();//eeprom初始化确认存储位置和空间大小`

## TW32_NTC查表计算库（id=606, v0.0.6, 适用: tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/apm32f103）— 4 块

### `tw32__lvbo`

- 显示：输入值 滑动滤波 级 限幅 通道
- 值输入：`zuming`
- 自动包含：#include "mylib/TW32_chabiao.h" TW32_CHABIAO tw32_chabiao_
- 生成代码：`include_TW32_CHABIAO#include "mylib/TW32_chabiao.h"TW32_CHABIAO__TDTW32_CHABIAO tw32_chabiao_td;tw32_chabiao_td.lvbo_hd(,,)`

### `tw32_biaoming`


### `tw32_chabiao`

- 显示：查表插值计算 输入值 表数组名 通道
- 值输入：`zhi`, `mingz`
- 自动包含：#include "mylib/TW32_chabiao.h" TW32_CHABIAO tw32_chabiao_
- 生成代码：`include_TW32_CHABIAO#include "mylib/TW32_chabiao.h"TW32_CHABIAO__TDTW32_CHABIAO tw32_chabiao_td;tw32_chabiao_td.jisuan(,,sizeof/ sizeof[0])`

### `tw32_erweibiao`

- 显示：阻值表 const [][2]={ };
- 自动包含：#include "mylib/TW32_chabiao.h" const  
- 生成代码：`include_TW32_CHABIAO#include "mylib/TW32_chabiao.h"include_const[][2]={};`

## 射频模块收发库（id=609, v0.0.1, 适用: asr_pro）— 18 块

### `rf_receive_init`

- 显示：【射频接收模块】<初始化> 接收引脚>>>
- 值输入：`rec_pin`
- 自动包含：#include " RCSwitch myRece_
- setup 注入：myRece_
- 生成代码：`include_433Mor315M#include "433Mor315M.h"var_declare_RCSwitch myRece_RCSwitch myRece_myRece__enableReceive_);myRece_.enableReceive();`

### `rf_receive_pin_available`

- 显示：【射频接收模块】引脚>>> <接收到数据> （条件）
- 值输入：`rec_pin`
- 生成代码：`myRece_.available()`

### `rf_receive_pin_disable`

- 显示：【射频接收模块】<关闭接收> 接收引脚>>>
- 值输入：`rec_pin`
- 生成代码：`myRece_.disableReceive();`

### `rf_receive_pin_enable`

- 显示：【射频接收模块】<打开接收> 接收引脚>>>
- 值输入：`rec_pin`
- 生成代码：`myRece_.enableReceive();`

### `rf_receive_pin_received_bit_length`

- 显示：【射频接收模块】引脚>>> <接收到的数据位长度> （值）
- 值输入：`rec_pin`
- 生成代码：`myRece_.getReceivedBitlength()`

### `rf_receive_pin_received_delay`

- 显示：【射频接收模块】引脚>>> <接收到的数据时延值> （值）
- 值输入：`rec_pin`
- 生成代码：`myRece_.getReceivedDelay()`

### `rf_receive_pin_received_protocol`

- 显示：【射频接收模块】引脚>>> <接收到的数据协议> （值）
- 值输入：`rec_pin`
- 生成代码：`myRece_.getReceivedBitlength()`

### `rf_receive_pin_received_rawdata`

- 显示：【射频接收模块】引脚>>> <接收到的一维数据数组> （值）
- 值输入：`rec_pin`
- 生成代码：`myRece_.getReceivedRawdata()`

### `rf_receive_pin_received_value`

- 显示：【射频接收模块】引脚>>> <接收到的数据> （值）
- 值输入：`rec_pin`
- 生成代码：`myRece_.getReceivedValue()`

### `rf_receive_pin_reset_available`

- 显示：【射频接收模块】<重置接收标志位> 接收引脚>>> （下一次接收前必须设置）
- 值输入：`rec_pin`
- 生成代码：`myRece_.resetAvailable();`

### `rf_receive_pin_set_receive_tolerance`

- 显示：【射频接收模块】<设置接收数据公差> 接收引脚>>> 公差值： （设置值）
- 值输入：`rec_pin`, `rec_tolerance`
- 生成代码：`myRece_.setReceiveTolerance()`

### `rf_transmit_init`

- 显示：【射频发射模块】<初始化> 发射引脚>>> 使用定时器： 使用协议：
- 值输入：`send_pin`
- 下拉 `Timer` 取值：TIMER0=0；TIMER1=1；TIMER2=2；TIMER3=3
- 下拉 `Protocol` 取值：1527=rf1527；2262=rf2262；杜亚电机=dooya
- 自动包含：#include "
- 生成代码：`include_433Mor315M#include "433Mor315M.h"var_declare_mySend___);mySend_(,);`

### `rf_transmit_pin_send_1527`

- 显示：【射频发射模块】<发射1527协议> 地址位(20位)： * 16 + 数据位(4位)：
- 值输入：`send_address_bit`, `send_data_bit`
- 生成代码：`mySend_rf1527.send(,);`

### `rf_transmit_pin_send_2262`

- 显示：【射频发射模块】<发射2262协议> 数据(12位三态)：
- 值输入：`send_2262_data`
- 生成代码：`mySend_rf2262.sendTriState();`

### `rf_transmit_pin_send_dooya`

- 显示：【射频发射模块】<发射杜亚电机协议> 地址位(28位)： 通道位(4位)：
- 值输入：`send_address_bit`, `send_channel_bit`
- 生成代码：`mySend_dooya.setAddress(); mySend_dooya.setChannel();`

### `rf_transmit_pin_send_dooya_cmd`

- 显示：【射频发射模块】<发射自定义杜亚命令>：
- 值输入：`send_cmd`
- 生成代码：`mySend_dooya.sendCmd();`

### `rf_transmit_pin_send_dooya_control`

- 显示：【射频发射模块】<使用杜亚电机协议控制电机>：
- 下拉 `NAME` 取值：正转=motorCW；反转=motorCCW；停止=motorStop；正向点动=motorInchingCW；反向点动=motorInchingCCW
- 生成代码：`mySend_dooya.();`

### `rf_transmit_pin_send_dooya_match_code`

- 显示：【射频发射模块】<发射杜亚电机对码>
- 生成代码：`mySend_dooya.matchCode();`

## 程序转向控制（id=617, v0.01, 适用: stc32g/asr_pro/ch32v103/ch32v003）— 5 块

### `break`

- 显示：break中断当前循环
- 生成代码：`break`

### `goto_mark`

- 显示：goto目标标签
- 值输入：`NAME`

### `goto_pro`

- 显示：goto 转向标签 执行
- 值输入：`NAME`
- 生成代码：`goto`

### `return_0`

- 显示：return返回
- 生成代码：`return`

### `return_1`

- 显示：return返回 参数
- 值输入：`NAME`
- 生成代码：`return`

## 自学习语音（id=730, v1.0.0, 适用: asr_pro）— 2 块

### `example_value_input`

- 显示：制作库
- 自动包含：#include " #include "
- 生成代码：`include_from libs import lib#include "from libs import lib"include_import mylib#include "import mylib"var_declare_instance = mylib_)instance = mylib()instance.set()`

### `zixuexi`

- 显示：自学习语音设置 ID[10300] 学习-唤醒词 回复语 ID[10302] 学习-命令词 学习指令时语音 学习成功后语音
- 自动包含：#define 
- 生成代码：`define_#define cwsl_pro#define#define cwsl_pro/**********************此部分为自学习语音设置*************************/
        /**可以学习两个唤醒词，32个命令词，唤醒词的ID是10300，命令词ID是10302-10333**/
        
  `

## 宏定义（id=623, v0.0.3, 适用: stc32g/asr_pro/ch32v103/ch32v003）— 3 块

### `define_char`


### `define_name`

- 显示：define
- 生成代码：`#define`

### `define_name2`

- 显示：宏定义
- 自动包含：#define 
- 生成代码：`define_#define`

## [ASRPRO拓展板]工程分享（id=487, v0.01, 适用: asr_pro）— 3 块

### `asr_demo`

- 显示：演示程序：

### `asr_img`

- 显示：这是一个asrpro拓展板分享                                   作者 : ii🅥

### `asr_pcb`

- 显示：pcb开源地址

## MIDI（id=731, v0.0.1, 适用: asr_pro）— 8 块

### `hardware_midi_send`

- 显示：MIDI 发送 通道 音阶 音符号 音量
- 值输入：`port`, `channel`, `scale`, `diacritical`, `vol`
- 自动包含：#include "myLib/hdmidi.h" HD_MIDI HD_MIDI_
- setup 注入：HD_MIDI_
- 生成代码：`include_hdmidi#include "myLib/hdmidi.h"declare_HD_MIDI_HD_MIDI HD_MIDI_();declare_HD_MIDI_HD_MIDI_.begin();0x90x90+0x0x+(+1)*0xc+(+1)*0xc+0x0xHD_MIDI_.Send(,,);`

### `hardware_midi_send_percussion`

- 显示：MIDI 发送 打击乐 音量
- 值输入：`port`, `type`, `vol`
- 自动包含：#include "myLib/hdmidi.h" HD_MIDI HD_MIDI_
- setup 注入：HD_MIDI_
- 生成代码：`include_hdmidi#include "myLib/hdmidi.h"declare_HD_MIDI_HD_MIDI HD_MIDI_();declare_HD_MIDI_HD_MIDI_.begin();0x0xHD_MIDI_.Send(0x99,,);midi_diacriticalmidi_scalemidi_timbre_percussio`

### `hardware_midi_set_ins_type`

- 显示：MIDI 设置 通道 音色
- 值输入：`port`, `channel`, `type`
- 自动包含：#include "myLib/hdmidi.h" HD_MIDI HD_MIDI_
- setup 注入：HD_MIDI_
- 生成代码：`include_hdmidi#include "myLib/hdmidi.h"declare_HD_MIDI_HD_MIDI HD_MIDI_();declare_HD_MIDI_HD_MIDI_.begin();0xc0xc0+0xHD_MIDI_.Send(,,);`

### `midi_channel`


### `midi_diacritical`


### `midi_scale`


### `midi_timbre`


### `midi_timbre_percussion`


## 字符串自用库（id=652, v0.0.3, 适用: asr_pro）— 6 块

### `freecharpoint`

- 显示：如果  不为空，则释放资源
- 值输入：`PIN`
- 生成代码：`if(NULL !=){     free();= NULL ; }`

### `insertnull`

- 显示： NULL 
- 生成代码：`NULL`

### `inttocharpoint`

- 显示：数字转字符指针 结果赋值给传入的字符指针                   传入一个 int                    传入一个 char*
- 值输入：`PIN1`, `PIN2`
- 生成代码：`if(1){     char buffer[20];     sprintf(buffer, "%d",);     size_t length = strlen(buffer);= (char*)malloc((length + 1) * sizeof(char));     strcpy(, buffer); }`

### `isstringequals`

- 显示：等于
- 值输入：`PIN1`, `PIN2`
- setup 注入：value_pin1 = "";
- 生成代码：`value_pin1 = "";value_pin2 = "";value_pin1 = "";value_pin2 = "";.equals()`

### `newglobalcharpointtypevalue`

- 显示：定义全局   char*   并赋值为 
- 值输入：`gcpn`, `gcpv`
- 自动包含：char* 
- 生成代码：`var_declare_char*= NULL;char*= NULL;=`

### `newlocalcharpointtypevalue`

- 显示：定义局部  char*   并赋值为 
- 值输入：`lcpn`, `lcpv`
- 生成代码：`char*=`

## 软件IIC（id=650, v0.04, 适用: twen_asr/asr_pro）— 6 块

### `moonwind_ksoftiic_init`

- 显示：软件I2C初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include " KSoftIIC KSoftIIC_
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"var_declare_KSoftIIC KSoftIIC__KSoftIIC KSoftIIC__KSoftIIC__.begin(,);`

### `moonwind_ksoftiic_read`

- 显示：软件I2C读数据 SDA SCL  
- 值输入：`SDA`, `SCL`
- 下拉 `last` 取值：应答=0；非应答=1
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.read()`

### `moonwind_ksoftiic_restart`

- 显示：软件I2C发送重复起始信号 SDA SCL 地址
- 值输入：`SDA`, `SCL`, `addr`
- 下拉 `read_or_write` 取值：写=KI2C_WRITE；读=KI2C_READ
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.restart((<< 1) /);`

### `moonwind_ksoftiic_start`

- 显示：软件I2C发送起始信号 SDA SCL 地址
- 值输入：`SDA`, `SCL`, `addr`
- 下拉 `read_or_write` 取值：写=KI2C_WRITE；读=KI2C_READ
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.start((<< 1) /);`

### `moonwind_ksoftiic_stop`

- 显示：软件I2C发送停止信号 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.stop();`

### `moonwind_ksoftiic_write`

- 显示：软件I2C写数据 SDA SCL 数据
- 值输入：`SDA`, `SCL`, `value`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_softiic#include "myLib/asr_softiic.h"KSoftIIC__.write();`

## NTC温度传感器（id=618, v0.01, 适用: asr_pro）— 4 块

### `ntcxx_init`

- 显示：NTC模块初始化 引脚 参考电阻 标称电阻 热敏电阻B值
- 值输入：`res`, `b`
- 下拉 `ntc_pin` 取值：PC_1=PC_1；PC_2=PC_2；PC_3=PC_3；PC_4=PC_4
- 下拉 `res_defult` 取值：10000=10000；100000=100000
- 自动包含：#include " Thermistor* thermistor;
- setup 注入：thermistor = new NTC_Thermistor(
- 生成代码：`include_myLib\\asr_NTC#include "myLib\\asr_NTC.h"var_declare_Thermistor* thermistor;Thermistor* thermistor;thermistor = new NTC_Thermistor____25__4095thermistor = new NTC_Thermisto`

### `readfahrenheit`

- 显示：读取华氏度*F
- 生成代码：`thermistor->readFahrenheit()`

### `readkelvin`

- 显示：读取开尔文值*K
- 生成代码：`thermistor->readKelvin()`

### `readtemper`

- 显示：读取温度值*C
- 生成代码：`thermistor->readCelsius()`

## 好搭智眼Pro（id=790, v0.0.1, 适用: asr_pro）— 27 块

### `haodaaipro_card_recognizer_enum`

- 显示：好搭智眼Pro卡片识别结果为
- 下拉 `type` 取值：A=1；B=2；C=3；D=4；0=5；1=6；2=7；3=8；4=9；5=10；6=11；7=12；8=13；9=14；速度40=15；速度60=16；速度80=17；停车场=18；红灯=19；绿灯=20；暂停=21；左转=22；右转=23；掉头=24；前进=25；三角形=26；圆形=27；正方形=28；对号=29；叉号=30
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"`

### `haodaaipro_card_recognizer_get`

- 显示：获取卡片识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=0；中心点纵坐标=1；宽度=2；高度=3；标签=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_classifier_enum`

- 显示：好搭智眼Pro物体识别结果为
- 下拉 `type` 取值：人=1；自行车=2；车=3；摩托车=4；飞机=5；公共汽车=6；火车=7；卡车=8；船=9；红绿灯=10；消防栓=11；停车标志=12；停车场计时器=13；长椅=14；鸟=15；猫=16；狗=17；马=18；羊=19；牛=20；大象=21；熊=22；斑马=23；长颈鹿=24；背包=25；伞=26；手提包=27；领带=28；行李箱=29；飞盘=30；滑雪=31；滑雪板=32；运动球类=33；风筝=34；棒球棒=35；棒球手套=36；滑板=37；冲浪板=38；网球拍=39；瓶子=40；酒杯=41；杯子=42；叉子=43；刀子=44；勺子=45；碗=46；香蕉=47；苹果=48；三明治=49；橙子=50；西兰花=51；胡萝卜=52；热狗=53；披萨=54；甜甜圈=55；蛋糕=56；椅子=57；沙发=58；盆栽=59；床=60；餐桌=61；厕所=62；电视=63；移动PC=64；鼠标=65；遥控=66；键盘=67；手机=68；微波炉=69；烤箱=70；烤面包机=71；水槽=72；冰箱=73；书=74；时钟=75；花瓶=76；剪刀=77；泰迪熊=78；吹风机=79；牙刷=80
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"`

### `haodaaipro_classifier_get`

- 显示：获取物体识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=0；中心点纵坐标=1；宽度=2；高度=3；标签=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_color_recognizer_enum`

- 显示：好搭智眼Pro颜色识别结果为
- 下拉 `type` 取值：黑色=1；白色=2；红色=3；绿色=4；蓝色=5；黄色=6
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"`

### `haodaaipro_color_recognizer_get`

- 显示：获取颜色识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：红色通道值=0；绿色通道值=1；蓝色通道值=2；标签=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_color_recognizer_set`

- 显示：设置好搭智眼Pro颜色识别 参数 ROI区域中心点 横坐标 纵坐标 宽度 高度
- 值输入：`index`, `_x`, `_y`, `_width`, `_height`
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.setParamColor(,,,,);`

### `haodaaipro_color_recognizer_set_num`

- 显示：设置好搭智眼Pro颜色识别算法参数个数
- 下拉 `num` 取值：1=1；4=4；9=9；16=16；10=10；20=20；6=6；12=12
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.setParamNum();`

### `haodaaipro_custom_get`

- 显示：获取自定义算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=0；中心点纵坐标=1；宽度=2；高度=3；标签=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_face_recognizer_get`

- 显示：获取人脸识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=0；中心点纵坐标=1；宽度=2；高度=3；标签=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_face_recognizer_set`

- 显示：设置好搭智眼Pro人脸识别算法
- 下拉 `type` 取值：删除所有人脸=removeAllFace；删除当前人脸=removeOneFace；学习当前人脸=learnFace
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.();`

### `haodaaipro_find_apriltags_get`

- 显示：获取标签识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=0；中心点纵坐标=1；宽度=2；高度=3；标签=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_find_blobs_get`

- 显示：获取色块识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=0；中心点纵坐标=1；宽度=2；高度=3；标签=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_find_blobs_set`

- 显示：设置好搭智眼Pro色块检测 参数 待检测颜色
- 值输入：`index`
- 下拉 `type` 取值：黑色=kColorBlack；白色=kColorWhite；红色=kColorRed；绿色=kColorGreen；蓝色=kColorBlue；黄色=kColorYellow
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.setParamBlob(,);`

### `haodaaipro_find_blobs_set_num`

- 显示：设置好搭智眼Pro色块识别算法参数个数
- 下拉 `num` 取值：1=1；2=2；3=3；4=4；5=5；6=6
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.setParamNum();`

### `haodaaipro_find_qrcode_get`

- 显示：获取二维码识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=getStrValue_x(；中心点纵坐标=getStrValue_y(；宽度=getStrValue_w(；高度=getStrValue_h(；数据=getStrValue_str(
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.)`

### `haodaaipro_find_sport_get`

- 显示：获取运动物体监测算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=0；中心点纵坐标=1；宽度=2；高度=3
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_get_result`

- 显示：好搭智眼Pro获取 算法的全部结果
- 下拉 `algorithm` 取值：卡片识别=1；物体识别=2；颜色识别=3；人脸识别=4；标签识别=5；色块识别=6；二维码识别=7；运动物体监测=8；手部关键点=9；线条识别=10；文字识别=11；人体关键点=12；物体分类=13；自定义1=14；自定义2=15；自定义3=16
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRaw();`

### `haodaaipro_get_result_num`

- 显示：获取识别结果个数
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getResultNum()`

### `haodaaipro_hand_keys_detection_get`

- 显示：获取手部关键点算法结果到
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getHandValue_buf();`

### `haodaaipro_init_soft_iic`

- 显示：好搭智眼Pro初始化 SDA SCL
- 值输入：`sda`, `scl`
- 自动包含：#include " HaodaAIPro haodaaipro(
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"var_declare_HaodaAIPro haodaaipro__HaodaAIPro haodaaipro(,);haodaaipro.begin();`

### `haodaaipro_line_tracking_get`

- 显示：获取线条识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：终点横坐标=0；终点纵坐标=1；起点横坐标=2；起点纵坐标=3；旋转角度=4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult(,)`

### `haodaaipro_ocr_get`

- 显示：获取文字识别算法第 个结果的
- 值输入：`index`
- 下拉 `type` 取值：中心点横坐标=getStrValue_x(；中心点纵坐标=getStrValue_y(；宽度=getStrValue_w(；高度=getStrValue_h(；数据=getStrValue_str(
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.)`

### `haodaaipro_pose_detection_get`

- 显示：获取人体关键点算法结果到
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getPoseValue_buf();`

### `haodaaipro_self_learning_get`

- 显示：获取物体分类算法结果的
- 下拉 `type` 取值：标签=0,4
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.getRawResult()`

### `haodaaipro_visionbegin`

- 显示：好搭智眼Pro切换到
- 下拉 `algorithm` 取值：卡片识别算法=kCardRecognizer；物体识别算法=kClassifier；颜色识别算法=kColorRecognizer；人脸识别算法=kFaceRecognizer；标签识别算法=kFindApriltags；色块识别算法=kFindBlobs；二维码识别算法=kFindQrcode；运动物体监测算法=kFindSport；手部关键点算法=kHandKeysDetection；线条识别算法=kLineTracking；文字识别算法=kOCR；人体关键点算法=kPoseDetection；物体分类算法=kSelfLearning；相机=kCamera；自定义算法1=kCustom1；自定义算法2=kCustom2；自定义算法3=kCustom3；算法管理界面=kLauncher
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.visionBegin();`

### `haodaaipro_waitdevicereadyok`

- 显示：好搭智眼Pro等待上电完成
- 自动包含：#include "
- 生成代码：`include_asr_haodaAIPro#include "asr_haodaAIPro.h"haodaaipro.waitDeviceReadyOk();`

## BMP280（ASR版）（id=636, v0.0.2, 适用: twen_asr/asr_pro/asr_mcu）— 1 块

### `bmp280_begin`

- 显示：BMP280读取 SDA SCL 设备地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 下拉 `state` 取值：气压(pa)=Pressure；温度(℃)=Temperature；海拔(M)=Altitude；沸点(℃)=Point；ID=sensorID
- 自动包含：#include " BMP280 bmp280_
- setup 注入：bmp280_
- 生成代码：`include_myLib_asr_bmp280#include "myLib/asr_bmp280.h"var_declare_BMP280 bmp280_BMP280 bmp280_define_bmp280_#definebmp280_bmp280__begin___bmp280_.begin(,,);bmp280_.read()`

## 非阻塞等待（id=753, v0.9, 适用: tw32f003/Air001/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x）— 21 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`


### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `cc`

- 显示：DFRobot_SYN6288合成语音
- 值输入：`NAME`
- 生成代码：`int j=0;for(int count=0,count<String().length(),count++){   char write_text=((char)(String().substring(j,count);   Serial.println(gbk.find_gbk(write_text));   j=count;`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `jj`

- 显示：初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)
- 自动包含：#include  #include 
- setup 注入：setPinFun(13,SECOND_FUNCTION); setPinFun(14,SECOND_FUNCTION);
- 生成代码：`include_gbk_encoder#include"gbk_encoder.h"include_HardwareSerial#include"HardwareSerial.h"var_declare_gbk=GBK_GBK_Encodergbk=GBK.GBK_Encoder();setPinFun_13_SECOND_FUNCTIONsetPinFun`

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `q`

- 显示：等待(非阻塞) 毫秒
- 生成代码：`int waitms=; int waitsetup=0; int wakeup=millis(); if(wakeup-waitsetup==waitms){   waitsetup=wakeup; }`

### `ssss`


### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `xxx_init`

- 显示：xxx_初始化或输出

## 循环（id=751, v0.9, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/custom_51）— 18 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`


### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `ssss`


### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `xxx_init`

- 显示：xxx_初始化或输出

## 获取脉冲宽度（id=576, v0.0.1, 适用: asr_pro）— 2 块

### `pulsewidth_getwidth`

- 显示：读PWM脉宽在 频率 引脚
- 值输入：`FRQ`, `PIN`
- 自动包含：#include "myLib/asr_pulsewidth.h" PulseWidth PulseWidth
- 生成代码：`include_asr_pulsewidth#include "myLib/asr_pulsewidth.h"var_declare_PulseWidth_PulseWidth PulseWidth_();PulseWidth_.getWidth()`

### `ultrasonic_getdistance`

- 显示：读超声波传感器在
- 值输入：`PIN`
- 自动包含：#include "myLib/asr_ultrasonic.h" Ultrasonic Ultrasonic_
- 生成代码：`include_asr_ultrasonic#include "myLib/asr_ultrasonic.h"var_declare_Ultrasonic_Ultrasonic Ultrasonic_();Ultrasonic_.getDistance(400)`

## 天气语音（id=743, v0.01, 适用: asr_pro）— 2 块

### `asr_keyword_detect`

- 显示：天气
- 值输入：`THRESHOLD`
- 语句槽：`KEYWORD`
- 自动包含：#include " #include "
- 生成代码：`KEYWORDinclude_#include ""include_#include ""`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`
- 自动包含：#include " #include "
- 生成代码：`include_from libs import lib#include "from libs import lib"include_import mylib#include "import mylib"var_declare_instance = mylib_)instance = mylib()instance.set()`

## 人体识别传感器（id=733, v0.0.1, 适用: asr_pro）— 3 块

### `_501`

- 显示：人体识别传感器 input
- 值输入：`ARG1`
- 自动包含：#include "mylib/xxx1.h"
- 生成代码：`include_mylib_xxx1#include "mylib/xxx1.h"xxx_init();//xxx1_初始化或输出`

### `hc`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `hc_sr501`

- 显示：人体识别传感器初始化 input
- 值输入：`input`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_HC-SR501 PA0#defineHC-SR501 PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclas`

## 记事本1.1（id=671, v0.0.1, 适用: twen_asr/asr_pro）— 1 块

### `tm`

- 显示：记事本1.0
- 自动包含：#include " int num=0;
- 生成代码：`include_myLib_asr_event#include "myLib/asr_event.h"var_declare_int num=0;int num=0;var_declare_struct time2   __任务结构  时间 -任务 { __char year; char month;char day;char hour;char minit`

## 天问人工智能（id=754, v0.13, 适用: asr_pro）— 33 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`

- 显示：触控屏初始化(硬件SPI和CS:16,IRQ:17)
- 自动包含：#include  TW_QTouchScreen screen;
- setup 注入：screen.begin();
- 生成代码：`include_QiHuTouchScreen#include<QiHuTouchScreen.h>var_declare_TW_QTouchScreen screen;TW_QTouchScreen screen;screen_beginscreen.begin();`

### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `cc`

- 显示：DFRobot_SYN6288合成语音
- 值输入：`NAME`
- 生成代码：`int j=0;for(int count=0,count<String().length(),count++){   char write_text=((char)(String().substring(j,count);   Serial.println(gbk.find_gbk(write_text));   j=count;`

### `ccccc`

- 自动包含：#include "
- 生成代码：`include_from libs import lib#include "from libs import lib"`

### `draw_now`

- 显示：显示状态栏 文本
- 值输入：`NAME`
- 生成代码：`screen.drawStatusBar();`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `jj`

- 显示：初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)
- 自动包含：#include  #include 
- setup 注入：setPinFun(13,SECOND_FUNCTION); setPinFun(14,SECOND_FUNCTION);
- 生成代码：`include_myLib_gbk_encoder#include"myLib/gbk_encoder.h"include_HardwareSerial#include"HardwareSerial.h"var_declare_GBK_Encoder gbk;GBK_Encoder gbk;setPinFun_13_SECOND_FUNCTIONsetPin`

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `newbutton`

- 显示：新建一个按钮 id 在X Y 高 长
- 生成代码：`screen.createButton(,,,,);`

### `newpross`

- 显示：新建进度条 id x y w h
- 生成代码：`screen.createProgressBar(,,,,);`

### `newslide`

- 显示：创造滑块 id x y w h
- 生成代码：`screen.createSlider(,,,,);`

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `q`

- 显示：等待(非阻塞) 毫秒
- 生成代码：`int waitms=; int waitsetup=0; int wakeup=millis(); if(wakeup-waitsetup==waitms){   waitsetup=wakeup; }`

### `read_slide`

- 显示：读取滑块(0~100) id
- 生成代码：`screen.getSliderValue()`

### `readbutton`

- 显示：获取按钮按下状态 id
- 生成代码：`screen.isButtonPressed()`

### `show_warring`

- 显示：显示警告 文本
- 值输入：`NAME`
- 生成代码：`screen.showWarning();`

### `ssss`


### `updatepross`

- 显示：更新进度条 id 进度
- 值输入：`NAME`
- 生成代码：`screen.updateProgressBar(,);`

### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `write_serial`

- 显示：向串口写入
- 值输入：`NAME`
- 生成代码：`screen.sendSerial();`

### `writeqhcode`

- 显示：显示二维码 文本 x y 边长
- 生成代码：`screen.displayQRCode(,,,);`

### `xxx_init`

- 显示：xxx_初始化或输出

### `z`

- 显示：请求天问AI内容 ESP_WIFI ssid password 请求内容
- 值输入：`NAME`
- 下拉 `NAME` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include 
- setup 注入：wifi_
- 生成代码：`include_myLib_cJSON#include"myLib/cJSON.h"include_myLib_ESP_WIFI#include"myLib/ESP_WIFI.h"def_char* extract_chinese_response_const char *json_ char *output_ int output_size) {     `

## VL53L0X（id=598, v0.0.1, 适用: asr_pro）— 1 块

### `vl53l0x_readrangesinglemillimeters`

- 显示：VL53L0X读取测量结果 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include " VL53L0X vl53l0x_
- setup 注入：vl53l0x_
- 生成代码：`include_myLib_asr_VL53L0X#include "myLib/asr_VL53L0X.h"var_declare_VL53L0X vl53l0x____VL53L0X vl53l0x__(,);vl53l0x___beginvl53l0x__.begin();vl53l0x__.readRangeSingleMillimeters()`

## WNIIC（id=483, v0.0.1, 适用: tw32f003/twen_asr/asr_pro/asr_mcu/ch32v003）— 6 块

### `wniic_begin`

- 显示：万能IIC 初始化 SDA SCL 设备地址 芯片型号
- 值输入：`SDA`, `SCL`, `ADDR`
- 下拉 `mcutype` 取值：tw32f0xx=_TW32F_；ch32v0xx=_CH32V_；asr=_ASR_PRO_
- 自动包含：#include " #define 
- 生成代码：`include_mylib_TW32f0xx_twwniic#include "mylib/TW32f0xx_twwniic.h"define_#definewniic.begin(,,);`

### `wniic_read`

- 显示：万能IIC 读数据 地址 长度 到
- 值输入：`addr`, `length`
- 生成代码：`wniic.read(,,);`

### `wniic_read_one_byte`

- 显示：万能IIC 读数据 地址
- 值输入：`addr`
- 生成代码：`wniic.read_one_byte()`

### `wniic_twbuf`

- 显示：万能IIC 初始化 数组 [ ]
- 下拉 `types` 取值：无符号8位整数=uint8_t；有符号8位整数=int8_t；字符或字母=char
- 生成代码：`var_declare_[][]`

### `wniic_write`

- 显示：万能IIC 写数据 地址 长度 从
- 值输入：`addr`, `length`
- 生成代码：`wniic.write(,,);`

### `wniic_write_one_byte`

- 显示：万能IIC 写数据 地址 数据
- 值输入：`addr`, `data`
- 生成代码：`wniic.write_one_byte(,);`

## 获取脉冲宽度（id=577, v0.0.2, 适用: asr_pro）— 2 块

### `pulsewidth_getwidth`

- 显示：读PWM脉宽在 频率 引脚
- 值输入：`FRQ`, `PIN`
- 自动包含：#include "myLib/asr_pulsewidth.h" PulseWidth PulseWidth
- 生成代码：`include_asr_pulsewidth#include "myLib/asr_pulsewidth.h"var_declare_PulseWidth_PulseWidth PulseWidth_();PulseWidth_.getWidth()`

### `pulsewidth_getwidth_1`

- 显示：读PWM脉宽在 频率 引脚
- 值输入：`FRQ`, `PIN`
- 自动包含：#include "myLib/asr_pulsewidth.h" PulseWidth PulseWidth
- 生成代码：`include_asr_pulsewidth#include "myLib/asr_pulsewidth.h"var_declare_PulseWidth_PulseWidth PulseWidth_();PulseWidth_.getWidth()`

## 天问（id=756, v0.13.8, 适用: asr_pro）— 33 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`

- 显示：触控屏初始化(硬件SPI和CS:16,IRQ:17)
- 自动包含：#include  TW_QTouchScreen screen;
- setup 注入：screen.begin();
- 生成代码：`include_QiHuTouchScreen#include<QiHuTouchScreen.h>var_declare_TW_QTouchScreen screen;TW_QTouchScreen screen;screen_beginscreen.begin();`

### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `cc`

- 显示：DFRobot_SYN6288合成语音
- 值输入：`NAME`
- 生成代码：`int j=0;for(int count=0,count<String().length(),count++){   char write_text=((char)(String().substring(j,count);   Serial.println(gbk.find_gbk(write_text));   j=count;`

### `ccccc`

- 自动包含：#include "
- 生成代码：`include_from libs import lib#include "from libs import lib"`

### `draw_now`

- 显示：显示状态栏 文本
- 值输入：`NAME`
- 生成代码：`screen.drawStatusBar();`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `jj`

- 显示：初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)
- 自动包含：#include  #include 
- setup 注入：setPinFun(13,SECOND_FUNCTION); setPinFun(14,SECOND_FUNCTION);
- 生成代码：`include_myLib_gbk_encoder#include"myLib/gbk_encoder.h"include_HardwareSerial#include"HardwareSerial.h"var_declare_GBK_Encoder gbk;GBK_Encoder gbk;setPinFun_13_SECOND_FUNCTIONsetPin`

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `newbutton`

- 显示：新建一个按钮 id 在X Y 高 长
- 生成代码：`screen.createButton(,,,,);`

### `newpross`

- 显示：新建进度条 id x y w h
- 生成代码：`screen.createProgressBar(,,,,);`

### `newslide`

- 显示：创造滑块 id x y w h
- 生成代码：`screen.createSlider(,,,,);`

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `q`

- 显示：等待(非阻塞) 毫秒
- 生成代码：`int waitms=; int waitsetup=0; int wakeup=millis(); if(wakeup-waitsetup==waitms){   waitsetup=wakeup; }`

### `read_slide`

- 显示：读取滑块(0~100) id
- 生成代码：`screen.getSliderValue()`

### `readbutton`

- 显示：获取按钮按下状态 id
- 生成代码：`screen.isButtonPressed()`

### `show_warring`

- 显示：显示警告 文本
- 值输入：`NAME`
- 生成代码：`screen.showWarning();`

### `ssss`


### `twen`

- 显示：请求天问AI内容 ESP_WIFI ssid password 内容
- 值输入：`NAME`
- 下拉 `NAME` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include 
- setup 注入：wifi_
- 生成代码：`include_myLib_cJSON#include"myLib/cJSON.h"include_myLib_ESP_WIFI#include"myLib/ESP_WIFI.h"def_char* extract_chinese_response_const char *json_ char *output_ int output_size) {     `

### `updatepross`

- 显示：更新进度条 id 进度
- 值输入：`NAME`
- 生成代码：`screen.updateProgressBar(,);`

### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `write_serial`

- 显示：向串口写入
- 值输入：`NAME`
- 生成代码：`screen.sendSerial();`

### `writeqhcode`

- 显示：显示二维码 文本 x y 边长
- 生成代码：`screen.displayQRCode(,,,);`

### `xxx_init`

- 显示：xxx_初始化或输出

## DNN类别（ASREASY专用）（id=782, v0.0.1, 适用: asr_pro/asreasy）— 1 块

### `asr_dnn_asreasy`

- 显示：设置模型DNN类别（ASREASY专用）
- 下拉 `dnn` 取值：中文普通话通用_pro_V1_0.6M_V00923=00923；中文普通话用_pro4_V2_0.6M_V01051=01051；中文普通话晾衣杆用_pro4_V2_0.6M_V01170=01170；中文电饭锅领域专用_pro4_V7_0.6M_V01529=01529；中文晾衣杆领域专用_pro4_V6_0.6M_V01531=01531；中文取暖器通用_pro4_V1_0.6M_V01604=01604；中文茶吧机通用_pro4_V12_0.6M_V01663=01663
- 自动包含：//{DNN:
- 生成代码：`var_declare_DNN_type//{DNN:}`

## PCA9554扩展引脚库（id=637, v0.0.1, 适用: asr_pro）— 4 块

### `pca9554_digitalread`

- 显示：PCA9554 SDA SCL 读引脚
- 值输入：`sda`, `scl`
- 下拉 `pin` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7
- 生成代码：`pca9554__.digitalread()`

### `pca9554_digitalwrite`

- 显示：PCA9554 SDA SCL 写引脚 为
- 值输入：`sda`, `scl`
- 下拉 `pin` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7
- 下拉 `value` 取值：低=0；高=1
- 生成代码：`pca9554__.digitalwrite(,);`

### `pca9554_init`

- 显示：PCA9554初始化 SDA SCL
- 值输入：`sda`, `scl`
- 自动包含：#include " PCA9554 
- 生成代码：`include_myLib_asr_pca9554#include "myLib/asr_pca9554.h"var_declare_PCA9554pca9554____PCA9554pca9554__(,);pca9554__.begin();`

### `pca9554_pinmode`

- 显示：PCA9554 引脚模式 SDA SCL 0 1 2
- 值输入：`sda`, `scl`
- 生成代码：`TRUETRUETRUETRUETRUETRUETRUETRUEpca9554__.setPinMode(,,,,,,,);`

## 文本处理（id=745, v0.0.3, 适用: twen_asr/asr_pro）— 1 块

### `wenbensr`

- 显示：wwwbbb
- 值输入：`wenben`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_asr_ds18b20#include "myLib/asr_ds18b20.h"var_declare_String wwwbbb;uint16_t bucang;char dddd[240];String wwwbbb;uint16_t bucang;char dddd[`

## i2s全双工（id=758, v0.7, 适用: tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/custom_51）— 47 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`

- 显示：触控屏初始化(硬件SPI和CS:16,IRQ:17)
- 自动包含：#include  TW_QTouchScreen screen;
- setup 注入：screen.begin();
- 生成代码：`include_QiHuTouchScreen#include<QiHuTouchScreen.h>var_declare_TW_QTouchScreen screen;TW_QTouchScreen screen;screen_beginscreen.begin();`

### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `cc`

- 显示：DFRobot_SYN6288合成语音
- 值输入：`NAME`
- 生成代码：`int j=0;for(int count=0,count<String().length(),count++){   char write_text=((char)(String().substring(j,count);   Serial.println(gbk.find_gbk(write_text));   j=count;`

### `ccccc`

- 自动包含：#include "
- 生成代码：`include_from libs import lib#include "from libs import lib"`

### `draw_now`

- 显示：显示状态栏 文本
- 值输入：`NAME`
- 生成代码：`screen.drawStatusBar();`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `fier`

- 显示：从文件 读取内容
- 生成代码：`.read()`

### `file`

- 显示：文件 写入
- 值输入：`NAME`
- 生成代码：`.print()`

### `fileclose`

- 显示：关闭文件
- 生成代码：`.close();`

### `filename`

- 显示：声明文件指针 为
- 值输入：`NAME`
- 生成代码：`File=`

### `fileread`

- 显示：打开文件 文件名 为
- 值输入：`NAME`
- 下拉 `NAME` 取值：读=；写=,FILE_WRITE
- 自动包含：#include 
- setup 注入：while(!SPIFFS.begin(true)){}
- 生成代码：`include_SPIFFS#include<SPIFFS.h>while_!SPIFFS_begin_true)){}while(!SPIFFS.begin(true)){}SPIFFS.open()`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `i2s`

- 显示：i2s全双工初始化
- 自动包含：#include 
- 生成代码：`include_myLib_i2s_TW_I2S#include"myLib/i2s/TW_I2S.h"TW_I2S.i2s_init();`

### `i2sb`

- 显示：i2s开始播放
- 生成代码：`TW_I2S.i2s_start_playing()`

### `i2sd`

- 显示：i2s开始录音
- 生成代码：`TW_I2S.i2s_start_recording()`

### `i2sg`

- 显示：i2s结束录音
- 生成代码：`TW_I2S.i2s_stop_recording()`

### `i2sh`

- 显示：i2s读取数据 缓冲器 大小
- 生成代码：`TW_I2S.i2s_read(,)`

### `i2sl`

- 显示：i2s停止播放
- 生成代码：`TW_I2S.i2s_stop_playing();`

### `i2sp`

- 显示：i2s写入 缓冲器 大小
- 生成代码：`TW_I2S.i2s_write(,)`

### `i2sz`

- 显示：i2s关闭
- 生成代码：`TW_I2S.i2s_end();`

### `jj`

- 显示：初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)
- 自动包含：#include  #include 
- setup 注入：setPinFun(13,SECOND_FUNCTION); setPinFun(14,SECOND_FUNCTION);
- 生成代码：`include_myLib_gbk_encoder#include"myLib/gbk_encoder.h"include_HardwareSerial#include"HardwareSerial.h"var_declare_GBK_Encoder gbk;GBK_Encoder gbk;setPinFun_13_SECOND_FUNCTIONsetPin`

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `newbutton`

- 显示：新建一个按钮 id 在X Y 高 长
- 生成代码：`screen.createButton(,,,,);`

### `newpross`

- 显示：新建进度条 id x y w h
- 生成代码：`screen.createProgressBar(,,,,);`

### `newslide`

- 显示：创造滑块 id x y w h
- 生成代码：`screen.createSlider(,,,,);`

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `q`

- 显示：等待(非阻塞) 毫秒
- 生成代码：`int waitms=; int waitsetup=0; int wakeup=millis(); if(wakeup-waitsetup==waitms){   waitsetup=wakeup; }`

### `read_slide`

- 显示：读取滑块(0~100) id
- 生成代码：`screen.getSliderValue()`

### `readbutton`

- 显示：获取按钮按下状态 id
- 生成代码：`screen.isButtonPressed()`

### `show_warring`

- 显示：显示警告 文本
- 值输入：`NAME`
- 生成代码：`screen.showWarning();`

### `ssss`


### `twen`

- 显示：请求天问AI内容 ESP_WIFI ssid password 内容
- 值输入：`NAME`
- 下拉 `NAME` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include 
- setup 注入：wifi_
- 生成代码：`include_myLib_cJSON#include"myLib/cJSON.h"include_myLib_ESP_WIFI#include"myLib/ESP_WIFI.h"def_char* extract_chinese_response_const char *json_ char *output_ int output_size) {     `

### `updatepross`

- 显示：更新进度条 id 进度
- 值输入：`NAME`
- 生成代码：`screen.updateProgressBar(,);`

### `v`

- 值输入：`NAME`

### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `write_serial`

- 显示：向串口写入
- 值输入：`NAME`
- 生成代码：`screen.sendSerial();`

### `writeqhcode`

- 显示：显示二维码 文本 x y 边长
- 生成代码：`screen.displayQRCode(,,,);`

### `xxx_init`

- 显示：xxx_初始化或输出

## lm35温度（id=752, v0.9, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/custom_51）— 16 块

### `begin`


### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include "
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)`

### `n`

- 显示：读取

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `ssss`


### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `x`

- 显示：LM35温度转换公式 ADC值
- 值输入：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()mmSyn.Delay_To_Say_Fineshed()`

### `xxx_init`

- 显示：xxx_初始化或输出

## 激光测距TOF250_IIC库（id=657, v0.0.1, 适用: asr_pro）— 1 块

### `tof250_iic_getdist`

- 显示：获得TOF250距离 I2C
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

## ✍补充库✌（id=958, v6.6.6, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/custom_51/stc32g144k/apm32f103）— 15 块

### `block_define_int`

- 显示：✍注释✌// 声明 为 初始化✍执行

### `block_include_int`

- 显示：✍注释✌//

### `block_include_sys_int`

- 显示：✍注释✌// #include  < .h>

### `break_int`

- 下拉 `yu` 取值：ʚ♡ɞ continue；开始下一次的循环,结束本次循环 ʚ♡ɞ=continue；ʚ♡ɞ break；本结构体终止循环,直接跳出循环 ʚ♡ɞ=break；ʚ♡ɞ return；无值函数到此处结束并退出,有值函数到此处结束并返零退出 ʚ♡ɞ=return
- 生成代码：`;//放在判断语句的结构里作为语句的跳出和下一次的开始。`

### `define_int`

- 显示：✍注释✌// 声明 为 初始化✍执行
- 生成代码：`TRUE`

### `for_int`

- 显示：ʚ♡ɞ   for✍循环的条件 [ 初始值 退出条件值 更换值 ] ʚ♡ɞ 执行✍
- 值输入：`yu`, `jun`, `wei`
- 语句槽：`NAME`
- 生成代码：`NAMEfor () {}`

### `fuzhi`

- 显示：变量  
- 值输入：`jun`
- 下拉 `wei` 取值：赋值为= = ；+= + ；-= - ；×= * ；÷= / ；=== == ；≠= != ；<= < ；≤= <= ；>= > ；≥= >= ；&= & ；|= | ；^= ^ ；>>= >> ；<<= << ；且= && ；或= || 

### `include_int`

- 显示：✍注释✌//
- 生成代码：`TRUE`

### `include_sys_int`

- 显示：✍注释✌// #include  < .h>
- 生成代码：`TRUE`

### `io_int`

- 显示：✍注释✌// 声明 选定引脚为 引脚模式为 并 初始化✍执行
- 值输入：`PIN`
- 下拉 `IO` 取值：双向IO口=双向IO口/M1&=~//M0&=~/；高阻输入口=高阻输入口/M1|=)//M0&=~/；推挽输出口=推挽输出口/M1&=~//M0|=(/；开漏输出口=开漏输出口/M1|=)//M0|=(/
- 生成代码：`TRUETRUE`

### `kong`

- 显示：㊙

### `quanju_int`

- 显示：ʚ♡ɞ \t全局宏定义容器ʚ♡ɞ 使用 < > 包含的头文件时:编译器会先进入到软件安装包里的文件夹处开始搜索这个头文件 #include < .h> 使用“ ”包含的头文件时:编译器会先进入到当前工程所在的文件夹处开始搜索这个头文件
- 语句槽：`QH`
- 自动包含：#include " #include <
- 生成代码：`TRUETRUEQHQHinclude_intKUMZSDYTRUEinclude_h_#include ".h" //include_sys_intKUMZSDYTRUEinclude_sys_#include <.h> //block_include_intKUMZSinclude_h_#include ".h" //block_include_sys_`

### `shuzu_i`

- 显示：✍语句后方注释✌// ʚ♡ɞ [ ] ʚ♡ɞ 从｛ ｝创建
- 下拉 `yu` 取值：ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ=static；ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ=
- 下拉 `JC` 取值：ʚ♡ɞ data ʚ♡ɞ= ；ʚ♡ɞ code ʚ♡ɞ= code ；ʚ♡ɞ xdata ʚ♡ɞ= xdata 
- 下拉 `SZ` 取值：ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ=uint8 ；ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ=uint16 ；ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ=uint32 ；ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ=int8 ；ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ=int16 ；ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ=int32 ；ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ=float ；ʚ♡ɞ 比特_0~1 ʚ♡ɞ=bit 
- 生成代码：`[]={};//`

### `shuzu_int`

- 显示：✍语句后方注释✌// ʚ♡ɞ 行数 [ ] 列数 [ ] ʚ♡ɞ 从｛
- 下拉 `MSZ` 取值：ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ=static；ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ=
- 下拉 `JC` 取值：ʚ♡ɞ data ʚ♡ɞ= ；ʚ♡ɞ code ʚ♡ɞ= code ；ʚ♡ɞ xdata ʚ♡ɞ= xdata 
- 下拉 `SZ` 取值：ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ=uint8 ；ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ=uint16 ；ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ=uint32 ；ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ=int8 ；ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ=int16 ；ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ=int32 ；ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ=float ；ʚ♡ɞ 比特_0~1 ʚ♡ɞ=bit 
- 生成代码：`[][]={};//`

### `static_int`

- 显示：✍语句后方注释✌// 变量 赋值为
- 值输入：`yu`
- 下拉 `MSM` 取值：ʚ♡ɞ 子函数内部静态变量声明 ʚ♡ɞ=static；ʚ♡ɞ 子函数内部变量声明 ʚ♡ɞ=
- 下拉 `JC` 取值：ʚ♡ɞ data ʚ♡ɞ= ；ʚ♡ɞ code ʚ♡ɞ= code ；ʚ♡ɞ xdata ʚ♡ɞ= xdata 
- 下拉 `SZ` 取值：ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ=uint8 ；ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ=uint16 ；ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ=uint32 ；ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ=int8 ；ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ=int16 ；ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ=int32 ；ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ=float ；ʚ♡ɞ 比特_0~1 ʚ♡ɞ=bit 
- 生成代码：`=//`

## mpu6050（id=729, v0.01, 适用: asr_pro）— 2 块

### `mpu6050_init`

- 显示：mpu6050初始化
- 自动包含：#include "
- 生成代码：`include_wire_lib#include <Wire.h>#include "wire_lib#include <Wire.h>"var_declare_`

### `mpu6050_read`

- 显示：读取
- 值输入：`_`
- 下拉 `AXIS` 取值：X轴=AcX；Y轴=AcY；Z轴=AcZ
- 自动包含：#define 
- 生成代码：`var_declare_define_#define`

## MAX6675（id=597, v0.0.1, 适用: asr_pro）— 3 块

### `max6675_read_reg_`

- 显示：MAX6675读取原始数据
- 自动包含：#include "
- 生成代码：`include_myLib_asr_MAX6675#include "myLib/asr_MAX6675.h"max6675.read_reg()`

### `max6675_read_temp_`

- 显示：MAX6675读取温度
- 自动包含：#include "
- 生成代码：`include_myLib_asr_MAX6675#include "myLib/asr_MAX6675.h"max6675.read_temp()`

### `max6675_softspi_init_`

- 显示：MAX6675初始化（软件SPI） SO SCK CS
- 值输入：`SO`, `SCK`, `CS`
- 自动包含：#include " MAX6675 max6675(
- 生成代码：`include_myLib_asr_MAX6675#include "myLib/asr_MAX6675.h"var_declare_MAX6675 max6675___MAX6675 max6675(,,);max6675.begin();`

## MAX31865（id=607, v0.0.1, 适用: asr_pro）— 9 块

### `max31865_autoconvert`

- 显示：MAX31865设置自动转换模式
- 下拉 `b` 取值：不使能=false；使能=true
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.autoConvert();`

### `max31865_clearfault`

- 显示：MAX31865清除所有故障状态
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.clearFault();`

### `max31865_enable50hz`

- 显示：MAX31865过滤掉 及其谐波噪声
- 下拉 `b` 取值：50Hz=true；60Hz=false
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.enable50Hz();`

### `max31865_enablebias`

- 显示：MAX31865使能VBIAS
- 下拉 `b` 取值：使能=true；不使能=false
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.enableBias();`

### `max31865_readfault`

- 显示：MAX31865读故障状态
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.readFault()`

### `max31865_readrtd`

- 显示：MAX31865读取RTD值
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.readRTD()`

### `max31865_setwires`

- 显示：MAX31865设置RTD接线方式
- 下拉 `wires` 取值：MAX31865_2WIRE=MAX31865_2WIRE；MAX31865_3WIRE=MAX31865_3WIRE；MAX31865_4WIRE=MAX31865_4WIRE
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.setWires();`

### `max31865_softspi_init`

- 显示：MAX31865初始化（软件SPI） CS SI SO CLK
- 值输入：`CS`, `SI`, `SO`, `CLK`
- 自动包含：#include " MAX31865 max31865(
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"var_declare_MAX31865 max31865____MAX31865 max31865(,,,);max31865.begin();`

### `max31865_temperature`

- 显示：MAX31865从RTD中读出温度 标称电阻 匹配参考电阻
- 值输入：`RTDnominal`, `refResistor`
- 自动包含：#include "
- 生成代码：`include_myLib\\asr_MAX31865#include "myLib\\asr_MAX31865.h"max31865.temperature(,)`

## 字符串工具（id=835, v0.0.2, 适用: asr_pro/asr_mcu）— 7 块

### `data_blank`

- 显示：字符串 没有内容
- 值输入：`input_string`
- 生成代码：`.trim().length() == 0`

### `data_contains`

- 显示：字符串 含有
- 值输入：`input_string`, `target_string`
- 生成代码：`.indexOf(, 0) != -1`

### `data_empty`

- 显示：字符串 为空
- 值输入：`input_string`
- 生成代码：`.length() == 0`

### `data_split_string_by_delimiter`

- 显示：对字符串 通过（分隔符） 分割为动态数组
- 值输入：`input_string`, `delimiter`
- 自动包含：#include "
- 生成代码：`include_stringutil#include "stringutil.h"SplitStringByDelimiter(,)`

### `data_sub_string`

- 显示：裁剪字符串 索引范围从 开始到结束
- 值输入：`input_string`, `start_index`
- 生成代码：`.substring()`

### `data_sub_string_rannge`

- 显示：裁剪字符串 索引范围从 开始到 结束
- 值输入：`input_string`, `start_index`, `end_index`
- 生成代码：`.substring(,)`

### `fun_trim_string`

- 显示：去除两端空格
- 值输入：`input_string`
- 生成代码：`.trim();`

## pca9685（id=687, v0.0.2, 适用: asr_pro）— 1 块

### `pca9685`

- 显示：PCA9685
- 自动包含：#include "
- 生成代码：`include_myLib_asrpro_pca9865#include "myLib/asrpro_pca9865.h"`

## 定时器_ASR（id=147, v0.0.3, 适用: twen_asr/asr_pro）— 5 块

### `tim_attachinterrupt`

- 显示：定时器 设置每隔 执行
- 值输入：`TIME`
- 语句槽：`DO`
- 下拉 `tim_select` 取值：0=0；1=1；2=2；3=3
- 下拉 `UNIT` 取值：秒=1000000；毫秒=1000；微秒=1
- 自动包含：#include "myLib/asr_hwtimer.h"
- setup 注入：TIM_attachInterrupt
- 生成代码：`DOinclude_asr_hwtimer#include "myLib/asr_hwtimer.h"*TIM_attachInterrupt_void() {}TIM_attachInterrupt(TIMER,,);`

### `tim_detachinterrupt`

- 显示：TIM定时器 复位
- 下拉 `tim_select` 取值：0=0；1=1；2=2；3=3
- 自动包含：#include "myLib/asr_hwtimer.h"
- 生成代码：`include_asr_hwtimer#include "myLib/asr_hwtimer.h"TIM_detachInterrupt(TIMER);`

### `tim_disable`

- 显示：定时器 关闭
- 下拉 `tim_select` 取值：0=0；1=1；2=2；3=3
- 自动包含：#include "myLib/asr_hwtimer.h"
- 生成代码：`include_asr_hwtimer#include "myLib/asr_hwtimer.h"TIM_Disable(TIMER);`

### `tim_duty_updata`

- 显示：定时器 更新定时时间
- 值输入：`TIME`
- 下拉 `tim_select` 取值：0=0；1=1；2=2；3=3
- 下拉 `UNIT` 取值：秒=1000000；毫秒=1000；微秒=1
- 自动包含：#include "myLib/asr_hwtimer.h"
- 生成代码：`include_asr_hwtimer#include "myLib/asr_hwtimer.h"*TIM_Duty_Updata(TIMER,);`

### `tim_enable`

- 显示：定时器 启动
- 下拉 `tim_select` 取值：0=0；1=1；2=2；3=3
- 自动包含：#include "myLib/asr_hwtimer.h"
- 生成代码：`include_asr_hwtimer#include "myLib/asr_hwtimer.h"TIM_Enable(TIMER);`

## 不用返回值（id=757, v0.13.8, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asr_mcu/ch32v103/ch32v003/ch57x/custom_51）— 34 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`

- 显示：触控屏初始化(硬件SPI和CS:16,IRQ:17)
- 自动包含：#include  TW_QTouchScreen screen;
- setup 注入：screen.begin();
- 生成代码：`include_QiHuTouchScreen#include<QiHuTouchScreen.h>var_declare_TW_QTouchScreen screen;TW_QTouchScreen screen;screen_beginscreen.begin();`

### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `cc`

- 显示：DFRobot_SYN6288合成语音
- 值输入：`NAME`
- 生成代码：`int j=0;for(int count=0,count<String().length(),count++){   char write_text=((char)(String().substring(j,count);   Serial.println(gbk.find_gbk(write_text));   j=count;`

### `ccccc`

- 自动包含：#include "
- 生成代码：`include_from libs import lib#include "from libs import lib"`

### `draw_now`

- 显示：显示状态栏 文本
- 值输入：`NAME`
- 生成代码：`screen.drawStatusBar();`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `jj`

- 显示：初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)
- 自动包含：#include  #include 
- setup 注入：setPinFun(13,SECOND_FUNCTION); setPinFun(14,SECOND_FUNCTION);
- 生成代码：`include_myLib_gbk_encoder#include"myLib/gbk_encoder.h"include_HardwareSerial#include"HardwareSerial.h"var_declare_GBK_Encoder gbk;GBK_Encoder gbk;setPinFun_13_SECOND_FUNCTIONsetPin`

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `newbutton`

- 显示：新建一个按钮 id 在X Y 高 长
- 生成代码：`screen.createButton(,,,,);`

### `newpross`

- 显示：新建进度条 id x y w h
- 生成代码：`screen.createProgressBar(,,,,);`

### `newslide`

- 显示：创造滑块 id x y w h
- 生成代码：`screen.createSlider(,,,,);`

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `q`

- 显示：等待(非阻塞) 毫秒
- 生成代码：`int waitms=; int waitsetup=0; int wakeup=millis(); if(wakeup-waitsetup==waitms){   waitsetup=wakeup; }`

### `read_slide`

- 显示：读取滑块(0~100) id
- 生成代码：`screen.getSliderValue()`

### `readbutton`

- 显示：获取按钮按下状态 id
- 生成代码：`screen.isButtonPressed()`

### `show_warring`

- 显示：显示警告 文本
- 值输入：`NAME`
- 生成代码：`screen.showWarning();`

### `ssss`


### `twen`

- 显示：请求天问AI内容 ESP_WIFI ssid password 内容
- 值输入：`NAME`
- 下拉 `NAME` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include 
- setup 注入：wifi_
- 生成代码：`include_myLib_cJSON#include"myLib/cJSON.h"include_myLib_ESP_WIFI#include"myLib/ESP_WIFI.h"def_char* extract_chinese_response_const char *json_ char *output_ int output_size) {     `

### `updatepross`

- 显示：更新进度条 id 进度
- 值输入：`NAME`
- 生成代码：`screen.updateProgressBar(,);`

### `v`

- 值输入：`NAME`

### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `write_serial`

- 显示：向串口写入
- 值输入：`NAME`
- 生成代码：`screen.sendSerial();`

### `writeqhcode`

- 显示：显示二维码 文本 x y 边长
- 生成代码：`screen.displayQRCode(,,,);`

### `xxx_init`

- 显示：xxx_初始化或输出

## ASR_PRO_IO（id=304, v0.0.3, 适用: twen_asr/asr_pro）— 7 块

### `asr_pro_io`

- 下拉 `NAME` 取值：PA_0=PA_0；PA_1=PA_1；PA_2=PA_2；PA_3=PA_3；PA_4=PA_4；PA_5=PA_5；PA_6=PA_6；PA_7=PA_7；PB_0=PB_0；PB_1=PB_1；PB_2=PB_2；PB_3=PB_3；PB_4=PB_4；PB_5=PB_5；PB_6=PB_6；PB_7=PB_7；PC_0=PC_0；PC_1=PC_1；PC_2=PC_2；PC_3=PC_3；PC_4=PC_4；PC_5=PC_5；PD_0=PD_0；PD_1=PD_1；PD_2=PD_2；PD_3=PD_3；PD_4=PD_4

### `asrpro_io_adio`

- 显示：设置引脚 为
- 下拉 `IO_NAME` 取值：PA_0=PA0；PA_1=PA1；PC_1=PC1；PC_2=PC2；PC_3=PC3；PC_4=PC4
- 下拉 `MODE` 取值：数字引脚=DIGITAL_MODE；模拟引脚=ANALOG_MODE

### `asrpro_io_direction`

- 显示：设置引脚 为
- 值输入：`NAME`
- 下拉 `NAME` 取值：输出=DPMU_IO_DIRECTION_OUTPUT；输入=DPMU_IO_DIRECTION_INPUT

### `asrpro_io_driver_strength`

- 显示：设置引脚 驱动
- 值输入：`NAME`
- 下拉 `NAME` 取值：5ma输出=0；10ma输出=1；15ma输出=2；20ma输出=3

### `asrpro_io_open_drain`

- 显示：设置引脚 为
- 值输入：`NAME`
- 下拉 `NAME` 取值：开漏有效=ENABLE ；开漏无效=DISABLE

### `asrpro_io_pull`

- 显示：设置引脚 为
- 值输入：`NAME`
- 下拉 `NAME` 取值：上拉=DPMU_IO_PULL_UP；下拉=DPMU_IO_PULL_DOWN；上下拉无效=DPMU_IO_PULL_DISABLE

### `asrpro_io_set`

- 显示：设置引脚 复用功能为
- 值输入：`NAME`
- 下拉 `NAME` 取值：FIRST_FUNCTION=FIRST_FUNCTION；SECOND_FUNCTION=SECOND_FUNCTION；THIRD_FUNCTION=THIRD_FUNCTION；FORTH_FUNCTION=FORTH_FUNCTION；FIFTH_FUNCTION=FIFTH_FUNCTION；SIXTH_FUNCTION=SIXTH_FUNCTION

## 傅里叶转换（id=667, v0.0.1, 适用: asr_pro）— 1 块

### `wood_fft`

- 显示：傅里叶转换 输入数组(长度必须256)& 输出数组&
- 值输入：`in_list`, `fft_list`
- 自动包含：#include " uint8_t global_value;
- setup 注入：myclass_
- 生成代码：`include_myLib_fft#include "myLib/fft.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();myclass__initmyclass_.init();mycl`

## 猜谜游戏（id=744, v0.01, 适用: asr_pro）— 3 块

### `asr_keyword_detect`

- 显示：天气
- 值输入：`THRESHOLD`
- 语句槽：`KEYWORD`
- 自动包含：#include " #include "
- 生成代码：`KEYWORDinclude_#include ""include_#include ""`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`
- 自动包含：#include " #include "
- 生成代码：`include_from libs import lib#include "from libs import lib"include_import mylib#include "import mylib"var_declare_instance = mylib_)instance = mylib()instance.set()`

### `riddle_game`

- 显示：游戏互动
- 语句槽：`NAME`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`NAMEdefine_#define MAX_RIDDLES 5#define#define MAX_RIDDLES 5include_#include <String.h>#include <stdlib.h>#include "#include <String.h>#include <stdlib.h>"var_declare___ 谜语结构体，存题目和`

## 音量设置（id=846, v0.0.1, 适用: asr_pro）— 1 块

### `setvolumemode`

- 显示：设置音量模式
- 下拉 `mode` 取值：轻柔=SOFT；中等=MEDIUM；最小=MIN
- 自动包含：#include "volume_mode.h"
- 生成代码：`include_volume_mode#include "volume_mode.h"setVolumeMode("");`

## SC7A20H传感器库（id=749, v0.0.9, 适用: twen_asr/asr_pro）— 6 块

### `get_x`

- 显示：读X轴的值
- 生成代码：`sc7a20h.data_x`

### `get_y`

- 显示：读Y轴的值
- 生成代码：`sc7a20h.data_y`

### `get_z`

- 显示：读Z轴的值
- 生成代码：`sc7a20h.data_z`

### `sc7a20h_id`

- 显示：读取传感器ID
- 自动包含：#include "
- 生成代码：`include_myLib_asr_sc7a20h#include "myLib/asr_sc7a20h.h"sc7a20h.SC7A20H_ReadID()`

### `sc7a20h_init`

- 显示：SC7A20H初始化 SDA SCL ADDR
- 值输入：`sda`, `scl`, `addr`
- 自动包含：#include " SC7A20H  sc7a20h(
- 生成代码：`include_myLib_asr_sc7a20h#include "myLib/asr_sc7a20h.h"var_declare_SC7A20H  sc7a20h___SC7A20H  sc7a20h(,,);sc7a20h.SC7A20H_Driver_Init();`

### `sc7a20h_readxyz`

- 显示：读SC7A20H    XYZ值
- 自动包含：#include "
- 生成代码：`include_myLib_asr_sc7a20h#include "myLib/asr_sc7a20h.h"sc7a20h.SC7A20H_Get_XYZ();`

## ILI9341（id=989, v0.0.3, 适用: asr_pro）— 22 块

### `ili9341_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.clear();`

### `ili9341_color`

- 下拉 `color` 取值：白色=ILI9341_WHITE；黑色=ILI9341_BLACK；蓝色=ILI9341_BLUE；淡紫色=ILI9341_BRED；青蓝色=ILI9341_GBLUE；红色=ILI9341_RED；洋红色=ILI9341_MAGENTA；绿色=ILI9341_GREEN；青色=ILI9341_CYAN；黄色=ILI9341_YELLOW；棕色=ILI9341_BROWN；棕红色=ILI9341_BRRED；灰色=ILI9341_GRAY；深蓝色=ILI9341_DARKBLUE；浅蓝色=ILI9341_LIGHTBLUE；灰蓝色=ILI9341_GRAYBLUE；浅绿色=ILI9341_LIGHTGREEN；浅灰色=ILI9341_LGRAY；浅灰蓝色=ILI9341_LGRAYBLUE；浅棕蓝色=ILI9341_LBBLUE
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"`

### `ili9341_color_block`

- 生成代码：`0x`

### `ili9341_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341._circle(,,,);`

### `ili9341_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.draw_line(,,,,);`

### `ili9341_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.draw_point(,,);`

### `ili9341_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341._rectangle(,,,,);`

### `ili9341_print`

- 显示：彩屏打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.();`

### `ili9341_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341._round_rect(,,,,,);`

### `ili9341_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.set_direction();`

### `ili9341_set_direction_n`

- 显示：彩屏设置显示方向 列偏移量 行偏移量
- 值输入：`OFFSET_1`, `OFFSET_2`
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.set_direction(,,);`

### `ili9341_set_rgb`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1
- 自动包含：#define ILI9341_RGB_ORDER  #include "
- 生成代码：`define_ILI9341_RGB_ORDER#define ILI9341_RGB_ORDERinclude_myLib_asr_ili9341#include "myLib/asr_ili9341.h"`

### `ili9341_setbgmode`

- 显示：彩屏文本颜色与背景色
- 下拉 `bool` 取值：叠加=1；无叠加=0
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.set_bg_mode();`

### `ili9341_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.set_cursor(,);`

### `ili9341_settextcolor`

- 显示：彩屏设置文本颜色 背景颜色
- 值输入：`textcolor`, `textbgcolor`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.set_text_color(,);`

### `ili9341_settextsize`

- 显示：彩屏设置文本字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define 
- 生成代码：`define_ASC2_#defineASC2_tftlcd_ILI9341.set_text_size();`

### `ili9341_setwrap`

- 显示：彩屏文本自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.set_text_wrap();`

### `ili9341_showfont`

- 显示：彩屏显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include " #define 
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"define_ASC2_#defineASC2_tftlcd_ILI9341.draw_hanzi_();`

### `ili9341_showpicture`

- 显示：彩屏显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.show_picture(,,,,);`

### `ili9341_showqrcode`

- 显示：彩屏显示二维码X Y 版本 纠错等级 信息
- 值输入：`x`, `y`
- 下拉 `size` 取值：1(21x21)=1；2(25x25)=2；3(29x29)=3；4(33x33)=4；5(37x37)=5；6(41x41)=6；7(45x45)=7；8(49x49)=8；9(53x53)=9；10(57x57)=10；11(61x61)=11；12(65x65)=12；13(69x69)=13；14(73x73)=14；15(77x77)=15；16(81x81)=16；17(85x85)=17；18(89x89)=18；19(93x93)=19；20(101x101)=20；21(101x101)=21；22(105x105)=22；23(109x109)=23；24(113x113)=24；25(117x117)=25；26(121x121)=26；27(125x125)=27；28(129x129)=28；29(133x133)=29；30(137x137)=30；31(141x141)=31；32(145x145)=32；33(149x149)=33；34(153x153)=34；35(157x157)=35；36(161x161)=36；37(165x165)=37；38(169x169)=38；39(173x173)=39；40(177x177)=40
- 下拉 `ecc` 取值：0=0；1=1；2=2；3=3
- 自动包含：#define  #include "
- 生成代码：`define_QRCodeEnable#defineQRCodeEnableinclude_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341.show_qrcode(,,,,);`

### `ili9341_soft_init`

- 显示：ILI9341初始化（模拟SPI） W H SCL SDA RST
- 值输入：`W`, `H`, `SCL`, `SDA`, `RST`, `DC`, `CS`, `BLK`
- 自动包含：#include " #define 
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"define_ASC2_12#defineASC2_12var_declare_ILI9341 tftlcd_ILI9341________);ILI9341 tftlcd_ILI9341(,,,,,,,);tftlcd_ILI9341.init()`

### `ili9341_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "
- 生成代码：`include_myLib_asr_ili9341#include "myLib/asr_ili9341.h"tftlcd_ILI9341._triangle(,,,,,,);`

## 传感器光敏噪声温湿度灰尘（id=901, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g/asr_pro）— 2 块

### `cgq_init`

- 显示：传感器初始化类型 在
- 值输入：`ioinput`
- 下拉 `type` 取值：DHT11=噪声传感器；光敏传感器=灰尘传感器
- 自动包含：#define SENSOR_IO  #define SENSOR_IO_MODE {
- 生成代码：`define_SENSOR_IO#define SENSOR_IOdefine_SENSOR_IO_MODE#define SENSOR_IO_MODE {M1&=~M0&=~;}//串口RX/TX引脚include_SoftwareSerial#include <SoftwareSerial.h>define_SS_BAUD#define SS_BAUD `

### `dhtxx_read`

- 显示：DHTXX读取
- 下拉 `state` 取值：温度=temp；湿度=humidity
- 自动包含：#include "mylib/dhtxx.h"
- 生成代码：`include_dhtxx#include "mylib/dhtxx.h"dhtxx_read_()`

## 动态数组集合（id=833, v0.0.3, 适用: asr_pro/asr_mcu）— 15 块

### `data_vector_empty`

- 显示：动态数组 为空
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>.empty()`

### `data_vector_get`

- 显示：动态数组 索引为 的元素
- 值输入：`index`
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>[]`

### `data_vector_get_from`

- 显示：动态数组 的 元素
- 下拉 `position` 取值：首个=front；末尾=back
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>()`

### `data_vector_iterator_begin`

- 显示：动态数组 起始迭代器
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.begin()`

### `data_vector_iterator_end`

- 显示：动态数组 末尾迭代器
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.end()`

### `data_vector_length`

- 显示：动态数组 的数量
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>.size()`

### `declare_vector`

- 显示：声明 是类型 的动态数组
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>std::vector<>`

### `declare_vector_assignment`

- 显示：声明 是类型 的动态数组并赋值为
- 值输入：`assignment`
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>std::vector<>=`

### `declare_vector_iterator_assignment`

- 显示：声明 是动态数组 的 迭代器并赋值
- 下拉 `iterator` 取值：起始=begin；末尾=end
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>auto=.();`

### `fun_vector_add`

- 显示：动态数组 添加元素
- 值输入：`data`
- 自动包含：#include 
- 生成代码：`include_vector>#include<vector>.push_back();`

### `fun_vector_clear`

- 显示：清空动态数组
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.clear();`

### `fun_vector_for`

- 显示：遍历动态数组 并使用 作为遍历元素
- 语句槽：`code`
- 自动包含：#include 
- 生成代码：`codeinclude_vector>#include<vector>for ( const auto &) {}`

### `fun_vector_remove`

- 显示：动态数组 移除索引为 的元素
- 值输入：`index`
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.erase(.begin() +);`

### `fun_vector_remove_end`

- 显示：移除动态数组 最后元素
- 自动包含：#include 
- 生成代码：`include_map>#include<map>if (!.empty()) {.pop_back();}`

### `fun_vector_remove_first`

- 显示：移除动态数组 起始元素
- 自动包含：#include 
- 生成代码：`include_map>#include<map>if (!.empty()) {.erase(.begin()); }`

## 状态位工具（id=836, v0.0.1, 适用: asr_pro/asr_mcu）— 6 块

### `data_flag_has`

- 显示：有 状态
- 生成代码：`(&) ==`

### `declare_flag_val_assignment`

- 显示：声明 为状态 的第 个状态
- 值输入：`bit`
- 生成代码：`const auto=<<`

### `declare_flag_var`

- 显示：声明 为最多支持 个的状态类型
- 下拉 `bit` 取值：8=8；16=16；32=32；64=64
- 生成代码：`uint_t`

### `declare_flag_var_assignment`

- 显示：声明 为最多支持 个的状态类型并赋值为
- 值输入：`value`
- 下拉 `bit` 取值：8=8；16=16；32=32；64=64
- 生成代码：`uint_t=`

### `fun_flag_add`

- 显示：添加 状态
- 生成代码：`/=`

### `fun_flag_remove`

- 显示：移除 状态
- 生成代码：`&=~`

## TouchTFT（id=755, v0.10, 适用: asr_pro/asr_mcu）— 33 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`

- 显示：触控屏初始化(硬件SPI和CS:16,IRQ:17)
- 自动包含：#include  TW_QTouchScreen screen;
- setup 注入：screen.begin();
- 生成代码：`include_QiHuTouchScreen#include<QiHuTouchScreen.h>var_declare_TW_QTouchScreen screen;TW_QTouchScreen screen;screen_beginscreen.begin();`

### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `cc`

- 显示：DFRobot_SYN6288合成语音
- 值输入：`NAME`
- 生成代码：`int j=0;for(int count=0,count<String().length(),count++){   char write_text=((char)(String().substring(j,count);   Serial.println(gbk.find_gbk(write_text));   j=count;`

### `ccccc`

- 自动包含：#include "
- 生成代码：`include_from libs import lib#include "from libs import lib"`

### `draw_now`

- 显示：显示状态栏 文本
- 值输入：`NAME`
- 生成代码：`screen.drawStatusBar();`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `jj`

- 显示：初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)
- 自动包含：#include  #include 
- setup 注入：setPinFun(13,SECOND_FUNCTION); setPinFun(14,SECOND_FUNCTION);
- 生成代码：`include_myLib_gbk_encoder#include"myLib/gbk_encoder.h"include_HardwareSerial#include"HardwareSerial.h"var_declare_GBK_Encoder gbk;GBK_Encoder gbk;setPinFun_13_SECOND_FUNCTIONsetPin`

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `newbutton`

- 显示：新建一个按钮 id 在X Y 高 长
- 生成代码：`screen.createButton(,,,,);`

### `newpross`

- 显示：新建进度条 id x y w h
- 生成代码：`screen.createProgressBar(,,,,);`

### `newslide`

- 显示：创造滑块 id x y w h
- 生成代码：`screen.createSlider(,,,,);`

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `q`

- 显示：等待(非阻塞) 毫秒
- 生成代码：`int waitms=; int waitsetup=0; int wakeup=millis(); if(wakeup-waitsetup==waitms){   waitsetup=wakeup; }`

### `read_slide`

- 显示：读取滑块(0~100) id
- 生成代码：`screen.getSliderValue()`

### `readbutton`

- 显示：获取按钮按下状态 id
- 生成代码：`screen.isButtonPressed()`

### `show_warring`

- 显示：显示警告 文本
- 值输入：`NAME`
- 生成代码：`screen.showWarning();`

### `ssss`


### `updatepross`

- 显示：更新进度条 id 进度
- 值输入：`NAME`
- 生成代码：`screen.updateProgressBar(,);`

### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `write_serial`

- 显示：向串口写入
- 值输入：`NAME`
- 生成代码：`screen.sendSerial();`

### `writeqhcode`

- 显示：显示二维码 文本 x y 边长
- 生成代码：`screen.displayQRCode(,,,);`

### `xxx_init`

- 显示：xxx_初始化或输出

### `z`

- 显示：请求天问AI内容 ESP_WIFI ssid password 请求内容
- 值输入：`NAME`
- 下拉 `NAME` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include 
- setup 注入：wifi_
- 生成代码：`include_myLib_cJSON#include"myLib/cJSON.h"include_myLib_ESP_WIFI#include"myLib/ESP_WIFI.h"def_char* extract_chinese_response_const char *json_ char *output_ int output_size) {     `

## 映射表集合（id=834, v0.0.1, 适用: asr_pro/asr_mcu）— 13 块

### `data_map_count`

- 显示：映射表 中存在键为 的元素
- 值输入：`key`
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.count() > 0`

### `data_map_empty`

- 显示：映射表 为空
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.empty()`

### `data_map_get`

- 显示：映射表 键为 的元素
- 值输入：`key`
- 自动包含：#include 
- 生成代码：`include_map>#include<map>[]`

### `data_map_iterator`

- 显示：映射表 的 迭代器
- 下拉 `type` 取值：起始=begin；末尾=end
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.()`

### `data_map_length`

- 显示：映射表 的数量
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.size()`

### `declare_map_iterator_assignment`

- 显示：声明 是映射表 的 迭代器并赋值
- 下拉 `type` 取值：起始=begin；末尾=end
- 自动包含：#include 
- 生成代码：`include_map>#include<map>auto &=.();`

### `declare_map_var`

- 显示：声明 是键类型为 值类型为 的映射表
- 自动包含：#include 
- 生成代码：`include_map>#include<map>std::map<,>`

### `declare_map_var_assignment`

- 显示：声明 是键类型为 值类型为 的映射表并赋值为
- 值输入：`value`
- 自动包含：#include 
- 生成代码：`include_map>#include<map>std::map<,>=`

### `fun_map_add`

- 显示：映射表 添加键为 值为 的元素
- 值输入：`key`, `value`
- 自动包含：#include 
- 生成代码：`include_map>#include<map>[] =`

### `fun_map_for`

- 显示：遍历映射表 ，使用 为键， 为值
- 语句槽：`code`
- 自动包含：#include 
- 生成代码：`codeinclude_map>#include<map>for (const auto &_pair :) {\tconst auto=_pair.first;\tconst auto= _pair.second;}`

### `map_clear`

- 显示：清空映射表
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.clear();`

### `map_remove`

- 显示：映射表 删除键为 的元素
- 值输入：`key`
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.erase();`

### `map_remove_iterator`

- 显示：映射表 删除迭代器为 的元素
- 值输入：`iterator`
- 自动包含：#include 
- 生成代码：`include_map>#include<map>.erase();`

## MLX90614红外测温传感器（id=881, v1.0.0, 适用: asr_pro）— 2 块

### `mlx90614_get_temp`

- 显示：MLX90614红外测温传感器 
- 下拉 `temp` 取值：目标物体温度(℃)=readTobj1()；周围环境温度(℃)=readTa()
- 生成代码：`mlx.`

### `mlx90614_init`

- 显示：MLX90614 红外测温传感器初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include  MLX90614 mlx;
- setup 注入：mlx.begin(
- 生成代码：`include_mlx90614#include<mlx90614.h>var_declare_MLX90614 mlx;MLX90614 mlx;mlx_begin__mlx.begin(,);`

## sht40（id=734, v0.0.2, 适用: asr_pro）— 1 块

### `sht40`

- 显示：SHT40模块初始化 SDA SCL 温度变量 湿度变量 执行间隔(毫秒)
- 值输入：`PIN`, `PIN1`, `wd`, `sd`, `sj`
- 语句槽：`NAME`
- 自动包含：#include " float 
- setup 注入：sht40.begin();\n
- 生成代码：`NAMEinclude_myLib_asr_sht40#include "myLib/asr_sht40.h"var_declare_float= 0_0;float= 0.0;var_declare_float= 0_0;float= 0.0;var_declare_SHT40SHT40__)SHT40SHT40(,)sht40_begin_);sht40`

## JX90614红外测温传感器（id=847, v0.0.1, 适用: asr_pro）— 2 块

### `jx90614_get_temp`

- 显示：JX90614红外测温传感器 
- 下拉 `temp` 取值：目标物体温度(℃)=getObjectTemp()；周围环境温度(℃)=getAmbientTemp()
- 生成代码：`JX.`

### `jx90614_init`

- 显示： JX90614 红外测温传感器初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include  JX90614 JX = JX90614(
- setup 注入：JX.begin();
- 生成代码：`include_JX90614#include<JX90614.h>var_declare_JX90614 JX = JX90614__JX90614 JX = JX90614(,);JX_beginJX.begin();`

## 红外线（id=905, v0.02, 适用: asr_pro）— 1 块

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`
- 自动包含：#include " #include "
- 生成代码：`include_from libs import lib#include "from libs import lib"include_import mylib#include "import mylib"var_declare_instance = mylib_)instance = mylib()instance.set()`

## CRC16校验（id=991, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asreasy/asr_mcu/ch32v103/ch32v003/ch57x/LS2K0300/stc32g144k/apm32f103）— 1 块

### `crc_16`

- 显示：CRC16校验 待校验数据数组 数据长度(字节)
- 值输入：`data`, `len`
- 自动包含：#include "
- 生成代码：`include_CRC_16#include "CRC_16.h"CRC16(,)`

## MAX98357测试（id=780, v1.0.00, 适用: asr_pro）— 9 块

### `max98357_simple`

- 显示：MAX98357简易初始化 BCLK
- 值输入：`BCLK`
- 自动包含：#include "
- setup 注入：pinMode(BCLK,OUTPUT)；digitalWrite(BCLK,LOW);Serial.println(MAX98357测试OK);
- 生成代码：`include_#include<Arduino.h>#include "#include<Arduino.h>"pinMode_BCLK_OUTPUT)；digitalWrite_BCLK_LOW);Serial_println_MAX98357测试OKpinMode(BCLK,OUTPUT)；digitalWrite(BCLK,LOW);Serial.p`

### `sdard`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `sdcard`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `sdcard_begin`

- 显示：SD卡初始化 引脚
- 值输入：`PIN`
- 自动包含：#include "myLib/CH32V_SDCARD.h" SDCARD sdcard(
- 生成代码：`include_CH32V_SDCARD#include "myLib/CH32V_SDCARD.h"var_declare_sdcardSDCARD sdcard();sdcard.begin();`

### `sdcard_dis_select`

- 显示：SD卡取消片选
- 自动包含：#include "myLib/CH32V_SDCARD.h"
- 生成代码：`include_CH32V_SDCARD#include "myLib/CH32V_SDCARD.h"sdcard.dis_select();`

### `sdcard_get_sector_count`

- 显示：SD卡获取总扇区数
- 自动包含：#include "myLib/CH32V_SDCARD.h"
- 生成代码：`include_CH32V_SDCARD#include "myLib/CH32V_SDCARD.h"sdcard.get_sector_count()`

### `sdcard_read_disk`

- 显示：SD卡读数据 扇区 扇区数 到
- 值输入：`sector`, `cnt`
- 自动包含：#include "myLib/CH32V_SDCARD.h"
- 生成代码：`include_CH32V_SDCARD#include "myLib/CH32V_SDCARD.h"sdcard.read_disk(,,);`

### `sdcard_write_disk`

- 显示：SD卡写数据 扇区 扇区数 从
- 值输入：`sector`, `cnt`
- 自动包含：#include "myLib/CH32V_SDCARD.h"
- 生成代码：`include_CH32V_SDCARD#include "myLib/CH32V_SDCARD.h"sdcard.write_disk(,,);`

### `unnamed`

- 显示：SD卡片选选中
- 自动包含：#include "myLib/CH32V_SDCARD.h"
- 生成代码：`include_CH32V_SDCARD#include "myLib/CH32V_SDCARD.h"sdcard.select();`

## DFRobot_syn6288（id=750, v0.9, 适用: asr_pro）— 22 块

### `bb`

- 显示：重复执行 如果 结束循环
- 值输入：`n`
- 语句槽：`NAME`
- 自动包含：from libs import lib import mylib
- 生成代码：`NAMEwhile(true){if(){         break;}   }mmmmfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = mylib_)instance = mylib()instance.set()`

### `begin`


### `c`

- 显示：重复执行 次 如果 结束循环
- 值输入：`nn`
- 语句槽：`bb`
- 生成代码：`bbfor (int index=0,index<+1,index++){if(){         break;} }`

### `cc`

- 显示：DFRobot_SYN6288合成语音
- 值输入：`NAME`
- 生成代码：`int j=0;for(int count=0,count<String().length(),count++){   char write_text=((char)(String().substring(j,count);   Serial.println(gbk.find_gbk(write_text));   j=count;`

### `example_value_input`

- 显示：范例值输入块
- 值输入：`value`

### `get_the`

- 显示：read
- 自动包含：import urequests import json
- setup 注入：my_wifi = wifi() my_wifi.connectWiFi(
- 生成代码：`SBUFexample_value_inputinstance.set()weatherNTP serverimport_urequestsimport urequestsimport_jsonimport jsonimport_ntptimeimport ntptimeimport_networkimport networkfrom_board_impor`

### `gfd`


### `ghj`

- 显示：初始化SYN6288 TXD RXD BUSY
- 下拉 `NAME` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `UHG` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21
- 下拉 `LKJ` 取值：IO00=0；IO01=1；IO02=2；IO03=3；IO04=4；IO05=5；IO06=6；IO07=7；IO08=8；IO09=9；IO10=10；IO18=18；IO19=19；IO20=20；IO21=21

### `jj`

- 显示：初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)
- 自动包含：#include  #include 
- setup 注入：setPinFun(13,SECOND_FUNCTION); setPinFun(14,SECOND_FUNCTION);
- 生成代码：`include_myLib_gbk_encoder#include"myLib/gbk_encoder.h"include_HardwareSerial#include"HardwareSerial.h"var_declare_GBK_Encoder gbk;GBK_Encoder gbk;setPinFun_13_SECOND_FUNCTIONsetPin`

### `m`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

### `m_m`


### `mm`

- 显示：等待直到播放完成

### `mmb`

- 显示：初始化SYN6288

### `mmmm`


### `mmmmm`

- 显示：等待直到
- 值输入：`value`
- 自动包含：#include " from libs import lib
- 生成代码：`include_import time#include "import time"while not:     time.sleep_ms(10)m*0.488ssssm_mmmbfrom_libs_import_libfrom libs import libimport_mylibimport mylibvar_declare_instance = myl`

### `n`

- 显示：读取

### `nn`

- 显示：SYN6288合成语音
- 值输入：`value`
- 自动包含：import syn6288 Syn=syn6288.SYN6288(
- 生成代码：`Syn.Say_Text()ghjimport_syn6288import syn6288var_declare_Syn=syn6288_SYN6288___)Syn=syn6288.SYN6288(,,)Syn.init()gfdndef_def grt_): return ''_join_[str_x) for x in [w1["results"][0`

### `q`

- 显示：等待(非阻塞) 毫秒
- 生成代码：`int waitms=; int waitsetup=0; int wakeup=millis(); if(wakeup-waitsetup==waitms){   waitsetup=wakeup; }`

### `ssss`


### `weather`

- 显示：服务器 名称 密码 时区 城市
- 值输入：`name`, `pass`, `mnb`, `country`

### `xxx_init`

- 显示：xxx_初始化或输出

### `z`

- 显示：请求天问AI内容 ESP_WIFI ssid password 请求内容 user
- 值输入：`NAME`
- 下拉 `NAME` 取值：Serial=Serial；Serial1=Serial1；Serial2=Serial2
- 自动包含：#include  #include 
- setup 注入：wifi_
- 生成代码：`include_FS#include<FS.h>include_SPIFFS#include<SPIFFS.h>include_Arduino#include<Arduino.h>var_declare_struct FileOperation {    bool inProgress = false;    String currentFile = "";`

## LED继电器控制（id=900, v0.01, 适用: asr_pro）— 1 块

### `asr_init`

- 显示：LED继电器 引脚
- 值输入：`ARG1`
- 下拉 `led1` 取值：开=1；关=0
- 自动包含：#include "
- setup 注入：pinMode( set_pin_to_gpio_mode(
- 生成代码：`include_myLib_asr_event#include "myLib/asr_event.h"pinMode__ outputpinMode(, output);set_pin_to_gpio_mode_set_pin_to_gpio_mode();digitalWrite(,);`

## MAX7219点阵屏（id=899, v1.0.0, 适用: asr_pro）— 10 块

### `max7219_arrow`

- 显示：显示箭头

### `max7219_check`

- 显示：显示对号

### `max7219_clear`

- 显示：点阵屏清屏

### `max7219_exclaim`

- 显示：显示感叹号

### `max7219_heart`

- 显示：显示爱心

### `max7219_init`

- 显示：MAX7219点阵屏初始化
- 自动包含：#include "Max7219Matrix.h"\n uint8_t MAX_DIN = PA0;\\nuint8_t MAX_CS = PA1;\\nuint8_t MAX_CLK = PA2;\\nconst uint8_t EMOJI_SMILE[8] = {0x3C,0x42,0xA5,0x81,0xA5,0x99,0x42,0x3C};\\nconst uint8_t EMOJI_HEART[8] = {0x00,0x66,0xFF,0xFF,0x7E,0x3C,0x18,0x00};\\nconst uint8_t EMOJI_SAD[8] = {0x3C,0x42,0xA5,0x81,0x99,0xA5,0x42,0x3C};\\nconst uint8_t ARROW_UP[8] = {0x18,0x3C,0x7E,0xFF,0x18,0x18,0x18,0x18};\\nconst uint8_t EXCLAIM[8] = {0x18,0x18,0x18,0x18,0x18,0x00,0x18,0x18};\\nconst uint8_t CHECK[8] = {0x00,0x00,0x06,0x0C,0x18,0x30,0x60,0x00};\\nconst uint8_t NUM_PATTERNS[10][8] = {{0x3C,0x66,0x6E,0x76,0x66,0x66,0x66,0x3C},{0x18,0x38,0x18,0x18,0x18,0x18,0x18,0x7E},{0x3C,0x66,0x06,0x0C,0x30,0x60,0x7E,0x7E},{0x3C,0x66,0x06,0x1C,0x06,0x66,0x3C,0x00},{0x06,0x0E,0x1E,0x66,0x7F,0x06,0x06,0x00},{0x7E,0x60,0x7C,0x06,0x06,0x66,0x3C,0x00},{0x3C,0x66,0x60,0x7C,0x66,0x66,0x3C,0x00},{0x7E,0x06,0x0C,0x18,0x30,0x30,0x30,0x00},{0x3C,0x66,0x66,0x3C,0x66,0x66,0x3C,0x00},{0x3C,0x66,0x66,0x3E,0x06,0x66,0x3C,0x00}};\\nvoid Max7219_SendByte(uint8_t data) { for(uint8_t i=0;i<<8;i++) { digitalWrite(MAX_CLK,LOW); digitalWrite(MAX_DIN,(data&0x80)?HIGH:LOW); data<<=1; digitalWrite(MAX_CLK,HIGH); } }\\nvoid Max7219_SendCmd(uint8_t addr,uint8_t data) { digitalWrite(MAX_CS,LOW); Max7219_SendByte(addr); Max7219_SendByte(data); digitalWrite(MAX_CS,HIGH); }\\nvoid Max7219_SetPins(uint8_t din,uint8_t cs,uint8_t clk) { MAX_DIN=din; MAX_CS=cs; MAX_CLK=clk; }\\nvoid Max7219_Init() { pinMode(MAX_DIN,OUTPUT); pinMode(MAX_CS,OUTPUT); pinMode(MAX_CLK,OUTPUT); digitalWrite(MAX_CS,HIGH); Max7219_SendCmd(0x0C,0x01); Max7219_SendCmd(0x09,0x00); Max7219_SendCmd(0x0B,0x07); Max7219_SendCmd(0x0A,0x08); Max7219_SendCmd(0x0F,0x00); Max7219_Clear(); }\\nvoid Max7219_Clear() { for(uint8_t i=0;i<<8;i++) Max7219_SendCmd(0x01+i,0x00); }\\nvoid Max7219_SetIntensity(uint8_t intensity) { if(intensity>15) intensity=15; Max7219_SendCmd(0x0A,intensity); }\\nvoid Max7219_DrawPattern(const uint8_t pattern[8]) { for(uint8_t i=0;i<<8;i++) Max7219_SendCmd(0x01+i,pattern[i]); }\\nvoid Max7219_ShowNumber(uint8_t num) { if(num>9) num=9; Max7219_DrawPattern(NUM_PATTERNS[num]); }\\nvoid Max7219_ShowEmoji(uint8_t emoji) { switch(emoji) { case 0: Max7219_DrawPattern(EMOJI_SMILE); break; case 1: Max7219_DrawPattern(EMOJI_HEART); break; case 2: Max7219_DrawPattern(EMOJI_SAD); break; case 3: Max7219_DrawPattern(ARROW_UP); break; case 4: Max7219_DrawPattern(EXCLAIM); break; case 5: Max7219_DrawPattern(CHECK); break; default: Max7219_Clear(); } }\\n
- 生成代码：`include_max7219#include "Max7219Matrix.h"max7219_codeuint8_t MAX_DIN = PA0;\ uint8_t MAX_CS = PA1;\ uint8_t MAX_CLK = PA2;\ const uint8_t EMOJI_SMILE[8] = {0x3C,0x42,0xA5,0x81,0xA5`

### `max7219_number`

- 显示：显示数字
- 值输入：`__`

### `max7219_pins`

- 显示：设置点阵屏引脚 DIN CS CLK
- 值输入：`DIN`, `CS`, `CLK`

### `max7219_sad`

- 显示：显示哭脸

### `max7219_smile`

- 显示：显示笑脸

## VL6180X 激光测距传感器（id=892, v0.0.1, 适用: twen_asr/asr_pro）— 1 块

### `vl6180x`

- 自动包含：#include " #include "
- 生成代码：`include_from libs import lib#include "from libs import lib"include_import mylib#include "import mylib"var_declare_instance = mylib_)instance = mylib()instance.set()`

## 其他垃圾列表（id=987, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asreasy/asr_mcu/ch32v103/ch32v003/ch57x/LS2K0300/custom_51/stc32g144k/apm32f103）— 1 块

### `xxx_init`

- 显示：其他垃圾列表
- 自动包含：#include "mylib/xxx.h"
- 生成代码：`include_mylib_xxx#include "mylib/xxx.h"xxx_init();//xxx初始化或输出`

## 可回收垃圾列表（id=986, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asreasy/asr_mcu/ch32v103/ch32v003/ch57x/LS2K0300/custom_51/stc32g144k/apm32f103）— 2 块

### `_2`

- 显示：可回收垃圾列表
- 自动包含：#include "mylib/xxx.h"
- 生成代码：`include_mylib_xxx#include "mylib/xxx.h"xxx_init();//xxx初始化或输出`

### `xxx_init`

- 显示：可回收垃圾列表
- 自动包含：#include "mylib/xxx.h"
- 生成代码：`include_mylib_xxx#include "mylib/xxx.h"xxx_init();//xxx初始化或输出`

## 厨余垃圾列表（id=985, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asreasy/asr_mcu/ch32v103/ch32v003/ch57x/LS2K0300/custom_51/stc32g144k/apm32f103）— 1 块

### `xxx_init`

- 显示：厨余垃圾列表
- 自动包含：#include "mylib/xxx.h"
- 生成代码：`include_mylib_xxx#include "mylib/xxx.h"xxx_init();//xxx初始化或输出`

## 有害垃圾列表（id=984, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/Air001/twen32/twen_asr/asr_pro/asreasy/asr_mcu/ch32v103/ch32v003/ch57x/LS2K0300/custom_51/stc32g144k/apm32f103）— 1 块

### `xxx_init`

- 显示：有害垃圾列表
- 自动包含：#include "mylib/xxx.h"
- 生成代码：`include_mylib_xxx#include "mylib/xxx.h"xxx_init();//xxx初始化或输出`

## PCF857512c16路扩展库（id=972, v0.0.2, 适用: asr_pro）— 5 块

### `derwn`

- 显示：PCF8575 12c初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include "
- 生成代码：`include_myLib_pcf8575#include "myLib/pcf8575.h"PCF8575_Scan(,);`

### `jsya`

- 显示：输入程序写入串口打印的有效整数地址 设置引脚 设置开关
- 值输入：`jg`
- 下拉 `13` 取值：引脚0=0；引脚1=1；引脚2=2；引脚3=3；引脚4=4；引脚5=5；引脚6=6；引脚7=7；引脚8=8；引脚9=9；引脚10=10；引脚11=11；引脚12=12；引脚13=13；引脚14=14；引脚15=15
- 下拉 `2` 取值：开=1；关=0
- 自动包含：#include "
- 生成代码：`include_myLib_pcf8575#include "myLib/pcf8575.h"PCF8575_Output(,,);`

### `saeh`

- 显示：输入读取的模块整数地址 读取引脚 按键高低电平触发
- 值输入：`gu`
- 下拉 `1` 取值：引脚0=0；引脚1=1；引脚2=2；引脚3=3；引脚4=4；引脚5=5；引脚6=6；引脚7=7；引脚8=8；引脚9=9；引脚10=10；引脚11=11；引脚12=12；引脚13=13；引脚14=14；引脚15=15
- 下拉 `123` 取值：高电平触发=1；低电平触发=0
- 自动包含：#include "
- 生成代码：`include_myLib_pcf8575#include "myLib/pcf8575.h"PCF8575_Input(,,)`

### `zswqe`

- 显示：pcf8575整数地址 全部开关设置
- 值输入：`aqsz`
- 下拉 `137` 取值：全部关闭=0；全部打开=1
- 自动包含：#include "
- 生成代码：`include_myLib_pcf8575#include "myLib/pcf8575.h"PCF8575_SetAllPin(,);`

### `zxcv`

- 显示：读取设备物理整数地址 放入读取变量
- 值输入：`sdfg`
- 自动包含：#include "
- 生成代码：`include_myLib_pcf8575#include "myLib/pcf8575.h"PCF8575_GetDevAddrByIndex()`

## 舵机设置（id=1010, v1.0.0, 适用: asr_pro）— 1 块

### `asrpro_my_servo_init`

- 显示：初始化舵机 引脚 最小脉宽 最大脉宽 初始角度
- 值输入：`PIN`, `MIN_US`, `MAX_US`, `ANGLE`
- 自动包含：#include 
- 生成代码：`include_ASRPRO_my_servo#include<ASRPRO_my_servo.h>asrpro_my_servo_init(,,,);`

## 我的INA226（id=960, v0.0.0, 适用: asr_pro）— 1 块

### `asrpro_my_lina226`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#include " #include "
- 生成代码：`include_#include ""include_#include ""include_#include ""include_#include ""include_#include ""include_#include ""include_#include ""include_#include ""`

