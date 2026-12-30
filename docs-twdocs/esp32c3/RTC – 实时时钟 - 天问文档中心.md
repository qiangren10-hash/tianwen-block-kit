# RTC – 实时时钟 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F31-RTC-%E2%80%93-%E5%AE%9E%E6%97%B6%E6%97%B6%E9%92%9F

文档 

# RTC – 实时时钟

 更新于 2024-12-23 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/31-RTC-–-实时时钟

## 一、 设置/获取RTC日期和时间 

 # 类
classmachine.RTC(id=0, ...)

# 方法
RTC.datetime([datetimetuple]) 
 获取或设置RTC的日期和时间。 
 参数 
 datetimetuple：如果为空则该方法获取日期和时间。如果为一个8元组则是设置日期和时间。 
 8元组格式为：(年，月，日，周，时，分，秒，分秒)。 图像块只能填入年月日时分秒，周内部会自动计算。 
 返回值 
 如果参数为空，该函数返回获取到的日期和时间(8元组)。如果有参数返回None。 

### 使用示例 
 
 from machine import RTC

rtc = RTC()

rtc.datetime((2024, 12, 2, 0, 15, 6, 0, 0))
print('{:04d}年-{:02d}月-{:02d}日-{:02d}周 {:02d}时:{:02d}分:{:02d}秒'.format(rtc.datetime()[0], rtc.datetime()[1], rtc.datetime()[2], (rtc.datetime()[3]) + 1, rtc.datetime()[4], rtc.datetime()[5], rtc.datetime()[6])) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 socket – 套接字模块 
 下一篇 WDT – 看门狗
