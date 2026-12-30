# SPI - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F07-%E5%B8%B8%E7%94%A8%E5%A4%96%E8%AE%BE%E5%BA%93%2F09-SPI

文档 

# SPI

 更新于 2025-01-08 · 文档路径 esp32c3/02-天问ESP32C3-Pro/07-常用外设库/09-SPI

## 硬件SPI总线 
 有两个硬件SPI通道允许更高速率传输（到达80MHz）。 也可以配置成任意引脚，但相关引脚要 符合输入输出的方向性，这可以参阅(see 引脚和GPIO口 )内容。通过自定义引脚而非 默认引脚，会降低传输速度，上限为40MHz。以下是硬件SPI总线默认引脚： 
 HSPI (id=1) 
 VSPI (id=2) 
 
 sck 
 14 
 18 
 
 mosi 
 13 
 23 
 
 miso 
 12 
 19 

## 一、 硬件SPI初始化 

 # 类
class machine.SPI(id, ...)

# 方法
SPI.init(baudrate=1000000, *, polarity=0, phase=0, bits=8, firstbit=SPI.MSB, sck=None, mosi=None, miso=None, pins=(SCK, MOSI, MISO)) 
 参数 
 id ：取决于特定的端口及其硬件。实际使用的是id=1。 
 baudrate ：波特率，即SCK时钟速率。 
 polarity ：时钟极性，即空闲状态时时钟线的电平。 
 phase ：时钟相位。0，数据在时钟线的"奇数边沿"被采样；1，数据在时钟线的"偶数边沿"被采样。 
 bits ：每次传输的比特宽度。 
 firstbit ：MSB或者LSB。 
 sck ：sck引脚对象。 
 mosi ：mosi引脚对象。 
 miso ：miso引脚对象。 
 pins ：不使用sck、mosi、miso参数，而是使用一个元组参数。 
 
### 注意事项: 
 图像块生成的代码默认使用SPI1，即id=1。 
 图像块只能配置波特率和引脚，其它参数均采用默认值。 
 
### 使用示例： 
 
 from board import *
from machine import SPI

spi = SPI(1, baudrate=100000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4)) 

## 二、 硬件SPI读取数据 

 SPI.read(nbytes, write=0x00) 
 参数 
 nbytes ：需要读取的字节数。 
 write ：[可选]在读取时发送到SPI设备的值。 
 返回值 
 一个字节串(bytes)对象，包含所读取的数据。 

### 使用示例： 
 假设有一个连接到微控制器的SPI设备，你想从设备读取10个字节的数据: 
 
 from board import *
from machine import SPI

spi = SPI(1, baudrate=100000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
data = spi.read(10, 0xff)
# "data"现在是一个bytes对象,包含了从SPI设备读取到的数据 

## 三、 硬件SPI读取到缓冲区 

 SPI.readinto(buf, write=0x00) 
 参数 
 buf ：字节数组 (bytearray) ，读入的数据将存入buf里。 
 write ： [可选]在读取时发送到SPI设备的值。 
 返回值 ：无 
 
### 注意事项: 
 读取操作是同步的，函数会阻塞，直到buf被填满。 
 
### 使用示例 
 
 from board import *
from machine import SPI

spi = SPI(1, baudrate=100000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
buf = bytearray(10)
spi.readinto(buf, 0xff)
# 现在缓冲区"buf"包含了从SPI设备读取到的数据 

## 四、 硬件SPI写入数据 
 
 SPI.write(buf) 
 参数 
 buf ： 字节串(bytes)或字节数组(bytearray)， 包含要写入的数据。 
 返回值 ：无 
 
### 使用示例： 
 假设我们有一个连接到微控制器的SPI设备，并且我们想要发送一个包含三个字节 [0x01, 0x02, 0x03] 的数据包： 
 
 from board import *
from machine import SPI

spi = SPI(1, baudrate=100000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
# 要发送的数据
data_send = b'\x01\x02\x03'
# 发送数据
spi.write((bytearray(data_send))) 

## 五、 硬件SPI写入数据同时读取到缓冲区 
 
 SPI.write_readinto(write_buf, read_buf) 
 参数 
 write_buf ：字节串(bytes)或字节数组(bytearray)，包含需要写入的数据。 
 read_buf ：字节数组 (bytearray) ，包含读回来的数据。 
 返回值 ：无 
 
### 注意事项: 
 函数的执行是同步的，它会阻塞直到 write_buf 中的所有字节都被发送，并且 read_buf 被接收到的数据填满。 
 write_buf 和 read_buf 的大小必须相同。 
 
### 使用示例： 
 假设你有一个连接到微控制器的 SPI 设备，你想向该设备发送一个命令，并接收响应： 
 
 from board import *
from machine import SPI

spi = SPI(1, baudrate=100000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
# 假设0x01是读取数据的命令
command = b'\x01'
# 用于接收数据的缓冲区
response = bytearray(4)
# 发送数据并接收响应
spi.write_readinto(command, response)
# 现在response包含了从SPI设备接收的数据 

## 六、 软件SPI初始化 

 classmachine.SoftSPI(baudrate=500000, *, polarity=0, phase=0, bits=8, firstbit=MSB, sck=None, mosi=None, miso=None) 
 参数 
 baudrate ：波特率。 
 polarity ：时钟极性，即空闲状态时时钟线的电平。 
 phase ：时钟相位。0，数据在时钟线的"奇数边沿"被采样；1，数据在时钟线的"偶数边沿"被采样。 
 bits ：每次传输的比特宽度。 
 firstbit ：MSB或者LSB。 
 sck ：引脚对象，Pin(0) - Pin(21)。 
 mosi ： 引脚对象，Pin(0) - Pin(21)。 
 miso ： 引脚对象，Pin(0) - Pin(21)。 
 返回值 ：无 
 
### 注意事项: 
 图形块最多支持生成9个SoftSPI对象(1-9)。 
 图形块只能配置波特率和引脚，其它参数均采用默认值。 
 
### 使用示例 
 
 from board import *
from machine import SoftSPI

softspi1 = SoftSPI(baudrate=1000000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4)) 

## 七、 软件SPI读取数据 

 SPI.read(nbytes, write=0x00) 
 参数 
 nbytes ：需要读取的字节数。 
 write ： [可选]在读取时发送到SPI设备的值。 
 返回值 
 一个字节串(bytes)对象，包含所读取的数据。 

### 使用示例 
 假设有一个连接到微控制器的SPI设备，你想从设备读取10个字节的数据: 
 
 from board import *
from machine import SoftSPI

softspi1 = SoftSPI(baudrate=1000000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
data = softspi1.read(10, 0xff)
# "data"现在是一个bytes对象,包含了从SPI设备读取到的数据 

## 八、 软件SPI读取到缓冲区 

 SPI.readinto(buf, write=0x00) 
 参数 
 buf ：字节数组(bytearray)，读入的数据将存入buf里。 
 write ： [可选]在读取时发送到SPI设备的值。 
 返回值 ：无 
 
### 注意事项: 
 读取操作是同步的，函数会阻塞，直到buf被填满。 
 
### 使用示例 
 
 from board import *
from machine import SoftSPI

softspi1 = SoftSPI(baudrate=1000000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
buf = bytearray(10)
softspi1.readinto(buf, 0xff)
# 现在缓冲区"buf"包含了从SPI设备读取到的数据 

## 九、 软件SPI写入数据 
 
 SPI.write(buf) 
 参数 
 buf ：字节串(bytes)或字节数组(bytearray)，包含要写入的数据。 
 返回值 ：无 
 
### 使用示例 
 假设我们有一个连接到微控制器的SPI设备，并且我们想要发送一个包含三个字节 [0x01, 0x02, 0x03] 的数据包： 
 
 from board import *
from machine import SoftSPI

softspi1 = SoftSPI(baudrate=1000000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
# 要发送的数据
data_send = b'\x01\x02\x03'
# 发送数据
softspi1.write((bytearray(data_send))) 

## 十、 软件SPI写入数据同时读取到缓冲区 
 
 SPI.write_readinto(write_buf,read_buf) 
 参数 
 write_buf ：字节串(bytes)或字节数组(bytearray)，包含需要写入的数据。 
 read_buf ：字节数组(bytearray)，包含读回来的数据。 
 返回值 ：无 
 
### 注意事项: 
 函数的执行是同步的，它会阻塞直到 write_buf 中的所有字节都被发送，并且 read_buf 被接收到的数据填满。 
 write_buf 和 read_buf 的大小必须相同。 
 
### 使用示例： 
 假设你有一个连接到微控制器的 SPI 设备，你想向该设备发送一个命令，并接收响应： 
 
 from board import *
from machine import SoftSPI

softspi1 = SoftSPI(baudrate=1000000, polarity=0, phase=0, sck=Pin(0), mosi=Pin(2), miso=Pin(4))
# 假设0x01是读取数据的命令
command = b'\x01'
# 用于接收数据的缓冲区
response = bytearray(1)
# 发送数据并接收响应
softspi1.write_readinto(command, response)
# 现在response包含了从SPI设备接收的数据 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 I2C 
 下一篇 自定义代码
