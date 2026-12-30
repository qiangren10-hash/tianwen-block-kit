# 45 - TWEN_ASR / CH32V003 / STC8 官方库块明细

> 逆向自官网块定义/生成器 JS（TWEN_ASR/CH32V003/STC8 适用官方库全量）。
> 生成库块前查本篇拿 field 名和下拉取值；C 代码列是软件编译时该块生成的真实代码。
> 原始 JS 存 tools/official-libs-js/<库id>/，需要更细节直接读文件。

## 小工具补充集合（id=139, v0.0.8, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 30 块

### `adc_js1`

- 显示：STC8读ADC引脚电压
- 值输入：`yingjiao`
- 自动包含：#include "mylib/xiaogju.h" #define gj_djd 
- setup 注入：adc_init(
- 生成代码：`include_insertionsort_int#include "mylib/xiaogju.h"adc_init_adc_init(, ADC_SYSclk_DIV_2, ADC_12BIT); //ADC初始化define_gj_djd#define gj_djdADCdian()`

### `adp_js`

- 显示：STC8读AD引脚 采样 次计算平均值
- 值输入：`yingjiao`
- 自动包含：#include "mylib/xiaogju.h" #define 
- setup 注入：adc_init(
- 生成代码：`include_insertionsort_int#include "mylib/xiaogju.h"adc_init_adc_init(, ADC_SYSclk_DIV_2, ADC_12BIT); //ADC初始化define_gj_dadc#definegj_dadcadc_read_average(,)`

### `bian_liang`


### `bianliang`


### `diaodian_huanxin`

- 显示：STC8定时掉电 MS后原地唤醒
- 自动包含：#include "xiaogju.h" #define 
- 生成代码：`include_insertionsort_int#include "xiaogju.h"define_gj_dd#definegj_ddDIAODIAN_HUANXIN();//取值范围1~16000MS.`

### `float_char`

- 显示：数字 转字符串 保留 位小数 保存至 数组（字符型）
- 值输入：`SHU`, `XIAO`
- 下拉 `HHANG` 取值：自动换行=1；不换行=0
- 自动包含：#include "xiaogju.h" #define 
- 生成代码：`include_insertionsort_int#include "xiaogju.h"define_gj_foca#definegj_focaFloat_Char(,,,)`

### `includ_6`

- 显示：#define   
- 自动包含：#define   
- 生成代码：`include_#define`

### `include_1`

- 自动包含：#include   "
- 生成代码：`include_t#include   ".h"`

### `include_2`

- 显示：#include   < .h>
- 自动包含：#include   <
- 生成代码：`include_t#include   <.h>`

### `insertionsort_int`

- 显示：整数数组插入排序 待排序数组 排序长度
- 值输入：`ARG1`, `ARG2`
- 自动包含：#include "xiaogju.h" #define 
- 生成代码：`include_insertionsort_int#include "xiaogju.h"define_gj_px#definegj_pxinsertionsort(,);//整数数组插入排序`

### `jiegouti_1`

- 显示：声明 为结构体 初始成员值为
- 自动包含：xdata  
- 生成代码：`var_declare_xdata={};__声明结构体并赋初值。xdata={};//声明结构体并赋初值。`

### `kanmengou`

- 显示：STC8看门狗 在溢出设定时间到前调用
- 下拉 `NAME1` 取值：2分频（主频20M时~39MS）=0X38；4分频（主频20M时~78MS）=0X39；8分频（主频20M时~157MS）=0X3A；16分频（主频20M时~315MS）v=0X3B；32分频（主频20M时~629MS）=0X3C；64分频（主频20M时~1.26S）=0X3D；128分频（主频20M时~2.52S）=0X3E；256分频（主频20M时~5.03S）=0X3F
- 生成代码：`WDT_CONTR =;//在溢出设定时间到前调用`

### `minglin`

- 显示：( );
- 生成代码：`();`

### `minglinc`

- 显示：( )
- 生成代码：`()`

### `mingling`

- 显示：;

### `qudianya`

- 显示：STC8取ADC参考电压(供电电压)
- 自动包含：#include "mylib/xiaogju.h" #define gj_dgd
- setup 注入：adc_init(ADC_REF , ADC_SYSclk_DIV_2, ADC_12BIT); //ADC初始化
- 生成代码：`include_insertionsort_int#include "mylib/xiaogju.h"adc_init_ADC_REFadc_init(ADC_REF , ADC_SYSclk_DIV_2, ADC_12BIT); //ADC初始化define_gj_dgd#define gj_dgdgongdian()`

### `return`

- 显示：函数退出并返回
- 值输入：`NAME`
- 生成代码：`return;//放在函数结构里作为函数的结束接口，返回值可以为空。`

### `shuzuming`


### `uintwei_bxie0`

- 显示：变量 的第 位,写0
- 值输入：`NAME`, `NAME1`
- 生成代码：`&= (~(0x0001<<));`

### `uintwei_bxie1`

- 显示：变量 的第 位,写1
- 值输入：`NAME`, `NAME1`
- 生成代码：`/= (0x0001<<);`

### `uintwei_du`

- 显示：读二进制数 的第 位
- 值输入：`NAME`, `NAME1`
- 生成代码：`(>>)&0x0001`

### `uintwei_xie`

- 显示：二进制数 的第 位,写入
- 值输入：`NAME`, `NAME1`
- 下拉 `NAME2` 取值：0=0；1=1
- 自动包含：#include "xiaogju.h" #define 
- 生成代码：`include_insertionsort_int#include "xiaogju.h"define_gj_xs#definegj_xsuintwei_xie(,,)`

### `wanneng_1`


### `wanneng_2`


### `wanneng_3`

- 显示：= ;
- 值输入：`NAME`
- 生成代码：`=`

### `zhushi_1`

- 显示：⬇⬇⬇ 注释：
- 生成代码：`//⬇⬇⬇`

### `zhushi_2`

- 显示：//=========================== ===========================
- 生成代码：`//======================================================`

### `zijia_1`

- 下拉 `BIAN` 取值：++=++；--=--

### `zijia_2`

- 下拉 `LIAN` 取值：++=++；--=--

### `zijia_3`

- 下拉 `LIAN` 取值：++=++；--=--

## TM1638（id=284, v0.0.1, 适用: c51/stc12/stc15/stc8）— 6 块

### `tm1638_clear`

- 显示：TM1638清屏
- 自动包含：#include "mylib/TM1638.h"
- 生成代码：`include_mylib_TM1638#include "mylib/TM1638.h"TM1638_clear();//TM1638清除显示`

### `tm1638_displayfloat`

- 显示：TM1638显示浮点数 浮点数 精度
- 值输入：`ARG1`, `ARG2`
- 自动包含：#include "mylib/TM1638.h"
- 生成代码：`include_mylib_TM1638#include "mylib/TM1638.h"TM1638_displayFloat(,);//TM1638显示指定小数点后位数的浮点数`

### `tm1638_displaynum`

- 显示：TM1638显示整数
- 值输入：`num`
- 自动包含：#include "mylib/TM1638.h"
- 生成代码：`include_mylib_TM1638#include "mylib/TM1638.h"TM1638_displayNum();//TM1638显示整数`

### `tm1638_displaynumatbit`

- 显示：TM1638指定位显示 位 字符(0-15)
- 值输入：`ARG1`, `ARG2`
- 自动包含：#include "mylib/TM1638.h"
- 生成代码：`include_mylib_TM1638#include "mylib/TM1638.h"TM1638_displayNumAtBit(,);//xxx2_初始化或输出`

### `tm1638_init`

- 显示：TM1638初始化 STB SCL SDA
- 值输入：`stb`, `scl`, `sda`
- 自动包含：#define TM1638_STB  #define TM1638_STB_OUT {
- 生成代码：`define_TM1638_STB#define TM1638_STBdefine_TM1638_STB_OUT#define TM1638_STB_OUT {M1&=~M0/=;}//推挽输出define_TM1638_SCL#define TM1638_SCLdefine_TM1638_SCL_OUT#define TM1638_SCL_OUT {M1&`

### `tm1638_read_key`

- 显示：TM1638读取键值
- 自动包含：#include "mylib/TM1638.h"
- 生成代码：`include_mylib_TM1638#include "mylib/TM1638.h"TM1638_Read_key()`

## 小夜灯（id=85, v0.0.7, 适用: stc8/stc16）— 18 块

### `night_lamp_count`

- 显示：获取系统时间(ms)
- 生成代码：`night_lamp_count`

### `night_lamp_init`

- 显示：小夜灯初始化
- 自动包含：#include "mylib/night_lamp.h"
- 生成代码：`include_mylib_night_lamp#include "mylib/night_lamp.h"night_lamp_init();//小夜灯初始化`

### `night_lamp_ir_callback`

- 显示：当检测到接收到红外信号时
- 语句槽：`DO`
- 自动包含：void ir_callback(){\n
- 生成代码：`DOvar_declare_ir_callbackvoid ir_callback(){}`

### `night_lamp_ir_handle`

- 显示：小夜灯红外信号检测
- 生成代码：`night_lamp_ir_handle(ir_callback);//小夜灯红外信号检测`

### `night_lamp_ir_key_clear`

- 显示：设置获取到的红外键码为
- 值输入：`NAME`
- 生成代码：`night_lamp_ir_key =`

### `night_lamp_ir_rec_flag`

- 显示：红外有信号
- 生成代码：`night_lamp_ir_rec_flag`

### `night_lamp_ir_rec_flag_clear`

- 显示：清除红外有信号标志
- 生成代码：`night_lamp_ir_rec_flag = 0;`

### `night_lamp_ircode`

- 显示：红外接收到的键码
- 生成代码：`night_lamp_ir_key`

### `night_lamp_key_code`

- 显示：键码
- 下拉 `key` 取值：1=0；2=1；3=2；4=4；5=5；6=6；7=8；8=9；9=10；*=12；0=13；#=14；↑=17；↓=25；←=20；→=22；OK=21；无按键=255

### `night_lamp_key_handle`

- 显示：小夜灯按键检测
- 生成代码：`night_lamp_key_handle(short_pressed_callback,long_pressed_callback);//小夜灯按键检测`

### `night_lamp_long_key_time_set`

- 显示：设置按键长按时间 ms
- 自动包含：#include "mylib/night_lamp.h" #define NIGHT_LAMP_KEY_LONG_TIME 
- 生成代码：`include_mylib_night_lamp#include "mylib/night_lamp.h"define_NIGHT_LAMP_KEY_LONG_TIME#define NIGHT_LAMP_KEY_LONG_TIME`

### `night_lamp_long_pressed_callback`

- 显示：当检测到按键长按时
- 语句槽：`DO`
- 自动包含：void long_pressed_callback(){\n
- 生成代码：`DOvar_declare_long_pressed_callbackvoid long_pressed_callback(){}`

### `night_lamp_rgb_show_all1`

- 显示：全部RGB写入 亮度 (0~255)
- 值输入：`light`
- 自动包含：#include "rgb.h"
- 生成代码：`include_rgb#include "rgb.h"night_lamp_rgb_show_all(,,);`

### `night_lamp_rgb_show_all2`

- 显示：全部RGB写入 (0~255) R G B
- 值输入：`R`, `G`, `B`
- 生成代码：`night_lamp_rgb_show_all(,,);`

### `night_lamp_rgb_show_color`

- 显示：第 个RGB写入 亮度 (0~255)
- 值输入：`number`, `light`
- 自动包含：#include "rgb.h"
- 生成代码：`include_rgb#include "rgb.h"rgb_show(,,,);`

### `night_lamp_rgb_show_color2`

- 显示：第 个RGB写入 (0~255) R G B
- 值输入：`num`, `R`, `G`, `B`
- 生成代码：`rgb_show(,,,);`

### `night_lamp_short_pressed_callback`

- 显示：当检测到按键短按时
- 语句槽：`DO`
- 自动包含：void short_pressed_callback(){\n
- 生成代码：`DOvar_declare_short_pressed_callbackvoid short_pressed_callback(){}`

### `night_lamp_zhupin`

- 显示：设置主板 设置工作主频
- 下拉 `zhuban` 取值：小夜灯=STC8H1K08
- 下拉 `zhupin` 取值：24M=IRC_24M
- 自动包含：#define  #define 
- 生成代码：`define_#definedefine_#defineinclude_myLib_roclock#include "myLib/roclock.h"rcclock_set_irc();`

## SSD1306（id=268, v0.0.7, 适用: stc12/stc15/stc8/stc16/stc32g/stc32g144k）— 17 块

### `ssd1306_clear`

- 显示：SSD1306清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_clear();`

### `ssd1306_color`

- 下拉 `color` 取值：亮=1；灭=0
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"pin format is invalid:0P0x`

### `ssd1306_display`

- 显示：SSD1306更新显示
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_display();`

### `ssd1306_draw_circle`

- 显示：SSD1306绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__CIRCLE#define SSD1306__CIRCLEinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__circle(,,,);`

### `ssd1306_draw_line`

- 显示：SSD1306画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_draw_line(,,,,);`

### `ssd1306_draw_pixel`

- 显示：SSD1306画点   坐标 X y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_draw_pixel(,,);`

### `ssd1306_draw_rectangle`

- 显示：SSD1306绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__RECTANGLE#define SSD1306__RECTANGLEinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__rectangle(,,,,);`

### `ssd1306_draw_round_rect`

- 显示：SSD1306绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__ROUND_RECT#define SSD1306__ROUND_RECTinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__round_rect(,,,,,);`

### `ssd1306_draw_triangel`

- 显示：SSD1306绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__TRIANGEL#define SSD1306__TRIANGELinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__triangle(,,,,,,);`

### `ssd1306_i2c_pin`

- 生成代码：`undefinedstc32g144k`

### `ssd1306_init`

- 显示：SSD1306初始化 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SDA 
- setup 注入：EAXFR = 1;//GPIO.h extended register access\n
- 生成代码：`undefinedstc32g144k5pin is not supported by STC32G144K GPIO.h:GPIO_PSCLSDAdefine_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SCL_OUT#define SO`

### `ssd1306_show_char`

- 显示：SSD1306显示字符 坐标X Y 字体大小 状态
- 值输入：`chr`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #include "myLib/SSD1306.h"
- 生成代码：`include_ASC2_#define ASC2_include_ssd1306#include "myLib/SSD1306.h"ssd1306_show_char(,,,,);`

### `ssd1306_show_float`

- 显示：SSD1306显示小数 精度 坐标X Y 字体大小 状态
- 值输入：`num`, `precision`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1306_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1306_SHOW_NUM#define SSD1306_SHOW_NUMinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_float(,,,,,);`

### `ssd1306_show_font`

- 显示：SSD1306显示汉字 坐标X Y 状态  字体大小
- 值输入：`font`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define SSD1306_SHOW_FONT #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306_SHOW_FONT#define SSD1306_SHOW_FONTinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_font(,,,);`

### `ssd1306_show_num`

- 显示：SSD1306显示数字 坐标X Y 字体大小 状态
- 值输入：`num`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1306_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1306_SHOW_NUM#define SSD1306_SHOW_NUMinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_num(,,,,);`

### `ssd1306_show_picture`

- 显示：SSD1306显示图片X Y 长度 宽度 从
- 值输入：`x1`, `y1`, `x2`, `y2`
- 自动包含：#define SSD1306_DRAW_IMG #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306_DRAW_IMG#define SSD1306_DRAW_IMGinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_picture(,,,,);`

### `ssd1306_show_string`

- 显示：SSD1306显示字符串 坐标X Y 字体大小 状态
- 值输入：`str`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_
- 生成代码：`include_ASC2_#define ASC2_ssd1306_show_string(,,,,);`

## OLED12864（id=71, v0.0.6, 适用: stc12/stc15/stc8/stc16/stc32g）— 15 块

### `oled12864_bmp`


### `oled12864_clear`

- 显示：OLED清屏
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_clear();//OLED清屏`

### `oled12864_display`

- 显示：OLED更新显示
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_display();//OLED更新显示`

### `oled12864_display_off`

- 显示：OLED关闭显示
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_display_off();//OLED关闭显示`

### `oled12864_display_on`

- 显示：OLED开启显示
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_display_on();//OLED开启显示`

### `oled12864_init`

- 显示：OLED初始化 SCL SDA 设备地址
- 值输入：`SCL`, `SDA`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`0x3Cdefine_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SD`

### `oled12864_show_bmp`

- 显示：OLED显示图片 起始坐标X Y 长度 宽度
- 值输入：`bmp`, `x0`, `y0`, `x1`, `y1`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_bmp(,,,,);`

### `oled12864_show_char`

- 显示：OLED显示字符 坐标X Y
- 值输入：`char`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_char(,,);`

### `oled12864_show_circle`

- 显示：OLED 圆心坐标X0 Y0 半径
- 值输入：`x0`, `y0`, `r`
- 下拉 `FILL` 取值：绘制圆形=0；填充圆形=1
- 下拉 `PIXEL` 取值：亮=1；灭=0
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_circle(,,,,);`

### `oled12864_show_float`

- 显示：OLED显示小数 精度 坐标X Y
- 值输入：`num`, `precision`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_float(,,,);`

### `oled12864_show_font`

- 显示：OLED显示汉字 坐标X Y 字体大小
- 值输入：`string`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_font(,,);`

### `oled12864_show_line`

- 显示：OLED 坐标X0 Y0 坐标X1 Y1
- 值输入：`x0`, `y0`, `x1`, `y1`
- 下拉 `NAME` 取值：绘制线段=d_show_line；绘制矩形框=d_show_rectangle；填充矩形=d_fill_rectangle
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"ole(,,,,);`

### `oled12864_show_num`

- 显示：OLED显示数字 坐标X Y
- 值输入：`num`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_num(,,);`

### `oled12864_show_string`

- 显示：OLED显示字符串 坐标X Y
- 值输入：`string`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_string(,,);`

### `oled12864_show_triangel`

- 显示：OLED 坐标X0 Y0 坐标X1 Y1 坐标X2
- 值输入：`x0`, `y0`, `x1`, `y1`, `x2`, `y2`
- 下拉 `NAME` 取值：绘制三角形=d_show_triangel；填充三角形=d_fill_triangel
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"ole(,,,,,,);`

## OLED12864补全图形部分（id=140, v0.0.4, 适用: c51/stc12/stc15/stc8/stc16）— 15 块

### `oled12864_bmp`


### `oled12864_clear`

- 显示：OLED清屏
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_clear();//OLED清屏`

### `oled12864_display`

- 显示：OLED更新显示
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_display();//OLED更新显示`

### `oled12864_display_off`

- 显示：OLED关闭显示
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_display_off();//OLED关闭显示`

### `oled12864_display_on`

- 显示：OLED开启显示
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_display_on();//OLED开启显示`

### `oled12864_init`

- 显示：OLED初始化 SCL SDA 设备地址
- 值输入：`SCL`, `SDA`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`0x3Cdefine_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SD`

### `oled12864_show_bmp`

- 显示：OLED显示图片 坐标X0 Y0 坐标X1 Y1
- 值输入：`bmp`, `x0`, `y0`, `x1`, `y1`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_bmp(,,,,);`

### `oled12864_show_char`

- 显示：OLED显示字符 坐标X Y
- 值输入：`char`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_char(,,);`

### `oled12864_show_circle`

- 显示：OLED 圆心坐标X0 Y0 半径
- 值输入：`x0`, `y0`, `r`
- 下拉 `FILL` 取值：绘制圆形=0；填充圆形=1
- 下拉 `PIXEL` 取值：亮=1；灭=0
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_circle(,,,,);`

### `oled12864_show_float`

- 显示：OLED显示小数 精度 坐标X Y
- 值输入：`num`, `precision`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_float(,,,);`

### `oled12864_show_font`

- 显示：OLED显示汉字 坐标X Y 字体大小
- 值输入：`string`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_font(,,);`

### `oled12864_show_line`

- 显示：OLED 坐标X0 Y0 坐标X1 Y1
- 值输入：`x0`, `y0`, `x1`, `y1`
- 下拉 `NAME` 取值：绘制线段=d_show_line；绘制矩形框=d_show_rectangle；填充矩形=d_fill_rectangle
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"ole(,,,,);`

### `oled12864_show_num`

- 显示：OLED显示数字 坐标X Y
- 值输入：`num`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_num(,,);`

### `oled12864_show_string`

- 显示：OLED显示字符串 坐标X Y
- 值输入：`string`, `x`, `y`
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"oled_show_string(,,);`

### `oled12864_show_triangel`

- 显示：OLED 坐标X0 Y0 坐标X1 Y1 坐标X2
- 值输入：`x0`, `y0`, `x1`, `y1`, `x2`, `y2`
- 下拉 `NAME` 取值：绘制三角形=d_show_triangel；填充三角形=d_fill_triangel
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#include "mylib/oled12864.h"
- 生成代码：`include_oled12864#include "mylib/oled12864.h"ole(,,,,,,);`

## ST7789（id=357, v0.0.5, 适用: stc8/stc16/stc32g）— 19 块

### `st7789_clear`

- 显示：ST7789彩屏清屏并设置背景颜色
- 值输入：`color`
- 生成代码：`ST7789_clear();`

### `st7789_color`

- 下拉 `color` 取值：白色=ST7789_WHITE；黑色=ST7789_BLACK；蓝色=ST7789_BLUE；淡紫色=ST7789_BRED；青蓝色=ST7789_GBLUE；红色=ST7789_RED；洋红色=ST7789_MAGENTA；绿色=ST7789_GREEN；青色=ST7789_CYAN；黄色=ST7789_YELLOW；棕色=ST7789_BROWN；棕红色=ST7789_BRRED；灰色=ST7789_GRAY；深蓝色=ST7789_DARKBLUE；浅蓝色=ST7789_LIGHTBLUE；灰蓝色=ST7789_GRAYBLUE；浅绿色=ST7789_LIGHTGREEN；浅灰色=ST7789_LGRAY；浅灰蓝色=ST7789_LGRAYBLUE；浅棕蓝色=ST7789_LBBLUE

### `st7789_color_block`

- 生成代码：`0x`

### `st7789_color_mode`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1
- 自动包含：#define	ST7789_RGB_ORDER	
- 生成代码：`include_st7789_color_mode#define	ST7789_RGB_ORDER`

### `st7789_direction`

- 显示：ST7789彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 生成代码：`ST7789_direction();`

### `st7789_draw_circle`

- 显示：ST7789彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__CIRCLE#defineST7789__CIRCLEinclude_st7789#include "myLib/ST7789.h"ST7789__circle(,,,);`

### `st7789_draw_img16`

- 显示：彩屏显示图片X Y 图片宽度 高度 从
- 值输入：`x`, `y`, `w`, `h`
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789_DRAW_IMG#defineST7789_DRAW_IMGinclude_st7789#include "myLib/ST7789.h"ST7789_draw_img16(,,,,);`

### `st7789_draw_line`

- 显示：ST7789彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 生成代码：`ST7789_draw_line(,,,,);`

### `st7789_draw_point`

- 显示：ST7789彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 生成代码：`ST7789_draw_point(,,);`

### `st7789_draw_rectangle`

- 显示：ST7789彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__RECTANGLE#defineST7789__RECTANGLEinclude_st7789#include "myLib/ST7789.h"ST7789__rectangle(,,,,);`

### `st7789_draw_round_rect`

- 显示：ST7789彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x1`, `y1`, `x2`, `y2`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__RECT#defineST7789__ROUND_RECTinclude_st7789#include "myLib/ST7789.h"ST7789__round_rect(,,,,,);`

### `st7789_draw_triangel`

- 显示：ST7789彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__TRIANGEL#defineST7789__TRIANGELinclude_st7789#include "myLib/ST7789.h"ST7789__triangel(,,,,,,);`

### `st7789_init`

- 显示：ST7789彩屏初始化 分辨率 DataPortH RESET CS RS
- 值输入：`DATAPORTH`, `RESET`, `CS`, `RS`, `WR`, `RD`
- 下拉 `mode` 取值：普通IO模式=0；LCM模式=1
- 下拉 `resolution` 取值：240*320=240%320
- 自动包含：#define  #define 
- 生成代码：`define_#definedefine_#definedefine_ST7789_DATAPORTH_IN#define ST7789_DATAPORTH_IN {M1=0xff;M0=0x00;} //高阻输入define_ST7789_DATAPORTH_OUT#define ST7789_DATAPORTH_OUT {M1=0x00;M0=0xff;`

### `st7789_set_windows`

- 显示：ST7789彩屏设置窗口位置 X1 Y1 X2 Y2
- 值输入：`x1`, `y1`, `x2`, `y2`
- 生成代码：`ST7789_set_windows(,,,);`

### `st7789_show_char`

- 显示：彩屏显示字符 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`char`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_char(,,,,,,);`

### `st7789_show_float`

- 显示：彩屏显示小数 精度（1~4） 坐标X Y 字体颜色 背景颜色
- 值输入：`num`, `pre`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #define 
- 生成代码：`define_ST7789_SHOW_NUM#defineST7789_SHOW_NUMdefine_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_float(,,,,,,,);`

### `st7789_show_num`

- 显示：彩屏显示数字 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`num`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #define 
- 生成代码：`define_ST7789_SHOW_NUM#defineST7789_SHOW_NUMdefine_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_num(,,,,,,);`

### `st7789_show_string`

- 显示：彩屏显示字符串 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`string`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_string(,,,,,,);`

### `st7789_showfont`

- 显示：ST7789彩屏显示汉字 坐标X Y 字体颜色 背景颜色  字体大小
- 值输入：`font`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789_SHOW_FONT#defineST7789_SHOW_FONTinclude_st7789#include "myLib/ST7789.h"ST7789_show_font(,,,,,);`

## TM1637（id=64, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 8 块

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm1637_clear`

- 显示：TM1637清除
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_clear();//TM1637清除`

### `tm1637_displaybit`

- 显示：TM1637第 位显示 小数点
- 值输入：`digit`, `bit`, `dot`
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_displayBit(,,);`

### `tm1637_displaynum`

- 显示：TM1637显示数字
- 值输入：`num`
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_displayNum();`

### `tm1637_displaytime`

- 显示：TM1637显示 时 分 冒号
- 值输入：`m`, `s`, `point`
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_displayTime(,,);//显示时间`

### `tm1637_init`

- 显示：TM1637初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define TM1637_SCL  #define TM1637_SCL_OUT {
- 生成代码：`define_TM1637_SCL#define TM1637_SCLdefine_TM1637_SCL_OUT#define TM1637_SCL_OUT {M1&=~M0/=;}//推挽输出define_TM1637_SDA#define TM1637_SDAdefine_TM1637_SDA_IN#define TM1637_SDA_IN {M1/=M`

## NRF24L01（id=106, v0.0.5, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 9 块

### `nrf24l01_radio_init`

- 显示：NRF24L01初始化 CE CSN IRQ SCK MISO MOSI
- 值输入：`CE`, `CSN`, `IRQ`, `SCK`, `MISO`, `MOSI`
- 自动包含：#define SOFTSPI_SCK_PIN   #define SOFTSPI_SCK_MODE {
- 生成代码：`define_SOFTSPI_SCK_PIN#define SOFTSPI_SCK_PINdefine_SOFTSPI_SCK_MODE#define SOFTSPI_SCK_MODE {M1&=~M0&=~;}//双向IO口define_SOFTSPI_MISO_PIN#define SOFTSPI_MISO_PINdefine_SOFTSPI_MISO_`

### `nrf24l01_radio_rx_add`

- 显示：设置无线接收地址
- 值输入：`add`, `add1`, `add2`, `add3`, `add4`
- 自动包含：#include "mylib/nrf24l01.h" uint8 nrf24l01_rx_add[5];\n
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"var_declare_nrf24l01_rx_adduint8 nrf24l01_rx_add[5];nrf24l01_rx_add[0]=;nrf24l01_rx_add[1]=;nrf24l01_rx_add[2]=;nrf24l01_rx_add[3]=;nrf24`

### `nrf24l01_radio_rx_ch`

- 显示：设置无线接收通道
- 值输入：`channal`
- 自动包含：#include "mylib/nrf24l01.h"
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"nrf24l01_radio_rx_ch();//设置无线接收通道`

### `nrf24l01_radio_rx_nbyte`

- 显示：无线通讯有数据接收到
- 自动包含：#include "mylib/nrf24l01.h"
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"nrf24l01_radio_rx_nbyte()/*接收到数据返回1*/`

### `nrf24l01_radio_rx_setup`

- 显示：配置无线接收
- 自动包含：#include "mylib/nrf24l01.h"
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"nrf24l01_radio_rx_setup();//配置无线接收`

### `nrf24l01_radio_tx_add`

- 显示：设置无线发送地址
- 值输入：`add`, `add1`, `add2`, `add3`, `add4`
- 自动包含：#include "mylib/nrf24l01.h" uint8 nrf24l01_tx_add[5];\n
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"var_declare_nrf24l01_tx_adduint8 nrf24l01_tx_add[5];nrf24l01_tx_add[0]=;nrf24l01_tx_add[1]=;nrf24l01_tx_add[2]=;nrf24l01_tx_add[3]=;nrf24`

### `nrf24l01_radio_tx_ch`

- 显示：设置无线发送通道
- 值输入：`channal`
- 自动包含：#include "mylib/nrf24l01.h"
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"nrf24l01_radio_tx_ch();//设置无线发送通道`

### `nrf24l01_radio_tx_nbyte`

- 显示：无线发送数组
- 自动包含：#include "mylib/nrf24l01.h"
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"nrf24l01_radio_tx_nbyte();//无线发送数组`

### `nrf24l01_radio_tx_setup`

- 显示：配置无线发送
- 自动包含：#include "mylib/nrf24l01.h"
- 生成代码：`include_nrf24l01#include "mylib/nrf24l01.h"nrf24l01_radio_tx_setup();//配置无线发送`

## 1602液晶屏（id=102, v0.0.5, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 6 块

### `liquidcrysta_clear`

- 显示：1602液晶屏清除
- 生成代码：`liquidcrysta_clear();//液晶屏清除`

### `liquidcrysta_init`

- 显示：1602液晶屏初始化 SCL SDA 设备地址
- 值输入：`SCL`, `SDA`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `liquidcrysta_show_char`

- 显示：1602液晶屏显示字符 坐标X Y
- 值输入：`char`, `x`, `y`
- 自动包含：#include "mylib/liquidcrysta.h"
- 生成代码：`include_liquidcrysta#include "mylib/liquidcrysta.h"liquidcrysta_show_char(,,);`

### `liquidcrysta_show_float`

- 显示：1602液晶屏显示小数 精度 坐标X Y
- 值输入：`num`, `precision`, `x`, `y`
- 自动包含：#include "mylib/liquidcrysta.h"
- 生成代码：`include_liquidcrysta#include "mylib/liquidcrysta.h"liquidcrysta_show_float(,,,);`

### `liquidcrysta_show_num`

- 显示：1602液晶屏显示数字 坐标X Y
- 值输入：`num`, `x`, `y`
- 自动包含：#include "mylib/liquidcrysta.h"
- 生成代码：`include_liquidcrysta#include "mylib/liquidcrysta.h"liquidcrysta_show_num(,,);`

### `liquidcrysta_show_string`

- 显示：1602液晶屏显示字符串 坐标X Y
- 值输入：`string`, `x`, `y`
- 自动包含：#include "mylib/liquidcrysta.h"
- 生成代码：`include_liquidcrysta#include "mylib/liquidcrysta.h"liquidcrysta_show_string(,,);`

## STC8A_PWM（id=136, v0.0.1, 适用: stc8）— 4 块

### `pwm15_duty`

- 显示：15位增强型PWM占空比设置 设置引脚 占空比
- 值输入：`duty`
- 下拉 `pwm_ch` 取值：PWM0_P20=PWM0_P20；PWM0_P10=PWM0_P10；PWM0_P60=PWM0_P60；PWM1_P21=PWM1_P21；PWM1_P11=PWM1_P11；PWM1_P61=PWM1_P61；PWM2_P22=PWM2_P22；PWM2_P12=PWM2_P12；PWM2_P62=PWM2_P62；PWM3_P23=PWM3_P23；PWM3_P13=PWM3_P13；PWM3_P63=PWM3_P63；PWM4_P24=PWM4_P24；PWM4_P14=PWM4_P14；PWM4_P64=PWM4_P64；PWM5_P25=PWM5_P25；PWM5_P15=PWM5_P15；PWM5_P65=PWM5_P65；PWM6_P26=PWM6_P26；PWM6_P16=PWM6_P16；PWM6_P66=PWM6_P66；PWM7_P27=PWM7_P27；PWM7_P17=PWM7_P17；PWM7_P67=PWM7_P67
- 自动包含：#include "mylib/STC8A_PWM_15BIT.h"
- 生成代码：`include_STC8A_PWM_15BIT#include "mylib/STC8A_PWM_15BIT.h"pwm15_duty(,);`

### `pwm15_duty_max`

- 显示：15位增强型PWM 最大占空比
- 值输入：`duty_max`
- 自动包含：#include "mylib/STC8A_PWM_15BIT.h" #define PWM15_DUTY_MAX 
- 生成代码：`include_STC8A_PWM_15BIT#include "mylib/STC8A_PWM_15BIT.h"include_PWM15_DUTY_MAX#define PWM15_DUTY_MAX`

### `pwm15_freq`

- 显示：15位增强型PWM频率设置
- 值输入：`freq`
- 自动包含：#include "mylib/STC8A_PWM_15BIT.h"
- 生成代码：`include_STC8A_PWM_15BIT#include "mylib/STC8A_PWM_15BIT.h"pwm15_freq();`

### `pwm15_init`

- 显示：15位增强型PWM 初始化 设置引脚 频率 占空比
- 值输入：`freq`, `duty`
- 下拉 `pwm_ch` 取值：PWM0_P20=PWM0_P20；PWM0_P10=PWM0_P10；PWM0_P60=PWM0_P60；PWM1_P21=PWM1_P21；PWM1_P11=PWM1_P11；PWM1_P61=PWM1_P61；PWM2_P22=PWM2_P22；PWM2_P12=PWM2_P12；PWM2_P62=PWM2_P62；PWM3_P23=PWM3_P23；PWM3_P13=PWM3_P13；PWM3_P63=PWM3_P63；PWM4_P24=PWM4_P24；PWM4_P14=PWM4_P14；PWM4_P64=PWM4_P64；PWM5_P25=PWM5_P25；PWM5_P15=PWM5_P15；PWM5_P65=PWM5_P65；PWM6_P26=PWM6_P26；PWM6_P16=PWM6_P16；PWM6_P66=PWM6_P66；PWM7_P27=PWM7_P27；PWM7_P17=PWM7_P17；PWM7_P67=PWM7_P67
- 自动包含：#include "mylib/STC8A_PWM_15BIT.h" #define PWM15_DUTY_MAX 1000
- 生成代码：`include_STC8A_PWM_15BIT#include "mylib/STC8A_PWM_15BIT.h"include_PWM15_DUTY_MAXinclude_PWM15_DUTY_MAX#define PWM15_DUTY_MAX 1000pwm15_init(,,);`

## AT24CXX（id=108, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 5 块

### `at24cxx_init`

- 显示：AT24CXX初始化 SCL SDA 设备地址 类型
- 值输入：`SCL`, `SDA`, `ADDR`
- 下拉 `type` 取值：AT24C02=AT24C02；AT24C01=AT24C01；AT24C04=AT24C04；AT24C08=AT24C08；AT24C16=AT24C16；AT24C32=AT24C32；AT24C64=AT24C64；AT24C128=AT24C128；AT24C256=AT24C256
- 自动包含：#define EE_TYPE  #define AT24CXX_ADDR 
- 生成代码：`include_at24cxx_type#define EE_TYPEinclude_at24cxx_addr#define AT24CXX_ADDRdefine_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出defin`

### `at24cxx_read`

- 显示：AT24CXX读数据 地址 长度 到
- 值输入：`addr`, `length`
- 自动包含：#include "mylib/at24cxx.h"
- 生成代码：`include_at24cxx#include "mylib/at24cxx.h"at24cxx_read(,,);`

### `at24cxx_read_one_byte`

- 显示：AT24CXX读数据 地址
- 值输入：`addr`
- 自动包含：#include "mylib/at24cxx.h"
- 生成代码：`include_at24cxx#include "mylib/at24cxx.h"at24cxx_read_one_byte()`

### `at24cxx_write`

- 显示：AT24CXX写数据 地址 长度 从
- 值输入：`addr`, `length`
- 自动包含：#include "mylib/at24cxx.h"
- 生成代码：`include_at24cxx#include "mylib/at24cxx.h"at24cxx_write(,,);`

### `at24cxx_write_one_byte`

- 显示：AT24CXX写数据 地址 数据
- 值输入：`addr`, `data`
- 自动包含：#include "mylib/at24cxx.h"
- 生成代码：`include_at24cxx#include "mylib/at24cxx.h"at24cxx_write_one_byte(,);`

## TM1650（id=19, v0.0.4, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 11 块

### `TM1650_Init`


### `TM1650_clear`


### `TM1650_display`


### `TM1650_displayBit`


### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm1650_clear`

- 显示：TM1650清除
- 自动包含：#include "mylib/TM1650.h"
- 生成代码：`include_TM1650#include "mylib/TM1650.h"TM1650_clear();//TM1650清除TM1650_display`

### `tm1650_display`

- 显示：TM1650显示
- 值输入：`num`
- 下拉 `state` 取值：整数=Num；小数=Float
- 自动包含：#include "mylib/TM1650.h"
- 生成代码：`include_TM1650#include "mylib/TM1650.h"TM1650_display();TM1650_displayBit`

### `tm1650_displaybit`

- 显示：TM1650第 位显示 小数点
- 值输入：`digit`, `bit`, `dot`
- 自动包含：#include "mylib/TM1650.h"
- 生成代码：`include_TM1650#include "mylib/TM1650.h"TM1650_displayBit(,,);`

### `tm1650_init`

- 显示：TM1650初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

## 长短按键状态（id=90, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16）— 6 块

### `bluekey_count`

- 显示：按键计时
- 生成代码：`bluekey_count();`

### `bluekey_init`

- 显示：按键初始化 引脚 时间 ms  按下电平状态
- 值输入：`ioinput`, `arg1`
- 下拉 `STATUS` 取值：低=0；高=1
- 自动包含：#define BLUE_KEY_PIN  #define BLUE_KEY_MODE {
- 生成代码：`define_BLUE_KEY_PIN#define BLUE_KEY_PINdefine_BLUE_KEY_MODE#define BLUE_KEY_MODE {M1/=M0&=~;}//高阻输入IO口define_BLUE_KEY_LONG_TIME#define BLUE_KEY_LONG_TIMEdefine_BLUE_KEY_PRESSED_STA`

### `bluekey_scan`

- 显示：按键扫描
- 生成代码：`bluekey_scan();`

### `bluekey_type`

- 显示：读取按键类型
- 生成代码：`bluekey_type`

### `bluekey_type_def`

- 显示：按键类型
- 下拉 `state` 取值：无=BLUE_KEY_NO_PRESSED；短按=BLUE_KEY_SHORT_PRESSED；长按=BLUE_KEY_LONG_PRESSED

### `bluekey_type_set`

- 显示：设置按键 类型为
- 值输入：`ARG1`
- 生成代码：`bluekey_type=`

## ST7735S（id=299, v0.0.6, 适用: stc8/stc16/stc32g）— 22 块

### `st7735_backlight`

- 显示：彩屏背光控制引脚输出
- 下拉 `bright` 取值：低电平=0；高电平=1
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"st7735s_backlight();`

### `st7735_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"st7735s_clear();`

### `st7735_color`

- 下拉 `color` 取值：白色=ST7735S_LCD_WHITE；黑色=ST7735S_LCD_BLACK；蓝色=ST7735S_LCD_BLUE；淡紫色=ST7735S_LCD_BRED；青蓝色=ST7735S_LCD_GBLUE；红色=ST7735S_LCD_RED；洋红色=ST7735S_LCD_MAGENTA；绿色=ST7735S_LCD_GREEN；青色=ST7735S_LCD_CYAN；黄色=ST7735S_LCD_YELLOW；棕色=ST7735S_LCD_BROWN；棕红色=ST7735S_LCD_BRRED；灰色=ST7735S_LCD_GRAY；深蓝色=ST7735S_LCD_DARKBLUE；浅蓝色=ST7735S_LCD_LIGHTBLUE；灰蓝色=ST7735S_LCD_GRAYBLUE；浅绿色=ST7735S_LCD_LIGHTGREEN；浅灰色=ST7735S_LCD_LGRAY；浅灰蓝色=ST7735S_LCD_LGRAYBLUE；浅棕蓝色=ST7735S_LCD_LBBLUE
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"`

### `st7735_color_block`

- 生成代码：`0x`

### `st7735_color_mode`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1
- 自动包含：#define	ST7735S_RGB_BGR_ORDER	 #include "myLib/st7735s.h"
- 生成代码：`include_st7735s_color_mode#define	ST7735S_RGB_BGR_ORDERinclude_st7735s#include "myLib/st7735s.h"`

### `st7735_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define ST7735S_ #include "myLib/st7735s.h"
- 生成代码：`include_st7735s__CIRCLE#define ST7735S__CIRCLEinclude_st7735s#include "myLib/st7735s.h"st7735s__circle(,,,);`

### `st7735_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"st7735s_draw_line(,,,,);`

### `st7735_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"st7735s_draw_point(,,);`

### `st7735_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define ST7735S_ #include "myLib/st7735s.h"
- 生成代码：`include_st7735s__RECTANGLE#define ST7735S__RECTANGLEinclude_st7735s#include "myLib/st7735s.h"st7735s__rectangle(,,,,);`

### `st7735_hardspi_init`

- 显示：彩屏初始化（硬件SPI） 分辨率 CS DC RST BL
- 值输入：`CS`, `DC`, `RST`, `BL`
- 下拉 `resolution` 取值：128*128=128,128；128*160=128,160；80*160=80,160
- 自动包含：#define  #define ST7735S_CS_OUTPUT {
- 生成代码：`define_ST7735S_CS_PIN#defineST7735S_CS_PIN0x00xdefine_ST7735S_CS_OUTPUT#define ST7735S_CS_OUTPUT {M1&=~M0/=;} //推挽输出define_ST7735S_DC_PIN#defineST7735S_DC_PIN0x00xdefine_ST7735S_DC`

### `st7735_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define ST7735S_ #include "myLib/st7735s.h"
- 生成代码：`include_st7735s__ROUND_RECT#define ST7735S__ROUND_RECTinclude_st7735s#include "myLib/st7735s.h"st7735s__round_rect(,,,,,);`

### `st7735_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"st7735s_set_direction();`

### `st7735_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"st7735s_set_cursor(,);`

### `st7735_showchar`

- 显示：彩屏显示字符 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`char`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #include "myLib/st7735s.h"
- 生成代码：`include_ASC2_#define ASC2_include_st7735s#include "myLib/st7735s.h"st7735s_show_char(,,,,,,);`

### `st7735_showfloat`

- 显示：彩屏显示小数 精度（1~4） 坐标X Y 字体颜色 背景颜色
- 值输入：`num`, `pre`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #define ST7735S_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_st7735s_SHOW_NUM#define ST7735S_SHOW_NUMinclude_st7735s#include "myLib/st7735s.h"st7735s_show_float(,,,,,,,);`

### `st7735_showfont`

- 显示：彩屏显示汉字 坐标X Y 字体颜色 背景颜色  字体大小
- 值输入：`font`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ST7735S_SHOW_FONT #include "myLib/st7735s.h"
- 生成代码：`include_st7735s_SHOW_FONT#define ST7735S_SHOW_FONTinclude_st7735s#include "myLib/st7735s.h"st7735s_show_font(,,,,,);`

### `st7735_shownum`

- 显示：彩屏显示数字 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`num`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #define ST7735S_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_st7735s_SHOW_NUM#define ST7735S_SHOW_NUMinclude_st7735s#include "myLib/st7735s.h"st7735s_show_num(,,,,,,);`

### `st7735_showpicture`

- 显示：彩屏显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#define ST7735S_DRAW_IMG #include "myLib/st7735s.h"
- 生成代码：`include_st7735s_DRAW_IMG#define ST7735S_DRAW_IMGinclude_st7735s#include "myLib/st7735s.h"st7735s_show_picture(,,,,);`

### `st7735_showstring`

- 显示：彩屏显示字符串 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`string`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #include "myLib/st7735s.h"
- 生成代码：`include_ASC2_#define ASC2_include_st7735s#include "myLib/st7735s.h"st7735s_show_string(,,,,,,);`

### `st7735_soft_init`

- 显示：彩屏初始化（模拟SPI） 分辨率 CS DC RST SDA
- 值输入：`CS`, `DC`, `RST`, `SDA`, `SCL`, `BL`
- 下拉 `resolution` 取值：128*128=128,128；128*160=128,160；80*160=80,160
- 自动包含：#define  #define 
- 生成代码：`define_ST7735S_SPI_MODE 0 __使用软件SPI#defineST7735S_SPI_MODE 0 //使用软件SPIdefine_ST7735S_CS_PIN#defineST7735S_CS_PIN0x00xdefine_ST7735S_CS_OUTPUT#define ST7735S_CS_OUTPUT {M1&=~M0/=;} `

### `st7735_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define ST7735S_ #include "myLib/st7735s.h"
- 生成代码：`include_st7735s__TRIANGEL#define ST7735S__TRIANGELinclude_st7735s#include "myLib/st7735s.h"st7735s__triangle(,,,,,,);`

### `st7735s_set_actual_addr`

- 显示：彩屏设置不显示区域宽度 X0 Y0 X1 Y1
- 值输入：`x0`, `y0`, `x1`, `y1`
- 自动包含：#include "myLib/st7735s.h"
- 生成代码：`include_st7735s#include "myLib/st7735s.h"st7735s_set_actual_addr(,,,);`

## DHTXX（id=107, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 2 块

### `dhtxx_init`

- 显示：DHTXX初始化类型 在
- 值输入：`ioinput`
- 下拉 `type` 取值：DHT11=DHT11；DHT21=DHT21；DHT22=DHT22
- 自动包含：#define DHTXX_DQ  #define DHTXX_DQ_MODE {
- 生成代码：`define_DHTXX_DQ#define DHTXX_DQdefine_DHTXX_DQ_MODE#define DHTXX_DQ_MODE {M1&=~M0&=~;}//双向IO口define_DHTXX_STYPE#define DHTXX_STYPE//通过宏定义修改DHTxx的器件类型include_dhtxx#include "mylib/dh`

### `dhtxx_read`

- 显示：DHTXX读取
- 下拉 `state` 取值：温度=temp；湿度=humidity
- 自动包含：#include "mylib/dhtxx.h"
- 生成代码：`include_dhtxx#include "mylib/dhtxx.h"dhtxx_read_()`

## NTC值查表均值计算库（id=377, v0.06, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 4 块

### `biao_ming`


### `chabiao_lvbo`

- 显示：输入值 滑动滤波 级 限幅 通道
- 值输入：`zuming`
- 自动包含：#include "mylib/chabiao_chazhi.h" lvbo_HC xdata CHABIAO_HC
- 生成代码：`include_CHABIAO_CZ#include "mylib/chabiao_chazhi.h"definit_chabiao_lvbo_HC xdata CHABIAO_HC= {0,0,0}; //声明A1通道全局结构体缓存define_cb_lb#definecb_lbchabiao_lvbo(,,,&CHABIAO_HC)`

### `chabiao_temp`

- 显示：NTC值查表计算 输入值 表数组名
- 值输入：`zhi`, `mingz`
- 自动包含：#include "mylib/chabiao_chazhi.h" #define 
- 生成代码：`include_CHABIAO_CZ#include "mylib/chabiao_chazhi.h"define_cb_js#definecb_jschabiao_chazhi(,,sizeof/ sizeof[0])`

### `chabiao_tybiao`

- 显示：阻值表 [][2]={ };
- 生成代码：`include_[][2]={};`

## HC595输出扩展库（id=143, v0.0.4, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 5 块

### `hc595_fashuzu`

- 显示：HC595发送数组 数组长度
- 值输入：`NAME`
- 自动包含：#define 
- 生成代码：`define_H595_fz#defineH595_fzWEI595_send_multi_byte(,); //: 595发送数组.`

### `hc595_int`

- 显示：HC595_初始化 集联 个 SDA RCK SCK
- 值输入：`NAME`, `SDA`, `RCK`, `SCK`
- 自动包含：#define WEI595_DS  #define WEI595_DS_MODE {
- 生成代码：`define_SOFTIIC_SDA#define WEI595_DSdefine_SOFTIIC_SDA_OUT#define WEI595_DS_MODE {M1&=~M0/=;}//推挽输出define_SOFTIIC_RCK#define WEI595_STCPdefine_SOFTIIC_RCK_OUT#define WEI595_STCP_MOD`

### `hc595_read`

- 显示：HC595清零所有端口
- 自动包含：#define 
- 生成代码：`define_H595_qc#defineH595_qcWEI595_disable();               //595输出禁止，端口清空`

### `hc595_zhidingshu`

- 显示：HC595发送 到集联端口
- 值输入：`ZHI`, `DUAN`
- 自动包含：#define 
- 生成代码：`define_H595_fd#defineH595_fdWEI595_send_zdbyte(,); //595发送指定端口8位数据.`

### `hc595_zhidingwei`

- 显示：HC595级联 第 端口 位发送 0为低电平，1为高电平
- 值输入：`DUAN`, `WEI`, `BIT`
- 自动包含：#define 
- 生成代码：`define_H595_fw#defineH595_fwWEI595_send_zwbyte(,,); //595发送指定端口指定1位数据.`

## 按键状态（id=332, v0.0.3, 适用: c51/stc12/stc15/stc8/stc32g）— 2 块

### `key_x_jisuan`

- 显示：按键定时器1MS中断扫描 按键单击执行 按键双击执行 按键三击执行 按键长按执行 长按松开执行
- 值输入：`kd`
- 语句槽：`danji`, `shuangji`, `sanji`, `changan`, `changankai`
- 自动包含：#include "mylib/stc_Key.h"//声明库头文件 xdata key key_
- 生成代码：`danjishuangjisanjichanganchangankaiinclude_key#include "mylib/stc_Key.h"//声明库头文件key_DM1/=M0&=~;//高阻输入var_declare_xdata key key_xdata key key_switch (Key_Scan(&key_,)) {case 1:break`

### `key_x_shezhi`

- 显示：按键初始设置 消抖 MS;双击 MS; 长按回报 默认1MS时，参数是设置好的没有特殊需求（可以不要这条指令）。
- 自动包含：#define Key_Delay_Time  #define Key_Double_Time 
- 生成代码：`defineKEY_COUNT_DESHAKING#define Key_Delay_Time//按键消抖时间MSdefineKEY_COUNT_DUAL#define Key_Double_Time//双击按键判断时间MSdefineKEY_LONG_REPEAT#define Key_Long_Time//长按按键时响应的时间间隔MS`

## 工作频率设置（id=264, v0.0.2, 适用: stc8/stc32g）— 1 块

### `stc32g_set_irc`

- 显示：设置工作主频    PLL  1~256 分频
- 下拉 `hz` 取值：内部_22M_1184=IRC_22M_1184；内部_24M=IRC_24M；内部_27M=IRC_27M；内部_30M=IRC_30M；内部_33M_1776=IRC_33M_1776；内部_35M=IRC_35M；内部_36M_864=IRC_36M_864；内部_40M=IRC_40M；内部_44M_2368=IRC_44M_2368；内部_48M=IRC_48M；外部晶振_11M_0592=X_11M_0592；外部晶振_12M=X_12M；外部晶振_24M=X_24M；外部晶振32K=X_32K；内部_32K=IRC_32K
- 下拉 `pll` 取值：无=PLL_NO；96M=PLL_96M；144M=PLL_144M
- 自动包含：#include " #define 
- 生成代码：`include_#include ""define_#defineIRC_24MIRC_27MIRC_30MIRC_33M_1776IRC_35MIRC_36M_864IRC_40MIRC_44M_2368X_11M_0592IRC_48MX_12MX_24Mdefine_#definePLL_NOdefine_#definedefine_erro1错误：P`

## ModbusSlave（id=186, v0.0.3, 适用: stc8）— 21 块

### `mb_func_enabled`

- 显示：Modbus 从机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbslavegetcoil`

- 显示：Modbus从机 获取线圈值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveGetCoil()`

### `mbslavegetdisc`

- 显示：Modbus从机 获取离散量值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveGetDisc()`

### `mbslavegetholdreg`

- 显示：Modbus从机 获取保持寄存器值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveGetHoldReg()`

### `mbslavegetinputreg`

- 显示：Modbus从机 获取输入寄存器值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveGetInputReg()`

### `mbslaveinit`

- 显示：Modbus 从机初始化 波特率 校验方式 从机地址
- 值输入：`baud`, `slaveaddr`
- 下拉 `UART` 取值：UART1 RX(P3_0) TX(P3_1)=UART_1, UART1_RX_P30, UART1_TX_P31；UART1 RX(P3_6) TX(P3_7)=UART_1, UART1_RX_P36, UART1_TX_P37；UART1 RX(P1_6) TX(P1_7)=UART_1, UART1_RX_P16, UART1_TX_P17；UART1 RX(P4_3) TX(P4_4)=UART_1, UART1_RX_P43, UART1_TX_P44；UART2 RX(P1_0/D0) TX(P1_1/D1)=UART_2, UART2_RX_P10, UART2_TX_P11；UART2 RX(P4_6) TX(P4_7)=UART_2, UART2_RX_P46, UART2_TX_P47；UART3 RX(P0_0) TX(P0_1)=UART_3, UART3_RX_P00, UART3_TX_P01；UART3 RX(P5_0) TX(P5_1)=UART_3, UART3_RX_P50, UART3_TX_P51；UART4 RX(P0_2) TX(P0_3)=UART_4, UART4_RX_P02, UART4_TX_P03；UART4 RX(P5_2) TX(P5_3)=UART_4, UART4_RX_P52, UART4_TX_P53
- 下拉 `eparity` 取值：无校验=MB_S_PAR_NONE；偶校验=MB_S_PAR_EVEN；奇校验=MB_S_PAR_ODD
- 自动包含：#include "mylib/MB_Slave.h" #define ModBus_Slave_UART 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"include_modbus_slave_uart#define ModBus_Slave_UARTMBSlaveInit(,,, TIM_,);`

### `mbslavepoll`

- 显示：Modbus从机 轮询函数
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlavePoll();`

### `mbslavesetcoil`

- 显示：Modbus从机 设置线圈值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveSetCoil(,);`

### `mbslavesetdisc`

- 显示：Modbus从机 设置离散量值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveSetDisc(,);`

### `mbslavesetholdreg`

- 显示：Modbus从机 设置保持寄存器值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveSetHoldReg(,);`

### `mbslavesetinputreg`

- 显示：Modbus从机 设置输入寄存器值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"MBSlaveSetInputReg(,);`

### `mbslavetimercallback`

- 显示：Modbus从机回调函数（100us回调一次）
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"`

### `rs_control`

- 显示：Modbus从机 设置485控制脚 发送有效电平为
- 值输入：`pin`
- 下拉 `level` 取值：高电平=1；低电平=0
- 自动包含：#define MB_S_RS485_CONTROL_PIN  #define MB_S_RS485_CONTROL_PIN_MODE {
- 生成代码：`define_RS485_CONTROL_PIN#define MB_S_RS485_CONTROL_PINdefine_RS485_CONTROL_MODE#define MB_S_RS485_CONTROL_PIN_MODE {M1&=~M0&=~;} //双向IO口define_RS485_SEND_MODE#define MB_S_RS485_CON`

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
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"include_mylib_discnum#define S_DISCRETE_INPUT_NDISCRETES`

### `s_discrete_input_start`

- 显示：Modbus从机 设置离散量初始地址
- 值输入：`addr`
- 自动包含：#define S_DISCRETE_INPUT_START 
- 生成代码：`include_mylib_disc_start#define S_DISCRETE_INPUT_START`

### `s_reg_holding_nregs`

- 显示：Modbus从机 设置保持寄存器数量
- 自动包含：#include "mylib/MB_Slave.h" #define S_REG_HOLDING_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"include_mylib_holdnum#define S_REG_HOLDING_NREGS`

### `s_reg_holding_start`

- 显示：Modbus从机 设置保持寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_HOLDING_START 
- 生成代码：`include_mylib_holdreg_start#define S_REG_HOLDING_START`

### `s_reg_input_nregs`

- 显示：Modbus从机 设置输入寄存器数量
- 自动包含：#include "mylib/MB_Slave.h" #define S_REG_INPUT_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"include_mylib_reginnum#define S_REG_INPUT_NREGS`

### `s_reg_input_start`

- 显示：Modbus从机 设置输入寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_INPUT_START 
- 生成代码：`include_mylib_inputreg_start#define S_REG_INPUT_START`

## OLED简易库（id=145, v0.02, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 13 块

### `oledj_clear`

- 显示：OLED清屏
- 自动包含：#include "mylib/OLED_jy.h"
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"OLEDJ_Clear(); //清屏`

### `oledj_clearx`

- 显示：OLED指定擦除 从第 页;第 列;到第 列
- 值输入：`y`, `x`, `y0`, `x0`
- 自动包含：#include "mylib/OLED_jy.h" #define OLED_B_Clearx
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"define_OLED_B_Clearx#define OLED_B_ClearxOLEDJ_Clearx(,,,);`

### `oledj_display_off`

- 显示：OLED关闭显示
- 自动包含：#include "mylib/OLED_jy.h"
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"OLEDJ_Display_Off();//OLED关闭显示`

### `oledj_display_on`

- 显示：OLED开启显示
- 自动包含：#include "mylib/OLED_jy.h"
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"OLEDJ_Display_On();//OLED开启显示`

### `oledj_drawbmp`

- 显示：OLED显示BMP图片数组 在第 页;第 列;图片宽度 图片高度
- 值输入：`char`, `y`, `x`, `l`, `h`
- 自动包含：#include "mylib/OLED_jy.h" #define OLED_B_tu
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"define_OLED_B_tu#define OLED_B_tuOLEDJ_DrawBMP(,,,,);`

### `oledj_init`

- 显示：OLED初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define OLEDJ_IIC_SCL  #define OLEDJ_IIC_SCL_MODE {
- 生成代码：`define_OLEDJ_IIC_SCL#define OLEDJ_IIC_SCLdefine_OLEDJ_IIC_SCL_MODE#define OLEDJ_IIC_SCL_MODE {M1&=~M0&=~;}//双向IO口define_OLEDJ_IIC_SDA#define OLEDJ_IIC_SDAdefine_OLEDJ_IIC_SDA_MODE#`

### `oledj_liangdu`

- 显示：OLED调节亮度
- 值输入：`liang`
- 自动包含：#include "mylib/OLED_jy.h"
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"OLEDJ_liangdu(); //设置亮度`

### `oledj_show_char`

- 显示：OLED显示字符 在第 页;第 列;字体大小
- 值输入：`char`, `y`, `x`
- 下拉 `NAME` 取值：6x8=8；8x16=16
- 自动包含：#include "mylib/OLED_jy.h" #define OLED_B_ZHITI
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"define_OLED_B_ZHITI#define OLED_B_ZHITIOLEDJ_ShowChar(,,,);`

### `oledj_show_float`

- 显示：OLED显示小数 在第 页;第 列;精度 字体大小
- 值输入：`num`, `y`, `x`
- 下拉 `jingdu` 取值：1=1；2=2；3=3；4=4
- 下拉 `NAME` 取值：6x8=8；8x16=16
- 自动包含：#include "mylib/OLED_jy.h" #define OLED_B_ZHITI
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"define_OLED_B_ZHITI#define OLED_B_ZHITIdefine_OLED_B_num1#define OLED_B_num1define_OLED_B_num2#define OLED_B_num2OLEDJ_show_float(,,,,);`

### `oledj_show_font`

- 显示：OLED显示汉字 在第 页;第 列;字体大小
- 值输入：`string`, `y`, `x`
- 下拉 `size` 取值：16x16=ow_font16；24x24=ow_font24；32x32=ow_font32
- 自动包含：#include "mylib/OLED_jy.h" #define OLED_B_zhi
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"define_OLED_B_zhi#define OLED_B_zhiOLEDJ_sh(,,);`

### `oledj_show_num`

- 显示：OLED显示数字 在第 页;第 列;字体大小
- 值输入：`num`, `y`, `x`
- 下拉 `NAME` 取值：6x8=8；8x16=16
- 自动包含：#include "mylib/OLED_jy.h" #define OLED_B_ZHITI
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"define_OLED_B_ZHITI#define OLED_B_ZHITIdefine_OLED_B_num1#define OLED_B_num1OLEDJ_ShowNum(,,,);`

### `oledj_show_string`

- 显示：OLED显示字符串 在第 页;第 列;字体大小
- 值输入：`char`, `y`, `x`
- 下拉 `NAME` 取值：6x8=8；8x16=16
- 自动包含：#include "mylib/OLED_jy.h" #define OLED_B_ZHITI
- 生成代码：`include_OLED#include "mylib/OLED_jy.h"define_OLED_B_ZHITI#define OLED_B_ZHITIOLEDJ_ShowString(,,,);`

### `shuzu`


## ST7789(spi)（id=525, v0.0.4, 适用: stc12/stc8/stc16/stc32g）— 22 块

### `stc8_st7789_backlight`

- 显示：彩屏背光控制引脚输出
- 下拉 `bright` 取值：低电平=0；高电平=1
- 生成代码：`st7789_backlight();`

### `stc8_st7789_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 生成代码：`st7789_clear();`

### `stc8_st7789_color`

- 下拉 `color` 取值：白色=st7789_LCD_WHITE；黑色=st7789_LCD_BLACK；蓝色=st7789_LCD_BLUE；淡紫色=st7789_LCD_BRED；青蓝色=st7789_LCD_GBLUE；红色=st7789_LCD_RED；洋红色=st7789_LCD_MAGENTA；绿色=st7789_LCD_GREEN；青色=st7789_LCD_CYAN；黄色=st7789_LCD_YELLOW；棕色=st7789_LCD_BROWN；棕红色=st7789_LCD_BRRED；灰色=st7789_LCD_GRAY；深蓝色=st7789_LCD_DARKBLUE；浅蓝色=st7789_LCD_LIGHTBLUE；灰蓝色=st7789_LCD_GRAYBLUE；浅绿色=st7789_LCD_LIGHTGREEN；浅灰色=st7789_LCD_LGRAY；浅灰蓝色=st7789_LCD_LGRAYBLUE；浅棕蓝色=st7789_LCD_LBBLUE

### `stc8_st7789_color_block`

- 生成代码：`0x`

### `stc8_st7789_color_mode`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1
- 自动包含：#define	st7789_RGB_GBR_ORDER	
- 生成代码：`include_st7789_color_mode#define	st7789_RGB_GBR_ORDER`

### `stc8_st7789_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define st7789_
- 生成代码：`include_st7789__CIRCLE#define st7789__CIRCLEst7789__circle(,,,);`

### `stc8_st7789_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 生成代码：`st7789_draw_line(,,,,);`

### `stc8_st7789_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 生成代码：`st7789_draw_point(,,);`

### `stc8_st7789_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define st7789_
- 生成代码：`include_st7789__RECTANGLE#define st7789__RECTANGLEst7789__rectangle(,,,,);`

### `stc8_st7789_hardspi_init`

- 显示：彩屏初始化（硬件SPI） 分辨率 CS DC RST BL
- 值输入：`CS`, `DC`, `RST`, `BL`
- 下拉 `resolution` 取值：128*128=128,128；128*160=128,160；80*160=80,160；240*320=240,320
- 自动包含：#define  #define st7789_CS_OUTPUT {
- 生成代码：`define_st7789_CS_PIN#definest7789_CS_PIN0x00xdefine_st7789_CS_OUTPUT#define st7789_CS_OUTPUT {M1&=~M0/=;} //推挽输出define_st7789_DC_PIN#definest7789_DC_PIN0x00xdefine_st7789_DC_OUTPUT`

### `stc8_st7789_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define st7789_
- 生成代码：`include_st7789__ROUND_RECT#define st7789__ROUND_RECTst7789__round_rect(,,,,,);`

### `stc8_st7789_set_actual_addr`

- 显示：彩屏设置不显示区域宽度 X0 Y0 X1 Y1
- 值输入：`x0`, `y0`, `x1`, `y1`
- 生成代码：`st7789_set_actual_addr(,,,);`

### `stc8_st7789_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 生成代码：`st7789_set_direction();`

### `stc8_st7789_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 生成代码：`st7789_set_cursor(,);`

### `stc8_st7789_showchar`

- 显示：彩屏显示字符 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`char`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_
- 生成代码：`include_ASC2_#define ASC2_st7789_show_char(,,,,,,);`

### `stc8_st7789_showfloat`

- 显示：彩屏显示小数 精度（1~4） 坐标X Y 字体颜色 背景颜色
- 值输入：`num`, `pre`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #define st7789_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_st7789_SHOW_NUM#define st7789_SHOW_NUMst7789_show_float(,,,,,,,);`

### `stc8_st7789_showfont`

- 显示：彩屏显示汉字 坐标X Y 字体颜色 背景颜色  字体大小
- 值输入：`font`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define st7789_SHOW_FONT
- 生成代码：`include_st7789_SHOW_FONT#define st7789_SHOW_FONTst7789_show_font(,,,,,);`

### `stc8_st7789_shownum`

- 显示：彩屏显示数字 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`num`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #define st7789_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_st7789_SHOW_NUM#define st7789_SHOW_NUMst7789_show_num(,,,,,,);`

### `stc8_st7789_showpicture`

- 显示：彩屏显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#define st7789_DRAW_IMG
- 生成代码：`include_st7789_DRAW_IMG#define st7789_DRAW_IMGst7789_show_picture(,,,,);`

### `stc8_st7789_showstring`

- 显示：彩屏显示字符串 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`string`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_
- 生成代码：`include_ASC2_#define ASC2_st7789_show_string(,,,,,,);`

### `stc8_st7789_soft_init`

- 显示：彩屏初始化（模拟SPI） 分辨率 CS DC RST SDA
- 值输入：`CS`, `DC`, `RST`, `SDA`, `SCL`, `BL`
- 下拉 `resolution` 取值：128*128=128,128；128*160=128,160；80*160=80,160；240*320=240,320
- 自动包含：#define  #define 
- 生成代码：`define_st7789_SPI_MODE 0 __使用软件SPI#definest7789_SPI_MODE 0 //使用软件SPIdefine_st7789_CS_PIN#definest7789_CS_PIN0x00xdefine_st7789_CS_OUTPUT#define st7789_CS_OUTPUT {M1&=~M0/=;} //推挽输出`

### `stc8_st7789_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define st7789_
- 生成代码：`include_st7789__TRIANGEL#define st7789__TRIANGELst7789__triangle(,,,,,,);`

## RC522（id=67, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 10 块

### `rc522_init`

- 显示：RC522初始化 RST NSS SCK MISO MOSI
- 值输入：`RST`, `NSS`, `SCK`, `MISO`, `MOSI`
- 自动包含：#define SOFTSPI_SCK_PIN   #define SOFTSPI_SCK_MODE {
- 生成代码：`define_SOFTSPI_SCK_PIN#define SOFTSPI_SCK_PINdefine_SOFTSPI_SCK_MODE#define SOFTSPI_SCK_MODE {M1&=~M0&=~;}//双向IO口define_SOFTSPI_MISO_PIN#define SOFTSPI_MISO_PINdefine_SOFTSPI_MISO_`

### `rc522_pcd_anticoll`

- 显示：RC522防冲撞 获取到卡片序列号(4字节)
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_anticoll()`

### `rc522_pcd_auth_state`

- 显示：RC522验证卡密码 模式 块地址 密码 卡片序列号(4字节)
- 值输入：`addr`
- 下拉 `auth_mode` 取值：验证A密钥=0x60；验证B密钥=0x61
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_auth_state(,,,)`

### `rc522_pcd_bak_value`

- 显示：RC522备份钱包 源地址 目标地址
- 值输入：`sourceaddr`, `goaladdr`
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_bak_value(,)`

### `rc522_pcd_code`

- 下拉 `code` 取值：MI_OK=MI_OK；MI_NOTAGERR=MI_NOTAGERR；MI_ERR=MI_ERR
- 自动包含：#include "mylib/rc522.h"
- 生成代码：`include_rc522#include "mylib/rc522.h"`

### `rc522_pcd_read`

- 显示：RC522读取一块数据 块地址 到
- 值输入：`addr`
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_read(,)`

### `rc522_pcd_request`

- 显示：RC522寻卡 获取到卡片类型(2字节)
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_request(0x52,)`

### `rc522_pcd_select`

- 显示：RC522选卡 卡片序列号(4字节)
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_select()`

### `rc522_pcd_value`

- 显示：RC522扣款和充值 命令字 钱包地址 数据(4字节)
- 值输入：`addr`
- 下拉 `dd_mode` 取值：扣款=0xC0；充值=0xC1
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_value(,,)`

### `rc522_pcd_write`

- 显示：RC522写入一块数据 块地址 从
- 值输入：`addr`
- 自动包含：#include "mylib/rc522.h" int8 rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/rc522.h"vardeclare_rc522_pcd_statusint8 rc522_pcd_status;rc522_pcd_write(,)`

## LCD12864_KS0108（id=113, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16）— 8 块

### `lcd12864_clear_ks0108`

- 显示：LCD12864_KS0108清屏
- 自动包含：#include "mylib/lcd12864_ks0108.h"
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"lcd12864_clear_ks0108();//lcd12864_KS0108清屏`

### `lcd12864_display_ks0108`

- 显示：LCD12864_KS0108更新显示
- 自动包含：#include "mylib/lcd12864_ks0108.h"
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"lcd12864_display_ks0108();//lcd12864_ks0108更新显示`

### `lcd12864_init_ks0108`

- 显示：LCD12864_KS0108初始化 RS RW E RST CS1
- 值输入：`RS`, `RW`, `E`, `RST`, `CS1`, `CS2`, `DATA`
- 自动包含：#include "mylib/lcd12864_ks0108.h" #define LCD12864_RS  
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"define_LCD12864_RS#define LCD12864_RSdefine_LCD12864_RS_OUT#define LCD12864_RS_OUT {M1&=~M0&=~;} //双向IO口define_LCD12864_RW#`

### `lcd12864_show_char_ks0108`

- 显示：LCD12864_KS0108显示一个字符 坐标X 坐标Y   字体大小   亮/灭
- 值输入：`chr`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16
- 下拉 `pixel` 取值：亮=1；灭=0
- 自动包含：#include "mylib/lcd12864_ks0108.h"
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"lcd12864_show_char_ks0108(,,,,);`

### `lcd12864_show_float_ks0108`

- 显示：LCD12864_KS0108显示小数 坐标X 坐标Y 精度（1~4）   字体大小   亮/灭
- 值输入：`num`, `x`, `y`, `precision`
- 下拉 `size` 取值：12=12；16=16
- 下拉 `pixel` 取值：亮=1；灭=0
- 自动包含：#include "mylib/lcd12864_ks0108.h"
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"lcd12864_show_float_ks0108(,,,,,);`

### `lcd12864_show_font_ks0108`

- 显示：LCD12864_KS0108显示汉字 坐标X 坐标Y   字体大小    亮/灭
- 值输入：`lenth`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `pixel` 取值：亮=1；灭=0
- 自动包含：#include "mylib/lcd12864_ks0108.h"
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"lcd12864_show_font(,,,);`

### `lcd12864_show_num_ks0108`

- 显示：LCD12864_KS0108显示数字 坐标X 坐标Y   字体大小 亮/灭
- 值输入：`num`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16
- 下拉 `pixel` 取值：亮=1；灭=0
- 自动包含：#include "mylib/lcd12864_ks0108.h"
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"lcd12864_show_num_ks0108(,,,,);`

### `lcd12864_show_string_ks0108`

- 显示：LCD12864_KS0108显示字符串 坐标X 坐标Y    字体大小    亮/灭
- 值输入：`chr2`, `x2`, `y2`
- 下拉 `size2` 取值：12=12；16=16
- 下拉 `pixel2` 取值：亮=1；灭=0
- 自动包含：#include "mylib/lcd12864_ks0108.h"
- 生成代码：`include_lcd12864_ks0108#include "mylib/lcd12864_ks0108.h"lcd12864_show_string_ks0108(,,,,);`

## EC11编码器扫描库（id=467, v0.1.5, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 3 块

### `ec11__jisuan`

- 显示：EC11定时器1MS中断扫描 第 通道 KA到 KB到 KD到 兼容51
- 值输入：`ka`, `kb`, `kd`
- 语句槽：`zhenzhuan`, `fanzhuan`, `anzhenzhuan`, `anfanzhuan`, `danji`, `shuangji`, `changan`, `changankai`, `anxia`
- 自动包含：#include "myLib/EC11_51.h"//声明库头文件 xdata tongdaoHC HC_
- setup 注入：HC_ HC_
- 生成代码：`TRUEzhenzhuanfanzhuananzhenzhuananfanzhuandanjishuangjichanganchangankaianxiaM1/=M0&=~;//高阻输入M1/=M0&=~;//高阻输入M1/=M0&=~;//高阻输入include_EC11#include "myLib/EC11_51.h"//声明库头文件defin_HC_`

### `ec11__kuaiman`

- 显示：读通道 快转判断间隔 MS 慢转执行 快转执行
- 语句槽：`IF0`, `IF1`
- 生成代码：`IF0IF1if(HC_.EC11_j_km) {}     else{}     HC_.EC11_j_km =`

### `ec11__shezhi`

- 显示：EC11初始设置 消抖 MS;双击 MS;长按 MS;长按回报 MS;
- 自动包含：#define KEY_COUNT_DESHAKING  #define KEY_COUNT_LONGT 
- 生成代码：`defineKEY_COUNT_DESHAKING#define KEY_COUNT_DESHAKING//按键消抖时间MSdefineKEY_COUNT_LONGT#define KEY_COUNT_LONGT//长按按键判断时间MSdefineKEY_COUNT_DUAL#define KEY_COUNT_DUAL//双击按键判断时间MSdefineKE`

## ST7567驱动的LCD屏（id=141, v0.04, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 13 块

### `st7567_12864_bmp`


### `st7567_lcd_clear`

- 显示：ST7567_LCD清空缓存
- 自动包含：#include "mylib/ST7567_12864.h"
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"ST7567_clear();//ST7567_LCD清空缓存`

### `st7567_lcd_display`

- 显示：ST7567_LCD更新缓存显示
- 自动包含：#include "mylib/ST7567_12864.h"
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"ST7567_display();//LCD更新显示`

### `st7567_lcd_init`

- 显示：ST7567_LCD初始化 像素大小X  Y 复位RST 片选CS 命令A0
- 值输入：`RST`, `CS`, `A0`, `SI`, `SCL`
- 自动包含：#define ST7567_RST  #define ST7567_RST_MODE {
- 生成代码：`define_ST7567_RST#define ST7567_RSTdefine_ST7567_RST_OUT#define ST7567_RST_MODE {M1&=~M0/=;}//推挽输出define_ST7567_CS#define ST7567_CSdefine_ST7567_CS_MODE#define ST7567_CS_MODE {M1&=`

### `st7567_lcd_show_bmp`

- 显示：ST7567_LCD显示图片 坐标X0 Y0 坐标X1 Y1
- 值输入：`bmp`, `x0`, `y0`, `x1`, `y1`
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_UI4
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_UI4#define   B_UI4ST7567_show_bmp(,,,,);`

### `st7567_lcd_show_char`

- 显示：ST7567_LCD显示字符 坐标X Y 字体
- 值输入：`char`, `x`, `y`
- 下拉 `NAME` 取值：12=12；16=16；24=24
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_ZHITI
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_ZHITI#define   B_ZHITIST7567_show_char(,,,);`

### `st7567_lcd_show_circle`

- 显示：ST7567_LCD 圆心坐标X0 Y0 半径
- 值输入：`x0`, `y0`, `r`
- 下拉 `FILL` 取值：绘制圆形=0；填充圆形=1
- 下拉 `PIXEL` 取值：亮=1；灭=0
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_UI2
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_UI2#define   B_UI2ST7567_show_circle(,,,,);`

### `st7567_lcd_show_float`

- 显示：ST7567_LCD显示小数 精度 坐标X Y 字体
- 值输入：`num`, `precision`, `x`, `y`
- 下拉 `NAME` 取值：12=12；16=16；24=24
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_ZHITI
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_ZHITI#define   B_ZHITIdefine_mylib_B_XIAOSHU#define   B_XIAOSHUST7567_show_float(,,,,);`

### `st7567_lcd_show_font`

- 显示：ST7567_LCD显示汉字 坐标X Y 字体大小
- 值输入：`string`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_HANZHI
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_HANZHI#define   B_HANZHIST7567_show_font(,,);`

### `st7567_lcd_show_line`

- 显示：ST7567_LCD 坐标X0 Y0 坐标X1 Y1
- 值输入：`x0`, `y0`, `x1`, `y1`
- 下拉 `NAME` 取值：绘制线段=7_show_line；绘制矩形框=7_show_rectangle；填充矩形=7_fill_rectangle
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_UI1
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_UI1#define   B_UI1ST756(,,,,);`

### `st7567_lcd_show_num`

- 显示：ST7567_LCD显示数字 坐标X Y 字体
- 值输入：`num`, `x`, `y`
- 下拉 `NAME` 取值：12=12；16=16；24=24
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_ZHITI
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_ZHITI#define   B_ZHITIST7567_show_num(,,,);`

### `st7567_lcd_show_string`

- 显示：ST7567_LCD显示字符串 坐标X Y 字体
- 值输入：`string`, `x`, `y`
- 下拉 `NAME` 取值：12=12；16=16；24=24
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_ZHITI
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_ZHITI#define   B_ZHITIST7567_show_string(,,,);`

### `st7567_lcd_show_triangel`

- 显示：ST7567_LCD 坐标X0 Y0 坐标X1 Y1 坐标X2
- 值输入：`x0`, `y0`, `x1`, `y1`, `x2`, `y2`
- 下拉 `NAME` 取值：绘制三角形=7_show_triangel；填充三角形=7_fill_triangel
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#include "mylib/ST7567_12864.h" #define   B_UI3
- 生成代码：`include_ST7567_12864#include "mylib/ST7567_12864.h"define_mylib_B_UI3#define   B_UI3ST756(,,,,,,);`

## ModbusMaster（id=185, v0.0.2, 适用: stc8）— 13 块

### `mb_func_enabled`

- 显示：Modbus 主机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbmasterinit`

- 显示：Modbus 主机初始化 波特率 校验方式
- 值输入：`baud`
- 下拉 `UART` 取值：UART1 RX(P3_0) TX(P3_1)=UART_1, UART1_RX_P30, UART1_TX_P31；UART1 RX(P3_6) TX(P3_7)=UART_1, UART1_RX_P36, UART1_TX_P37；UART1 RX(P1_6) TX(P1_7)=UART_1, UART1_RX_P16, UART1_TX_P17；UART1 RX(P4_3) TX(P4_4)=UART_1, UART1_RX_P43, UART1_TX_P44；UART2 RX(P1_0/D0) TX(P1_1/D1)=UART_2, UART2_RX_P10, UART2_TX_P11；UART2 RX(P4_6) TX(P4_7)=UART_2, UART2_RX_P46, UART2_TX_P47；UART3 RX(P0_0) TX(P0_1)=UART_3, UART3_RX_P00, UART3_TX_P01；UART3 RX(P5_0) TX(P5_1)=UART_3, UART3_RX_P50, UART3_TX_P51；UART4 RX(P0_2) TX(P0_3)=UART_4, UART4_RX_P02, UART4_TX_P03；UART4 RX(P5_2) TX(P5_3)=UART_4, UART4_RX_P52, UART4_TX_P53
- 下拉 `eparity` 取值：无校验=MB_M_PAR_NONE；偶校验=MB_M_PAR_EVEN；奇校验=MB_M_PAR_ODD
- 自动包含：#include "mylib/MB_Master.h" #define ModBus_Master_UART 
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"include_ModBus_Master_UART#define ModBus_Master_UARTMBMasterInit(,,TIM_,);`

### `mbmasterreqreadcoils`

- 显示：Modbus主机请求读取线圈 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadCoils(,,,,)`

### `mbmasterreqreaddiscreteinputs`

- 显示：Modbus主机请求读离散量输入 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadDiscreteInputs(,,,,)`

### `mbmasterreqreadholdingregister`

- 显示：Modbus主机请求读保持寄存器 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadHoldingRegister(,,,,)`

### `mbmasterreqreadinputregister`

- 显示：Modbus主机请求读输入寄存器 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadInputRegister(,,,,)`

### `mbmasterreqreadwriteholdingregister_s`

- 显示：Modbus主机请求读写多个保持寄存器 从机地址 读起始地址 数量 写起始地址 超时时间(ms)
- 值输入：`id`, `raddr`, `ruslen`, `waddr`, `wuslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadWriteHoldingRegister_S(,,,,,,)`

### `mbmasterreqwritecoil`

- 显示：Modbus主机请求写单个线圈 从机地址 线圈地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`
- 下拉 `coildata` 取值：0=0；1=1
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteCoil(,,,)`

### `mbmasterreqwritecoil_s`

- 显示：Modbus主机请求写多个线圈 从机地址 起始地址 数量 超时时间(ms) 从
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteCoil_S(,,,,)`

### `mbmasterreqwriteholdingregister`

- 显示：Modbus主机请求写单个保持寄存器 从机地址 起始地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`, `dat`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteHoldingRegister(,,,)`

### `mbmasterreqwriteholdingregister_s`

- 显示：Modbus主机请求写多个保持寄存器 从机地址 起始地址 数量 超时时间(ms) 从
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteHoldingRegister_S(,,,,)`

### `mbmastertimercallback`

- 显示：Modbus主机定时回调函数（100us回调一次）
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterTimerCallback();`

### `rs_control`

- 显示：Modbus主机 设置485控制脚 发送有效电平为
- 值输入：`pin`
- 下拉 `level` 取值：高电平=1；低电平=0
- 自动包含：#define MB_M_RS485_CONTROL_PIN  #define MB_M_RS485_CONTROL_PIN_MODE {
- 生成代码：`define_RS485_CONTROL_PIN#define MB_M_RS485_CONTROL_PINdefine_RS485_CONTROL_MODE#define MB_M_RS485_CONTROL_PIN_MODE {M1&=~M0&=~;} //双向IO口define_RS485_SEND_MODE#define MB_M_RS485_CON`

## 数码管直驱库（id=376, v1.0, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 8 块

### `shumag_clear`

- 显示：数码管清屏
- 下拉 `NAME` 取值：第1位=0；第2位=1；第3位=2；第4位=3；第5位=4；第6位=5；第7位=6；第8位=7；全部=8
- 自动包含：#define smg_clear
- 生成代码：`define_smg_clear#define smg_clearsmg_display_clear_bit();//数码管清指定位`

### `shumag_dian`

- 显示：数码管指定第 位小数点
- 值输入：`NAME`
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#define smg_displa_dian
- 生成代码：`define_smg_displa_dian#define smg_displa_diansmg_display_dian(,);//数码管指定位控制小数点`

### `shumag_display`

- 显示：数码管 第 位 开始显示
- 值输入：`NAME`, `num`
- 下拉 `state` 取值：整数=num；小数=float
- 自动包含：#define smg_shu
- 生成代码：`define_smg_shu#define smg_shusmg_display_(,);//数码管显示数字`

### `shumag_displaybit`

- 显示：数码管 第 位 显示
- 值输入：`NAME`
- 下拉 `NAME1` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9；a=10；b=11；C=12；d=13；E=14；F=15；-=16；H=18；L=19；J=20；b=21；c=22；d=23；n=24；h=25；一=26；二=27；三=28
- 自动包含：#define smg_update_buf
- 生成代码：`define_smg_update_buf#define smg_update_bufsmg_display_update_buf(,);//数码管指定位显示字符`

### `shumag_init`

- 显示：初始化数码管 段输出 第8位 第7位 第6位 第5位
- 值输入：`sr0`, `sr8`, `sr7`, `sr6`, `sr5`, `sr4`, `sr3`, `sr2`, `sr1`
- 下拉 `NAME` 取值：段码高电平点亮=0；段码低电平点亮=1
- 下拉 `duan` 取值：位选高电平点亮=1；位选低电平点亮=0
- 自动包含：#define SMG_PORT  #define SMG_PORT_MODE {
- 生成代码：`TRUETRUETRUETRUETRUETRUETRUETRUEdefine_SR0#define SMG_PORTdefine_SR0_OUT#define SMG_PORT_MODE {M1=0x00;M0=0xff;}//推挽输出define_SR1#define SMG_WEI1define_SR1OUT#define SMG_WEI1_OUT {M`

### `shumag_shaomiao`

- 显示：数码管扫描1MS调用 亮度 1-9级(闪烁可提高频率)
- 生成代码：`smg_scan_callback();//数码管扫描回调`

### `shumag_zhi`


### `smg_blink`

- 显示：数码管 第 位 频率
- 值输入：`NAME`
- 下拉 `NAME1` 取值：闪烁=1；不闪=0
- 自动包含：#define smg_blink
- 生成代码：`define_smgsmg_blink#define smg_blinksmg_set_blink(,,);//数码管闪烁控制函数`

## 时间片轮询任务库（id=265, v0.06, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 5 块

### `lunxun_dingshi`

- 显示：定时器中断调用，中断时间为任务每单位计时时间 声明 任务的空间有几个任务申请几个。
- 自动包含：#include "myLib/LUNXUN.h" #define 
- 生成代码：`include_mylib_LUNXUN#include "myLib/LUNXUN.h"define_TASKS_MAX#defineTASKS_MAXTaskReMarks(); // 调度器核心：更新任务计时器`

### `lunxun_du`

- 显示：查询任务名 是否开启（返回1开启，0关闭）
- 自动包含：#include "myLib/LUNXUN.h"
- 生成代码：`include_mylib_LUNXUN#include "myLib/LUNXUN.h"IsTaskEnabled(rw_)`

### `lunxun_interval`

- 显示：调整任务名 运行间隔时间 个中断单位
- 值输入：`NAME`
- 自动包含：#include "myLib/LUNXUN.h"
- 生成代码：`include_mylib_LUNXUN#include "myLib/LUNXUN.h"TaskSetInterval(rw_,); //调整任务的执行间隔`

### `lunxun_on`

- 显示：调整任务名
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 自动包含：#include "myLib/LUNXUN.h"
- 生成代码：`include_mylib_LUNXUN#include "myLib/LUNXUN.h"TaskEnableDisable(rw_,); // 启用或禁用一个任务`

### `lunxun_renwu`

- 显示：任务名 初始运行间隔 个中断时间 执行
- 值输入：`NAME`
- 语句槽：`DO`
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 自动包含：#include "myLib/LUNXUN.h"
- setup 注入：TaskRegister(rw_
- 生成代码：`DOinclude_mylib_LUNXUN#include "myLib/LUNXUN.h"voidrw_() {}rw_var_declare_tmTaskRegister(rw_,,);TaskProcess();`

## STC8G-SOP8模块（id=95, v0.0.3, 适用: stc8）— 2 块

### `adc_8pin_read`

- 显示：读入ADC值
- 下拉 `pin` 取值：ADC_P30=ADC_P30；ADC_P32=ADC_P32；ADC_P31=ADC_P31；ADC_P33=ADC_P33；ADC_P54=ADC_P54；ADC_P55=ADC_P55
- 自动包含：#include "mylib/ADC_8Pin.h"
- 生成代码：`include_mylib_ADC_8Pin#include "mylib/ADC_8Pin.h"adc_8pin_read()`

### `adc_init_8pin`

- 显示：ADC初始化 设置引脚 时钟 分频 输出值位数
- 下拉 `pin` 取值：ADC_P30=ADC_P30；ADC_P31=ADC_P31；ADC_P32=ADC_P32；ADC_P33=ADC_P33；ADC_P54=ADC_P54；ADC_P55=ADC_P55
- 下拉 `speed` 取值：2=ADC_SYSclk_DIV_2；4=ADC_SYSclk_DIV_4；6=ADC_SYSclk_DIV_6；8=ADC_SYSclk_DIV_8；10=ADC_SYSclk_DIV_10；12=ADC_SYSclk_DIV_12；14=ADC_SYSclk_DIV_14；16=ADC_SYSclk_DIV_16；18=ADC_SYSclk_DIV_18；20=ADC_SYSclk_DIV_20；22=ADC_SYSclk_DIV_22；24=ADC_SYSclk_DIV_24；26=ADC_SYSclk_DIV_26；28=ADC_SYSclk_DIV_28；30=ADC_SYSclk_DIV_30；32=ADC_SYSclk_DIV_32
- 下拉 `precision` 取值：8BIT=ADC_8BIT；9BIT=ADC_9BIT；10BIT=ADC_10BIT
- 自动包含：#include "mylib/ADC_8Pin.h"
- 生成代码：`include_mylib_ADC_8Pin#include "mylib/ADC_8Pin.h"adc_8pin_init(,,);//ADC_初始化`

## OLED0.96和91通用（id=430, v6.6, 适用: stc12/stc15/stc8/stc16/stc32g）— 16 块

### `ssd1306_clear`

- 显示：SSD1306清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_clear();`

### `ssd1306_color`

- 下拉 `color` 取值：亮=1；灭=0
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"`

### `ssd1306_display`

- 显示：SSD1306更新显示
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_display();`

### `ssd1306_draw_circle`

- 显示：SSD1306绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__CIRCLE#define SSD1306__CIRCLEinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__circle(,,,);`

### `ssd1306_draw_line`

- 显示：SSD1306画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_draw_line(,,,,);`

### `ssd1306_draw_pixel`

- 显示：SSD1306画点   坐标 X y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/SSD1306.h"ssd1306_draw_pixel(,,);`

### `ssd1306_draw_rectangle`

- 显示：SSD1306绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__RECTANGLE#define SSD1306__RECTANGLEinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__rectangle(,,,,);`

### `ssd1306_draw_round_rect`

- 显示：SSD1306绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__ROUND_RECT#define SSD1306__ROUND_RECTinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__round_rect(,,,,,);`

### `ssd1306_draw_triangel`

- 显示：SSD1306绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306__TRIANGEL#define SSD1306__TRIANGELinclude_ssd1306#include "myLib/SSD1306.h"ssd1306__triangle(,,,,,,);`

### `ssd1306_init`

- 显示：SSD1306初始化 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `ADDR`
- 自动包含：#define ASC2_12 #define SSD1306_ADDR 
- 生成代码：`include_ASC2_12#define ASC2_12include_ssd1306_addr#define SSD1306_ADDRinclude_ssd1306_width#define SSD1306_MAX_COLUMNinclude_ssd1306_height#define SSD1306_MAX_ROWdefine_SOFTIIC_SCL`

### `ssd1306_show_char`

- 显示：SSD1306显示字符 坐标X Y 字体大小 状态
- 值输入：`chr`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #include "myLib/SSD1306.h"
- 生成代码：`include_ASC2_#define ASC2_include_ssd1306#include "myLib/SSD1306.h"ssd1306_show_char(,,,,);`

### `ssd1306_show_float`

- 显示：SSD1306显示小数 精度 坐标X Y 字体大小 状态
- 值输入：`num`, `precision`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1306_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1306_SHOW_NUM#define SSD1306_SHOW_NUMinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_float(,,,,,);`

### `ssd1306_show_font`

- 显示：SSD1306显示汉字 坐标X Y 状态  字体大小
- 值输入：`font`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define SSD1306_SHOW_FONT #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306_SHOW_FONT#define SSD1306_SHOW_FONTinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_font(,,,);`

### `ssd1306_show_num`

- 显示：SSD1306显示数字 坐标X Y 字体大小 状态
- 值输入：`num`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1306_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1306_SHOW_NUM#define SSD1306_SHOW_NUMinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_num(,,,,);`

### `ssd1306_show_picture`

- 显示：SSD1306显示图片X1 Y2 到 X2 从
- 值输入：`x1`, `y1`, `x2`, `y2`
- 自动包含：#define SSD1306_DRAW_IMG #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1306_DRAW_IMG#define SSD1306_DRAW_IMGinclude_ssd1306#include "myLib/SSD1306.h"ssd1306_show_picture(,,,,);`

### `ssd1306_show_string`

- 显示：SSD1306显示字符串 坐标X Y 字体大小 状态
- 值输入：`str`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_
- 生成代码：`include_ASC2_#define ASC2_ssd1306_show_string(,,,,);`

## DS3231（id=110, v0.0.5, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 12 块

### `ds3231_clear_int_status`

- 显示：DS3231清中断
- 自动包含：#include "mylib/ds3231.h"
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"ds3231_clear_interrupt();`

### `ds3231_convert_temperature`

- 显示：DS3231开启温度转换
- 自动包含：#include "mylib/ds3231.h"
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"ds3231_convert_temperature();`

### `ds3231_date`

- 显示：年 月 日
- 值输入：`year`, `month`, `day`
- 生成代码：`"//"`

### `ds3231_disable_interrupts`

- 显示：DS3231禁止中断
- 自动包含：#include "mylib/ds3231.h"
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"ds3231_disable_interrupts();`

### `ds3231_enable_interrupts_mode1`

- 显示：DS3231使能中断
- 下拉 `state` 取值：每秒钟触发=DS3231_EVERYSECOND；每分钟触发=DS3231_EVERYMINUTE；每小时触发=DS3231_EVERYHOUR
- 自动包含：#include "mylib/ds3231.h"
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"ds3231_enable_interrupts_mode1();`

### `ds3231_enable_interrupts_mode2`

- 显示：DS3231使能中断 时 分 秒
- 值输入：`hour`, `minute`, `second`
- 自动包含：#include "mylib/ds3231.h"
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"ds3231_enable_interrupts_mode2(,,);`

### `ds3231_get`

- 显示：DS3231读取时间
- 下拉 `state` 取值：年=year；月=month；日=day；周=weekday；时=hour；分=minute；秒=second
- 自动包含：#include "mylib/ds3231.h" struct DS3231_Time _mytime;
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"var_declare__mytimestruct DS3231_Time _mytime;_mytime.`

### `ds3231_get_temperature`

- 显示：DS3231获取温度
- 自动包含：#include "mylib/ds3231.h"
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"ds3231_get_temperature()`

### `ds3231_init`

- 显示：DS3231初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `ds3231_read_rtc`

- 显示：DS3231读取数据
- 自动包含：#include "mylib/ds3231.h" struct DS3231_Time _mytime;
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"var_declare__mytimestruct DS3231_Time _mytime;ds3231_read_rtc(&_mytime);`

### `ds3231_time`

- 显示：时 分 秒
- 值输入：`hour`, `minute`, `second`
- 生成代码：`""`

### `ds3231_write_rtc`

- 显示：RTC设置时间 日期 周 时间
- 值输入：`date`, `week`, `time`
- 自动包含：#include "mylib/ds3231.h" struct DS3231_Time _mytime;
- 生成代码：`include_ds3231_h#include "mylib/ds3231.h"var_declare__mytimestruct DS3231_Time _mytime;_mytime.year =; _mytime.month =; _mytime.day =_mytime.hour =; _mytime.minute =; _mytime.secon`

## STC8G_PCA（id=101, v0.0.2, 适用: stc8）— 3 块

### `pca_counter_init`

- 显示：PCA公用计数器初始化 时钟 引脚 中断 优先级
- 下拉 `Clock` 取值：PCA_Clock_1T=PCA_Clock_1T；PCA_Clock_2T=PCA_Clock_2T；PCA_Clock_4T=PCA_Clock_4T；PCA_Clock_6T=PCA_Clock_6T；PCA_Clock_8T=PCA_Clock_8T；PCA_Clock_12T=PCA_Clock_12T；PCA_Clock_Timer0_OF=PCA_Clock_Timer0_OF；PCA_Clock_ECI=PCA_Clock_ECI
- 下拉 `IoUse` 取值：PCA_IO_GROUP0=PCA_IO_GROUP0；PCA_IO_GROUP1=PCA_IO_GROUP1；PCA_IO_GROUP2=PCA_IO_GROUP2
- 下拉 `Interrupt_Mode` 取值：ENABLE=ENABLE；DISABLE=DISABLE
- 下拉 `Polity` 取值：Polity_0=Polity_0；Polity_1=Polity_1；Polity_2=Polity_2；Polity_3=Polity_3
- 自动包含：#include "mylib/STC8G_PCA.h"
- setup 注入：PCA_InitTypeDef	PCA_InitStructure;\n PCA_InitStructure.PCA_Mode     = PCA_Mode_PWM; //PCA_Mode_PWM, PCA_Mode_Capture, PC
- 生成代码：`include_STC8G_PCA#include "mylib/STC8G_PCA.h"PCA_InitStructurePCA_InitTypeDef	PCA_InitStructure;PCA_InitStructure.PCA_Clock    =; //PCA_Clock_1T, PCA_Clock_2T, PCA_Clock_4T, PCA_Cl`

### `pca_init`

- 显示：通道初始化 模式 宽度 中断模式 占空比
- 值输入：`Value`
- 下拉 `PCA` 取值：PCA0=PCA0；PCA1=PCA1；PCA2=PCA2
- 下拉 `Mode` 取值：PCA_Mode_PWM=PCA_Mode_PWM；PCA_Mode_Capture=PCA_Mode_Capture；PCA_Mode_SoftTimer=PCA_Mode_SoftTimer；PCA_Mode_HighPulseOutput=PCA_Mode_HighPulseOutput
- 下拉 `PWM_Wide` 取值：PCA_PWM_8bit=PCA_PWM_8bit；PCA_PWM_7bit=PCA_PWM_7bit；PCA_PWM_6bit=PCA_PWM_6bit；PCA_PWM_10bit=PCA_PWM_10bit
- 下拉 `Interrupt_Mode` 取值：PCA_Rise_Active=PCA_Rise_Active；PCA_Fall_Active=PCA_Fall_Active；DISABLE=DISABLE
- 自动包含：#include "mylib/STC8G_PCA.h"
- setup 注入：PCA_InitStructure.PCA_Mode     = 
- 生成代码：`include_STC8G_PCA#include "mylib/STC8G_PCA.h"PCA_InitStructure_PCA_InitStructure.PCA_Mode     =; //PCA_Mode_PWM, PCA_Mode_Capture, PCA_Mode_SoftTimer, PCA_Mode_HighPulseOutputPCA_I`

### `pca_updatepwm`

- 显示：更新占空比
- 值输入：`duty`
- 下拉 `PCA` 取值：PCA0=PCA0；PCA1=PCA1；PCA2=PCA2
- 自动包含：#include "mylib/STC8G_PCA.h"
- 生成代码：`include_STC8G_PCA#include "mylib/STC8G_PCA.h"UpdatePwm(,);`

## HX711（id=98, v0.0.4, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 4 块

### `hx711_get_gross_weight`

- 显示：HX711获取毛重（传感器值）
- 自动包含：#include "mylib/hx711.h"
- 生成代码：`include_HX711#include "mylib/hx711.h"hx711_get_gross_weight();`

### `hx711_get_net_weight`

- 显示：读取HX711净重 比例系数
- 值输入：`ratio`
- 自动包含：#include "mylib/hx711.h"
- 生成代码：`include_HX711#include "mylib/hx711.h"hx711_get_net_weight()`

### `hx711_init`

- 显示：HX711初始化 SCK DT
- 值输入：`SCK`, `DT`
- 自动包含：#define HX711_SCK_PIN  #define HX711_SCK_MODE {
- 生成代码：`define_HX711_SCK_PIN#define HX711_SCK_PINdefine_HX711_SCK_MODE#define HX711_SCK_MODE {M1&=~M0&=~;}//双向IO口define_HX711_DT_PIN#define HX711_DT_PINdefine_HX711_DT_MODE#define HX711_DT`

### `hx711_read_count`

- 显示：读取HX711传感器数据
- 自动包含：#include "mylib/hx711.h"
- 生成代码：`include_HX711#include "mylib/hx711.h"hx711_read_count()`

## TB6600步进电机控制器（id=302, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 10 块

### `bujin_chax_buzhuan`

- 显示：查询指定电机名 的剩余运转步数返回 (int32)
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_jishu`

### `bujin_chax_pai`

- 显示：查询指定电机名 的刹车模式返回 1有 0没有
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_shace`

### `bujin_chax_zhuangt`

- 显示：查询指定电机名 的运转状态返回 1运转 0停止
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存chaxx_zhuangt(&BJDHC_)`

### `bujin_chax_zhuansu`

- 显示：查询指定电机名 的运转速度 返回(int16)
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_zhuansu`

### `bujin_chax_zhuanxiang`

- 显示：查询指定电机名 的运转方向返回 1正转 0反转
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_sem`

### `bujin_dingshi_chuli`

- 显示：指定电机名 100us定时中断处理 为实现51的库复用多引脚,          (脉冲)PUL引脚 库文件里没有做引脚设置,           (正反)DIR引脚 需要自己把选的引脚设置             (使能)EN引脚 为推挽模式 。                           
- 值输入：`xiang_a`, `xiang_b`, `xiang_c`
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存dingshiz_chuli(&BJDHC_);//1MS中断处理函数=BJDHC_.bujin_shace`

### `bujin_shez_buzhuan`

- 显示：指定 电机名 的运转步数 步(步数变量是uint32超过200E步溢出)
- 下拉 `shezhi` 取值：增加=1；修改=0
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJHC_.bujin_jishushezz_buzhuan(&BJDHC_,+);`

### `bujin_shez_lianzhuan`

- 显示：指定 电机名 连续运转
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_sam=1;//功能：步进电机连续运转 BJDHC_.bujin_jishu=0;`

### `bujin_shez_tingzhi`

- 显示：指定 电机名 停止运转
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_sam= 0;//功能：步进电机停止运作 BJDHC_.bujin_jishu=0`

### `bujin_shez_zhuansu`

- 显示：指定 电机名 为 转速为 每 MS走1步
- 下拉 `pai` 取值：受控=0x01；自由=0x00
- 下拉 `NAME` 取值：正转=1；反转=0
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,0,1,0,10,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_zhuansu =;//功能：指定步进电机状态设置 BJDHC_.bujin_se`

## 28BYJ-48步进电机控制（id=261, v1.0, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 8 块

### `chax_buzhuan`

- 显示：查询电机 的剩余运转步数返回 (uint32)
- 生成代码：`get_remaining_steps(&BJHC_)`

### `chax_zhuangt`

- 显示：查询电机 的运转状态返回 0=停止 1=运行 2=暂停
- 生成代码：`get_status(&BJHC_)`

### `chax_zhuansu`

- 显示：查询电机 的运转速度 返回(uint16)
- 生成代码：`get_current_speed(&BJHC_)`

### `chax_zhuanxiang`

- 显示：查询指定电机名 的运转方向返回  0=反转 1=正转
- 生成代码：`get_direction(&BJHC_)`

### `dingshi_chuli`

- 显示：指定电机名 放入定时中断处理 为实现51的库复用多引脚,           A相引脚 库文件里没有做引脚设置,           B相引脚 需要自己把选的引脚设置            C相引脚 为推挽模式 。                             D相引脚
- 值输入：`xiang_a`, `xiang_b`, `xiang_c`, `xiang_d`
- 自动包含：#include "myLib/bujin_dianji.h"//声明库头文件 xdata bujin_HC 
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_dianji.h"//声明库头文件BJHC_defin_BJHC_xdata bujin_HC= {0, 1, 0, 0, 0, 1, 0}; // 声明步进电机控制寄存器缓存dingshi_chuli(&BJHC_); // 中断处理函数= (BJHC_.output_va`

### `shez_buzhuan`

- 显示：设置 电机名 的运转步数 步 运行状态
- 下拉 `shezhi` 取值：增加=1；覆盖=0
- 下拉 `qidong` 取值：保持不变=0；立即启动=1
- 生成代码：`bujin_steps(&BJHC_,,,); //设置目标步数及启动方式`

### `shez_kongzhi`

- 显示：控制 电机名
- 下拉 `NAME` 取值：定步运行启动=BJ_CMD_START_STEP；定步运行暂停=BJ_CMD_PAUSE；连续运行启动=BJ_CMD_START_CONT；电机停止=BJ_CMD_STOP
- 生成代码：`bujin_ctrl(&BJHC_,);`

### `shez_zhuansu`

- 显示：设置 电机名 转速为 每 个中断走一步
- 下拉 `NAME` 取值：正转=1；反转=0
- 生成代码：`bujin_set(&BJHC_,,); // 功能：指定步进电机状态设置`

## SH1106（id=563, v0.0.2, 适用: stc12/stc15/stc8/stc16/stc32g）— 16 块

### `ssd1106_clear`

- 显示：SH1106清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/SSD1106.h"
- 生成代码：`include_ssd1106#include "myLib/SSD1106.h"SSD1106_clear();`

### `ssd1106_color`

- 下拉 `color` 取值：亮=1；灭=0
- 自动包含：#include "myLib/SSD1106.h"
- 生成代码：`include_ssd1106#include "myLib/SSD1106.h"`

### `ssd1106_display`

- 显示：SH1106更新显示
- 自动包含：#include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106#include "myLib/SSD1106.h"SSD1106_display();`

### `ssd1106_draw_circle`

- 显示：SH1106绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1106_ #include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106__CIRCLE#define SSD1106__CIRCLEinclude_SSD1106#include "myLib/SSD1106.h"SSD1106__circle(,,,);`

### `ssd1106_draw_line`

- 显示：SH1106画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/SSD1106.h"
- 生成代码：`include_ssd1106#include "myLib/SSD1106.h"SSD1106_draw_line(,,,,);`

### `ssd1106_draw_pixel`

- 显示：SH1106画点   坐标 X y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106#include "myLib/SSD1106.h"SSD1106_draw_pixel(,,);`

### `ssd1106_draw_rectangle`

- 显示：SH1106绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1106_ #include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106__RECTANGLE#define SSD1106__RECTANGLEinclude_ssd1106#include "myLib/SSD1106.h"SSD1106__rectangle(,,,,);`

### `ssd1106_draw_round_rect`

- 显示：SH1106绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1106_ #include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106__ROUND_RECT#define SSD1106__ROUND_RECTinclude_SSD1106#include "myLib/SSD1106.h"SSD1106__round_rect(,,,,,);`

### `ssd1106_draw_triangel`

- 显示：SH1106绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1106_ #include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106__TRIANGEL#define SSD1106__TRIANGELinclude_SSD1106#include "myLib/SSD1106.h"SSD1106__triangle(,,,,,,);`

### `ssd1106_init`

- 显示：SH1106初始化 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `ADDR`

### `ssd1106_show_char`

- 显示：SH1106显示字符 坐标X Y 字体大小 状态
- 值输入：`chr`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #include "myLib/SSD1106.h"
- 生成代码：`include_ASC2_#define ASC2_include_SSD1106#include "myLib/SSD1106.h"SSD1106_show_char(,,,,);`

### `ssd1106_show_float`

- 显示：SH1106显示小数 精度 坐标X Y 字体大小 状态
- 值输入：`num`, `precision`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1106_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1106_SHOW_NUM#define SSD1106_SHOW_NUMinclude_SSD1106#include "myLib/SSD1106.h"SSD1106_show_float(,,,,,);`

### `ssd1106_show_font`

- 显示：SH1106显示汉字 坐标X Y 状态  字体大小
- 值输入：`font`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define SSD1106_SHOW_FONT #include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106_SHOW_FONT#define SSD1106_SHOW_FONTinclude_SSD1106#include "myLib/SSD1106.h"SSD1106_show_font(,,,);`

### `ssd1106_show_num`

- 显示：SH1106显示数字 坐标X Y 字体大小 状态
- 值输入：`num`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1106_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1106_SHOW_NUM#define SSD1106_SHOW_NUMinclude_SSD1106#include "myLib/SSD1106.h"SSD1106_show_num(,,,,);`

### `ssd1106_show_picture`

- 显示：SH1106显示图片X Y 长度 宽度 从
- 值输入：`x1`, `y1`, `x2`, `y2`
- 自动包含：#define SSD1106_DRAW_IMG #include "myLib/SSD1106.h"
- 生成代码：`include_SSD1106_DRAW_IMG#define SSD1106_DRAW_IMGinclude_SSD1106#include "myLib/SSD1106.h"SSD1106_show_picture(,,,,);`

### `ssd1106_show_string`

- 显示：SH1106显示字符串 坐标X Y 字体大小 状态
- 值输入：`str`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_
- 生成代码：`include_ASC2_#define ASC2_SSD1106_show_string(,,,,);`

## 红外NEC编码接收库（id=290, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 5 块

### `ir_available`

- 显示：红外接收到数据？
- 自动包含：#include "
- 生成代码：`include_#include ""ir_rx_available()`

### `ir_recv`

- 显示：红外接收键码
- 自动包含：#include "
- 生成代码：`include_#include ""ir_rx_ircode()`

### `ir_recv_addr`

- 显示：红外接收用户码
- 自动包含：#include "
- 生成代码：`include_#include ""ir_rx_user_code()`

### `ir_recv_begin`

- 显示：红外接收初始化 引脚
- 值输入：`PIN`
- 自动包含：#define IR_REC_PIN_MODE { #define 
- 生成代码：`define_IR_REC_PIN_MODE#define IR_REC_PIN_MODE {M1&=~M0&=~;} //value_pin双向IO口define_#defineinclude_#include ""`

### `ir_recv_callback`

- 显示：100us红外接收回调函数
- 自动包含：#include "
- 生成代码：`include_#include ""ir_rec_callback();`

## 无线接收（id=356, v0.0.2, 适用: stc8/stc16/stc32g）— 6 块

### `rf_available`

- 显示：无线接收到数据?
- 生成代码：`RFavailable()`

### `rf_bitlen`

- 显示：获取接收数据的长度
- 生成代码：`RFgetReceivedBitlength()`

### `rf_init`

- 显示：无线接收初始化 编码
- 下拉 `Protocol` 取值：1527=RCSwitch
- 自动包含：#include "rcswitch.h"
- 生成代码：`include_stc51_rcswitch.h#include "rcswitch.h"RCSwitchInit();`

### `rf_protocol`

- 显示：获取接收的协议类型 
- 生成代码：`RFgetReceivedProtocol()`

### `rf_resetavailable`

- 显示：无线清空接收标志
- 生成代码：`RFresetAvailable();\r`

### `rf_value`

- 显示：获取无线接收数值
- 生成代码：`RFgetReceivedValue()`

## PCF8591（id=99, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 3 块

### `pcf8591_analog_read`

- 显示：PCF8591读取AD值 通道
- 值输入：`channel`
- 自动包含：#include "mylib/pcf8591.h"
- 生成代码：`include_pcf8591#include "mylib/pcf8591.h"pcf8591_analog_read()`

### `pcf8591_analog_write`

- 显示：PCF8591写入 DA值
- 值输入：`data`
- 自动包含：#include "mylib/pcf8591.h"
- 生成代码：`include_pcf8591#include "mylib/pcf8591.h"pcf8591_analog_write();`

### `pcf8591_init`

- 显示：PCF8591初始化 SCL SDA 设备地址
- 值输入：`SCL`, `SDA`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

## 全彩RGB（id=331, v0.0.2, 适用: stc8/stc32g）— 11 块

### `stc8_flag`

- 显示：标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出
- 下拉 `flag` 取值：0=0；1=1

### `stc8_rgb_qingchu`

- 显示：RGB清除 第 个到第 个
- 值输入：`X`, `Y`

### `stc8_rgb_qingchu1`

- 显示：全部清除

### `stc8_rgb_qingchu2`

- 显示：清除第 个RGB
- 值输入：`rgb_qingchu2`

### `stc8_rgb_rainbow`

- 显示：RGB呼吸灯效果 速度(1~255)
- 值输入：`WheelPos`

### `stc8_rgb_rainbowcycle`

- 显示：RGB流光溢彩 速度(1~255)
- 值输入：`WheelPos`

### `stc8_rgb_set_color`

- 显示：第 个RGB写入（1~255) R G B
- 值输入：`NUM`, `R`, `G`, `B`

### `stc8_rgb_setbrightness`

- 显示：设定LED亮度（1~255）
- 值输入：`liangdu`

### `stc8_rgb_show`

- 显示：更新RGBW显示

### `stc8_rgbhvs`

- 显示：第 个RGB灯珠 颜色盘角度(0~360) 饱和度
- 值输入：`mun`, `h`, `s`

### `stc8_rgbint`

- 显示：初始化RGB 引脚 共 个
- 值输入：`PIN`, `NUM`
- 自动包含：#define  #define 
- 生成代码：`define_#definedefine_#definedefine_RGB_PIN_MODE#define RGB_PIN_MODE  {M1&=~M0/=;} //value_pin推挽输出include_#include ""`

## 读写（id=659, v0.0.0, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 2 块

### `read`

- 显示：pin:
- 值输入：`pin`
- 自动包含：#define pin {
- 生成代码：`0x00xdefine_pin#define pin {M1/=M0&=~;} //高阻输入`

### `write`

- 显示：pin: val:
- 值输入：`pin`, `val`
- 自动包含：#define pin {
- 生成代码：`0x00xdefine_pin#define pin {M1&=~M0/=;} //推挽输出=`

## ST7735串口TFT屏驱动库（id=300, v0.01, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 17 块

### `st7735_draw_line`

- 显示：ST7735_TFT绘制线段 坐标X0 Y0 坐标X1 Y1 画笔粗细（0~2）
- 值输入：`x0`, `y0`, `x1`, `y1`, `yse`
- 自动包含： 
- 生成代码：`define_ST7735S_draw_linetft_ST7735S_draw_line1(,,,,,);`

### `st7735_tft_bmp`


### `st7735_tft_clear`

- 显示：ST7735_TFT清屏 背景画
- 值输入：`NAME`
- 自动包含：#include "mylib/ST7735_tftlcd.h"
- 生成代码：`include_ST7735S_12864#include "mylib/ST7735_tftlcd.h"tft_ST7735S_clear();//ST7735S_TFT清屏`

### `st7735_tft_draw_triangel`

- 显示：ST7735_TFT 坐标X0 Y0 坐标X1 Y1 坐标X2
- 值输入：`x0`, `y0`, `x1`, `y1`, `x2`, `y2`, `yse`
- 下拉 `NAME` 取值：绘制三角形=S_draw_triangel；填充三角形=S_fill_triangel
- 自动包含： 
- 生成代码：`define_ST7735S_draw_triangeltft_ST7735(,,,,,,);`

### `st7735_tft_gui_drawpoint`

- 显示：ST7735_TFT画点 坐标X0 Y0 画笔颜色
- 值输入：`x0`, `y0`, `yse`
- 自动包含：#include "mylib/ST7735S_tftlcd.h"
- 生成代码：`include_ST7735S_12864#include "mylib/ST7735S_tftlcd.h"tft_ST7735S_gui_drawpoint(,,);// 描述: 在指定位置画一个点。`

### `st7735_tft_init`

- 显示：ST7735_TFT初始化 像素大小X  Y 复位RST 片选CS 命令A0
- 值输入：`RST`, `CS`, `A0`, `SDA`, `SCL`
- 自动包含：#define ST7735S_TFT_LCD_RESET   #define ST7735S_TFT_LCD_RESET_OUT  {
- 生成代码：`define_ST7735S_RST#define ST7735S_TFT_LCD_RESETdefine_ST7735S_RST_OUT#define ST7735S_TFT_LCD_RESET_OUT  {M1&=~M0/=;}//推挽输出define_ST7735S_CS#define ST7735S_TFT_LCD_CSdefine_ST7735S_`

### `st7735_tft_show_bmp`

- 显示：ST7735_TFT显示图片 坐标X0 Y0 图片宽度 高度
- 值输入：`bmp`, `x0`, `y0`, `x1`, `y1`
- 自动包含： 
- 生成代码：`define_ST7735S_draw_bmp16tft_ST7735S_draw_bmp16(,,,,);// 描述: 显示16位的BMP图像`

### `st7735_tft_show_char`

- 显示：ST7735_TFT 显示字符 坐标X Y 字符色 背景色
- 值输入：`char`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_char(,,,,,,);`

### `st7735_tft_show_circle`

- 显示：ST7735_TFT 圆心坐标X0 Y0 半径 画笔颜色
- 值输入：`x0`, `y0`, `r`, `yse`
- 下拉 `FILL` 取值：绘制圆形=0；填充圆形=1
- 自动包含： 
- 生成代码：`define_ST7735S_draw_circletft_ST7735S_draw_circle(,,,,);`

### `st7735_tft_show_float`

- 显示：ST7735_TFT 显示小数 坐标X Y 字符色 背景色
- 值输入：`num`, `x`, `y`, `fse`, `bse`
- 下拉 `jdu` 取值：1=1；2=2；3=3；4=4
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_float(,,,,,,,);`

### `st7735_tft_show_font`

- 显示：ST7735_TFT 显示汉字 坐标X Y 字符色 背景色
- 值输入：`hzi`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16；24=24；32=32
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_fonttft_ST7735S_show_font(,,,,,);`

### `st7735_tft_show_line`

- 显示：ST7735_TFT 坐标X0 Y0 坐标X1 Y1 画笔颜色
- 值输入：`x0`, `y0`, `x1`, `y1`, `yse`
- 下拉 `NAME` 取值：绘制矩形框=S_draw_rectangle；填充矩形=S_fill_rectangle
- 自动包含： 
- 生成代码：`define_ST7735S_draw_linetft_ST7735(,,,,);`

### `st7735_tft_show_num`

- 显示：ST7735_TFT 显示数字 坐标X Y 字符色 背景色
- 值输入：`num`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_num(,,,,,,);`

### `st7735_tft_show_string`

- 显示：ST7735_TFT 显示字符串 坐标X Y 字符色 背景色
- 值输入：`char`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_string(,,,,,,);`

### `st7735_tft_yanse`

- 下拉 `yanse` 取值：白色=TFT_LCD_WHITE；黑色=TFT_LCD_BLACK；蓝色=TFT_LCD_BLUE；淡紫色=TFT_LCD_BRED；青蓝色=TFT_LCD_GBLUE；红色=TFT_LCD_RED；品红色=TFT_LCD_MAGENTA；绿色=TFT_LCD_GREEN；青色=TFT_LCD_CYAN；黄色=TFT_LCD_YELLOW；棕色=TFT_LCD_BROWN；棕红色=TFT_LCD_BRRED；灰色=TFT_LCD_GRAY；深蓝色=TFT_LCD_DARKBLUE；浅蓝色=TFT_LCD_LIGHTBLUE；灰蓝色=TFT_LCD_GRAYBLUE；浅绿色=TFT_LCD_LIGHTGREEN；浅灰色=TFT_LCD_LGRAY；浅灰蓝色=TFT_LCD_LGRAYBLUE；浅棕蓝色=TFT_LCD_LBBLUE

### `st7735_tft_yanse1`

- 下拉 `yanse` 取值：黑色=TFT_LCD_BLACK；白色=TFT_LCD_WHITE；蓝色=TFT_LCD_BLUE；淡紫色=TFT_LCD_BRED；青蓝色=TFT_LCD_GBLUE；红色=TFT_LCD_RED；品红色=TFT_LCD_MAGENTA；绿色=TFT_LCD_GREEN；青色=TFT_LCD_CYAN；黄色=TFT_LCD_YELLOW；棕色=TFT_LCD_BROWN；棕红色=TFT_LCD_BRRED；灰色=TFT_LCD_GRAY；深蓝色=TFT_LCD_DARKBLUE；浅蓝色=TFT_LCD_LIGHTBLUE；灰蓝色=TFT_LCD_GRAYBLUE；浅绿色=TFT_LCD_LIGHTGREEN；浅灰色=TFT_LCD_LGRAY；浅灰蓝色=TFT_LCD_LGRAYBLUE；浅棕蓝色=TFT_LCD_LBBLUE

### `tft_st7735_direction`

- 显示：屏幕旋转方向↺ 地址偏移X Y
- 下拉 `NAME` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#define TFT_LCD_DIZI_X   #define TFT_LCD_DIZI_Y  
- 生成代码：`define_ST7735S_TFT_LCD_DIZI_X#define TFT_LCD_DIZI_Xdefine_ST7735S_TFT_LCD_DIZI_Y#define TFT_LCD_DIZI_Ytft_ST7735S_direction(); //设置屏幕方向`

## 低功耗库（id=303, v2, 适用: stc12/stc15/stc8/stc16/stc32g）— 6 块

### `auto_freq`

- 显示：基准频率 GHZ
- 值输入：`PIN`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `explain`

- 显示：低压中断的调用请使用所有中断中的LVD进行调用，本库不提供关于中断的操作 S0,S1,S3分别为运行，停机，睡眠模式

### `readlvdf`

- 显示：(布尔值) 低压中断标志位状态

### `s0mode`

- 显示：S0运行模式 正常运行

### `s1shuimian`

- 显示：S1睡眠模式 仅cpu停止工作

### `s3shuimian`

- 显示：S3睡眠模式 除内存外全部停止工作

## 无线遥控（id=355, v0.0.1, 适用: stc8/stc16/stc32g）— 6 块

### `bluerf_1527_send`

- 显示：无线发送-1527 协议类型 地址(20位) 数据(4位)
- 值输入：`address`, `dat`
- 下拉 `nProtocol` 取值：1=1；2=2；3=3；4=4；5=5；6 (HT6P20B)=6；7 (HS2303-PT, i. e. used in AUKEY Remote)=7；8 (Conrad RS-200 RX)=8；9 (Conrad RS-200 TX)=9；10 (1ByOne Doorbell)=10；11 (HT12E)=11；12 (SM5212)=12；13 (公牛无线开关)=13；14 (Dooya DC1600)=14
- 自动包含：#include "
- 生成代码：`include_myLib_blueRF#include "myLib/blueRF.h"rf1527_send(,,);`

### `bluerf_2262_send`

- 显示：无线发送-2262 协议类型 数据(12位三态)
- 值输入：`sCodeWord`
- 下拉 `nProtocol` 取值：1=1；2=2；3=3；4=4；5=5；6 (HT6P20B)=6；7 (HS2303-PT, i. e. used in AUKEY Remote)=7；8 (Conrad RS-200 RX)=8；9 (Conrad RS-200 TX)=9；10 (1ByOne Doorbell)=10；11 (HT12E)=11；12 (SM5212)=12；13 (公牛无线开关)=13；14 (Dooya DC1600)=14
- 自动包含：#include "
- 生成代码：`include_myLib_blueRF#include "myLib/blueRF.h"rf2262_sendTriState(,);`

### `bluerf_dooya_cmd`

- 显示：无线遥控杜亚电机 地址(28位) 通道(4位)
- 值输入：`address`, `ch`
- 下拉 `cmd` 取值：正转=motorCW；反转=motorCCW；停止=motorStop；正向点动=motorInchingCW；反向点动=motorInchingCCW
- 自动包含：#include "
- 生成代码：`include_myLib_blueRF#include "myLib/blueRF.h"dooya_(,);`

### `bluerf_init`

- 显示：无线发送初始化 引脚
- 值输入：`PIN`
- 自动包含：#define BLUERF_SEND_PIN  #define BLUERF_SEND_PIN_OUT {
- 生成代码：`define_BLUERF_SEND_PIN#define BLUERF_SEND_PIN0x00xdefine_BLUERF_SEND_PIN_OUT#define BLUERF_SEND_PIN_OUT {M1&=~M0&=~;} //双向IO口include_myLib/blueRF#include "myLib/blueRF.h"`

### `bluerf_matchcode`

- 显示：无线遥控杜亚电机对码(P2键) 地址(28位) 通道(4位)
- 值输入：`address`, `ch`
- 自动包含：#include "
- 生成代码：`include_myLib_blueRF#include "myLib/blueRF.h"dooya_matchCode(,);`

### `bluerf_send_number`

- 显示：无线发送设置发送次数
- 值输入：`num`
- 自动包含：#define BLUERF_SEND_NUMBER 
- 生成代码：`define_BLUERF_SEND_NUMBER#define BLUERF_SEND_NUMBER`

## ST7735S串口TFT屏驱动库（id=266, v0.05, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 17 块

### `st7735s_draw_line`

- 显示：ST7735S_TFT绘制线段 坐标X0 Y0 坐标X1 Y1 画笔粗细（0~2）
- 值输入：`x0`, `y0`, `x1`, `y1`, `yse`
- 自动包含： 
- 生成代码：`define_ST7735S_draw_linetft_ST7735S_draw_line1(,,,,,);`

### `st7735s_tft_bmp`


### `st7735s_tft_clear`

- 显示：ST7735S_TFT清屏 背景画
- 值输入：`NAME`
- 自动包含：#include "mylib/ST7735S_tftlcd.h"
- 生成代码：`include_ST7735S_12864#include "mylib/ST7735S_tftlcd.h"tft_ST7735S_clear();//ST7735S_TFT清屏`

### `st7735s_tft_draw_triangel`

- 显示：ST7735S_TFT 坐标X0 Y0 坐标X1 Y1 坐标X2
- 值输入：`x0`, `y0`, `x1`, `y1`, `x2`, `y2`, `yse`
- 下拉 `NAME` 取值：绘制三角形=S_draw_triangel；填充三角形=S_fill_triangel
- 自动包含： 
- 生成代码：`define_ST7735S_draw_triangeltft_ST7735(,,,,,,);`

### `st7735s_tft_gui_drawpoint`

- 显示：ST7735S_TFT画点 坐标X0 Y0 画笔颜色
- 值输入：`x0`, `y0`, `yse`
- 自动包含：#include "mylib/ST7735S_tftlcd.h"
- 生成代码：`include_ST7735S_12864#include "mylib/ST7735S_tftlcd.h"tft_ST7735S_gui_drawpoint(,,);// 描述: 在指定位置画一个点。`

### `st7735s_tft_init`

- 显示：ST7735S_TFT初始化 像素大小X  Y 复位RST 片选CS 命令A0
- 值输入：`RST`, `CS`, `A0`, `SDA`, `SCL`
- 自动包含：#define ST7735S_TFT_LCD_RESET   #define ST7735S_TFT_LCD_RESET_OUT  {
- 生成代码：`define_ST7735S_RST#define ST7735S_TFT_LCD_RESETdefine_ST7735S_RST_OUT#define ST7735S_TFT_LCD_RESET_OUT  {M1&=~M0/=;}//推挽输出define_ST7735S_CS#define ST7735S_TFT_LCD_CSdefine_ST7735S_`

### `st7735s_tft_show_bmp`

- 显示：ST7735S_TFT显示图片 坐标X0 Y0 图片宽度 高度
- 值输入：`bmp`, `x0`, `y0`, `x1`, `y1`
- 自动包含： 
- 生成代码：`define_ST7735S_draw_bmp16tft_ST7735S_draw_bmp16(,,,,);// 描述: 显示16位的BMP图像`

### `st7735s_tft_show_char`

- 显示：ST7735S_TFT 显示字符 坐标X Y 字符色 背景色
- 值输入：`char`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_char(,,,,,,);`

### `st7735s_tft_show_circle`

- 显示：ST7735S_TFT 圆心坐标X0 Y0 半径 画笔颜色
- 值输入：`x0`, `y0`, `r`, `yse`
- 下拉 `FILL` 取值：绘制圆形=0；填充圆形=1
- 自动包含： 
- 生成代码：`define_ST7735S_draw_circletft_ST7735S_draw_circle(,,,,);`

### `st7735s_tft_show_float`

- 显示：ST7735S_TFT 显示小数 坐标X Y 字符色 背景色
- 值输入：`num`, `x`, `y`, `fse`, `bse`
- 下拉 `jdu` 取值：1=1；2=2；3=3；4=4
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_float(,,,,,,,);`

### `st7735s_tft_show_font`

- 显示：ST7735S_TFT 显示汉字 坐标X Y 字符色 背景色
- 值输入：`hzi`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16；24=24；32=32
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_fonttft_ST7735S_show_font(,,,,,);`

### `st7735s_tft_show_line`

- 显示：ST7735S_TFT 坐标X0 Y0 坐标X1 Y1 画笔颜色
- 值输入：`x0`, `y0`, `x1`, `y1`, `yse`
- 下拉 `NAME` 取值：绘制矩形框=S_draw_rectangle；填充矩形=S_fill_rectangle
- 自动包含： 
- 生成代码：`define_ST7735S_draw_linetft_ST7735(,,,,);`

### `st7735s_tft_show_num`

- 显示：ST7735S_TFT 显示数字 坐标X Y 字符色 背景色
- 值输入：`num`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_num(,,,,,,);`

### `st7735s_tft_show_string`

- 显示：ST7735S_TFT 显示字符串 坐标X Y 字符色 背景色
- 值输入：`char`, `x`, `y`, `fse`, `bse`
- 下拉 `ziti` 取值：12=12；16=16
- 下拉 `die` 取值：不叠加=0；叠加=1
- 自动包含： 
- 生成代码：`define_ST7735S_show_chartft_ST7735S_show_string(,,,,,,);`

### `st7735s_tft_yanse`

- 下拉 `yanse` 取值：白色=TFT_LCD_WHITE；黑色=TFT_LCD_BLACK；蓝色=TFT_LCD_BLUE；淡紫色=TFT_LCD_BRED；青蓝色=TFT_LCD_GBLUE；红色=TFT_LCD_RED；品红色=TFT_LCD_MAGENTA；绿色=TFT_LCD_GREEN；青色=TFT_LCD_CYAN；黄色=TFT_LCD_YELLOW；棕色=TFT_LCD_BROWN；棕红色=TFT_LCD_BRRED；灰色=TFT_LCD_GRAY；深蓝色=TFT_LCD_DARKBLUE；浅蓝色=TFT_LCD_LIGHTBLUE；灰蓝色=TFT_LCD_GRAYBLUE；浅绿色=TFT_LCD_LIGHTGREEN；浅灰色=TFT_LCD_LGRAY；浅灰蓝色=TFT_LCD_LGRAYBLUE；浅棕蓝色=TFT_LCD_LBBLUE

### `st7735s_tft_yanse1`

- 下拉 `yanse` 取值：黑色=TFT_LCD_BLACK；白色=TFT_LCD_WHITE；蓝色=TFT_LCD_BLUE；淡紫色=TFT_LCD_BRED；青蓝色=TFT_LCD_GBLUE；红色=TFT_LCD_RED；品红色=TFT_LCD_MAGENTA；绿色=TFT_LCD_GREEN；青色=TFT_LCD_CYAN；黄色=TFT_LCD_YELLOW；棕色=TFT_LCD_BROWN；棕红色=TFT_LCD_BRRED；灰色=TFT_LCD_GRAY；深蓝色=TFT_LCD_DARKBLUE；浅蓝色=TFT_LCD_LIGHTBLUE；灰蓝色=TFT_LCD_GRAYBLUE；浅绿色=TFT_LCD_LIGHTGREEN；浅灰色=TFT_LCD_LGRAY；浅灰蓝色=TFT_LCD_LGRAYBLUE；浅棕蓝色=TFT_LCD_LBBLUE

### `tft_st7735s_direction`

- 显示：屏幕旋转方向↺ 地址偏移X Y
- 下拉 `NAME` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#define TFT_LCD_DIZI_X   #define TFT_LCD_DIZI_Y  
- 生成代码：`define_ST7735S_TFT_LCD_DIZI_X#define TFT_LCD_DIZI_Xdefine_ST7735S_TFT_LCD_DIZI_Y#define TFT_LCD_DIZI_Ytft_ST7735S_direction(); //设置屏幕方向`

## MAX6675（id=114, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 2 块

### `max6675_init`

- 显示：MAX6675初始化 SCK CS SO
- 值输入：`SCK`, `CS`, `SO`
- 自动包含：#include "mylib/max6675.h" #define SOFTSPI_SCK_PIN  
- 生成代码：`include_max6675#include "mylib/max6675.h"define_SOFTSPI_SCK_PIN#define SOFTSPI_SCK_PINdefine_SOFTSPI_SCK_MODE#define SOFTSPI_SCK_MODE {M1&=~M0&=~;} //双向IO口define_MAX6675_CS#define `

### `max6675_read_temp`

- 显示：MAX6675读取温度
- 自动包含：#include "mylib/max6675.h"
- 生成代码：`include_max6675#include "mylib/max6675.h"max6675_read_temp()`

## BMP280（id=97, v0.0.5, 适用: c51/stc12/stc15/stc8/stc16/stc32g/stc32g144k）— 3 块

### `bmp280_i2c_pin`

- 生成代码：`undefinedstc32g144k`

### `bmp280_init`

- 显示：BMP280初始化 SCL SDA 设备地址
- 值输入：`SCL`, `SDA`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SDA 
- setup 注入：EAXFR = 1;//GPIO.h extended register access\n
- 生成代码：`undefinedstc32g144k5pin is not supported by STC32G144K GPIO.h:GPIO_PSCLSDAdefine_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SCL_OUT#define SO`

### `bmp280_read`

- 显示：BMP280读取
- 下拉 `state` 取值：气压=pressure；温度=temperature
- 自动包含：#include "mylib/bmp280.h"
- 生成代码：`include_BMP280#include "mylib/bmp280.h"bmp280_read_()`

## 万能I2C驱动（id=473, v0.0.3, 适用: stc12/stc15/stc8/stc16/stc32g）— 20 块

### `dmaiiccon`

- 显示：dma-iic功能配置 缓存大小 总字节数(低8位)
- 值输入：`dmai2caddr`, `dmai2crtsize`
- 自动包含：#define  #define 
- 生成代码：`define_DMA_DMARTXBUF#defineDMA_DMARTXBUFdefine_DMA_DMARTXSIZE#defineDMA_DMARTXSIZEdma_iic_config();`

### `dmaiicint`

- 显示：dma-iic初始化 设备地址   引脚
- 值输入：`dmai2caddr`
- 下拉 `pinset` 取值：SCL-P15/SDA-P14=0x80；SCL-P25/SDA-P24=0x90；SCL-P32/SDA-P33=0xB0
- 自动包含：#define  #define 
- 生成代码：`define_HARDIIC_IICX#defineHARDIIC_IICXdefine_DMA_SLAW#defineDMA_SLAWinclude_myLib_DMA_I2C#include "myLib/DMA_I2C.h"dma_iic_init();`

### `dmaiicinterr13`

- 显示：dma-iic处理中断 (放DMA_I2C中断13)
- 生成代码：`I2C_DMA_Interrupt();`

### `dmaiicinterr24`

- 显示：iic处理中断 (放I2C中断24)
- 生成代码：`I2C_Interrupt();`

### `dmaiicread`

- 显示：dma-iic读数据 寄存器地址  多少个字节
- 值输入：`dmai2caddr`, `dmai2crtsize`
- 生成代码：`DMA_I2C_ReadNbyte(,);`

### `dmaiicwrite`

- 显示：dma-iic写数据 寄存器地址  多少个字节
- 值输入：`dmai2caddr`, `dmai2crtsize`
- 生成代码：`DMA_WriteNbyte(,);`

### `i2c_acks`

- 显示：iic返回ack
- 生成代码：`softiic_ack();`

### `i2c_nacks`

- 显示：iic返回nack
- 生成代码：`softiic_nack();`

### `i2c_read_byte_cbak`

- 显示：iic读数据
- 生成代码：`softiic_read_byte()`

### `i2c_sends`

- 显示：iic发送  地址
- 值输入：`i2caddr`
- 生成代码：`softiic_send_byte();`

### `i2c_start`

- 显示：iic起始信号
- 生成代码：`softiic_start();`

### `i2c_stop`

- 显示：iic停止信号
- 生成代码：`softiic_stop();`

### `i2c_wait_acks`

- 显示：iic等待ack信号
- 生成代码：`softiic_wait_ack();`

### `i2c_wait_acksrebak`

- 显示：读iic等待ack信号(0对的)
- 生成代码：`softiic_wait_ack()`

### `i2c_zhidu_nby`

- 显示：模拟iic直读数据到数组 设备地址 寄存器 数组名 长度
- 值输入：`i2c_zhudizhi`, `i2c_jicunqi`, `i2c_shuzhuchangdu`
- 生成代码：`softiic_read_nbyte(,,,);`

### `i2c_zhixie_nby`

- 显示：模拟iic直写数组 设备地址 寄存器地址 数组名   数组长度
- 值输入：`i2c_zhudizhi`, `i2c_jicunqi`, `i2c_shuzhuchangdu`
- 生成代码：`softiic_write_nbyte(,,,);`

### `wniic_du`

- 显示：万能i2c读 设备区分名     寄存器地址
- 值输入：`dujicunaddr`
- 自动包含：uint8    wn_readbyte
- 生成代码：`var_declare_uint8    wn_readbyte_uint8 dcv__uint8 add) {uint8 dat; softiic_start_); softiic_send_byte_dcv_);       softiic_wait_ack_); softiic_send_byte_add); softiic_wait_ack_); s`

### `wniic_init`

- 显示：万能驱动IIC初始化:设备区分名  设备地址
- 值输入：`sladdr`
- 自动包含：#define  #include "
- 生成代码：`define_sladdr#definesladdrinclude_softiic#include "softiic.h"softiic_init();`

### `wniic_xie`

- 显示：万能i2c写 设备区分名  寄存器地址   寄存器值 
- 值输入：`xiejicunaddr`, `xiejicunchar`
- 自动包含：void  wn_writebyte
- 生成代码：`var_declare_void  wn_writebyte_uint8 dcv__uint8 add_ uint8 date){softiic_start_); softiic_send_byte_dcv_); softiic_wait_ack_); softiic_send_byte_add); softiic_wait_ack_); softiic_s`

### `wniicdev_suoming`

- 显示：-------------------说明----------------------- 默认SDA(P14),SCL(P15)跟随系统IIC设备 用系统的模拟I(软件)IIC初始化自定义引脚 为区分不同设备和正确使用， 请“设备区分名”初始化、读、写要一致

## PCF8563（id=229, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 11 块

### `pcf8563_clear_alarm`

- 显示：PCF8563清除闹钟标志
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h"pcf8563_clear_alarm();`

### `pcf8563_clear_timer`

- 显示：PCF8563清除倒计数标志
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h"pcf8563_clear_timer();`

### `pcf8563_date`

- 显示：年 月 日 周
- 值输入：`year`, `month`, `day`, `weekday`
- 生成代码：`"///"`

### `pcf8563_get_date_time`

- 显示：PCF8563读取数据
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h"pcf8563_get_date_time();`

### `pcf8563_init1`

- 显示：PCF8563初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `pcf8563_read`

- 显示：PCF8563获取
- 下拉 `state` 取值：年=year；月=month；日=day；周=weekday；时=hour；分=minute；秒=second
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h"pcf8563_get_()`

### `pcf8563_set_alarm`

- 显示：PCF8563设置闹钟       分 时 日 周
- 值输入：`min`, `hour`, `day`, `weekday`
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h"pcf8563_set_alarm(,,,);`

### `pcf8563_set_date_time`

- 显示：RTC设置时间 日期 时间
- 值输入：`date`, `time`
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h",,,,,,pcf8563_set_date_time();`

### `pcf8563_set_square_wave`

- 显示：PCF8563设置方波引脚输出 频率
- 下拉 `fre` 取值：32KHz=PCF8563_SQW_32KHZ；1024Hz=PCF8563_SQW_1024HZ；32Hz=PCF8563_SQW_32HZ；1Hz=PCF8563_SQW_1HZ；无输出=PCF8563_SQW_DISABLE
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h"pcf8563_set_square_wave();`

### `pcf8563_set_timer`

- 显示：PCF8563倒计数    数值 频率 模式
- 值输入：`value`
- 下拉 `fre` 取值：4096Hz=PCF8563_TMR_4096HZ；64Hz=PCF8563_TMR_64Hz；1Hz=PCF8563_TMR_1Hz；1/60Hz=PCF8563_TMR_1MIN
- 下拉 `mode` 取值：倒计数结束标志位有效时INT有效=0；INT脉冲有效=1
- 自动包含：#include "myLib/pcf8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/pcf8563.h"pcf8563_set_timer(,,);`

### `pcf8563_time`

- 显示：时 分 秒
- 值输入：`hour`, `minute`, `second`
- 生成代码：`""`

## HT1621（id=94, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 4 块

### `ht1621_clear`

- 显示：HT1621清屏
- 自动包含：#include "mylib/ht1621.h"
- 生成代码：`include_HT1621#include "mylib/ht1621.h"ht1621_clear();//清屏`

### `ht1621_init`

- 显示：HT1621初始化 CS RD WR DATA
- 值输入：`CS`, `RD`, `WR`, `DATA`
- 自动包含：#define HT1621_CS  #define HT1621_CS_MODE {
- 生成代码：`define_HT1621_CS#define HT1621_CSdefine_HT1621_CS_MODE#define HT1621_CS_MODE {M1&=~M0&=~;}//双向IO口define_HT1621_RD#define HT1621_RDdefine_HT1621_RD_MODE#define HT1621_RD_MODE {M1&=~`

### `ht1621_wr_all_data`

- 显示：HT1621连续写入 地址 长度 从
- 值输入：`addr`, `length`
- 自动包含：#include "mylib/ht1621.h"
- 生成代码：`include_HT1621#include "mylib/ht1621.h"ht1621_wr_all_data(,,);//HT1621连续写入`

### `ht1621_wr_one_data`

- 显示：HT1621写入 地址 数据
- 值输入：`addr`, `data`
- 自动包含：#include "mylib/ht1621.h"
- 生成代码：`include_HT1621#include "mylib/ht1621.h"ht1621_wr_one_data(,); //数据为低四位有效`

## 全彩灯珠（id=350, v0.0.3, 适用: stc8/stc32g）— 12 块

### `stc8_led_flag`

- 显示：标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出
- 下拉 `flag` 取值：0=0；1=1
- 生成代码：`led_flag();//标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出`

### `stc8_led_init`

- 显示：初始化 引脚 共 个
- 值输入：`PIN`, `NUM`
- 下拉 `ledluoji` 取值：RGB=0；RBG=1；BGR=2；BRG=3；GRB=4；GBR=5；RGBW=6
- 自动包含：#define  #define 
- setup 注入：led_init();
- 生成代码：`define_led_luoji#defineled_luojiled_init_);__初始化led_init();//初始化define_led_PIN__设置为LED的引脚#defineled_PIN//设置为LED的引脚define_led_NUMLEDS__设置灯珠数量#defineled_NUMLEDS//设置灯珠数量0x00xdefine_le`

### `stc8_led_qingchu`

- 显示：LED清除 第 个到第 个
- 值输入：`X`, `Y`
- 生成代码：`led_qingchu(,);`

### `stc8_led_qingchu1`

- 显示：全部清除
- 生成代码：`led_qingchu1();//清除LED颜色`

### `stc8_led_qingchu2`

- 显示：清除第 个LED
- 值输入：`led_qingchu2`
- 生成代码：`led_qingchu2();//清除第个LED颜色`

### `stc8_led_rainbow`

- 显示：LED呼吸灯效果 速度(1~255)
- 值输入：`WheelPos`
- 生成代码：`led_rainbow(255-);//呼吸灯效果`

### `stc8_led_rainbowcycle`

- 显示：LED流光溢彩 速度(1~255)
- 值输入：`WheelPos`
- 生成代码：`led_rainbowCycle(255-);//流光溢彩`

### `stc8_led_set_color`

- 显示：第 个LED写入（1~255) R G B
- 值输入：`NUM`, `R`, `G`, `B`
- 生成代码：`led_set_color(,,,,0);//写入第几个LED颜色`

### `stc8_led_set_w`

- 显示：第 个LED写入（1~255) W
- 值输入：`NUM`, `W`
- 生成代码：`led_set_color(,0,0,0,);//写入第几个LED暖色`

### `stc8_led_setbrightness`

- 显示：设定LED亮度（1~255）
- 值输入：`liangdu`
- 生成代码：`led_setBrightness();//设置LED亮度为`

### `stc8_led_show`

- 显示：更新LED显示
- 生成代码：`led_show();//更新LED显示`

### `stc8_ledhvs`

- 显示：第 个LED灯珠 颜色盘角度(0~360) 饱和度
- 值输入：`mun`, `h`, `s`
- 生成代码：`led_hvs(,,);`

## 软件定时器（id=474, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 4 块

### `tim_bool`

- 下拉 `bool` 取值：开启=1；关闭=0

### `tim_offon`

- 显示：软件定时器开关
- 值输入：`me`
- 生成代码：`TIM_=  0;flag_=`

### `tim_run`

- 显示：软件定时器 时间
- 值输入：`me`
- 语句槽：`NAME`
- 下拉 `tim` 取值：毫秒=10；秒=10000
- 生成代码：`NAMEif(flag_){if(TIM_>*){TIM_= 0;}}`

### `tim_zhuce`

- 显示：注册软件定时器(放在100微秒定时器中断)
- 自动包含：uint16 xdata TIM_ bit flag_
- 生成代码：`var_declare_uint16 xdata TIM_=0;uint16 xdata TIM_=0;var_declare_bit flag_=1;bit flag_=1;TIM_=TIM_+ 1;`

## HT1621_LCD（id=226, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 10 块

### `digitnums`

- 下拉 `PIN` 取值：1=0；2=1；3=2；4=3

### `ht1621_lcd_clear`

- 显示：HT1621液晶显示屏清屏
- 自动包含：#include "mylib/ht1621_lcd.h"
- 生成代码：`include_ht1621_lcd#include "mylib/ht1621_lcd.h"ht1621_lcd_clear();`

### `ht1621_lcd_clear_bit`

- 显示：HT1621液晶显示屏第 位清除
- 值输入：`nbit`
- 自动包含：#include "mylib/ht1621_lcd.h"
- 生成代码：`include_ht1621_lcd#include "mylib/ht1621_lcd.h"ht1621_lcd_clear_bit();`

### `ht1621_lcd_display_bit`

- 显示：HT1621液晶显示屏第 位显示 小数点
- 值输入：`digit`, `bit`, `dot`
- 自动包含：#include "mylib/ht1621_lcd.h"
- 生成代码：`include_ht1621_lcd#include "mylib/ht1621_lcd.h"ht1621_lcd_display_bit(,,);`

### `ht1621_lcd_display_float`

- 显示：HT1621液晶显示屏显示浮点数 精度（1~4）
- 值输入：`num`, `precision`
- 自动包含：#include "mylib/ht1621_lcd.h"
- 生成代码：`include_ht1621_lcd#include "mylib/ht1621_lcd.h"ht1621_lcd_display_float(,);`

### `ht1621_lcd_display_num`

- 显示：HT1621液晶显示屏显示整数
- 值输入：`num`
- 自动包含：#include "mylib/ht1621_lcd.h"
- 生成代码：`include_ht1621_lcd#include "mylib/ht1621_lcd.h"ht1621_lcd_display_num();`

### `ht1621_lcd_display_time`

- 显示：HT1621液晶显示屏显示时间 时 分 冒号
- 值输入：`t1`, `t2`, `point`
- 自动包含：#include "mylib/ht1621_lcd.h"
- 生成代码：`include_ht1621_lcd#include "mylib/ht1621_lcd.h"ht1621_lcd_display_time(,,);`

### `ht1621_lcd_init`

- 显示：HT1621液晶显示屏初始化 CS WR DATA
- 值输入：`CS`, `WR`, `DATA`
- 自动包含：#define HT1621_CS  #define HT1621_CS_MODE {
- 生成代码：`define_HT1621_CS#define HT1621_CSdefine_HT1621_CS_MODE#define HT1621_CS_MODE {M1&=~M0&=~;}//双向IO口define_HT1621_WR#define HT1621_WRdefine_HT1621_WR_MODE#define HT1621_WR_MODE {M1&=~`

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9；A=10；b=11；c=12；d=13；E=14；F=15；-=16；NONE=17

## TM1638按键&数码管（id=345, v0.0.3, 适用: stc12/stc15/stc8）— 11 块

### `stc8_tm1638_mun`

- 下拉 `NAME` 取值：按键1=1；按键2=2；按键3=3；按键4=4；按键5=5；按键6=6；按键7=7；按键8=8；按键9=9；按键10=10；按键11=11；按键12=12；按键13=13；按键14=14；按键15=15；按键16=16；按键17=17；按键18=18；按键19=19；按键20=20；按键21=21；按键22=22；按键23=23；按键24=24

### `stc8_tm1638_red_key`

- 值输入：`key`
- 生成代码：`read_zuhe_key(-1)`

### `stc8_tm1638begin`

- 显示：模块初始化 STB CLK DIO
- 值输入：`STB`, `CLK`, `DIO`
- 自动包含：#define  #define TM1638_STB_OUT  {
- 生成代码：`define_#definedefine_TM1638_STB_OUT#define TM1638_STB_OUT  {M1&=~M0/=;} //value_stb推挽输出define_#definedefine_TM1638_CLK_OUT#define TM1638_CLK_OUT {M1&=~M0/=;} //value_clk推挽输出define_`

### `stc8_tm1638brightness`

- 显示：调整亮度(0~7)
- 值输入：`brightness`
- 生成代码：`TM1638brightness();`

### `stc8_tm1638clear`

- 显示：数码管清屏

### `stc8_tm1638display_bit`

- 显示：数码管第 位显示(0~15) 小数点(0灭，1亮)
- 值输入：`digits`, `num`, `point1`

### `stc8_tm1638display_float`

- 显示：显示小数 精度(0~4)
- 值输入：`mun`, `precision`

### `stc8_tm1638display_num`

- 显示：显示数字
- 值输入：`num`

### `stc8_tm1638display_time`

- 显示：数码管显示时间 时 分 秒
- 值输入：`hour`, `inutem`, `second`

### `stc8_tm1638read_key`

- 显示：读取按键
- 生成代码：`TM1638read_key()`

### `stc8_tm1638write_all_led`

- 显示：写入所以LED
- 值输入：`flag`

## HC165输入扩展库（id=142, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 5 块

### `hc165_dudingshu`

- 显示：HC165读端口 8位数据
- 值输入：`NAME`
- 自动包含：#define 
- 生成代码：`define_H165_dd#defineH165_ddHC165_fetch_zdbyte()`

### `hc165_dudingwei`

- 显示：HC165读 第 端口 位电平。返回 0为低，1为高。
- 值输入：`DUAN`, `WEI`
- 自动包含：#define 
- 生成代码：`define_H165_dw#defineH165_dwHC165_fetch_zwbyte(,)`

### `hc165_dushuzu`

- 显示：HC165读到数组
- 自动包含：#define 
- 生成代码：`define_H165_dz#defineH165_dzHC165_fetch_all_byte();//165读所有端口到数组.`

### `hc165_duwei`

- 显示：HC165读 从低到高第 位电平。返回 0为低，1为高。
- 值输入：`WEI`
- 自动包含：#define 
- 生成代码：`define_H165_dw#defineH165_dwHC165_fetch_zwbyte((/8)+1,(%8))`

### `hc165_int`

- 显示：HC165_初始化 级联 个（这里设置1个端口在读的时候实际是从端口0开始的） SDA(9脚) RCK(1脚) SCK(2脚)
- 值输入：`NAME`, `sda`, `rck`, `sck`
- 自动包含：#define HC165_DS  #define HC165_DS_MODE {
- 生成代码：`define_OFTIIC_SDA#define HC165_DSdefine_OFTIIC_SDA_OUT#define HC165_DS_MODE {M1/=M0&=~;}//高阻输入define_OFTIIC_RCK#define HC165_STCPdefine_OFTIIC_RCK_OUT#define HC165_STCP_MODE {M1&=~`

## VL53L0X（id=66, v0.0.2, 适用: stc12/stc15/stc8/stc16/stc32g）— 2 块

### `vl53l0x_init`

- 显示：VL53L0X初始化 SCL SDA 设备地址
- 值输入：`SCL`, `SDA`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `vl53l0x_read_range_single_millimeters`

- 显示：VL53L0X读取测量结果
- 自动包含：#include "mylib/vl53l0x.h"
- 生成代码：`include_vl53l0x#include "mylib/vl53l0x.h"vl53l0x_read_range_single_millimeters()`

## 矩阵键盘扫描库（id=287, v0.02, 适用: stc12/stc15/stc8/stc16/stc32g/custom_51）— 5 块

### `key_jianzhibianl`

- 显示：读
- 下拉 `jianzhi` 取值：单按键值=0；组合键一=2；组合键二=1
- 自动包含：#include "myLib/matrixkey.h"//声明库头文件
- 生成代码：`include_matrixkey#include "myLib/matrixkey.h"//声明库头文件key_datajieguo[]`

### `key_jisuanzhi`

- 显示：矩阵键盘读动作码（建议10-30MS扫描一次键值） 设置共 排按键
- 语句槽：`yinjiao`
- 自动包含：#include "myLib/matrixkey.h"//声明库头文件 #define KEY_ZU  
- 生成代码：`yinjiaoinclude_matrixkey#include "myLib/matrixkey.h"//声明库头文件definit_KEY_ZU#define KEY_ZUkey_yingjiaouint8 key_yingjiao()     {       uint8 i;i= key_jianzhijs();       return  i;   `

### `key_pyingjiao`

- 显示：读键盘 第 排 片选 按键端口
- 值输入：`keyp`, `key`
- 生成代码：`TRUEKEY_PM1/=M0/=;//开漏输出= 0;     delay1us();= 1;KEY_PPM1=0xff;M0=0x00; //高阻输入key_saomiaoaj(,~);`

### `key_shuoming`

- 显示：键盘扫描返回动作值， 0无动作 1按键单击 2按键双击 3长按连续回报 4长按松开 单按键响应时读《单按键值》即可，返回5时为二组合键读《组合键二》+《单按键值》 返回6时为三组合键读《组合键一》+《组合键二》+《单按键值》

### `key_syingjiao`

- 显示：读键盘 第 排 片选 按键引脚
- 值输入：`keyp`, `key7`, `key6`, `key5`, `key4`, `key3`, `key2`, `key1`, `key0`
- 生成代码：`TRUETRUETRUETRUETRUETRUETRUETRUEKEY_7PM1/=M0&=~;//高阻输入((!)<<7)/KEY_6PM1/=M0&=~;//高阻输入((!)<<6)/KEY_5PM1/=M0&=~;//高阻输入((!)<<5)/KEY_4PM1/=M0&=~;//高阻输入((!)<<4)/KEY_3PM1/=M0&=~;//高阻输入((`

## 8位MAX7219数码管（id=292, v0.0.2, 适用: stc15/stc8/stc32g）— 8 块

### `init_max7219`

- 显示：MAX7219初始化 CLK CS DIN
- 值输入：`CLK`, `CS`, `DIN`
- 自动包含：#define  #define Max7219_pinCLK_MODE {
- 生成代码：`define_#definedefine_Max7219_pinCLK_MODE#define Max7219_pinCLK_MODE {M1&=~M0/=;} //value_clk推挽输出define_#definedefine_Max7219_pinCS_MODE#define Max7219_pinCS_MODE {M1&=~M0/=;} //val`

### `liangdu`

- 显示：亮度
- 下拉 `liangdu` 取值：1=0x01；2=0x02；3=0x03；4=0x04；5=0x05；6=0x06；7=0x07；8=0x08；9=0x09；10=0x0a；11=0x0b；12=0x0c；13=0x0d；14=0x0e；15=0x0f

### `max7219_float`

- 显示：显示浮点(-999999.9~99999999) 小数位
- 值输入：`num`
- 下拉 `precision` 取值：1=1；2=2；3=3；4=4

### `max7219_time1`

- 显示：显示日期 年 月 日
- 值输入：`hour`, `minute`, `second`

### `max7219_time2`

- 显示：显示时间 时 分 秒
- 值输入：`hour`, `minute`, `second`

### `qingchu`

- 显示：清除第 位到 第 位
- 值输入：`qing`, `chu`

### `smg_display_num`

- 显示：显示整数（-9999999~99999999）
- 值输入：`num`

### `write_max7219`

- 显示：第 个 显示数字 小数点(0关,1开)
- 值输入：`address`, `dat`, `point`

## ST7789彩屏触摸（id=367, v0.0.2, 适用: stc8/stc16）— 5 块

### `st7789_touch_get_point`

- 显示：ST7789彩屏触摸刷新数据
- 生成代码：`var_declare_uint16 _tp[3];uint16 _tp[3];ST7789_touch_get_point(_tp);`

### `st7789_touch_get_tp01`

- 显示：ST7789彩屏触摸读取 的坐标
- 下拉 `type` 取值：x=0；y=1
- 生成代码：`var_declare_uint16 _tp[3];uint16 _tp[3];_tp[]`

### `st7789_touch_get_tp2`

- 显示：ST7789彩屏触摸读取压力值
- 生成代码：`var_declare_uint16 _tp[3];uint16 _tp[3];_tp[2]`

### `st7789_touch_init`

- 显示：ST7789彩屏触摸初始化   引脚XP XM YP YM
- 值输入：`xp`, `xm`, `yp`, `ym`
- 下拉 `type` 取值：校准=1；不校准=0
- 自动包含：#define  #define 
- 生成代码：`define_ST7789_DRAW_CIRCLE#defineST7789_DRAW_CIRCLEdefine_ST7789_SHOW_FONT12#defineST7789_SHOW_FONT12define_ST7789_SHOW_FONT16#defineST7789_SHOW_FONT16define_ST7789_TOUCH_XP_PIN#def`

### `st7789_touch_read_raw_x`

- 显示：ST7789彩屏触摸读取 的AD值
- 下拉 `type` 取值：x=1；y=0
- 生成代码：`ST7789_touch_read_raw_()`

## 免断电下载（id=468, v0.0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 3 块

### `runwhil`

- 显示：执行自动下载
- 下拉 `ckzdxz` 取值：串1=if(UART1_GET_RX_FLAG){if(SBUF){IAP_CONTR |= 0x60;}UART1_CLEAR_RX_FLAG;}；串2=if(UART2_GET_RX_FLAG){if(S2BUF){IAP_CONTR |= 0x60;}UART2_CLEAR_RX_FLAG;}；串3=if(UART3_GET_RX_FLAG){if(S3BUF){IAP_CONTR |= 0x60;}UART3_CLEAR_RX_FLAG;}；串4=if(UART4_GET_RX_FLAG){if(S4BUF){IAP_CONTR |= 0x60;}UART4_CLEAR_RX_FLAG;}

### `smmshu`

- 显示：说明：放在执行里，先烧写一次。之后免重启免断电下载，可带电池下载

### `uarinit`

- 显示：串口初始化
- 下拉 `NAME` 取值：串1-rx30/tx31=  uart_init(UART_1, UART1_RX_P30, UART1_TX_P31, 9600, TIM_1);//初始化串口；串1-rx36/tx37=  uart_init(UART_1, UART1_RX_P36, UART1_TX_P37, 9600, TIM_1);//初始化串口；串1-rx16/tx17=  uart_init(UART_1, UART1_RX_P16, UART1_TX_P17, 9600, TIM_1);//初始化串口；串1-rx43/tx44=  uart_init(UART_1, UART1_RX_P43, UART1_TX_P44, 9600, TIM_1);//初始化串口；串2-rx10/tx11=  uart_init(UART_2, UART2_RX_P10, UART2_TX_P11, 9600, TIM_2);//初始化串口；串2-rx46/tx47=  uart_init(UART_2, UART2_RX_P46, UART2_TX_P47, 9600, TIM_2);//初始化串口；串3-rx00/tx01=  uart_init(UART_3, UART3_RX_P00, UART3_TX_P01, 9600, TIM_3);//初始化串口；串3-rx50/tx51=  uart_init(UART_3, UART3_RX_P50, UART3_TX_P51, 9600, TIM_3);//初始化串口；串4-rx02/tx03=  uart_init(UART_4, UART4_RX_P02, UART4_TX_P03, 9600, TIM_4);//初始化串口；串4-rx52/tx53=  uart_init(UART_4, UART4_RX_P52, UART4_TX_P53, 9600, TIM_4);//初始化串口
- 自动包含：#include 
- 生成代码：`include_lib_UART#include"lib/UART.h"`

## HC595四位数码管（id=541, v0.0.2, 适用: c51/stc15/stc8/stc32g）— 3 块

### `init_hc595`

- 显示：H595初始化 DIO RCK SCK
- 值输入：`DIO`, `RCK`, `SCK`
- 自动包含：#define  #define DIO_MODE {
- setup 注入：Init_HC595();
- 生成代码：`define_DIO#defineDIO0x00xdefine_DIO_MODE#define DIO_MODE {M1&=~M0/=;} //推挽输出define_RCK#defineRCK0x00xdefine_RCK_MODE#define RCK_MODE {M1&=~M0/=;} //推挽输出define_SCK#defineSCK0x00xdef`

### `led4_display`

- 显示：显示数据 第一位 第二位 第三位 第四位
- 值输入：`one`, `tow`, `three`, `four`
- 生成代码：`LED4_Display (,,,);`

### `led4_display2`

- 显示：显示数据
- 值输入：`data`
- 生成代码：`LED4_Display2 ();`

## 编程辅助_沿操作（id=294, v0.0.2, 适用: c51/stc12/stc15/stc8）— 4 块

### `pcon_pd`

- 显示：掉电模式

### `yan_mo_kuai`

- 显示：沿模块 字节
- 值输入：`shujv`
- 自动包含：\n
- 生成代码：`var_declare_var_declare_var_declare_var_declare_`

### `yan_s`

- 显示：上升沿
- 值输入：`shujv`
- 自动包含：\n
- 生成代码：`var_declare_var_declare_var_declare_var_declare_`

### `yan_x`

- 显示：下降沿
- 值输入：`shujv`
- 自动包含：\n
- 生成代码：`var_declare_var_declare_var_declare_var_declare_`

## TM1637_6位显示（id=275, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 8 块

### `bit_digitnums_f`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4；5=5；6=6

### `bit_inout_onoff_f`

- 下拉 `PIN` 取值：亮=1；灭=0

### `bit_math_number_bit_f`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm1637_6bit_clear_f`

- 显示：TM1637清除
- 自动包含：#include "mylib/TM1637_6bit.h"
- 生成代码：`include_TM1637#include "mylib/TM1637_6bit.h"TM1637_clear();//TM1637清除`

### `tm1637_6bit_displaybit_f`

- 显示：TM1637第 位显示 小数点
- 值输入：`digit`, `bit`, `dot`
- 自动包含：#include "mylib/TM1637_6bit.h"
- 生成代码：`include_TM1637#include "mylib/TM1637_6bit.h"TM1637_displayBit(,,);`

### `tm1637_6bit_displaynum_f`

- 显示：TM1637显示数字
- 值输入：`num`
- 自动包含：#include "mylib/TM1637_6bit.h"
- 生成代码：`include_TM1637#include "mylib/TM1637_6bit.h"TM1637_displayNum();`

### `tm1637_6bit_displaytime_f`

- 显示：TM1637显示 时 分 秒
- 值输入：`h`, `m`, `s`
- 自动包含：#include "mylib/TM1637_6bit.h"
- 生成代码：`include_TM1637#include "mylib/TM1637_6bit.h"TM1637_displayTime(,,);//显示时间`

### `tm1637_6bit_init_f`

- 显示：TM1637初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define TM1637_SCL_6bit  #define TM1637_SCL_OUT_6bit {
- 生成代码：`define_TM1637_SCL#define TM1637_SCL_6bitdefine_TM1637_SCL_OUT#define TM1637_SCL_OUT_6bit {M1&=~M0/=;}//推挽输出define_TM1637_SDA#define TM1637_SDA_6bitdefine_TM1637_SDA_IN#define TM163`

## gps（id=411, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 10 块

### `gp_whileok`

- 显示：解析数据(运行)
- 生成代码：`gpswhiles();`

### `gps_gd`

- 显示：读(带小数)

### `gps_init`

- 显示：gps初始化 --读数据串口
- 下拉 `gps_uart` 取值：串口1/R30-T31=uart_init(UART_1, UART1_RX_P30, UART1_TX_P31, 9600, TIM_1);；串口1/R36-T37=uart_init(UART_1, UART1_RX_P36, UART1_TX_P37, 9600, TIM_1);；串口1/R16-T17=uart_init(UART_1, UART1_RX_P16, UART1_TX_P17, 9600, TIM_1);；串口1/R43-T44=uart_init(UART_1, UART1_RX_P43, UART1_TX_P44, 9600, TIM_1);；串口2/R10-T11=uart_init(UART_2, UART2_RX_P10, UART2_TX_P11, 9600, TIM_2);；串口2/R46-T47=uart_init(UART_2, UART2_RX_P46, UART2_TX_P47, 9600, TIM_2);；串口3/R00-T01=uart_init(UART_3, UART3_RX_P00, UART3_TX_P01, 9600, TIM_3);；串口3/R50-T51=uart_init(UART_3, UART3_RX_P50, UART3_TX_P51, 9600, TIM_3);；串口4/R02-T03=uart_init(UART_4, UART4_RX_P02, UART4_TX_P03, 9600, TIM_4);；串口4/R52-T53=uart_init(UART_4, UART4_RX_P52, UART4_TX_P53, 9600, TIM_4);
- 下拉 `duuart` 取值：串口1=GPSUART1；串口2=GPSUART2；串口3=GPSUART3；串口4=GPSUART4
- 自动包含：#define  #include "
- 生成代码：`define_#defineinclude_lib_UART#include "lib/UART.h"include_myLib_gps#include "myLib/gps.h"gpsmain();`

### `gps_read_jw`

- 显示：读(带小数)

### `gps_read_numb`

- 显示：卫星数
- 生成代码：`weixingshu`

### `gps_read_shijian`

- 显示：显示

### `gps_read_usr`

- 显示：刷新数据(中断)
- 生成代码：`gps_zhongduan();`

### `gps_shuomingshu_dxnb`

- 显示：判断东西南北(字符)-说明：‘B’是北，‘N’是南，‘X’是西，‘D’是东

### `jwfanx`

- 显示：判断东西南北(字符)
- 生成代码：`gpfangxiang`

### `xyzfangxiang`

- 显示：读(带小数)

## NOKIA5110（id=103, v0.0.4, 适用: stc12/stc15/stc8/stc16/stc32g）— 14 块

### `nokia5110_clear`

- 显示：NOKIA5110清屏
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_clear();//NOKIA5110清屏`

### `nokia5110_display`

- 显示：NOKIA5110更新显示
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_display();//NOKIA5110更新显示`

### `nokia5110_fill`

- 显示：NOKIA5110填充 坐标X Y 到 X
- 值输入：`x0`, `y0`, `x1`, `y1`, `pixel`
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_fill(,,,,);`

### `nokia5110_init`

- 显示：NOKIA5110初始化 RST CE DC LIGHT SCK
- 值输入：`RST`, `CE`, `DC`, `LIGHT`, `SCK`, `MISO`, `MOSI`
- 自动包含：#define SOFTSPI_SCK_PIN   #define SOFTSPI_MISO_PIN 
- 生成代码：`define_SOFTSPI_SCK_PIN#define SOFTSPI_SCK_PINdefine_SOFTSPI_MISO_PIN#define SOFTSPI_MISO_PINdefine_SOFTSPI_MOSI_PIN#define SOFTSPI_MOSI_PINdefine_NOKIA5110_RST#define NOKIA5110_RST`

### `nokia5110_show_bmp`

- 显示：NOKIA5110显示图片 坐标X Y 到 X
- 值输入：`x0`, `y0`, `x1`, `y1`
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_bmp(,,,,);`

### `nokia5110_show_char`

- 显示：NOKIA5110显示字符 坐标X Y
- 值输入：`char`, `x`, `y`
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_char(,,);//显示一个字符`

### `nokia5110_show_circle`

- 显示：NOKIA5110画圆 坐标X Y 半径
- 值输入：`x`, `y`, `r`, `pixel`
- 下拉 `state` 取值：空心=0；实心=1
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_circle(,,,,);`

### `nokia5110_show_float`

- 显示：NOKIA5110显示小数 精度 坐标X Y
- 值输入：`num`, `precision`, `x`, `y`
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_float(,,,);//显示小数`

### `nokia5110_show_font`

- 显示：NOKIA5110显示汉字 坐标X Y 字体大小
- 值输入：`string`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_font(,,);`

### `nokia5110_show_line`

- 显示：NOKIA5110画线 坐标X Y 到 X
- 值输入：`x0`, `y0`, `x1`, `y1`, `pixel`
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_line(,,,,);`

### `nokia5110_show_num`

- 显示：NOKIA5110显示数字 坐标X Y
- 值输入：`num`, `x`, `y`
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_num(,,);//在指定位置显示数字`

### `nokia5110_show_rectangle`

- 显示：NOKIA5110绘制矩形 坐标X Y 到 X
- 值输入：`x0`, `y0`, `x1`, `y1`, `pixel`
- 下拉 `state` 取值：空心=show；实心=fill
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110__rectangle(,,,,);`

### `nokia5110_show_string`

- 显示：NOKIA5110显示字符串 坐标X Y
- 值输入：`string`, `x`, `y`
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110_show_string(,,);//显示一串字符串`

### `nokia5110_show_triangel`

- 显示：NOKIA5110绘制三角形 坐标X Y 到 X
- 值输入：`x0`, `y0`, `x1`, `y1`, `x2`, `y2`, `pixel`
- 下拉 `state` 取值：空心=show；实心=fill
- 自动包含：#include "mylib/nokia5110.h"
- 生成代码：`include_nokia5110#include "mylib/nokia5110.h"nokia5110__triangel(,,,,,,);`

## 置位指令（id=296, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 2 块

### `zhi_0`

- 显示：置0 位
- 值输入：`NAME`, `PIN`

### `zhi_1`

- 显示：置1 位
- 值输入：`NAME`, `PIN`

## PS2摇杆库(查表版本)（id=551, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 2 块

### `ps2_x_jisuan001`

- 显示：PS2摇杆 通道的角度值 x轴ADC值 y轴ADC值 ADC精度 坐标
- 值输入：`ADC1`, `ADC2`
- 下拉 `ADS` 取值：8位256=256；9位512=512；10位1024=1024；11位2048=2048；12位4096=4096
- 下拉 `JING` 取值：正常=0；镜像=1
- 自动包含：#include "myLib/PS21_xx.h"//声明库头文件 xdata PS2_HC PS2HC_
- 生成代码：`include_PS21#include "myLib/PS21_xx.h"//声明库头文件defin_PS2HC_xdata PS2_HC PS2HC_= {0,0,,,};//声明PS2通道全局结构体缓存PS2_weijishuan(,, &PS2HC_)`

### `ps2_x_lidu001`

- 显示：PS2摇杆 通道 必须在角度计算完后马上读取才是这个角度的推力值
- 下拉 `NAME1` 取值：力度值=.PS2_lidu；角度值=.PS2_jiaodu
- 自动包含：#include "myLib/PS2_xx1.h"//声明库头文件
- 生成代码：`include_PS21#include "myLib/PS2_xx1.h"//声明库头文件PS2HC_`

## 自定义中断（id=472, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 15 块

### `int_adc`

- 显示：ADC中断
- 下拉 `tt_adc` 取值：ADC=5

### `int_c_l`

- 显示：总线中断
- 下拉 `tt_cl` 取值：CANBUS1=28；CANBUS2=29；LINBUS=30

### `int_cmp`

- 显示：CMP中断
- 下拉 `tt_cmp` 取值：cmp=21

### `int_dma`

- 显示：DMA中断
- 下拉 `tt_dma` 取值：ADC=48；SPI=49；UR1T=50；UR1R=51；UR2T=52；UR2R=53；UR3T=54；UR3R=55；UR4T=56；UR4R=57；LCM=58；I2C_T=60；I2C_R=61；I2S_T=63；I2S_R=64；M2M=47

### `int_gpio`

- 显示：外部引脚中断
- 下拉 `tt_tim` 取值：P32中断0=0；P33中断1=2；P36中断2=10；P37中断3=11；P30中断4=16；P1端口中断=38；P2端口中断=39；P3端口中断=40；P4端口中断=41；P5端口中断=42；P6端口中断=43；P7端口中断=44

### `int_iic`

- 显示：I2C-I2S中断
- 下拉 `tt_i2c` 取值：I2C=24；I2S=62

### `int_lcm`

- 显示：LCM中断
- 下拉 `tt_lcm` 取值：LCM=59

### `int_lvd`

- 显示：LVD中断
- 下拉 `tt_lvd` 取值：LVD=0

### `int_pwma`

- 显示：pwm中断
- 下拉 `tt_pwm` 取值：pwmA中断1=7；pwmA中断2=26；pwmB中断1=27

### `int_rtc`

- 显示：RTC中断
- 下拉 `tt_rtc` 取值：RTC=36

### `int_spi`

- 显示：SPI中断
- 下拉 `tt_spi` 取值：SPI=9

### `int_tim`

- 显示：定时器中断
- 下拉 `tt_tim` 取值：定时器0=1；定时器1=3；定时器2=12；定时器3=19；定时器4=20

### `int_uart`

- 显示：串口中断
- 下拉 `tt_uart` 取值：串口1=4；串口2=8；串口3=17；串口=18

### `int_usb`

- 显示：USB中断
- 下拉 `tt_usb` 取值：usb=24

### `zhongduan_int`

- 显示：自定义中断_名称   寄存器组
- 值输入：`zhongduan_int_num`, `zhongduan_int_using`
- 语句槽：`zhongduan_int_run`
- 自动包含：void  
- 生成代码：`zhongduan_int_runvar_declare_void_void)interruptusing{}void(void)interruptusing{}`

## lm全彩灯珠（id=354, v0.0.5, 适用: stc8/stc32g）— 12 块

### `stc8_led_flag`

- 显示：标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出
- 下拉 `flag` 取值：0=0；1=1
- 生成代码：`led_flag();//标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出`

### `stc8_led_init`

- 显示：初始化 引脚 共 个
- 值输入：`PIN`, `NUM`
- 下拉 `ledluoji` 取值：RGB=0；RBG=1；BGR=2；BRG=3；GRB=4；GBR=5；RGBW=6
- 自动包含：#define  #define 
- setup 注入：led_init();
- 生成代码：`define_led_luoji#defineled_luojiled_init_);__初始化led_init();//初始化define_led_PIN__设置为LED的引脚#defineled_PIN//设置为LED的引脚define_led_NUMLEDS__设置灯珠数量#defineled_NUMLEDS//设置灯珠数量0x00xdefine_le`

### `stc8_led_qingchu`

- 显示：LED清除 第 个到第 个
- 值输入：`X`, `Y`
- 生成代码：`led_qingchu(,);`

### `stc8_led_qingchu1`

- 显示：全部清除
- 生成代码：`led_qingchu1();//清除LED颜色`

### `stc8_led_qingchu2`

- 显示：清除第 个LED
- 值输入：`led_qingchu2`
- 生成代码：`led_qingchu2();//清除第个LED颜色`

### `stc8_led_rainbow`

- 显示：LED呼吸灯效果 速度(1~255)
- 值输入：`WheelPos`
- 生成代码：`led_rainbow(255-);//呼吸灯效果`

### `stc8_led_rainbowcycle`

- 显示：LED流光溢彩 速度(1~255)
- 值输入：`WheelPos`
- 生成代码：`led_rainbowCycle(255-);//流光溢彩`

### `stc8_led_set_color`

- 显示：第 个LED写入（1~255) R G B
- 值输入：`NUM`, `R`, `G`, `B`
- 生成代码：`led_set_color(,,,,0);//写入第几个LED颜色`

### `stc8_led_set_w`

- 显示：第 个LED写入（1~255) W
- 值输入：`NUM`, `W`
- 生成代码：`led_set_color(,0,0,0,);//写入第几个LED暖色`

### `stc8_led_setbrightness`

- 显示：设定LED亮度（1~255）
- 值输入：`liangdu`
- 生成代码：`led_setBrightness();//设置LED亮度为`

### `stc8_led_show`

- 显示：更新LED显示
- 生成代码：`led_show();//更新LED显示`

### `stc8_ledhvs`

- 显示：第 个LED灯珠 颜色盘角度(0~360) 饱和度
- 值输入：`mun`, `h`, `s`
- 生成代码：`led_hvs(,,);`

## tm1637读取按键（id=347, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 1 块

### `tm1637key`

- 显示：tm1637读取按键
- 自动包含：unsigned char ScanKey(void) {unsigned char rekey,i;tm1637_start();tm1637_send_byte(0x42);tm1637_wait_ack(); TM1637_SDA=1;for(i=0;i<8;i++){ TM1637_SCL=0;rekey=rekey>>1;tm1637_delay_us(30);TM1637_SCL=1;if(TM1637_SDA){rekey=rekey|0x80;}else{rekey=rekey|0x00;}tm1637_delay_us(30);}tm1637_wait_ack();tm1637_stop(); return (rekey);}
- 生成代码：`var_declare_unsigned char ScanKey_void) {unsigned char rekey_i;tm1637_start_);tm1637_send_byte_0x42);tm1637_wait_ack_); TM1637_SDA=1;for_i=0;i<8;i++){ TM1637_SCL=0;rekey=rekey>>1;t`

## 一键开发库（id=611, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 9 块

### `ku_baohan`

- 显示：一级主框  名称 包含
- 语句槽：`baohan`
- 生成代码：`baohan<block type=""></block>`

### `ku_kongjiang`

- 显示：控件   数据
- 值输入：`ku_types_names`
- 下拉 `ku_kong` 取值：引脚=PIN；数字=NUM；文本=TEXT
- 生成代码：`<field name=""></field>`

### `ku_pintypeisme_define`

- 显示：多功能引脚定义 放(生成预处理代码) 这个可用多次-- ----宏定义名----- 前标记(可空) define的名称
- 值输入：`PIN`
- 下拉 `pin_types1` 取值：双向IO口/推挽输出=M1&=~；开漏输出/高阻输入=M1|=
- 下拉 `pin_types2` 取值：双向IO口/高阻输入=M0&=~；推挽输出/开漏输出=M0|=
- 下拉 `pin_types3` 取值：双向IO口=双向IO口；推挽输出=推挽输出；开漏输出=开漏输出；高阻输入=高阻输入
- 生成代码：`defineBlockly.Arduino.definitions_['define_'] = '#define{' +_port + '' +_pin + ';' +_port + '' +_pin + ';}//' + value_+ '';`

### `ku_pintypeisme_hongss`

- 显示：放(生成预处理代码) 宏定义名 指向
- 值输入：`hhzhix`
- 生成代码：`Blockly.Arduino.definitions_['define_] = '#define  ' + '' + ''`

### `ku_pintypeisme_include`

- 显示：头文件 路径 名 类型
- 下拉 `llbzi` 取值：mylib=mylib/；lib=lib/；空=  
- 生成代码：`Blockly.Arduino.definitions_['include_'] = '#include "."';`

### `ku_shadowtype`

- 显示：三级控件映射名 控件映射
- 语句槽：`ku_shadow`
- 下拉 `ku_kj_tys` 取值：引脚=pins_digital；端口=ports；pwm引脚=pins_pwm；adc引脚=pins_adc；文本=text；字符=text_char；数字=math_number
- 生成代码：`ku_shadow<shadow type=""></shadow>`

### `ku_values`

- 显示：二级框内的定义 名 值
- 语句槽：`ku_t_val`
- 生成代码：`ku_t_val<value name=""></value>`

### `ku_yu_chuli_daima`

- 显示：代码放(生成预处理代码)框 这个只用一次            宏定义 预处理代码 放(引脚或变量：)
- 值输入：`KU_PIN`
- 语句槽：`pin_and_types`
- 生成代码：`pin_and_typesvar_port = value_.slice(0, 2);var_pin = 0x01 << value_.slice(3);if (_pin < 0x10) {_pin = '0x0' +_pin.toString(16);        } else {_pin = '0x' +_pin.toString(16);      `

### `ku_yuju`

- 显示：语句输入  名称
- 语句槽：`ku_yj_val`
- 生成代码：`ku_yj_val<statements name=""></statements>`

## 全彩RGBW（id=260, v0.0.2, 适用: stc8）— 9 块

### `rgbw_qingchu1`

- 显示：全部清除

### `rgbw_qingchu2`

- 显示：清除第 个RGBW
- 值输入：`rgbw_qingchu2`

### `rgbw_show`

- 显示：更新RGBW显示

### `stc8_rgbw_qingchu`

- 显示：RGBW清除 第 个到第 个
- 值输入：`X`, `Y`

### `stc8_rgbw_rainbow`

- 显示：RGBW呼吸灯效果 速度(1~255)
- 值输入：`WheelPos`

### `stc8_rgbw_rainbowcycle`

- 显示：RGBW流光溢彩 速度(1~255)
- 值输入：`WheelPos`

### `stc8_rgbw_set_color`

- 显示：第 个RGBW写入（1~255) R G B W
- 值输入：`NUM`, `R`, `G`, `B`, `W`

### `stc8_rgbw_setbrightness`

- 显示：设定LED亮度（1~255）
- 值输入：`liangdu`

### `stc8_rgbwint`

- 显示：初始化RGBW 引脚 共 个
- 值输入：`PIN`, `NUM`
- 自动包含：#define  #define 
- 生成代码：`define_#definedefine_#definedefine_RGBW_PIN_MODE#define RGBW_PIN_MODE  {M1&=~M0/=;} //推挽输出include_#include ""`

## WS2812（id=394, v0.0.2, 适用: ch32v003）— 12 块

### `ch32v_ws2812_pixel_clear`

- 显示：RGB清除在
- 值输入：`port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.pixel_clear();`

### `ch32v_ws2812_pixel_init`

- 显示：初始化RGB共 个在
- 值输入：`num_leds`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.pixel_init();`

### `ch32v_ws2812_pixel_set_all_color`

- 显示：全部RGB写入 亮度 (0~255) 在
- 值输入：`light`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.setBrightness();WS2812_.pixel_set_all_color(,,);`

### `ch32v_ws2812_pixel_set_all_color2`

- 显示：全部RGB写入 (0~255) R G B 在
- 值输入：`R`, `G`, `B`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.pixel_set_all_color(,,);`

### `ch32v_ws2812_pixel_set_color`

- 显示：第 个RGB写入 亮度 (0~255) 在
- 值输入：`num`, `light`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.setBrightness();WS2812_.pixel_set_color(,,,);`

### `ch32v_ws2812_pixel_set_color2`

- 显示：第 个RGB写入 (0~255) R G B 在
- 值输入：`num`, `R`, `G`, `B`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.pixel_set_color(,,,);`

### `ch32v_ws2812_pixel_set_color2_range`

- 显示：第 个到第 个RGB写入 (0~255) R G B 在
- 值输入：`num`, `num2`, `R`, `G`, `B`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();for (uint pixel_num =; pixel_num <=; pixel_num++) {WS2812_.pixel_set_color(pixel_num,,,);}`

### `ch32v_ws2812_pixel_set_color_range`

- 显示：第 个到第 个RGB写入 亮度 (0~255) 在
- 值输入：`num`, `num2`, `light`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.setBrightness();for (uint pixel_num =; pixel_num <=; pixel_num++) {WS2812_.pixel_set_color(pixel_`

### `ch32v_ws2812_pixel_show`

- 显示：RGB显示在
- 值输入：`port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.pixel_show();`

### `ch32v_ws2812_rainbow`

- 显示：RGB彩虹循环呼吸效果间隔 毫秒 在
- 值输入：`wait`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.rainbowCycle();`

### `ch32v_ws2812_rainbowcycle`

- 显示：RGB流光溢彩效果间隔 毫秒 在
- 值输入：`wait`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.rainbow();`

### `ch32v_ws2812_setbrightness`

- 显示：RGB设置亮度 亮度 (0~255) 在
- 值输入：`light`, `port`
- 自动包含：#include "myLib/CH32V_WS2812.h" WS2812 WS2812_
- 生成代码：`include_CH32V_WS2812#include "myLib/CH32V_WS2812.h"WS2812_WS2812 WS2812_();WS2812_.setBrightness();`

## DS1302实时时钟库（id=565, v0.0.7, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 8 块

### `ds1302_charger`

- 显示：DS1302设置
- 下拉 `NAME` 取值：涓流充电关=0x00；涓流充电0.4ma=0xab；涓流充电0.5ma=0xa7；涓流充电0.9ma=0xaa；涓流充电1ma=0xa6；涓流充电1.8ma=0xa9；涓流充电2.2ma=0xa5
- 自动包含：#include "mylib/DS1302.h"
- 生成代码：`include_ds1302_h#include "mylib/DS1302.h"ds1302_charger();`

### `ds1302_date`

- 显示：年 月 日
- 值输入：`year`, `month`, `day`
- 生成代码：`"//"`

### `ds1302_dwrite_rtc`

- 显示：DS1302设置 为
- 值输入：`zhi`
- 下拉 `NAME` 取值：年=year；月=month；日=day；时=hour；分=minute；秒=second
- 自动包含：#include "mylib/DS1302.h" struct DS1302_Time DS1302_mytime;
- 生成代码：`include_ds1302_h#include "mylib/DS1302.h"var_declare1302_mytimestruct DS1302_Time DS1302_mytime;/* DS1302: 未填写要修改的值，本次不写时钟 */ds1302_read_time(&DS1302_mytime);DS1302_mytime.=ds1302_`

### `ds1302_get`

- 显示：DS1302从缓存读取时间
- 下拉 `state` 取值：年=year；月=month；日=day；周=weekday；时=hour；分=minute；秒=second
- 自动包含：#include "mylib/DS1302.h" struct DS1302_Time DS1302_mytime;
- 生成代码：`include_ds1302_h#include "mylib/DS1302.h"var_declare1302_mytimestruct DS1302_Time DS1302_mytime;DS1302_mytime.`

### `ds1302_init`

- 显示：DS1302初始化 SCL IO RST 时序延时 微秒（默认1，请谨慎调整）
- 值输入：`SCL`, `IO`, `RST`
- 自动包含：#define ds1302_RST  #define ds1302_RST_OUT {
- 生成代码：`define_ds1302_RST#define ds1302_RSTdefine_ds1302_RST_OUT#define ds1302_RST_OUT {M1&=~M0&=~;}//双向IO口define_ds1302_SCL#define ds1302_SCLdefine_ds1302_SCL_OUT#define ds1302_SCL_OUT {M`

### `ds1302_read_rtc`

- 显示：DS1302读取数据到缓存数组
- 自动包含：#include "mylib/DS1302.h" struct DS1302_Time DS1302_mytime;
- 生成代码：`include_ds1302_h#include "mylib/DS1302.h"var_declare1302_mytimestruct DS1302_Time DS1302_mytime;ds1302_read_time(&DS1302_mytime);`

### `ds1302_time`

- 显示：时 分 秒
- 值输入：`hour`, `minute`, `second`
- 生成代码：`""`

### `ds1302_write_rtc`

- 显示：DS1302设置 日期 时间
- 值输入：`date`, `time`
- 自动包含：#include "mylib/DS1302.h" struct DS1302_Time DS1302_mytime;
- 生成代码：`include_ds1302_h#include "mylib/DS1302.h"var_declare1302_mytimestruct DS1302_Time DS1302_mytime;DS1302_mytime.year =DS1302_mytime.month =DS1302_mytime.day =DS1302_mytime.hour =DS13`

## SSD1306（id=412, v0.0.4, 适用: ch32v003）— 19 块

### `ssd1306_clear`

- 显示：SSD1306清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.clear();`

### `ssd1306_color`

- 下拉 `color` 取值：灭=0；亮=1
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"`

### `ssd1306_display`

- 显示：SSD1306更新显示
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.display();`

### `ssd1306_drawcircle`

- 显示：SSD1306绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306._circle(,,,);`

### `ssd1306_drawline`

- 显示：SSD1306画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.draw_line(,,,,);`

### `ssd1306_drawpoint`

- 显示：SSD1306画点坐标 X Y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.draw_point(,,);`

### `ssd1306_drawrect`

- 显示：SSD1306绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306._rectangle(,,,,);`

### `ssd1306_init`

- 显示：SSD1306初始化(软件IIC) 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `ADDR`
- 自动包含：#define  #include "myLib/CH32V_SSD1306.h"
- 生成代码：`define_ASC2_12#defineASC2_12include_ssd1306#include "myLib/CH32V_SSD1306.h"include_ssd1306_classSSD1306 ssd1306(,,,);ssd1306.begin();`

### `ssd1306_init_har`

- 显示：SSD1306初始化(硬件IIC) 宽度 高度 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `ADDR`
- 自动包含：#define  #define 
- 生成代码：`define_ASC2_12#defineASC2_12define_SSD1306_USE_HARDIIC#defineSSD1306_USE_HARDIICinclude_ssd1306#include "myLib/CH32V_SSD1306.h"include_ssd1306_classSSD1306 ssd1306(,);ssd1306.begin`

### `ssd1306_print`

- 显示：SSD1306打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.();`

### `ssd1306_roundrect`

- 显示：SSD1306绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306._round_rect(,,,,,);`

### `ssd1306_set_direction`

- 显示：SSD1306设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.set_direction();`

### `ssd1306_set_text_color`

- 显示：SSD1306设置打印状态
- 值输入：`color`
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.set_text_color(,);`

### `ssd1306_setcursor`

- 显示：SSD1306设置光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.set_cursor(,);`

### `ssd1306_settextsize`

- 显示：SSD1306设置打印字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define  #include "myLib/CH32V_SSD1306.h"
- 生成代码：`define_ASC2_#defineASC2_include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.set_text_size();`

### `ssd1306_setwrap`

- 显示：SSD1306打印自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.set_text_wrap();`

### `ssd1306_showfont`

- 显示：SSD1306显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.draw_hanzi_();`

### `ssd1306_showpicture`

- 显示：SSD1306显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306.show_picture(,,,,);`

### `ssd1306_triangle`

- 显示：SSD1306绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SSD1306.h"
- 生成代码：`include_ssd1306#include "myLib/CH32V_SSD1306.h"ssd1306._triangle(,,,,,,);`

## 硬件AHT20（id=379, v0.1.0, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 3 块

### `hard_r`

- 显示：aht20湿度
- 下拉 `NAME` 取值：湿度=cp1；温度=tp1
- 自动包含：#include "mylib/aht20h.h"
- 生成代码：`include_aht20h#include "mylib/aht20h.h"`

### `hard_w`

- 显示：AHT20读数据(放执行)
- 自动包含：#include "mylib/aht20h.h"
- 生成代码：`include_aht20h#include "mylib/aht20h.h"hard_while();`

### `init_h`

- 显示：aht20初始化
- 自动包含：#include "mylib/aht20h.h"
- 生成代码：`include_aht20h#include "mylib/aht20h.h"hard_main();//初始化`

## AHT20（id=374, v1.0.0, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 7 块

### `aht20_init_f`

- 显示：aht20初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `aht20_read_wenshi`

- 显示：AHT20读
- 下拉 `aht_read_` 取值：温度=tp1；湿度=cp1

### `aht20_while_cptp`

- 显示：AHT20刷新
- 下拉 `aht_red_crc` 取值：(原始)=AHT20_Read_CTdata(CT_data); ；(校准)=AHT20_Read_CTdata_crc(CT_data);
- 生成代码：`AHT20_whiles();`

### `aht_rst_int`

- 显示：aht20重新初始化
- 自动包含：#define 
- 生成代码：`define_AHT_INIT#defineAHT_INITAHT20_Start_Init();`

### `aht_status_f`

- 显示：如果值为0x80(或128)即工作
- 自动包含：#define 
- 生成代码：`define_STATU#defineSTATUAHT20_Read_Status()&0x80`

### `read_cal_enable`

- 显示：查询cal enable ---- 1使能，0没使能
- 自动包含：#define 
- 生成代码：`define_STATU#defineSTATUAHT20_Read_Cal_Enable()`

### `read_status`

- 显示：读取AHT20状态 读得为0x18或24
- 自动包含：#define 
- 生成代码：`define_STATU#defineSTATUAHT20_Read_Status()`

## mp3模块（id=314, v0.0.1, 适用: stc8/stc32g）— 4 块

### `mp3_cmd`

- 显示：MP3模块
- 下拉 `chuankou` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4)=UART_4
- 下拉 `CMD` 取值：下一首=0x01；上一首=0x02；音量+=0x04；音量-=0x05；播放=0x0D；暂停=0x0E；停止播放=0x16；进入睡眠=0x0A；模块复位=0x0C；停止插播，播放背景=0x15
- 自动包含：#define 
- 生成代码：`define_#define`

### `mp3_cmd1`

- 显示：MP3模块 命令反馈(0关1开) 数据
- 值输入：`dta`
- 下拉 `chuankou` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4)=UART_4
- 下拉 `CMD` 取值：指定曲目(1~2999)=0x03；音量(1~30)=0x06；指定 EQ0/1/2/3/4/5=0x07；环指定曲目播放(1~2999)=0x08；指定播放设1/2/3/4/5(U/SD/AUX/SLEEP/FLASH)=0x09；指定文件夹播放1-10(需要自己设定)=0x0F；全部循环播放(0停1开始）=0x11；指定 MP3文件夹曲目(0~9999)=0x12；插播广告(0~9999)=0x13
- 下拉 `DEL` 取值：0=0x00；1=0x01
- 自动包含：#define 
- 生成代码：`define_#define`

### `mp3_cmd2`

- 显示：MP3模块 命令反馈(0关1开) 文件夹(1~10) 曲目(1~1999)
- 值输入：`wjj`, `dta`
- 下拉 `chuankou` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4)=UART_4
- 下拉 `CMD` 取值：指定文件夹和曲目播放=0x14
- 下拉 `DEL` 取值：0=0x00；1=0x01
- 自动包含：#define 
- 生成代码：`define_#define`

### `mp3_init`

- 显示：初始化MP3模块
- 下拉 `chuankou` 取值：UART1 RX(3_0) TX(3_1)=uart_init(UART_1, UART1_RX_P30, UART1_TX_P31, 9600, TIM_1);//初始化串口；UART1 RX(3_6) TX(3_7)=uart_init(UART_1, UART1_RX_P36, UART1_TX_P37, 9600, TIM_1);//初始化串口；UART1 RX(1_6) TX(1_7)=uart_init(UART_1, UART1_RX_P16, UART1_TX_P17, 9600, TIM_1);//初始化串口；UART1 RX(4 3) TX(4 4)=uart_init(UART_1, UART1_RX_P43, UART1_TX_P44, 9600, TIM_1);//初始化串口；UART2 RX(1 0) TX(1 1)=uart_init(UART_2, UART2_RX_P10, UART2_TX_P11, 9600, TIM_2);//初始化串口；UART2 RX(4 6) TX(4 7)=uart_init(UART_2, UART2_RX_P46, UART2_TX_P47, 9600, TIM_2);//初始化串口；UART3 RX(0 0) TX(0 1)=uart_init(UART_3, UART3_RX_P00, UART3_TX_P01, 9600, TIM_3);//初始化串口；UART3 RX(5 0) TX(5 1)=uart_init(UART_3, UART3_RX_P50, UART3_TX_P51, 9600, TIM_3);//初始化串口；UART4 RX(0 2) TX(0 3)=uart_init(UART_4, UART4_RX_P02, UART4_TX_P03, 9600, TIM_4);//初始化串口；UART4 RX(5 2) TX(5 3)=uart_init(UART_4, UART4_RX_P52, UART4_TX_P53, 9600, TIM_4);//初始化串口
- 自动包含：#include "
- 生成代码：`include_#include ""`

## tm1650读取按键（id=348, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 1 块

### `tm1650key`

- 显示：tm1650读取按键
- 自动包含：#include " unsigned char ScanKey(void){unsigned char rekey,i;softiic_start(); softiic_send_byte(0x49);softiic_wait_ack();SOFTIIC_SDA=1; for(i=0;i<8;i++){ SOFTIIC_SCL=0;rekey=rekey>>1; delay_us(30);SOFTIIC_SCL=1;if(SOFTIIC_SDA){rekey=rekey|0x80;} else{rekey=rekey|0x00;}delay_us(30);}softiic_wait_ack();softiic_stop();return (rekey);}
- 生成代码：`include_softiic#include "softiic.h"var_declare_unsigned char ScanKey_void){unsigned char rekey_i;softiic_start_); softiic_send_byte_0x49);softiic_wait_ack_);SOFTIIC_SDA=1; for_i=0;`

## ModbusSlave-ID（id=499, v1.0.1, 适用: stc12/stc15/stc8/stc16）— 21 块

### `mb_func_enabled`

- 显示：Modbus 从机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbslavegetcoil`

- 显示：Modbus从机 获取线圈值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveGetCoil()`

### `mbslavegetdisc`

- 显示：Modbus从机 获取离散量值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveGetDisc()`

### `mbslavegetholdreg`

- 显示：Modbus从机 获取保持寄存器值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveGetHoldReg()`

### `mbslavegetinputreg`

- 显示：Modbus从机 获取输入寄存器值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveGetInputReg()`

### `mbslaveinit`

- 显示：Modbus 从机初始化 波特率 校验方式 从机地址
- 值输入：`baud`, `slaveaddr`
- 下拉 `UART` 取值：UART1 RX(P3_0) TX(P3_1)=UART_1, UART1_RX_P30, UART1_TX_P31；UART1 RX(P3_6) TX(P3_7)=UART_1, UART1_RX_P36, UART1_TX_P37；UART1 RX(P1_6) TX(P1_7)=UART_1, UART1_RX_P16, UART1_TX_P17；UART1 RX(P4_3) TX(P4_4)=UART_1, UART1_RX_P43, UART1_TX_P44；UART2 RX(P1_0/D0) TX(P1_1/D1)=UART_2, UART2_RX_P10, UART2_TX_P11；UART2 RX(P4_6) TX(P4_7)=UART_2, UART2_RX_P46, UART2_TX_P47；UART3 RX(P0_0) TX(P0_1)=UART_3, UART3_RX_P00, UART3_TX_P01；UART3 RX(P5_0) TX(P5_1)=UART_3, UART3_RX_P50, UART3_TX_P51；UART4 RX(P0_2) TX(P0_3)=UART_4, UART4_RX_P02, UART4_TX_P03；UART4 RX(P5_2) TX(P5_3)=UART_4, UART4_RX_P52, UART4_TX_P53
- 下拉 `eparity` 取值：无校验=MB_S_PAR_NONE；偶校验=MB_S_PAR_EVEN；奇校验=MB_S_PAR_ODD
- 自动包含：#include "mylib/MB_Slavel.h" #define ModBus_Id 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"include_modbus_id#define ModBus_Idinclude_modbus_slave_uart#define ModBus_Slave_UARTMBSlaveInit(,, TIM_,);`

### `mbslavepoll`

- 显示：Modbus从机 轮询函数
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlavePoll();`

### `mbslavesetcoil`

- 显示：Modbus从机 设置线圈值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveSetCoil(,);`

### `mbslavesetdisc`

- 显示：Modbus从机 设置离散量值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveSetDisc(,);`

### `mbslavesetholdreg`

- 显示：Modbus从机 设置保持寄存器值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveSetHoldReg(,);`

### `mbslavesetinputreg`

- 显示：Modbus从机 设置输入寄存器值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"MBSlaveSetInputReg(,);`

### `mbslavetimercallback`

- 显示：Modbus从机回调函数（100us回调一次）
- 自动包含：#include "mylib/MB_Slavel.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"`

### `rs_control`

- 显示：Modbus从机 设置485控制脚 发送有效电平为
- 值输入：`pin`
- 下拉 `level` 取值：高电平=1；低电平=0
- 自动包含：#define MB_S_RS485_CONTROL_PIN  #define MB_S_RS485_CONTROL_PIN_MODE {
- 生成代码：`define_RS485_CONTROL_PIN#define MB_S_RS485_CONTROL_PINdefine_RS485_CONTROL_MODE#define MB_S_RS485_CONTROL_PIN_MODE {M1&=~M0&=~;} //双向IO口define_RS485_SEND_MODE#define MB_S_RS485_CON`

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
- 自动包含：#include "mylib/MB_Slavel.h" #define S_DISCRETE_INPUT_NDISCRETES 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"include_mylib_discnum#define S_DISCRETE_INPUT_NDISCRETES`

### `s_discrete_input_start`

- 显示：Modbus从机 设置离散量初始地址
- 值输入：`addr`
- 自动包含：#define S_DISCRETE_INPUT_START 
- 生成代码：`include_mylib_disc_start#define S_DISCRETE_INPUT_START`

### `s_reg_holding_nregs`

- 显示：Modbus从机 设置保持寄存器数量
- 自动包含：#include "mylib/MB_Slavel.h" #define S_REG_HOLDING_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"include_mylib_holdnum#define S_REG_HOLDING_NREGS`

### `s_reg_holding_start`

- 显示：Modbus从机 设置保持寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_HOLDING_START 
- 生成代码：`include_mylib_holdreg_start#define S_REG_HOLDING_START`

### `s_reg_input_nregs`

- 显示：Modbus从机 设置输入寄存器数量
- 自动包含：#include "mylib/MB_Slavel.h" #define S_REG_INPUT_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slavel.h"include_mylib_reginnum#define S_REG_INPUT_NREGS`

### `s_reg_input_start`

- 显示：Modbus从机 设置输入寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_INPUT_START 
- 生成代码：`include_mylib_inputreg_start#define S_REG_INPUT_START`

## 进制转换（id=486, v0.0.2, 适用: stc12/stc15/stc8/stc16/stc32g）— 4 块

### `ascii_to_bcd`

- 显示：进制ASCII转16
- 值输入：`btod`
- 自动包含：uint8  ascii_to_hex(uint8 dat); \n uint8 ascii_to_hex(uint8 dat) {if((dat >= \
- 生成代码：`var_declare_uint8  ascii_to_hex_uint8 dat);uint8  ascii_to_hex(uint8 dat);var_declare_uint8 ascii_to_hex_uint8 dat) {if__dat >= '0') && _dat <= '9')) return _dat-'0');if__dat >= 'A`

### `bcd_to_ascii`

- 显示：进制16转ASCII
- 值输入：`btod`
- 自动包含：uint8  hex_to_ascii(uint8 dat); \n uint8 hex_to_ascii(uint8 dat) {dat &= 0x0f; if(dat < 10)return (dat+\
- 生成代码：`var_declare_uint8  hex_to_ascii_uint8 dat);uint8  hex_to_ascii(uint8 dat);var_declare_uint8 hex_to_ascii_uint8 dat) {dat &= 0x0f; if_dat < 10)return _dat+'0'); return _dat-10+'A');`

### `bcd_to_dec`

- 显示：进制10转16
- 值输入：`btod`
- 自动包含：uint8 bcd_to_dec(uint8 val); \n uint8 bcd_to_dec(uint8 val) {return((val/16*10) + (val%16));} \n
- 生成代码：`var_declare_uint8 bcd_to_dec_uint8 val);uint8 bcd_to_dec(uint8 val);var_declare_uint8 bcd_to_dec_uint8 val) {return__val_16*10) + _val%16));}uint8 bcd_to_dec(uint8 val) {return((va`

### `dec_to_bcd`

- 显示：进制16转10
- 值输入：`dtob`
- 自动包含：uint8 dec_to_bcd(uint8 val); \n uint8 dec_to_bcd(uint8 val) {return((val/10*16)+(val%10));}\n
- 生成代码：`var_declare_uint8 dec_to_bcd_uint8 val);uint8 dec_to_bcd(uint8 val);var_declare_uint8 dec_to_bcd_uint8 val) {return__val_10*16)+_val%10));}uint8 dec_to_bcd(uint8 val) {return((val/`

## 8位数码管（id=308, v0.0.3, 适用: stc8/stc32g）— 9 块

### `hc595_clear`

- 显示：HC595数码管清屏

### `hc595_clear_bit`

- 显示：清除HC595数码管第 位
- 值输入：`nbit`

### `hc595_display_bit`

- 显示：HC595数码管第 位显示 小数点(0:关1:开)
- 值输入：`nbit`, `dat`
- 下拉 `point` 取值：1=1；0=0

### `hc595_nix_display_float`

- 显示：浮点数 精度(1,2,3,4)
- 值输入：`num`, `precision`

### `hc595_nix_display_num`

- 显示：HC595数码管显示整数(-9999999~99999999)
- 值输入：`num`

### `hc595_nix_scan_callback`

- 显示：HC595数码管扫描回调函数在1ms定时器中断函数里调用

### `hc595_time1`

- 显示：HC595数码管显示日期 年 月 日
- 值输入：`hour`, `minute`, `second`

### `hc595_time2`

- 显示：HC595数码管显示时间 时 分 秒
- 值输入：`hour`, `minute`, `second`

### `hc595smgint`

- 显示：HC595数码管初始化 SDA RCK SCK
- 值输入：`DIO`, `RCK`, `SCK`
- 自动包含：#define  #define WEI595_DS_MODE  {
- 生成代码：`define_#definedefine_WEI595_DS_MODE#define WEI595_DS_MODE  {M1&=~M0/=;} //推挽输出define_#definedefine_WEI595_STCP_MODE#define WEI595_STCP_MODE  {M1&=~M0/=;} //推挽输出define_#definedefine`

## 触摸按键（id=497, v0.0.2, 适用: stc8）— 7 块

### `tk_count`

- 显示：触摸按键计数（不自动清零） 写1清零
- 值输入：`countt`
- 下拉 `jishu` 取值：TK0=0；TK1=1；TK2=2；TK3=3；TK4=4；TK5=5；TK6=6；TK7=7；TK8=8；TK9=9；TK10=10；TK11=11；TK12=12；TK13=13；TK14=14；TK15=15
- 自动包含：#include " uint16_t TKio = 0;
- 生成代码：`include_myLib_tsu#include "myLib/tsu.h"var_declare_uint16_t TKio = 0;uint16_t TKio = 0;TK_GetKeyCount(,)`

### `tk_gpio`

- 显示：触摸引脚
- 下拉 `io` 取值：TK0=TK_0；TK1=TK_1；TK2=TK_2；TK3=TK_3；TK4=TK_4；TK5=TK_5；TK6=TK_6；TK7=TK_7；TK8=TK_8；TK9=TK_9；TK10=TK_10；TK11=TK_11；TK12=TK_12；TK13=TK_13；TK14=TK_14；TK15=TK_15
- 自动包含：#include " uint16_t TKio = 0;
- setup 注入：TKio |= 
- 生成代码：`include_myLib_tsu#include "myLib/tsu.h"var_declare_uint16_t TKio = 0;uint16_t TKio = 0;TKio /=TKio /=`

### `tk_init`

- 显示：触摸模块初始化
- 语句槽：`NAME`
- 自动包含：#include " uint16_t TKio = 0;
- setup 注入：tsu_init(TKio);
- 生成代码：`NAMEvar_declare_uint16_t ScanFreq[16] = {15_15_15_15_15_15_15_15_15_15_15_15_15_15_15_15};uint16_t ScanFreq[16] = {15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15};include_myLib_ts`

### `tk_per`

- 显示：触摸范围百分比
- 值输入：`PER`
- 下拉 `PERER` 取值：TK0=0；TK1=1；TK2=2；TK3=3；TK4=4；TK5=5；TK6=6；TK7=7；TK8=8；TK9=9；TK10=10；TK11=11；TK12=12；TK13=13；TK14=14；TK15=15
- 自动包含：#include " uint16_t TKio = 0;
- setup 注入：TK_SetBound(
- 生成代码：`include_myLib_tsu#include "myLib/tsu.h"var_declare_uint16_t TKio = 0;uint16_t TKio = 0;TK_SetBound__TK_SetBound(,);`

### `tk_readkey`

- 显示：判断触摸按键状态
- 下拉 `key` 取值：TK0=0；TK1=1；TK2=2；TK3=3；TK4=4；TK5=5；TK6=6；TK7=7；TK8=8；TK9=9；TK10=10；TK11=11；TK12=12；TK13=13；TK14=14；TK15=15
- 自动包含：#include " uint16_t TKio = 0;
- 生成代码：`include_myLib_tsu#include "myLib/tsu.h"var_declare_uint16_t TKio = 0;uint16_t TKio = 0;TK_readkey()`

### `tk_recall`

- 显示：触摸回调函数(10ms调用一次)
- 下拉 `recal` 取值：TK0=0；TK1=1；TK2=2；TK3=3；TK4=4；TK5=5；TK6=6；TK7=7；TK8=8；TK9=9；TK10=10；TK11=11；TK12=12；TK13=13；TK14=14；TK15=15
- 自动包含：#include " uint16_t TKio = 0;
- 生成代码：`include_myLib_tsu#include "myLib/tsu.h"var_declare_uint16_t TKio = 0;uint16_t TKio = 0;JudgeKey();`

### `tk_regulate`

- 显示：触摸按键灵敏度
- 值输入：`regulate`
- 下拉 `linmi` 取值：TK0=0；TK1=1；TK2=2；TK3=3；TK4=4；TK5=5；TK6=6；TK7=7；TK8=8；TK9=9；TK10=10；TK11=11；TK12=12；TK13=13；TK14=14；TK15=15
- 自动包含：#include " uint16_t TKio = 0;
- setup 注入： + value_regulate + 
- 生成代码：`var_declare_uint16_t ScanFreq[16] = {15_15_15_15_15_15_15_15_15_15_15_15_15_15_15_15};uint16_t ScanFreq[16] = {15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15};include_myLib_tsu#in`

## 内部工作频率设置（id=358, v0.0.3, 适用: stc8）— 1 块

### `stc8h_b_set_irc`

- 显示：B版设置工作主频 
- 下拉 `hz` 取值：IRC_24M=IRC_24M；IRC_22M_1184=IRC_22M_1184；IRC_27M=IRC_27M；IRC_30M=IRC_30M；IRC_33M_1776=IRC_33M_1776；IRC_35M=IRC_35M；IRC_36M_864=IRC_36M_864；IRC_40M=IRC_40M；IRC_44M_2368=IRC_44M_2368；IRC_48M=IRC_48M
- 自动包含：#include "
- 生成代码：`include_#include ""IRC_24MIRC_27MIRC_30MIRC_33M_1776IRC_35MIRC_36M_864IRC_40MIRC_44M_2368IRC_48Mrcclock_set_irc();`

## INA226电流功率监控芯片库（id=568, v0.01, 适用: c51/stc12/stc15/stc8/custom_51）— 3 块

### `ina226_init`

- 显示：INA226初始化 SCL SDA 设备地址 设置采样电阻 mΩ
- 值输入：`SCL`, `SDA`, `ADDR`
- 下拉 `CAIY` 取值：1=0x4000；4=0x4200；16=0x4400；64=0x4600；128=0x4800；256=0x4a00；512=0x4c00；1024=0x4e00
- 下拉 `ZHUANH` 取值：140µs=0x0007；204µs=0x004f；332µs=0x0097；588µs=0x00df；1.1ms=0x0107；2.1ms=0x014f；4.1ms=0x0197；8.2ms=0x01df
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `ina226_mah`

- 显示：INA226累计电量 电量接收变量(float) 需要1MS调用一次本函数累计电量
- 自动包含：#include "mylib/ina226a.h" float xdata mah = 0;
- 生成代码：`include_INA226#include "mylib/ina226a.h"include_float_mahfloat xdata mah = 0;INA226_GET_mah(&mah);//INA226累计电量`

### `ina226_read_ivw`

- 显示：INA226读取
- 下拉 `NAME` 取值：电流=Current；电压=Voltage；采样电阻电压=Shunt_voltage；功率=Power；设备ID=ID；功率校准参数=CAL；I*U计算功率=Powerw
- 自动包含：#include "mylib/ina226a.h"
- 生成代码：`include_INA226#include "mylib/ina226a.h"INA226_GET_()`

## 超级简单的串口（id=322, v0.1.0, 适用: stc8）— 2 块

### `s_uart_r`

- 显示：串口接收数值
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `s_uart_t`

- 显示：串口发送数值
- 值输入：`t_int8`
- 自动包含：#include "
- 生成代码：`include_#include ""`

## 16位以上收发(串口或无线可用)（id=536, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/ch57x/custom_51）— 9 块

### `shou_fa_fa`

- 显示：N位数据发(队列)     数组长度
- 值输入：`shoufa_zhi`, `shoufa_zhi2`, `shuzu_cd`
- 下拉 `shoufa_fuhao` 取值：>>=>>；<<=<<；|=|；^=^；&=&
- 下拉 `shoufa_fuhao2` 取值：>>=>>；<<=<<；|=|；^=^；&=&
- 生成代码：`is_fa_bl = (fa_num);   is_fa_sz[] = is_fa_bl;`

### `shou_fa_fasz`

- 显示：N位数据发送-数组长度
- 值输入：`nweifasongsz`
- 生成代码：`is_fa_sz[]`

### `shou_fa_init`

- 显示：16位以上数据收发初始化 串口或无线可用 发送数组 长度 接收数组
- 值输入：`imfashuzu`, `imshoushuzu`
- 下拉 `imfaxiala` 取值：8位无符号=uint8；16位无符号=uint16；32位无符号=uint32；8位有符号=int8；16位有符号=int16；32位有符号=int32；字符=char
- 下拉 `imshouxiala` 取值：8位无符号=uint8；16位无符号=uint16；32位无符号=uint32；8位有符号=int8；16位有符号=int16；32位有符号=int32；字符=char
- 生成代码：`var_declare_fa_num=0;fa_num=0;var_declare_is_fa_bl=0;is_fa_bl=0;var_declare_is_shou_bl=0;is_shou_bl=0;var_declare_shou_num=0;shou_num=0;var_declare_is_fa_sz[];is_fa_sz[];var_declar`

### `shou_fa_jieshou`

- 显示：N位数据-接收处理
- 生成代码：`shou_num`

### `shou_fa_num`

- 显示：加载N位数据存到变量 -数值
- 值输入：`nweifajia`
- 生成代码：`fa_num=`

### `shou_fa_shou`

- 显示：N位数据收(队列)  执行符号 数组长度
- 值输入：`shoufa_zhi`, `shuzu_cd`
- 下拉 `shoufa_fuhao` 取值：>>=>>；<<=<<；|=|；^=^；&=&
- 生成代码：`is_shou_bl = is_shou_sz[];   shou_num /= is_shou_bl`

### `shou_fa_shuoming`

- 显示：说明：初始化-加载数值-队列-发送 说明：接收队列-接收处理

### `shou_fa_xtoa`

- 显示：数字转字符串存数组以便发送  不同色是分开的 同色图块一起使用 数组名称 长度 ----要转换的数字-----
- 值输入：`isnum`
- 自动包含：#include 
- 生成代码：`var_declare_char[];char[];include_mylib_i_l_toa#include"mylib/i_l_toa.h"_itoa(,,10);`

### `shou_fa_xtoasz`

- 显示：转换后的数组

## tm1637_6bit读取按键（id=429, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 1 块

### `tm1637key_6bit`

- 显示：tm1637_6bit读取按键
- 自动包含：unsigned char ScanKey(void) {unsigned char rekey,i;tm1637_start();tm1637_send_byte(0x42);tm1637_wait_ack(); TM1637_SDA_6bit=1;for(i=0;i<8;i++){ TM1637_SCL_6bit=0;rekey=rekey>>1;tm1637_delay_us(30);TM1637_SCL_6bit=1;if(TM1637_SDA_6bit){rekey=rekey|0x80;}else{rekey=rekey|0x00;}tm1637_delay_us(30);}tm1637_wait_ack();tm1637_stop(); return (rekey);}
- 生成代码：`var_declare_unsigned char ScanKey_void) {unsigned char rekey_i;tm1637_start_);tm1637_send_byte_0x42);tm1637_wait_ack_); TM1637_SDA_6bit=1;for_i=0;i<8;i++){ TM1637_SCL_6bit=0;rekey=`

## PT多任务库（id=629, v0.0.5, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 9 块

### `pt_chaxun`

- 显示：查询任务名 是否开启（返回1开启，0关闭）
- 生成代码：`pt_hc[ptrw_].Yun`

### `pt_chezi`

- 显示：调整任务名 运行间隔时间
- 值输入：`NAME`
- 下拉 `NAME3` 取值：MS=*1；秒=*1000
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 生成代码：`pt_hc[ptrw_].ItvTimer =; pt_hc[ptrw_].Yun=`

### `pt_dingshi`

- 显示：定时器1MS中断调用。 声明 任务的空间有几个任务申请几个。
- 自动包含：#include "myLib/ptduorenwu/pt.h" void pt_jishi(void)\n{\n  unsigned char i = 0;\n  for(i = 0;i < 
- 生成代码：`include_mylib_pt#include "myLib/ptduorenwu/pt.h"definit_pt_hc[]static pt xdata pt_hc[];//声明任务参数结构体definit_pt_jishivoid pt_jishi(void) {   unsigned char i = 0;   for(i = 0;i <; i++)`

### `pt_guaqi`

- 显示：任务挂起等待条件为真继续执行
- 值输入：`NAME`
- 生成代码：`PT_WAIT_UNTIL(pt, ());//等待条件成立`

### `pt_guaqij`

- 显示：任务挂起等待条件为假继续执行
- 值输入：`NAME`
- 生成代码：`PT_WAIT_UNTIL(pt, !());//等待条件不成立`

### `pt_guaqijs`

- 显示：任务挂起计时 MS后执行
- 值输入：`NAME`
- 下拉 `NAME` 取值：MS=1；秒=1000
- 生成代码：`pt_hc[pt].Timer =*; PT_WAIT_UNTIL(pt, !(pt_hc[pt].Timer));//等待计时时间到`

### `pt_renwu`

- 显示：任务名 默认 任务初始化 循环执行 挂起 后循环执行
- 值输入：`NAME`
- 语句槽：`DO0`, `DO`
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 下拉 `NAME3` 取值：MS=*1；秒=*1000
- 自动包含：#include "myLib/ptduorenwu/pt.h"//包含头文件 uint8 xdata  PT_int=0;//任务编号变量
- setup 注入：ptrw_ PT_int++;//编号自增
- 生成代码：`DO0DOinclude_mylib_pt#include "myLib/ptduorenwu/pt.h"//包含头文件var_declare_uint8  PT_MAX=0uint8 xdata  PT_int=0;//任务编号变量var_declare_uint8  ptrw_TS_intuint8 xdata  ptrw_= 0;//任务名变量defi`

### `pt_xinhaoliangf`

- 显示：信号量发送一个信号 初始值
- 自动包含：static struct pt_sem xdata ptsem_ #include "myLib/ptduorenwu/pt-sem.h"//包含头文件
- setup 注入：PT_SEM_INIT(&ptsem_
- 生成代码：`var_declare_static struct pt_sem xdata ptsem_;__声明信号量变量。static struct pt_sem xdata ptsem_;//声明信号量变量。PT_SEM_INIT_&ptsem_PT_SEM_INIT(&ptsem_,);//初始化信号量。include_mylib_ptsem#include "m`

### `pt_xinhaoliangx`

- 显示：任务挂起等待，信号 并消耗一个信号量
- 自动包含：#include "myLib/ptduorenwu/pt-sem.h"//包含头文件
- 生成代码：`include_mylib_ptsem#include "myLib/ptduorenwu/pt-sem.h"//包含头文件PT_SEM_WAIT(pt, &ptsem_);`

## 多路舵机（id=615, v0.02, 适用: stc8）— 3 块

### `servo_create`

- 显示：初始化舵机编号 设置舵机引脚 初始化角度为（0~180°）
- 值输入：`ioinput`, `num`
- 下拉 `NAME` 取值：0=PWM1；1=PWM2；2=PWM3；3=PWM4；4=PWM5；5=PWM6；6=PWM7；7=PWM8
- 自动包含：#define   #define  
- 生成代码：`NAMEdefine_SERVO_PWM#define0x00xdefine_SERVO_PWM_OUT#define_MODE  {M1&=~M0/=;} //推挽输出_MODE;_MODE;angle_Init_&_STC_servos[]_angle_Init(&_STC_servos[],);`

### `servo_init`

- 显示：初始化舵机定时器 设置舵机数量
- 下拉 `TIM` 取值：TIM0=TIM0；TIM1=TIM1；TIM2=TIM2；TIM3=TIM3；TIM4=TIM4
- 下拉 `servo_num` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8
- 自动包含：#define SERVO_TIM  #define 
- 生成代码：`define_SERVO_TIM#define SERVO_TIMdefine__IQROPEN#define_IQROPENdefine_servo_num#define servo_numinclude_myLib\\STC_SERVO#include "myLib\\STC_SERVO.h"Timer_Init(&_STC_servos[0],SERV`

### `servo_setangle`

- 显示：舵机编号 设置角度（0~180）
- 值输入：`numx`
- 下拉 `ddNAME` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7
- 生成代码：`set_servoangle(,);`

## GC9A01A（id=477, v0.0.2, 适用: stc8/stc16/stc32g）— 22 块

### `gc9a01a_backlight`

- 显示：彩屏背光控制引脚输出
- 下拉 `bright` 取值：低电平=0；高电平=1
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_backlight();`

### `gc9a01a_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_clear();`

### `gc9a01a_color`

- 下拉 `color` 取值：白色=GC9A01A_LCD_WHITE；黑色=GC9A01A_LCD_BLACK；蓝色=GC9A01A_LCD_BLUE；淡紫色=GC9A01A_LCD_BRED；青蓝色=GC9A01A_LCD_GBLUE；红色=GC9A01A_LCD_RED；洋红色=GC9A01A_LCD_MAGENTA；绿色=GC9A01A_LCD_GREEN；青色=GC9A01A_LCD_CYAN；黄色=GC9A01A_LCD_YELLOW；棕色=GC9A01A_LCD_BROWN；棕红色=GC9A01A_LCD_BRRED；灰色=GC9A01A_LCD_GRAY；深蓝色=GC9A01A_LCD_DARKBLUE；浅蓝色=GC9A01A_LCD_LIGHTBLUE；灰蓝色=GC9A01A_LCD_GRAYBLUE；浅绿色=GC9A01A_LCD_LIGHTGREEN；浅灰色=GC9A01A_LCD_LGRAY；浅灰蓝色=GC9A01A_LCD_LGRAYBLUE；浅棕蓝色=GC9A01A_LCD_LBBLUE
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"`

### `gc9a01a_color_block`

- 生成代码：`0x`

### `gc9a01a_color_mode`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1
- 自动包含：#define	GC9A01A_RGB_BGR_ORDER	 #include 
- 生成代码：`include_gc9a01a_color_mode#define	GC9A01A_RGB_BGR_ORDERinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"`

### `gc9a01a_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define GC9A01A_ #include 
- 生成代码：`include_gc9a01a__CIRCLE#define GC9A01A__CIRCLEinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a__circle(,,,);`

### `gc9a01a_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_draw_line(,,,,);`

### `gc9a01a_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_draw_point(,,);`

### `gc9a01a_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define GC9A01A_ #include 
- 生成代码：`include_GC9A01A__RECTANGLE#define GC9A01A__RECTANGLEinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a__rectangle(,,,,);`

### `gc9a01a_hardspi_init`

- 显示：彩屏初始化（硬件SPI） 分辨率 CS A0 RES LED
- 值输入：`CS`, `DC`, `RST`, `BL`
- 下拉 `resolution` 取值：240*240=240,240
- 自动包含：#include  #define 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"define_GC9A01A_CS_PIN#defineGC9A01A_CS_PIN0x00xdefine_GC9A01A_CS_OUTPUT#define GC9A01A_CS_OUTPUT {M1&=~M0/=;} //推挽输出define_GC9A01A_A0_`

### `gc9a01a_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define GC9A01A_ #include 
- 生成代码：`include_gc9a01a__ROUND_RECT#define GC9A01A__ROUND_RECTinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a__round_rect(,,,,,);`

### `gc9a01a_set_actual_addr`

- 显示：彩屏设置不显示区域宽度 X0 Y0 X1 Y1
- 值输入：`x0`, `y0`, `x1`, `y1`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_set_actual_addr(,,,);`

### `gc9a01a_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_set_direction();`

### `gc9a01a_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_set_cursor(,);`

### `gc9a01a_showchar`

- 显示：彩屏显示字符 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`char`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #include 
- 生成代码：`include_ASC2_#define ASC2_include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_show_char(,,,,,,);`

### `gc9a01a_showfloat`

- 显示：彩屏显示小数 精度（1~4） 坐标X Y 字体颜色 背景颜色
- 值输入：`num`, `pre`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #define GC9A01A_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_gc9a01a_SHOW_NUM#define GC9A01A_SHOW_NUMinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_show_float(,,,,,,,);`

### `gc9a01a_showfont`

- 显示：彩屏显示汉字 坐标X Y 字体颜色 背景颜色  字体大小
- 值输入：`font`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define GC9A01A_SHOW_FONT #include 
- 生成代码：`include_gc9a01a_SHOW_FONT#define GC9A01A_SHOW_FONTinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_show_font(,,,,,);`

### `gc9a01a_shownum`

- 显示：彩屏显示数字 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`num`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #define GC9A01A_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_gc9a01a_SHOW_NUM#define GC9A01A_SHOW_NUMinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_show_num(,,,,,,);`

### `gc9a01a_showpicture`

- 显示：彩屏显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#define GC9A01A_DRAW_IMG #include 
- 生成代码：`include_gc9a01a_DRAW_IMG#define GC9A01A_DRAW_IMGinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_show_picture(,,,,);`

### `gc9a01a_showstring`

- 显示：彩屏显示字符串 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`string`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define ASC2_ #include 
- 生成代码：`include_ASC2_#define ASC2_include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a_show_string(,,,,,,);`

### `gc9a01a_soft_init`

- 显示：彩屏初始化（模拟SPI） 分辨率 CS A0 RES SDA
- 值输入：`CS`, `DC`, `RST`, `SDA`, `SCL`, `BL`
- 下拉 `resolution` 取值：240*240=240,240
- 自动包含：#define  #define 
- 生成代码：`define_GC9A01A_SPI_MODE   0 __使用软件SPI#defineGC9A01A_SPI_MODE   0 //使用软件SPIdefine_GC9A01A_CS_PIN#defineGC9A01A_CS_PIN0x00xdefine_GC9A01A_CS_OUTPUT#define GC9A01A_CS_OUTPUT {M1&=~M0/`

### `gc9a01a_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define GC9A01A_ #include 
- 生成代码：`include_gc9a01a__TRIANGEL#define GC9A01A__TRIANGELinclude_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a__triangle(,,,,,,);`

## modbus_master（id=134, v0.0.3, 适用: stc8）— 12 块

### `mb_func_enabled`

- 显示：Modbus 主机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbmasterinit`

- 显示：Modbus 主机初始化 波特率 校验方式
- 值输入：`baud`
- 下拉 `UART` 取值：UART1 RX(P3_0) TX(P3_1)=UART_1, UART1_RX_P30, UART1_TX_P31；UART1 RX(P3_6) TX(P3_7)=UART_1, UART1_RX_P36, UART1_TX_P37；UART1 RX(P1_6) TX(P1_7)=UART_1, UART1_RX_P16, UART1_TX_P17；UART1 RX(P4_3) TX(P4_4)=UART_1, UART1_RX_P43, UART1_TX_P44；UART2 RX(P1_0/D0) TX(P1_1/D1)=UART_2, UART2_RX_P10, UART2_TX_P11；UART2 RX(P4_6) TX(P4_7)=UART_2, UART2_RX_P46, UART2_TX_P47；UART3 RX(P0_0) TX(P0_1)=UART_3, UART3_RX_P00, UART3_TX_P01；UART3 RX(P5_0) TX(P5_1)=UART_3, UART3_RX_P50, UART3_TX_P51；UART4 RX(P0_2) TX(P0_3)=UART_4, UART4_RX_P02, UART4_TX_P03；UART4 RX(P5_2) TX(P5_3)=UART_4, UART4_RX_P52, UART4_TX_P53
- 下拉 `eparity` 取值：无校验=MB_M_PAR_NONE；偶校验=MB_M_PAR_EVEN；奇校验=MB_M_PAR_ODD
- 自动包含：#include "mylib/MB_Master.h" #define ModBus_Master_UART 
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"include_ModBus_Master_UART#define ModBus_Master_UARTMBMasterInit(,,TIM_,);`

### `mbmasterreqreadcoils`

- 显示：Modbus主机请求读取线圈 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadCoils(,,,,)`

### `mbmasterreqreaddiscreteinputs`

- 显示：Modbus主机请求读离散量输入 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadDiscreteInputs(,,,,)`

### `mbmasterreqreadholdingregister`

- 显示：Modbus主机请求读保持寄存器 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadHoldingRegister(,,,,)`

### `mbmasterreqreadinputregister`

- 显示：Modbus主机请求读输入寄存器 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadInputRegister(,,,,)`

### `mbmasterreqreadwriteholdingregister_s`

- 显示：Modbus主机请求读写多个保持寄存器 从机地址 读的起始地址 读的数量 写的起始地址 写的数量
- 值输入：`id`, `raddr`, `ruslen`, `waddr`, `wuslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqReadWriteHoldingRegister_S(,,,,,,)`

### `mbmasterreqwritecoil`

- 显示：Modbus主机请求写单个线圈 从机地址 线圈地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`
- 下拉 `coildata` 取值：0=0；1=1
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteCoil(,,,)`

### `mbmasterreqwritecoil_s`

- 显示：Modbus主机请求写多个线圈 从机地址 起始地址 数量 超时时间(ms) 从
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteCoil_S(,,,,)`

### `mbmasterreqwriteholdingregister`

- 显示：Modbus主机请求写单个保持寄存器 从机地址 起始地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`, `dat`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteHoldingRegister(,,,)`

### `mbmasterreqwriteholdingregister_s`

- 显示：Modbus主机请求写多个保持寄存器 从机地址 起始地址 数量 超时时间(ms) 从
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterReqWriteHoldingRegister_S(,,,,)`

### `mbmastertimercallback`

- 显示：Modbus主机定时回调函数（100us回调一次）
- 自动包含：#include "mylib/MB_Master.h"
- 生成代码：`include_mylib_modbus_mb_m#include "mylib/MB_Master.h"MBMasterTimerCallback();`

## 扫描IIC（id=283, v0.0.3, 适用: stc8）— 3 块

### `stc8_iicsaomiao_iic`

- 显示：初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#define  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_#definedefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1&=~M0/=;} //value_scl推挽输出define_#definedefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN {M1/=M0&=~;} //value_sda高阻输入define`

### `stc8_my_saomiao`

- 显示：扫描IIC
- 值输入：`NAME`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `stc8_printf`

- 显示：打印IIC地址

## 比较器（中断查询）库（id=378, v0.01, 适用: stc15/stc8/stc16）— 4 块

### `cmp_du`

- 显示：读取比较结果 
- 自动包含：#include "myLib/CMPE.h"//声明库头文件 xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存
- 生成代码：`include_CMPE#include "myLib/CMPE.h"//声明库头文件defin_HC_CMPExdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存CMP_du()`

### `cmp_interrupt`

- 显示：比较器中断执行
- 语句槽：`do`
- 自动包含：#include "myLib/CMPE.h"//声明库头文件 xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存
- 生成代码：`doinclude_CMPE#include "myLib/CMPE.h"//声明库头文件defin_HC_CMPExdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存void CMP_int (void) interrupt 21 {   CMPCR1 &=`

### `cmp_read`

- 显示：正极输入配置ADC模拟通道
- 值输入：`NAME`
- 自动包含：#include "myLib/CMPE.h"//声明库头文件 xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存
- 生成代码：`include_CMPE#include "myLib/CMPE.h"//声明库头文件defin_HC_CMPExdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存CMP_read();//配置ADC模拟通道`

### `cmp_shezhi`

- 显示：比较器设置      中断优先级        数字滤波延时 us
- 下拉 `EN` 取值：电源打开=1；电源关闭=0
- 下拉 `RiseInte` 取值：上升沿中断允许=1；上升沿中断禁止=0
- 下拉 `FallInte` 取值：下降沿中断允许=1；下降沿中断禁止=0
- 下拉 `Priority` 取值：0=0；1=1；2=2；3=3
- 下拉 `P_Select` 取值：正极输入(P3.7)=0；正极输入(ADC)=1
- 下拉 `N_Select` 取值：负极输入(P3.6)=1；负极输入(内部1.19V)=0
- 下拉 `P_SW` 取值：输出引脚(P3.4)=0；输出引脚(P4.1)=1
- 下拉 `Outpt_En` 取值：允许引脚输出=1；禁止引脚输出=0
- 下拉 `InvCMPO` 取值：正向输出结果=0；反向输出结果=1
- 下拉 `100nsFilter` 取值：打开模拟滤波=1；关闭模拟滤波=0
- 自动包含：#include "myLib/CMPE.h"//声明库头文件 xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存
- 生成代码：`include_CMPE#include "myLib/CMPE.h"//声明库头文件defin_HC_CMPExdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存CMP_InitStructure.CMP_EN =; CMP_InitStructure.CM`

## Max7219驱动级联控制（id=570, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 9 块

### `init_max7219_ddms`

- 显示：初始化功能 掉电模式
- 下拉 `DDMS` 取值：掉电模式=0；普通模式=1

### `init_max7219_display`

- 显示：初始化功能 显示测试
- 下拉 `Display` 取值：正常显示=0；测试结束=1
- 生成代码：`Init_MAX7219_Display();`

### `init_max7219_dzx`

- 显示：Max7219初始化 Max7219_pinCLK Max7219_pinCS Max7219_pinDIN
- 值输入：`Max7219_pinCLK`, `Max7219_pinCS`, `Max7219_pinDIN`
- 自动包含：#define  #define Max7219_pinCLK_MODE {
- 生成代码：`define_Max7219_pinCLK#defineMax7219_pinCLK0x00xdefine_Max7219_pinCLK_MODE#define Max7219_pinCLK_MODE {M1&=~M0&=~;} //双向IO口define_Max7219_pinCS#defineMax7219_pinCS0x00xdefine_Max721`

### `init_max7219_light`

- 显示：初始化功能 亮度 
- 下拉 `Light` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9；10=10；11=11；12=12；13=13；14=14；15=15
- 生成代码：`Init_MAX7219_Light();`

### `init_max7219_scanlimit`

- 显示：初始化功能 扫描控制 
- 下拉 `ScanLimit` 取值：扫描0=0x00；扫描0和1=0x01；扫描0到2=0x02；扫描0到3=0x03；扫描0到4=0x04；扫描0到5=0x05；扫描0到6=0x06；扫描0到7=0x07
- 生成代码：`Init_MAX7219_ScanLimit();`

### `init_max7219_ym`

- 显示：初始化功能 译码方式 
- 下拉 `YM` 取值：0到7位译码不译码=0x00；0位译码，1到7位译码=0x01；0到3位译码，4到7位译码=0x0F；0到7位译码=0xFF
- 生成代码：`Init_MAX7219_YM();`

### `write_max7219_control`

- 显示：输入控制数据 地址数据 数据
- 值输入：`address1`, `dat1`
- 生成代码：`Write_Max7219_Control(,);`

### `write_max7219_end`

- 显示：关闭使能控制
- 生成代码：`Write_Max7219_End();`

### `write_max7219_start`

- 显示：打开使能控制
- 生成代码：`Write_Max7219_Start();`

## TM1650（id=396, v0.0.2, 适用: ch32v003）— 9 块

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm1650_begin`

- 显示：TM1650 SDA SCL 初始化
- 值输入：`SDA`, `SCL`
- 自动包含：#include " TM1650 tm1650_
- 生成代码：`include_myLib_CH32V_TM1650#include "myLib/CH32V_TM1650.h"var_declare_TM1650 tm1650____TM1650 tm1650__(,);tm1650__.begin();`

### `tm1650_clear`

- 显示：TM1650 SDA SCL 清除
- 值输入：`SDA`, `SCL`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_TM1650#include "myLib/CH32V_TM1650.h"tm1650__.clear();`

### `tm1650_display_bit`

- 显示：TM1650 SDA SCL 第 位显示 小数点
- 值输入：`SDA`, `SCL`, `bit`, `num`, `point`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_TM1650#include "myLib/CH32V_TM1650.h"tm1650__.display_bit(, (-1),);`

### `tm1650_display_float`

- 显示：TM1650 SDA SCL 显示小数
- 值输入：`SDA`, `SCL`, `num`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_TM1650#include "myLib/CH32V_TM1650.h"tm1650__.display_float();`

### `tm1650_display_num`

- 显示：TM1650 SDA SCL 显示数字
- 值输入：`SDA`, `SCL`, `num`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_TM1650#include "myLib/CH32V_TM1650.h"tm1650__.display_num();`

### `tm1650_display_time`

- 显示：TM1650 SDA SCL 显示时间 分 秒
- 值输入：`SDA`, `SCL`, `m`, `s`, `point`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_TM1650#include "myLib/CH32V_TM1650.h"tm1650__.display_time(,,);`

## SPL06（id=375, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 6 块

### `k_continuou`

- 显示：spl连续模式(放初始化，默认已开)
- 下拉 `splmodes` 取值：开启温度和气压=DOU_LIANXU；开启温度=WENDU_LIANXU；开启气压=QIYA_LIANXU；关闭传感器=QIYA_MOSHI；重启=SPL06_REST_REG
- 生成代码：`spl0601_start_continuous();`

### `k_wendu`

- 显示：打开温度(默认已开)
- 下拉 `spldakai` 取值：温度=0x02；气压=0x01
- 生成代码：`spl0601_write(0x08,);`

### `spl06_init`

- 显示：SPL06初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `spl06_read`

- 显示：SPL06读
- 下拉 `splreadall` 取值：气压=spl0601_get_pressure()；温度=spl0601_get_temperature()；高度=spl06_gaodu(spl0601_get_pressure())

### `spl06_readpid`

- 显示：spl06读id(返回：十六0x10/十16)
- 生成代码：`spl0601_read(SPL_PID)`

### `spl06_while`

- 显示：SPL06读数据(执行)
- 生成代码：`spl0601_get_raw_temp();spl0601_get_raw_pressure();`

## ST7735（id=413, v0.0.4, 适用: ch32v003）— 22 块

### `st7735_clear`

- 显示：彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.clear();`

### `st7735_color`

- 下拉 `color` 取值：白色=TFT_LCD_WHITE；黑色=TFT_LCD_BLACK；蓝色=TFT_LCD_BLUE；淡紫色=TFT_LCD_BRED；青蓝色=TFT_LCD_GBLUE；红色=TFT_LCD_RED；洋红色=TFT_LCD_MAGENTA；绿色=TFT_LCD_GREEN；青色=TFT_LCD_CYAN；黄色=TFT_LCD_YELLOW；棕色=TFT_LCD_BROWN；棕红色=TFT_LCD_BRRED；灰色=TFT_LCD_GRAY；深蓝色=TFT_LCD_DARKBLUE；浅蓝色=TFT_LCD_LIGHTBLUE；灰蓝色=TFT_LCD_GRAYBLUE；浅绿色=TFT_LCD_LIGHTGREEN；浅灰色=TFT_LCD_LGRAY；浅灰蓝色=TFT_LCD_LGRAYBLUE；浅棕蓝色=TFT_LCD_LBBLUE

### `st7735_color_block`

- 生成代码：`0x`

### `st7735_drawcircle`

- 显示：彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft._circle(,,,);`

### `st7735_drawline`

- 显示：彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.draw_line(,,,,);`

### `st7735_drawpoint`

- 显示：彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.draw_point(,,);`

### `st7735_drawrect`

- 显示：彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft._rectangle(,,,,);`

### `st7735_hardspi_init`

- 显示：彩屏初始化（硬件SPI） CS DC RST
- 值输入：`CS`, `DC`, `RST`
- 下拉 `size` 取值：128*160=128,160；128*128=128,128；80*160=80,160
- 自动包含：#define  #define 
- 生成代码：`define_ST7735S_USE_HARDSPI#defineST7735S_USE_HARDSPIdefine_ASC2_12#defineASC2_12include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"var_declare_SPITFT spi_tft____SPITFT spi_tft`

### `st7735_print`

- 显示：彩屏打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.();`

### `st7735_roundrect`

- 显示：彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft._round_rect(,,,,,);`

### `st7735_set_direction`

- 显示：彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.set_direction();`

### `st7735_set_rgb`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1
- 自动包含：#define 
- 生成代码：`define_ST7735S_RGB_GBR_ORDER#defineST7735S_RGB_GBR_ORDER`

### `st7735_setbgmode`

- 显示：彩屏文本颜色与背景色
- 下拉 `bool` 取值：叠加=1；无叠加=0
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.set_bg_mode();`

### `st7735_setcursor`

- 显示：彩屏设置文本光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.set_cursor(,);`

### `st7735_settextcolor`

- 显示：彩屏设置文本颜色 背景颜色
- 值输入：`textcolor`, `textbgcolor`
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.set_text_color(,);`

### `st7735_settextsize`

- 显示：彩屏设置文本字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define  #include "myLib/CH32V_ST7735.h"
- 生成代码：`define_ASC2_#defineASC2_include_spitft#include "myLib/CH32V_ST7735.h"spi_tft.set_text_size();`

### `st7735_setwrap`

- 显示：彩屏文本自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.set_text_wrap();`

### `st7735_showfont`

- 显示：彩屏显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.draw_hanzi_();`

### `st7735_showpicture`

- 显示：彩屏显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft.show_picture(,,,,);`

### `st7735_showqrcode`

- 显示：彩屏显示二维码X Y 版本 纠错等级 信息
- 值输入：`x`, `y`, `data`
- 下拉 `size` 取值：1(21x21)=1；2(25x25)=2；3(29x29)=3；4(33x33)=4；5(37x37)=5；6(41x41)=6；7(45x45)=7；8(49x49)=8；9(53x53)=9；10(57x57)=10；11(61x61)=11；12(65x65)=12；13(69x69)=13；14(73x73)=14；15(77x77)=15；16(81x81)=16；17(85x85)=17；18(89x89)=18；19(93x93)=19；20(101x101)=20；21(101x101)=21；22(105x105)=22；23(109x109)=23；24(113x113)=24；25(117x117)=25；26(121x121)=26；27(125x125)=27；28(129x129)=28；29(133x133)=29；30(137x137)=30；31(141x141)=31；32(145x145)=32；33(149x149)=33；34(153x153)=34；35(157x157)=35；36(161x161)=36；37(165x165)=37；38(169x169)=38；39(173x173)=39；40(177x177)=40
- 下拉 `ecc` 取值：0=0；1=1；2=2；3=3
- 自动包含：#include "myLib/CH32V_ST7735.h"
- 生成代码：`include_spitft#include "myLib/CH32V_ST7735.h"spi_tft.show_qrcode(,,,,);`

### `st7735_soft_init`

- 显示：彩屏初始化（模拟SPI） CS SCK MOSI DC RST
- 值输入：`CS`, `SCK`, `MOSI`, `DC`, `RST`
- 下拉 `size` 取值：128*160=128,160；128*128=128,128；80*160=80,160
- 自动包含：#define  #include 
- 生成代码：`define_ASC2_12#defineASC2_12include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"var_declare_SPITFT spi_tft______SPITFT spi_tft(,,,,,);spi_tft.init();`

### `st7735_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_ST7735#include"myLib/CH32V_ST7735.h"spi_tft._triangle(,,,,,,);`

## TM1637（id=399, v0.0.2, 适用: ch32v003）— 8 块

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm1637_begin`

- 显示：TM1637 DIO CLK 初始化 亮度（0~7）
- 值输入：`SDA`, `SCL`, `brightness`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_CH32V_TM1637#include "myLib/CH32V_TM1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.begin();`

### `tm1637_clear`

- 显示：TM1637 DIO CLK 清除
- 值输入：`SDA`, `SCL`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_CH32V_TM1637#include "myLib/CH32V_TM1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.clear();`

### `tm1637_display_bit`

- 显示：TM1637 DIO CLK 第 位显示 小数点
- 值输入：`SDA`, `SCL`, `bit`, `num`, `point`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_CH32V_TM1637#include "myLib/CH32V_TM1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.display_bit(,-1,);`

### `tm1637_display_num`

- 显示：TM1637 DIO CLK 显示数字
- 值输入：`SDA`, `SCL`, `num`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_CH32V_TM1637#include "myLib/CH32V_TM1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.display_num();`

### `tm1637_display_time`

- 显示：TM1637 DIO CLK 显示时间 分 秒
- 值输入：`SDA`, `SCL`, `m`, `s`, `point`
- 自动包含：#include " TM1637 tm1637_
- 生成代码：`include_myLib_CH32V_TM1637#include "myLib/CH32V_TM1637.h"var_declare_TM1637 tm1637____TM1637 tm1637__(,);tm1637__.display_time(,,);`

## ZJ_EC11编码器（id=690, v0.0.5, 适用: c51/stc12/stc15/stc8/stc16/stc32g/tw32f003/twen32）— 3 块

### `ec11_x_jisuan`

- 显示：EC11定时器1MS中断扫描 第 通道 KA到 KB到 KD到 兼容51
- 值输入：`ka`, `kb`, `kd`
- 语句槽：`zhenzhuan`, `fanzhuan`, `anzhenzhuan`, `anfanzhuan`, `danji`, `shuangji`, `changan`, `changankai`
- 自动包含：#include "myLib/EC11_51.h"//声明库头文件 xdata tongdaoHC HC_
- 生成代码：`TRUEzhenzhuanfanzhuananzhenzhuananfanzhuandanjishuangjichanganchangankaiM1/=M0&=~;//高阻输入M1/=M0&=~;//高阻输入M1/=M0&=~;//高阻输入include_EC11#include "myLib/EC11_51.h"//声明库头文件defin_HC_xdata`

### `ec11_x_kuaiman`

- 显示：读通道 快转判断设置 MS 慢转执行 快转执行
- 语句槽：`IF0`, `IF1`
- 生成代码：`IF0IF1if(HC_.EC11_j_km) {}     else{}     HC_.EC11_j_km =`

### `ec11_x_shezhi`

- 显示：EC11初始设置 消抖 MS;双击 MS;长按 MS;长按回报 MS;
- 自动包含：#define KEY_COUNT_DESHAKING  #define KEY_COUNT_LONGT 
- 生成代码：`defineKEY_COUNT_DESHAKING#define KEY_COUNT_DESHAKING//按键消抖时间MSdefineKEY_COUNT_LONGT#define KEY_COUNT_LONGT//长按按键判断时间MSdefineKEY_COUNT_DUAL#define KEY_COUNT_DUAL//双击按键判断时间MSdefineKE`

## qma7981模拟（id=382, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 7 块

### `qma7981_be_init`

- 显示：qma7981初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `qma7981_new`

- 显示：刷新QMA7981
- 生成代码：`var_declare_int32 _accData[3];int32 _accData[3];qma7981_read_acc(_accData);`

### `qma7981_read_interrrp`

- 显示：qma7981读 中断
- 下拉 `taread` 取值：抬手唤醒=6；放手=7；运动检测=1；无动作=2；步数检测=5；大幅动作=3

### `qma7981_read_ints`

- 显示：qma7981读中断
- 生成代码：`qma7981_irq_hdlr()`

### `qma7981_readby`

- 显示：qma7981读

### `qma7981_readstepc`

- 显示：QMA7981获取步数
- 自动包含：#define 
- 生成代码：`define_QMA7981_STEPCOUNTER  1#defineQMA7981_STEPCOUNTER  1qma7981_read_stepcounter()`

### `qma7981_start_wakup`

- 显示：QMA7981启用 中断
- 下拉 `starts` 取值：抬手唤醒=  QMA7981_HAND_UP_DOWN  ；运动检测=  QMA7981_ANY_MOTION  ；无动作=  QMA7981_NO_MOTION  ；步数检测=  QMA7981_STEP_INT  ；大幅动作=  QMA7981_SIGNIFICANT_MOTION  
- 自动包含：#define 
- 生成代码：`define_#define`

## I2C从机库（id=640, v0.0.1, 适用: stc8）— 3 块

### `iic_slave_reg`

- 显示：设置IIC从机寄存器  地址 值
- 值输入：`addr`, `value`
- 自动包含：#include "
- 生成代码：`include_myLib_slave_iic#include "myLib/slave_iic.h"data_received[] =`

### `read_iic_slave_reg`

- 显示：读取IIC从机寄存器值  地址
- 值输入：`addr`
- 自动包含：#include "
- 生成代码：`include_myLib_slave_iic#include "myLib/slave_iic.h"data_received[]`

### `slave_iic_init`

- 显示：IIC从机初始化 IIC从机地址 IIC从机寄存器数量
- 值输入：`addr`
- 自动包含：#define  #include "
- setup 注入：hardiic_slave_init(
- 生成代码：`define_DEVICE_REG_MAX_LEN#defineDEVICE_REG_MAX_LENinclude_myLib_slave_iic#include "myLib/slave_iic.h"hardiic_slave_init_hardiic_slave_init();`

## 硬件SPL06（id=380, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 4 块

### `har_spl06_init`

- 显示：SPL06初始化
- 自动包含：#include 
- 生成代码：`include_myLib_spl06_hardiic#include"myLib/spl06_hardiic.h"spl06_init();delay(10);//初始化`

### `har_spl06_read`

- 显示：SPL06温度
- 下拉 `readwdqy` 取值：温度=spl0601_get_temperature()；气压=spl0601_get_pressure()；高度=spl06_gaodu(spl0601_get_pressure())；ID=spl0601_read(SPL_PID)

### `har_spl06_while`

- 显示：SPL06读数据(放执行)
- 生成代码：`spl0601_get_raw_temp();spl0601_get_raw_pressure();`

### `spl_shuoming`

- 显示：spl06硬件IIC说明 PID返回值：十六进制0x16,十进制10

## pcf8574（id=333, v2, 适用: stc12/stc15/stc8/stc16/stc32g/custom_51）— 5 块

### `erp_pcf8574_in`

- 显示：pcf8574 数字输入管脚
- 值输入：`pin`

### `erp_pcf8574_mode2`

- 显示：管脚 设为 模式
- 值输入：`pin`
- 下拉 `NAME` 取值：输出=OUTPUT；输入=INPUT；上拉输入=INPUT_PULLUP

### `erp_pcf8574_out`

- 显示：pcf8574 数字输出管脚 设为(电平)
- 值输入：`pin`, `d`

### `erp_pcf8574_start`

- 显示：初始化PCF8574 地址
- 值输入：`addr`
- 自动包含：#include " #include "
- 生成代码：`include_#include ""include_#include ""`

### `erp_pcf8574_toggle`

- 显示：pcf8574 翻转管脚
- 值输入：`pin`

## CRC校验算法（id=619, v0.0.5, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 1 块

### `ca_get_sum`

- 显示：获取 校验 数组 长度
- 值输入：`ptr`, `size`
- 下拉 `algorithm` 取值：累加和=sum；CRC8(0X07)=crc8_A；CRC8=crc8；CRC8(0xBA)=crc8_BA；CRC16=crc16；CRC32=crc32；djb2=djb2
- 自动包含：#include "
- 生成代码：`include_myLib_crc_check#include "myLib/crc_check.h"ca_get_(,)`

## QMC5883L地磁传感器（id=458, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 16 块

### `hmc_setup`

- 显示：qmc5883配置(放初始化) 不用放也行,默认有 读取速率 过采样率 数据输出速率 读数据速度
- 下拉 `qmc_dusulv` 取值：默认=0x78；0.75Hz=0 << 2；1.5Hz=1 << 2；3Hz=2 << 2；7.5Hz=3 << 2；15Hz=4 << 2；30Hz=5 << 2；75Hz=6 << 2
- 下拉 `qmc_gcyl` 取值：512=0；256=1；128=10；64=11
- 下拉 `qmc_scsl` 取值：10Hz=0；50Hz=1；100Hz=10；200Hz=11
- 下拉 `qmc_dsjsd` 取值：2G=0；8G=1
- 自动包含：#define  #define 
- 生成代码：`define_qmc_SULV#defineqmc_SULVdefine_OSR#defineOSRdefine_ODR#defineODRdefine_RNG#defineRNGqmc_write_reg(0X00,);`

### `xmc_continue`

- 显示：qmc5883连续读数据模式
- 生成代码：`qmc_write_reg(0x09 ,29);`

### `xmc_imis_xyz`

- 显示：qmc5883三轴磁力数组
- 生成代码：`qmc_cichang_dat`

### `xmc_init`

- 显示：qmc5883地磁初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

### `xmc_read_cichqd`

- 显示：qmc5883读磁场强弱
- 生成代码：`cichqd`

### `xmc_read_id`

- 显示：qmc5883读取ID(255/0xff)对的
- 生成代码：`qmc_read_reg(0x0D)`

### `xmc_read_me`

- 显示：qmc5883待机状态返回(不为0或255才对)
- 生成代码：`qmc_read_reg(0x09)`

### `xmc_read_statata`

- 显示：qmc5883状态/1才对
- 生成代码：`qmc_read_reg(0X06) & 0x01`

### `xmc_read_temper`

- 显示：qmc5883读取温度
- 生成代码：`qmc_read_temper()`

### `xmc_read_xyz`

- 显示：qmc5883地磁读

### `xmc_reset`

- 显示：qmc5883软复位
- 生成代码：`qmc_write_reg(0x0A,0x80);`

### `xmc_sprintf`

- 显示：qmc5883打印地磁参数(要自己搭串口块)，这里不作输出 sprintf( )

### `xmc_stanby`

- 显示：qmc5883待机
- 生成代码：`qmc_write_reg(0x09 ,28);`

### `xmc_while`

- 显示：qmc5883地磁刷新
- 生成代码：`qmc_while();`

### `xmc_work_mod`

- 显示：qmc5883工作模式  
- 下拉 `work_m` 取值：连续测量模式=1；休眠模式=0
- 生成代码：`qmc_SetMode();`

### `xmc_zhinanzhen`

- 显示：qmc5883指北针
- 生成代码：`zhibeizhen`

## ModbusSlave（id=408, v0.0.1, 适用: ch32v003）— 20 块

### `mb_func_enabled`

- 显示：Modbus 从机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbslavegetcoil`

- 显示：Modbus从机 获取线圈值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.GetCoil()`

### `mbslavegetdisc`

- 显示：Modbus从机 获取离散量值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.GetDisc()`

### `mbslavegetholdreg`

- 显示：Modbus从机 获取保持寄存器值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.GetHoldReg()`

### `mbslavegetinputreg`

- 显示：Modbus从机 获取输入寄存器值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.GetInputReg()`

### `mbslaveinit`

- 显示：Modbus 从机初始化 波特率 校验方式 从机地址
- 值输入：`baud`, `slaveaddr`
- 下拉 `UART` 取值：Serial1 RX(PD6) TX(PD5)=Serial1
- 下拉 `eparity` 取值：无校验=USART_Parity_No；偶校验=USART_Parity_Even；奇校验=USART_Parity_Odd
- 自动包含：#include "HardwareSerial.h" #include "mylib/MB_Slave.h"
- 生成代码：`include_HardwareSerial.h#include "HardwareSerial.h"include_modbus_mb#include "mylib/MB_Slave.h"include_modbus_slave_classMBSlave mbSlave(,&,,);mbSlave.Init();`

### `mbslaveinit1`

- 显示：Modbus 从机初始化 波特率 校验方式 从机地址 RS485控制脚 发送有效电平
- 值输入：`baud`, `slaveaddr`, `rs485_pin`
- 下拉 `UART` 取值：Serial1 RX(PD6) TX(PD5)=Serial1
- 下拉 `eparity` 取值：无校验=USART_Parity_No；偶校验=USART_Parity_Even；奇校验=USART_Parity_Odd
- 下拉 `level` 取值：1=1；0=0
- 自动包含：#include "HardwareSerial.h" #include "mylib/MB_Slave.h"
- 生成代码：`include_HardwareSerial.h#include "HardwareSerial.h"include_modbus_mb#include "mylib/MB_Slave.h"include_modbus_slave_classMBSlave mbSlave(,&,,,,);mbSlave.Init();`

### `mbslavepoll`

- 显示：Modbus从机 轮询函数
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_modbus_mb#include "mylib/MB_Slave.h"mbSlave.Poll();`

### `mbslavesetcoil`

- 显示：Modbus从机 设置线圈值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.SetCoil(,);`

### `mbslavesetdisc`

- 显示：Modbus从机 设置离散量值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.SetDisc(,);`

### `mbslavesetholdreg`

- 显示：Modbus从机 设置保持寄存器值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.SetHoldReg(,);`

### `mbslavesetinputreg`

- 显示：Modbus从机 设置输入寄存器值 地址 值
- 值输入：`addr`, `vol`
- 自动包含：#include "mylib/MB_Slave.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"mbSlave.SetInputReg(,);`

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
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"include_mylib_discnum#define S_DISCRETE_INPUT_NDISCRETES`

### `s_discrete_input_start`

- 显示：Modbus从机 设置离散量初始地址
- 值输入：`addr`
- 自动包含：#define S_DISCRETE_INPUT_START 
- 生成代码：`include_mylib_disc_start#define S_DISCRETE_INPUT_START`

### `s_reg_holding_nregs`

- 显示：Modbus从机 设置保持寄存器数量
- 自动包含：#include "mylib/MB_Slave.h" #define S_REG_HOLDING_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"include_mylib_holdnum#define S_REG_HOLDING_NREGS`

### `s_reg_holding_start`

- 显示：Modbus从机 设置保持寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_HOLDING_START 
- 生成代码：`include_mylib_holdreg_start#define S_REG_HOLDING_START`

### `s_reg_input_nregs`

- 显示：Modbus从机 设置输入寄存器数量
- 自动包含：#include "mylib/MB_Slave.h" #define S_REG_INPUT_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/MB_Slave.h"include_mylib_reginnum#define S_REG_INPUT_NREGS`

### `s_reg_input_start`

- 显示：Modbus从机 设置输入寄存器初始地址
- 值输入：`addr`
- 自动包含：#define S_REG_INPUT_START 
- 生成代码：`include_mylib_inputreg_start#define S_REG_INPUT_START`

## 比较器库（id=373, v1.2, 适用: stc12/stc15/stc8/stc16/stc32g）— 2 块

### `cmp9config`

- 显示：CMP9设置
- 自动包含：#include "
- 生成代码：`include_myLib_CMP9#include "myLib/CMP9.h"CMP_config();`

### `cmp9youhua`

- 显示：CMP优化
- 自动包含：#include "
- 生成代码：`include_myLib_CMP9#include "myLib/CMP9.h"CMP_youhua();`

## HX710B模块（id=311, v0.0.1, 适用: stc15/stc8）— 3 块

### `hx710_read`

- 显示：读取HX710B数据

### `stc8_get_weight`

- 显示：获取传感器值

### `stc8_init_hx710`

- 显示：HX710模块初始化 SCK OUT
- 值输入：`SCK`, `DT`
- 自动包含：#define  #define  HX710B_SCK_OUT {
- 生成代码：`define_#definedefine_ HX710B_SCK_OUT#define  HX710B_SCK_OUT {M1&=~M0/=;} //value_sck推挽输出define_#definedefine_HX710B_DT_IN#define HX710B_DT_IN {M1/=M0&=~;} //value_dt高阻输入include_#in`

## 宏，变量，引脚（id=656, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 8 块

### `def_shuoming`

- 显示：说明：新建变量请注意变量名以防跟天问底层冲突 然后在下方图形选择对应的变量与引脚 归类框不参与任何代码和结构(请自己加注释) 头文件的文件类型不懂的不要改，天问默认用的类型

### `define_define`

- 显示：变量名  指向 注释
- 值输入：`PINP`
- 自动包含：#define 
- 生成代码：`define_____#define////`

### `define_include`

- 显示：头文件精准定位  路径 文件名 类型
- 自动包含：#include "
- 生成代码：`include__.#include "/."`

### `define_include2`

- 显示：头文件自定义 文件名

### `elsedefined`

- 显示：否则(放在宏定义如果里) 执行
- 语句槽：`ifdefs`
- 生成代码：`ifdefs#else`

### `guileikuang`

- 显示：变量,宏,引脚 --注释 ----
- 语句槽：`gg`
- 生成代码：`ggvar_declare_____////`

### `guileikuang2`

- 显示：数据 --注释 --
- 语句槽：`gg`
- 生成代码：`gg//`

### `ifdefined`

- 显示：如果有宏定义 执行
- 语句槽：`ifdefs`
- 生成代码：`ifdefs#if defined()#endif`

## 我的PWM（id=554, v0.2, 适用: stc8）— 1 块

### `pwm`

- 显示：集体一天 为什么
- 值输入：`NAME`

## IMU六轴姿态解算（id=624, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 2 块

### `imu_zitai`

- 显示：IMU六轴姿态解算 陀螺仪X 陀螺仪Y 陀螺仪Z 加速度计X 加速度计Y
- 值输入：`gyr_x`, `gyr_y`, `gyr_z`, `acc_x`, `acc_y`, `acc_z`
- 自动包含：#include "
- 生成代码：`include_myLib_IMU_ZITAI#include "myLib/IMU_ZITAI.h"math_imu_dat(,,,,,);`

### `math_imu_yesim`

- 显示：IMU六轴姿态解算结果

## ADS1115模块（id=385, v0.0.2, 适用: stc8）— 4 块

### `stc_ads1115_dianya`

- 显示：读取通道 电压值（浮点数mv）
- 值输入：`ch`
- 生成代码：`stc_ads1115_dianya()`

### `stc_ads1115_getad`

- 显示：读取通道 ADC值
- 值输入：`ch`
- 生成代码：`stc_ads1115_getad()`

### `stc_ads1115init`

- 显示：ads1115初始化 SDA SCL 地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#define  #define 
- setup 注入：stc_ads1115_init();
- 生成代码：`define_ADS1115_ADDR#defineADS1115_ADDRdefine_SOFTIIC_SCL#defineSOFTIIC_SCL0x00xdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1&=~M0/=;} //推挽输出define_SOFTIIC_SDA#defineSOFTIIC_SDA`

### `tongdao`

- 下拉 `NAME` 取值：A0=0；A1=1；A2=2；A3=3

## NRF24L01（id=406, v0.0.2, 适用: ch32v003）— 17 块

### `nrf24l01_radio_hardspi_init`

- 显示：NRF24L01初始化（硬件spi） CE CSN IRQ
- 值输入：`CE`, `CSN`, `IRQ`
- 自动包含：#include  NRF24L01 nrf24l01(
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"var_declare_NRF24L01 nrf24l01___NRF24L01 nrf24l01(,,);nrf24l01.begin();`

### `nrf24l01_radio_rx_add`

- 显示：设置无线接收地址
- 值输入：`add`, `add1`, `add2`, `add3`, `add4`
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"var_declare_uint8_t nrf24l01_rx_add[5];uint8_t nrf24l01_rx_add[5];nrf24l01_rx_add[0]=;nrf24l01_rx_add[1]=;nrf24l01_rx_`

### `nrf24l01_radio_rx_ch`

- 显示：设置无线接收通道
- 值输入：`channal`
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.set_rx_ch();`

### `nrf24l01_radio_rx_name`

- 显示：无线读取变量
- 值输入：`name`
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.read_name()`

### `nrf24l01_radio_rx_nbyte`

- 显示：无线通讯有数据接收到
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.read()`

### `nrf24l01_radio_rx_num`

- 显示：无线读取数值
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.read_num()`

### `nrf24l01_radio_rx_read`

- 显示：无线通讯有数据接收到？
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.read()`

### `nrf24l01_radio_rx_setup`

- 显示：配置无线接收
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.rx_setup();`

### `nrf24l01_radio_rx_str`

- 显示：无线读取字符串
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.read_str()`

### `nrf24l01_radio_softspi_init`

- 显示：NRF24L01初始化（模拟spi） CE CSN IRQ SCK MISO
- 值输入：`CE`, `CSN`, `IRQ`, `SCK`, `MISO`, `MOSI`
- 自动包含：#include  NRF24L01 nrf24l01(
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"var_declare_NRF24L01 nrf24l01______NRF24L01 nrf24l01(,,,,,);nrf24l01.begin();`

### `nrf24l01_radio_tx_add`

- 显示：设置无线发送地址
- 值输入：`add`, `add1`, `add2`, `add3`, `add4`
- 自动包含：#include 
- 生成代码：`include_myLib_CH32V_NRF24L01#include"myLib/CH32V_NRF24L01.h"var_declare_uint8_t nrf24l01_tx_add[5];uint8_t nrf24l01_tx_add[5];nrf24l01_tx_add[0]=;nrf24l01_tx_add[1]=;nrf24l01_tx_ad`

### `nrf24l01_radio_tx_ch`

- 显示：设置无线发送通道
- 值输入：`channal`
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.set_tx_ch();`

### `nrf24l01_radio_tx_name`

- 显示：无线发送变量 =
- 值输入：`name`, `num`
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.write(,);`

### `nrf24l01_radio_tx_nbyte`

- 显示：无线发送数组
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.write();`

### `nrf24l01_radio_tx_num`

- 显示：无线发送数值
- 值输入：`num`
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.write();`

### `nrf24l01_radio_tx_setup`

- 显示：配置无线发送
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.tx_setup();`

### `nrf24l01_radio_tx_str`

- 显示：无线发送字符串
- 值输入：`str`
- 自动包含：#include 
- 生成代码：`include_"myLib_CH32V_NRF24L01"#include"myLib/CH32V_NRF24L01.h"nrf24l01.write();`

## 数码管（id=330, v0.0.4, 适用: stc8）— 1 块

### `led_dis_dir`

- 显示：字形码端口 位选码端口 添加显示数值
- 值输入：`f_port`, `p_port`, `dis_data`
- 自动包含：#define  #define F_PORT_IO {
- 生成代码：`define_#definedefine_F_PORT_IO#define F_PORT_IO {M1=0x00;M0=0x00;} //value_f_port双向IO口define_#definedefine_P_PORT_IO#define P_PORT_IO {M1=0x00;M0=0x00;} //value_p_port双向IO口include_`

## SHTC3温湿度模块（id=285, v0.03, 适用: stc15/stc8）— 2 块

### `shtc3_init`

- 显示：SHTC3模块初始化 SCL SDA
- 值输入：`shtc3scl`, `shtc3sda`
- 自动包含：#define SHTC3_SCL  #define SHTC3_SDA 
- 生成代码：`define_shtc3scl#define SHTC3_SCLdefine_shtc3sda#define SHTC3_SDAinclude_shtc3#include "myLib/SHTC3_STC8.h"SHTC3_INIT();//SHTC3初始化`

### `shtc3_read`

- 显示：读取SHTC3模块温湿度
- 生成代码：`Read_SHTC3();//读取当前温湿度`

## YX69017旋转角度传感器（id=317, v0.0.1, 适用: stc8）— 2 块

### `yx69017_int`

- 显示：YX69017角度传感器初始化 OUT
- 值输入：`PIN`
- 自动包含：#include "
- 生成代码：`var_declare_include_#include ""`

### `yx69017_juli`

- 显示：读YX69017角度传感器数据 OUT
- 值输入：`PIN`
- 自动包含：\n
- 生成代码：`var_declare_`

## PCF8563（id=395, v0.0.3, 适用: ch32v003）— 11 块

### `pcf8563_begin`

- 显示：PCF8563初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include "myLib/CH32V_PCF8563.h" PCF8563 pcf8563(
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"include_pcf8563_calssPCF8563 pcf8563(,);pcf8563.begin();`

### `pcf8563_clear_alarm`

- 显示：PCF8563清除闹钟标志
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"pcf8563.clearAlarm();`

### `pcf8563_clear_timer`

- 显示：PCF8563清除倒计数标志
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"pcf8563.clearTimer();`

### `pcf8563_date`

- 显示：年 月 日 周
- 值输入：`year`, `month`, `day`, `weekday`
- 生成代码：`"///"`

### `pcf8563_get_date_time`

- 显示：PCF8563读取数据
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"pcf8563.getDateTime();`

### `pcf8563_read`

- 显示：PCF8563获取
- 下拉 `state` 取值：年=Year；月=Month；日=Day；周=Weekday；时=Hour；分=Minute；秒=Second
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"pcf8563.get()`

### `pcf8563_set_alarm`

- 显示：PCF8563设置闹钟       分 时 日 周
- 值输入：`min`, `hour`, `day`, `weekday`
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"pcf8563.setAlarm(,,,);`

### `pcf8563_set_date_time`

- 显示：RTC设置时间 日期 时间
- 值输入：`date`, `time`
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h",,,,,,pcf8563.setDateTime();`

### `pcf8563_set_square_wave`

- 显示：PCF8563设置方波引脚输出 频率
- 下拉 `fre` 取值：32KHz=PCF8563_SQW_32KHZ；1024Hz=PCF8563_SQW_1024HZ；32Hz=PCF8563_SQW_32HZ；1Hz=PCF8563_SQW_1HZ；无输出=PCF8563_SQW_DISABLE
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"pcf8563.setSquareWave();`

### `pcf8563_set_timer`

- 显示：PCF8563倒计时     倒计数数值     频率     模式
- 值输入：`value`
- 下拉 `frequency` 取值：4096Hz=PCF8563_TMR_4096HZ；64Hz=PCF8563_TMR_64Hz；1Hz=PCF8563_TMR_1Hz；1/60Hz=PCF8563_TMR_1MIN
- 下拉 `is_pulsed` 取值：倒计数结束标志位有效时INT有效=0；INT脉冲有效=1
- 自动包含：#include "myLib/CH32V_PCF8563.h"
- 生成代码：`include_pcf8563_h#include "myLib/CH32V_PCF8563.h"pcf8563.setTimer(,,);`

### `pcf8563_time`

- 显示：时 分 秒
- 值输入：`hour`, `minute`, `second`
- 生成代码：`""`

## RGB_LED库（id=318, v0.0.1, 适用: stc8）— 2 块

### `my_led_off`

- 显示：关红灯

### `my_led_on`

- 显示：开红灯

## ST7789彩屏（id=586, v0.0.1, 适用: stc8/stc16/stc32g）— 20 块

### `wst7789_clear`

- 显示：ST7789彩屏清屏并设置背景颜色
- 值输入：`color`
- 生成代码：`ST7789_clear();`

### `wst7789_clear_16`

- 显示：ST7789彩屏设置清屏坐标并设置背景颜色 坐标X0 坐标Y 坐标X1 坐标Y1 背景颜色
- 值输入：`x0`, `y0`, `x1`, `y1`, `color`
- 生成代码：`ST7789_clear_16d(,,,,);`

### `wst7789_color`

- 下拉 `color` 取值：白色=ST7789_WHITE；黑色=ST7789_BLACK；蓝色=ST7789_BLUE；淡紫色=ST7789_BRED；青蓝色=ST7789_GBLUE；红色=ST7789_RED；洋红色=ST7789_MAGENTA；绿色=ST7789_GREEN；青色=ST7789_CYAN；黄色=ST7789_YELLOW；棕色=ST7789_BROWN；棕红色=ST7789_BRRED；灰色=ST7789_GRAY；深蓝色=ST7789_DARKBLUE；浅蓝色=ST7789_LIGHTBLUE；灰蓝色=ST7789_GRAYBLUE；浅绿色=ST7789_LIGHTGREEN；浅灰色=ST7789_LGRAY；浅灰蓝色=ST7789_LGRAYBLUE；浅棕蓝色=ST7789_LBBLUE

### `wst7789_color_block`

- 生成代码：`0x`

### `wst7789_color_mode`

- 显示：彩屏显示颜色模式切换(RGB/BGR)
- 下拉 `mode` 取值：0=0；1=1
- 自动包含：#define	ST7789_RGB_ORDER	
- 生成代码：`include_st7789_color_mode#define	ST7789_RGB_ORDER`

### `wst7789_direction`

- 显示：ST7789彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 生成代码：`ST7789_direction();`

### `wst7789_draw_circle`

- 显示：ST7789彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__CIRCLE#defineST7789__CIRCLEinclude_st7789#include "myLib/ST7789.h"ST7789__circle(,,,);`

### `wst7789_draw_img16`

- 显示：彩屏显示图片X Y 图片宽度 高度 从
- 值输入：`x`, `y`, `w`, `h`
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789_DRAW_IMG#defineST7789_DRAW_IMGinclude_st7789#include "myLib/ST7789.h"ST7789_draw_img16(,,,,);`

### `wst7789_draw_line`

- 显示：ST7789彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 生成代码：`ST7789_draw_line(,,,,);`

### `wst7789_draw_point`

- 显示：ST7789彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 生成代码：`ST7789_draw_point(,,);`

### `wst7789_draw_rectangle`

- 显示：ST7789彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__RECTANGLE#defineST7789__RECTANGLEinclude_st7789#include "myLib/ST7789.h"ST7789__rectangle(,,,,);`

### `wst7789_draw_round_rect`

- 显示：ST7789彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x1`, `y1`, `x2`, `y2`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__RECT#defineST7789__ROUND_RECTinclude_st7789#include "myLib/ST7789.h"ST7789__round_rect(,,,,,);`

### `wst7789_draw_triangel`

- 显示：ST7789彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789__TRIANGEL#defineST7789__TRIANGELinclude_st7789#include "myLib/ST7789.h"ST7789__triangel(,,,,,,);`

### `wst7789_init`

- 显示：ST7789彩屏初始化 分辨率 DataPortH RESET CS RS
- 值输入：`DATAPORTH`, `RESET`, `CS`, `RS`, `WR`, `RD`
- 下拉 `mode` 取值：普通IO模式=0；LCM模式=1
- 下拉 `resolution` 取值：240*320=240%320
- 自动包含：#define  #define 
- 生成代码：`define_#definedefine_#definedefine_ST7789_DATAPORTH_IN#define ST7789_DATAPORTH_IN {M1=0xff;M0=0x00;} //高阻输入define_ST7789_DATAPORTH_OUT#define ST7789_DATAPORTH_OUT {M1=0x00;M0=0xff;`

### `wst7789_set_windows`

- 显示：ST7789彩屏设置窗口位置 X1 Y1 X2 Y2
- 值输入：`x1`, `y1`, `x2`, `y2`
- 生成代码：`ST7789_set_windows(,,,);`

### `wst7789_show_char`

- 显示：彩屏显示字符 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`char`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_char(,,,,,,);`

### `wst7789_show_float`

- 显示：彩屏显示小数 精度（1~4） 坐标X Y 字体颜色 背景颜色
- 值输入：`num`, `pre`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #define 
- 生成代码：`define_ST7789_SHOW_NUM#defineST7789_SHOW_NUMdefine_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_float(,,,,,,,);`

### `wst7789_show_num`

- 显示：彩屏显示数字 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`num`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #define 
- 生成代码：`define_ST7789_SHOW_NUM#defineST7789_SHOW_NUMdefine_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_num(,,,,,,);`

### `wst7789_show_string`

- 显示：彩屏显示字符串 坐标X Y 字体颜色 背景颜色 字体大小
- 值输入：`string`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ASC2_#defineASC2_include_st7789#include "myLib/ST7789.h"ST7789_show_string(,,,,,,);`

### `wst7789_showfont`

- 显示：ST7789彩屏显示汉字 坐标X Y 字体颜色 背景颜色  字体大小
- 值输入：`font`, `x`, `y`, `fc`, `bc`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 下拉 `mode` 取值：无叠加=0；叠加=1
- 自动包含：#define  #include "myLib/ST7789.h"
- 生成代码：`define_ST7789_SHOW_FONT#defineST7789_SHOW_FONTinclude_st7789#include "myLib/ST7789.h"ST7789_show_font(,,,,,);`

## IRSendRev（id=405, v0.0.1, 适用: ch32v003）— 7 块

### `irsendrev_available`

- 显示：红外接收到数据？
- 自动包含：#include "myLib/CH32V_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_CH32V_IRSendRev#include "myLib/CH32V_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.available()`

### `irsendrev_recv`

- 显示：红外接收数据
- 自动包含：#include "myLib/CH32V_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_CH32V_IRSendRev#include "myLib/CH32V_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv()`

### `irsendrev_recv_addr`

- 显示：红外接收地址
- 自动包含：#include "myLib/CH32V_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_CH32V_IRSendRev#include "myLib/CH32V_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv_addr()`

### `irsendrev_recv_begin`

- 显示：红外接收初始化 引脚
- 值输入：`PIN`
- 自动包含：#include "myLib/CH32V_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_CH32V_IRSendRev#include "myLib/CH32V_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.begin();`

### `irsendrev_recv_callback`

- 显示：红外接收回调函数
- 自动包含：#include "myLib/CH32V_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_CH32V_IRSendRev#include "myLib/CH32V_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.recv_callback();`

### `irsendrev_send_begin`

- 显示：红外发送初始化 引脚
- 下拉 `channel` 取值：PD2(TIM1_CH1)-00=PD2(TIM1_CH1)；PA1(TIM1_CH2)-00=PA1(TIM1_CH2)；PC3(TIM1_CH3)-00=PC3(TIM1_CH3)；PC4(TIM1_CH4)-00=PC4(TIM1_CH4)；PC6(TIM1_CH1)-01=PC6(TIM1_CH1)；PC7(TIM1_CH2)-01=PC7(TIM1_CH2)；PC0(TIM1_CH3)-01=PC0(TIM1_CH3)；PD3(TIM1_CH4)-01=PD3(TIM1_CH4)；PC4(TIM1_CH1)-11=PC4(TIM1_CH1)；PC7(TIM1_CH2)-11=PC7(TIM1_CH2)；PC5(TIM1_CH3)-11=PC5(TIM1_CH3)；PD4(TIM1_CH4)-11=PD4(TIM1_CH4)；PD4(TIM2_CH1)-00=PD4(TIM2_CH1)；PD3(TIM2_CH2)-00=PD3(TIM2_CH2)；PC0(TIM2_CH3)-00=PC0(TIM2_CH3)；PD7(TIM2_CH4)-00=PD7(TIM2_CH4)；PC5(TIM1_CH1)-01=PC5(TIM1_CH1)；PC2(TIM2_CH2)-01=PC2(TIM2_CH2)；PD2(TIM2_CH3)-01=PD2(TIM2_CH3)；PC1(TIM2_CH4)-01=PC1(TIM2_CH4)；PC1(TIM2_CH1)-10=PC1(TIM2_CH1)；PD3(TIM1_CH2)-10=PD3(TIM1_CH2)；PC0(TIMW_CH3)-10=PC0(TIMW_CH3)；PD7(TIM2_CH4)-20=PD7(TIM2_CH4)；PC1(TIM2_CH1)-11=PC1(TIM2_CH1)；PC7(TIM2_CH2)-11=PC7(TIM2_CH2)；PD6(TIM2_CH3)-11=PD6(TIM2_CH3)；PD5(TIM2-CH4)-11=PD5(TIM2-CH4)
- 自动包含：#include "myLib/CH32V_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_CH32V_IRSendRev#include "myLib/CH32V_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.begin(,);`

### `irsendrev_send_nec`

- 显示：红外发送NEC码 地址 命令
- 值输入：`address`, `command`
- 自动包含：#include "myLib/CH32V_IRSendRev.h" IRSendRev irsendrev;
- 生成代码：`include_CH32V_IRSendRev#include "myLib/CH32V_IRSendRev.h"var_declare_irsendrevIRSendRev irsendrev;irsendrev.send_nec(,);`

## 超声波（id=414, v0.0.1, 适用: ch32v003）— 2 块

### `ultrasonic1`

- 显示：读四线超声波传感器 TRIG ECHO
- 值输入：`TRIG`, `ECHO`
- 自动包含：#include "myLib/CH32V_Ultrasonic.h" Ultrasonic Ultrasonic_
- 生成代码：`include_Ultrasonic#include "myLib/CH32V_Ultrasonic.h"declare_Ultrasonic__Ultrasonic Ultrasonic__(,);Ultrasonic__.distance()`

### `ultrasonic2`

- 显示：读三线超声波传感器在
- 值输入：`PIN`
- 自动包含：#include "myLib/CH32V_Ultrasonic.h" Ultrasonic Ultrasonic_
- 生成代码：`include_Ultrasonic#include "myLib/CH32V_Ultrasonic.h"declare_Ultrasonic_Ultrasonic Ultrasonic_();Ultrasonic_.distance()`

## 8H1K08可用的OLED精简库V2.0（id=383, v2.0, 适用: stc8/stc16）— 9 块

### `stc8h1k08oled_clear`

- 显示：OLED清屏
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_clear();//OLED清屏`

### `stc8h1k08oled_display`

- 显示：OLED更新显示
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_display();//OLED更新显示`

### `stc8h1k08oled_init`

- 显示：OLED初始化 SCL SDA 设备地址
- 值输入：`scl`, `sda`, `arrd`
- 自动包含：#include " #define 
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"define_SOFTIIC_SCL#defineSOFTIIC_SCL0x00xdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;} //开漏输出define_SOFTIIC_SDA#def`

### `stc8h1k08oled_show_char`

- 显示：OLED显示字符 坐标X Y
- 值输入：`char`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_show_char(,,);//显示字符`

### `stc8h1k08oled_show_hz`

- 显示：OLED显示汉字 坐标X Y
- 值输入：`str`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_show_font12(,,);//显示汉字`

### `stc8h1k08oled_show_jx`

- 显示：OLED绘制矩形 坐标X1 Y1 坐标X2 Y2
- 值输入：`x1`, `y1`, `x2`, `y2`
- 下拉 `name` 取值：亮=1；灭=0
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_show_rectangle(,,,,);//绘制矩形`

### `stc8h1k08oled_show_num`

- 显示：OLED显示数字 坐标X Y
- 值输入：`num`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_show_num(,,);//显示数字`

### `stc8h1k08oled_show_string`

- 显示：OLED显示字符串 坐标X Y
- 值输入：`string`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_show_string(,,);//显示字符串`

### `stc8h1k08oled_show_xd`

- 显示：OLED绘制线段 坐标X1 Y1 坐标X2 Y2
- 值输入：`x1`, `y1`, `x2`, `y2`
- 下拉 `lm` 取值：亮=1；灭=0
- 自动包含：#include "
- 生成代码：`include_mylib_SZSOLED_V2#include "mylib/SZSOLED_V2.h"oled_show_line(,,,,);//绘制线段`

## MAX6675（id=400, v0.0.2, 适用: ch32v003）— 4 块

### `max6675_hardspi_init`

- 显示：MAX6675初始化（硬件SPI） CS
- 值输入：`CS`
- 自动包含：#include " MAX6675 max6675(
- 生成代码：`include_myLib_CH32V_MAX6675#include "myLib/CH32V_MAX6675.h"var_declare_MAX6675 max6675_MAX6675 max6675();max6675.begin();`

### `max6675_read_reg`

- 显示：MAX6675读取原始数据
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `max6675_read_temp`

- 显示：MAX6675读取温度
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `max6675_softspi_init`

- 显示：MAX6675初始化（软件SPI） SO SCK CS
- 值输入：`SO`, `SCK`, `CS`
- 自动包含：#include " MAX6675 max6675(
- 生成代码：`include_myLib_CH32V_MAX6675#include "myLib/CH32V_MAX6675.h"var_declare_MAX6675 max6675___MAX6675 max6675(,,);max6675.begin();`

## SI5351驱动库（id=552, v0.0.1, 适用: stc12/stc15/stc8/stc16/stc32g）— 2 块

### `stc_si351_init`

- 显示：初始化SI5351 SDA SCL ADDR
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#define SI5351_ADDR  #define SOFTIIC_SCL 
- 生成代码：`define_ADDR#define SI5351_ADDRdefine_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTII`

### `stc_si351_setfre`

- 显示：SI5351输出频率设置    频率（Hz） 通道
- 下拉 `channel` 取值：0=0；1=1；2=2
- 生成代码：`SetFrequency(,);`

## 卡尔曼滤波（id=625, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 4 块

### `kalmaninittt`

- 显示：卡尔曼滤波初始化
- 自动包含：#include "
- 生成代码：`include_myLib_kalman#include "myLib/kalman.h"kalman_init(&krmstate, 0, 1, 0.01, 0.1);// 初始化卡尔曼滤波器`

### `kalmanruntt`

- 显示：循环更新卡尔曼滤波
- 生成代码：`/* 循环更新卡尔曼滤波器状态变量和协方差矩阵，并输出结果*/     for (krm_i = 0; krm_i < sizeof(krm_z)/sizeof(float); krm_i++) {       kalman_predict(&krmstate, krm_z[krm_i]);      kalman_update(&krmstate, krm`

### `kalmanzuobiaosta`

- 显示：读卡尔曼

### `kalmanzuobiaoxyz`

- 显示：卡尔曼读传感器 保存到 以解算
- 值输入：`X`
- 下拉 `krmmr` 取值：x=x；y=y；z=z
- 生成代码：`krmstate.=`

## OLED12864（id=532, v0.0.2, 适用: ch32v103/ch32v003）— 13 块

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

## PT多任务库（id=631, v0.0.5, 适用: tw32f003/Air001/twen32/asr_mcu/ch32v103/ch32v003/ch57x/apm32f103）— 9 块

### `pt_chaxun`

- 显示：查询任务名 是否开启（返回1开启，0关闭）
- 生成代码：`pt_hc[ptrw_].Yun`

### `pt_chezi`

- 显示：调整任务名 运行间隔时间
- 值输入：`NAME`
- 下拉 `NAME3` 取值：MS=*1；秒=*1000
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 生成代码：`pt_hc[ptrw_].ItvTimer =; pt_hc[ptrw_].Yun=`

### `pt_dingshi`

- 显示：定时器1MS中断调用。 声明 任务的空间有几个任务申请几个。
- 自动包含：#include "myLib/ptduorw/pt.h"//包含头文件 void pt_jishi(void)\n{\n  unsigned char i = 0;\n  for(i = 0;i < 
- 生成代码：`include_mylib_pt#include "myLib/ptduorw/pt.h"//包含头文件definit_pt_hc[]static  pt pt_hc[];//声明任务参数结构体definit_pt_jishivoid pt_jishi(void) {   unsigned char i = 0;   for(i = 0;i <; i++) `

### `pt_guaqi`

- 显示：任务挂起等待条件为真继续执行
- 值输入：`NAME`
- 生成代码：`PT_WAIT_UNTIL(pt, ());//等待条件成立`

### `pt_guaqij`

- 显示：任务挂起等待条件为假继续执行
- 值输入：`NAME`
- 生成代码：`PT_WAIT_UNTIL(pt, !());//等待条件不成立`

### `pt_guaqijs`

- 显示：任务挂起计时 后执行
- 值输入：`NAME`
- 下拉 `NAME` 取值：MS=1；秒=1000
- 生成代码：`pt_hc[pt].Timer =*; PT_WAIT_UNTIL(pt, !(pt_hc[pt].Timer));//等待计时时间到`

### `pt_renwu`

- 显示：任务名 默认 任务初始化 循环执行 挂起 后循环执行
- 值输入：`NAME`
- 语句槽：`DO0`, `DO`
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 下拉 `NAME3` 取值：MS=*1；秒=*1000
- 自动包含：#include "myLib/ptduorw/pt.h"//包含头文件 unsigned char PT_int=0;//任务编号变量
- setup 注入：ptrw_ PT_int++;//编号自增
- 生成代码：`DO0DOinclude_mylib_pt#include "myLib/ptduorw/pt.h"//包含头文件var_declare_uint8  PT_MAX=0unsigned char PT_int=0;//任务编号变量var_declare_uint8  ptrw_TS_intunsigned char ptrw_= 0;//任务名变量defin`

### `pt_xinhaoliangf`

- 显示：信号量发送一个信号 初始值
- 自动包含：static struct pt_sem ptsem_ #include "myLib/ptduorw/pt-sem.h"//包含头文件
- setup 注入：PT_SEM_INIT(&ptsem_
- 生成代码：`var_declare_static struct pt_sem ptsem_;__声明信号量变量。static struct pt_sem ptsem_;//声明信号量变量。PT_SEM_INIT_&ptsem_PT_SEM_INIT(&ptsem_,);//初始化信号量。include_mylib_ptsem#include "myLib/ptduorw`

### `pt_xinhaoliangx`

- 显示：任务挂起等待，信号 并消耗一个信号量
- 自动包含：#include "myLib/ptduorw/pt-sem.h"//包含头文件
- 生成代码：`include_mylib_ptsem#include "myLib/ptduorw/pt-sem.h"//包含头文件PT_SEM_WAIT(pt, &ptsem_);`

## DS18B20（id=403, v0.0.1, 适用: ch32v003）— 1 块

### `ds18b20_read`

- 显示：DS18B20读取温度在
- 值输入：`PIN`
- 自动包含：#include " DS18B20 DS18B20_
- 生成代码：`include_myLib_DS18B20#include "myLib/DS18B20.h"var_declare_DS18B20 DS18B20__DS18B20 DS18B20_();DS18B20_.read()`

## ModbusMaster（id=407, v0.0.1, 适用: ch32v003）— 12 块

### `mb_func_enabled`

- 显示：Modbus 主机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbmasterinit`

- 显示：Modbus 主机初始化 波特率 校验方式
- 值输入：`baud`
- 下拉 `UART` 取值：Serial1 RX(PD6) TX(PD5)=Serial1
- 下拉 `eparity` 取值：无校验=USART_Parity_No；偶校验=USART_Parity_Even；奇校验=USART_Parity_Odd
- 自动包含：#include  #include 
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_mylib_MB_Master#include"mylib/MB_Master.h"var_declare_MBMaster mbMaster_&__MBMaster mbMaster(&,,);mbMaster.Init();`

### `mbmasterinit1`

- 显示：Modbus 主机初始化 波特率 校验方式 RS485控制脚 发送有效电平
- 值输入：`baud`, `rs485_pin`
- 下拉 `UART` 取值：Serial1 RX(PD6) TX(PD5)=Serial1
- 下拉 `eparity` 取值：无校验=USART_Parity_No；偶校验=USART_Parity_Even；奇校验=USART_Parity_Odd
- 下拉 `level` 取值：1=1；0=0
- 自动包含：#define  #include 
- 生成代码：`define_MBMASTER_1#defineMBMASTER_1include_HardwareSerial#include"HardwareSerial.h"include_mylib_MB_Master#include"mylib/MB_Master.h"var_declare_MBMaster mbMaster_&____MBMaster mbMa`

### `mbmasterreqreadcoils`

- 显示：Modbus主机请求读取线圈 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqReadCoils(,,,,)`

### `mbmasterreqreaddiscreteinputs`

- 显示：Modbus主机请求读离散量输入 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqReadDiscreteInputs(,,,,)`

### `mbmasterreqreadholdingregister`

- 显示：Modbus主机请求读保持寄存器 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqReadHoldingRegister(,,,,)`

### `mbmasterreqreadinputregister`

- 显示：Modbus主机请求读输入寄存器 从机地址 起始地址 数量 超时时间(ms) 到
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqReadInputRegister(,,,,)`

### `mbmasterreqreadwriteholdingregister_s`

- 显示：Modbus主机请求读写多个保持寄存器 从机地址 读起始地址 数量 写起始地址 超时时间(ms)
- 值输入：`id`, `raddr`, `ruslen`, `waddr`, `wuslen`, `timeout`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqReadWriteHoldingRegister_S(,,,,,,)`

### `mbmasterreqwritecoil`

- 显示：Modbus主机请求写单个线圈 从机地址 线圈地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`
- 下拉 `coildata` 取值：0=0；1=1
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqWriteCoil(,,,)`

### `mbmasterreqwritecoil_s`

- 显示：Modbus主机请求写多个线圈 从机地址 起始地址 数量 超时时间(ms) 从
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqWriteCoil_S(,,,,)`

### `mbmasterreqwriteholdingregister`

- 显示：Modbus主机请求写单个保持寄存器 从机地址 起始地址 超时时间(ms) 值
- 值输入：`id`, `addr`, `timeout`, `dat`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqWriteHoldingRegister(,,,)`

### `mbmasterreqwriteholdingregister_s`

- 显示：Modbus主机请求写多个保持寄存器 从机地址 起始地址 数量 超时时间(ms) 从
- 值输入：`id`, `addr`, `uslen`, `timeout`
- 自动包含：#include 
- 生成代码：`include_mylib_MB_Master#include"mylib/MB_Master.h"mbMaster.ReqWriteHoldingRegister_S(,,,,)`

## modbus_slave（id=135, v0.0.2, 适用: stc8）— 21 块

### `embenable`

- 显示：Modbus 从机协议栈开始运行
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"eMBEnable();`

### `embinit`

- 显示：Modbus 从机初始化 从机地址 波特率 校验方式
- 值输入：`slaveaddr`, `ulbaudrate`
- 下拉 `eparity` 取值：无校验=MB_PAR_NONE；偶校验=MB_PAR_EVEN；奇校验=MB_PAR_ODD
- 自动包含：#include "mylib/modbus/mb.h" #define MB_SLAVE_RTU_ENABLED 1
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_slave_enable#define MB_SLAVE_RTU_ENABLED 1eMBInit(MB_RTU,,0,,);`

### `embpoll`

- 显示：Modbus 从机轮询函数
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"eMBPoll();`

### `mb_func_enabled`

- 显示：Modbus 从机  
- 下拉 `func` 取值：读输入寄存器=MB_FUNC_READ_INPUT_ENABLED；读保持寄存器=MB_FUNC_READ_HOLDING_ENABLED；写单个保持寄存器=MB_FUNC_WRITE_HOLDING_ENABLED；写多个保持寄存器=MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED；读写保持寄存器=MB_FUNC_READWRITE_HOLDING_ENABLED；读取线圈=MB_FUNC_READ_COILS_ENABLED；写单个线圈=MB_FUNC_WRITE_COIL_ENABLED；写多个线圈=MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED；读离散量输入=MB_FUNC_READ_DISCRETE_INPUTS_ENABLED
- 下拉 `enable` 取值：不使能=0；使能=1
- 自动包含：#define 
- 生成代码：`include_mylib_func_enable#define`

### `mbdiscnum`

- 显示：Modbus从机设置离散量输入数量
- 值输入：`num`
- 自动包含：#include "mylib/modbus/mb.h" #define S_DISCRETE_INPUT_NDISCRETES 
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_discnum#define S_DISCRETE_INPUT_NDISCRETES`

### `mbrcoilsnum`

- 显示：Modbus 从机设置线圈数量
- 值输入：`coilsnum`
- 自动包含：#include "mylib/modbus/mb.h" #define S_COIL_NCOILS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_coilsnum#define S_COIL_NCOILS`

### `mbregholdnum`

- 显示：Modbus从机设置保持寄存器数量
- 值输入：`num`
- 自动包含：#include "mylib/modbus/mb.h" #define S_REG_HOLDING_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_holdnum#define S_REG_HOLDING_NREGS`

### `mbreginnum`

- 显示：Modbus从机设置输入寄存器数量
- 值输入：`num`
- 自动包含：#include "mylib/modbus/mb.h" #define S_REG_INPUT_NREGS 
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_reginnum#define S_REG_INPUT_NREGS`

### `mbslaveuartx`

- 显示：Modbus从机使用
- 下拉 `uartx` 取值：UART1 RX(P3_0) TX(P3_1)=0；UART3 RX(P5_0) TX(P5_1)=1
- 自动包含：#include "mylib/modbus/mb.h" #define modbus_uartx 
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_slave_uartx#define modbus_uartx`

### `modbus_get_coil`

- 显示：Modbus从机获取线圈值  地址
- 值输入：`addr`
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"modbus_get_coil()`

### `modbus_get_hold_reg`

- 显示：读取保持寄存器值 地址
- 值输入：`addr`
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"usSRegHoldBuf[];`

### `modbus_read_coils_callback`

- 显示：Modbus从机读取线圈回调函数 读取的地址
- 语句槽：`readcoil`
- 自动包含：#include "mylib/modbus/mb.h" void modbus_read_coils_callback(USHORT addr){\n
- 生成代码：`readcoilinclude_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_read_coils_callbackvoid modbus_read_coils_callback(USHORT addr){}`

### `modbus_read_disc_callback`

- 显示：Modbus从机读离散量输入回调函数 读取的地址
- 语句槽：`readdisc`
- 自动包含：#include "mylib/modbus/mb.h" void modbus_read_disc_callback(USHORT addr){\n
- 生成代码：`readdiscinclude_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_read_disc_callbackvoid modbus_read_disc_callback(USHORT addr){}`

### `modbus_read_hold_callback`

- 显示：Modbus从机读保持寄存器回调函数 读取的地址
- 语句槽：`readhold`
- 自动包含：#include "mylib/modbus/mb.h" void modbus_read_hold_callback(USHORT addr){\n
- 生成代码：`readholdinclude_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_raed_hold_callbackvoid modbus_read_hold_callback(USHORT addr){}`

### `modbus_read_input_callback`

- 显示：Modbus从机读输入寄存器回调函数 读取的地址
- 语句槽：`readinput`
- 自动包含：#include "mylib/modbus/mb.h" void modbus_read_input_callback(USHORT addr){\n
- 生成代码：`readinputinclude_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_read_input_callbackvoid modbus_read_input_callback(USHORT addr){}`

### `modbus_set_coil`

- 显示：Modbus从机设置线圈值  地址 值
- 值输入：`addr`, `coilvalue`
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"modbus_set_coil(,);`

### `modbus_set_disc`

- 显示：Modbus从机设置离散量值  地址 值
- 值输入：`addr`, `discvalue`
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"modbus_set_disc(,);`

### `modbus_set_hold_reg`

- 显示：Modbus从机设置保持寄存器值  地址 值
- 值输入：`addr`, `regvalue`
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"usSRegHoldBuf[]=`

### `modbus_set_input_reg`

- 显示：Modbus从机设置输入寄存器值  地址 值
- 值输入：`addr`, `regvalue`
- 自动包含：#include "mylib/modbus/mb.h"
- 生成代码：`include_mylib_modbus_mb#include "mylib/modbus/mb.h"usSRegInBuf[]=`

### `modbus_write_coils_callback`

- 显示：Modbus从机写线圈回调函数 写入的地址
- 语句槽：`writecoils`
- 自动包含：#include "mylib/modbus/mb.h" void modbus_write_coils_callback(USHORT addr){\n
- 生成代码：`writecoilsinclude_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_write_coils_callbackvoid modbus_write_coils_callback(USHORT addr){}`

### `modbus_write_hold_callback`

- 显示：Modbus从机写保持寄存器回调函数 写入的地址
- 语句槽：`writehold`
- 自动包含：#include "mylib/modbus/mb.h" void modbus_write_hold_callback(USHORT addr){\n
- 生成代码：`writeholdinclude_mylib_modbus_mb#include "mylib/modbus/mb.h"include_mylib_modbus_write_hold_callbackvoid modbus_write_hold_callback(USHORT addr){}`

## 按键库（id=444, v0.0.1, 适用: ch32v003）— 2 块

### `key_scan`

- 显示：按键 定时器1MS中断扫描 引脚 按键单击执行 按键双击执行 按键三击执行 按键长按执行
- 值输入：`pin`
- 语句槽：`danji`, `shuangji`, `sanji`, `changan`, `changankai`
- 自动包含：#include " Key Key_
- setup 注入：pinMode(
- 生成代码：`danjishuangjisanjichanganchangankaiinclude_myLib_CH32V_Key#include "myLib/CH32V_Key.h"var_declare_Key Key__Key Key_();pinMode__ GPIO_Mode_IPUpinMode(, GPIO_Mode_IPU);switch (Key_.K`

### `key_shezhi`

- 显示：参数设置 消抖 MS;双击 MS;长按回报 MS; 默认1MS时
- 自动包含：#define  #define 
- 生成代码：`define_Key_Delay_Time__按键消抖时间#defineKey_Delay_Time//按键消抖时间define_Key_Double_Time__双击有效间隔时间#defineKey_Double_Time//双击有效间隔时间define_Key_Long_Time__长按回报时间#defineKey_Long_Time//长按回报时间`

## qmc6308（id=528, v0.0.01, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 4 块

### `qmc6308_duid`

- 显示：qmc6308读ID
- 生成代码：`qmc6308_read_reg(0x00)`

### `qmc6308_dujiaodu`

- 显示：qmc6308读
- 自动包含：#include "mylib/qmc6308.h"
- 生成代码：`include_qmc6308#include "mylib/qmc6308.h"`

### `qmc6308_soft_init`

- 显示：qmc6308初始化SDA SCL 地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#define QMC6308_ADDR  #define SOFTIIC_SCL 
- 生成代码：`include_QMC6308_ADDR#define QMC6308_ADDRdefine_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdef`

### `qmc6308_up_dat`

- 显示：qmc6308刷新
- 生成代码：`var_declare_float  qmc6308_angle[3];float  qmc6308_angle[3];qmc6308_read_XYZ();`

## TM1809（id=381, v0.0.3, 适用: stc8/stc32g）— 3 块

### `stc8_tm1809_init`

- 显示：TM1809模块初始化 共 个
- 值输入：`PIN`, `NUM`
- 自动包含：#define  #define 
- 生成代码：`define_TM1809_PIN__设置为TM1809的引脚#defineTM1809_PIN//设置为TM1809的引脚define_TM1809_NUM__设置TM1809数量#defineTM1809_NUM//设置TM1809数量0x00xdefine_TM1809_PIN_MODE#define TM1809_PIN_MODE {M1&=~M0/`

### `stc8_tm1809_set_color`

- 显示：第 个TM1809写入 通道1 通道2 通道3 通道4
- 值输入：`NUM`, `R1`, `G1`, `B1`, `R2`, `G2`, `B2`, `R3`, `G3`, `B3`
- 生成代码：`TM1809_set_color(,,,,,,,,,);`

### `stc8_tm1809_show`

- 显示：更新TM1809
- 生成代码：`TM1809_show();//更新TM1809状态`

## 舵机（id=769, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 1 块

### `_111`

- 显示：设置舵机 角度为（0~180°）
- 值输入：`ioinput`, `num`
- 自动包含：#include "myLib/asr_servo.h" Servo servo_
- setup 注入：servo_
- 生成代码：`include_asr_servo#include "myLib/asr_servo.h"var_declare_servo_Servo servo_servo_attach_servo_.attach();servo_.write();`

## P2.5颗粒模块（SY210）（id=448, v0.0.1, 适用: stc8/stc32g）— 2 块

### `sy210_init`

- 显示：SY210模块
- 下拉 `uart` 取值：UART1_RX_P30, UART1_TX_P31=0；UART1_RX_P36, UART1_TX_P37=1；UART1_RX_P16, UART1_TX_P17=2；UART1_RX_P43, UART1_TX_P44=3；UART2_RX_P10, UART2_TX_P11=4；UART2_RX_P46, UART2_TX_P47=5；UART3_RX_P00, UART3_TX_P01=6；UART3_RX_P50, UART3_TX_P51=7；UART4_RX_P02, UART4_TX_P03=8；UART4_RX_P52, UART4_TX_P53=9
- 自动包含：#include "
- 生成代码：`include_mylib/stc8_sy210#include "mylib/stc8_sy210.h"sy210_init();`

### `sy210_shuju`

- 显示：获取SY210模块数据
- 下拉 `NAME` 取值：UART1=1；UART2=2；UART3=3；UART4=4
- 自动包含：#define 
- 生成代码：`define_SY210RXD#defineSY210RXDsy210_shuju()`

## 无线接收（id=594, v0.0.1, 适用: tw32f003/twen32/ch32v103/ch32v003）— 6 块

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
- 自动包含：#include "tw32_rcswitch.h"
- 生成代码：`include_asr_rcswitch.h#include "tw32_rcswitch.h"define__classmyswitch_.enableReceive();\r`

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

## DHTxx（id=404, v0.0.1, 适用: ch32v003）— 3 块

### `dhtxx_init`

- 显示：初始化 在
- 值输入：`PIN`
- 下拉 `type` 取值：DHT11=DHT11；DHT21=DHT21；DHT22=DHT22；AM2301=AM2301
- 自动包含：#include " DHTxx dht_
- 生成代码：`include_myLib_DHTxx#include "myLib/DHTxx.h"var_declare_DHTxx dht___DHTxx dht_(,);`

### `dhtxx_readhumidity`

- 显示：DHTXX读取湿度在
- 值输入：`PIN`
- 自动包含：#include "
- 生成代码：`include_myLib_DHTxx#include "myLib/DHTxx.h"dht_.readHumidity()`

### `dhtxx_readtemperature`

- 显示：DHTXX读取温度 在
- 值输入：`PIN`
- 下拉 `Scale` 取值：℃=0；℉=1
- 自动包含：#include "
- 生成代码：`include_myLib_DHTxx#include "myLib/DHTxx.h"dht_.readTemperature()`

## 软定时器（id=524, v0.0.2, 适用: stc12/stc15/stc8）— 1 块

### `_____`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

## WT588F语音播放芯片（id=620, v0.0.4, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 8 块

### `wt588f_bofang`

- 显示：WT588F播放地址 （0~199）的语音
- 值输入：`NAME`
- 下拉 `xuan` 取值：单条播放=Line_2A；连续播放=LIAN
- 自动包含：#include "mylib/WT588F02B.h"
- 生成代码：`include_WT588F02B#include "mylib/WT588F02B.h"_WT588F();//发送数据`

### `wt588f_bohao`

- 显示：WT588F播放 （1~4,294,967,296）
- 值输入：`NAME`
- 下拉 `NAME1` 取值：整数=SHU；号码=HAO
- 自动包含：#include "mylib/WT588F02B.h" #define 
- 生成代码：`include_WT588F02B#include "mylib/WT588F02B.h"define_WT558_zs#defineWT558_zs_WT588F();//语音读数字号码`

### `wt588f_init`

- 显示：WT588F语音播放芯片初始化 CLK DATA BUSY
- 值输入：`CLK`, `DATA`, `BUSY`
- 自动包含：#define WT588F_CLK  #define WT588F_CLK_MODE {
- 生成代码：`define_WT588F_CLK#define WT588F_CLKdefine_WT588F_CLK_MODE#define WT588F_CLK_MODE {M1&=~M0/=;}//推挽输出define_WT588F_DATA#define WT588F_DATAdefine_WT588F_DATA_MODE#define WT588F_DATA_M`

### `wt588f_mang`

- 显示：WT588F语音播放查忙，忙时返回0，闲时返回1.
- 自动包含：#include "mylib/WT588F02B.h" #define 
- 生成代码：`include_WT588F02B#include "mylib/WT588F02B.h"define_WT558_cm#defineWT558_cmWT588F_mang()`

### `wt588f_ting`

- 显示：WT588F停止播放语音
- 自动包含：#include "mylib/WT588F02B.h"
- 生成代码：`include_WT588F02B#include "mylib/WT588F02B.h"Line_2A_WT588F(0XFE);//停止播放语音`

### `wt588f_xiaoshu`

- 显示：WT588F播放小数 保留 位。因为小数处理精度实在让人绝望暂时只开放4位小数
- 值输入：`NAME`
- 自动包含：#include "mylib/WT588F02B.h" #define 
- 生成代码：`include_WT588F02B#include "mylib/WT588F02B.h"define_WT558_xs#defineWT558_xsXIAOSHU_WT588F(,);//语音读小数`

### `wt588f_xunhuan`

- 显示：WT588F循环播放上一条语音
- 自动包含：#include "mylib/WT588F02B.h"
- 生成代码：`include_WT588F02B#include "mylib/WT588F02B.h"Line_2A_WT588F(0XF2);//循环播放上一条语音`

### `wt588f_yinliang`

- 显示：WT588F调节音量
- 下拉 `xuan` 取值：0=0xE0；1=0xE1；2=0xE2；3=0xE3；4=0xE4；5=0xE5；6=0xE6；7=0xE7；8=0xE8；9=0xE9；10=0xEA；11=0xEB；12=0xEC；13=0xED；14=0xEE；15=0xEF
- 自动包含：#include "mylib/WT588F02B.h"
- 生成代码：`include_WT588F02B#include "mylib/WT588F02B.h"Line_2A_WT588F();//调节音量`

## ASR_IIC扫描库（id=329, v0.0.1, 适用: twen_asr）— 2 块

### `asr_iicsaomiao_iic`

- 显示：初始化 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `asr_my_saomiao`

- 显示：扫描IIC
- 值输入：`NAME`

## TW32轮询任务调度库（id=605, v0.06, 适用: tw32f003/twen32/asr_mcu/ch32v103/ch32v003/ch57x/apm32f103）— 5 块

### `tw32_istaskenabled`

- 显示：查询任务名 是否开启（返回1开启，0关闭）
- 自动包含：#include "myLib/TW32_LUNXUN.h"
- 生成代码：`include_TW32_LUNXUN#include "myLib/TW32_LUNXUN.h"TW32_IsTaskEnabled(rw_)`

### `tw32_lunxun_dingshi`

- 显示：定时器中断调用，中断时间为任务每单位计时时间 声明 任务的空间有几个任务申请几个。
- 自动包含：#include "myLib/TW32_LUNXUN.h" #define 
- 生成代码：`include_TW32_LUNXUN#include "myLib/TW32_LUNXUN.h"define_TASKS_MAX#defineTW32_TASKS_MAXTaskReMarks(); //此函数在中断中调用`

### `tw32_lunxun_renwu`

- 显示：任务名 初始运行间隔 个中断时间 执行
- 值输入：`NAME`
- 语句槽：`DO`
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 自动包含：#include "myLib/TW32_LUNXUN.h"
- setup 注入：TW32_TaskRegister(rw_
- 生成代码：`DOinclude_TW32_LUNXUN#include "myLib/TW32_LUNXUN.h"voidrw_() {}rw_TW32_TaskRegisterTW32_TaskRegister(rw_,,); // 注册任务TaskProcess();`

### `tw32_taskenabledisable`

- 显示：调整任务名
- 下拉 `NAME2` 取值：开启任务=1；关闭任务=0
- 自动包含：#include "myLib/TW32_LUNXUN.h"
- 生成代码：`include_TW32_LUNXUN#include "myLib/TW32_LUNXUN.h"TW32_TaskEnableDisable(rw_,);// 启用/禁用任务`

### `tw32_tasksetinterval`

- 显示：调整任务名 运行间隔时间 个中断单位
- 值输入：`NAME`
- 自动包含：#include "myLib/TW32_LUNXUN.h"
- 生成代码：`include_TW32_LUNXUN#include "myLib/TW32_LUNXUN.h"TW32_TaskSetInterval(rw_,);// 设置任务间隔`

## 字符处理（id=654, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g/custom_51）— 4 块

### `c51_buffercmp`

- 显示：等于
- 值输入：`buf`, `buf1`
- 自动包含：#include "
- 生成代码：`include_mylib_sting#include "mylib/sting.h"Buffercmp(,)`

### `c51_size`

- 显示：获取长度
- 值输入：`buf`
- 自动包含：#include "
- 生成代码：`include_mylib_sting#include "mylib/sting.h"size()`

### `c51_sting`

- 显示：从字符串 寻找第 个出现的字符 位置
- 值输入：`buf`, `kaishi`, `jieshu`
- 自动包含：#include "
- 生成代码：`include_mylib_sting#include "mylib/sting.h"_sting(,,)`

### `c51_sub_sting`

- 显示：从字符串中 截取第 到第 字符 存到数组
- 值输入：`buf`, `kaishi`, `jieshu`, `huanchun`
- 自动包含：#include "
- 生成代码：`include_mylib_sting#include "mylib/sting.h"_sub_sting(,,,);`

## 多线程任务库（id=735, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 6 块

### `os_init`

- 显示：初始化任务系统，占用定时器0
- 自动包含：#include "
- setup 注入：os_init();
- 生成代码：`include_mylib_Frame#include "mylib/Frame.h"os_initos_init();os_loop();`

### `red_cpuusage`

- 显示：获取CPU使用率(返回值放大10倍)
- 生成代码：`Red_CPUUsage()`

### `red_systick_count`

- 显示：获取运行时间(ms)
- 生成代码：`Red_systick_count()`

### `task_tim`

- 显示：硬件定时器0任务回调函数(100us) 执行
- 语句槽：`DO`
- 自动包含：void Task_tim0(); void Task_tim0(){
- 生成代码：`DOdef_void Task_tim0void Task_tim0();var_declare_void Task_tim0_){}void Task_tim0(){}`

### `tasktickdly`

- 显示：挂起任务(延时) ms
- 值输入：`DELY`
- 生成代码：`TaskTickDly();`

### `tick_hook`

- 显示：任务名 执行
- 语句槽：`DO`
- 自动包含：void  void TICK_hook();
- 生成代码：`DOvar_declare_void_){TaskStart_);while_1){}}void(){TaskStart();while(1){}}var_declare_TICK_hookvoid TICK_hook();var_appTICK_hookvar_appTICK_hookvoid TICK_hook() {();}var_appTICK_ho`

## SHT3X温湿度传感器（id=566, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 5 块

### `bsp_sht3xgettempandhumi`

- 显示：SHT3X读取 用(float)变量 接收温度  接收湿度 超时时间 MS
- 下拉 `MOSHI` 取值：非阻塞模式=MODE_POLLING；阻塞模式=MODE_CLKSTRETCH
- 下拉 `ZHOUQI` 取值：重复周期低=REPEATAB_LOW；重复周期中=REPEATAB_MEDIUM；重复周期高=REPEATAB_HIGH
- 自动包含：#include "mylib/sht3_xx.h"
- 生成代码：`include_SHT3X#include "mylib/sht3_xx.h"`

### `bsp_sht3xreadmeasurementbuffer`

- 显示：SHT3x读取定期采集的温湿度 用(float)变量 接收温度  接收湿度
- 自动包含：#include "mylib/sht3_xx.h"
- 生成代码：`include_SHT3X#include "mylib/sht3_xx.h"`

### `bsp_sht3xsoftreset`

- 显示：SHT3x软复位
- 自动包含：#include "mylib/sht3_xx.h"
- 生成代码：`include_SHT3X#include "mylib/sht3_xx.h"`

### `bsp_sht3xstartperiodicmeasurment`

- 显示：SHT3x内部定期采集模式设置 
- 下拉 `ZHOUQI` 取值：重复周期低=REPEATAB_LOW；重复周期中=REPEATAB_MEDIUM；重复周期高=REPEATAB_HIGH
- 下拉 `PINGLV` 取值：采集频率0.5HZ=FREQUENCY_HZ5；采集频率1HZ=FREQUENCY_1HZ；采集频率2HZ=FREQUENCY_2HZ；采集频率4HZ=FREQUENCY_4HZ；采集频率10HZ=FREQUENCY_10HZ
- 自动包含：#include "mylib/sht3_xx.h"
- 生成代码：`include_SHT3X#include "mylib/sht3_xx.h"`

### `sht3x_init`

- 显示：SHT3X初始化 SCL SDA 设备地址
- 值输入：`SCL`, `SDA`
- 下拉 `NAME` 取值：0x44(ADDR低电平)=0x44；0x45(ADDR高电平)=0x45
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

## usb库（半成品（id=372, v0.25, 适用: stc8/stc32g）— 1 块

### `usbinit`

- 显示：usb初始化
- 自动包含：#include "
- 生成代码：`include_STCUSB19#include "STCUSB19.h"UsbInit()`

## HT1621（id=401, v0.0.1, 适用: ch32v003）— 7 块

### `ht1621_buzzer_control`

- 显示：HT1621控制蜂鸣器输出
- 下拉 `runflag` 取值：开启=1；关闭=0
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_HT1621#include "myLib/CH32V_HT1621.h"ht1621.buzzer_control();`

### `ht1621_init`

- 显示：HT1621初始化 CS RD WR DATA
- 值输入：`CS`, `RD`, `WR`, `DATA`
- 自动包含：#include " HT1621 ht1621(
- 生成代码：`include_myLib_CH32V_HT1621#include "myLib/CH32V_HT1621.h"var_declare_HT1621 ht1621____HT1621 ht1621(,,,);ht1621.begin();`

### `ht1621_read_all_data`

- 显示：HT1621连续读取 地址 长度 到
- 值输入：`reg`, `cnt`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_HT1621#include "myLib/CH32V_HT1621.h"ht1621.read_all_data(,,);`

### `ht1621_read_data`

- 显示：HT1621读取数据 地址
- 值输入：`reg`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_HT1621#include "myLib/CH32V_HT1621.h"ht1621.read_data();`

### `ht1621_set_buzzer_frequency`

- 显示：HT1621控制蜂鸣器输出频率
- 下拉 `fre` 取值：4KHz=0；2KHz=1
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_HT1621#include "myLib/CH32V_HT1621.h"ht1621.set_buzzer_frequency();`

### `ht1621_write_all_data`

- 显示：HT1621连续写入 地址 长度 从
- 值输入：`reg`, `cnt`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_HT1621#include "myLib/CH32V_HT1621.h"ht1621.write_all_data(,,);`

### `ht1621_write_data`

- 显示：HT1621写入 地址 数据
- 值输入：`reg`, `dat`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_HT1621#include "myLib/CH32V_HT1621.h"ht1621.write_data(,);`

## PT100测试（id=581, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16）— 2 块

### `max31865_test`

- 显示：读取温度值
- 自动包含：#include "lib/C16_max31865.h"
- 生成代码：`include_max31865#include "lib/C16_max31865.h"max31865_init();//读取温度值`

### `max31865_type`

- 显示：MAX31865初始化 CLK SDO SDI CS RDY
- 值输入：`clk`, `sdo`, `sdi`, `cs`, `rdy`
- 自动包含：#define MAX31865_CLK  #define MAX31865_SDO 
- 生成代码：`define_clk#define MAX31865_CLKdefine_sdo#define MAX31865_SDOdefine_sdi#define MAX31865_SDIdefine_cs#define MAX31865_CSdefine_rdy#define MAX31865_RDYinclude_max31865#include "lib/C1`

## ws2812发送自建程序（id=663, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 5 块

### `qingling1`

- 显示：清零 数量256以下
- 生成代码：`uint8 ql;for (ql = 0; ql <SHU2; ql = ql + 1) {ws[ql][0]=0;ws[ql][1]=0;ws[ql][2]=0;}`

### `qingling2`

- 显示：清零 数量256以上
- 生成代码：`uint16 ql;for(ql = 0; ql <SHU2; ql = ql + 1) {ws[ql][0]=0;ws[ql][1]=0;ws[ql][2]=0;}`

### `ws2812int`

- 显示：2812初始化 引脚 数量
- 值输入：`W2`, `SH2`
- 自动包含：#define  #define 
- 生成代码：`define_W2C#defineW2Cdefine_SHU2#defineSHU2`

### `ws2812send1`

- 显示：发送数组ws 数量256以下
- 生成代码：`uint8 ko,si,sj,sk,temp;W2C = 0;for(si=0;si<15;si++){for(sj=0;sj<20;sj++){;}}for (si = 0; si <SHU2; si = si + 1) {for (sj = 0; sj < 3; sj = sj + 1) {temp = ws[si][sj];for (sk = 0; s`

### `ws2812send2`

- 显示：发送数组ws 数量256以上
- 生成代码：`uint16 si;uint8 ko,sj,sk,temp;W2C = 0;for(si=0;si<15;si++){for(sj=0;sj<20;sj++){;}}for (si = 0; si <SHU2; si = si + 1) {for (sj = 0; sj < 3; sj = sj + 1) {temp = ws[si][sj];for (sk`

## 多功能按键扩展库（id=518, v0.0.1, 适用: ch32v003）— 6 块

### `even_re`

- 显示：按键
- 下拉 `recall_txt` 取值：按下事件=FLEX_BTN_PRESS_DOWN；单击事件=FLEX_BTN_PRESS_CLICK；双击事件=FLEX_BTN_PRESS_DOUBLE_CLICK；连击事件=FLEX_BTN_PRESS_REPEAT_CLICK；短按开始事件=FLEX_BTN_PRESS_SHORT_START；短按抬起事件=FLEX_BTN_PRESS_SHORT_UP；长按开始事件=FLEX_BTN_PRESS_LONG_START；长按抬起事件=FLEX_BTN_PRESS_LONG_UP；长按保持开始事件=FLEX_BTN_PRESS_LONG_HOLD；长按保持抬起事件=FLEX_BTN_PRESS_LONG_HOLD_UP
- 生成代码：`flex_button_event_read(&user_button[]) ==`

### `geteven`

- 显示：获取按键 事件
- 生成代码：`flex_button_event_read(&user_button[])`

### `saomiao`

- 显示：按键扫描函数 (20ms)
- 生成代码：`flex_button_scan();`

### `tongyong_recall`

- 显示：通用回调函数
- 值输入：`tiaojian`
- 语句槽：`NAME`
- 自动包含：void common_btn_evt_cb(void *arg){\n
- 生成代码：`NAMErecallrecallvoid common_btn_evt_cb(void *arg){flex_button_t *btn = (flex_button_t *)arg;if(){} }recallrecallif(){} }`

### `user_button_init`

- 显示：按键初始化  按键总数  按键按下电平 短按时间 ms  长按时间 ms  长按保持时间   ms
- 下拉 `dianping` 取值：低电平=0；高电平=1
- 自动包含：#include " #define 
- 生成代码：`include_myLib_flexible_button#include "myLib/flexible_button.h"define_USER_BUTTON_MAX#defineUSER_BUTTON_MAXuser_button_init(,,,);`

### `user_gpio_init`

- 显示：初始化 GPIO 设置为按键 使用
- 值输入：`GPIO`
- 下拉 `pull` 取值：上拉模式=GPIO_Mode_IPU；下拉模式=GPIO_Mode_IPD
- 生成代码：`button_gpio_Init(,,);`

## BMP280（id=415, v0.0.1, 适用: ch32v003）— 2 块

### `bmp280_begin`

- 显示：BMP280初始化 SDA SCL 设备地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#include " BMP280 bmp280;
- 生成代码：`include_myLib_CH32V_BMP280#include "myLib/CH32V_BMP280.h"var_declare_BMP280 bmp280;BMP280 bmp280;bmp280.begin(,,);`

### `bmp280_read`

- 显示：BMP280读取
- 下拉 `state` 取值：气压=Pressure；温度=Temperature
- 自动包含：#include " BMP280 bmp280;
- 生成代码：`include_myLib_CH32V_BMP280#include "myLib/CH32V_BMP280.h"var_declare_BMP280 bmp280;BMP280 bmp280;bmp280.read()`

## AD模数自建库（id=670, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 3 块

### `ad2`

- 显示：AD初始函数需设置高阻态模式
- 生成代码：`P_SW2 /= 0x80;ADCTIM = 0x3f;P_SW2 &= 0x7f;ADCCFG = 0x2F;CLKDIV /=0x20;ADC_CONTR = 0x80;`

### `adp10`

- 显示：查询P1.0读取数值变量AD
- 生成代码：`ADC_CONTR /= 0x40;_nop_();_nop_();while (!(ADC_CONTR & 0x20));ADC_CONTR &= ~0x20;AD= ADC_RES*256+ADC_RESL;`

### `adp11`

- 显示：查询P1.1读取数值变量AD
- 生成代码：`ADC_CONTR /= 0x41;_nop_();_nop_();while (!(ADC_CONTR & 0x20));ADC_CONTR &= ~0x20;AD= ADC_RES*256+ADC_RESL;`

## 射频遥控（id=736, v0.0.2, 适用: stc8）— 6 块

### `joyrf_1527_send`

- 显示：无线发送-1527 协议类型 地址(20位) 数据(4位)
- 值输入：`address`, `dat`
- 下拉 `nProtocol` 取值：1=1；2=2；3=3；4=4；5=5；6 (HT6P20B)=6；7 (HS2303-PT, i. e. used in AUKEY Remote)=7；8 (Conrad RS-200 RX)=8；9 (Conrad RS-200 TX)=9；10 (1ByOne Doorbell)=10；11 (HT12E)=11；12 (SM5212)=12；13 (公牛无线开关)=13；14 (Dooya DC1600)=14
- 自动包含：#include "
- 生成代码：`include_myLib_joyRF_timer0#include "myLib/joyRF_timer0.h"rf1527_send(,,);`

### `joyrf_2262_send`

- 显示：无线发送-2262 协议类型 数据(12位三态)
- 值输入：`sCodeWord`
- 下拉 `nProtocol` 取值：1=1；2=2；3=3；4=4；5=5；6 (HT6P20B)=6；7 (HS2303-PT, i. e. used in AUKEY Remote)=7；8 (Conrad RS-200 RX)=8；9 (Conrad RS-200 TX)=9；10 (1ByOne Doorbell)=10；11 (HT12E)=11；12 (SM5212)=12；13 (公牛无线开关)=13；14 (Dooya DC1600)=14
- 自动包含：#include "
- 生成代码：`include_myLib_joyRF_timer0#include "myLib/joyRF_timer0.h"rf2262_sendTriState(,);`

### `joyrf_dooya_cmd`

- 显示：无线遥控杜亚电机 地址(28位) 通道(4位)
- 值输入：`address`, `ch`
- 下拉 `cmd` 取值：正转=motorCW；反转=motorCCW；停止=motorStop；正向点动=motorInchingCW；反向点动=motorInchingCCW
- 自动包含：#include "
- 生成代码：`include_myLib_joyRF_timer0#include "myLib/joyRF_timer0.h"dooya_(,);`

### `joyrf_init`

- 显示：无线发送初始化 引脚
- 值输入：`PIN`
- 自动包含：#define BLUERF_SEND_PIN  #define BLUERF_SEND_PIN_OUT {
- 生成代码：`define_BLUERF_SEND_PIN#define BLUERF_SEND_PIN0x00xdefine_BLUERF_SEND_PIN_OUT#define BLUERF_SEND_PIN_OUT {M1&=~M0&=~;} //双向IO口include_myLib_joyRF_timer0#include "myLib/joyRF_timer0.`

### `joyrf_matchcode`

- 显示：无线遥控杜亚电机对码(P2键) 地址(28位) 通道(4位)
- 值输入：`address`, `ch`
- 自动包含：#include "
- 生成代码：`include_myLib_joyRF_timer0#include "myLib/joyRF_timer0.h"dooya_matchCode(,);`

### `joyrf_send_number`

- 显示：无线发送设置发送次数
- 值输入：`num`
- 自动包含：#define BLUERF_SEND_NUMBER 
- 生成代码：`define_BLUERF_SEND_NUMBER#define BLUERF_SEND_NUMBER`

## AT24CXX（id=402, v0.0.1, 适用: ch32v003）— 5 块

### `at24cxx_begin`

- 显示：初始化 SDA SCL 设备地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 下拉 `type` 取值：AT24C02=AT24C02；AT24C01=AT24C01；AT24C04=AT24C04；AT24C08=AT24C08；AT24C16=AT24C16；AT24C32=AT24C32；AT24C64=AT24C64；AT24C128=AT24C128；AT24C256=AT24C256
- 自动包含：#include " AT24CXX at24cxx;
- 生成代码：`include_mylib_AT24CXX#include "mylib/AT24CXX.h"var_declare_AT24CXX at24cxx;AT24CXX at24cxx;at24cxx.begin(,,,);`

### `at24cxx_read`

- 显示：AT24CXX读数据 地址 长度 到
- 值输入：`addr`, `length`
- 自动包含：#include "
- 生成代码：`include_mylib_AT24CXX#include "mylib/AT24CXX.h"at24cxx.read(,,);`

### `at24cxx_read_one_byte`

- 显示：AT24CXX读数据 地址
- 值输入：`addr`
- 自动包含：#include "
- 生成代码：`include_mylib_AT24CXX#include "mylib/AT24CXX.h"at24cxx.read_one_byte()`

### `at24cxx_write`

- 显示：AT24CXX写数据 地址 长度 从
- 值输入：`addr`, `length`
- 自动包含：#include "
- 生成代码：`include_mylib_AT24CXX#include "mylib/AT24CXX.h"at24cxx.write(,,);`

### `at24cxx_write_one_byte`

- 显示：AT24CXX写数据 地址 数据
- 值输入：`addr`, `data`
- 自动包含：#include "
- 生成代码：`include_mylib_AT24CXX#include "mylib/AT24CXX.h"at24cxx.write_one_byte(,);`

## ST7789（id=553, v0.0.2, 适用: ch32v003）— 21 块

### `set_direction`

- 显示：ST7789彩屏设置显示方向 列偏移量 行偏移量
- 值输入：`OFFSET_1`, `OFFSET_2`
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.set_direction(,,);`

### `st7789_clear`

- 显示：ST7789彩屏清屏并设置背景颜色
- 值输入：`color`
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.clear();`

### `st7789_color`

- 下拉 `color` 取值：白色=ST7789_WHITE；黑色=ST7789_BLACK；蓝色=ST7789_BLUE；淡紫色=ST7789_BRED；青蓝色=ST7789_GBLUE；红色=ST7789_RED；洋红色=ST7789_MAGENTA；绿色=ST7789_GREEN；青色=ST7789_CYAN；黄色=ST7789_YELLOW；棕色=ST7789_BROWN；棕红色=ST7789_BRRED；灰色=ST7789_GRAY；深蓝色=ST7789_DARKBLUE；浅蓝色=ST7789_LIGHTBLUE；灰蓝色=ST7789_GRAYBLUE；浅绿色=ST7789_LIGHTGREEN；浅灰色=ST7789_LGRAY；浅灰蓝色=ST7789_LGRAYBLUE；浅棕蓝色=ST7789_LBBLUE
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"`

### `st7789_color_block`

- 生成代码：`0x`

### `st7789_drawcircle`

- 显示：ST7789彩屏绘制圆  圆心坐标X Y 半径 颜色
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd._circle(,,,);`

### `st7789_drawline`

- 显示：ST7789彩屏画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.draw_line(,,,,);`

### `st7789_drawpoint`

- 显示：ST7789彩屏画点坐标 X Y 颜色
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.draw_point(,,);`

### `st7789_drawrect`

- 显示：ST7789彩屏绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 颜色
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd._rectangle(,,,,);`

### `st7789_init`

- 显示：ST7789彩屏初始化(80并口) 宽度 高度 RD WR RS
- 值输入：`WIDTH`, `HEIGHT`, `RD`, `WR`, `RS`, `CS`, `RES`
- 下拉 `DATA` 取值：GPIOA=GPIOA；GPIOB=GPIOB；GPIOC=GPIOC；GPIOD=GPIOD
- 下拉 `PORT_TYPE` 取值：(低8位)0-7=0；高低8位)8-15=1
- 自动包含：#include "myLib/CH32V_ST7789.h" #define ST7789_DATA_PORT_TYPE 
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"#define_PORT_TYPE#define ST7789_DATA_PORT_TYPE#define_ST7789_USE_SPI_80_MODE#define ST7789_USE_SPI_80_MODE 0include_spitft_class`

### `st7789_init_hard`

- 显示：ST7789彩屏初始化(硬件SPI) 宽度 高度 RES DC CS
- 值输入：`WIDTH`, `HEIGHT`, `RES`, `DC`, `CS`, `BLK`
- 下拉 `v` 取值：ST7789=ST7789_driver_command 1；ST7789_V2=ST7789_driver_command 0
- 自动包含：#include "myLib/CH32V_ST7789.h" #define ST7789_USE_SPI_80_MODE 2
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"#define_ST7789_USE_SPI_80_MODE#define ST7789_USE_SPI_80_MODE 2include_spitft_classST7789 tftlcd(,,,,,);define_#definedefine_ASC2`

### `st7789_print`

- 显示：ST7789彩屏打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.();`

### `st7789_roundrect`

- 显示：ST7789彩屏绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd._round_rect(,,,,,);`

### `st7789_set_direction`

- 显示：ST7789彩屏设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.set_direction();`

### `st7789_setbgmode`

- 显示：ST7789彩屏打印颜色与背景色
- 下拉 `bool` 取值：叠加=1；无叠加=0
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.set_bg_mode();`

### `st7789_setcursor`

- 显示：ST7789彩屏设置光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.set_cursor(,);`

### `st7789_settextcolor`

- 显示：ST7789彩屏设置打印颜色 背景颜色
- 值输入：`textcolor`, `textbgcolor`
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.set_text_color(,);`

### `st7789_settextsize`

- 显示：ST7789彩屏设置打印字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "myLib/CH32V_ST7789.h" #define 
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"define_ASC2_#defineASC2_tftlcd.set_text_size();`

### `st7789_setwrap`

- 显示：ST7789彩屏打印自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.set_text_wrap();`

### `st7789_showfont`

- 显示：ST7789彩屏显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.draw_hanzi_();`

### `st7789_showpicture`

- 显示：ST7789彩屏显示图片X Y 宽度 高度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd.show_picture(,,,,);`

### `st7789_triangle`

- 显示：ST7789彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_ST7789.h"
- 生成代码：`include_tftlcd_ST7789#include "myLib/CH32V_ST7789.h"tftlcd._triangle(,,,,,,);`

## LCD19264显示（id=498, v0.0.2, 适用: stc8）— 7 块

### `lcd19264_clear`

- 显示：LCD19264清屏
- 自动包含：#include "
- 生成代码：`include_myLib_lcd19264_drawing#include "myLib/lcd19264_drawing.h"LCD19264_Clear();`

### `lcd19264_drawimage`

- 显示：lcd19264 显示图片 数组
- 值输入：`image`
- 自动包含：#include "
- 生成代码：`include_myLib_lcd19264_drawing#include "myLib/lcd19264_drawing.h"LCD19264_DrawImage(gImage_19264_);`

### `lcd19264_init`

- 显示：LCD19264屏幕初始化
- 自动包含：#include "
- setup 注入：LCD19264_Init();
- 生成代码：`include_myLib_lcd19264_drawing#include "myLib/lcd19264_drawing.h"LCD19264_InitLCD19264_Init();`

### `lcd19264_show_char_drawing`

- 显示：lcd19264 显示一个字符 x y 字符 字体大小
- 值输入：`x`, `y`, `zf`, `size`
- 自动包含：#include "
- 生成代码：`include_myLib_lcd19264_drawing#include "myLib/lcd19264_drawing.h"lcd19264_show_char_drawing(,,,);`

### `lcd19264_show_font`

- 显示：lcd19264 显示汉字 汉字 x y 字体大小
- 值输入：`hz`, `x`, `y`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "
- 生成代码：`include_myLib_lcd19264_drawing#include "myLib/lcd19264_drawing.h"LCD19264_show_font(,,);`

### `lcd19264_show_num_drawing`

- 显示：lcd19264 显示数字 x y 数字 字体大小
- 值输入：`x`, `y`, `sz`, `size`
- 自动包含：#include "
- 生成代码：`include_myLib_lcd19264_drawing#include "myLib/lcd19264_drawing.h"lcd19264_show_num_drawing(,,,);`

### `lcd19264_show_string_drawing`

- 显示：lcd19264 显示字符串 x y 字符串 字体大小
- 值输入：`x`, `y`, `zfc`, `size`
- 自动包含：#include "
- 生成代码：`include_myLib_lcd19264_drawing#include "myLib/lcd19264_drawing.h"lcd19264_show_string_drawing(,,,);`

## VL53L0X（id=397, v0.0.1, 适用: ch32v003）— 1 块

### `vl53l0x_readrangesinglemillimeters`

- 显示：VL53L0X读取测量结果 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include " VL53L0X vl53l0x_
- setup 注入：vl53l0x_
- 生成代码：`include_myLib_CH32V_VL53L0X#include "myLib/CH32V_VL53L0X.h"var_declare_VL53L0X vl53l0x____VL53L0X vl53l0x__(,);vl53l0x___beginvl53l0x__.begin();vl53l0x__.readRangeSingleMillimeters`

## TW-TTS语音合成模块（id=811, v0.0.1, 适用: stc8）— 12 块

### `tts_action`

- 显示：语音合成TTS  
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 下拉 `action` 取值：停止播放=TTS_stop(；暂停播放=TTS_pause(；继续播放=TTS_resume(
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h");`

### `tts_alert`

- 显示：语音合成TTS 警示音(1s)
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 下拉 `alert` 取值：警示音1=1；警示音2=2；警示音3=3；警示音4=4；警示音5=5
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_alert(,);`

### `tts_init`

- 显示：语音合成TTS 波特率 初始化
- 下拉 `port` 取值：UART1 RX(P3_0) TX(P3_1)=(UART_1, UART1_RX_P30, UART1_TX_P31,；UART1 RX(P3_6) TX(P3_7)=(UART_1, UART1_RX_P36, UART1_TX_P37,；UART1 RX(P1_6) TX(P1_7)=(UART_1, UART1_RX_P16, UART1_TX_P17,；UART1 RX(P4_3) TX(P4_4)=(UART_1, UART1_RX_P43, UART1_TX_P44,；UART2 RX(P1_0/D0) TX(P1_1/D1)=(UART_2, UART2_RX_P10, UART2_TX_P11,；UART2 RX(P4_6) TX(P4_7)=(UART_2, UART2_RX_P46, UART2_TX_P47,；UART3 RX(P0_0) TX(P0_1)=(UART_3, UART3_RX_P00, UART3_TX_P01,；UART3 RX(P5_0) TX(P5_1)=(UART_3, UART3_RX_P50, UART3_TX_P51,；UART4 RX(P0_2) TX(P0_3)=(UART_4, UART4_RX_P02, UART4_TX_P03,；UART4 RX(P5_2) TX(P5_3)=(UART_4, UART4_RX_P52, UART4_TX_P53,
- 下拉 `bit` 取值：9600=9600
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_begin9600,TIM);`

### `tts_msg`

- 显示：语音合成TTS 提示音(1s)
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 下拉 `msg` 取值：提示音1=1；提示音2=2；提示音3=3；提示音4=4；提示音5=5
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_play_msg(,);`

### `tts_play`

- 显示：语音合成TTS 播报
- 值输入：`str`
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_play(,);`

### `tts_play_num`

- 显示：语音合成TTS 播报
- 值输入：`val`
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_play(,"");`

### `tts_querystate`

- 显示：语音合成TTS 当前状态
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_queryState()`

### `tts_ring`

- 显示：语音合成TTS 铃声(1s)
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 下拉 `ring` 取值：铃声1=1；铃声2=2；铃声3=3；铃声4=4；铃声5=5
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_play_ring(,);`

### `tts_speed`

- 显示：语音合成TTS 速度(0-9)
- 值输入：`spd`
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_speed(,);`

### `tts_state`

- 显示：语音合成TTS 状态
- 下拉 `state` 取值：播放=TTS_STATE_PLAYING；空闲=TTS_STATE_IDLE；初始化=TTS_STATE_INIT；正确帧检查=TTS_STATE_CHECK；查询失败/命令错误=TTS_STATE_ERROR
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"`

### `tts_tone`

- 显示：语音合成TTS 语调(0-9)
- 值输入：`tone`
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_tone(,);`

### `tts_volume`

- 显示：语音合成TTS 音量(0-9)
- 值输入：`vol`
- 下拉 `port` 取值：UART1=UART_1；UART2=UART_2；UART3=UART_3；UART4=UART_4
- 自动包含：#include " #include "
- 生成代码：`include_lib_UART#include "lib/UART.h"include_mylib_TW_TTS#include "mylib/TW_TTS.h"TTS_volume(,);`

## RC522（id=575, v0.0.1, 适用: ch32v103/ch32v003）— 10 块

### `rc522_init`

- 显示：RC522初始化 SDA(NSS) SCK MOSI MISO RST
- 值输入：`NSS`, `SCK`, `MOSI`, `MISO`, `RST`
- 自动包含：#include "mylib/RC522.h" RC522 rc522(
- 生成代码：`include_rc522#include "mylib/RC522.h"class_rc522RC522 rc522(,,,,);rc522.begin();//RC522初始化`

### `rc522_pcd_anticoll`

- 显示：RC522防冲撞 获取到卡片序列号(4字节)
- 自动包含：#include "mylib/RC522.h" int8_t rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/RC522.h"vardeclare_rc522_pcd_statusint8_t rc522_pcd_status;rc522.rc522_pcd_anticoll()`

### `rc522_pcd_auth_state`

- 显示：RC522验证卡密码 模式 块地址 密码 卡片序列号(4字节)
- 值输入：`addr`
- 下拉 `auth_mode` 取值：验证A密钥=0x60；验证B密钥=0x61
- 自动包含：#include "mylib/RC522.h" int8_t rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/RC522.h"vardeclare_rc522_pcd_statusint8_t rc522_pcd_status;rc522.rc522_pcd_auth_state(,,,)`

### `rc522_pcd_bak_value`

- 显示：RC522备份钱包 源地址 目标地址
- 值输入：`sourceaddr`, `goaladdr`
- 自动包含：#include "mylib/RC522.h" int8_t rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/RC522.h"vardeclare_rc522_pcd_statusint8_t rc522_pcd_status;rc522.rc522_pcd_bak_value(,)`

### `rc522_pcd_code`

- 下拉 `code` 取值：MI_OK=MI_OK；MI_NOTAGERR=MI_NOTAGERR；MI_ERR=MI_ERR
- 自动包含：#include "mylib/RC522.h"
- 生成代码：`include_rc522#include "mylib/RC522.h"`

### `rc522_pcd_read`

- 显示：RC522读取一块数据 块地址 到
- 值输入：`addr`
- 自动包含：#include "mylib/RC522.h" int8_t rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/RC522.h"vardeclare_rc522_pcd_statusint8_t rc522_pcd_status;rc522.rc522_pcd_read(,)`

### `rc522_pcd_request`

- 显示：RC522寻卡 获取到卡片类型(2字节)
- 自动包含：#include "mylib/RC522.h" int8_t rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/RC522.h"vardeclare_rc522_pcd_statusint8_t rc522_pcd_status;rc522.rc522_pcd_request(0x52,)`

### `rc522_pcd_select`

- 显示：RC522选卡 卡片序列号(4字节)
- 自动包含：#include "mylib/RC522.h" int8_t rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/RC522.h"vardeclare_rc522_pcd_statusint8_t rc522_pcd_status;rc522.rc522_pcd_select()`

### `rc522_pcd_value`

- 显示：RC522扣款和充值 命令字 钱包地址 数据(4字节)
- 值输入：`addr`
- 下拉 `dd_mode` 取值：扣款=0xC0；充值=0xC1
- 自动包含：#include "mylib/RC522.h"
- 生成代码：`include_rc522#include "mylib/RC522.h"rc522.rc522_pcd_value(,,)`

### `rc522_pcd_write`

- 显示：RC522写入一块数据 块地址 从
- 值输入：`addr`
- 自动包含：#include "mylib/RC522.h" int8_t rc522_pcd_status;
- 生成代码：`include_rc522#include "mylib/RC522.h"vardeclare_rc522_pcd_statusint8_t rc522_pcd_status;rc522.rc522_pcd_write(,)`

## 字符串操作（id=628, v0.0.1, 适用: stc8）— 2 块

### `define_char_point`

- 显示：输入字符指针变量名
- 生成代码：`char *text_text;`

### `xxx1_init`

- 显示：xxx1_初始化或输出 参数1
- 值输入：`ARG1`
- 自动包含：#include "mylib/xxx1.h"
- 生成代码：`include_mylib_xxx1#include "mylib/xxx1.h"xxx_init();//xxx1_初始化或输出`

## DS1302自建库（id=666, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 3 块

### `ds1302int`

- 显示：时钟初始化 第5引脚 第6引脚 第7引脚
- 值输入：`DS5`, `DS6`, `DS7`
- 自动包含：#define  #define 
- 生成代码：`define_D_S5#defineD_S5define_D_S6#defineD_S6define_D_S7#defineD_S7`

### `dsread`

- 显示：读函数 时钟数组TIME
- 生成代码：`uint8 dsn1,dsn,dsdat1,dsdat2,dsaddr1;for(dsn1=0;dsn1<7;dsn1=dsn1+1) {dsaddr1=0x81+2*dsn1;D_S5=0;_nop_();D_S7=0;_nop_();D_S5=1;_nop_();for(dsn=0; dsn<8;dsn=dsn+1){D_S6=(dsaddr1&0x01`

### `dswrite`

- 显示：写函数 时钟数组TIME
- 生成代码：`uint8 dsn1,dsn,dsaddr,dsdat;dsaddr=0x8E;dsdat=0x00;D_S5= 0;_nop_();D_S7 = 0;_nop_();D_S5 = 1;_nop_();for (dsn = 0; dsn < 8; dsn = dsn + 1) {D_S6 = (dsaddr&0x01);dsaddr = (dsaddr>>1`

## OLED0.87（id=748, v0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 16 块

### `ssd1316_clear`

- 显示：SSD1316清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1316#include "myLib/SSD1306.h"ssd1316_clear();`

### `ssd1316_color`

- 下拉 `color` 取值：亮=1；灭=0
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1316#include "myLib/SSD1306.h"`

### `ssd1316_display`

- 显示：SSD1316更新显示
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1316#include "myLib/SSD1306.h"ssd1316_display();`

### `ssd1316_draw_circle`

- 显示：SSD1316绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1316__CIRCLE#define SSD1306__CIRCLEinclude_ssd1316#include "myLib/SSD1306.h"ssd1316__circle(,,,);`

### `ssd1316_draw_line`

- 显示：SSD1316画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1316#include "myLib/SSD1306.h"ssd1316_draw_line(,,,,);`

### `ssd1316_draw_pixel`

- 显示：SSD1316画点   坐标 X y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/SSD1306.h"
- 生成代码：`include_ssd1316#include "myLib/SSD1306.h"ssd1316_draw_pixel(,,);`

### `ssd1316_draw_rectangle`

- 显示：SSD1316绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1316__RECTANGLE#define SSD1306__RECTANGLEinclude_ssd1316#include "myLib/SSD1306.h"ssd1316__rectangle(,,,,);`

### `ssd1316_draw_round_rect`

- 显示：SSD1316绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1316__ROUND_RECT#define SSD1306__ROUND_RECTinclude_ssd1316#include "myLib/SSD1306.h"ssd1316__round_rect(,,,,,);`

### `ssd1316_draw_triangel`

- 显示：SSD1316绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#define SSD1306_ #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1316__TRIANGEL#define SSD1306__TRIANGELinclude_ssd1316#include "myLib/SSD1306.h"ssd1316__triangle(,,,,,,);`

### `ssd1316_init`

- 显示：SSD1316初始化 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `ADDR`
- 自动包含：#define ASC2_12 #define SSD1316_ADDR 
- 生成代码：`include_ASC2_12#define ASC2_12include_ssd1316_addr#define SSD1316_ADDRinclude_ssd1316_width#define SSD1316_MAX_COLUMNinclude_ssd1316_height#define SSD1316_MAX_ROWdefine_SOFTIIC_SCL`

### `ssd1316_show_char`

- 显示：SSD1316显示字符 坐标X Y 字体大小 状态
- 值输入：`chr`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #include "myLib/SSD1306.h"
- 生成代码：`include_ASC2_#define ASC2_include_ssd1316#include "myLib/SSD1306.h"ssd1316_show_char(,,,,);`

### `ssd1316_show_float`

- 显示：SSD1316显示小数 精度 坐标X Y 字体大小 状态
- 值输入：`num`, `precision`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1306_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1316_SHOW_NUM#define SSD1306_SHOW_NUMinclude_ssd1316#include "myLib/SSD1306.h"ssd1316_show_float(,,,,,);`

### `ssd1316_show_font`

- 显示：SSD1316显示汉字 坐标X Y 状态  字体大小
- 值输入：`font`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define SSD1306_SHOW_FONT #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1316_SHOW_FONT#define SSD1306_SHOW_FONTinclude_ssd1316#include "myLib/SSD1306.h"ssd1316_show_font(,,,);`

### `ssd1316_show_num`

- 显示：SSD1316显示数字 坐标X Y 字体大小 状态
- 值输入：`num`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_ #define SSD1306_SHOW_NUM
- 生成代码：`include_ASC2_#define ASC2_include_SSD1316_SHOW_NUM#define SSD1306_SHOW_NUMinclude_ssd1316#include "myLib/SSD1306.h"ssd1316_show_num(,,,,);`

### `ssd1316_show_picture`

- 显示：SSD1316显示图片X1 Y2 到 X2 从
- 值输入：`x1`, `y1`, `x2`, `y2`
- 自动包含：#define SSD1306_DRAW_IMG #include "myLib/SSD1306.h"
- 生成代码：`include_SSD1316_DRAW_IMG#define SSD1306_DRAW_IMGinclude_ssd1316#include "myLib/SSD1306.h"ssd1316_show_picture(,,,,);`

### `ssd1316_show_string`

- 显示：SSD1316显示字符串 坐标X Y 字体大小 状态
- 值输入：`str`, `x`, `y`, `color`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define ASC2_
- 生成代码：`include_ASC2_#define ASC2_ssd1316_show_string(,,,,);`

## as5601（id=672, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 4 块

### `as5601_convertrawangletodegrees`

- 显示：AS5601读取磁铁位置角度值（float）
- 自动包含：#include "mylib/AS5601.h"
- 生成代码：`include_AS5601#include "mylib/AS5601.h"AS5601_convertRawAngleToDegrees(AS5601_getRawAngle())`

### `as5601_getmagnetstrength`

- 显示：AS5601检测磁铁安装位置返回0 .无磁体，1 .磁体过弱，2 .磁铁合适，3 .磁铁过强
- 自动包含：#include "mylib/AS5601.h"
- 生成代码：`include_AS5601#include "mylib/AS5601.h"AS5601_getMagnetStrength()`

### `as5601_getrawangle`

- 显示：AS5601读取磁铁位置原始值（int16）
- 自动包含：#include "mylib/AS5601.h"
- 生成代码：`include_AS5601#include "mylib/AS5601.h"AS5601_getRawAngle()`

### `as5601_init`

- 显示：AS5601初始化 SCL1 SDA1
- 值输入：`SCL1`, `SDA1`
- 自动包含：#define SOFTIIC_SCL1  #define SOFTIIC_SCL1_OUT {
- 生成代码：`define_SOFTIIC_SCL1#define SOFTIIC_SCL1define_SOFTIIC_SCL1_OUT#define SOFTIIC_SCL1_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA1#define SOFTIIC_SDA1define_SOFTIIC_SDA1_IN#define SOFTIIC`

## HC595控制（id=509, v0.0.2, 适用: ch32v003）— 6 块

### `chv_hc595_qingchu`

- 显示：HC595清除所有端口
- 生成代码：`_HC595_disable();`

### `chv_hc595_sendarr`

- 显示：HC595发送数组 发送数组长度
- 生成代码：`_HC595_Send_arr(,);`

### `chv_hc595_sendbit`

- 显示：HC595 第 端口 第 位输出
- 下拉 `bit` 取值：1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8
- 下拉 `dainping` 取值：高电平=1；低电平=0
- 生成代码：`_HC595_Send_Bit(-1,,);`

### `chv_hc595_sendbyte`

- 显示：HC595向端口 发送数据
- 值输入：`port`, `data`
- 生成代码：`_HC595_Send_Updata(-1,);`

### `chv_hc595_wei`

- 显示：HC595从第 位到 位输出（0或1）
- 值输入：`bit1`, `bit2`, `data`
- 生成代码：`_HC595_Send_x_y(,,);`

### `chv_hc595init`

- 显示：HC595初始化 级联 SDA RCK SCK
- 值输入：`JL`, `SDA`, `RCK`, `SCK`
- 自动包含：#define  #define 
- setup 注入：_HC595_Init();
- 生成代码：`define_HC595_DS#defineHC595_DSdefine_HC595_STCP#defineHC595_STCPdefine_HC595_SHCP#defineHC595_SHCPdefine_hc595_num#definehc595_numinclude_myLib_CH32V_hc595#include "myLib/CH32V_hc5`

## 数码管直驱库（id=503, v0.0.2, 适用: ch32v003）— 7 块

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
- 下拉 `GpIO` 取值：PC=GPIOC
- 自动包含：#include " #define 
- 生成代码：`TRUETRUETRUETRUETRUETRUETRUETRUEinclude_myLib_CH_shumaguan#include "myLib/CH_shumaguan.h"define_#definedefine_SMG_PORT#defineSMG_PORTdefine_NAME_sr8#defineSMG_WEI8define_NAME_sr7#d`

### `shumaguan_shaomiao`

- 显示：数码管扫描1MS调用 详情右键帮助
- 生成代码：`smg_scan_callback();//数码管扫描回调`

## HX711（id=398, v0.0.1, 适用: ch32v003）— 1 块

### `chv_hx711_read_count`

- 显示：读取HX711传感器数据 SCK DT
- 值输入：`SCK`, `DT`
- 自动包含：#include " HX711 hx711_
- setup 注入：hx711_
- 生成代码：`include_myLib_CH32V_HX711#include "myLib/CH32V_HX711.h"var_declare_HX711 hx711____HX711 hx711__(,);hx711___beginhx711__.begin();hx711__.read_count()`

## da213b（id=530, v0.0.01, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 6 块

### `da213b_dakai`

- 显示：打开da213b
- 自动包含：#include "mylib/da213b.h"
- 生成代码：`include_da213b#include "mylib/da213b.h"da213b_set_enable(1);`

### `da213b_duid`

- 显示：da213b读ID
- setup 注入：da213_chipid();
- 生成代码：`da213_chipidda213_chipid();impid`

### `da213b_dujiaodu`

- 显示：da213b读
- 自动包含：#include "mylib/da213b.h"
- 生成代码：`include_da213b#include "mylib/da213b.h"`

### `da213b_guanbi`

- 显示：关闭da213b
- 自动包含：#include "mylib/da213b.h"
- 生成代码：`include_da213b#include "mylib/da213b.h"da213b_set_enable(0);`

### `da213b_soft_init`

- 显示：da213b初始化SDA SCL 地址
- 值输入：`SDA`, `SCL`, `DA213B_addr`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`0x60define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SD`

### `da213b_up_dat`

- 显示：da213b校准并刷新
- 生成代码：`var_declare_int16 difff_cali_item[3];int16 difff_cali_item[3];var_declare_int16 da213b_xyz[3];int16 da213b_xyz[3];da213b_read_data();difff_calibrate();`

## ws2812发送自建（无延时）程序（id=694, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 5 块

### `qingling11`

- 显示：清零 数量256以下
- 生成代码：`uint8 ql;for (ql = 0; ql <SHU2; ql = ql + 1) {ws[ql][0]=0;ws[ql][1]=0;ws[ql][2]=0;}`

### `qingling21`

- 显示：清零 数量256以上
- 生成代码：`uint16 ql;for(ql = 0; ql <SHU2; ql = ql + 1) {ws[ql][0]=0;ws[ql][1]=0;ws[ql][2]=0;}`

### `ws2812int1`

- 显示：2812初始化 引脚 数量
- 值输入：`W2`, `SH2`
- 自动包含：#define  #define 
- 生成代码：`define_W2C#defineW2Cdefine_SHU2#defineSHU2`

### `ws2812send11`

- 显示：发送数组ws 数量256以下
- 生成代码：`uint8 ko,si,sj,sk,temp;W2C = 0;for(si=0;si<15;si++){for(sj=0;sj<20;sj++){;}}for (si = 0; si <SHU2; si = si + 1) {for (sj = 0; sj < 3; sj = sj + 1) {temp = ws[si][sj];for (sk = 0; s`

### `ws2812send21`

- 显示：发送数组ws 数量256以上
- 生成代码：`Uint16 si;uint8 ko,sj,sk,temp;for (si = 0; si <SHU2; si = si + 1) {for (sj = 0; sj < 3; sj = sj + 1) {temp = ws[si][sj];for (sk = 0; sk < 8; sk = sk + 1) {if((temp&0x80) == 0x80){W`

## 按键库（id=475, v0.0.1, 适用: ch32v003）— 5 块

### `button_init`

- 显示：按键初始化 引脚 模式
- 值输入：`PIN`
- 下拉 `MODE` 取值：模拟输入=GPIO_Mode_AIN；通用推免输出=GPIO_Mode_Out_PP；上拉输入=GPIO_Mode_IPU；下拉输入=GPIO_Mode_IPD；浮空输入=GPIO_Mode_IN_FLOATING；通用开漏输出=GPIO_Mode_Out_OD；复用推免输出=GPIO_Mode_AF_PP；复用开漏输出=GPIO_Mode_AF_OD
- 自动包含：#include 
- 生成代码：`include_button#include"button.h"pinMode(,);`

### `button_plus`

- 显示：++
- 值输入：`var`
- 生成代码：`++`

### `button_read`

- 显示：按键获取
- 下拉 `state` 取值：g_KeyActionFlag=g_KeyActionFlag；SHORT_KEY=SHORT_KEY；LONG_KEY=LONG_KEY
- 自动包含：#include "button.h"
- 生成代码：`include_button_h#include "button.h"`

### `button_sacn`

- 显示：按键扫描
- 自动包含：#include 
- 生成代码：`include_button#include"button.h"Key_Scan();`

### `button_value`

- 显示：键值赋值 g_KeyActionFlag
- 值输入：`PIN`
- 自动包含：#include "button.h"
- 生成代码：`include_button_h#include "button.h"g_KeyActionFlag=`

## 1602液晶屏（id=544, v0.0.1, 适用: ch32v003）— 18 块

### `liquidcrysta_clear_v103`

- 显示：1602（并口）液晶屏清除
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602_.clear();`

### `liquidcrysta_init_v103`

- 显示：1602（并口）液晶屏初始化 RS RW E DATA
- 值输入：`RS`, `RW`, `E`
- 下拉 `DATA` 取值：GPIOC=GPIOC
- 自动包含：#include " #define 
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"define_LCD1602_Data_gpio#defineLCD1602_Data_gpiovar_declare_CH32V_LCD1602 CH32V_LCD1602____);CH32V_LCD1602 CH32V_LCD1602_`

### `liquidcrysta_show_char_v103`

- 显示：1602（并口）液晶屏显示字符 坐标X 坐标Y
- 值输入：`char`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602_.show_char(,,);`

### `liquidcrysta_show_float_v103`

- 显示：1602（并口）液晶屏显示小数 精度 坐标X 坐标Y
- 值输入：`num`, `x`, `y`
- 下拉 `precision` 取值：保留一位=1；保留二位=2；保留三位=3；保留四位=4
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602_.show_float(,,,);`

### `liquidcrysta_show_num_v103`

- 显示：1602（并口）液晶屏显示数字 坐标X 坐标Y
- 值输入：`num`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602_.show_num(,,);`

### `liquidcrysta_show_string_v103`

- 显示：1602（并口）液晶屏显示字符串 坐标X 坐标Y
- 值输入：`string`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602_.show_string(,,);`

### `v103_liquidcrystal_backlight`

- 显示：1602液晶屏（IIC） SDA SCL 开启背光
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.backlight();`

### `v103_liquidcrystal_begin`

- 显示：1602液晶屏（IIC）初始化 SDA SCL 设备地址
- 值输入：`ADDR`
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.begin();`

### `v103_liquidcrystal_blink_off`

- 显示：1602液晶屏（IIC） SDA SCL 关闭光标闪烁
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.blink_off();`

### `v103_liquidcrystal_blink_on`

- 显示：1602液晶屏（IIC） SDA SCL 开启光标闪烁
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.blink_on();`

### `v103_liquidcrystal_clear`

- 显示：1602液晶屏（IIC） SDA SCL 清屏
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.clear();`

### `v103_liquidcrystal_cursor_off`

- 显示：1602液晶屏（IIC） SDA SCL 关闭下划线闪烁
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.cursor_off();`

### `v103_liquidcrystal_cursor_on`

- 显示：1602液晶屏（IIC） SDA SCL 开启下划线闪烁
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.cursor_on();`

### `v103_liquidcrystal_display`

- 显示：1602液晶屏（IIC） SDA SCL 开启显示
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.display();`

### `v103_liquidcrystal_nobacklight`

- 显示：1602液晶屏（IIC） SDA SCL 关闭背光
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.noBacklight();`

### `v103_liquidcrystal_nodisplay`

- 显示：1602液晶屏（IIC） SDA SCL 关闭显示
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.noDisplay();`

### `v103_liquidcrystal_printstr`

- 显示：1602液晶屏（IIC） SDA SCL 显示字符串
- 值输入：`str`
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.printstr();`

### `v103_liquidcrystal_setcursor`

- 显示：1602液晶屏（IIC） SDA SCL 设置坐标 X Y
- 值输入：`X`, `Y`
- 下拉 `SDA` 取值：PC1=PC1
- 下拉 `SCL` 取值：PC2=PC2
- 自动包含：#include "myLib/CH32V_LCD1602_IIC.h" CH32V_IIC CH32V_IIC_
- 生成代码：`include_CH32V_LCD1602_IIC#include "myLib/CH32V_LCD1602_IIC.h"declare_CH32V_IIC__CH32V_IIC CH32V_IIC__(,);CH32V_IIC__.setCursor(,);`

## mmc5603（id=527, v0.0.01, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 9 块

### `mmc5603_dakai`

- 显示：打开mmc5603
- 自动包含：#include "mylib/mmc5603.h"
- 生成代码：`include_mmc5603#include "mylib/mmc5603.h"mmc5603_kai();`

### `mmc5603_duid`

- 显示：mmc5603读 值为1才正常
- 自动包含：#include "mylib/mmc5603.h"
- 生成代码：`mmc5603_read_ID_()include_mmc5603#include "mylib/mmc5603.h"`

### `mmc5603_dujiaodu`

- 显示：mmc5603读
- 自动包含：#include "mylib/mmc5603.h"
- 生成代码：`include_mmc5603#include "mylib/mmc5603.h"`

### `mmc5603_dujiaodu_gaosi`

- 显示：mmc5603读方向（高斯）
- 自动包含：float Curent_Angle_f;
- 生成代码：`var_declare_float Curent_Angle_f;float Curent_Angle_f;Curent_Angle_f`

### `mmc5603_gsdujiaodu`

- 显示：mmc5603读(高斯)
- 自动包含：#include "mylib/mmc5603.h"
- 生成代码：`include_mmc5603#include "mylib/mmc5603.h"`

### `mmc5603_guanbi`

- 显示：关闭mmc5603
- 自动包含：#include "mylib/mmc5603.h"
- 生成代码：`include_mmc5603#include "mylib/mmc5603.h"mmc5603_guan();`

### `mmc5603_re_set`

- 显示：mmc5603重置
- 生成代码：`MMC5603_RESET();`

### `mmc5603_yun_xing`

- 显示：mmc5603刷新数据
- 下拉 `mmc5603_reads` 取值：原始=MMC5603_GetData(mmc5603_jd); ；高斯=mmc5603nj_bpm_algo_handler(mmc5603_gols); 
- 自动包含：#include "mylib/mmc5603.h"
- 生成代码：`include_mmc5603#include "mylib/mmc5603.h"`

### `mmc_init`

- 显示：mmc5603初始化SDA SCL 地址
- 值输入：`SDA`, `SCL`, `MMC5603_addr`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`0x60define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SD`

## 我的常用工具（id=777, v0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 7 块

### `bianliang`


### `wanneng1`


### `ys_us`

- 显示：24M 延时 个1微秒(0-65536)
- 值输入：`ys`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `ys_us_jq`

- 显示：24M 延时1+ 个指令周期(0-255)
- 值输入：`yc`
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `zijia_a`

- 下拉 `BIAN` 取值：++=++；--=--

### `zijia_b`

- 下拉 `LIAN` 取值：++=++；--=--

### `zijia_c`

- 下拉 `LIAN` 取值：++=++；--=--

## 定时器（id=643, v0.0.1, 适用: stc8）— 1 块

### `stc8_time`

- 生成代码：`WKTCL=0xFF;WKTCh=0x87;`

## 595发送程序（id=661, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 4 块

### `hc595`

- 显示：595初始化 14引脚 12引脚 11引脚
- 值输入：`SDA`, `RCK`, `SCK`
- 自动包含：#define  #define 
- 生成代码：`define_HC14#defineHC14define_HC12#defineHC12define_HC11#defineHC11`

### `hc5fs`

- 显示：发送初始化dat
- 生成代码：`uint8 da;for(da=0;da<8;da++){HC14=dat>>7;dat<<=1;HC11= 0;_nop_(); _nop_(); HC11= 1;}`

### `hckai`

- 显示：开输出
- 生成代码：`HC12=0;`

### `hckguan`

- 显示：关输出
- 生成代码：`HC12=1;`

## FIFO缓存（id=655, v0.0.2, 适用: stc8/stc32g）— 6 块

### `stc_fifo_available`

- 显示：查询 FIFO未读数据量
- 生成代码：`available(&,_SIZE )`

### `stc_fifo_init`

- 显示：初始化FIFO 最大缓存 个
- 自动包含：#include " #define 
- 生成代码：`include_mylib_FIFO#include "mylib/FIFO.h"define__SIZE#define_SIZEvar_declare_uint8 xdata_BUF[_SIZE];uint8 xdata_BUF[_SIZE];var_declare_ring_bufferring_buffer`

### `stc_fifo_read`

- 显示：读出 FIFO一个数据
- 生成代码：`read(_BUF,&,_SIZE )`

### `stc_fifo_read_all_buf`

- 显示：读出 FIFO数据到数组 长度
- 值输入：`len`
- 生成代码：`read_all_buf(,_BUF,,&,_SIZE);`

### `stc_fifo_store_all_char`

- 显示：FIFO写入数组 长度
- 值输入：`len`
- 生成代码：`store_all_char(,_BUF,,&,_SIZE );`

### `stc_fifo_store_char`

- 显示：FIFO写入一个数据
- 值输入：`data`
- 生成代码：`store_char(,_BUF,&,_SIZE);`

## SH1106（id=588, v0.0.1, 适用: ch32v003）— 19 块

### `ssd1106_clear`

- 显示：SH1106清屏 状态
- 值输入：`color`
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.clear();`

### `ssd1106_color`

- 下拉 `color` 取值：灭=0；亮=1
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"`

### `ssd1106_display`

- 显示：SH1106更新显示
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.display();`

### `ssd1106_drawcircle`

- 显示：SH1106绘制圆  圆心坐标X Y 半径 状态
- 值输入：`x`, `y`, `r`, `color`
- 下拉 `circle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106._circle(,,,);`

### `ssd1106_drawline`

- 显示：SH1106画线从坐标 X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.draw_line(,,,,);`

### `ssd1106_drawpoint`

- 显示：SH1106画点坐标 X Y 状态
- 值输入：`x`, `y`, `color`
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.draw_point(,,);`

### `ssd1106_drawrect`

- 显示：SH1106绘制矩形  坐标X1 Y1 到坐标 X2 到坐标 Y2 状态
- 值输入：`x1`, `y1`, `x2`, `y2`, `color`
- 下拉 `rect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106._rectangle(,,,,);`

### `ssd1106_init`

- 显示：SH1106初始化(软件IIC) 宽度 高度 SDA SCL 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `SDA`, `SCL`, `ADDR`
- 自动包含：#define  #include "myLib/CH32V_SH1106.h"
- 生成代码：`define_ASC2_12#defineASC2_12include_SH1106#include "myLib/CH32V_SH1106.h"include_SH1106_classSH1106 sh1106(,,,);sh1106.begin();`

### `ssd1106_init_har`

- 显示：SH1106初始化(硬件IIC) 宽度 高度 设备地址
- 值输入：`WIDTH`, `HEIGHT`, `ADDR`
- 自动包含：#define  #define 
- 生成代码：`define_ASC2_12#defineASC2_12define_SH1106_USE_HARDIIC#defineSH1106_USE_HARDIICinclude_SH1106#include "myLib/CH32V_SH1106.h"include_SH1106_classSH1106 sh1106(,);sh1106.begin();//CH3`

### `ssd1106_print`

- 显示：SH1106打印
- 值输入：`text`
- 下拉 `print_type` 取值：不换行=print；换行=println
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.();`

### `ssd1106_roundrect`

- 显示：SH1106绘制圆角矩形 坐标X1 Y1 到坐标X2 Y2 圆角半径
- 值输入：`x`, `y`, `w`, `h`, `r`, `color`
- 下拉 `roundrect_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106._round_rect(,,,,,);`

### `ssd1106_set_direction`

- 显示：SH1106设置显示方向
- 下拉 `dir` 取值：0°=0；90°=1；180°=2；270°=3
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.set_direction();`

### `ssd1106_set_text_color`

- 显示：SH1106设置打印状态
- 值输入：`color`
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.set_text_color(,);`

### `ssd1106_setcursor`

- 显示：SH1106设置光标位置 X Y
- 值输入：`x`, `y`
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.set_cursor(,);`

### `ssd1106_settextsize`

- 显示：SH1106设置打印字体大小
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#define  #include "myLib/CH32V_SH1106.h"
- 生成代码：`define_ASC2_#defineASC2_include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.set_text_size();`

### `ssd1106_setwrap`

- 显示：SH1106打印自动换行
- 下拉 `bool` 取值：开启=true；关闭=false
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.set_text_wrap();`

### `ssd1106_showfont`

- 显示：SH1106显示汉字  字体大小
- 值输入：`font`
- 下拉 `size` 取值：12=12；16=16；24=24；32=32
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.draw_hanzi_();`

### `ssd1106_showpicture`

- 显示：SH1106显示图片X Y 长度 宽度 从
- 值输入：`x`, `y`, `length`, `width`
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106.show_picture(,,,,);`

### `ssd1106_triangle`

- 显示：SH1106绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include "myLib/CH32V_SH1106.h"
- 生成代码：`include_SH1106#include "myLib/CH32V_SH1106.h"sh1106._triangle(,,,,,,);`

## 无线遥控（id=593, v0.0.1, 适用: ch32v003）— 6 块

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

- 显示：无线发送初始化 引脚 占用定时器 编码 无线重发次数
- 值输入：`ioinput`
- 下拉 `Timer` 取值：TIM1=TIM1；TIM2=TIM2
- 下拉 `Protocol` 取值：1527=rf1527；2262=rf2262；杜亚电机=dooya
- 自动包含：#include "CH32V_blueRF.h"
- 生成代码：`include_blueRF.h#include "CH32V_blueRF.h"define__classmy_(,,);`

### `bluerf_matchcode`

- 显示：无线遥控杜亚电机对码(P2键)
- 生成代码：`my_dooya.matchCode();`

## GC9A01A（id=479, v0.0.2, 适用: ch32v003）— 22 块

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

### `gc9a01a_hard_init`

- 显示：彩屏初始化（硬件SPI） 分辨率 CS RES A0
- 值输入：`CS`, `RST`, `DC`
- 下拉 `reso` 取值：240*240=240, 240
- 自动包含：#define  #define 
- 生成代码：`define_GC9A01A_USE_HARDSPI#defineGC9A01A_USE_HARDSPIdefine_ASC2_12#defineASC2_12include_myLib_GC9A01A#include"myLib/GC9A01A.h"var_declare_GC9A01A gc9a01a____GC9A01A gc9a01a(,,,);gc`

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

- 显示：彩屏初始化（模拟SPI） 分辨率 CS RES A0 SDA
- 值输入：`CS`, `RST`, `DC`, `MOSI`, `SCK`
- 下拉 `reso` 取值：240*240=240, 240
- 自动包含：#define  #include 
- 生成代码：`define_ASC2_12#defineASC2_12include_myLib_GC9A01A#include"myLib/GC9A01A.h"var_declare_GC9A01A gc9a01a______GC9A01A gc9a01a(,,,,,);gc9a01a.init();`

### `gc9a01a_triangle`

- 显示：彩屏绘制三角形  坐标X1  坐标Y1  到坐标X2  坐标Y2  到坐标X3
- 值输入：`x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `color`
- 下拉 `triangle_type` 取值：空心=draw；实心=fill
- 自动包含：#include 
- 生成代码：`include_myLib_GC9A01A#include"myLib/GC9A01A.h"gc9a01a._triangle(,,,,,,);`

## 595发送自建程序（id=662, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 4 块

### `hc595int`

- 显示：595初始化 14引脚 12引脚 11引脚
- 值输入：`SDA`, `RCK`, `SCK`
- 自动包含：#define  #define 
- 生成代码：`define_HC14#defineHC14define_HC12#defineHC12define_HC11#defineHC11`

### `hc5fs`

- 显示：发送初始化dat
- 生成代码：`uint8 da;for(da=0;da<8;da++){HC14=dat>>7;dat<<=1;HC11= 0;_nop_(); _nop_(); HC11= 1;}`

### `hckai`

- 显示：开输出
- 生成代码：`HC12=0;`

### `hckguan`

- 显示：关输出
- 生成代码：`HC12=1;`

## 铁电存储器（id=691, v0.0.0, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 1 块

### `fram_init`

- 显示：FRAM_init CS:
- 下拉 `_` 取值：P3_2=P3_2；P3_3(D2)=P3_3；P5_4=P5_4；P5_5=P5_5
- 自动包含：#define CS_PIN  #define CS_INIT {
- 生成代码：`define_CS_PIN#define CS_PIN0x00xdefine_CS_INIT#define CS_INIT {M1&=~M0/=;} //推挽输出CS_INIT;`

## DS3231时钟（id=556, v0.0.1, 适用: ch32v003）— 14 块

### `ds3231_clear_interrupt`

- 显示：DS3231清中断
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.clear_interrupt();`

### `ds3231_convert_temperature`

- 显示：DS3231开启温度转换
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.convert_temperature();`

### `ds3231_date`

- 显示：年 月 日
- 值输入：`year`, `month`, `day`

### `ds3231_disable_interrupts`

- 显示：DS3231禁止中断
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.disable_interrupts();`

### `ds3231_enable_interrupts_mode1`

- 显示：DS3231使能中断
- 下拉 `state` 取值：每秒钟触发=DS3231_EVERYSECOND；每分钟触发=DS3231_EVERYMINUTE；每小时触发=DS3231_EVERYHOUR
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.enable_interrupts_mode1();`

### `ds3231_enable_interrupts_mode2`

- 显示：DS3231使能中断 时 分 秒
- 值输入：`hour`, `minute`, `second`
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.enable_interrupts_mode2(,,);`

### `ds3231_get`

- 显示：DS3231读取时间
- 下拉 `state` 取值：年=year；月=month；日=day；周=weekday；时=hour；分=minute；秒=second
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.`

### `ds3231_get_temperature`

- 显示：DS3231获取温度
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.get_temperature()`

### `ds3231_hardiic_begin`

- 显示：DS3231初始化（硬件I2C）
- 自动包含：#include " #define 
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"define_USE_HARDIIC#defineUSE_HARDIICvar_declare_DS3231 ds3231_0X68DS3231 ds3231(0X68);ds3231.begin();`

### `ds3231_read_rtc`

- 显示：DS3231读取数据
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"ds3231.read_rtc();`

### `ds3231_set`

- 显示：RTC设置    周
- 值输入：`num`
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"_mytime.weekday =`

### `ds3231_softiic_begin`

- 显示：DS3231初始化（软件I2C） SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include " DS3231 ds3231(
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"var_declare_DS3231 ds3231__DS3231 ds3231(,);ds3231.begin();`

### `ds3231_time`

- 显示：时 分 秒
- 值输入：`hour`, `minute`, `second`

### `ds3231_write_rtc`

- 显示：RTC设置时间 日期 周（1~7） 时间
- 值输入：`date`, `weekday`, `time`
- 自动包含：#include "
- 生成代码：`include_myLib_ds3231#include "myLib/ds3231.h"1ds3231.year =; ds3231.month =; ds3231.day =ds3231.weekday =ds3231.hour =; ds3231.minute =; ds3231.second =ds3231.write_rtc();   //RTC设`

## SI5351驱动库（id=548, v0.0.1, 适用: ch32v103/ch32v003）— 2 块

### `ch32_si351_init`

- 显示：初始化SI5351 SDA SCL
- 值输入：`SDA`, `SCL`
- 自动包含：#include " SI5351 SI5351_
- setup 注入：SI5351_
- 生成代码：`include_myLib_SI5351#include "myLib/SI5351.h"var_declare_SI5351 SI5351____);SI5351 SI5351__(,);SI5351___begin_);SI5351__.begin();`

### `ch32_si351_setfre`

- 显示：SI5351输出频率设置 SDA SCL 频率（Hz） 通道
- 值输入：`SDA`, `SCL`
- 下拉 `channel` 取值：0=0；1=1；2=2
- 自动包含：#include " SI5351 SI5351_
- 生成代码：`include_myLib_SI5351#include "myLib/SI5351.h"var_declare_SI5351 SI5351____);SI5351 SI5351__(,);SI5351__.SetFrequency(,);`

## 数据处理（id=789, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 7 块

### `uart_data1`

- 显示：创建数据处理结构
- 语句槽：`data`
- 生成代码：`datavar_declare_typedef struct {} structure_typedef union {structure_dat_uint8 _buf_[sizeof_structure_)];}couse_couse_xdatatypedef struct {} structure_typedef union {structure_dat_`

### `uart_data2`

- 显示：声明 为
- 下拉 `uint` 取值：无符号8位整数=uint8；无符号16位整数=uint16；无符号32位整数=uint32；8位整数=int8；16位整数=int16；32位整数=int32；浮点数=float

### `uart_data3`

- 显示：赋值 的 值为
- 值输入：`mun`
- 生成代码：`.dat_.=`

### `uart_data4`

- 显示：读取 的 值
- 生成代码：`.dat_.`

### `uart_data5`

- 显示：赋值 结构第 个元素为(uint8)
- 值输入：`mun`, `mun1`
- 生成代码：`._buf_[] =`

### `uart_data6`

- 显示：读取 结构第 个元素(uint8)
- 值输入：`mun`
- 生成代码：`._buf_[]`

### `uart_data7`

- 显示：读取 长度
- 生成代码：`sizeof(structure_)`

## EP0x0000读写自建库（id=668, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 3 块

### `eprdu`

- 显示：EP读取内容地址addr返回值dat
- 生成代码：`IAP_CONTR = 0x80;IAP_TPS = 33;IAP_CMD = 1;IAP_ADDRL = addr;IAP_ADDRH = addr >> 8;IAP_TRIG = 0x5a;IAP_TRIG = 0xa5;_nop_();dat = IAP_DATA;IAP_CONTR = 0;IAP_CMD = 0;IAP_TRIG = 0;IAP_A`

### `eprq`

- 显示：EP清除扇区0x0000
- 生成代码：`IAP_CONTR = 0x80;IAP_TPS = 33;IAP_CMD = 3;IAP_ADDRL = 0x0000;IAP_ADDRH = 0x0000 >> 8;IAP_TRIG = 0x5a;IAP_TRIG = 0xa5;_nop_();IAP_CONTR = 0;IAP_CMD = 0;IAP_TRIG = 0;IAP_ADDRH = 0x80`

### `eprxie`

- 显示：EP写入内容地址addr 值dat
- 生成代码：`IAP_CONTR = 0x80;IAP_TPS = 33;IAP_CMD = 2;IAP_ADDRL = addr;IAP_ADDRH = addr >> 8;IAP_DATA = dat;IAP_TRIG = 0x5a;IAP_TRIG = 0xa5;_nop_();IAP_CONTR = 0;IAP_CMD = 0;IAP_TRIG = 0;IAP_A`

## 数码管直驱库（id=638, v1.0, 适用: tw32f003/Air001/twen32/ch32v103/ch32v003）— 7 块

### `tw32_smg_blink`

- 显示：数码管 第 位 频率
- 值输入：`WEI`
- 下拉 `NAME` 取值：闪烁=1；不闪=0
- 自动包含：#define smg_blink
- 生成代码：`definitions_ssmg_blink#define smg_blinksmg_set_blink(-1,,);//数码管指定位闪烁`

### `tw32_smg_clear`

- 显示：数码管清屏
- 下拉 `NAME` 取值：第1位=0；第2位=1；第3位=2；第4位=3；第5位=4；第6位=5；第7位=6；第8位=7；全部=0xff
- 自动包含：#define smg_clear_bit
- 生成代码：`definitions_smg_display_clear_bit#define smg_clear_bitsmg_display_clear_bit();//数码管清指定位`

### `tw32_smg_dian`

- 显示：数码管指定第 位小数点
- 值输入：`WEI`
- 下拉 `NAME1` 取值：亮=1；灭=0
- 自动包含：#define smg_dian
- 生成代码：`definitions_ssmg_dian#define smg_diansmg_display_dian(-1,);//数码管指定位控制小数点`

### `tw32_smg_displaybit`

- 显示：数码管第 位 显示
- 值输入：`WEI`
- 下拉 `NAME1` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9；a=10；b=11；C=12；d=13；E=14；F=15；-=16；H=18；L=19；J=20；b=21；c=22；d=23；n=24；h=25；一=26；二=27；三=28
- 自动包含：#define smg_buf
- 生成代码：`definitions_smg_buft#define smg_bufsmg_display_update_buf(-1,);//数码管指定位显示字符`

### `tw32_smg_displayzhengshu`

- 显示：数码管 第 位开始显示
- 值输入：`WEI`, `num`
- 下拉 `NAME` 取值：整数=num；小数(1位)=float
- 自动包含：#define smg_
- 生成代码：`definitions_smg_display_#define smg_smg_display_(-1,);// 描述: 数码管指定位开始显示数值`

### `tw32_smg_init`

- 显示：初始化数码管 段输出 8位 7位 6位 5位
- 值输入：`sr8`, `sr7`, `sr6`, `sr5`, `sr4`, `sr3`, `sr2`, `sr1`
- 下拉 `type` 取值：共阳(段输出低电平)=smg_yang；共阴(段输出高电平)=smg_ying
- 下拉 `duan` 取值：位选低电平=duan_0；位选高电平=duan_1
- 下拉 `GpIO` 取值：PA=GPIOA；PB=GPIOB；PF=GPIOF
- 下拉 `shuchuwie` 取值：低8位=0；高8位=1
- 自动包含：#include " #define 
- 生成代码：`TRUETRUETRUETRUETRUETRUETRUETRUEinclude_myLib_TW32_shumaguan#include "myLib/TW32_shumaguan.h"define_#definedefine_#definedefine_SMG_PORT_HIGH_LOW#defineSMG_PORT_HIGH_LOWdefine_SMG_`

### `tw32_smg_shaomiao`

- 显示：定时器1MS中断调用  亮度 (1-9)
- 生成代码：`smg_scan_callback(+7);//数码管扫描回调`

## qmc6310（id=529, v0.0.1, 适用: stc8/stc16/stc32g）— 4 块

### `qmc6310_duid`

- 显示：qmc6310读ID
- 生成代码：`QMC6310_read_reg(0x00)`

### `qmc6310_dujiaodu`

- 显示：qmc6310读
- 自动包含：#include "mylib/qmc6310.h"
- 生成代码：`include_qmc6310#include "mylib/qmc6310.h"`

### `qmc6310_soft_init`

- 显示：qmc6310初始化SDA SCL 地址
- 值输入：`SDA`, `SCL`, `ADDR`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`0x38define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SD`

### `qmc6310_up_dat`

- 显示：qmc6310刷新
- 生成代码：`var_declare_float  QMC6310_angle[3];float  QMC6310_angle[3];QMC6310_read_XYZ();`

## 紫外线传感器（id=580, v0.0.1, 适用: stc8）— 1 块

### `ml8511_init`

- 显示：紫外线传感器 PORT EN
- 值输入：`port`, `en`
- 自动包含：#define ml8511_port  #define hcsr_echo 
- 生成代码：`define_ml8511_port#define ml8511_portdefine_ml8511_en#define hcsr_echodefine_ml8511_DQ_MODE#define ml8511_DQ_MODE {M1&=~M0&=~;}
    Blockly.Arduino.definitions_[] =;
    var code =`

## 舵机（id=603, v0.01, 适用: ch32v003）— 1 块

### `servo_write`

- 显示：设置舵机 角度为（0~180°）
- 值输入：`ioinput`, `num`
- 自动包含：#include "myLib/CH32V_SERVO.h" Servo servo_
- setup 注入：servo_
- 生成代码：`include_ch32v_servo#include "myLib/CH32V_SERVO.h"var_declare_servo_Servo servo_servo_attach_servo_.attach();servo_.write();`

## LB文本处理库（id=665, v0.0.3, 适用: stc15/stc8）— 1 块

### `lb_text_library_value_to_text`

- 显示：LB
- 值输入：`V`
- 下拉 `N0` 取值：浮点>文本留1位小数=LB_Text_Library_ftoa(1,；整数>10进制文本=LB_Text_Library_ltoa(10,；整数>16进制文本=LB_Text_Library_ltoa(16,；整数>36进制文本=LB_Text_Library_ltoa(36,；浮点>文本留2位小数=LB_Text_Library_ftoa(2,；浮点>文本留3位小数=LB_Text_Library_ftoa(3,；浮点>文本留4位小数=LB_Text_Library_ftoa(4,
- 自动包含：#include "
- 生成代码：`include_myLib_LB_TextLibrary#include "myLib/LB_TextLibrary.h")`

## 工作频率设置（id=263, v0.0.2, 适用: stc8/stc16/stc32g）— 1 块

### `stc32g_set_irc`

- 显示：设置工作主频 
- 下拉 `hz` 取值：IRC_22M_1184=IRC_22M_1184；IRC_24M=IRC_24M；IRC_27M=IRC_27M；IRC_30M=IRC_30M；IRC_33M_1776=IRC_33M_1776；IRC_35M=IRC_35M；IRC_36M_864=IRC_36M_864；IRC_40M=IRC_40M；IRC_44M_2368=IRC_44M_2368；IRC_48M=IRC_48M
- 自动包含：#include "
- 生成代码：`include_#include ""IRC_24MIRC_27MIRC_30MIRC_33M_1776IRC_35MIRC_36M_864IRC_40MIRC_44M_2368IRC_48M`

## 位域（id=647, v0.0.2, 适用: stc8/tw32f003）— 8 块

### `bit1`

- 显示：声明 第 位为 长度 位

### `bit11`

- 显示：声明变量 为数据类型

### `fuzhi_wei`

- 显示：赋值 成员 第 位
- 值输入：`NAME`
- 生成代码：`.=`

### `fuzhi_wei1`

- 显示：赋值 成员 为
- 值输入：`NAME`
- 生成代码：`.=`

### `red_wei`

- 显示：位域 成员 第 位
- 生成代码：`.`

### `red_wei1`

- 显示：位域 成员
- 生成代码：`.`

### `shengning_wei`

- 显示：声明
- 下拉 `NAME` 取值：位域&结构体=struct；共用体=union
- 生成代码：`var_declare_`

### `wei`

- 显示：初始化
- 语句槽：`yuju`
- 下拉 `NAME` 取值：位域&结构体=struct；共用体=union
- 自动包含：typedef xdata  
- 生成代码：`yujuvar_declare_typedef xdata{};typedef xdata{};`

## 初始化RGB引脚（id=648, v1, 适用: stc8）— 1 块

### `stc8_my_sop_8rgb`

- 显示：初始化RGB引脚

## NTC温度传感器（id=622, v0.01, 适用: ch32v003）— 4 块

### `ntcxx_init`

- 显示：NTC模块初始化 引脚 参考电阻 标称电阻 热敏电阻B值
- 值输入：`res`, `b`
- 下拉 `ntc_pin` 取值：ADC_PA1=ADC_PA1；ADC_PA2=ADC_PA2；ADC_PC4=ADC_PC4；ADC_PD2=ADC_PD2；ADC_PD3=ADC_PD3；ADC_PD4=ADC_PD4；ADC_PD5=ADC_PD5；ADC_PD6=ADC_PD6
- 下拉 `res_defult` 取值：10000=10000；100000=100000
- 自动包含：#include " Thermistor* thermistor;
- setup 注入：thermistor = new NTC_Thermistor(
- 生成代码：`include_myLib\\CH32V_NTC#include "myLib\\CH32V_NTC.h"var_declare_Thermistor* thermistor;Thermistor* thermistor;thermistor = new NTC_Thermistor____25__1023thermistor = new NTC_Therm`

### `readfahrenheit`

- 显示：读取华氏度*F
- 生成代码：`thermistor->readFahrenheit()`

### `readkelvin`

- 显示：读取开尔文值*K
- 生成代码：`thermistor->readKelvin()`

### `readtemper`

- 显示：读取温度值*C
- 生成代码：`thermistor->readCelsius()`

## CH32V003补充库（id=714, v0.0.6, 适用: ch32v003）— 8 块

### `hardiic_read`

- 显示：硬件I2C  读入一个字节数据
- 生成代码：`I2C_ReceiveData( I2C1 )`

### `hardiic_readdata_start`

- 显示：硬件I2C 地址为 读数据  发送起始信号
- 值输入：`addr`
- 生成代码：`while( I2C_GetFlagStatus( I2C1, I2C_FLAG_BUSY ) != RESET );I2C_GenerateSTART( I2C1, ENABLE );while( !I2C_CheckEvent( I2C1, I2C_EVENT_MASTER_MODE_SELECT ) );I2C_Send7bitAddress( I2C`

### `hardiic_wait`

- 显示：等待硬件I2C  接收一个字节数据  
- 下拉 `I2C_ack` 取值：应答=ENABLE；非应答=DISABLE
- 自动包含：#include " uint16_t i;
- 生成代码：`include_ch32v00x_i2c#include "ch32v00x_i2c.h"var_declare_uint16_t i;uint16_t i;i=0;while( I2C_GetFlagStatus( I2C1, I2C_FLAG_RXNE ) ==  RESET ){I2C_AcknowledgeConfig( I2C1,);delayMi`

### `iwdg_feed_init`

- 显示：独立看门狗初始化 分频 计数值
- 值输入：`rlr`
- 下拉 `prer` 取值：4=4；8=8；16=16；32=32；64=64；128=128；256=256
- 自动包含：#include "
- 生成代码：`include_ch32v00x_iwdg#include "ch32v00x_iwdg.h"IWDG_WriteAccessCmd(IWDG_WriteAccess_Enable);IWDG_SetPrescaler();IWDG_SetReload();IWDG_ReloadCounter();IWDG_Enable();`

### `iwdg_reloadcounter`

- 显示：喂狗
- 自动包含：#include "
- 生成代码：`include_debug#include "debug.h"IWDG_ReloadCounter();`

### `v_define`

- 显示：#define
- 自动包含：#define 
- 生成代码：`define_#define`

### `v_include`

- 显示：#include
- 自动包含：#include "
- 生成代码：`include_#include ""`

### `v_read`


## 蜂鸣器库（id=898, v1.1, 适用: stc15/stc8）— 2 块

### `buzzer_beep`

- 显示：蜂鸣器 频率 Hz 响 MS
- 值输入：`PL`, `NAME`
- 生成代码：`Buzzer_Beep(,);//蜂鸣器控制函数`

### `buzzer_tick`

- 显示：蜂鸣器 中断1MS调用 引脚
- 值输入：`NAME`
- 下拉 `OFF` 取值：高电平关闭=BUZZER_ACTIVE_LEVEL_LOW；低电平关闭=BUZZER_ACTIVE_LEVEL_H
- 自动包含：#include " #define 
- setup 注入：Buzzer_Init();//蜂鸣器初始化
- 生成代码：`include_myLib_BUZZER#include "myLib/BUZZER.h"Buzzer_Init_);__蜂鸣器初始化Buzzer_Init();//蜂鸣器初始化define_PWM_DUTY_MAX       1000#definePWM_DUTY_MAX       1000define_#definedefine_BUZZER_PWM`

## ws2025李库（id=747, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 7 块

### `ws2025fuzhili`

- 显示：第 绿色赋值 红色赋值 蓝色赋值
- 值输入：`RGB_NUM`, `RGB_G`, `RGB_R`, `RGB_B`
- 生成代码：`rgb_fuzhi(,,,);`

### `ws2025jianbianli`

- 显示：渐变颜色 开始角度 结束角度 开始灯数 灯数量
- 值输入：`DU0`, `DU1`, `KAI`, `ZHONGSHU`
- 生成代码：`jianbian(,,,);`

### `ws2025li`

- 显示：2812初始化 引脚 数量
- 值输入：`RGB_YJ`, `RGB_DS`
- 自动包含：#define  #define 
- 生成代码：`define_RGB_YJ#defineRGB_YJdefine_RGB_DS#defineRGB_DSinclude_lib_ws2812liku#include "lib/ws2812liku.h"`

### `ws2025qlli`

- 显示：清零数据 开始灯 结束灯（不含）
- 值输入：`KAIQ`, `JIEQ`
- 生成代码：`qingling(,);`

### `ws2025rgbhsvli`

- 显示：亮  绿色转后lv 度  红色转换hong 转  蓝色l转换lan 换  亮度       转换后给
- 值输入：`HSV_G`, `HSV_R`, `HSV_B`, `HSV_V`, `HSV_NUM`
- 生成代码：`RGBhsv(,,,,);`

### `ws2025sendli`

- 显示：显示灯
- 生成代码：`rgb_send();`

### `ws2025xunhuanli`

- 显示：循环显示 开始灯 结束灯 延时
- 值输入：`DENG1`, `DENG2`, `TX`
- 生成代码：`xunhuan(,,);`

## ws2025库（id=738, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 8 块

### `ws2025`

- 显示：2812初始化 引脚 数量
- 值输入：`RGB_YJ`, `RGB_DS`
- 自动包含：#define  #define 
- 生成代码：`define_RGB_YJ#defineRGB_YJdefine_RGB_DS#defineRGB_DSinclude_lib_ws2812ku#include "lib/ws2812ku.h"`

### `ws2025fuzhi`

- 显示：第 绿色赋值 红色赋值 蓝色赋值
- 值输入：`RGB_NUM`, `RGB_G`, `RGB_R`, `RGB_B`
- 生成代码：`rgb_fuzhi(,,,);`

### `ws2025hsvrgb`

- 显示：转后给第 灯
- 值输入：`HSV_NUM`
- 生成代码：`HSVrgb();`

### `ws2025jianbian`

- 显示：渐变颜色 开始角度 结束角度 开始灯数 灯数量
- 值输入：`DU0`, `DU1`, `KAI`, `ZHONGSHU`
- 生成代码：`jianbian(,,,);`

### `ws2025ql`

- 显示：清零数据
- 生成代码：`qingling();`

### `ws2025rgbhsv`

- 显示：亮  绿色转后lv 度  红色转换hong 转  蓝色l转换lan 换  亮度
- 值输入：`HSV_G`, `HSV_R`, `HSV_B`, `HSV_V`
- 生成代码：`RGBhsv(,,,);`

### `ws2025send`

- 显示：显示灯
- 生成代码：`rgb_send();`

### `ws2025xunhuan`

- 显示：循环显示 开始灯 结束灯 延时
- 值输入：`DENG1`, `DENG2`, `TX`
- 生成代码：`xunhuan(,,);`

## AS5600磁编码器（id=884, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 4 块

### `as5600_convertrawangletodegrees`

- 显示：AS5600读取磁铁位置角度值 输出,(例：小数90.1°整数输出901°)
- 下拉 `zhi` 取值：原值处理=AS5600_getRawAngle()；内部滤波=AS5600_getAngle()
- 下拉 `shu` 取值：1位小数=ToDegrees；10倍整数=ToDegZ
- 自动包含：#include "mylib/AS5600.h"
- 生成代码：`include_AS5600#include "mylib/AS5600.h"AS5600_()`

### `as5600_getmagnetstrength`

- 显示：AS5600检测磁铁安装位置返回0 .无磁体，1 .磁体过弱，2 .磁铁合适，3 .磁铁过强
- 自动包含：#include "mylib/AS5600.h"
- 生成代码：`include_AS5600#include "mylib/AS5600.h"AS5600_getMagnetStrength()`

### `as5600_getrawangle`

- 显示：AS5600读取原始值 （uint16，滤波会引入迟滞）
- 下拉 `NAME` 取值：不处理=AS5600_getRawAngle；内部滤波=AS5600_getAngle
- 自动包含：#include "mylib/AS5600.h"
- 生成代码：`include_AS5600#include "mylib/AS5600.h"()`

### `as5600_init`

- 显示：AS5600初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define SOFTIIC_SCL  #define SOFTIIC_SCL_OUT {
- 生成代码：`define_SOFTIIC_SCL#define SOFTIIC_SCLdefine_SOFTIIC_SCL_OUT#define SOFTIIC_SCL_OUT {M1/=M0/=;}//开漏输出define_SOFTIIC_SDA#define SOFTIIC_SDAdefine_SOFTIIC_SDA_IN#define SOFTIIC_SDA_IN`

## HX712（id=802, v0.0.4, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 4 块

### `hx712_get_gross_weight`

- 显示：HX712获取毛重（传感器值）
- 自动包含：#include "mylib/hx712.h"
- 生成代码：`include_HX712#include "mylib/hx712.h"hx712_get_gross_weight();`

### `hx712_get_net_weight`

- 显示：读取HX712净重 比例系数
- 值输入：`ratio`
- 自动包含：#include "mylib/hx712.h"
- 生成代码：`include_HX712#include "mylib/hx712.h"hx712_get_net_weight()`

### `hx712_init`

- 显示：HX712初始化 SCK DT
- 值输入：`SCK`, `DT`
- 自动包含：#define HX712_SCK_PIN  #define HX712_SCK_MODE {
- 生成代码：`define_HX712_SCK_PIN#define HX712_SCK_PINdefine_HX712_SCK_MODE#define HX712_SCK_MODE {M1&=~M0&=~;}//双向IO口define_HX712_DT_PIN#define HX712_DT_PINdefine_HX712_DT_MODE#define HX712_DT`

### `hx712_read_count`

- 显示：读取HX712传感器数据
- 自动包含：#include "mylib/hx712.h"
- 生成代码：`include_HX712#include "mylib/hx712.h"hx712_read_count()`

## TM1635（id=803, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 8 块

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm1635_clear`

- 显示：TM1635清除
- 自动包含：#include "mylib/TM1635.h"
- 生成代码：`include_TM1635#include "mylib/TM1635.h"TM1635_clear();//TM1635清除`

### `tm1635_displaybit`

- 显示：TM1635第 位显示 小数点
- 值输入：`digit`, `bit`, `dot`
- 自动包含：#include "mylib/TM1635.h"
- 生成代码：`include_TM1635#include "mylib/TM1635.h"TM1635_displayBit(,,);`

### `tm1635_displaynum`

- 显示：TM1635显示数字
- 值输入：`num`
- 自动包含：#include "mylib/TM1635.h"
- 生成代码：`include_TM1635#include "mylib/TM1635.h"TM1635_displayNum();`

### `tm1635_displaytime`

- 显示：TM1635显示 时 分 冒号
- 值输入：`m`, `s`, `point`
- 自动包含：#include "mylib/TM1635.h"
- 生成代码：`include_TM1635#include "mylib/TM1635.h"TM1635_displayTime(,,);//显示时间`

### `tm1635_init`

- 显示：TM1635初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define TM1635_SCL  #define TM1635_SCL_OUT {
- 生成代码：`define_TM1635_SCL#define TM1635_SCLdefine_TM1635_SCL_OUT#define TM1635_SCL_OUT {M1&=~M0/=;}//推挽输出define_TM1635_SDA#define TM1635_SDAdefine_TM1635_SDA_IN#define TM1635_SDA_IN {M1/=M`

## DMX512协议库（id=788, v0.0.1, 适用: stc8）— 2 块

### `dmx512_init`

- 显示：模块初始化 RX TX  波特率 定时器
- 值输入：`rxd`, `txd`, `band`, `timer`
- 自动包含：#define  #define 
- setup 注入：myclass_
- 生成代码：`define_RXDPin#defineRXDPindefine_TXDPin#defineTXDPininclude_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__cla`

### `fdde`

- 显示：模块初始化 引脚
- 值输入：`PIN`
- 自动包含：#define  #include "
- setup 注入：myclass_
- 生成代码：`define_LED PA0#defineLED PA0include_myLib_xxx#include "myLib/xxx.h"var_declare_uint8_t global_value;uint8_t global_value;var_declare_class_name myclass__class_name myclass_();mycla`

## TM16355（id=804, v0.0.3, 适用: c51/stc12/stc15/stc8/stc16/stc32g）— 8 块

### `digitnums`

- 下拉 `PIN` 取值：1=1；2=2；3=3；4=4

### `inout_onoff`

- 下拉 `PIN` 取值：亮=1；灭=0

### `math_number_bit`

- 下拉 `PIN` 取值：0=0；1=1；2=2；3=3；4=4；5=5；6=6；7=7；8=8；9=9

### `tm16355_init`

- 显示：TM16355初始化 SCL SDA
- 值输入：`SCL`, `SDA`
- 自动包含：#define TM16355_SCL  #define TM16355_SCL_OUT {
- 生成代码：`define_TM16355_SCL#define TM16355_SCLdefine_TM16355_SCL_OUT#define TM16355_SCL_OUT {M1&=~M0/=;}//推挽输出define_TM16355_SDA#define TM16355_SDAdefine_TM16355_SDA_IN#define TM16355_SDA_I`

### `tm1637_clear`

- 显示：TM1637清除
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_clear();//TM1637清除`

### `tm1637_displaybit`

- 显示：TM1637第 位显示 小数点
- 值输入：`digit`, `bit`, `dot`
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_displayBit(,,);`

### `tm1637_displaynum`

- 显示：TM1637显示数字
- 值输入：`num`
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_displayNum();`

### `tm1637_displaytime`

- 显示：TM1637显示 时 分 冒号
- 值输入：`m`, `s`, `point`
- 自动包含：#include "mylib/TM1637.h"
- 生成代码：`include_TM1637#include "mylib/TM1637.h"TM1637_displayTime(,,);//显示时间`

## 595李库（id=746, v0.0.1, 适用: c51/stc12/stc15/stc8/stc16）— 4 块

### `hc595li`

- 显示：595初始化 14引脚D 12R引脚 11S引脚
- 值输入：`HC595_SD14`, `HC595_RC12`, `HC595_SC11`
- 自动包含：#define  #define 
- 生成代码：`define_HC595_SD14#defineHC595_SD14define_HC595_RC12#defineHC595_RC12define_HC595_SC11#defineHC595_SC11include_lib_hc595liku#include "lib/hc595liku.h"`

### `hc5fsli`

- 显示：发送数据
- 值输入：`SDAT`
- 生成代码：`Send();`

### `hcjiesu`

- 显示：结束输出 延时
- 值输入：`YS`
- 生成代码：`guan595();`

### `hckaishi`

- 显示：开始输出
- 生成代码：`HC595_RC12=0;`

## INA226（id=718, v0.0.5, 适用: ch32v003）— 5 块

### `ina226_address_set`

- 显示：初始化设置INA226  地址为
- 自动包含：#define 
- 生成代码：`define_INA226_ADDRESS#defineINA226_ADDRESS`

### `ina226_int`

- 显示：INA226 初始化 平均值取样数量 电压取样时间 电流差分电压取样时间 工作模式 取样电阻  参数
- 下拉 `Configuration_AVG` 取值：1=0x0000；4=0x0200；16=0x0400；64=0x0600；128=0x0800；256=0x0a00；512=0x0c00；1024=0x0e00
- 下拉 `Configuration_VBUSCT` 取值：1.1 ms=0x0100；140 µs=0x0000；204 µs=0x0040；332 µs=0x0080；588 µs=0x00c0；2.116 ms=0x0140；4.156 ms=0x0180；8.244 ms=0x01c0
- 下拉 `Configuration_VSHCT` 取值：1.1 ms=0x0020；140 µs=0x0000；204 µs=0x0008；332 µs=0x0010；588 µs=0x0018；2.116 ms=0x0028；4.156 ms=0x0030；8.244 ms=0x0038
- 下拉 `Configuration_Mode` 取值：Shunt and Bus, Continuous=7；Shutdown=0；Shunt Voltage, Triggered=1；Bus Voltage, Triggered=2；Shunt and Bus, Triggered=3；Shutdown2=4；Shunt Voltage, Continuous=5；Bus Voltage, Continuous=6
- 下拉 `Calibration_data` 取值：R005=1024；R001=5120；R002=2560；R010=512；R020=256
- 自动包含：#include "
- 生成代码：`include_myLib_INA226_hardiic#include "myLib/INA226_hardiic.h"INA226_writedata(INA226_ADDRESS,0x00,0x4000++++);INA226_writedata(,0x05,);`

### `ina226_mode`

- 显示：INA226 工作模式设定 模式
- 下拉 `Configuration_Mode` 取值：Shunt and Bus, Continuous=7；Shutdown=0；Shunt Voltage, Triggered=1；Bus Voltage, Triggered=2；Shunt and Bus, Triggered=3；Shutdown2=4；Shunt Voltage, Continuous=5；Bus Voltage, Continuous=6
- 生成代码：`INA226_writedata(INA226_ADDRESS,0x00,(INA226_readdata(,0x00)&0xfff8)+);`

### `ina226_readdata`

- 显示：INA226 读出两个字节数据 寄存器
- 下拉 `Regaddr` 取值：Bus_Voltage=0x02；Configuration=0x00；Shunt_Voltage=0x01；Power=0x03；Current=0x04；Calibration=0x05；Mask/Enable=0x06；Alert Limit=0x07；Manufacturer ID=0xfe；Die ID=0xff
- 生成代码：`INA226_readdata(INA226_ADDRESS,)`

### `ina226_writedata`

- 显示：INA226 写入两个字节数据 寄存器 16位数据
- 值输入：`RegData`
- 下拉 `Regaddr` 取值：Configuration=0x00；Shunt_Voltage=0x01；Bus_Voltage=0x02；Power=0x03；Current=0x04；Calibration=0x05
- 生成代码：`INA226_writedata(INA226_ADDRESS,,);`

## DMA（id=646, v1.0.0, 适用: ch32v003）— 5 块

### `dma1_rxtx`

- 显示：DMA通道 DMA收发数据 长度
- 值输入：`data`, `len`
- 下拉 `NAME` 取值：UART1_TX=UART1_TX；UART1_RX=UART1_RX；ADC=ADC；SPI1_TX=SPI1_TX；SPI1_RX=SPI1_RX；I2C1_TX=I2C1_TX；I2C1_RX=I2C1_RX；TIM1_CH1=TIM1_CH1；TIM1_CH2=TIM1_CH2；TIM1_CH3=TIM1_CH3；TIM1_CH4=TIM1_CH4；TIM2_CH1=TIM2_CH1；TIM2_CH2=TIM2_CH2；TIM2_CH3=TIM2_CH3；TIM2_CH4=TIM2_CH4
- 生成代码：`DMA1_RxTx_Start(,,);`

### `dma_id`

- 下拉 `NAME` 取值：UART1=(u32) (&USART1->DATAR)；ADC1=(u32)&ADC1->RDATAR；IIC1=( u32 )&I2C1->DATAR；SPI1=(u32)&SPI1->DATAR；TIM1_CH1=(u32)&TIM1->CH1CVR；TIM1_CH2=(u32)&TIM1->CH2CVR；TIM1_CH3=(u32)&TIM1->CH3CVR；TIM1_CH4=(u32)&TIM1->CH4CVR；TIM2_CH1=(u32)&TIM2->CH1CVR；TIM2_CH2=(u32)&TIM2->CH2CVR；TIM2_CH3=(u32)&TIM2->CH3CVR；TIM2_CH4=(u32)&TIM2->CH4CVR

### `dma_init`

- 显示：DMA通道 存储器地址模式 外设地址数据宽度 存储器地址数据宽度 存储器到存储器模式 外设地址
- 值输入：`DMA_PeripheralBaseAddr`, `DMA_MemoryBaseAddr`, `DMA_BufferSize`
- 下拉 `tongdao` 取值：UART1_TX=UART1_TX；UART1_RX=UART1_RX；ADC=ADC；SPI1_TX=SPI1_TX；SPI1_RX=SPI1_RX；I2C1_TX=I2C1_TX；I2C1_RX=I2C1_RX；TIM1_CH1=TIM1_CH1；TIM1_CH2=TIM1_CH2；TIM1_CH3=TIM1_CH3；TIM1_CH4=TIM1_CH4；TIM2_CH1=TIM2_CH1；TIM2_CH2=TIM2_CH2；TIM2_CH3=TIM2_CH3；TIM2_CH4=TIM2_CH4
- 下拉 `DMA_MemoryInc` 取值：递增=DMA_MemoryInc_Enable；不变=DMA_MemoryInc_Disable
- 下拉 `DMA_PeripheralDataSize` 取值：8 位=DMA_PeripheralDataSize_Byte；16 位=DMA_PeripheralDataSize_HalfWord；32 位=DMA_PeripheralDataSize_Word
- 下拉 `DMA_MemoryDataSize` 取值：8 位=DMA_MemoryDataSize_Byte；16 位=DMA_MemoryDataSize_HalfWord；32 位=DMA_MemoryDataSize_Word
- 下拉 `DMA_M2M` 取值：打开=DMA_M2M_Enable；关闭=DMA_M2M_Disable
- 下拉 `DMA_Priority` 取值：最高=DMA_Priority_VeryHigh；高=DMA_Priority_High；中=DMA_Priority_Medium；低=DMA_Priority_Low
- 下拉 `DMA_DIR` 取值：存储器=DMA_DIR_PeripheralDST；外设=DMA_DIR_PeripheralSRC
- 下拉 `DMA_PeripheralInc` 取值：递增=DMA_PeripheralInc_Enable；不变=DMA_PeripheralInc_Disable
- 下拉 `DMA_Mode` 取值：循环=DMA_Mode_Circular；单次=DMA_Mode_Normal
- 下拉 `OFF` 取值：打开=ENABLE；关闭=DISABLE
- 下拉 `DMA_WAISHE` 取值：UART1_TX=USART_DMACmd(USART1, USART_DMAReq_Tx, ENABLE);//开启串口DMA发送；UART1_RX=USART_DMACmd(USART1, USART_DMAReq_Rx, ENABLE);//开启串口DMA发送；ADC1=ADC_DMACmd(ADC1, ENABLE);；SPI1_TX=SPI_I2S_DMACmd(SPI1, SPI_I2S_DMAReq_Tx, ENABLE);；SPI1_RX=SPI_I2S_DMACmd(SPI1, SPI_I2S_DMAReq_Rx, ENABLE);；I2C1=I2C_DMACmd(I2C1, ENABLE);
- 自动包含：void DMA_ void DMA_
- 生成代码：`var_declare_void DMA__INIT_void) ;void DMA__INIT(void) ;var_declare_void DMA__INIT_void) {DMA_InitTypeDef DMA_InitStructure = { 0 };RCC_AHBPeriphClockCmd_RCC_AHBPeriph_DMA1_ ENABLE`

### `dma_rxtx_start`

- 显示：初始化DMA
- 自动包含：#define  #define 
- 生成代码：`define_UART1_TX    DMA1_Channel4#define UART1_RX    DMA1_Channel5#define ADC       DMA1_Channel1#define SPI1_RX    DMA1_Channel2#define SPI1_TX    DMA1_Channel1#defineUART1_TX    D`

### `dma_tongdao`

- 下拉 `NAME` 取值：UART1_TX=DMA1_Channel4；UART1_RX=DMA1_Channel5；ADC=DMA1_Channel1；SPI1_TX=DMA1_Channel3；SPI1_RX=DMA1_Channel2；I2C1_TX=DMA1_Channel6；I2C1_RX=DMA1_Channel7；TIM1_CH1=DMA1_Channel2；TIM1_CH2=DMA1_Channel3；TIM1_CH3=DMA1_Channel6；TIM1_CH4=DMA1_Channel4；TIM2_CH1=DMA1_Channel5；TIM2_CH2=DMA1_Channel7；TIM2_CH3=DMA1_Channel1；TIM2_CH4=DMA1_Channel7
- 生成代码：`DMA__INIT();`

## TW32_28BYJ-48步进电机控制（id=886, v1.0, 适用: tw32f003/Air001/twen32/ch32v103/ch32v003）— 9 块

### `tw32_chax_buzhuan`

- 显示：查询电机 的剩余运转步数返回 (uint32)
- 生成代码：`TW32_BJ_.get_remaining_steps()`

### `tw32_chax_zhuangt`

- 显示：查询电机 的运转状态返回 0=停止 1=运行 2=暂停
- 生成代码：`TW32_BJ_.get_status()`

### `tw32_chax_zhuansu`

- 显示：查询电机 的运转速度 返回(uint16)
- 生成代码：`TW32_BJ_.get_current_speed()`

### `tw32_chax_zhuanxiang`

- 显示：查询指定电机名 的运转方向返回  0=反转 1=正转
- 生成代码：`TW32_BJ_.get_direction()`

### `tw32_dingshi_chuli`

- 显示：电机名 放入定时中断回调 （注意！！不是初始化）        A相 （注意！！不是初始化）        B相 （注意！！不是初始化）        C相 （注意！！不是初始化）        D相
- 值输入：`xiang_a`, `xiang_b`, `xiang_c`, `xiang_d`
- 生成代码：`TW32_BJ_.process_interrupt();digitalWrite(, (TW32_BJ_.get_output_value() >> 0) & 0x01);digitalWrite(, (TW32_BJ_.get_output_value() >> 1) & 0x01);digitalWrite(, (TW32_BJ_.get_output`

### `tw32_init`

- 显示：电机名 初始化 A相 B相 C相 D相
- 值输入：`xiang_a`, `xiang_b`, `xiang_c`, `xiang_d`
- 自动包含：#include "myLib/tw32_bujin.h"//声明库头文件 TW32_BUJIN TW32_BJ_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/tw32_bujin.h"//声明库头文件TW32_BUJIN_BJ32HC_TW32_BUJIN TW32_BJ_; // 创建对象实例pinMode(, GPIO_Mode_Out_PP); //设置电机引脚ApinMode(, GPIO_Mode_Out_PP); //设置电机引脚`

### `tw32_shez_buzhuan`

- 显示：设置 电机名 的运转步数 步 运行状态
- 下拉 `shezhi` 取值：增加=1；覆盖=0
- 下拉 `qidong` 取值：保持不变=0；立即启动=1
- 生成代码：`TW32_BJ_.set_steps(,,);//设置目标步数及启动方式`

### `tw32_shez_kongzhi`

- 显示：控制 电机名
- 下拉 `NAME` 取值：定步运行启动=BJ_CMD_START_STEP；定步运行暂停=BJ_CMD_PAUSE；连续运行启动=BJ_CMD_START_CONT；电机停止=BJ_CMD_STOP
- 生成代码：`TW32_BJ_.control();// 控制命令`

### `tw32_shez_zhuansu`

- 显示：设置 电机名 转速为 每 个中断走一步
- 下拉 `NAME` 取值：正转=1；反转=0
- 生成代码：`TW32_BJ_.set_params(,);//功能：指定步进电机状态设置`

## TW-TTS语音合成模块（id=809, v0.0.2, 适用: ch32v003）— 13 块

### `tts_action`

- 显示：语音合成TTS  
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 下拉 `action` 取值：停止播放=.tts_stop();；暂停播放=.tts_pause();；继续播放=.tts_resume();
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_`

### `tts_alert`

- 显示：语音合成TTS 警示音(1s)
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 下拉 `alert` 取值：警示音1=1；警示音2=2；警示音3=3；警示音4=4；警示音5=5
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_play_alert();`

### `tts_init`

- 显示：语音合成TTS 初始化(硬件串口)
- 下拉 `port` 取值：Serial1=Serial1
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"var_declare_TW_TTS tts__&TW_TTS tts_(&);tts_.begin();`

### `tts_init_soft`

- 显示：语音合成TTS 初始化(软件串口) TX RX
- 下拉 `port` 取值：SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 下拉 `tx` 取值：PA1=PA1；PA2=PA2；PC0=PC0；PC1=PC1；PC2=PC2；PC3=PC3；PC4=PC4；PC5=PC5；PD0=PD0；PD1=PD1；PD2=PD2；PD3=PD3；PD4=PD4；PD5=PD5；PD6=PD6
- 下拉 `rx` 取值：PA1=PA1；PA2=PA2；PC0=PC0；PC1=PC1；PC2=PC2；PC3=PC3；PC4=PC4；PC5=PC5；PD0=PD0；PD1=PD1；PD2=PD2；PD3=PD3；PD4=PD4；PD5=PD5；PD6=PD6
- 自动包含：#include  #include 
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"var_declare_SoftUART_SoftUART(,);var_declare_TW_TTS`

### `tts_msg`

- 显示：语音合成TTS 提示音(1s)
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 下拉 `msg` 取值：提示音1=1；提示音2=2；提示音3=3；提示音4=4；提示音5=5
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_play_msg();`

### `tts_play`

- 显示：语音合成TTS 播报
- 值输入：`str`
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_play();`

### `tts_play_num`

- 显示：语音合成TTS 播报
- 值输入：`val`
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_play("");`

### `tts_querystate`

- 显示：语音合成TTS 当前状态
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_queryState()`

### `tts_ring`

- 显示：语音合成TTS 铃声(1s)
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 下拉 `ring` 取值：铃声1=1；铃声2=2；铃声3=3；铃声4=4；铃声5=5
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_play_ring();`

### `tts_speed`

- 显示：语音合成TTS 速度(0-9)
- 值输入：`spd`
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_speed();`

### `tts_state`

- 显示：语音合成TTS 状态
- 下拉 `state` 取值：播放=TTS_STATE_PLAYING；空闲=TTS_STATE_IDLE；初始化=TTS_STATE_INIT；正确帧检查=TTS_STATE_CHECK；查询失败/命令错误=TTS_STATE_ERROR
- 自动包含：#include  #include "
- 生成代码：`include_HardwareSerial#include"HardwareSerial.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"`

### `tts_tone`

- 显示：语音合成TTS 语调(0-9)
- 值输入：`tone`
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_tone();`

### `tts_volume`

- 显示：语音合成TTS 音量(0-9)
- 值输入：`vol`
- 下拉 `port` 取值：Serial1=Serial1；SoftSerial1=SoftSerial1；SoftSerial2=SoftSerial2
- 自动包含：#include  #include 
- 生成代码：`Softinclude_HardwareSerial#include"HardwareSerial.h"include_SoftUART#include"SoftUART.h"include_myLib_TW_TTS#include "myLib/TW_TTS.h"tts_.tts_volume();`

## 1602液晶屏（id=535, v0.0.1, 适用: ch32v003）— 6 块

### `liquidcrysta_clear_ch`

- 显示：1602液晶屏清除 RS RW E
- 值输入：`RS`, `RW`, `E`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602___.clear();`

### `liquidcrysta_init_ch`

- 显示：1602液晶屏初始化 RS RW E DATA
- 值输入：`RS`, `RW`, `E`
- 下拉 `DATA` 取值：GPIOC=GPIOC
- 自动包含：#include " #define 
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"define_LCD1602_Data_gpio#defineLCD1602_Data_gpiovar_declare_CH32V_LCD1602 CH32V_LCD1602______);CH32V_LCD1602 CH32V_LCD160`

### `liquidcrysta_show_char_ch`

- 显示：1602液晶屏显示字符 RS RW E 坐标X 坐标Y
- 值输入：`char`, `RS`, `RW`, `E`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602___.show_char(,,);`

### `liquidcrysta_show_float_ch`

- 显示：1602液晶屏显示小数 RS RW E 精度 坐标X
- 值输入：`num`, `RS`, `RW`, `E`, `x`, `y`
- 下拉 `precision` 取值：保留一位=1；保留二位=2；保留三位=3；保留四位=4
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602___.show_float(,,,);`

### `liquidcrysta_show_num_ch`

- 显示：1602液晶屏显示数字 RS RW E 坐标X Y
- 值输入：`num`, `RS`, `RW`, `E`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602___.show_num(,,);`

### `liquidcrysta_show_string_ch`

- 显示：1602液晶屏显示字符串 RS RW E 坐标X Y
- 值输入：`string`, `RS`, `RW`, `E`, `x`, `y`
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_LCD1602#include "myLib/CH32V_LCD1602.h"CH32V_LCD1602___.show_string(,,);`

## ST7539 显示屏 硬件I2C接口（id=717, v0.0.4, 适用: ch32v003）— 6 块

### `st7539_int`

- 显示：ST7539 显示屏初始化 硬件I2C接口 命令地址为0x7c 数据地址为0x7e
- 自动包含：#include "
- 生成代码：`include_myLib_CH32V_ST7539_hardiic#include "myLib/CH32V_ST7539_hardiic.h"ST7539_int();//ST7539初始化`

### `st7539_write_address`

- 显示：ST7539 设置显示屏显示位置 硬件I2C 行 列
- 值输入：`y`, `x`
- 生成代码：`ST7539_write_address(,);`

### `st7539_writec`

- 显示：ST7539 写入命令 硬件I2C接口 参数
- 值输入：`icommand`
- 生成代码：`ST7539_writec();`

### `st7539_writed`

- 显示：ST7539 写入数据 硬件I2C接口 参数
- 值输入：`idata`
- 生成代码：`ST7539_writed();`

### `st7593_clear`

- 显示：ST7539 清屏 硬件I2C
- 生成代码：`ST7593_set_all(0); // 清屏`

### `st7593_set_all`

- 显示：ST7539 全屏显示点 硬件I2C 字节
- 值输入：`b`
- 生成代码：`ST7593_set_all();`

## TB6600步进电机控制器（id=1018, v0.1.0, 适用: c51/stc12/stc15/stc8/stc16/custom_51）— 13 块

### `tb6600_chax_buzhuan`

- 显示：查询指定电机名 的剩余运转步数返回 (int32)
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_jishu`

### `tb6600_chax_jieduan`

- 显示：查询指定电机名 的运动阶段 0稳1加速2减速3回零逼近4回零退回
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_zhuangt`

### `tb6600_chax_zhuangt`

- 显示：查询指定电机名 的运转状态返回 1运转 0停止
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存chaxx_zhuangt(&BJDHC_)`

### `tb6600_chax_zhuansu`

- 显示：查询指定电机名 的运转速度 返回(int16)
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_zhuansu`

### `tb6600_chax_zhuanxiang`

- 显示：查询指定电机名 的运转方向返回 1正转 0反转
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_sem`

### `tb6600_chax_zuobiao`

- 显示：查询指定电机名 的绝对坐标返回 (int32)
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_zuobiao`

### `tb6600_dingshi_chuli`

- 显示：指定电机名 100us定时中断处理 输出有效电平 脉冲宽度 为实现51的库复用多引脚,          (脉冲)PUL引脚 库文件里没有做引脚设置,           (正反)DIR引脚
- 值输入：`xiang_a`, `xiang_b`, `xiang_c`, `xiang_d`
- 下拉 `dianping` 取值：0 低电平有效=0；1 高电平有效=1
- 下拉 `youxiao` 取值：1 不读限位电平=1；2 高电平有效=2；3 低电平有效=3
- 自动包含：#define BUJIN_YOUXIAO  xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#define BUJIN_YOUXIAO//TB6600三路控制信号统一有效电平(0=低有效 1=高有效)#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控`

### `tb6600_qidong_huiling`

- 显示：指定 电机名 回零寻原点 向 逼近限位 每 拍1步
- 值输入：`sudu`
- 下拉 `NAME` 取值：正转=1；反转=0
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存bujin_qidong_huiling(&BJDHC_,,);//功能：回零寻原点`

### `tb6600_qidong_juli`

- 显示：指定 电机名 按距离走 步(负数自动反转) 每 拍1步 加速系数 (越小加速越快,0匀速)
- 值输入：`bushu`, `sudu`
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存bujin_qidong_juli(&BJDHC_,,,);//功能：带加减速走指定步数`

### `tb6600_qidong_sudu`

- 显示：指定 电机名 连续运转   每 拍1步 加速系数 (越小加速越快,0匀速)
- 值输入：`sudu`
- 下拉 `NAME` 取值：正转=1；反转=0
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存bujin_qidong_sudu(&BJDHC_,,,);//功能：速度模式连续运转`

### `tb6600_qidong_zuobiao`

- 显示：指定 电机名 移动到坐标   每 拍1步 加速系数 (越小加速越快,0匀速)
- 值输入：`zuobiao`, `sudu`
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存bujin_qidong_juli(&BJDHC_,- BJDHC_.bujin_zuobiao`

### `tb6600_shez_zuobiao`

- 显示：指定 电机名 的绝对坐标设为 (掉电后可用储存坐标还原，默认归零)
- 值输入：`zuobiao`
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存BJDHC_.bujin_zuobiao =;//功能：设置绝对坐标`

### `tb6600_tingzhi`

- 显示：指定 电机名
- 下拉 `MODE` 取值：减速停止=0；立即停止=1
- 自动包含：#include "myLib/bujin_qudong.h"//声明库头文件 xdata bujin_HC BJDHC_
- 生成代码：`include_BUJIN_DIANJI#include "myLib/bujin_qudong.h"//声明库头文件defin_BJDHC_xdata bujin_HC BJDHC_= {0,1,10,0,0,0,0,0,0,0};//声明步进电机控制寄存器缓存bujin_tingzhi(&BJDHC_,);//功能：停止电机 0减速停 1立即停`

## OTTO机器人（id=841, v1.0.0, 适用: stc8）— 5 块

### `otto_calibration`

- 显示：伺服校准    左腿: 左脚: 右腿: 右脚:
- 值输入：`A`, `B`, `C`, `D`
- 自动包含：#include 
- 生成代码：`include_mylib_OTTO_YALIM5K#include"mylib/OTTO_YALIM5K.h"`

### `otto_excute`

- 显示：伺服运动    左腿: 左脚: 右腿: 右脚:
- 值输入：`A`, `B`, `C`, `D`
- 自动包含：#include 
- 生成代码：`include_mylib_OTTO_YALIM5K#include"mylib/OTTO_YALIM5K.h"`

### `otto_init`

- 显示：初始化OTTO机器人     左腿: 左脚: 右腿: 右脚:
- 值输入：`A`, `B`, `C`, `D`
- 自动包含：#include 
- 生成代码：`include_mylib_OTTO_YALIM5K#include"mylib/OTTO_YALIM5K.h"`

### `otto_run`

- 显示：机器人 一步
- 下拉 `dir` 取值：前进=0；后退=1；左转=2；右转=3
- 自动包含：#include 
- 生成代码：`include_mylib_OTTO_YALIM5K#include"mylib/OTTO_YALIM5K.h"`

### `otto_set_chassis`

- 显示：设置 底盘高度
- 值输入：`height`
- 自动包含：#include 
- 生成代码：`include_mylib_OTTO_YALIM5K#include"mylib/OTTO_YALIM5K.h"`

## hlw8110（id=885, v0.002, 适用: stc8）— 1 块

### `hlw8110`

- 显示：我的图块 获得这个数值绝对值
- 值输入：`PIN`
- 自动包含：#include "
- setup 注入：myLib
- 生成代码：`include_myLib_HLW8110_H#include "myLib/HLW8110_H"myLib{     return HLW8110_ReadReg_0x20); }myLib{     return HLW8110_ReadReg(0x20); }myLib{     return HLW8110_ReadReg(0x20); }`

## 6（id=907, v0.0.2, 适用: c51/stc12/stc15/stc8/stc16）— 1 块

### `xxx_init`

- 显示：xxx_初始化或输出
- 自动包含：#include " instance = mylib.myclass()
- 生成代码：`include_import mylib#include "import mylib"var_declare_instance = mylib_myclass_)instance = mylib.myclass()instance.init()`

## 我的chali（id=838, v0.0.1, 适用: stc8）— 1 块

### `chali`

- 显示：打开led

