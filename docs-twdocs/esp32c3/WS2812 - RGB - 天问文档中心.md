# WS2812 - RGB - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F12-WS2812---RGB

文档 

# WS2812 - RGB

 更新于 2025-01-20 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/12-WS2812---RGB

 ws2812是一种智能控制的LED光源，它将控制电路和RGB(红绿蓝)LED集成在一个封装中。每个ws2812组件可以被视为一个独立的像素点，能够通过数字信号单独控制其颜色和亮度。 
 资料 
 PDF 📎ws2812产品手册.pdf 点击下载 · PDF 文件 ↓ 

# 一、 初始化 
 
 from machine import Pin
import neopixel

ws2812 = neopixel.NeoPixel(pin, n, bpp=3, timing=1) 
 参数p 
 pin ： 输出引脚 
 n ： LED灯的个数 
 bpp ： 
 3:默认为3元组RGB 
 timing ： 等于0,为400KHz速率；等于1，为800KHz速率 
 
# 二、 设置RGB单个灯的颜色 

 ws2812[0] = (255, 0, 0) 
 使用示例 
 
 from machine import Pin
import neopixel

ws2812 = neopixel.NeoPixel(Pin(0), n=16, bpp=3, timing=1)
ws2812[0] = (255, 0, 0)
ws2812.write() 

# 三、 设置所有RGB灯的颜色 

 ws2812.fill( (255, 0, 0) ) 
 使用示例 
 
 from machine import Pin
import neopixel

ws2812 = neopixel.NeoPixel(Pin(0), n=16, bpp=3, timing=1)
ws2812.fill( (255, 0, 0) )
ws2812.write() 

# 四、 显示生效 
 
 ws2812.write() 

# 五、 关闭RGB 
 
 ws2812.fill( (0, 0, 0) )
ws2812.write() 
 使用示例 
 
 from machine import Pin
import neopixel

ws2812 = neopixel.NeoPixel(Pin(0), n=4, bpp=3, timing=1)
ws2812.fill( (0, 0, 0) )
ws2812.write() 

# 六、 彩灯灯效 
 
 def make_rainbow(_neopixel, _num, _bright, _offset):
 _rgb = ((255,0,0), (255,127,0), (255,255,0), (0,255,0), (0,255,255), (0,0,255), (136,0,255), (255,0,0))
 for i in range(_num):
 t = 7 * i / _num
 t0 = int(t)
 r = round((_rgb[t0][0] + (t-t0)*(_rgb[t0+1][0]-_rgb[t0][0]))*_bright)>>8
 g = round((_rgb[t0][1] + (t-t0)*(_rgb[t0+1][1]-_rgb[t0][1]))*_bright)>>8
 b = round((_rgb[t0][2] + (t-t0)*(_rgb[t0+1][2]-_rgb[t0][2]))*_bright)>>8
 _neopixel[(i + _offset) % _num] = (r, g, b)

make_rainbow(ws2812, 3, 50, 0) 

 使用示例 
 
 from machine import Pin
import neopixel
import time

def make_rainbow(_neopixel, _num, _bright, _offset):
 _rgb = ((255,0,0), (255,127,0), (255,255,0), (0,255,0), (0,255,255), (0,0,255), (136,0,255), (255,0,0))
 for i in range(_num):
 t = 7 * i / _num
 t0 = int(t)
 r = round((_rgb[t0][0] + (t-t0)*(_rgb[t0+1][0]-_rgb[t0][0]))*_bright)>>8
 g = round((_rgb[t0][1] + (t-t0)*(_rgb[t0+1][1]-_rgb[t0][1]))*_bright)>>8
 b = round((_rgb[t0][2] + (t-t0)*(_rgb[t0+1][2]-_rgb[t0][2]))*_bright)>>8
 _neopixel[(i + _offset) % _num] = (r, g, b)

ws2812 = neopixel.NeoPixel(Pin(0), n=16, bpp=3, timing=1)
i = 0
while True:
 make_rainbow(ws2812, 16, 100, i)
 ws2812.write()
 i = i + 1
 if i == 16:
 i = 0
 time.sleep(1) 
 实际显示效果如下 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 Ultrasonic-好搭超声波传感器 
 下一篇 Servo - 舵机
