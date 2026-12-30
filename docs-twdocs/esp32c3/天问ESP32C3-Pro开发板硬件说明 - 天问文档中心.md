# 天问ESP32C3-Pro开发板硬件说明 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F01-%E5%A4%A9%E9%97%AEESP32C3-Pro%E5%BC%80%E5%8F%91%E6%9D%BF%E7%A1%AC%E4%BB%B6%E8%AF%B4%E6%98%8E

文档 

# 天问ESP32C3-Pro开发板硬件说明

 更新于 2025-01-03 · 文档路径 esp32c3/02-天问ESP32C3-Pro/01-天问ESP32C3-Pro开发板硬件说明

## 一、产品概述 
 天问ESP32C3-Pro开发板基于ESP32-C3FH4芯片，搭载 RISC-V 32 位单核处理器的极低功耗 SoC，支持 2.4 GHz Wi-Fi (802.11b/g/n) 和 Bluetooth ® 5 (LE)，封装内可叠封 4 MB flash，采用QFN32 (5×5 mm) 封装。 
 天问根据不同需求推出两款开发板，分别为ESP32C3-Pro和ESP32C3-Pro mini。 
 
 【ESP32C3-Pro】 
 
 【ESP32C3-Pro mini】 

## 二、硬件资源 
 相同资源： 
 Wi-Fi 
 • 支持 IEEE 802.11b/g/n 协议 
 • 在 2.4 GHz 频带支持 20 MHz 和 40 MHz 频宽 
 • 支持 1T1R 模式，数据速率高达 150 Mbps 
 • 无线多媒体 (WMM) 
 • 帧聚合 (TX/RX A-MPDU, TX/RX A-MSDU) 
 • 立即块确认 (Immediate Block ACK) 
 • 分片和重组 (Fragmentation and defragmentation) 
 • 传输机会 (Transmit opportunity, TXOP) 
 • Beacon 自动监测（硬件 TSF） 
 • 4 个虚拟 Wi-Fi 接口 
 • 同时支持基础结构型网络 (Infrastructure BSS) Station 模式、SoftAP 模式、Station + SoftAP 模式和混杂模 
 式 
 请注意 ESP32-C3 系列芯片在 Station 模式下扫描时，SoftAP 信道会同时改变 
 • 天线分集 
 • 802.11mc FTM 
 
 蓝牙 
 • 低功耗蓝牙 (Bluetooth LE)：Bluetooth 5、Bluetooth mesh 
 • 高功率模式（20 dBm） 
 • 速率支持 125 Kbps、500 Kbps、1 Mbps、2 Mbps 
 • 广播扩展 (Advertising Extensions) 
 • 多广播 (Multiple Advertisement Sets) 
 • 信道选择 (Channel Selection Algorithm #2) 
 • Wi-Fi 与蓝牙共存，共用同一个天线 
 
 CPU 和存储 
 • 32 位 RISC-V 单核处理器，主频高达 160 MHz 
 • CoreMark ® 分数： 
 – 单核 160 MHz：407.22 CoreMark；2.55 CoreMark/MHz 
 • 384 KB ROM 
 • 400 KB SRAM（其中 16 KB 专用于 cache） 
 • 8 KB RTC SRAM 
 • 封装4M Flash 
 • SPI、Dual SPI、Quad SPI、QPI 接口外接多个 flash 
 • 通过 cache 加速 flash 访问 
 • 支持 flash 在线编程 (ICP) 
 
 高级外设接口 
 • 数字接口： 
 – 3 个 SPI（SPI0 和 SPI1 控制器主要供内部使用，用户只能使用SPI2） 
 – 2 个 UART 
 – I2C 
 – I2S 
 – 红外收发器，2 个发送通道和 2 个接收通道 
 – LED PWM 控制器，多达 6 个通道 
 – 全速 USB 串口/JTAG 控制器 
 – 通用 DMA 控制器 (简称 GDMA)，3 个接收通道和 3 个发送通道 
 – TWAI ® 控制器，兼容 ISO11898-1（CAN 规范 2.0） 
 • 模拟接口： 
 – 2 个 12 位 SAR 模/数转换器，多达 6 个通道（micropython固件只开放了5路） 
 – 温度传感器 
 • 定时器： 
 – 2 个 54 位通用定时器 
 – 3 个数字看门狗定时器 
 – 模拟看门狗定时器 
 – 52 位系统定时器 
 人机交互接口 
 1路红色LED电源指示灯+1路绿色LED用户指示灯 
 1路复位按键+1路BOOT按键 

 ESP32C3-Pro特有资源： 
 0.96寸128x64 单色OLED 
 1路USB转TTL下载调试口 
 2.4G PCB板载天线 
 15路GPIO外部管脚，可复用 
 尺寸49.4x22.1mm 

 ESP32C3-Pro mini特有资源： 
 2.4G 陶瓷天线 
 半孔沉金工艺 
 13路GPIO外部管脚，可复用 
 尺寸23.6x20.3mm 
 
## 三、管脚定义 

## 四、相关资料 
 ESP32C3-Pro开发板原理图请下载天问Block软件，在软件右上角更多栏目里。 
 ZIP 📎天问ESP32C3-Pro开发板CAD尺寸.zip 点击下载 · ZIP 文件 ↓ 

 ZIP 📎ESP32C3-Pro-mini AD库.zip 点击下载 · ZIP 文件 ↓ 

 PDF esp32-c3_datasheet_cn.pdf 点击下载 · PDF 文件 ↓ 

 PDF esp32-c3_technical_reference_manual_cn.pdf 点击下载 · PDF 文件 ↓ 

 乐鑫ESP32C3 IDF编程指南 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 开发工具合集 
 下一篇 天问Block在线版快速上手
