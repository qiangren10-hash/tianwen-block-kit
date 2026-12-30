# AI新建库 教程 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=ai%2F03-AI%E6%96%B0%E5%BB%BA%E5%BA%93-%E6%95%99%E7%A8%8B

文档 

# AI新建库 教程

 更新于 2026-08-13 · 文档路径 ai/03-AI新建库-教程

# 天问Block「AI做库」通用方法教程 
 本文以给MLX90614 红外测温模块做一个扩展库为例， 详细说明AI做库的具体流程。你可以看到每个通用步骤的具体落地效果。读完本文，你将理解「AI做库」的本质与适用场景，掌握一套可复制、可迁移的做库能力，学会如何与 AI 高效沟通、如何组织库代码、如何验证测试。无论你想为哪款传感器、外设或芯片功能做库，都可以套用这套方法。 
 
## 第一部分：认识「AI做库」功能 

### 1.1 它是什么？ 
 AI做库 是天问Block AI版中的一项智能能力：你只需用 自然语言描述 「想为一个什么模块做库」，AI 编程助手（天问元智）就会自动生成一套 符合规范的标准化用户库 ，自动放到工作区 myLib 目录，之后即可在图形化编程工具箱中拖拽使用。 

### 1.2 它在哪里？ 
 点击天问Block AI版软件界面左下角的添加扩展按钮，任意一个芯片均可。 
 
 点击最上方的AI新建库按钮。 
 
 打开之后界面如下，简单可以分为 初始设置区 、 沟通对话区 以及 测试区 。 

 命名规范 ： 
 模块名：小写 + 连字符，如 tw32f003-mlx90614 
 宏定义：大写 + 下划线，如 MLX90614_ADDR 
 函数名：模块名前缀，如 mlx90614_init() 

## 第二部分：通用的 6 步做库流程 
 这是本文的 核心方法论 。无论做什么库，都按这 6 步推进。 

 ┌────────────┐ ┌────────────┐ ┌────────────┐
│ Step 1 │ → │ Step 2 │ → │ Step 3 │
│ 完成初始设置│ │ AI对话沟通 │ │ 预览库的内容│
└────────────┘ └────────────┘ └────────────┘
 ┌────────────┐ ┌────────────┐ ┌────────────┐
 │ Step 4 │ → │ Step 5 │ → │ Step 6 │
 │ 库的二次修改│ │ 编写调用验证│ │ 导出用户库 │
 └────────────┘ └────────────┘ └────────────┘ 
 
### Step 1：完成初始设置 
 🔧 通用方法 
 做一个扩展库首先需要且必需的是 头文件 ！！ 
 头文件的生成方法有以下几种： 
 
 1. 天问Block的其他芯片中， 有相关的头文件 ，你可以使用AI编程助手， 上传相关附件 ，让AI编程助手生成对应的头文件。以ASRPRO为例，天问官方的头文件地址在D:\twenblock\asrpro\myLib 中。 
 
 2.你手中有硬件厂商的 pdf资料文档 或者相关的头文件，可以使用AI编程助手，在附件中上传硬件相关的技术手册或头文件，并向AI说明要做一个头文件。 
 
 3.你手头没有任何资料，可以 直接用AI编程助手生成 对应的头文件进行调试 

 接下来我会对比这三种方法生成的头文件。 
 首先演示直接使用AI编程助手，生成了MLX90614红外测温模块的头文件。（默认保存到当前主板的mylib下面，也可以存在其他位置） 
 
 🧪 MLX90614 头文件 
 AI编程助手直接生成的头文件 // ============================================
 // 文件名：tw32f003-mlx90614.h
 // 功能：MLX90614 红外测温模块驱动库
 // 通信：I2C（SMBus 兼容）
 // 适用于：TW32F003 (硬件I2C: PA2=SDA, PA3=SCL)
 // ============================================
 #ifndef TW32F003_MLX90614_H
 #define TW32F003_MLX90614_H

 // ========== 头文件导入（依赖注入） ==========
 #include <TWEN32F0xx.h>
 #include "TW32f0xx_HARDIIC.h" // 依赖硬件I2C模块（已提供全局对象 hardiic）

 // ========== 宏定义（常量） ==========
 #define MLX90614_ADDR 0x5A // 默认设备地址(7bit)
 #define MLX90614_READ_CMD 0x01 // 读命令标志(读地址最低位)
 #define MLX90614_TA 0x06 // 环境温度寄存器
 #define MLX90614_TOBJ 0x07 // 物体温度寄存器
 #define MLX90614_SCALE 0.02f // 温度缩放系数(0.02℃/LSB)
 #define MLX90614_ERR_VAL (-999.0f) // 读取失败时的错误标记值

 // ========== 内部工具：CRC8 (PEC) 校验 ==========
 /**
 * @brief 计算 SMBus PEC (CRC8) 校验值
 * @param data 数据数组
 * @param len 数据长度
 * @return CRC8 校验值
 */
 static uint8_t mlx90614_crc8(const uint8_t *data, uint8_t len) {
 uint8_t crc = 0;
 for (uint8_t i = 0; i < len; i++) {
 crc ^= data[i];
 for (uint8_t j = 0; j < 8; j++) {
 if (crc & 0x80) {
 crc = (crc << 1) ^ 0x07; // CRC8多项式 x8+x2+x1+1
 } else {
 crc <<= 1;
 }
 }
 }
 return crc;
 }

 // ========== 工具函数：读取16位原始数据（含PEC校验） ==========
 /**
 * @brief 读取 MLX90614 指定寄存器的 16 位原始数据
 * @param reg 寄存器地址（如 0x07 物体温度、0x06 环境温度）
 * @param ok 输出参数，读取是否成功（true成功 / false失败）
 * @return 16位原始数据；失败时返回0
 */
 static uint16_t mlx90614_read_raw(uint8_t reg, bool *ok = NULL) {
 uint16_t raw = 0;
 uint8_t pec_data[5]; // [写地址, 寄存器, 读地址, 低字节, 高字节]
 uint8_t pec_calc = 0;
 uint8_t pec_recv = 0;
 bool acked = false;

 // 1. 发送起始信号 + 设备写地址
 acked = hardiic.start(MLX90614_ADDR << 1);
 if (!acked) { if (ok) *ok = false; return 0; }
 pec_data[0] = (MLX90614_ADDR << 1);

 // 2. 写入要读取的寄存器地址
 acked = hardiic.write(reg);
 if (!acked) { if (ok) *ok = false; return 0; }
 pec_data[1] = reg;

 // 3. 发送重复起始信号 + 设备读地址
 acked = hardiic.restart((MLX90614_ADDR << 1) | MLX90614_READ_CMD);
 if (!acked) { if (ok) *ok = false; return 0; }
 pec_data[2] = (MLX90614_ADDR << 1) | MLX90614_READ_CMD;

 // 4. 读取低字节(发送ACK)
 raw = hardiic.read(0);
 pec_data[3] = (uint8_t)raw;

 // 5. 读取高字节(发送ACK，因为后面还有PEC要读)
 raw |= (uint16_t)hardiic.read(0) << 8;
 pec_data[4] = (uint8_t)(raw >> 8);

 // 6. 读取PEC校验字节(发送NACK)
 pec_recv = hardiic.read(1);

 // 7. 发送停止信号
 hardiic.stop();

 // 8. 计算并校验PEC
 pec_calc = mlx90614_crc8(pec_data, 5);
 if (pec_recv != pec_calc) {
 if (ok) *ok = false;
 return 0;
 }

 if (ok) *ok = true;
 return raw;
 }

 // ========== 核心API：读取物体温度 ==========
 /**
 * @brief 读取物体表面温度（即被测物体温度）
 * @param unit 温度单位：0=摄氏℃（默认）, 1=华氏℉
 * @return 温度值（带小数，如 36.62）；读取失败返回 -999.0
 */
 static float mlx90614_read_object_temp(uint8_t unit = 0) {
 bool ok = false;
 uint16_t raw = mlx90614_read_raw(MLX90614_TOBJ, &ok);
 if (!ok) return MLX90614_ERR_VAL;

 float temp = (raw * MLX90614_SCALE) - 273.15f;
 if (unit == 1) {
 temp = temp * 9.0f / 5.0f + 32.0f;
 }
 return temp;
 }

 // ========== 核心API：读取环境温度 ==========
 /**
 * @brief 读取环境温度（传感器自身周围温度）
 * @param unit 温度单位：0=摄氏℃（默认）, 1=华氏℉
 * @return 温度值（带小数）；读取失败返回 -999.0
 */
 static float mlx90614_read_ambient_temp(uint8_t unit = 0) {
 bool ok = false;
 uint16_t raw = mlx90614_read_raw(MLX90614_TA, &ok);
 if (!ok) return MLX90614_ERR_VAL;

 float temp = (raw * MLX90614_SCALE) - 273.15f;
 if (unit == 1) {
 temp = temp * 9.0f / 5.0f + 32.0f;
 }
 return temp;
 }

 // ========== 初始化函数 ==========
 /**
 * @brief 初始化 MLX90614 模块
 * @param speed I2C通信速率（默认100000Hz，即100kHz）
 * 若通信不稳定，可尝试降到 25000Hz(SMBus标准速率)
 */
 static void mlx90614_init(uint32_t speed = 100000) {
 hardiic.begin(speed); // 初始化硬件I2C
 }

 #endif // TW32F003_MLX90614_H 

 接着演示利用pdf文档资料，生成对应的头文件： 

 🧪 MLX90614 头文件 
 根据手册生成的头文件 #ifndef _TW32F0XX_MLX90614_H_
 #define _TW32F0XX_MLX90614_H_

 #include <TW32f0xx.h>
 #include "wiring.h"
 #include "TW32f0xx_SOFTIIC.h"

 //============================================================================
 // MLX90614 红外测温模块（软件IIC驱动）
 // 说明：
 // - 使用软件IIC，SDA/SCL引脚可任意指定
 // - 默认7位从机地址 0x5A（写0xB4，读0xB5）
 // - 温度分辨率 0.02°C
 // - RAM 寄存器地址：
 // 0x06 = 环境温度 TA
 // 0x07 = 物体温度 TOBJ1
 // 0x08 = 物体温度 TOBJ2（双区）
 // - 支持 PEC（CRC-8）校验
 //============================================================================

 //------------------- 设备地址定义 -------------------
 #define MLX90614_I2C_ADDR 0x5A // 7位从机地址(默认)
 #define MLX90614_ADDR_W 0xB4 // 写地址 = (0x5A<<1)|0
 #define MLX90614_ADDR_R 0xB5 // 读地址 = (0x5A<<1)|1

 //------------------- RAM 寄存器地址 -------------------
 #define MLX90614_RAM_RAWIR1 0x04 // 原始红外数据通道1
 #define MLX90614_RAM_RAWIR2 0x05 // 原始红外数据通道2
 #define MLX90614_RAM_TA 0x06 // 环境温度
 #define MLX90614_RAM_TOBJ1 0x07 // 物体温度1
 #define MLX90614_RAM_TOBJ2 0x08 // 物体温度2

 //------------------- EEPROM 寄存器地址 -------------------
 #define MLX90614_EEPROM_TOMAX 0x00 // 物体温度上限
 #define MLX90614_EEPROM_TOMIN 0x01 // 物体温度下限
 #define MLX90614_EEPROM_PWMCTRL 0x02 // PWM配置
 #define MLX90614_EEPROM_TARANGE 0x03 // 环境温度范围
 #define MLX90614_EEPROM_EMISS 0x04 // 发射率校正系数
 #define MLX90614_EEPROM_CFG1 0x05 // 配置寄存器1
 #define MLX90614_EEPROM_ADDR 0x0E // SMBus从机地址

 //------------------- 命令定义 -------------------
 #define MLX90614_CMD_RAM_ACCESS 0x00 // RAM访问命令(头部)
 #define MLX90614_CMD_EEPROM_ACC 0x20 // EEPROM访问命令(头部)
 #define MLX90614_CMD_READ_FLAGS 0xF0 // 读标志
 #define MLX90614_CMD_SLEEP 0xFF // 进入睡眠模式

 //============================================================================
 // 类定义
 //============================================================================
 class MLX90614 {
 public:
 MLX90614(uint8_t sdapin, uint8_t sclpin, uint8_t addr = MLX90614_I2C_ADDR);
 void begin(); // 初始化软件IIC
 float readObjectTempC(); // 读物体温度(°C)
 float readAmbientTempC(); // 读环境温度(°C)
 float readObjectTempF(); // 读物体温度(°F)
 float readAmbientTempF(); // 读环境温度(°F)
 uint16_t readRaw(uint8_t reg); // 读16位原始数据
 uint16_t readEmissivity(); // 读发射率(0x0000~0xFFFF)
 bool setEmissivity(uint16_t emissRaw); // 设置发射率
 bool setEmissivity(float emiss); // 设置发射率(0.1~1.0)
 uint8_t readSlaveAddr(); // 读从机地址
 bool setSlaveAddr(uint8_t addr); // 设置从机地址
 bool writeEEPROM(uint8_t reg, uint16_t data);// 写EEPROM(16位)
 bool readFlagBits(uint8_t *flags); // 读状态标志
 void sleep(); // 进入睡眠模式(仅3V版本)

 private:
 KSoftIIC _iic; // 软件IIC对象
 uint8_t _addr_w; // 写地址
 uint8_t _addr_r; // 读地址
 uint8_t _sdapin;
 uint8_t _sclpin;

 uint8_t readByte(uint8_t cmd); // 单字节读(取低8位)
 uint16_t read16(uint8_t cmd); // 读16位数据
 bool write16(uint8_t cmd, uint16_t data); // 写16位数据
 uint8_t crc8(uint8_t *data, uint8_t len); // CRC-8校验(PEC)
 float tempToC(uint16_t raw); // 原始值转摄氏度
 };

 //============================================================================
 // 构造函数
 // 参数: sdapin: SDA引脚; sclpin: SCL引脚; addr: 7位从机地址(默认0x5A)
 //============================================================================
 MLX90614::MLX90614(uint8_t sdapin, uint8_t sclpin, uint8_t addr)
 {
 _sdapin = sdapin;
 _sclpin = sclpin;
 _addr_w = (addr << 1) & 0xFE; // 写地址
 _addr_r = (addr << 1) | 0x01; // 读地址
 }

 //============================================================================
 // 描述: 初始化软件IIC
 //============================================================================
 void MLX90614::begin()
 {
 _iic.begin(_sdapin, _sclpin);
 }

 //============================================================================
 // 描述: CRC-8校验(PEC)，多项式 X8+X2+X1+1 (0x07)
 // 参数: data: 数据指针; len: 数据长度
 // 返回: 校验值
 //============================================================================
 uint8_t MLX90614::crc8(uint8_t *data, uint8_t len)
 {
 uint8_t crc = 0x00;
 for (uint8_t i = 0; i < len; i++) {
 crc ^= data[i];
 for (uint8_t j = 0; j < 8; j++) {
 if (crc & 0x80) {
 crc = (crc << 1) ^ 0x07;
 } else {
 crc <<= 1;
 }
 }
 }
 return crc;
 }

 //============================================================================
 // 描述: 读16位数据(RAM或EEPROM)
 // 参数: cmd: 命令(寄存器地址，含访问类型)
 // 返回: 16位数据
 //============================================================================
 uint16_t MLX90614::read16(uint8_t cmd)
 {
 uint8_t dataL, dataH, pec;
 uint8_t buf[3];

 // 发送起始 + 写地址 + 命令
 if (!_iic.start(_addr_w)) return 0xFFFF;
 if (!_iic.write(cmd)) { _iic.stop(); return 0xFFFF; }

 // 重复起始 + 读地址
 if (!_iic.restart(_addr_r)) { _iic.stop(); return 0xFFFF; }

 // 读低字节(ACK)、高字节(ACK)、PEC(NACK)
 dataL = _iic.read(0);
 dataH = _iic.read(0);
 pec = _iic.read(1);
 _iic.stop();

 // PEC校验(可选开启，此处做校验但容错)
 buf[0] = _addr_w;
 buf[1] = cmd;
 buf[2] = _addr_r;
 buf[3] = dataL;
 buf[4] = dataH;
 if (crc8(buf, 5) != pec) {
 // 校验失败，返回错误标志(高位)
 return 0xFFFF;
 }
 return ((uint16_t)dataH << 8) | dataL;
 }

 //============================================================================
 // 描述: 写16位数据(EEPROM)
 // 参数: cmd: 命令(寄存器地址); data: 要写入的16位数据
 // 返回: true成功, false失败
 //============================================================================
 bool MLX90614::write16(uint8_t cmd, uint16_t data)
 {
 uint8_t dataL = data & 0xFF;
 uint8_t dataH = (data >> 8) & 0xFF;
 uint8_t buf[5];
 uint8_t pec;

 buf[0] = _addr_w;
 buf[1] = cmd;
 buf[2] = dataL;
 buf[3] = dataH;
 pec = crc8(buf, 4);

 if (!_iic.start(_addr_w)) return false;
 if (!_iic.write(cmd)) { _iic.stop(); return false; }
 if (!_iic.write(dataL)) { _iic.stop(); return false; }
 if (!_iic.write(dataH)) { _iic.stop(); return false; }
 if (!_iic.write(pec)) { _iic.stop(); return false; }
 _iic.stop();
 return true;
 }

 //============================================================================
 // 描述: 读单字节(取低8位)
 // 参数: cmd: 命令
 // 返回: 数据
 //============================================================================
 uint8_t MLX90614::readByte(uint8_t cmd)
 {
 return (uint8_t)read16(cmd);
 }

 //============================================================================
 // 描述: 原始值转换为摄氏度
 // 参数: raw: 16位原始数据
 // 返回: 温度(°C)，若错误标志置位返回NaN
 //============================================================================
 float MLX90614::tempToC(uint16_t raw)
 {
 if (raw & 0x8000) {
 // error flag / 负值处理
 // 对于负温度，数据为符号+幅值格式
 uint16_t mag = raw & 0x7FFF;
 return (float)mag * 0.02f - 273.15f;
 }
 return (float)raw * 0.02f - 273.15f;
 }

 //============================================================================
 // 描述: 读取物体温度(°C)
 // 返回: 物体温度
 //============================================================================
 float MLX90614::readObjectTempC()
 {
 uint16_t raw = read16(MLX90614_CMD_RAM_ACCESS | MLX90614_RAM_TOBJ1);
 return tempToC(raw);
 }

 //============================================================================
 // 描述: 读取环境温度(°C)
 // 返回: 环境温度
 //============================================================================
 float MLX90614::readAmbientTempC()
 {
 uint16_t raw = read16(MLX90614_CMD_RAM_ACCESS | MLX90614_RAM_TA);
 return tempToC(raw);
 }

 //============================================================================
 // 描述: 读取物体温度(°F)
 // 返回: 物体温度
 //============================================================================
 float MLX90614::readObjectTempF()
 {
 return readObjectTempC() * 9.0f / 5.0f + 32.0f;
 }

 //============================================================================
 // 描述: 读取环境温度(°F)
 // 返回: 环境温度
 //============================================================================
 float MLX90614::readAmbientTempF()
 {
 return readAmbientTempC() * 9.0f / 5.0f + 32.0f;
 }

 //============================================================================
 // 描述: 读取16位原始数据
 // 参数: reg: RAM寄存器地址(0x04~0x08)
 // 返回: 原始数据
 //============================================================================
 uint16_t MLX90614::readRaw(uint8_t reg)
 {
 return read16(MLX90614_CMD_RAM_ACCESS | (reg & 0x1F));
 }

 //============================================================================
 // 描述: 读取发射率校正系数(EEPROM 0x04)
 // 返回: 发射率原始值(0x0000~0xFFFF)，默认0xFFFF(=1.0)
 //============================================================================
 uint16_t MLX90614::readEmissivity()
 {
 return read16(MLX90614_CMD_EEPROM_ACC | MLX90614_EEPROM_EMISS);
 }

 //============================================================================
 // 描述: 设置发射率(原始值)
 // 参数: emissRaw: 发射率原始值，= round(65535 * ε)
 // 返回: true成功
 //============================================================================
 bool MLX90614::setEmissivity(uint16_t emissRaw)
 {
 // EEPROM写入前需先擦除(写0)
 write16(MLX90614_CMD_EEPROM_ACC | MLX90614_EEPROM_EMISS, 0x0000);
 delay(10);
 return write16(MLX90614_CMD_EEPROM_ACC | MLX90614_EEPROM_EMISS, emissRaw);
 }

 //============================================================================
 // 描述: 设置发射率(浮点)
 // 参数: emiss: 发射率(0.1~1.0)
 // 返回: true成功
 //============================================================================
 bool MLX90614::setEmissivity(float emiss)
 {
 if (emiss < 0.1f) emiss = 0.1f;
 if (emiss > 1.0f) emiss = 1.0f;
 uint16_t raw = (uint16_t)(emiss * 65535.0f);
 return setEmissivity(raw);
 }

 //============================================================================
 // 描述: 读取从机地址(EEPROM 0x0E)
 // 返回: 从机地址LSByte
 //============================================================================
 uint8_t MLX90614::readSlaveAddr()
 {
 return readByte(MLX90614_CMD_EEPROM_ACC | MLX90614_EEPROM_ADDR);
 }

 //============================================================================
 // 描述: 设置从机地址(EEPROM 0x0E)
 // 参数: addr: 新的7位从机地址
 // 返回: true成功
 //============================================================================
 bool MLX90614::setSlaveAddr(uint8_t addr)
 {
 if (addr > 0x7F) return false;
 // 先擦除后写入
 write16(MLX90614_CMD_EEPROM_ACC | MLX90614_EEPROM_ADDR, 0x0000);
 delay(10);
 return write16(MLX90614_CMD_EEPROM_ACC | MLX90614_EEPROM_ADDR, addr);
 }

 //============================================================================
 // 描述: 读状态标志
 // 参数: flags: 输出标志字节
 // bit7=EEBUSY, bit5=EE_DEAD, bit4=INIT(低有效)
 // 返回: true成功
 //============================================================================
 bool MLX90614::readFlagBits(uint8_t *flags)
 {
 if (!_iic.start(_addr_w)) return false;
 if (!_iic.write(MLX90614_CMD_READ_FLAGS)) { _iic.stop(); return false; }
 if (!_iic.restart(_addr_r)) { _iic.stop(); return false; }
 *flags = _iic.read(1); // 读标志字节，NACK结束
 _iic.stop();
 return true;
 }

 //============================================================================
 // 描述: 进入睡眠模式(仅3V版本MLX90614Bxx/Dxx支持)
 // 5V版本(MLX90614Axx)不支持睡眠模式
 //============================================================================
 void MLX90614::sleep()
 {
 uint8_t buf[3];
 uint8_t pec;
 buf[0] = _addr_w;
 buf[1] = MLX90614_CMD_SLEEP;
 pec = crc8(buf, 2);

 if (!_iic.start(_addr_w)) return;
 _iic.write(MLX90614_CMD_SLEEP);
 _iic.write(pec);
 _iic.stop();
 }

 #endif // _TW32F0XX_MLX90614_H_ 

 需要注意的是，头文件这边提示词写好了比库制作那边重要，这边头文件写的好，库制作那边就不用二次对话，基本上一轮就把想要的功能搞定了。这里我们选用根据手册生成的头文件。 

 接下来，在AI新建库界面，选择刚刚的头文件，输入中英文名称、MCU核心、目标语言等，点击 开始生成 按钮。 

### Step 2： AI 对话沟通 
 🔧 通用方法 
 点击生成按钮后，AI会自动开始制作扩展库。 
 
 AI 正常生成后，如下所示；如果需要想要修改，可以和AI继续对话； 
 在右侧检查扩展库，确认没有问题后，可以点击 导出用户库 。 

### Step 3：预览库的内容 
 🔧 通用方法 
 这里的预览是积木预览，拖出积木块即可查看其对应的代码。
 
 如果头文件写的比较好，这里可以一次性到位，基本不用二次修改； 
 如果前面的头文件没有写好， 这里可能还需要补充环境温度读取、发射率配置、错误状态输出等内容，此时我们可以让AI进行二次修改。 
 
### Step 4：库的二次修改 
 🔧 通用方法 
 我们可以对这个库进行二次修改，提出了对应的需求。 
 假设之前头文件没有写清楚所有内容，我们就需要根据实际情况进行修改。 
 例如发射率，不同物体需要有不同的发射率，不然数值会相差很多。 
 人体皮肤： 0.98 （测体温用这个） 
 塑料、木头、布料、水： 0.90~0.96 
 抛光金属（不锈钢、铝）： 0.15‑0.3 （金属反射强，数值很低，不改误差巨大） 
 氧化发黑金属： 0.7‑0.85 

 如果你不确定这个库还缺少了什么，你可以用下面这句话让AI编程助手对它制作的库进行自我评价和修改。 

### Step 5：在主程序中调用并验证 
 🔧 通用方法 
 库做出来后，一定要 写一个调用示例 来验证库是否可用。验证要点： 
 ✅ 头文件能否正确 #include 
 ✅ 每个 API 能否按预期工作 
 ✅ 串口打印 / 显示结果是否符合预期 
 
 我把刚刚的库导出后，导入用户库中。下方是具体的库的指令。 
 
 🧪 MLX90614 演示 
 ：编写一个程序，用MLX90614测温模块来检测人体体温： 
 红外检测的物体温度≠体温。 
 以下程序仅作参考，实际使用需要根据实际情况进行二次修改！！！ 
 
 MLX90614人体测温程序 #include <TWEN32F0xx.h>
 #include "HardwareSerial.h"
 #include "myLib/TW32f0xx_MLX90614.h"

 //==================== 引脚配置（可按需修改） ====================
 // MLX90614 使用软件IIC，SDA/SCL 引脚可任意指定
 #define MLX_SDA PA2
 #define MLX_SCL PA3

 //==================== 体温判断参数 ====================
 #define TEMP_FEVER_THRESHOLD 37.3f // 发热阈值：体温 ≥37.3°C 视为发热
 #define TEMP_LOW_THRESHOLD 35.0f // 低温阈值：体温 <35.0°C 视为体温过低

 // 额头表面温度 → 实际体温 的校准偏移（°C）
 // MLX90614 测量的是额头表面温度，通常比腋下/口腔体温低约 0.5~1.0°C
 #define TEMP_CAL_OFFSET 0.5f

 // 创建 MLX90614 对象（软件IIC）
 MLX90614 mlx90614(MLX_SDA, MLX_SCL);

 int main(void)
 {
 TW32F0xx_init();
 Serial1.begin(9600); // 串口初始化，波特率9600

 mlx90614.begin(); // 软件IIC初始化

 delay(500); // 等待传感器上电稳定

 while(1){
 // 读取额头表面温度（°C）
 float skinTemp = mlx90614.readObjectTempC();
 // 读取环境温度（°C）
 float ambTemp = mlx90614.readAmbientTempC();

 // 读取失败判断：IIC通信异常时返回0xFFFF，换算后约为382°C
 if (skinTemp > 100.0f || skinTemp < -50.0f) {
 Serial1.println("[ERROR] MLX90614 read fail, check wiring!");
 delay(1000);
 continue;
 }

 // 由额头表面温度估算实际体温
 float bodyTemp = skinTemp + TEMP_CAL_OFFSET;

 // 串口输出温度数据
 Serial1.print("Skin: ");
 Serial1.print(skinTemp, 2);
 Serial1.print(" C | Body: ");
 Serial1.print(bodyTemp, 2);
 Serial1.print(" C | Amb: ");
 Serial1.print(ambTemp, 2);

 // 体温状态判断
 if (bodyTemp >= TEMP_FEVER_THRESHOLD) {
 Serial1.println(" C | [FEVER] 发热");
 } else if (bodyTemp < TEMP_LOW_THRESHOLD) {
 Serial1.println(" C | [LOW] 体温过低");
 } else {
 Serial1.println(" C | [NORMAL] 正常");
 }

 delay(1000); // 每秒检测一次
 }
 return 1;
 } 
 
### Step 6：编译 + 烧录验证 
 🔧 通用方法 
 代码验证无误后，进入编译和烧录环节，这是做库流程的 收尾关卡 ： 
 # 编译
cd /d "{工作区}" && build.bat

# 烧录
cd /d "{工作区}" && flash.bat 
 🧪 MLX90614 演示 
 运行效果 ：打开串口监视器（9600），可见温度数据，用手靠近传感器温度会变化，实现非接触测温！ 
 注意显示的温度只是物体表面温度，并不能直接等同成人体体温。 
 不同的环境要设置不同的偏移量。 
 请务必确认，提供的资料文件和硬件是同一种；比如本文提到的90614，就有很多种型号，每个型号的从机地址是不一样的，需要按照实际硬件去修改程序。 

## 第三部分：通用检查清单 
 做任何库，完成后都可以对照这份清单进行自查： 
 检查项 
 说明 
 
 头文件在 myLib/ 下 
 路径正确 
 
 仅为 .h 格式 
 无 .c/.cpp 
 
 函数实现都在头文件 
 头内联 
 
 依赖模块已确认可用 
 无缺失依赖 
 
 说明文档已创建 
 modules/<名>/readme.md 
 
 编译通过 
 无 Error 
 
 烧录运行正常 
 结果符合预期 

## 第四部分：常见问题（FAQ） 
 Q1：如何确定一个模块该不该做库？ 
 当某个硬件/功能需要反复使用，且逻辑较复杂时，就应该做成库，实现「一次做库，处处调用」。 

 Q2：库函数太多怎么办？ 
 通用方法：可拆分为多个头文件，但必须全部是 .h ，通过 #include 相互引用。 

 Q3：做库时底层依赖不确定怎么办？ 
 通用方法：先 list_libraries 扫描，若缺少所需模块，可按规范自行创建底层模块，再让新库依赖它。 

 Q4：做出来的库效果不好怎么办？ 
 通用方法：优先调整参考的头文件。头文件非常重要，另外哪怕是厂商提供了头文件，也需要使用AI编程助手，对当前芯片做适配。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 AI编程助手使用技巧 
 下一篇 Models技能制作指南
