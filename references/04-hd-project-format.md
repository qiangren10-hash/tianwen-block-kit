# 天问Block 图形工程 .hd 文件格式（Blockly XML）

天问Block 的"图形编程"工程保存为 `.hd` 文件，本质是标准 Blockly XML 序列化文本（UTF-8），完全可读可写。这意味着可以直接生成/修改图形块工程，导入软件后即为图形编程模式。

## 文件整体结构

```xml
<xml xmlns="http://www.w3.org/1999/xhtml">
  <block type="setup" id="..." x="0" y="0"> ... </block>
  <block type="hardware_init" id="..." x="-4" y="248"> ... </block>
  <block type="..." ...> ... </block>
</xml>
<!-- edittype="asr_pro" -->
<!-- officialLib="[{"id":154,"version":"0.0.3"},{"id":725,"version":"0.0.2"}]" -->
<!-- personalLib="[]" -->
```

- 根元素固定：`<xml xmlns="http://www.w3.org/1999/xhtml">`
- 每个顶层 block 是一个独立图形块堆栈，`id` 为任意唯一字符串（可用随机字符），`x/y` 为画布坐标（纵向排布递增）。
- XML 后紧跟三行 HTML 注释元数据（可选但建议保留）：
  - `edittype`：主板类型标识，如 `asr_pro`（ASRPRO）、`ch32v003`（CH32V003）；**AI 读 .hd 时先看此标记判断板型**，块集合随板型变化
  - `officialLib`：官方库引用，**唯一正确写法是 canonical 对象数组**：`[{"id":154,"version":"0.0.3"}]`（id 为数字、version 为字符串，version 以 `libinfo`/42 号表为准，由工具回填）。裸 id 数组 `[154, 725]`、字符串 id `{"id":"154",...}` 属历史格式，**禁止生成**；不用库时写空数组 `[]`。
  - `personalLib`：个人库 id 列表 JSON 数组

> **跨板型验证（2026-12-16）**：官方 CH32V003 迷你时钟工程（`golden-samples/mini_clock-ch32v003-official.hd`）实测与 ASRPRO 的 XML 结构完全同构（block/value/shadow/field/next），本篇读写方法跨板型通用；差异只在块集合（ch32v003 用 `gpio_port_config`/`twen32_WritePin` 等）与扩展库块（如 `pcf8563_read`，块名与扩展库 blocks.js 的 `Blockly.Blocks['...']` 一致）。扩展库块定义见 `_blocks_raw.json` 的 `official-extension` 分组。

## 块的连接结构（Blockly 标准）

- `<field name="X">值</field>`：块上的可编辑字段（下拉/输入）
- `<value name="IN"><block .../></value>`：值输入槽（可嵌表达式块）
- `<statement name="DO"><block .../></statement>`：语句输入槽（可嵌语句块，如循环体、函数体）
- `<next><block .../></next>`：顺序连接的下一块
- `<shadow type="...">`：默认占位值（当 value 槽未接真实块时生效）
- 表达式块用 `<value name="A"><block .../></value>` / `<value name="B">` 接左右操作数

## ASRPRO 常用块类型与字段（来自真实工程样本）

| 块 type | 作用 | 关键 field / value |
| --- | --- | --- |
| `setup` | 主程序入口（对应 ASR_CODE） | statement `DO` |
| `hardware_init` | 硬件初始化 | statement `DO` |
| `asr_speak` | 播报音色/音量/语速 | `VOICE_SET`(如"小蝶-清新女声"), `vol`, `speed` |
| `asr_welcom` | 欢迎语 | `NAME` |
| `asr_sleep` | 退出语 | `NAME` |
| `asr_id` | 唤醒词/命令词定义 | `ASR`(词条), `leibie`(唤醒词/命令词), `huifu`(应答), `id`(识别ID数字) |
| `vol_set` | 音量设置 | value `num` |
| `asr_volume_settings` | 音量相关设置 | — |
| `procedures_defnoreturn` | 无返回值函数定义 | statement `DO`（函数体） |
| `controls_switch_case` | switch 分支 | 配合 `asr_snid` |
| `asr_snid` | 当前识别ID值 | 表达式块 |
| `controls_if` | 如果判断 | value `IF0`, statement `DO0` |
| `logic_compare` | 逻辑比较 | `OP`(EQ等), value `A`/`B` |
| `math_number` | 数字 | field `NUM`（shadow 常用） |
| `gpio_digitalw` | 数字口写 | value `PIN`(pins_value/pins_number), value `hg`(0/1) |
| `gpio_funmode_setup` | 引脚功能模式设置 | — |
| `vol_set` | 音量 | value `num` |
| `block_with_textarea` | 注释块（生成 // 注释） | field `input`（注释文本，可写 `//...`） |
| `variables_declare` | 变量声明 | — |
| `asr_speak` 等语音块 | — | — |

 pins 槽常用块类型：
- `pins_number` / `pins_value`：`field name="PIN"` 存引脚号字符串（如 "4"、"PA_1"、"P1_7"）
- `pins_value` 也用于高低电平 0/1

## 生成 / 修改方法

1. 生成新工程：按上述结构拼 XML 字符串，块 id 用唯一随机串，顶层块 x/y 纵向递增（如 0, 248, 496...），尾部加三行元数据注释。
2. 修改现有工程：用 XML 解析库（如 Python `xml.etree.ElementTree`）读取，定位 `<field>` 改文本、增删 `<block>`，再写回；注意保留尾部注释（ElementTree 默认会丢注释，需特殊处理或字符串层面修改）。
3. 交付：把生成的 `.hd` 放到 D 盘（用户习惯），告知用户在天问Block里"打开项目"加载。
4. 校验：XPath 检查根元素、块 type 是否为该主板支持的块、id 唯一、必填 field 是否存在；不确定块类型时先读官方范例或已存在的 .hd 对照。

## 样本位置（用户本机）

- 教学示例工程（本地目录）：加湿器.hd、控制电机.hd、控制制雾器.hd、ASRPROV5.0出厂例程0915.hd
- 本地示例：舵机测试.hd、狗.hd 等多个真实工程（路径因人而异）
- 生成块对照代码时，优先参考这些真实样本里的块写法，避免臆造块类型。

## 注意

- 不是所有 .hd 都有内容：部分文件（如示例 狗.hd）也可能为空，打开可能是空工程。
- ASRPRO 工程的 ASR_CODE 入口固定为 `setup` 块；识别回调逻辑放 `procedures_defnoreturn` + `controls_switch_case(asr_snid)` 或 `controls_if(logic_compare(asr_snid))`。
- 字符模式 vs 图形模式：同一工程，图形块在工作区，右侧实时生成 C/C++；改图形块即改代码。生成的 .hd 只含图形块，编译产物（hex/bin）在主板目录 out/ 下。
# 天问Block 图形工程 .hd 文件格式（Blockly XML）

天问Block 的"图形编程"工程保存为 `.hd` 文件，本质是标准 Blockly XML 序列化文本（UTF-8），完全可读可写。这意味着可以直接生成/修改图形块工程，导入软件后即为图形编程模式。

## 文件整体结构

```xml
<xml xmlns="http://www.w3.org/1999/xhtml">
  <block type="setup" id="..." x="0" y="0"> ... </block>
  <block type="hardware_init" id="..." x="-4" y="248"> ... </block>
  <block type="..." ...> ... </block>
</xml>
<!-- edittype="asr_pro" -->
<!-- officialLib="[{"id":154,"version":"0.0.3"},{"id":725,"version":"0.0.2"}]" -->
<!-- personalLib="[]" -->
```

- 根元素固定：`<xml xmlns="http://www.w3.org/1999/xhtml">`
- 每个顶层 block 是一个独立图形块堆栈，`id` 为任意唯一字符串（可用随机字符），`x/y` 为画布坐标（纵向排布递增）。
- XML 后紧跟三行 HTML 注释元数据（可选但建议保留）：
  - `edittype`：主板类型标识，如 `asr_pro`（ASRPRO）、`ch32v003`（CH32V003）；**AI 读 .hd 时先看此标记判断板型**，块集合随板型变化
  - `officialLib`：官方库引用，**唯一正确写法是 canonical 对象数组**：`[{"id":154,"version":"0.0.3"}]`（id 为数字、version 为字符串，version 以 `libinfo`/42 号表为准，由工具回填）。裸 id 数组 `[154, 725]`、字符串 id `{"id":"154",...}` 属历史格式，**禁止生成**；不用库时写空数组 `[]`。
  - `personalLib`：个人库 id 列表 JSON 数组

> **跨板型验证（2026-12-16）**：官方 CH32V003 迷你时钟工程（`golden-samples/mini_clock-ch32v003-official.hd`）实测与 ASRPRO 的 XML 结构完全同构（block/value/shadow/field/next），本篇读写方法跨板型通用；差异只在块集合（ch32v003 用 `gpio_port_config`/`twen32_WritePin` 等）与扩展库块（如 `pcf8563_read`，块名与扩展库 blocks.js 的 `Blockly.Blocks['...']` 一致）。扩展库块定义见 `_blocks_raw.json` 的 `official-extension` 分组。

## 块的连接结构（Blockly 标准）

- `<field name="X">值</field>`：块上的可编辑字段（下拉/输入）
- `<value name="IN"><block .../></value>`：值输入槽（可嵌表达式块）
- `<statement name="DO"><block .../></statement>`：语句输入槽（可嵌语句块，如循环体、函数体）
- `<next><block .../></next>`：顺序连接的下一块
- `<shadow type="...">`：默认占位值（当 value 槽未接真实块时生效）
- 表达式块用 `<value name="A"><block .../></value>` / `<value name="B">` 接左右操作数

## ASRPRO 常用块类型与字段（来自真实工程样本）

| 块 type | 作用 | 关键 field / value |
| --- | --- | --- |
| `setup` | 主程序入口（对应 ASR_CODE） | statement `DO` |
| `hardware_init` | 硬件初始化 | statement `DO` |
| `asr_speak` | 播报音色/音量/语速 | `VOICE_SET`(如"小蝶-清新女声"), `vol`, `speed` |
| `asr_welcom` | 欢迎语 | `NAME` |
| `asr_sleep` | 退出语 | `NAME` |
| `asr_id` | 唤醒词/命令词定义 | `ASR`(词条), `leibie`(唤醒词/命令词), `huifu`(应答), `id`(识别ID数字) |
| `vol_set` | 音量设置 | value `num` |
| `asr_volume_settings` | 音量相关设置 | — |
| `procedures_defnoreturn` | 无返回值函数定义 | statement `DO`（函数体） |
| `controls_switch_case` | switch 分支 | 配合 `asr_snid` |
| `asr_snid` | 当前识别ID值 | 表达式块 |
| `controls_if` | 如果判断 | value `IF0`, statement `DO0` |
| `logic_compare` | 逻辑比较 | `OP`(EQ等), value `A`/`B` |
| `math_number` | 数字 | field `NUM`（shadow 常用） |
| `gpio_digitalw` | 数字口写 | value `PIN`(pins_value/pins_number), value `hg`(0/1) |
| `gpio_funmode_setup` | 引脚功能模式设置 | — |
| `vol_set` | 音量 | value `num` |
| `block_with_textarea` | 注释块（生成 // 注释） | field `input`（注释文本，可写 `//...`） |
| `variables_declare` | 变量声明 | — |
| `asr_speak` 等语音块 | — | — |

 pins 槽常用块类型：
- `pins_number` / `pins_value`：`field name="PIN"` 存引脚号字符串（如 "4"、"PA_1"、"P1_7"）
- `pins_value` 也用于高低电平 0/1

## 生成 / 修改方法

1. 生成新工程：按上述结构拼 XML 字符串，块 id 用唯一随机串，顶层块 x/y 纵向递增（如 0, 248, 496...），尾部加三行元数据注释。
2. 修改现有工程：用 XML 解析库（如 Python `xml.etree.ElementTree`）读取，定位 `<field>` 改文本、增删 `<block>`，再写回；注意保留尾部注释（ElementTree 默认会丢注释，需特殊处理或字符串层面修改）。
3. 交付：把生成的 `.hd` 放到 D 盘（用户习惯），告知用户在天问Block里"打开项目"加载。
4. 校验：XPath 检查根元素、块 type 是否为该主板支持的块、id 唯一、必填 field 是否存在；不确定块类型时先读官方范例或已存在的 .hd 对照。

## 样本位置（用户本机）

- 教学示例工程（本地目录）：加湿器.hd、控制电机.hd、控制制雾器.hd、ASRPROV5.0出厂例程0915.hd
- 本地示例：舵机测试.hd、狗.hd 等多个真实工程（路径因人而异）
- 生成块对照代码时，优先参考这些真实样本里的块写法，避免臆造块类型。

## 注意

- 不是所有 .hd 都有内容：部分文件（如示例 狗.hd）也可能为空，打开可能是空工程。
- ASRPRO 工程的 ASR_CODE 入口固定为 `setup` 块；识别回调逻辑放 `procedures_defnoreturn` + `controls_switch_case(asr_snid)` 或 `controls_if(logic_compare(asr_snid))`。
- 字符模式 vs 图形模式：同一工程，图形块在工作区，右侧实时生成 C/C++；改图形块即改代码。生成的 .hd 只含图形块，编译产物（hex/bin）在主板目录 out/ 下。


---

# 重要判据：.hd 扩展名 ≠ 图形工程

实测（MRCX 蓝牙信标、Lucian-ming 智能风扇等仓库）：不少 .hd 文件内容是 asr_procode 字符工程（尾注释 edittype="asr_procode"），甚至可能不是天问工程。判据只认文件内容：

1. 尾注释 edittype="xxx" 是唯一权威板型标识。
2. edittype="asr_procode" = 字符编程工程，不是积木图。
3. AI 收到 .hd 先读尾注释判型，再决定按图形规则还是字符规则处理；生成工程时 .hd 一律指图形积木，字符工程要明说。

## 校验工具也认这两种形态（hd_lint.py 双模）

`python hd_lint.py <file.hd>` 自动判形态，不用手动指定：

| 判据 | 形态 | 校验内容 |
|---|---|---|
| 有 `<xml` 或 `<block type=` | 图形积木 | 假块名 / 缺官方库 / 缺个人库 / 库版本 / 字段名与槽位 / XML id 重复 / 跨板型误用 |
| 首行 `#include` 或 `edittype="asr_procode"` | 字符编程（C/C++） | 缺 asr.h/setup.h / API↔头文件对应 / play_audio 异步未等播完 / 手动播 10001 / 唤醒毫秒当秒 / 任务栈过小 / sys_sleep_hook 签名错 / 词条 ID 重复或越界 / ASR_CODE 与 setup 缺失 |

字符模式用 SDK 头文件实锤的传递依赖做判断（asr.h 链式带 system_msg_deal.h→vol_set、wiring.h→setPinFun、command_info.h→prompt_is_playing；play_audio 只在 myLib/asr_event.h、Servo 只在 myLib/asr_servo.h、WS2812 只在 myLib/asr_ws2812.h）。

## 字符工程的词条配置区格式

```c
//{ID:0,keyword:"唤醒词",ASR:"天问五幺",ASRTO:"我在"}
//{ID:1,keyword:"命令词",ASR:"跳个舞",ASRTO:"好的，看我跳舞"}
//{playid:10001,voice:我是丰丰，...}
```

规则：ID 0 固定是唤醒词；命令词 ID 1 起递增；范围 0-499（500 起系统保留）；playid 10001 是开机欢迎语，SDK 自动播，代码里不要重复播。
