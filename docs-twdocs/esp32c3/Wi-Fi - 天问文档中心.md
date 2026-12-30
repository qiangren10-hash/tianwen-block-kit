# Wi-Fi - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F07-%E5%B8%B8%E7%94%A8%E5%A4%96%E8%AE%BE%E5%BA%93%2F07-Wi-Fi

文档 

# Wi-Fi

 更新于 2024-12-30 · 文档路径 esp32c3/02-天问ESP32C3-Pro/07-常用外设库/07-Wi-Fi

# Wi-Fi 

## Networking 
 The network module: 
 import network

wlan = network.WLAN(network.STA_IF) # 创建 station 接口
wlan.active(True) # 激活接口
wlan.scan() # 扫描允许访问的SSID
wlan.isconnected() # 检查创建的station是否连已经接到AP
wlan.connect('essid', 'password') # 连接到指定ESSID网络
wlan.config('mac') # 获取接口的MAC地址
wlan.ifconfig() # 获取接口的 IP/netmask(子网掩码)/gw(网关)/DNS 地址

ap = network.WLAN(network.AP_IF) # 创捷一个AP热点接口
ap.config(essid='ESP-AP') # 设置AP的ESSID名称
ap.config(max_clients=10) # 设置热点允许连接数量
ap.active(True) # 激活接口 
 连接到本地WIFI网络的函数参考: 
 def do_connect():
 import network
 wlan = network.WLAN(network.STA_IF)
 wlan.active(True)
 if not wlan.isconnected():
 print('connecting to network...')
 wlan.connect('essid', 'password')
 while not wlan.isconnected():
 pass
 print('network config:', wlan.ifconfig()) 
 一旦网络建立成功，你就可以通过 socket 模块创建和使用 TCP/UDP sockets 通讯, 以及通过 urequests 模块非常方便地发送 HTTP 请求。 

## 一、 设置连接Wi-Fi的名称和密码 
 
 from board import *
import network

my_wifi = wifi()

my_wifi.connectWiFi(ssid, password) 
 参数： 
 ssid ： 无线网名称，字符串类型不支持中文，仅支持2.4G无线局域网 
 password ： 无线网密码 
 
## 二、 断开 Wi-Fi连接 
 
 from board import *
import network

my_wifi = wifi()

my_wifi.disconnectWiFi() 

## 三、 已连接到Wi-Fi 
 
 from board import *
import network

my_wifi.sta.isconnected() 
 返回值： 
 在 STA 模式下，如果连接到 WiFi 接入点并具有有效的 IP 地址，则返回 True。否则返回 False 
 
## 四、 Wi-Fi配置信息 

 from board import *
import network

my_wifi.sta.ifconfig()[c] 
 参数： 
 c ：0-3对应返回IP、netmask、gateway、DNS。 
 返回值： 
 获取 IP 级网络接口参数：IP 地址、子网掩码、网关和 DNS 服务器。当不带参数调用时，此方法将返回一个包含上述信息的 4 元组。要设置对应返回值，请设置参数c。 
 
### 示例1： 
 
 from board import *
import network

my_wifi = wifi()

#请替换成自己的WIFI名称以及密码
my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
#非官方开发板可以注释或删除OLED部分
try:
 oled.fill_rect(0, 0, 128, 16, 0)
 oled.DispChar(str(my_wifi.sta.ifconfig()[0]), 0, 0, 1)
 oled.show()
except Exception as e:
 pass
print(str('IP：') + str(my_wifi.sta.ifconfig()[0])) 

## 五、 开启AP模式并设置名称、密码、信道 
 
 from board import *
import network

my_wifi = wifi()

my_wifi.enable_APWiFi(ssid, key, channel) 
 参数： 
 ssid ： 无线网名称，不支持中文和5G无线网，支持热点 
 key ： 无线网密码 
 channel ： WiFi 信道（整数） 
 
## 六、 AP模式配置 
 
 my_wifi.ap.ifconfig((ip, subnet, gateway, dns)) 
 参数： 
 ip ： IP 地址 
 subnet ： 子网掩码 
 gateway ： 网关 
 dns ： DNS 服务器 
 
## 七、 AP模式配置信息 

 from board import *
import network

my_wifi.ap.ifconfig()[C] 
 参数： 
 c ：0-3对应返回IP、netmask、gateway、DNS。 
 返回值： 
 获取 IP 级网络接口参数：IP 地址、子网掩码、网关和 DNS 服务器。当不带参数调用时，此方法将返回一个包含上述信息的 4 元组。要设置对应返回值，请设置参数c。 
 
## 八、 关闭AP模式 
 
 from board import *
import network

my_wifi = wifi()

my_wifi.disable_APWiFi() 

### (一) 示例1： 
 
 from board import *
import network

my_wifi = wifi()

#请替换成自定义的WIFI名称以及密码
my_wifi.enable_APWiFi('twen51', '', channel=11)
my_wifi.ap.ifconfig(('192.168.0.1', '255.255.255.0', '192.168.0.1', '8.8.8.8'))
#非官方开发板可以注释或删除OLED部分
try:
 oled.fill_rect(0, 0, 128, 16, 0)
 oled.DispChar(str(my_wifi.ap.ifconfig()[0]), 0, 0, 1)
 oled.show()
except Exception as e:
 pass
print(str('IP：') + str(my_wifi.ap.ifconfig()[0])) 

## 九、 MAC地址 
 
 import machine
import ubinascii

ubinascii.hexlify(machine.unique_id()).decode().upper() 
 返回值： 
 获取设备的唯一标识符（芯片的MAC地址），然后将其转换为十六进制字符串，并转换为大写格式 

### 示例1： 
 
 from board import *
import machine
import ubinascii

try:
 oled.fill(0)
 oled.DispChar(str(ubinascii.hexlify(machine.unique_id()).decode().upper()), 0, 0, 1)
 oled.show()
except Exception as e:
 pass
print(ubinascii.hexlify(machine.unique_id()).decode().upper()) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 板载OLED 
 下一篇 I2C
