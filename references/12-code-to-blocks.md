# 12 字符编程 → 图形编程（逆向转换）

把 C/C++ 代码反推回 .hd 图形工程。天问软件自己不支持（官方说明书明写字符切图形会丢代码），但代码是模板化生成的，有抓手可逆向。

## 结论先行：可逆性边界

| 类别 | 可逆性 | 例子 |
| --- | --- | --- |
| 语音伪注释 | 高保真 100% | `//{speak:...}`、`//{ID:...}`、`//{playid:...}` 是块参数的原样序列化，直接反解 |
| 控制结构 | 高保真 | `switch(snid){case N:}` → controls_switch_case + asr_snid；`if(snid==N)` → controls_if |
| 标准动作调用 | 高保真（已支持的块） | digitalWrite → gpio_digitalw；pwm_set_duty → pwm_duty；PWM_enble → pwm_init；servo → servo_write |
| 引脚初始化 | 近似 | pinMode/setPinFun → hardware_init + gpio_funmode_setup |
| 块坐标 x/y | 丢失重排 | 布局信息不写进代码，按堆栈顺序重新排布 |
| 块 id | 重新生成 | 随机串，不影响功能 |
| 自由文本/自定义变量/复杂表达式 | 不可还原 | (template 里没保留块形态) 需人工核对，工具会标注 |

一句话：天问自己生成的代码能高保真逆向；纯手写 C 代码只能近似，别指望 100%。

## 原理

正向：图形块 →(generator JS)→ C 代码。每个块在 `C:\twenblock\app\dist\<主板>\haodabit_blocks\generators\*.js` 里有生成函数。逆向就是把生成规则反过来用。

关键发现：语音配置的 `//{...}` 伪注释信息完整保留。例如 asr_id 块的 generator：
```js
//{ID:{id},keyword:"{leibie}",ASR:"{ASR}",ASRTO:"{huifu}"}
```
看到这行注释就能精确还原出 asr_id 块的 4 个字段值。同理 speak/playid。

控制结构和动作调用按 generator 模板反查：
- `digitalWrite(PIN,hg)` → gpio_digitalw 块（PIN/pins_digital shadow，hg/pins_value shadow）
- `pwm_set_duty(PWM,duty,maxduty)` → pwm_duty 块（PWM 是 field，duty/maxduty 是 math_number value）
- `switch(snid){case N:...}` → controls_switch_case（mutation elseif=N）+ asr_snid + math_number

## 用法

```bash
# 在技能目录（插件/技能包里）执行，脚本都在 scripts/ 下
python scripts/c2hd.py scripts/sample_asrpro.cpp output.hd

# 演示（内置范例，输出 c2hd_demo.hd）
python scripts/c2hd.py --demo

# 指定主板（默认 asrpro）
python scripts/c2hd.py in.cpp out.hd --chip stc8
```

> 仓库开发目录里的等价写法：`python scripts/c2hd.py sample_asrpro.cpp output.hd`

生成后用 `python scripts/hd_lint.py output.hd` 校验结构，再在天问Block里"打开项目"加载，检查积木是否正确。

## 往返验证

`scripts/verify_roundtrip.py` 验证关键配置是否保真：
```bash
python scripts/verify_roundtrip.py scripts/sample_asrpro.cpp scripts/c2hd_test.hd
```
实测 LED 范例：语音配置、词条 ID、GPIO 动作、switch 分支值 4 项全部 OK。

## 业内参考（可行性佐证）

- MakeCode(micro:bit)：JS↔积木双向，但只对自己生成的 JS 有效
- BlocksIDE：acorn 解析 JS 成 AST 再生成 Blockly XML
- BlockMirror / @pi-top/blockly：Python→积木
- Blockly-Blocks-Converter：C/Spin/Forth → BlocklyProp 块
- Blockly 官方不支持代码转积木，需自写解析器

常见共识：图形→代码无损，代码→图形因信息丢失只能对"自己生成的规范代码"高保真还原。本实现针对天问 ASRPRO 做到这一点。

## 当前支持范围

主板：asrpro（STC8/STC32G 等其它主板结构类似，可扩展）。
还原块：asr_speak / asr_welcom / asr_sleep / asr_id / gpio_digitalw / pwm_duty / pwm_init / servo_write / controls_switch_case / controls_if / asr_snid / math_number / logic_compare / procedures_defnoreturn。
其它块可参照 generator 规则扩展 parse_actions。
