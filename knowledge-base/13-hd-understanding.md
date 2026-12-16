# 13 .hd 文件的两种形态与 AI 理解方法

## 关键：.hd 后缀有歧义

天问Block 里 `.hd` 后缀对应两种完全不同的内容，AI 必须先区分，否则会彻底理解错：

| 形态 | 内容 | 尾部标记 | 怎么判断 |
| --- | --- | --- | --- |
| 图形工程 | Blockly XML，`<xml xmlns=...>` 开头 | `<!-- edittype="asr_pro" -->` | 文件开头是 `<xml` |
| 字符工程 | 纯 C/C++ 代码 | `/** edittype="asr_procode" */` | 文件开头是 `#include` |

用 `universal/hd_understand.py <文件.hd>` 自动识别并生成理解报告，加 `--json` 得机器可读结构。

## 图形工程怎么读

- 每个 `<block type="...">` 是一个积木，type 是标识符（对照文档 10 的块注释手册）。
- `<field name="X">值</field>` 是块上的参数。
- `<value name="IN">` 值输入槽（嵌表达式块）；`<statement name="DO">` 语句槽（嵌语句块）；`<next>` 顺序连接的下一块。
- 顶层块就是工作区里独立的一摞积木，x/y 是画布坐标。
- 常见结构：setup(主入口) / hardware_init(初始化) / procedures_defnoreturn(函数) 三大块。

## 字符工程怎么读

字符工程不是"随便写的 C"，而是天问 SDK 约定的结构。读懂要点：

1. 语音配置在 `//{...}` 伪注释，看着像注释实为编译配置，绝不能删：
   - `//{speak:音色,vol:N,speed:N}` 音色/音量/语速
   - `//{playid:10001,voice:欢迎语}` 10001=欢迎语，10002=退出语，其它=播报语音
   - `//{ID:N,keyword:"类型",ASR:"词条",ASRTO:"应答"}` 唤醒词/命令词定义
2. `uint32_t snid;` + `void ASR_CODE();` 是识别回调的声明。
3. `ASR_CODE()` 里 `switch(snid){case N:...}` —— case 数字 = 词条 ID，匹配就执行动作。
4. `setup()` / `hardware_init()` 是初始化（引脚、串口、外设）。
5. `#define xxx_PIN N` 通常是引脚分配，注释里写接线说明。
6. 高级项目会用 #include "myLib/xxx.h" 引入自定义库。

## 设计意图藏在注释里（最重要）

真实项目（尤其经过反复调试的）会把关键的"为什么"写在注释里。AI 修改前必须读懂，否则会改坏。以本仓库 tools/sample 之外的真实案例"狗"机器人（用户 D:\狗.hd）为例，它包含这些精妙设计：

- 动作信箱：`ASR_CODE()` 只做分发（置 `action_req=ACT_XXX`），耗时动作在 RTOS 常驻任务 `robot_action_task()` 里执行，避免阻塞语音识别。
- 抢占式回复语：SDK 进 ASR_CODE 前已把 ASRTO 回复语抢占式排入播放，所以回调里绝不能调 `prompt_stop_play()`，否则把刚排入的回复语掐掉。
- 分时动作：4 路舵机依次回中、喷雾与舵机分时进行，避免同时大电流。
- 舵机防死循环：自己记录当前角度 `arm_t.ang`，不依赖 `Servo::read()` 的脉宽反算（有舍入误差会导致 while 死循环）。
- 上电回中：attach 后立即 write(90)，避免上电乱转。
- 休眠保护：`sys_sleep_hook()` 关雾化器、停音乐，防止忘关。
- 硬件隔离：所有引脚用 #define 宏定义，实际接线不同只改宏区。
- 双音乐方案：`USE_DFPLAYER` 开关切换"内置语音资源"与"外接 DFPlayer MP3 模块"。

这些设计用图形积木大多表达不了。AI 若要转图形，必须保留这些逻辑（用注释块 block_with_textarea 存原 C 代码），不能简单丢弃。

## 与字符转图形联动

理解之后判断转换可行性（hd_understand.py 会自动评估）：

- 高保真可转：全部语音伪注释 → asr_speak/asr_welcom/asr_sleep/asr_id 块；ASR_CODE 的 switch 骨架 → controls_switch_case。
- 不可逆：动作信箱状态机、RTOS 任务、结构体/指针、条件编译、函数指针回调 —— 图形块体系没有对应概念。
- 结论：天问自己生成的模板化代码可高保真逆转；深度定制的手写代码只能转配置部分，逻辑要用注释块保留。绝不夸大。

## AI 智能体

workbuddy-doubao/hd-reader-agent-prompt.md 是一个专门的".hd 解读助手"智能体人设，复制即可用。它学会了区分两种格式、读懂注释里的设计意图、和 c2hd 联动判断转换。
