# RMT_NEC_433 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F01-RMT_NEC_433

文档 

# RMT_NEC_433

 更新于 2025-03-07 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/01-RMT_NEC_433

 RMT（红外收发器）是一个红外发送和接收控制器，支持多种红外协议。RMT 模块可以实现将模块内置 RAM 中 的脉冲编码转换为信号输出，或将模块的输入信号转换为脉冲编码存入 RAM 中。此外，RMT 模块可以选择是否 对输出信号进行载波调制，也可以选择是否对输入信号进行解调和去噪处理。 
 RMT 共有四个通道，可独立用于信号发送或接收，编码为 0 ~ 3。0 ~ 1 通道专门用于信号发送；2 ~ 3 通道专 门用于信号接收，发送通道和接收通道分别有一组功能相同的寄存器。 
 micropython中用户可自由配置发送通道0，通道1用作bitstream，因此同一时刻只能有一个引脚可输出RMT功能。 

# 一.NEC初始化 
 
 from machine import Pin
from RMT import RMT_NEC

rmt_nec = RMT_NEC(tx_pin=Pin(0),channel=0, clock_div=80, idle_level=0) 
 参数 
 tx_pin ： 发送引脚 
 channel ： RMT发送通道，这里仅能写0 
 clock_div :时钟分频系数。RMT时钟为80MHz，80分频时分辨率为1MHz 
 idle_level :空闲电平 
 
# 二.NEC发送数据 
 from machine import Pin
from RMT import RMT_NEC

rmt_nec.send(address=0x1221,command=0x4554) 
 参数 
 address ： 发送地址，16位地址((8位地址<<8)|8位地址反码) 或者((8位低地址)|8位高地址) 
 command ： 发送数据，16位数据((8位命令<<8)|8位命令反码) 
 为了更加灵活使用RMT发送NEC码即将地址以及命令全部开放，用户可以设置发送的是NEC或者Extended NEC码。 
 NEC/扩展NEC编码说明: 

# 三.RMT_1527 初始化 
 1527编码说明: 
 
 如上图，包含一个同步头，20位地址码，4位开关码 
 同步头高电平和低电平脉宽比为1:31； 
 数据1高电平和低电平脉宽比为3:1； 
 数据0高电平和低电平脉宽比为1:3； 
 4LCK脉宽范围300-500us之间，常用的有350us，公牛面板为400us。 

 无线信号容易受到扰乱，尤其第一帧，所以数据至少需要连续发送3次以上。 
 库里默认为重复发送10次，如需修改请在RMT.py文件中修改setRepeatTransmit(10) #默认重复发送10次 

 from machine import Pin
from RMT import RMT_1527

rmt_1527 = RMT_1527(tx_pin=Pin(0),channel=0, clock_div=80, idle_level=0) 
 参数 
 tx_pin ： 发送引脚 
 channel ： RMT发送通道，这里仅能写0 
 clock_div :时钟分频系数。RMT时钟为80MHz，80分频时分辨率为1MHz 
 idle_level :空闲电平 
 
# 四.RMT_1527 发送 
 
 from machine import Pin
from RMT import RMT_1527

rmt_1527.send(0x12345,0x1) 
 参数 
 address ： 发送地址，20位地址 
 command ： 发送数据，4位数据 
 
# 五.RMT_2262 初始化 
 2262编码说明： 
 
 同步头：高电平和低电平脉宽比为1:31； 
 数据0: 1 Pulse High + 3 Pulses Low + 1 Pulse High + 3 Pulses Low 
 数据1: 3 Pulses High + 1 Pulse Low + 3 Pulses High + 1 Pulse Low 
 数据F: 1 Pulse High + 3 Pulses Low + 3 Pulses High + 1 Pulse Low 
 
 from machine import Pin
from RMT import RMT_2262

rmt_2262 = RMT_2262(tx_pin=Pin(0),channel=0, clock_div=80, idle_level=0) 
 参数 
 tx_pin ： 发送引脚 
 channel ： RMT发送通道，这里仅能写0 
 clock_div :时钟分频系数。RMT时钟为80MHz，80分频时分辨率为1MHz 
 idle_level :空闲电平 
 
# 六.RMT_2262 发送 
 
 from machine import Pin
from RMT import RMT_2262

rmt_2262.send('0000011111FF') 
 参数 
 command ： 发送数据，12位字符串（三态“0”、“1”、“F”） 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 Dict - 字典 
 下一篇 SHT30 - 温湿度传感器
