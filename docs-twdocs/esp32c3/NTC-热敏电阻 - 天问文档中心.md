# NTC-热敏电阻 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F10-NTC-%E7%83%AD%E6%95%8F%E7%94%B5%E9%98%BB

文档 

# NTC-热敏电阻

 更新于 2025-01-15 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/10-NTC-热敏电阻

 NTC热敏电阻（Negative Temperature Coefficient Thermistor）是一种温度敏感型的电阻器，其电阻值随着温度的升高而降低。NTC热敏电阻通常由半导体材料制成，如锰、镍、铜和铁等金属氧化物的陶瓷混合物。 
 NTC热敏电阻的主要特性是它的电阻温度系数为负值，这意味着当环境温度上升时，它的电阻会减少；反之，当温度下降时，电阻会增加。这种性质使得NTC热敏电阻非常适合用于温度测量、温度补偿和温度控制应用中。 
 资料 
 PDF 📎NTC模块.pdf 点击下载 · PDF 文件 ↓ 

# 一、 NTC初始化 
 
 class ESP32_NTC.ntc(NTCpin) 
 参数 
 NTCpin ：引脚值，必须为adc引脚，可取值为0-4，分别代表ADC1_0到ADC1_4。 
 
# 二、 NTC读取温度 
 
 ntc.ntc_read_temp() 
 返回值： 温度值(单位：℃)，可以测量的温度值在(-10℃-60℃)。 
 使用示例 
 
 import ESP32_NTC
import time

ntc = ESP32_NTC.ntc(4)

while True:
 print(ntc.ntc_read_temp())
 time.sleep(1) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 ST7735S - TFT_SPI彩屏 
 下一篇 Ultrasonic-好搭超声波传感器
