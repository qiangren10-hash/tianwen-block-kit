# 30 - 图形化 .hd 生成模板（照抄骨架，禁止字符编程代替）

本篇是给 AI 照抄的骨架。交付图形工程时，结构、块类型、field 名全部从这里和块速查表里取，不得自由发挥。

## 铁律

1. 用户要程序/工程/.hd，交付的必须是图形化积木工程：`<xml xmlns="http://www.w3.org/1999/xhtml">` 开头的完整 .hd 文本文件，文件末尾必须带 edittype 注释。
2. 严禁拿 C 语言代码（字符编程 / asr_procode）代替图形工程，除非用户明确说"我要字符编程"。
3. 块类型和 field 名必须与块速查表（块速查-asr_pro.md 等）完全一致；速查表里没有的块禁止编造。
4. 每个 <block> 的 id 是随机字符串（12~20 位，可含符号），每个块唯一即可。
5. 生成完自查：xml 开头？edittype 注释？每个 type 在速查表里？field 名拼对？

## ASRPRO 最小可导入骨架（edittype="asr_pro"）

以下是一个能直接导入天问Block 的最小工程，功能：唤醒后说欢迎语，定义"开灯/关灯"两个命令词，ASR_CODE 里按命令词 id 分支控制引脚 2。照此结构替换内容。

```xml
<xml xmlns="http://www.w3.org/1999/xhtml"><block type="setup" id="AbCdEfGh12345" x="0" y="0"><statement name="DO"><block type="asr_speak" id="Bk2CdEfGh34567"><field name="VOICE_SET">程程-标准男童</field><field name="vol">18</field><field name="speed">10</field><next><block type="asr_id" id="Ck3DdEfGh45678"><field name="ASR">智能台灯</field><field name="leibie">唤醒词</field><field name="huifu">我在</field><field name="id">0</field><next><block type="asr_id" id="Dk4EdEfGh56789"><field name="ASR">打开灯光</field><field name="leibie">命令词</field><field name="huifu">灯已打开</field><field name="id">3</field><next><block type="asr_id" id="Ek5FdEfGh67890"><field name="ASR">关闭灯光</field><field name="leibie">命令词</field><field name="huifu">灯已关闭</field><field name="id">4</field></block></next></block></next></block></next></block></next></block></statement></block><block type="hardware_init" id="Fk6GdEfGh78901" x="0" y="400"><statement name="DO"><block type="gpio_funmode_setup" id="Gk7HdEfGh89012"><field name="PIN">2</field><field name="fun">FIRST_FUNCTION/output</field></block></statement></block><block type="procedures_defnoreturn" id="Hk8IdEfGh90123" x="0" y="600"><field name="NAME">ASR_CODE</field><statement name="STACK"><block type="controls_if" id="Ik9JdEfGh01234"><mutation elseif="1"></mutation><value name="IF0"><block type="logic_compare" id="Jk0KdEfGh12345"><field name="OP">EQ</field><value name="A"><block type="asr_snid" id="Kk1LdEfGh23456"></block></value><value name="B"><block type="math_number" id="Lk2MdEfGh34567"><field name="NUM">3</field></block></value></block></value><statement name="DO0"><block type="gpio_digitalw" id="Mk3NdEfGh45678"><value name="PIN"><shadow type="pins_digital" id="Nk4OdEfGh56789"><field name="PIN">2</field></shadow></value><value name="hg"><shadow type="pins_value" id="Ok5PdEfGh67890"><field name="PIN">1</field></shadow></value></block></statement><value name="IF1"><block type="logic_compare" id="Pk6QdEfGh78901"><field name="OP">EQ</field><value name="A"><block type="asr_snid" id="Qk7RdEfGh89012"></block></value><value name="B"><block type="math_number" id="Rk8SdEfGh90123"><field name="NUM">4</field></block></value></block></value><statement name="DO1"><block type="gpio_digitalw" id="Sk9TdEfGh01234"><value name="PIN"><shadow type="pins_digital" id="Tk0UdEfGh12345"><field name="PIN">2</field></shadow></value><value name="hg"><shadow type="pins_value" id="Uk1VdEfGh23456"><field name="PIN">0</field></shadow></value></block></statement></block></statement></block><block type="myasr_while_snid" id="Vk2WdEfGh34567" x="0" y="1200"><value name="snid"><shadow type="asr_selflearning_value" id="Wk3XdEfGh45678"><field name="PIN">0</field></shadow></value><statement name="DO"><block type="asr_speak" id="Xk4YdEfGh56789"><field name="VOICE_SET">程程-标准男童</field><field name="vol">18</field><field name="speed">10</field></block></statement></block></xml>
<!-- edittype="asr_pro" -->
```

结构要点（背下来）：

- 顶层块各带 x="0" y="N" 坐标（y 依次错开 200~400 即可，仅影响画布摆放）。
- 顺序执行的块用 `<next>...</next>` 串成链，最后要补足对应数量的 `</next></block>` 闭合。
- setup/hardware_init 的执行体包在 `<statement name="DO">` 里；if 的分支体在 `<statement name="DO0">` 里；表达式输入（引脚、数值）在 `<value name="...">` 里，内层套 `<shadow type="...">`。
- if 的多分支用 `<mutation elseif="N"></mutation>` 声明分支数，分支名 DO0/DO1/...，条件名 IF0/IF1/...。
- ASRPRO 命令词判断的标准写法：ASR_CODE 函数里 controls_if + logic_compare(EQ) + asr_snid 对比 math_number(命令词 id)。
- 文件末尾注释三件套（没用官方扩展库时 officialLib 写空数组 `[]`，没用个人库时 personalLib 写 `[]`）：
  `<!-- edittype="asr_pro" -->`
  `<!-- officialLib="[]" -->` 或 `<!-- officialLib="[{"id":309,"version":"0.0.3"}]" -->`
  `<!-- personalLib="[]" -->`
  注意：officialLib **唯一正确写法**是对象数组（id 为数字、version 为字符串）；裸 id 数组 `[309]`、字符串 id `{"id":"309",...}` 是历史格式，禁止生成。多个库按实际用到的顺序写进同一行，version 用 `who`/`libinfo` 查到的市场版本。

## 高频块片段（field 名以此为准，详见块速查-asr_pro.md）

```xml
<!-- 延时毫秒 -->
<block type="haodabit_DELAY1" id="随机id"><value name="ioinput"><shadow type="math_number" id="随机id"><field name="NUM">1000</field></shadow></value></block>

<!-- 变量声明（setup 里） -->
<block type="variables_declare" id="随机id"><field name="VAR">亮度</field><field name="ioinput">uint16_t</field><value name="VALUE"><block type="math_number" id="随机id"><field name="NUM">0</field></block></value></block>

<!-- 变量赋值 -->
<block type="variables_set" id="随机id"><field name="VAR">亮度</field><value name="VALUE"><block type="math_number" id="随机id"><field name="NUM">100</field></block></value></block>

<!-- PWM 初始化 + 占空比 -->
<block type="pwm_init" id="随机id"><field name="PWM_NAME">PWM0</field><value name="frea"><shadow type="math_number" id="随机id"><field name="NUM">1000</field></shadow></value><value name="MAX"><shadow type="math_number" id="随机id"><field name="NUM">1000</field></shadow></value><value name="DUTY"><shadow type="math_number" id="随机id"><field name="NUM">0</field></shadow></value></block>
<block type="pwm_duty" id="随机id"><field name="PWM">PWM0</field><value name="duty"><shadow type="math_number" id="随机id"><field name="NUM">500</field></shadow></value><value name="maxduty"><shadow type="math_number" id="随机id"><field name="NUM">1000</field></shadow></value></block>
```

## 常见死法（导入失败/块丢失的原因）

1. 忘了文件末尾 edittype 注释 → 软件不认或按字符工程处理。
2. field 名拼错（如 huifu 写成 reply）→ 块导入后字段空白。
3. 该有 shadow 的 value 里直接放裸块 → 部分版本导入失败。
4. next 链闭合数量不对 → XML 解析报错。
5. 块类型是编的 → 导入后块缺失。
6. 把 C 代码直接存成 .hd → 打开就是字符工程，用户要的是积木，这是最严重的跑偏。

## 其他板型

骨架同源，只是顶层块类型与 edittype 不同：stc8 用 edittype="stc8"，twen_asr 用 myasr_setup 起头（edittype="twen_asr"），asr_pro_e 用 asr_easystart_recognize 起头（edittype="asr_pro_e"）。各板块清单看对应块速查表；没把握时明确告诉用户"该板型模板待补，先给结构思路"，不要硬编。
