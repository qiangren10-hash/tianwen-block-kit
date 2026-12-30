# 24. 系统级项目档案（豆包交接批次的下载验证记录）

> 2026-12-16 执行豆包交接清单的实录：每个项目记录验证结果、.hd 分析、范式提炼与下载状态。验收标准按豆包要求：原始文件保留、.hd 实测解析、记录主控/外设/协议/模块。

## 已验证入库（golden-samples/，hd_tool.py 全部校验通过）

### 1. 木鱼心声（S 级）⭐ 本批最佳

- 来源：https://github.com/ZZ076150/muyu-xinsheng（233KB，整仓已存 `tools/official-hd/muyu-xinsheng/`）
- 主控阵容：GD32H759（Cortex-M7 @600MHz，RT-Thread 多线程主控）+ K230 视觉（CanMV/MicroPython）+ ESP8266 MQTT 网关 + **ASRPRO 语音从机**
- 外设：42 步进云台（32 细分 6400 脉冲/圈）、MPU6050（I2C 400kHz）、ATGM3365 GPS（NMEA $GNGGA）、淘晶驰串口屏（AA/55 帧，9600）、DY-SV17F MP3（8 字节帧）、红外对射药盒、ESP32-S3 小智 AI 语音
- **.hd 分析**（`muyu-xinsheng-tianwen-asrproE.hd`，15 块，`edittype="asr_pro_e"`）：
  - 结构 = `asr_easystart_setup` + `asr_easystart_wakeup` + 13 × `asr_easystart_serial_rec`
  - **范式：ASRPRO 作串口语音从机**——收到 ESP8266 软串口下发的单字符（HEX，如 'f'）→ 回复播报对应话术（"呼叫陪护人员"）。AI 设计"主控+语音播报"分工时可照此复用
- 注意：`edittype="asr_pro_e"` 是新板型变体标记（asr_pro_e ≠ asr_pro），两块识别块集合可能不同
- 文档质量：README 级教科书（硬件选型表+接口表+协议帧说明），docs/ 有系统框架图

### 2. 兽装动态发光眼（A 级）

- 来源：https://github.com/FlyingMeow-cn/LedEyesForFursuit（103MB 含结构文件；.hd 已单独取回）
- 主控：ESP32-WROOM-32E + WS2812B 阵列 + **ASRPRO 语音**
- **.hd 分析**（`ledEyes-语音命令识别-asrproE.hd`，63 块，`edittype="asr_pro_e"`）：
  - 结构 = setup + wakeup + 61 × `asr_easystart_recognize`
  - **62 条命令词完整词表**（ASR 字段）：开关/亮度/模式/颜色/速度 五大功能组
  - **词表设计范式（可直接复用）**：每个功能配 2-3 条同义词对（"增大亮度/亮度增大/增加亮度/亮度增加"），同义词字段用空格填充对齐；回复语为空（动作直控 IO/串口不播报）；NAME 字段为识别标识 ID
- WS2812B 彩灯阵列由 ESP32 侧驱动，ASRPRO 只做语音识别并经串口下发——与范式 1 相同的主从分工
- **整仓已下载**（32MB，`tools/official-hd/LedEyesForFursuit/`）：全套硬件资料在 `pic/`（主控板+灯板原理图/PCB、供电框图、外壳结构设计图、安装流程），固件在 `src/`（Arduino/ESP32）
- **⭐ 两端配对验证成功（本批独有）**：ASRPRO .hd 的 43 个串口指令码（0000~0119）与 ESP32 端 `src/voice_msg_hdl.cpp` 的解析分支**一一对应**，构成完整可复现的语音控制系统闭环：
  - **协议设计范式（可直接复用）**：4 位数字码，前两位=功能域、后两位=子命令
    - `0000` 唤醒 / `0011-0012` 风扇开/关
    - `0020-0027` 亮度（重置/最小/关闭/最大/增/减/渐变开/渐变关）
    - `0028-0029` 眨眼开/关；`0030-0032` 亮度档位一/二/三；`0033-0039` 呼吸灯速度×5+开/关
    - `0040-0042` 模式预设（普通/蹦迪/舒缓——一条码触发多参数组合）
    - `0100-0108` 颜色（重置/切换开关/切下一个/速度×5）；`0111-0119` 指定颜色（蓝/蓝紫/紫/粉/红/橙/橙黄/白/绿）
  - **实现方式**：ASRPRO 识别块动作 = `串口打印 4 位码`（Serial2 @ ESP32）→ ESP32 `voiceMsgHandler()` 逐码 if 匹配；另有蓝牙 SerialBT 人读命令通道（`bri 80`/`clr r g b`/`mode dj` 风格）互不干扰
  - **AI 复用要点**：设计"语音主从系统"时，命令码按功能域分段编号 + 模式预设用单码绑定多参数，是经过实战验证的词表-协议-固件三层对齐方法

### 3. ESP32 AI 大模型语音助手（S 级）

- 来源：https://github.com/Explorerlowi/ESP32_AI_LLM（49MB；`binbinsan/ESP32_AI_LLM_POWER` 为其同尺寸副本，判重不另收）
- 主控：ESP32/ESP32-S3 接 15 家大模型（ChatGPT/Claude/讯飞/豆包），连续对话+唤醒+打断+显示+音乐
- **.hd 分析**（`esp32AI助手-asrpro.hd`，72 块，`edittype="asr_pro"`）：
  - 块构成：`asr_id`/`asr_snid`（识别词+ID）×5 组 + `asr_event_serial_print` + `gpio_digitalw` + `block_with_textarea`（字符模式代码嵌入块）×12
  - **范式：ASRPRO 作语音前端命令解析器**——识别到命令词 → 串口打印指令给 ESP32；`block_with_textarea` 证明图形工程内嵌字符代码块的官方形态（12 篇 c2hd 逆向时要注意这种块）

## 验证为误报 / 不收录

- **MCS8051-MCU-**（豆包报"大量 HD 例程"）：GitHub API 文件树核实 **0 个 .hd**，纯 Keil C51 例程。不收录
- ESP32_AI_LLM_POWER：与 ESP32_AI_LLM 同仓库副本，去重
- 立创 8 作品（语音台灯/深渊镜/大杂烩/激光雕刻机等）：附件接口需登录（104001），待人工下载——清单在 23 篇

## 本批新增板型标记

| edittype | 出处 | 说明 |
| --- | --- | --- |
| `asr_pro` | esp32AI助手.hd | 已知 |
| `asr_pro_e` | 木鱼心声、兽装发光眼 | **新**：疑为 ASRPRO 简易模式/新版块集，识别块用 `asr_easystart_recognize`/`asr_easystart_serial_rec`（asr_pro 传统用 `myasr_recognition`/`asr_id`）。两种"识别块家族"并存，AI 生成时按 edittype 选对家族 |

## 范式提炼（AI 复用清单）

1. **语音从机分工**：复杂系统里 ASRPRO 不做主控，只做"识别→串口上报"或"串口→播报"，主控交给 ESP32/GD32/STM32
2. **词表三件套**：`asr_easystart_setup`（音色/音量/上下电播报/引脚初始态一次配齐）→ `wakeup` → N × 识别块；每命令 2-3 条同义词提高命中率
3. **串口指令协议设计**：单字符 HEX（'f'）最简可靠；复杂系统用帧（AA/55、8 字节 DY-SV17F）
4. **图形内嵌代码**：`block_with_textarea` 是图形工程写字符逻辑的官方通道

## 下载状态台账

| 项目 | .hd | 整仓/附件 | 状态 |
| --- | --- | --- | --- |
| 木鱼心声 | ✅ 已验 | ✅ 整仓 233KB | 完成 |
| 兽装发光眼 | ✅ 已验 | 后台整仓下载中（103MB） | .hd 已完成 |
| ESP32_AI_LLM | ✅ 已验 | 后台整仓下载中（49MB） | .hd 已完成 |
| MCS8051 | ✗ 无 | — | 误报结案 |
| 立创 8 作品 | 待登录 | — | 待人工 |
