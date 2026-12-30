# Ultrasonic-好搭超声波传感器 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F11-Ultrasonic-%E5%A5%BD%E6%90%AD%E8%B6%85%E5%A3%B0%E6%B3%A2%E4%BC%A0%E6%84%9F%E5%99%A8

文档 

# Ultrasonic-好搭超声波传感器

 更新于 2025-01-15 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/11-Ultrasonic-好搭超声波传感器

 UTBlock超声波模块有效探测距离范围为4-400cm，一个发射探头，一个接收探头。发射和接收采用同一个引脚。当你提供一个10uS以上脉冲触发信号，该模块内部将发出8个40khz周期电平并检测回波，一旦检测到有回波信号则输出回响信号。 回响信号的脉冲宽度与所测的距离成正比。由此通过发射信号到回响信号的时间间隔可以计算得到距离。建议测量周期为60ms以上，以防发射信号对回响信号的影响。 

# 一、 读取三线超声波传感器 
 
 Ultrasonic.Ultrasonic(pin_c) 
 参数 
 pin_c：引脚值(0-13, 18-21)。 
 使用示例 
 
 import Ultrasonic
import time

while True:
 distance = Ultrasonic.Ultrasonic(0)
 print(str('距离：') + str(distance))
 time.sleep_ms(500) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 NTC-热敏电阻 
 下一篇 WS2812 - RGB
