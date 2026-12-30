# DHTxx - 温湿度传感器 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F18-DHTxx---%E6%B8%A9%E6%B9%BF%E5%BA%A6%E4%BC%A0%E6%84%9F%E5%99%A8

文档 

# DHTxx - 温湿度传感器

 更新于 2025-01-15 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/18-DHTxx---温湿度传感器

 DHT11和DHT22是一款数字输出的温湿度复合传感器，广泛应用于各种需要测量温度和相对湿度的应用中。它具有简单易用、成本低、可靠性高和长期稳定性好等特点。 
 资料： 
 PDF 📎DHT11产品手册.pdf 点击下载 · PDF 文件 ↓ 

 PDF 📎DHT22产品手册.pdf 点击下载 · PDF 文件 ↓ 

# 一、 DHTXX初始化 
 
 # dht11
class dhtxx.DHT11(pin)

# dht22
class dhtxx.DHT22(pin) 
 参数 
 pin ：引脚对象。 
 
# 二、 DHTXX读取温度/湿度 
 
 # 温度
DHT11.dhtxx_get()["temperature"]
DHT22.dhtxx_get()["temperature"]

# 湿度
DHT11.dhtxx_get()["humidity"]
DHT22.dhtxx_get()["humidity"] 
 使用示例 
 
 import dhtxx
import machine
import time

dhtxx = dhtxx.DHT11(machine.Pin(4))
while True:
 temp = dhtxx.dhtxx_get()["temperature"]
 hum = dhtxx.dhtxx_get()["humidity"]
 print(''.join([str(x) for x in ['温度', temp, '°C', '湿度', hum, '%']]))
 time.sleep(2) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 DS18B20 - 温度传感器 
 下一篇 HC-SR04 - 超声波传感器
