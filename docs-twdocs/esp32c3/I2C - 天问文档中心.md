# I2C - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F07-%E5%B8%B8%E7%94%A8%E5%A4%96%E8%AE%BE%E5%BA%93%2F08-I2C

文档 

# I2C

 更新于 2024-12-27 · 文档路径 esp32c3/02-天问ESP32C3-Pro/07-常用外设库/08-I2C

# Hardware I2C bus 
 There are two hardware I2C peripherals with identifiers 0 and 1. Any available output-capable pins can be used for SCL and SDA but the defaults are given below. 
 I2C(0) 
 I2C(1) 
 
 scl 
 18 
 25 
 
 sda 
 19 
 26 
 
 The driver is accessed via the machine.I2C class and has the same methods as software I2C above: 
 from machine import Pin, I2C

i2c = I2C(0)
i2c = I2C(1, scl=Pin(5), sda=Pin(4), freq=400000) 

## 一、 硬件I2C初始化 
 
 # 类
class machine.I2C(id, *, scl, sda, freq=400000, timeout=50000)

# 方法
I2C.init(scl, sda, *, freq=400000) 
 参数 
 id ：硬件设备id，对应于ESP32C3的硬件I2C0和I2C1。 
 scl ：用于scl的引脚对象。 
 sda ：用于sda的引脚对象。 
 freq ：整数，用于设置SCL的最大帧率。 
 timeout ：超时时间(单位：微秒)。 如果主设备在尝试与从设备通信时，检测到SCL线被拉低（即发生了时钟拉伸），它会等待一段时间（由 timeout 参数指定，以微秒为单位）。如果在这个时间内SCL线没有被释放（即时钟拉伸没有结束），则会抛出一个OSError异常。 
 返回值 ：无 
 
## 二、 硬件I2C写数据 
 
 I2C.writeto(addr, buf, stop=True,/) 
 将buf里的数据按照字节写入到addr(设备地址)指定的外设。如果在写入一个字节后收到了NACK，则不发送剩余的字节。 
 参数 
 addr ：设备地址。 
 buf ：字节串(bytes)或字节数组(bytearray)，需要写的数据。 
 stop ：[可选]如果stop为true，则在传输结束时生成stop条件，即使收到NACK。 
 返回值 
 接收到的ACK数。 

### 示例1： 
 假设我们需要向设备地址为"0x3C"的设备发送字符串"Hello": 
 
 from board import *
from machine import I2C

# 创建I2C设备
i2c = I2C(0, scl=Pin(6), sda=Pin(5), freq=400000)
# 假设我们要向地址为 0x3C 的设备发送 'Hello' 字符串
data_send = 'Hello'
# 发送数据
i2c.writeto(0x38, (bytearray(data_send))) 

## 三、 硬件I2C读数据 
 
 I2C.readfrom(addr, nbytes, stop=True, /) 
 参数 
 addr ：设备地址。 
 nbytes ：需要读取的字节数。 
 stop ：[可选]如果stop为True,则在传输结束时生成stop条件。 
 返回值 
 包含所读取数据的字节串(bytes)对象。 

### 示例1： 
 假设我们需要从设备读取10个字节的数据： 
 
 from board import *
from machine import I2C

i2c = I2C(0, scl=Pin(6), sda=Pin(5), freq=400000)
data_recv = i2c.readfrom(0x38, 10)
print(data_recv) 

## 四、 硬件I2C扫描结果 
 
 I2C.scan() 
 扫描0x08到0x77之间的所有I2C地址，并返回响应的列表。 
 参数 ：无 
 返回值 
 以列表形式返回所有响应的设备地址。 

### 示例1： 
 假设我们设备上有一个地址为0x3C的设备： 
 
 from board import *
from machine import I2C

i2c = I2C(0, scl=Pin(6), sda=Pin(5), freq=400000)
print(i2c.scan()) 
 终端输出如下： 

## 五、 软件I2C初始化 
 
 # 类
classmachine.SoftI2C(scl, sda, *, freq=400000, timeout=50000)

#方法
I2C.init(scl, sda, *, freq=400000) 
 参数 
 scl：用于scl的引脚对象。 
 sda：用于sda的引脚对象。 
 freq：整数，用于设置SCL的最大帧率。 
 timeout：超时时间(单位：微秒)。如果主设备在尝试与从设备通信时，检测到SCL线被拉低（即发生了时钟拉伸），它会等待一段时间（由timeout参数指定，以微秒为单位）。如果在这个时间内SCL线没有被释放（即时钟拉伸没有结束），则会抛出一个OSError异常。 
 返回值：无 
 注意：图形块软件I2C后的数字是用来标识不同的软件I2C对象，不要和硬件I2C的id混淆。 

## 六、 软件I2C写数据 
 
 I2C.writeto(addr, buf, stop=True,/) 
 将buf里的数据按照字节写入到addr(设备地址)指定的外设。如果在写入一个字节后收到了NACK，则不发送剩余的字节。 
 参数 
 addr ：设备地址。 
 buf ：字节串(bytes)或字节数组(bytearray)，需要写的数据。 
 stop ：[可选]如果stop为true，则在传输结束时生成stop条件，即使收到NACK。 
 返回值 
 接收到的ACK数。 
 
### 示例1： 
 假设我们需要向设备地址为"0x3C"的设备发送字符串"Hello": 
 
 from board import *
from machine import SoftI2C

# 创建I2C设备
softi2c1 = SoftI2C(scl=Pin(0), sda=Pin(1), freq=400000)
# 假设我们要向地址为0x3C的设备发送'Hello'字符串
data_send = 'Hello'
# 发送数据
softi2c1.writeto(0x38, (bytearray(data_send))) 

## 七、 软件I2C读数据 
 
 I2C.readfrom(addr, nbytes, stop=True, /) 
 参数 
 addr ：设备地址。 
 nbytes ：需要读取的字节数。 
 stop ：[可选]如果stop为True,则在传输结束时生成stop条件。 
 返回值 
 包含所读取数据的字节串(bytes)对象。 
 
### 示例1： 
 假设我们需要从设备读取10个字节的数据： 
 
 from board import *
from machine import SoftI2C

softi2c1 = SoftI2C(scl=Pin(0), sda=Pin(1), freq=400000)
data_recv = softi2c1.readfrom(0x38, 10)
print(data_recv) 

## 八、 软件I2C扫描结果 
 
 I2C.scan() 
 描0x08到0x77之间的所有I2C地址，并返回响应的列表。 
 参数 ：无 
 返回值 
 以列表形式返回所有响应的设备地址。 
 
### 示例1： 
 假设我们设备上有一个地址为0x3C的设备： 
 
 from board import *
from machine import SoftI2C
from machine import I2C

softi2c1 = SoftI2C(scl=Pin(0), sda=Pin(1), freq=400000)
print(softi2c1.scan()) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 Wi-Fi 
 下一篇 SPI
