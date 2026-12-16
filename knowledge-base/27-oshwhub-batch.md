# 27 · oshwhub 附件批次实录（2026-12-16）

> 来源：用户登录立创开源平台手动下载至 `D:\oshwhub-attachments\`（7 个项目文件夹）。
> 全部 6 个 .hd 经 `hd_tool.py validate` 校验通过。5 个范本已归档 `golden-samples/`。

## 一、逐项目结果

| # | 项目 | 板型 edittype | 块数 | 状态 | 归档 |
| --- | --- | --- | --- | --- | --- |
| 01 | STC激光雕刻机 | **`stc8`** | 374 | ✅ | stc8-laser-engraver-oshwhub.hd |
| 02 | ASRPRO智能语音管家 | asr_pro | 157 | ✅ | （备查原件在 attachments 目录） |
| 03 | 语音交互台灯 | asr_pro | 88 | ✅ | voice-lamp-oshwhub.hd |
| 04 | 深渊镜拾音灯 | **ch32v003** | 433 | ✅ | shenyuanjing-ch32v003-oshwhub.hd |
| 05 | ESP32大杂烩·离线语音模块 | asr_pro | 554 | ✅ | offline-voice-module-oshwhub.hd |
| 07 | ESP32机器狗·robo | asr_pro_e | 10 | ✅ | robo-dog-voice-asrproE-oshwhub.hd |
| 08 | ESP32-C3小智对话机器狗 | — | — | ❌ 未下载（缺少该文件夹） | 待补 |

06 麦轮小车为纯 Arduino .ino 工程（无 .hd），不归档 golden-samples，原件保留在 `D:\oshwhub-attachments\06-`。

## 二、重大验证成果

### 1. STC8 板型实锤（跨板型三连验证收官）

`<!-- edittype="stc8" -->`，374 块。块家族与 51 板通用：`c51_WritePin`(32)、`c51_get_any`(52)。
**c51_get_any / c51_set_any**：巨型万能 IO/引脚读写块，`NAME+NUM` 字段（引脚名+编号），激光雕刻机用它做 X/Y 步进电机脉冲输出。配合 `math_bit` 位运算与 `get_array2_value` 二维数组取值，构成运动控制核心。

至此三种主要板型（asr_pro 系 / ch32v003 / stc8）全部有真实工程验证，04 篇格式规则全板型适用。

### 2. CH32V003 专属 WS2812 家族（新板级块）

`ch32v_ws2812_pixel_init / setbrightness / rainbowcycle / pixel_set_color2 / pixel_show`——RGB 灯带块随板型走，命名前缀 = 板型。AI 生成前先看 edittype，再查对应前缀块。

### 3. 语音台灯：词表同义词设计的最佳教材

17 条命令词中"开灯"有 4 条同义（开灯/把灯打开/打开台灯/开一下灯），"关灯"3 条——比 LedEyes 的同义词对更密集，且附带唤醒词多组并存设计（智能台灯/小爱同学/智能管家）。另见 `gpio_funmode_setup`（IO 功能模式配置块）。

### 4. 离线语音模块：串口协议解析的"重型范本"（554 块，全库最大）

- `type_convert` 用了 **70 次**——字节流→字符串→数值的层层转换，MODBUS/串口仪表解析的标准范式
- `asr_event_play_num`（29 次）——按序号播报，配合动态播报内容
- 9 条命令词全为"查询类"（温湿度/CO2/甲醛/VOC/氮氧化物/时间日期）——**语音问答+传感器读数**的完整闭环：唤醒词"番薯番薯"→问句→asr_snid 命中→读传感器→数值转语音播报

### 5. robo.hd：asr_pro_e 最小完整骨架（10 块）

`asr_easystart_setup + asr_easystart_wakeup + 8×asr_easystart_recognize`——没有比这更干净的 asr_pro_e 模板，适合做"最小可运行"教学样例。ESP32 机器狗用它当语音从机（与木鱼心声范式互证）。

## 三、块库更新

11 个新观测块并入 `corpus-observed` 组（含字段结构反提取）：
`c51_set_any`、`math_bit`(29x)、`controls_repeat1`、`ch32v_ws2812_*`(5种)、`math_map`、`get_array2_value`(二维数组)、`onebutton_interrupt`(单键中断)。
块定义总数 → **3042**。

## 四、待办残留

- 08 号项目（ESP32-C3 小智对话机器狗）附件未下载，见到后补
- 02/05 号范本原件留在 `D:\oshwhub-attachments\`，如需入库可补拷贝
