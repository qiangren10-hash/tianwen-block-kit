# 板载OLED - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F07-%E5%B8%B8%E7%94%A8%E5%A4%96%E8%AE%BE%E5%BA%93%2F06-%E6%9D%BF%E8%BD%BDOLED

文档 

# 板载OLED

 更新于 2025-01-13 · 文档路径 esp32c3/02-天问ESP32C3-Pro/07-常用外设库/06-板载OLED

# 板载OLED 

## 一、 OLED初始化 
 
 from board import *

i2c = I2C(0, scl=Pin(6), sda=Pin(5), freq=400000)
oled = SSD1312_I2C(width=128, height=64, i2c=i2c, addr=0x3C) 
 参数： 
 width ：OLED宽度，根据实际修改 
 height ：OLED高度，根据实际修改 
 sda ：Pin( 0)~ Pin(1 0)、 Pin( 11)~ Pin( 13)(合宙)、 Pin( 18)~ Pin( 21) 
 scl ：Pin( 0)~ Pin(1 0)、 Pin( 11)~ Pin( 13)(合宙)、 Pin( 18)~ Pin( 21) 
 addr ：OLED地址，根据实际修改 
 驱动类型 ： SSD1312、SSD1306 

## 二、 OLED显示设置 
 
 from board import *

oled.fill(c) 
 参数： 
 c ：0（ 清空 ）、1（ 全亮 ） 
 
 from board import *

oled.invert(c) 
 参数： 
 c ：0（ 黑底 ）、1（ 白底 ） 
 
## 三、 OLED显示生效 
 
 from board import *

oled.show() 

### 注意事项: 
 在 显示模块后必须调用本图形块，否则无法显示。 
 
## 四、 OLED在第几行显示字符串 
 
 from board import *

oled.DispChar(str('s'), 0, y, mode=1) 
 参数： 
 s ： 需要显示的文本。 
 y ： 文本的Y轴起点坐标。0（1行）、16（2行）、32（3行）、48（4行） 
 mode ： 设置文本模式。1 普通模式,文本显示白色,背景为黑色。2 反转模式,文本显示黑色,背景为白色。3 透明模式,透明文本意味着文本被写在显示中已经可见的内容之上。4 XOR模式,如果背景是黑色的，效果与普通模式相同。如果背景为白色，则反转文本。 
 
## 五、 OLED清除第几行 
 
 from board import *

oled.fill_rect(0, y, 128, 16, 0) 
 参数： 
 y ： Y轴起点坐标。0（1行）、16（2行）、32（3行）、48（4行） 
 
## 六、 OLED在坐标显示字符串 
 
 from board import *

oled.DispChar(str('s'), x, y, mode=1) 
 参数： 
 s ： 需要显示的文本。 
 x ： 文本的X轴起点坐标。 
 y ： 文本的Y轴起点坐标。 
 mode ：1-4， 设置文本模式。1 普通模式,文本显示白色,背景为黑色。2 反转模式,文本显示黑色,背景为白色。3 透明模式,透明文本意味着文本被写在显示中已经可见的内容之上。4 XOR模式,如果背景是黑色的，效果与普通模式相同。如果背景为白色，则反转文本。 
 
### 示例1： 
 板载OLED基本显示 

## 七、 OLED在坐标描点 
 
 from board import *

oled.pixel(x, y, c) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 c ：描点颜色，1（ 亮 ）、0（ 暗 ） 
 
### 示例1： 
 
 from board import *

oled.fill(0)
oled.pixel(0, 0, 1)
oled.show() 

## 八、 OLED设置进度条 
 
 from board import *

myUI = UI(oled)

myUI.ProgressBar(x, y, w, h, c) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 w ： 进度条的宽度。根据屏幕大小修改 
 h ： 进度条的高度。根据屏幕大小修改 
 c ：0-100， 进度条的进度。 
 
### 示例1： 

 from board import *

myUI = UI(oled)

oled.fill(0)
myUI.ProgressBar(30, 30, 70, 8, 20)
oled.show() 

## 九、 OLED设置柱状条 
 
 from board import *

myUI = UI(oled)

myUI.stripBar(x, y, w, h, c, mode, 1) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 w ： 柱状条的宽度。根据屏幕大小修改 
 h ： 柱状条的高度。根据屏幕大小修改 
 c ：0-100， 柱状条的进度。 
 mode ： 0（垂直）、1（水平） 
 
### 示例1： 

 from board import *

myUI = UI(oled)

oled.fill(0)
myUI.stripBar(64, 20, 6, 30, 20, 0, 1)
oled.show() 

## 十、 OLED绘制、擦除线 
 
 from board import *

oled.vline(x, y, c, mode) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 c ： 线的长度。根据屏幕大小范围修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
 from board import *

oled.hline(x, y, c, mode) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 c ： 线的长度。根据屏幕大小范围修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
### 示例1： 

 from board import *

oled.fill(0)
oled.hline(0, 0, 20, 1)
oled.show() 

## 十一、 OLED绘制、擦除两个坐标点之间的线 
 
 from board import *

oled.line(x1, y1, x2, y2, mode) 
 参数： 
 x1 ：线 X轴起点坐标。 
 y1 ：线 Y轴起点坐标。 
 x2 ：线 X轴终点坐标。 
 y2 ：线 Y轴终点坐标。 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
### 示例1： 

 from board import *

oled.fill(0)
oled.line(0, 0, 50, 50, 1)
oled.show() 

## 十二、 OLED绘制、擦除矩形 
 
 from board import *

oled.rect(x, y, w, h, mode) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 w ： 矩形的宽度。根据屏幕大小修改 
 h ： 矩形的高度。根据屏幕大小修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
 from board import *

oled.fill_rect(x, y, w, h, mode) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 w ： 矩形的宽度。根据屏幕大小修改 
 h ： 矩形的高度。根据屏幕大小修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
### 示例1： 

 from board import *

oled.fill(0)
oled.rect(20, 20, 20, 15, 1)
oled.show() 

## 十三、 OLED绘制、擦除弧角边框 
 
 from board import *

oled.RoundRect(x, y, w, h, r, mode) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 w ： 弧角边框的宽度。根据屏幕大小修改 
 h ： 弧角边框的高度。根据屏幕大小修改 
 r ： 弧角的半径长度。根据屏幕大小范围修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
### 示例1： 

 from board import *

oled.fill(0)
oled.RoundRect(40, 20, 50, 30, 10, 1)
oled.show() 

## 十四、 OLED绘制、擦除圆 
 
 from board import *

oled.circle(x, y, r, mode) 
 参数： 
 x ： 圆的X轴圆心坐标。 
 y ：圆的 Y轴圆心坐标。 
 r ： 圆的半径长度。根据屏幕大小范围修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
 from board import *

oled.fill_circle(x, y, r, mode) 
 参数： 
 x ： 圆的X轴圆心坐标。 
 y ：圆的 Y轴圆心坐标。 
 r ： 圆的半径长度。根据屏幕大小范围修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
### 示例1： 

 from board import *

oled.fill(0)
oled.circle(64, 32, 15, 1)
oled.show() 

## 十五、 OLED绘制、擦除三角 
 
 from board import *

oled.triangle(x1, y1, x2, y2, x3, y3, mode) 
 参数： 
 x1 ： 三角形第一个点X轴起点坐标。 
 y1 ： 三角形第一个点Y轴起点坐标。 
 x2 ： 三角形第二个点X轴起点坐标。 
 y2 ： 三角形第二个点Y轴起点坐标。 
 x3 ： 三角形第三个点X轴起点坐标。 
 y3 ： 三角形第三个点Y轴起点坐标。 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
 from board import *

oled.fill_triangle(x1, y1, x2, y2, x3, y3, mode) 
 参数： 
 x1 ： 三角形第一个点X轴起点坐标。 
 y1 ： 三角形第一个点Y轴起点坐标。 
 x2 ： 三角形第二个点X轴起点坐标。 
 y2 ： 三角形第二个点Y轴起点坐标。 
 x3 ： 三角形第三个点X轴起点坐标。 
 y3 ： 三角形第三个点Y轴起点坐标。 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
### 示例1： 

 from board import *

oled.fill(0)
oled.fill_triangle(60, 20, 20, 20, 40, 40, 1)
oled.show() 

## 十六、 OLED绘制、擦除图像 
 
 from board import *

oled.Bitmap(x, y, bitmap, w, h, mode) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 bitmap ： 图案bitmap 的btyearray字节数组 
 w ： 图案宽度。根据屏幕大小范围修改 
 h ： 图案高度。根据屏幕大小范围修改 
 mode ： 1（ 绘制 ）、0（ 擦除 ） 
 
### 示例1： 

 from board import *

#需要对图片进行转换，可以使用画图工具，把图片转为128*64的单色BMP格式
#之后使用lmg2Lcd软件，按照：输出数据类型[C语言数组]、扫描模式[水平扫描]、输出灰度[单色]、宽高[128×64]
#进行取模，将保存的.C文件，去掉首位复制到列表中即可。
my_list = [0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X06,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X1E,0X79,0XFF,0X80,0X00,0X00,0X01,0X80,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X35,0XC0,0X20,0X60,0X00,0X00,0X06,0X40,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X4C,0X3F,0XFE,0X10,0X00,0X00,0X38,0XB0,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X0F,0X9B,0X80,0X01,0XCC,0X00,0X00,0X61,0XD8,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X79,0X30,0X3F,0X00,0X3B,0X00,0X00,0XC0,0X18,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0XEA,0X40,0XE1,0XFE,0XDE,0X80,0X01,0X80,0X1C,0X00, 0X00,0X00,0X00,0X00,0X00,0X03,0XB9,0X8F,0X00,0X00,0X03,0X40,0X06,0X00,0X06,0X00, 0X00,0X00,0X00,0X00,0X00,0X1C,0XCE,0X70,0X00,0X00,0X01,0XC0,0X1C,0X00,0X03,0X00, 0X00,0X00,0X00,0X00,0X00,0XE6,0X17,0X80,0X00,0X01,0XC0,0XF3,0XE0,0X00,0X01,0X80, 0X00,0X00,0X00,0X00,0X0F,0XF8,0X0E,0X00,0X00,0X16,0X30,0X3E,0X00,0X06,0X00,0XE0, 0X00,0X00,0X00,0X07,0XF7,0X81,0XE0,0X00,0X00,0X78,0X00,0X1F,0X80,0X39,0XC0,0X30, 0X00,0X00,0X00,0X0E,0X0C,0X0F,0X00,0X00,0X0F,0X80,0X06,0X03,0XF8,0X40,0X3D,0XE4, 0X00,0X00,0X00,0X00,0X04,0XB8,0X02,0X03,0XF8,0X00,0X03,0X80,0X3F,0X80,0X07,0XF0, 0X00,0X00,0X00,0X18,0X05,0XC0,0X0F,0XFE,0X00,0X00,0X00,0XE0,0X00,0X7E,0XEC,0X00, 0X00,0X00,0X01,0XF0,0X7E,0X00,0X0C,0X04,0X00,0X00,0X00,0X30,0X00,0X03,0XF3,0XC0, 0X00,0X06,0X23,0X87,0XE2,0X00,0X3C,0X0C,0X00,0X00,0X00,0X0E,0X00,0X1C,0X0F,0X00, 0X00,0X07,0X7F,0XF9,0XAF,0X07,0XDC,0XBF,0X80,0X00,0X00,0X03,0XE0,0X3E,0X07,0X80, 0X03,0X07,0X80,0X07,0XFF,0XF8,0X3F,0X09,0XC0,0X00,0X00,0X07,0X7F,0XEF,0XFF,0XF8, 0X03,0XBF,0XE3,0X9C,0XE0,0X7F,0XE2,0X00,0X00,0X00,0X00,0XFD,0XFE,0X70,0X00,0X40, 0X07,0X9F,0XEF,0XBF,0XF2,0X06,0X07,0X40,0X00,0XA0,0XC0,0XC6,0X03,0X80,0X00,0XC0, 0X1F,0XE8,0X2F,0XF0,0X00,0X00,0X04,0X00,0X03,0XF3,0X71,0XFF,0XA6,0X00,0X81,0XE0, 0X00,0X00,0XA0,0X00,0X00,0X00,0X00,0X1E,0X37,0XFF,0XFF,0XBF,0XFF,0XC1,0XE2,0XFC, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X80,0XA0,0X00,0X00,0X08,0X07,0XFF,0XB4, 0X00,0X00,0X00,0X18,0X80,0X00,0X00,0X00,0X00,0X00,0X00,0X01,0X83,0X80,0X00,0X00, 0X00,0X00,0X00,0X00,0X78,0X60,0X00,0X00,0X00,0X00,0X00,0X00,0X3C,0X3E,0X18,0X00, 0X00,0X00,0X00,0X00,0X3F,0X0F,0X00,0X00,0X00,0X00,0X00,0X0F,0XC0,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X1F,0XE8,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X3F,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X07,0XFC,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X03,0XFD,0X80,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X40,0X07,0X9F,0X67,0X7F, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X81,0X61,0XF8,0XF0,0X00,0X00, 0X03,0XF7,0XF0,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X69,0XEF,0XC7,0X00,0X00,0X04, 0X0C,0X00,0X1C,0X00,0X00,0X00,0X00,0X00,0X00,0X0F,0XFD,0XF8,0XFF,0X80,0X00,0X78, 0X30,0X00,0X07,0X00,0X00,0X00,0X00,0X1F,0XFD,0X01,0XF7,0X8F,0XC1,0XA0,0X0E,0X90, 0X78,0X00,0X00,0XFA,0X00,0X00,0X00,0X00,0X1F,0XFF,0X3F,0XFF,0XFF,0XFF,0XFF,0XF0, 0X00,0X00,0X00,0X03,0X00,0X00,0X00,0X00,0X00,0X00,0XE0,0X00,0X0F,0XF9,0XF8,0X20, 0X00,0X00,0X00,0X01,0XC0,0X00,0X00,0X00,0X00,0X3E,0X1F,0XF0,0X0F,0X9F,0XFF,0XFF, 0X00,0X00,0X10,0X00,0X30,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X60,0X00, 0X00,0X01,0X3E,0X00,0X0E,0XFF,0X40,0X00,0X00,0X00,0X00,0X00,0X1F,0XFF,0X08,0X00, 0X60,0X01,0X6E,0X00,0X13,0XFE,0XC0,0X3F,0XFF,0XC0,0X00,0X07,0XFF,0XFE,0X00,0X00, 0X18,0X31,0X7F,0XE0,0X0C,0X03,0XF9,0XC0,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0XC6,0X0F,0XFF,0XB9,0X03,0XF9,0X3E,0X00,0X00,0X00,0X00,0X00,0X00,0X7F,0XFF,0XFF, 0XF1,0XFF,0XF0,0X0C,0XE7,0X59,0X7C,0X00,0X07,0XDF,0XC0,0X00,0X00,0X00,0X00,0X00, 0XFF,0XFE,0X7C,0X07,0XF8,0X1B,0XFF,0XDF,0XFF,0XF8,0X00,0X07,0XFF,0XF8,0X00,0X00, 0XFF,0XBC,0X00,0X03,0XFF,0X8F,0XF9,0XFC,0X00,0X00,0X00,0X00,0X00,0X07,0XF0,0X00, 0X07,0XC0,0X00,0X00,0X70,0XFE,0X07,0X86,0X00,0X07,0XC0,0X00,0X00,0X00,0X00,0X00, 0X01,0X00,0X00,0X00,0X00,0X00,0X00,0XFF,0XC1,0XFE,0X3F,0XFE,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X3E,0X01,0XFF,0X80,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X03,0XFF,0XF0,0X00,0X01,0XFF,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X78,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X3F,0XFF,0XFF,0XFE, 0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,0X00,]
oled.fill(0)
oled.Bitmap(0, 0, bytearray(my_list), 128, 64, 1)
oled.show() 

## 十七、 获取内置/自定义图像 

 from board import *

image_picture = Image()

image_picture.load('c', mode) 
 参数： 
 c ： 指定位置的图像名称，支持.pbm和.bmp格式单色图像文件 
 mode ： 0（ 普通 ）、1（ 反转 ） 
 返回值： 
 获取指定路径的图像文件数据，返回一个元组对象。 
 
## 十八、 在坐标显示图像 
 
 from board import *

image_picture = Image()

oled.blit(image_picture.load('c', mode), x, y) 
 参数： 
 x ： 图像的X轴起点坐标。 
 y ： 图像的Y轴起点坐标。 
 c ： 指定位置的图像名称。 
 mode ： 0（ 普通 ）、1（ 反转 ） 
 
### 示例1： 
 
 from board import *
import time

image_picture = Image()

while True:
 oled.fill(0)
 oled.blit(image_picture.load('face/2.pbm', 0), 32, 0)
 oled.show()
 time.sleep(1)
 oled.fill(0)
 oled.blit(image_picture.load('face/1.pbm', 0), 32, 0)
 oled.show()
 time.sleep(1) 

## 十九、 显示内置图像 
 
 from board import *
import framebuf

image_picture = Image()

oled.blit(framebuf.FrameBuffer(image_picture.load('c', mode), w, h, framebuf.MONO_HLSB), x, y) 
 参数： 
 x ： 图像的X轴起点坐标。 
 y ： 图像的Y轴起点坐标。 
 w ： 图案宽度。根据屏幕大小范围修改 
 h ： 图案高度。根据屏幕大小范围修改 
 c ： 指定位置的图像名称，支持.pbm和.bmp格式单色图像文件 
 mode ： 0（ 普通 ）、1（ 反转 ） 
 
### 示例1： 

 from board import *
import framebuf

image_picture = Image()

#本案例可以显示自定义图案，需要对图片进行转换，可以使用画图工具，把图片转为128*64的单色BMP格式
#之后点击右上角“文件管理”，导入处理过的BMP格式图片，最后在下方所示块中，修改为图片名称即可。
while True:
 oled.fill(0)
 #在下方块中修改为自定义图片的位置和名称。详细步骤可查看编程手册
 oled.blit(framebuf.FrameBuffer(image_picture.load('1.bmp', 0), 128, 64, framebuf.MONO_HLSB), 0, 0)
 oled.show() 

## 二十、 仿数码管显示时间 

 from board import *
import framebuf
import font.digiface_11

def display_font(_font, _str, _x, _y, _wrap, _z=0):
 _start = _x
 for _c in _str:
 _d = _font.get_ch(_c)
 if _wrap and _x > 128 - _d[2]: _x = _start; _y += _d[1]
 if _c == '1' and _z > 0: oled.fill_rect(_x, _y, _d[2], _d[1], 0)
 oled.blit(framebuf.FrameBuffer(bytearray(_d[0]), _d[2], _d[1],
 framebuf.MONO_HLSB), (_x+int(_d[2]/_z)) if _c=='1' and _z>0 else _x, _y)
 _x += _d[2]

display_font(font, str('s'), x, y, c, 2) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 c ：False（不 换行 ）、True（ 自动换行）,当显示字符串超出显示屏宽度可自动换行。 
 s ：显示时间，根据时钟格式如12:34 
 font ：显示时间的字体。内置部分字体可自行选择。 
 
### 示例1： 

 from machine import RTC
from board import *
import framebuf
import font.digiface_30
import time

rtc = RTC()
def display_font(_font, _str, _x, _y, _wrap, _z=0):
 _start = _x
 for _c in _str:
 _d = _font.get_ch(_c)
 if _wrap and _x > 128 - _d[2]: _x = _start; _y += _d[1]
 if _c == '1' and _z > 0: oled.fill_rect(_x, _y, _d[2], _d[1], 0)
 oled.blit(framebuf.FrameBuffer(bytearray(_d[0]), _d[2], _d[1],
 framebuf.MONO_HLSB), (_x+int(_d[2]/_z)) if _c=='1' and _z>0 else _x, _y)
 _x += _d[2]

#注意：RTC星期根据日期自动计算，其中数字 “0” 为星期一，以此类推数字 “6” 为星期天
rtc.datetime((2024, 11, 29, 0, 12, 0, 0, 0))
while True:
 oled.fill(0)
 display_font(font.digiface_30, str((''.join([str(x) for x in [(rtc.datetime()[4]) // 10, (rtc.datetime()[4]) % 10, ':', (rtc.datetime()[5]) // 10, (rtc.datetime()[5]) % 10, ':', (rtc.datetime()[6]) // 10, (rtc.datetime()[6]) % 10]]))), 0, 16, False, 2)
 oled.show()
 time.sleep(1) 

## 二十一、 OLED绘制二维码 
 
 尺寸参数：58*58、29*29 
 from board import *

myUI = UI(oled)

myUI.qr_code(str, x, y, scale=2) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 scale ： 放大倍数:可以为1（ 29*29 ）,2（ 58*58 ）。 
 str ： 二维码数据,类型字符串， 最大长度为53个字节数据（在UTF-8编码中，英文字符占一个字节，中文字符一般占3个字符，有个别会占用4个字节）。 
 
### 示例1： 

 from board import *

myUI = UI(oled)

oled.fill(0)
myUI.qr_code(str('http://www.twen51.com'), 0, 0, scale=2)
oled.show() 

## 二十二、 初始化时钟 
 
 from board import *

my_clock = Clock(oled, x, y, r) 
 参数： 
 x ： X轴起点坐标。 
 y ： Y轴起点坐标。 
 r ： 钟表半径 
 
## 二十三、 时钟读取时间 
 
 获取本地时间并设置模拟钟表时间 
 from board import *

my_clock.settime() 

## 二十四、 绘制、清除时钟 
 
 from board import *

my_clock.drawClock() 
 
 from board import *

my_clock.clear() 

### 示例1： 

 from machine import RTC
from board import *

rtc = RTC()

my_clock = Clock(oled, 64, 32, 30)

rtc.datetime((2024, 11, 28, 0, 18, 29, 0, 0))
while True:
 oled.fill(0)
 my_clock.settime()
 my_clock.drawClock()
 oled.show() 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 PWM 
 下一篇 Wi-Fi
