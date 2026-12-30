# OneNET-MQTT - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F22-OneNET-MQTT

文档 

# OneNET-MQTT

 更新于 2025-01-22 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/22-OneNET-MQTT

## 一、OneNET-MQTT-初始化 
 
 # 类
class umqtt.simple.MQTTClient(client_id='Device_id', server='mqtts.heclouds.com', port=1883, user='Product_id', password='version=2018-10-31&res=products%2F7E1v0363fn%2Fdevices%2FTEST1&et=1760670765&method=md5&sign=HbOVv7NqFZnvmQqxkCz5Sw%3D%3D', keepalive=300) 
 参数 
 client_id ：设备名称 
 
 server ：使用MQTT连接协议 
 
 port ：1883，扩展库没有使用STL/SSL加密 
 user ：平台分配的产品ID 
 password ：填写经过 key 计算的 token 
 用户Token生成详情可以查看 Onenet物联网安全鉴权链接 
 推荐用户使用Token生成工具生成密匙（可到天问Block软件下载界面下载），更加快捷方便。 
 keepalive ：300秒保活时间 

 # 方法
MQTTClient.set_callback(f=aliyun_callback) 
 参数 
 用户定义的函数，它将被设置为MQTT数据接收回调函数。 

 # 方法
MQTTClient.subscribe(topic='$sys/' + 'Product_id' + '/' + 'Device_id' + '/thing/property/set') 
 参数 
 订阅的主题， $sys/{pid}/{device-name}/thing/property/set 为设备属性设置请求。 
 文档中仅以 ${pid}替换为 product_id ，${device-name}替换 device_id 。 

 部分物理模型相关主题： 

## 二、 OneNET-MQTT- 发送数据流 
 
 #函数
def pubdata(_dic):
 _data = {"id":"123", "version":"1.0", "params":_dic}
 j_d = str(json.dumps(_data))
 return j_d 
 参数 
 _dic ：需要上传的字典格式数据。格式：{物理模型属性标识符：{"value": 值}} 
 部分功能未配置则参数无效 
 
 # 方法
MQTTClient.publish(topic="$sys/" + _product_id + "/" + _device_id + "/thing/property/post", msg=pubdata({"light":{"value":10}}) 
 参数 
 topic ： 订阅的主题名。向物联网平台上报属性数据主题：$sys/{pid}/{device-name}/thing/property/post。 
 msg ：发布的消息内容。使用 pubdata 函数构建JSON字符串内容。 

## 三、 OneNET-MQTT -接收消息 
 
 # 方法
MQTTClient.ping() 
 参数 
 无 ， 发送一个 PING 请求。 
 # 方法
MQTTClient.check_msg() 
 参数 
 无， 检查是否有来自服务器的待处理消息。 
 #函数
def OneNET_callback(_topic, _msg):
 # 解码字节字符串为普通字符串
 string_data = _msg.decode('utf-8')
 # 使用 json.loads 解析字符串为 Python 字典
 data_dict = json.loads(string_data)
 # 提取 params 的值,如果不存在则返回 None
 params_value = data_dict.get('params',None)
 if params_value != None:
 OneNET_recv(params_value)
 else:
 print("OneNET_callback params is None") 
 参数 
 _topic ：服务器下发消息的主题，图形块这里的主题应为： $sys/{pid}/{device-name}/thing/property/set 
 _msg ：服务器下发消息的内容，JSON字符串类型 

## 四、 OneNET-MQTT -断开连接 
 
 # 方法
MQTTClient.disconnect() 
 参数 
 无 
 断开与阿里云物联网服务器的连接。 

### 使用示例 
 
 from board import *
import network
from umqtt.simple import MQTTClient
from machine import Timer
import json
import time
from machine import Timer
import ubinascii

my_wifi = wifi()

def OneNET_callback(_topic, _msg):
 # 解码字节字符串为普通字符串
 string_data = _msg.decode('utf-8')
 # 使用 json.loads 解析字符串为 Python 字典
 data_dict = json.loads(string_data)
 # 提取 params 的值,如果不存在则返回 None
 params_value = data_dict.get('params',None)
 if params_value != None:
 OneNET_recv(params_value)
 else:
 print("OneNET_callback params is None")

_iot_count = 0
def onenet_timer_tick(_):
 global _iot, _iot_count
 _iot_count = _iot_count + 1
 try:
 if _iot_count == 1000:
 _iot.ping()
 _iot_count = 0
 _iot.check_msg()
 except: pass

onenet_tim = Timer(1)
onenet_tim.init(period=200, mode=Timer.PERIODIC, callback=onenet_timer_tick)

def pubdata(_dic):
 _data = {"id":"123", "version":"1.0", "params":_dic}
 j_d = str(json.dumps(_data))
 return j_d

def OneNET_recv(_dic):
 global light_val, e, data_dict
 data_dict = (_dic)
 if data_dict.get('light') > 500:
 print('关灯')
 IO07.write_digital(0)
 else:
 print('开灯')
 IO07.write_digital(1)

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')

_iot = MQTTClient('dev_name', 'mqtts.heclouds.com', 1883, 'pro_name', 'version=2018-10-31&res=products%dev%2Fdevices%&et=4100134616&method=md5&sign=RwQrcJyL%2BFRzaGJOmrk9Kg%3D%3D', keepalive=300)
_product_id = 'pro_name'
_device_id = 'dev_name'
if 1 == _iot.connect(): print('Successfully connected to MQTT server.')
try:
 _iot.set_callback(OneNET_callback)
 _iot.subscribe('$sys/' + 'pro_name' + '/' + 'dev_name' + '/thing/property/set')
except:
 pass
light_val = 0
IO07 = BoardPin(7, PinMode.OUT, drive=Pin.DRIVE_2)
IO00 = BoardPin(0, PinMode.ANALOG)
IO07.write_digital(0)
#示例中解析字典包含light键，因此物理模型属性里需要添加light
while True:
 light_val = IO00.read_analog()
 _iot.publish("$sys/" + _product_id + "/" + _device_id + "/thing/property/post", pubdata({"light":{"value":light_val}, "name":{"value":'TWEN51'}}))
 time.sleep(5)

 OneNet平台数据： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 阿里云-MQTT 
 下一篇 LCD1602 - 液晶屏
