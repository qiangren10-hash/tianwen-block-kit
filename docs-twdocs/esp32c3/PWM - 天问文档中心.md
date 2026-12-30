# PWM - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F07-%E5%B8%B8%E7%94%A8%E5%A4%96%E8%AE%BE%E5%BA%93%2F05-PWM

文档 

# PWM

 更新于 2024-12-25 · 文档路径 esp32c3/02-天问ESP32C3-Pro/07-常用外设库/05-PWM

# PWM (脉宽调制) 
 There’s a higher-level abstraction machine.Signal which can be used to invert a pin. Useful for illuminating active-low LEDs using on() or value(1) . 
 PWM 能在所有可输出引脚上实现。基频的范围可以从 40Hz 到 40MHz 但需要权衡: 随着基频的 增加 占空分辨率 下降 . 详情请参阅： LED Control . 现在占空比范围为 0-1023 

## 一、 设置引脚功能为 PWM 模式 
 
 from board import *
BoardPin(pin, PinMode.PWM, freq, duty) 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 freq ：设置频率，范围 5Hz-40MHz 
 duty ：设置占空比，范围 0-1023 
 
## 二、 设置引脚占空比 
 
 from board import *
BoardPin.write_analog(duty) 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 duty ：设置占空比，范围 0-1023 
 
### 示例1：PWM控制LED呼吸灯效果 
 
 from board import *
import time

IO07 = BoardPin(7, PinMode.PWM, freq=1000, duty=1023)
while True:
 for i in range(1, 1000, 1):
 IO07.write_analog(duty=i)
 time.sleep_ms(1)
 for i in range(1000, 1, -1):
 IO07.write_analog(duty=i)
 time.sleep_ms(1) 

## 三、 设置引脚频率 
 
 from board import *

BoardPin.write_analog(freq) 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 freq ：设置频率，范围 5Hz-40MHz 
 
## 四、 设置引脚频率和占空比 
 
 from board import *

BoardPin.write_analog(freq, duty) 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 freq ：设置频率，范围 5Hz-40MHz 
 duty ：设置占空比，范围 0-1023 

### 示例1：多路PWM输出控制 
 
 from board import *

IO00 = BoardPin(0, PinMode.PWM, freq=1000, duty=100)
IO01 = BoardPin(1, PinMode.PWM, freq=2000, duty=100)
IO02 = BoardPin(2, PinMode.PWM, freq=3000, duty=100)
IO03 = BoardPin(3, PinMode.PWM, freq=4000, duty=256)
IO04 = BoardPin(4, PinMode.PWM, freq=4000, duty=512)
IO05 = BoardPin(5, PinMode.PWM, freq=4000, duty=768) 

## 五、 设置引脚 PWM 对象销毁 
 
 from board import *

BoardPin.pwm.deinit() 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 
### 示例1：BOOT按键控制PWM呼吸灯停止 
 
 from board import *
import time

def on_pin09_falling(_):
 global i
 IO07.pwm.deinit()

IO09 = BoardPin(9, PinMode.IN, pull=None)
IO09.irq(trigger=Pin.IRQ_FALLING, handler=on_pin09_falling)
IO07 = BoardPin(7, PinMode.PWM, freq=1000, duty=1023)
while True:
 for i in range(1, 1000, 1):
 IO07.write_analog(duty=i)
 time.sleep_ms(1)
 for i in range(1000, 1, -1):
 IO07.write_analog(duty=i)
 time.sleep_ms(1) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 定时器 
 下一篇 板载OLED
