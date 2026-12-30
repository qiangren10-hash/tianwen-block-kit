# 05 ASRPRO 块类型速查

ASRPRO 是语音识别芯片，图形工程结构最典型。以下块类型来自真实工程样本（舵机测试.hd、加湿器.hd、控制电机.hd、出厂例程.hd）。

## 工程骨架（固定三大顶层块）

一个标准 ASRPRO 语音工程通常有三个顶层堆栈：

1. `setup`（x=0,y=0，statement `DO`）：语音初始化配置链，典型顺序：
   - `asr_speak`（播报设置：`VOICE_SET` 音色、`vol` 音量、`speed` 语速）
   - `asr_welcom`（欢迎语：`NAME`）
   - `asr_sleep`（退出语：`NAME`）
   - 若干 `asr_id`（词条定义）

2. `hardware_init`：硬件初始化，如 `vol_set`（value `num`）。

3. `procedures_defnoreturn`（`NAME=ASR_CODE`，statement `DO`）：识别回调主逻辑，用 `controls_switch_case` 或 `controls_if` 按识别 ID 分发动作。

## 常用块类型与字段

| 块 type | 作用 | 关键 field / value |
| --- | --- | --- |
| `setup` | 语音初始化入口 | statement `DO` |
| `hardware_init` | 硬件初始化 | statement `DO` |
| `asr_speak` | 播报音色/音量/语速 | `VOICE_SET`, `vol`, `speed` |
| `asr_welcom` | 欢迎语 | `NAME` |
| `asr_sleep` | 退出语 | `NAME` |
| `asr_id` | 唤醒词/命令词 | `ASR`(词条), `leibie`(唤醒词/命令词), `huifu`(应答), `id`(数字ID) |
| `asr_snid` | 当前识别ID（表达式） | 常作 switch 的判断值 |
| `vol_set` | 音量设置 | value `num` |
| `procedures_defnoreturn` | 函数定义 | `NAME`, statement `DO`(STACK) |
| `controls_switch_case` | 多分支 | `mutation elseif="N"`, value `IF0/IF1...`, statement `DO1/DO2...` |
| `controls_if` | 如果判断 | value `IF0`, statement `DO0` |
| `logic_compare` | 比较 | `OP`(EQ/NE...), value `A`/`B` |
| `math_number` | 数字常量 | field `NUM`（常作 shadow） |
| `gpio_digitalw` | 数字口写 | value `PIN`(引脚shadow), value `hg`(0=低/1=高) |
| `servo_write` | 舵机角度 | value `ioinput`(引脚), value `num`(角度0-180) |
| `gpio_funmode_setup` | 引脚功能模式 | — |
| `variables_declare` | 变量声明 | — |
| `block_with_textarea` | 注释块 | field `input`（写 `//...` 生成注释） |

pins 槽常用块：`pins_number` / `pins_value`，字段 `PIN` 存引脚号字符串（如 `4`、`PA_1`、`P1_7`）。

## 典型识别分发模式

switch 模式（官方推荐）：
```
procedures_defnoreturn(NAME=ASR_CODE)
  └ controls_switch_case(elseif=3)
      ├ IF0 = asr_snid
      ├ DO1 = servo_write(PIN=1, num=180)   # id=1
      ├ DO2 = servo_write(PIN=1, num=90)    # id=2
      └ DO3 = servo_write(PIN=1, num=0)     # id=3
```

if 模式（更方便复制）：
```
controls_if(IF0 = logic_compare(EQ, asr_snid, math_number(3)))
  └ DO0 = gpio_digitalw(PIN=4, hg=0)
```

## 语音配置伪注释（不可删）

字符视图里形如 `//{speak:小蝶-清新女声}`、`//{vol:10}`、`//{playid:10081,10082}`、`//{ID:0,key:天问五幺}` 的"注释"是编译系统读取的语音配置，看着像注释实为代码，绝不能删。它们由 setup 里的 asr_speak/asr_id 等块自动生成。

## 生成建议

优先用真实工程样本对照块写法，不要凭记忆臆造块 type 或字段名。本机样本见 [04-hd-project-format.md](04-hd-project-format.md) 末尾清单。
