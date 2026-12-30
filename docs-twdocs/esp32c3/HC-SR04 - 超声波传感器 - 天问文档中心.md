# HC-SR04 - 超声波传感器 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F19-HC-SR04---%E8%B6%85%E5%A3%B0%E6%B3%A2%E4%BC%A0%E6%84%9F%E5%99%A8

文档 

# HC-SR04 - 超声波传感器

 更新于 2024-12-31 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/19-HC-SR04---超声波传感器

 HC-SR04 超声波测距模块可提供 2cm-400cm 的非接触式距离感测功能， 测距精度可达高到 3mm；模块包括超声波发射器、接收器与控制电路。 
 工作基本原理： 
 (1)采用 IO 口 TRIG 触发测距，给最少 10us 的高电平信呈。 
 (2)模块自动发送 8 个 40khz 的方波，自动检测是否有信号返回； 
 (3)有信号返回， 通过 IO 口 ECHO 输出一个高电平， 高电平持续的时间就是超波从发射到返回的时间。 测试距离=(高电平时间*声速(340M/S))/2; 
 电气参数： 
 
 超声波时序图： 

## 一、HCSR04初始化 
 
 # 类
class HCSR04(trigger_pin, echo_pin, echo_timeout_us=500*2*30) 
 参数 
 trigger_pin ：输出引脚，用于发送超声波脉冲。当向 trigger_pin 发送一个高电平脉冲时，超声波传感器会发射超声波，并等待接收回波。 
 echo_pin ：输入引脚，用于测量距离。当超声波传感器接收到回波时，它会在这个引脚上产生一个高电平脉冲，脉冲的宽度与物体到传感器的距离成正比。 
 echo_timeout_us ：超时时间，以微秒为单位，用于监听回波引脚。默认情况下，这个超时时间基于传感器的极限范围（例如，4米）。 

## 二、HCSR04测量距离 
 
 #方法
HCSR04.distance_mm() 
 参数 
 无 
 返回值 
 返回以毫米 (mm) 为单位的距离值。 

 #方法
HCSR04.distance_cm() 
 参数 
 无 
 返回值 
 返回以厘米 (cm) 为单位的距离值。 

### 使用示例 
 
 from hcsr04 import HCSR04
from board import *
from board import *
import time

hcsr04 = HCSR04(trigger_pin=Pin(1), echo_pin=Pin(0))

#四线超声波测距
while True:
 #默认单位mm,可选mm/cm
 distance = hcsr04.distance_mm()
 try:
 oled.fill(0)
 oled.DispChar(str((str('距离：') + str(distance))), 0, 0, 1)
 oled.show()
 except:
 pass
 print(str('距离：') + str(distance))
 time.sleep_ms(500) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 DHTxx - 温湿度传感器 
 下一篇 MQTT - 物联网通用协议
