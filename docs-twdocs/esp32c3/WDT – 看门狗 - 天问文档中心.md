# WDT – 看门狗 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F32-WDT-%E2%80%93-%E7%9C%8B%E9%97%A8%E7%8B%97

文档 

# WDT – 看门狗

 更新于 2024-12-23 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/32-WDT-–-看门狗

# 一、 设置看门狗 
 
 # 类
classmachine.WDT(id=0, timeout=5000) 
 参数 
 id ：默认为0，不允许修改。 
 timeout ：看门狗超时时间。 
 返回值 ：无 
 
# 二、 喂狗 
 
 wdt.feed() 
 参数 ：无 
 返回值 ：无 
 
### 使用示例 
 
 from machine import WDT
import time

print('程序运行')
wdt = WDT(timeout=1000)
time.sleep_ms(500)
print('喂狗')
wdt.feed()
time.sleep_ms(1500) 
 终端打印信息如下： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 RTC – 实时时钟 
 下一篇 NTP — 时间同步
