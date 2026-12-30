# 全双工-IIS - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F03-%E5%85%A8%E5%8F%8C%E5%B7%A5-IIS

文档 

# 全双工-IIS

 更新于 2025-03-07 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/03-全双工-IIS

 以micropython的I2S半双工库为原型修改的IIS全双工扩展库。 
 以I2S库区别在于初始化图形块不同且全双工IIS的输入输出采样率要求一致。 
 支持的音频协议为飞利浦标准模式。 

# 一.初始化 
 
 from board import *
from iis import IIS

i2s=IIS(id=0,mck=Pin((10)),sck=Pin((2)),ws=Pin((1)),sd_in=Pin((3)),sd_out=Pin((4)),bits=(16),format=(IIS.MONO),rate=16000,ibuf=20000) 
 参数 
 id ：I2S总线，对于ESP32C3仅有一条I2S总线，id=0。 
 mck ： 主时钟（也名过采样率）引脚，底层设置为是采样频率的256倍。 可以为空 
 sck ：位时钟引脚， 对应每一位（bit）数据，都有一个脉冲。 
 ws ： 用于切换左右声道的数据。一般，0表示左声道，1表示右声道。 
 sd_in ：数据输入引脚。 可以为空 
 sd_out ：数据输出引脚。 可以为空 
 bits ：指定样本位数，16或32。 
 format ：指定通道格式，立体声(IIS.STEREO)或单声道(IIS.MONO)。 
 rate ：指定音频采样率， 通常有8K，16K、24K等等。 
 ibuf ：指定内部缓冲区长度。 

# 二.其他图形块 
 
 与I2S库使用方法一致，具体使用方法可以查看I2S库。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 SHT30 - 温湿度传感器 
 下一篇 microdot - web服务器
