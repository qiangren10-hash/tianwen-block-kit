# NTP — 时间同步 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F33-NTP---%E6%97%B6%E9%97%B4%E5%90%8C%E6%AD%A5

文档 

# NTP — 时间同步

 更新于 2024-12-26 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/33-NTP---时间同步

 该模块用于时间同步,提供准确时间，国际标准时间(UTC)。 
 什么是NTP 
 Network Time Protocol（NTP）是用来使计算机时间同步化的一种协议，它可以使计算机对其服务器或时钟源（如石英钟，GPS等等)做同步化。它可以提供高精准度的时间校正。 

# 方法 

## 一、 同步网络时间 
 
 ntptime.settime(timezone=8, server='ntp.ntsc.ac.cn') 
 参数 
 timezone ：时区时间差，默认为东八区，补偿8小时。 
 server ： 可自行指定授时服务器,server为字符串类型。默认授时服务器为"ntp.ntsc.ac.cn"。 
 
### 使用示例 
 
 from machine import RTC
import ntptime
import network

rtc = RTC()

print('同步前本地时间:%d年%d月%d日%d时%d分%d秒' % (rtc.datetime()[0], rtc.datetime()[1], rtc.datetime()[2], rtc.datetime()[4], rtc.datetime()[5], rtc.datetime()[6]))
ntptime.settime(8,"time.windows.com")
print('同步后本地时间:%d年%d月%d日%d时%d分%d秒' % (rtc.datetime()[0], rtc.datetime()[1], rtc.datetime()[2], rtc.datetime()[4], rtc.datetime()[5], rtc.datetime()[6])) 
 运行结果: 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 WDT – 看门狗 
 下一篇 扩展类库
