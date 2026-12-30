# ADC - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F07-%E5%B8%B8%E7%94%A8%E5%A4%96%E8%AE%BE%E5%BA%93%2F02-ADC

文档 

# ADC

 更新于 2025-02-06 · 文档路径 esp32c3/02-天问ESP32C3-Pro/07-常用外设库/02-ADC

 ADC功能在ESP32-C3引脚0-4上可用(ADC1的5个输入通道)。电压范围约为100mV-ADC内部参考电压。内部ADC参考电压通常为1.1V，ADC在接近参考电压（尤其是在较高衰减时）时线性较小，最小测量电压约为100mV，电压等于或低于此值将读取为0。如果需要增加测量范围，需要配置衰减器。衰减可配置为0dB、2.5dB、6dB和12dB。请注意，默认配置是12dB，也就是ADC引脚上的输入电压高于3.0v的值都将读为4095。 
 ESP32-C3 特定的 ADC 类电压近似范围说明: 
 0dB: 100mV - 750mV。（实际测量约800mV达到最大量程4095） 
 2.5dB: 100mV - 1050mV。（实际测量约1150mV达到最大量程4095） 
 6dB: 150mV - 1300mV。（实际测量约1500mV达到最大量程4095） 
 12dB: 150mV - 2500mV。（实际测量约2900mV达到最大量程4095） 
 Warning 
 ESP32-C3芯片的最大允许输入电压是3.6V, 因此输入接近3.6V的电压可能会导致IC烧坏！ 

# 一、 设置引脚功能为 ADC 模式 
 
 from board import *
BoardPin(pin, PinMode.ANALOG) 
 参数： 
 pin ： 0~4（ADC1_0~ADC1_4） 
 
### 注意事项: 
 ESP32C3共5个ADC通道。 
 设置ADC功能后请勿设置其他功能，否则ADC功能会失效。 
 
# 二、 读取引脚模拟值 
 
 from board import *

BoardPin.read_analog() 
 返回值: 
 引脚的模拟值（0-4095） 
 
### 注意事项: 
 此图形块使用时需先进行对应的初始化操作 
 当对应引脚无接入时，模拟值会不确定跳变。 
 
# 三、 读取引脚电压值 
 
 from board import *

BoardPin.read_voltage() 
 返回值: 
 引脚电压值单位为uV 
 
### 注意事项: 
 此图形块使用时需先进行对应的初始化操作 
 注意读取引脚电压单位，方便观看可进行取小数操作、 
 
### 示例1：ADC的模拟量读入 
 
 from board import *
import time

#ADC功能在ESP32-C3引脚0-4上可用(ADC1的5个输入通道)
#注意！！ADC引脚上的输入电压必须介于0.0v和3v之间（任何高于3v的值都将读为4095）
adc = 0
V = 0
IO00 = BoardPin(0, PinMode.ANALOG)
while True:
 adc = IO00.read_analog()
 print(adc)
 V = '%.2f' % (IO00.read_voltage() / 1000000)
 print(V)
 try:
 oled.fill(0)
 oled.DispChar(str('ADC值为：'), 0, 0, 1)
 oled.DispChar(str(adc), 60, 0, 1)
 oled.DispChar(str('电压值为：'), 0, 16, 1)
 oled.DispChar(str(V), 60, 16, 1)
 oled.show()
 except Exception as e:
 pass
 time.sleep(1)

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 GPIO 
 下一篇 串口
