# 阿里云-MQTT - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F21-%E9%98%BF%E9%87%8C%E4%BA%91-MQTT

文档 

# 阿里云-MQTT

 更新于 2025-01-22 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/21-阿里云-MQTT

## 一、阿里云MQTT-初始化 
 
 # 类
class umqtt.simple.MQTTClient(client_id='product_id.device_id|securemode=2,signmethod=hmacsha256,timestamp=1729748034460|',server='mqtts.heclouds.com',port=1883,user='device_id&product_id',password='aa7db53fe8b2c0f69080e09914f9e0879a7b5804b449897a1d7016a50eeac3f8',keepalive=300) 
 参数 
 client_id ： 
 
 server ： 
 
 port ：1883，即没有使用STL/SSL加密 
 user ： 
 
 password ：如若不用平台提供的密匙，可以参考以下 链接获取 
 
 keepalive ：300秒保活时间 
 
 # 方法
MQTTClient.set_callback(f=aliyun_callback) 
 参数 
 用户定义的函数，它将被设置为MQTT数据接收回调函数。 
 # 方法
MQTTClient.subscribe(topic='/sys/' + 'product_id' + '/' + 'device_id' + '/thing/service/property/set') 
 参数 
 订阅的主题， /sys/${productKey}/${deviceName}/thing/service/property/set 为物联网平台下发的消息。 
 文档中仅以 ${productKey}替换为 product_id ，${deviceName}替换 device_id 。 
 部分物理模型相关主题： 
 
 阿里云-MQTT扩展库是在MQTT扩展库基础上扩展优化而成，封装进阿里云物联网平台协议，若要查看具体的函数原型参数可以查看MQTT扩展库。 

## 二、阿里云MQTT-发送数据流 
 
 #函数
def pubdata(_dic):
 _data = {"id":"123", "version":"1.0", "params":_dic}
 j_d = str(json.dumps(_data))
 return j_d 
 参数 
 _dic ：需要上传的字典格式数据。格式：{物理模型属性标识符：{"value": 值}} 
 部分功能未配置则参数无效 
 阿里云物联网设备上报属性请求格式（ Alink JSON ）： 
 
 # 方法
MQTTClient.publish(topic="/sys/" + _product_id + "/" + _device_id + "/thing/event/property/post, msg=pubdata({"light":{"value":10}}) 
 参数 
 topic ： 订阅的主题名。向物联网平台上报属性数据主题：/sys/${productKey}/${deviceName}/thing/event/property/post。 
 msg ：发布的消息内容。使用 pubdata 函数构建JSON字符串内容。 

## 三、阿里云MQTT-接收消息 
 
 # 方法
MQTTClient.ping() 
 参数 
 无 ， 发送一个 PING 请求。 
 # 方法
MQTTClient.check_msg() 
 参数 
 无， 检查是否有来自服务器的待处理消息。 
 #函数
def aliyun_callback(_topic, _msg):
 # 解码字节字符串为普通字符串
 string_data = _msg.decode('utf-8')
 # 使用 json.loads 解析字符串为 Python 字典
 data_dict = json.loads(string_data)
 # 提取 params 的值,如果不存在则返回 None
 params_value = data_dict.get('params',None)
 if params_value != None:
 aliyun_recv(params_value)
 else:
 print("aliyun_callback params is None") 
 参数 
 _topic ：服务器下发消息的主题，图形块这里的主题应为 /sys/${productKey}/${deviceName}/thing/service/property/set 
 _msg ：服务器下发消息的内容，JSON字符串类型 
 阿里云物联网设置设备属性请求格式（ Alink JSON ）： 
 
 注意定时器1被用作发送ping包以及接收数据，因此不可再其他再次使用定时器1。 

## 四、阿里云MQTT-断开连接 
 
 # 方法
MQTTClient.disconnect() 
 参数 
 无 
 断开与阿里云物联网服务器的连接。 

### 使用示例 
 
 from board import *
import network
from umqtt.simple import MQTTClient
import json
from machine import Timer
import time
from machine import Timer
import ubinascii

my_wifi = wifi()

def aliyun_callback(_topic, _msg):
 # 解码字节字符串为普通字符串
 string_data = _msg.decode('utf-8')
 # 使用 json.loads 解析字符串为 Python 字典
 data_dict = json.loads(string_data)
 # 提取 params 的值,如果不存在则返回 None
 params_value = data_dict.get('params',None)
 if params_value != None:
 aliyun_recv(params_value)
 else:
 print("aliyun_callback params is None")
_iot_count = 0
def aliyun_timer_tick(_):
 global _iot, _iot_count
 _iot_count = _iot_count + 1
 try:
 if _iot_count == 1000:
 _iot.ping()
 _iot_count = 0
 _iot.check_msg()
 except:
 pass

aliyun_tim = Timer(1)
aliyun_tim.init(period=200, mode=Timer.PERIODIC, callback=aliyun_timer_tick)

def pubdata(_dic):
 _data = {"id":"123", "version":"1.0", "params":_dic}
 j_d = str(json.dumps(_data))
 return j_d

def aliyun_recv(_dic):
 global led_s, e, data_dict
 data_dict = (_dic)
 if data_dict.get('led_sta') == True:
 print('开灯')
 IO07.write_digital(1)
 else:
 print('关灯')
 IO07.write_digital(0)

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
#非官方开发板可以注释或删除OLED部分
try:
 oled.fill_rect(0, 0, 128, 16, 0)
 oled.DispChar(str(my_wifi.sta.ifconfig()[0]), 0, 0, 1)
 oled.show()
except Exception as e:
 pass
print(str('IP：') + str(my_wifi.sta.ifconfig()[0]))
IO07 = BoardPin(7, PinMode.OUT, drive=Pin.DRIVE_2)

_iot = MQTTClient('product_id.device_id|securemode=2,signmethod=hmacsha256,timestamp=1729748034460|', 'mqtts.heclouds.com', 1883, 'device_id&product_id', 'aa7db53fe8b2c0f69080e09914f9e0879a7b5804b449897a1d7016a50eeac3f8', keepalive=300)
_device_id = 'device_id'
_product_id = 'product_id'
if 1 == _iot.connect(): print('Successfully connected to MQTT server.')
try:
 _iot.set_callback(aliyun_callback)
 _iot.subscribe('/sys/' + 'product_id' + '/' + 'device_id' + '/thing/service/property/set')
except:
 pass
while True:
 _iot.publish("/sys/" + _product_id + "/" + _device_id + "/thing/event/property/post", pubdata({"led_sta":{"value":1}}))
 time.sleep(5)
 _iot.publish("/sys/" + _product_id + "/" + _device_id + "/thing/event/property/post", pubdata({"led_sta":{"value":0}}))
 time.sleep(5)

 阿里云物联网平台： 

 ESP32C3端打印信息如下： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 MQTT - 物联网通用协议 
 下一篇 OneNET-MQTT
