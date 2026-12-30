# ESPNOW - 无线通信 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F25-ESPNOW---%E6%97%A0%E7%BA%BF%E9%80%9A%E4%BF%A1

文档 

# ESPNOW - 无线通信

 更新于 2024-12-25 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/25-ESPNOW---无线通信

 ESP-NOW 是一种由乐鑫公司定义的无连接 Wi-Fi 通信协议。在 ESP-NOW 中，应用程序数据被封装在各个供应商的动作帧中，然后在无连接的情况下，从一个 Wi-Fi 设备传输到另一个 Wi-Fi 设备。 
 单播包 加密或单播包不加密通信； 
 加密配对设备和非加密配对设备混合使用； 
 可携带最长为 250 字节的有效 payload 数据； 
 
## 一、 ESPNow初始化 

 # 类
class radio.ESPNow(channel=None, txpower=20) 
 参数 
 channel ：频道号，可选1~13。如果为None，则采用路由器决定的频道号 
 txpower ：发射功率。默认为20 
 注意：图形块里的my_now是该类实例化对象的名称，需要使用WIFI功能时需要使用下面的初始化块且频道由路由器决定。 

## 二、 ESPNow 开启/关闭 
 
 # 方法
ESPNow.active(chinoise=True) 
 参数 
 chinoise ：True，开启espnow；False，关闭espnow 
 
## 三、 ESPNow获取本机MAC地址 
 
 # 成员
ESPNow.mac 
 返回值 
 返回类型：字符串 
 返回格式化的MAC地址 
 
### 使用示例 
 
 import radio

my_now=radio.ESPNow(1,20)

my_now.active(True)
print(my_now.mac) 
 34:CD:B0:D3:5D:C0 

## 四、 ESPNow获取发送源MAC地址以及信号强度信息 
 
 # 方法
ESPNow.info() 
 返回值 
 返回类型：集合 ，格式：{peer: [rssi, time_ms], ...} 
 peer ：对等设备表的MAC地址 
 rssi ：从对等方最后一次收到的消息wifi 信号强度（dBm （-127 到 0））；RSSI 值通常以 dBm（分贝毫瓦）为单位，负值表示信号强度，数值越小表示信号越弱 
 time_ms ：收到消息的时间（以毫秒为单位） 
 例 ：{b'\xaa\xaa\xaa\xaa\xaa\xaa': [-31, 18372], b'\xbb\xbb\xbb\xbb\xbb\xbb': [-43, 12541]} 
 
### 使用示例 
 
 import radio

my_now=radio.ESPNow(1,20)

def ESPNow_recv(espnow_mac,espnow_msg):
 print(my_now.info())

my_now.recv_cb(ESPNow_recv)

my_now.active(True)
print(my_now.mac) 
 {b'\x80e\x99,\xc0X': [-22, 82573]} 

## 五、 ESPNow发送数据 
 
 # 方法
ESPNow.send(mac_addr,data) 
 参数 
 mac_addr ：接收方MAC地址，字符串类型 
 MAC地址参数必须是6字节的字符串格式，发送数据的类型必须是str（字符串）、bytearray、bytes等这类支持缓冲区操作类型 
 ‘FFFFFFFFFFFF’为广播地址，附近启用espnow且频道相同的设备都将收到信息。 
 data ：发送的数据，参数类型：字符串或字节字符串，最大 （250） 字节长 
 发送指定mac地址时若对方设备不在线将会报os错误（广播地址除外） 
 
### 使用示例 
 
 import radio

my_now=radio.ESPNow(1,20)

my_now.active(True)
my_now.send('FFFFFFFFFFFF','TenWen51') 

## 六、 ESPNow接收数据 
 
 # 回调函数
def ESPNow_recv(espnow_mac,espnow_msg):
 global e, my_dict
 print(str('发送源mac:') + str(espnow_mac))
 print(str('发送源数据:') + str(espnow_msg)) 
 函数参数 
 espnow_mac 是一个字节字符串，发送消息的设备的MAC地址 
 espnow_msg 是包含消息的字节字符串 
 
### 使用示例 
 
 import radio

my_now=radio.ESPNow(1,20)

def ESPNow_recv(espnow_mac,espnow_msg):
 global e, my_dict
 print(str('发送源mac:') + str(espnow_mac))
 print(str('发送源数据:') + str(espnow_msg))

my_now.recv_cb(ESPNow_recv)

my_now.active(True) 
 发送源mac:b'\x80e\x99,\xc0X' 
 发送源数据:bytearray(b'TenWen51') 

## 七、 ESPNow与WIFI共用 

### 发送使用示例 
 先连接到指定WIFI再获取频道号，接收方的频道号必须和发送方一致。 
 
 from board import *
import network
import radio
import ntptime
import time

my_wifi = wifi()
my_now=radio.ESPNow()

my_wifi.connectWiFi('haoda7', '0123456789')
print(my_now.channel)
my_now.active(True)
while True:
 my_now.send('FFFFFFFFFFFF','TenWen51')
 ntptime.settime(8,"ntp.aliyun.com")
 time.sleep(3) 

### 接收使用示例 
 
 import radio

my_now=radio.ESPNow(1,20)

def ESPNow_recv(espnow_mac,espnow_msg):
 global e, my_dict
 print(str('发送源mac:') + str(espnow_mac))
 print(str('发送源数据:') + str(espnow_msg))

my_now.recv_cb(ESPNow_recv)

my_now.active(True) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 SMTP – 邮件发送 
 下一篇 urequests – HTTP请求
