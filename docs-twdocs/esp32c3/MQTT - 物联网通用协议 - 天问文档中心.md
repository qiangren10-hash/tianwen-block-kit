# MQTT - 物联网通用协议 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F20-MQTT---%E7%89%A9%E8%81%94%E7%BD%91%E9%80%9A%E7%94%A8%E5%8D%8F%E8%AE%AE

文档 

# MQTT - 物联网通用协议

 更新于 2025-01-02 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/20-MQTT---物联网通用协议

 MQTT（Message Queue Telemetry Transport）是一种基于客户端-服务端架构的发布/订阅模式的轻量级消息传输协议。其设计理念集中在轻巧、开放、简洁和标准化上，这使得它非常适合于资源受限的环境，如带宽有限、网络延迟高或不稳定的物联网(IoT)场景。 

## 一、MQTT初始化 
 
 # 类
class umqtt.simple.MQTTClient(client_id='',server='',port=1883,user='',password='',keepalive=30,ssl=None) 
 参数 
 client_id ： 客户端标识符，一个字符串，用来唯一标识这个客户端给 MQTT 代理。每个连接到同一代理的客户端必须有唯一的 client ID。 
 server ： MQTT 代理服务器的地址，可以是 IP 地址或者域名。 
 port ： 连接使用的端口号，默认是 1883，这是未加密的 MQTT 通信的标准端口。如果使用 SSL/TLS 加密，则使用 8883 端口。 
 user ： 可选参数，连接代理时使用的用户名。如果代理不需要身份验证，此参数可以省略。 
 password ： 可选参数，与用户名一起使用的密码。同样地，如果不需要身份验证，可以省略。 
 keepalive ： 可选参数，表示心跳间隔的时间，单位为秒。这是客户端和代理之间维持连接活动的最大时间间隔。客户端确保每隔 keepalive 秒就发送一次消息给代理，以表明自己仍然在线。默认值是 30 秒且数值必须小于65535。 
 ssl ： 可选参数，用于指定是否使用 SSL/TLS 加密连接。如果设置为 True 或者是一个非空对象，则启用加密连接；如果设置为 False 或者是 None ，则使用明文传输。 
 
## 二、连接MQTT 
 
 # 方法
MQTTClient.connect(clean_session=True): 
 参数 
 clean_session ： 决定了客户端与代理之间的会话是否应该在客户端断开后保持或清除。 
 当 clean_session=True 时 ：每次客户端连接到代理时，都会创建一个新的会话，并且一旦客户端断开连接，该会话将被销毁。这意味着客户端和代理之间的所有订阅信息以及排队的消息都将被清除。 
 当 clean_session=False 时 ：客户端尝试重新连接到代理时，它会尝试恢复之前的会话。如果之前存在未完成的会话（即客户端上次是意外断开的），那么这个会话将会继续，包括保留的订阅和任何离线期间发送给该客户端的消息。这对需要确保消息不会丢失并且能够接收离线期间发布到已订阅主题的消息的应用非常重要。 
 
## 三、MQTT订阅主题 
 
 # 方法
MQTTClient.subscribe(topic, qos=0) 
 参数 
 topic ： 订阅的主题名，字符串类型。 
 qos ： 指定服务质量（Quality of Service）级别 
 0 ：最多一次（At most once）。消息可能会丢失或重复。对于很多传感器数据来说，这种级别已经足够。 
 1 ：至少一次（At least once）。确保消息到达，但可能重复。 
 2 ：只有一次（Exactly once）。确保消息仅到达一次。这是最高级别的 QoS，也是最耗费资源的一种。 
 订阅主题前必须先要使用 MQTTClient.set_callback(f) 注册一个回调函数，否则会抛出错误。 

## 四、MQTT发布消息 
 
 # 方法
MQTTClient.publish(topic, msg, retain=False, qos=0) 
 参数 
 topic ： 订阅的主题名。字符串类型，表示你希望将消息发送到哪个主题。其他客户端可以订阅这个主题来接收消息。 
 msg ：发布的消息内容。类型为字符串或字节序列（bytes）。 
 retain ： 设置保留标志（Retain Flag） 
 设置为 True ：如果有新的订阅者订阅了该主题，代理会立即向其发送这条最后保留的消息；如果已经存在保留消息，那么新发布的消息将会覆盖旧的保留消息。 
 设置为 False ，则不会保留消息，即消息仅会被当前在线的订阅者接收，而不会被存储供以后的订阅者使用。 
 qos ： 指定服务质量（Quality of Service）级别 
 
## 五、MQTT接收数据 
 
 # 方法
MQTTClient.ping() 
 参数 
 无 
 ping 方法在 MQTT 协议中用于客户端向 MQTT 代理（broker）发送一个 PING 请求，以检查连接是否仍然活跃并维持网络连接。当客户端与 MQTT 代理之间的连接超过了 keepalive 时间的1.5倍时（没有发送数据也没有发送ping包），代理将会立即断开连接。 
 # 方法
MQTTClient.wait_msg() 
 参数 
 无 
 用于处理MQTT协议消息的函数，如果没有立即的消息可用，它会等待（即被阻塞）直到有消息到达或发生错误或接收超时，因此不建议放在中断等地方处理。一旦完整的消息被读取，它会调用回调函数 MQTTClient.cb(topic, msg) ，这是用户定义的函数，用来处理接收到的主题和消息内容。 
 返回值 
 返回接收到的操作码 op ，但如果是PING响应或者解析失败则返回 None 。 
 # 方法
MQTTClient.check_msg() 
 参数 
 无 
 用于检查是否有来自服务器的待处理消息，与 wait_msg 不同的是 check_msg 不会阻塞，如果没有任何消息就立即返回。 
 wait_msg 更适合用于需要确切知道消息到达时的同步操作，而 check_msg 适合于异步、非阻塞的应用场景。 
 # 方法
MQTTClient.set_callback(f) 
 参数 
 f ： 用户定义的函数，它将被设置为MQTT数据接收回调函数。 
 f 函数原型 MQTTClient.cb(topic, msg) 
 topic ： 数据下发的主题名（订阅过的主题名）。字符串类型。 
 msg ：数据下发的消息内容。类型为字符串或字节序列（bytes）。 
 注册 接收回调函数，接收回调函数实际调用在 wait_msg 或者 check_msg 中，因此也不建议回调函数中使用带阻塞操作。 
 注意：为了方便使用，扩展库将 PING 包、 check_msg 、回调函数封装到一个图形块中，所有执行操作均依赖于定时器1，因此需要注意定时器是否冲突。 

## 六、MQTT断开连接 
 
 # 方法
MQTTClient.disconnect() 
 参数 
 无 
 断开与MQTT服务器的连接。 

## 七、遗嘱消息 
 
 # 方法
MQTTClient.set_last_will(topic, msg, retain=False, qos=0) 
 参数 
 topic ： 指定遗嘱消息的主题。字符串类型。 
 msg ：客户端意外断开时要发布的遗嘱消息内容。类型为字符串或字节序列（bytes）。 
 retain ： 设置保留标志（Retain Flag） 
 设为 True ，则消息会被标记为“保留消息”，这意味着它会存储在服务器上，并且新订阅该主题的客户端会立即收到这条消息作为最近一次更新。 
 如果设为 False ，则消息不会被保留，只会在客户端意外断开时发布给当前订阅了该主题的客户端。 
 qos ： 指定服务质量（Quality of Service）级别 
 设置客户端的“遗嘱消息”（Last Will and Testament，简称 LWT）。这是一种MQTT协议特性，允许客户端在意外断开连接时发送一条预定义的消息给服务器。这可以用来通知其他客户端或系统当前客户端已不在线。 
 值得注意的是，遗嘱消息设置需要在 connect 之前使用。 

### 使用示例- BIOT 
 这里是我的电脑的连接参数，每个人都可能不一样，需要打开后自行查看 
 
 MQTT连接前必须保证已经连接2.4G并可以上网的WIFI 
 
 from board import *
import network
from umqtt.simple import MQTTClient
from umqtt.simple import MQTTClient
from machine import Timer
import ubinascii

my_wifi = wifi()
mqtt = MQTTClient('TWEN51','192.168.2.220',1883,'','',30)
mqtt.set_last_will('topic/light', 'set it before connected')

def mqtt_timer_tick(_):
 global _iot_count
 _iot_count = _iot_count + 1
 if _iot_count == 40:
 mqtt.ping()
 _iot_count = 0
 try:
 mqtt.check_msg()
 except:
 pass

_iot_count = 0
mqtt_tim = Timer(1)
mqtt_tim.init(period=500, mode=Timer.PERIODIC, callback=mqtt_timer_tick)

def mqtt_callback(topic, msg):
 global e
 print(''.join([str(x) for x in [topic, ':', msg]]))

mqtt.set_callback(mqtt_callback)

my_wifi.connectWiFi('haoda7', '0123456789')
try:
 mqtt.connect()
 print('Connected')
except:
 print('Disconnected')
mqtt.subscribe('topic/light')
mqtt.publish('topic/light','100')

try:
 mqtt_tim.deinit()
except:
 pass
mqtt.disconnect() 
 BIOT： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 HC-SR04 - 超声波传感器 
 下一篇 阿里云-MQTT
