# 02 主板与芯片对照

## 芯片标识（MCP 的 chip 参数）

调用官方 MCP 的 `example_*` / `manual_*` 工具时，`chip` 必须用天问硬件英文标识，大小写不敏感但必须精确匹配。实测支持的标识：

| chip 标识 | 说明 | 典型应用 |
| --- | --- | --- |
| `stc8` | STC8 系列（STC8H8K64U 等） | 通用 51 开发 |
| `stc12` | STC12 系列 | 传统 51 |
| `stc15` | STC15 系列 | 传统 51 |
| `stc32g` | STC32G 系列 | 32 位 51 |
| `stc32g144k` | STC32G 大容量版 | 32 位 51 |
| `c51` | 经典 8051 | 入门 |
| `asrpro` | ASRPRO 语音芯片（32 位 RISC-V + NPU） | 离线语音识别 |
| `esp32c3` | ESP32-C3 RISC-V | WiFi/蓝牙 IoT |
| `ch32v003` | CH32V003 RISC-V | 低成本 MCU |
| `ch32v103` | CH32V103 RISC-V | 通用 RISC-V |
| `apm32f103` | APM32F103 ARM Cortex-M3 | STM32 兼容 |
| `tw32f003` | 天问 32F003 | — |
| `vision` | Vision 系列 | — |
| `PriStBoard` | 私有主板 | — |
| `wulink_python` | WuLink Python | — |

## 高频坑点

- `stc8h` / `STC8H` 无效，正确是 `stc8`。天问商品名"天问51-Core（STC8H8K64U）"对应 MCP 标识 `stc8`。
- 传错标识时，MCP 会返回完整支持列表（这也是动态确认支持芯片的方法）。
- 不同芯片的寄存器、API、引脚定义完全不同，代码不可跨芯片照搬。

## edittype（.hd 工程元数据）

`.hd` 文件尾部的 `<!-- edittype="..." -->` 标注图形工程对应的主板类型。实测 ASRPRO 工程为 `asr_pro`。其它主板的 edittype 值需从该主板的真实 .hd 样本读取确认。

## 本机已安装主板（实测）

`C:\twenblock` 下的主板目录：ESP32C3、apm32f103、asrpro、c51、ch32v003、ch32v103、stc12、stc15、stc32g、stc32g144k、tw32f003、twen（STC8 工作区）。当前配置 `board_config.json` 指向 `asrpro`，模式 `block`。
