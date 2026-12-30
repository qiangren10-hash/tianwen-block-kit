# GPIO - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F07-%E5%B8%B8%E7%94%A8%E5%A4%96%E8%AE%BE%E5%BA%93%2F01-GPIO

文档 

# GPIO

 更新于 2026-04-03 · 文档路径 esp32c3/02-天问ESP32C3-Pro/07-常用外设库/01-GPIO

### 注意事项: 
 引脚21和20分别是Pro经典款（带TTL串口转USB的版本）串口交互（REPL）的TX和RX。 
 引脚19和18分别是mini款（USB直连）USB的D+和D-，引脚19和18在使用mini款时会被USB占用，应避免使用。 
 部分引脚的pull值可以设置为 Pin.PULL_HOLD 以降低深度睡眠时候的功耗。 
 引脚对象用于控制I / O引脚（也称为GPIO - 通用输入/输出）。引脚对象通常与可以驱动输出电压和读取输入电压的物理引脚相关联。 引脚类具有设置引脚模式（IN，OUT等）的方法以及获取和设置数字逻辑电平的方法。有关引脚的模拟控制, 请参阅 ADC 类. 
 通过使用明确指定某个I / O引脚的标识符来构造引脚对象。允许的标识符形式和标识符映射到的物理引脚是特定于端口的。 标识符的可能性是整数，字符串或具有端口和引脚号的元组。 

## 一、 设置引脚初始化 

### (一) 推挽输出 
 
 from board import *
BoardPin(pin，mode, drive) 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 mode : （引脚模式）PinMode.OUT 
 drive ：Pin.DRIVE_0( 5mA )、Pin.DRIVE_1( 10mA )、Pin.DRIVE_2( 20mA )、Pin.DRIVE_3( 40mA ) 

### (二) 开漏输出 
 
 from board import *
BoardPin(pin, mode, pull) 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 mode : （引脚模式）PinMode.OUT_DRAIN 
 pull ：None（ 无上下拉） 、Pin.PULL_DOWN（ 下拉） 、Pin.PULL_UP（ 上拉） 

### (三) 输入模式 
 
 from board import *
BoardPin(pin, mode, pull) 
 参数： 
 pin ： 0~10、11~13(合宙)、18~21 
 mode : （引脚模式）PinMode.IN 
 pull ：None（ 无上下拉） 、Pin.PULL_DOWN（ 下拉） 、Pin.PULL_UP（ 上拉） 
 
### (四) PWM模式 
 
 本图形块同 设置引脚功能为 PWM 模式 

### (五) 模拟输入模式 
 
 本图形块同 设置引脚功能为 ADC 模式 

## 二、 设置引脚电平 

## 
 from board import *
BoardPin.write_digital(value) 
 参数： 
 value : 1（高电平）、0（低电平） 
 
### 注意事项: 
 此图形块使用时需先进行对应的初始化操作 
 
### 示例1-设备板载LED灯闪烁： 
 
 from board import *
import time

IO07 = BoardPin(7, PinMode.OUT, drive=Pin.DRIVE_2)

while True:
 IO07.write_digital(1)
 time.sleep(1)
 IO07.write_digital(0)
 time.sleep(1) 

## 三、 获取引脚电平 
 
 from board import *
BoardPin.read_digital() 
 返回值: 
 1（高电平）、0（低电平） 
 
### 注意事项: 
 此图形块使用时需先进行对应的初始化操作 
 
### 示例1： 读取板载BOOT按键打印 
 
 from board import *
import time

IO09 = BoardPin(9, PinMode.IN, pull=None)
while True:
 print(IO09.read_digital())
 try:
 oled.fill(0)
 oled.DispChar(str(IO09.read_digital()), 0, 0, 1)
 oled.show()
 except Exception as e:
 pass
 time.sleep_ms(200) 

## 四、 设置引脚电平翻转 
 
 from board import *
BoardPin.toggle() 

### 注意事项: 
 此图形块使用时需先进行对应的初始化操作 
 
### 示例1：板载BOOT按键控制板载灯 
 
 from board import *
import time

IO07 = BoardPin(7, PinMode.OUT, drive=Pin.DRIVE_2)
IO09 = BoardPin(9, PinMode.IN, pull=None)
while True:
 if IO09.read_digital() == 0:
 time.sleep_ms(10)
 if IO09.read_digital() == 0:
 while IO09.read_digital() == 0:
 pass
 IO07.toggle() 

## 五、 初始化引脚 
 
 from board import *
BoardPin.irq(trigger=Pin.IRQ_RISING, handler=None) 
 参数： 
 trigger : Pin.IRQ_FALLING（下降沿）、Pin.IRQ_RISING（上升沿）、Pin.IRQ_FALLING|Pin.IRQ_RISING（双边沿）、Pin.WAKE_LOW（低电平）、Pin.WAKE_HIGH（高电平） 
 handler : on_pin_falling（下降沿）、on_pin_rising（上升沿）、on_pin_on_change（双边沿）、on_pin_low_level（低电平）、on_pin_high_level（高电平） 
 
### 注意事项: 
 使用时需要先进行引脚的初始化为输入模式。 
 
## 六、 判断引脚电平执行 
 
 from board import *
def handler(_):
 pass 
 参数： 
 handler : on_pin_falling（下降沿）、on_pin_rising（上升沿）、on_pin_on_change（双边沿）、on_pin_low_level（低电平）、on_pin_high_level（高电平） 
 
### 注意事项: 
 使用时需要先进行引脚的初始化为输入模式，再进行初始化设置引脚为电平中断 
 
### 示例1：板载BOOT按键控制板载灯 
 
 from board import *
import time

def on_pin09_falling(_):
 global e, V, adc
 time.sleep_ms(10)
 if IO09.read_digital() == 0:
 IO07.toggle()

IO07 = BoardPin(7, PinMode.OUT, drive=Pin.DRIVE_2)
IO09 = BoardPin(9, PinMode.IN, pull=None)
IO09.irq(trigger=Pin.IRQ_FALLING, handler=on_pin09_falling)

## 七、 测量给定引脚上的脉冲持续时间（以微秒为单位） 
 
 引脚参数：IO00~IO10、IO11(合宙)、IO12(合宙)、IO13(合宙) 、IO18~IO21 
 脉冲参数：高脉冲、低脉冲 
 from board import *
import machine
machine.time_pulse_us(pin, pulse_level, timeout_us) 
 参数： 
 pin : 0~10、11~13(合宙)、18~21 
 pulse_level : 1（高脉冲）、0（低脉冲） 
 timeout_us : （超时时间） 默认值为 1000000 微秒（即 1 秒）最大 2147483647 微秒 
 返回值： 
 该命令的返回值为一个整数，表示脉冲的宽度。如果超过了超时时间仍未检测到脉冲，则返回-2；如果引脚不支持脉冲宽度测量，则返回-1。 
 
### 注意事项: 
 此图形块使用时需先进行对应的初始化操作 
 
### 示例1：读取引脚脉冲时间 
 
 from board import *
import machine
import time

IO09 = BoardPin(9, PinMode.IN, pull=None)
while True:
 print(machine.time_pulse_us(Pin(9), 0, 1000000))
 time.sleep(1)

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 固件更新说明 
 下一篇 ADC
