# Servo - 舵机 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F13-Servo---%E8%88%B5%E6%9C%BA

文档 

# Servo - 舵机

 更新于 2025-01-16 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/13-Servo---舵机

 舵机（Servo）是一种能够接收控制系统指令，将电信号转换为机械运动的装置。它通常由直流电机、减速齿轮组、位置反馈装置和控制电路组成。舵机广泛应用于需要精确定位的地方，比如机器人技术、自动化设备、RC（遥控）模型（如飞机、汽车、船只）、以及各种工业应用。 
 舵机的工作原理如下： 
 当外部控制器发送PWM信号时，舵机的控制电路会解析该信号，并根据信号的占空比来决定电机的转动方向和速度。 
 PWM信号的占空比决定了舵机的旋转角度，通常占空比在0.5ms到2.5ms之间对应舵盘从0度到180度的旋转范围。 
 舵机内部有一个基准电路，产生周期为20ms、宽度为1.5ms的基准信号。这个基准信号与输入信号进行比较，差值通过控制电路放大后驱动电机转动，直到达到目标角度。 
 位置传感器实时监测舵机的实际角度，并反馈给控制电路，形成闭环控制系统，确保舵机能够精确地达到并保持在设定的角度位置。 

# 一.初始化 
 
 import time
from servo import Servo

servo0 = Servo(pin) 
 参数 
 pin : 舵机PWM控制信号引脚。(默认是180°的舵机,如果其他角度的舵机可以通过下面的初始化块修改配置) 
 
 import timepin
from servo import Servo

servo0 = Servo(pin,min_us=544.0,max_us=2400.0,min_deg=0.0,max_deg=180.0,freq=50) 
 参数 
 pin : 舵机PWM控制信号引脚 
 min_us : 最小脉冲宽度（微秒） 
 max_us : 最大脉冲宽度（微秒） 
 min_deg :舵机的 最小角度（度数） 
 max_deg :舵机的舵机 最大角度（度数） 
 freq : PWM 信号的频率，一般默认均是50HZ 
 
### 注意事项: 
 （初始化默认配置参数是对应SG90舵机。不同舵机脉冲宽度参数和角度范围会有所不一样,根据舵机型号自行设置。） 
 
# 二.设置舵机角度 
 
 servo0.write(angle) 
 参数 
 angle : 舵机角度 
 
### 注意事项: 
 由于舵机PWM周期为20ms,即响应时间为20ms。在编程时须注意两次写舵机角度间隔时间应至少大于20ms。 
 使用示例 
 程序效果： 舵机从0-180°之间来回摆动 
 
 import time
from servo import Servo

servo0 = Servo(0)

servo0.write(0)
while True:
 for i in range(0, 181, 1):
 servo0.write(i)
 time.sleep_ms(20)
 for i in range(180, -1, -1):
 servo0.write(i)
 time.sleep_ms(20)

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 WS2812 - RGB 
 下一篇 AHTx0 - 温湿度传感器
