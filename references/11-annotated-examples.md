# 11 带注释的示范代码库（AI 可读）

本库收录天问官方范例，并为每一行加上中文讲解，帮助 AI 理解「代码 ↔ 图形块 ↔ 配置项」的对应关系。
不同 AI 对代码的的理解方式不同，因此这里用三层结构：原始代码 + 逐行注释 + 图形块对照要点。
所有范例来自官方 MCP（example_get），经过编译验证，是编写新程序的标准参考。

## 通用讲解（所有 ASRPRO 语音程序都适用）

- 语音伪注释（`//{...}`）看着像 C 注释，实际是编译系统读取的语音配置：音色、音量、唤醒词、命令词。删掉会导致语音功能失效。它们由图形里的 asr_speak / asr_welcom / asr_id 块自动生成。
- `snid` 是当前识别到的词条 ID；`switch(snid)` 或 `if(snid==N)` 实现「听到某词条→执行某动作」，对应图形里的 controls_switch_case / controls_if 块。
- `ASR_CODE()` 是识别回调主函数，对应图形里 `procedures_defnoreturn(NAME=ASR_CODE)` 块。
- `setup()` 是初始化函数，对应图形里的 setup / hardware_init 块。
- 引脚：ASRPRO 用 PA_x/PB_x/PC_x，数字编号 0-29；STC8 用 P0-P6 端口。蓝牙/WiFi/串口注意引脚复用冲突。

---

## 范例：语音识别控制 LED 开关

- 芯片：`asrpro`　范例名：`3-2.语音控制板载LED`　来源：官方 MCP example_get

### 原始代码（官方，可直接用）

```c
#include "asr.h"
extern "C"{ void * __dso_handle = 0 ;}
#include "setup.h"

uint32_t snid;
void ASR_CODE();

//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}
//{playid:10001,voice:欢迎使用智能管家，用智能管家唤醒我。}
//{playid:10002,voice:我退下了，用智能管家唤醒我}

/*描述该功能...
*/
void ASR_CODE(){
  switch (snid) {
   case 1:
    digitalWrite(4,0);
    break;
   case 2:
    digitalWrite(4,1);
    break;
  }

}

void setup()
{
  //{ID:0,keyword:"唤醒词",ASR:"智能管家",ASRTO:"我在"}
  //{ID:1,keyword:"命令词",ASR:"打开灯光",ASRTO:"灯已打开"}
  //{ID:2,keyword:"命令词",ASR:"关闭灯光",ASRTO:"灯已关闭"}
  pinMode(4,output);
  setPinFun(4,FIRST_FUNCTION);
}
```

### 逐行讲解

| 代码 | 中文讲解 |
| --- | --- |
| `#include "asr.h"` | 引入 ASRPRO 语音识别驱动库（对应图形块的语音初始化类积木） |
| `#include "setup.h"` | 引入设置库，语音配置伪注释由它解析 |
| `void ASR_CODE();` | 语音识别回调函数——每次识别到词条后自动执行，对应图形里 ASR_CODE 函数块 |
| `//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}` | 【语音配置伪注释】设置播报音色/音量/语速，看似注释实为编译配置，绝不能删 |
| `//{playid:10001,voice:欢迎使用智能管家，用智能管家唤醒我。}` | 【语音配置伪注释】播报语音的 ID 与内容，删了语音功能失效，绝不能删 |
| `//{playid:10002,voice:我退下了，用智能管家唤醒我}` | 【语音配置伪注释】播报语音的 ID 与内容，删了语音功能失效，绝不能删 |
| `void ASR_CODE(){` | 语音识别回调函数——每次识别到词条后自动执行，对应图形里 ASR_CODE 函数块 |
| `  switch (snid) {` | 按识别 ID 分发动作：snid 是当前识别到的词条 ID（对应 asr_snid 块） |
| `    digitalWrite(4,0);` | 数字口写电平：digitalWrite(引脚, 0低/1高)，对应 gpio_digitalw 块 |
| `    digitalWrite(4,1);` | 数字口写电平：digitalWrite(引脚, 0低/1高)，对应 gpio_digitalw 块 |
| `  //{ID:0,keyword:"唤醒词",ASR:"智能管家",ASRTO:"我在"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:1,keyword:"命令词",ASR:"打开灯光",ASRTO:"灯已打开"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:2,keyword:"命令词",ASR:"关闭灯光",ASRTO:"灯已关闭"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  pinMode(4,output);` | 引脚模式设置：pinMode(引脚, input/output)，对应引脚初始化块 |

---

## 范例：语音控制 PWM 调光/调速

- 芯片：`asrpro`　范例名：`3-3.语音控制PWM调速`　来源：官方 MCP example_get

### 原始代码（官方，可直接用）

```c
#include "asr.h"
extern "C"{ void * __dso_handle = 0 ;}
#include "setup.h"

uint32_t snid;
void ASR_CODE();

//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}
//{playid:10001,voice:欢迎使用好搭助手，用天问五幺唤醒我。}
//{playid:10002,voice:我退下了，用天问五幺唤醒我}

/*描述该功能...
*/
void ASR_CODE(){
  switch (snid) {
   case 1:
    pwm_set_duty(PWM2,250,1000);
    break;
   case 2:
    pwm_set_duty(PWM2,500,1000);
    break;
   case 3:
    pwm_set_duty(PWM2,750,1000);
    break;
   case 4:
    pwm_set_duty(PWM2,950,1000);
    break;
  }

}

void setup()
{
  //{ID:0,keyword:"唤醒词",ASR:"天问五幺",ASRTO:"我在"}
  //{ID:1,keyword:"命令词",ASR:"一档风速",ASRTO:"已执行"}
  //{ID:2,keyword:"命令词",ASR:"二档风速",ASRTO:"已执行"}
  //{ID:3,keyword:"命令词",ASR:"三档风速",ASRTO:"已执行"}
  //{ID:4,keyword:"命令词",ASR:"四档风速",ASRTO:"已执行"}
  pinMode(4,output);
  setPinFun(4,FIFTH_FUNCTION);
  PWM_enble(PWM2,1000,1000,500);
}
```

### 逐行讲解

| 代码 | 中文讲解 |
| --- | --- |
| `#include "asr.h"` | 引入 ASRPRO 语音识别驱动库（对应图形块的语音初始化类积木） |
| `#include "setup.h"` | 引入设置库，语音配置伪注释由它解析 |
| `void ASR_CODE();` | 语音识别回调函数——每次识别到词条后自动执行，对应图形里 ASR_CODE 函数块 |
| `//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}` | 【语音配置伪注释】设置播报音色/音量/语速，看似注释实为编译配置，绝不能删 |
| `//{playid:10001,voice:欢迎使用好搭助手，用天问五幺唤醒我。}` | 【语音配置伪注释】播报语音的 ID 与内容，删了语音功能失效，绝不能删 |
| `//{playid:10002,voice:我退下了，用天问五幺唤醒我}` | 【语音配置伪注释】播报语音的 ID 与内容，删了语音功能失效，绝不能删 |
| `void ASR_CODE(){` | 语音识别回调函数——每次识别到词条后自动执行，对应图形里 ASR_CODE 函数块 |
| `  switch (snid) {` | 按识别 ID 分发动作：snid 是当前识别到的词条 ID（对应 asr_snid 块） |
| `    pwm_set_duty(PWM2,250,1000);` | 脉宽调制，用于调光/调速 |
| `    pwm_set_duty(PWM2,500,1000);` | 脉宽调制，用于调光/调速 |
| `    pwm_set_duty(PWM2,750,1000);` | 脉宽调制，用于调光/调速 |
| `    pwm_set_duty(PWM2,950,1000);` | 脉宽调制，用于调光/调速 |
| `  //{ID:0,keyword:"唤醒词",ASR:"天问五幺",ASRTO:"我在"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:1,keyword:"命令词",ASR:"一档风速",ASRTO:"已执行"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:2,keyword:"命令词",ASR:"二档风速",ASRTO:"已执行"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:3,keyword:"命令词",ASR:"三档风速",ASRTO:"已执行"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:4,keyword:"命令词",ASR:"四档风速",ASRTO:"已执行"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  pinMode(4,output);` | 引脚模式设置：pinMode(引脚, input/output)，对应引脚初始化块 |
| `  PWM_enble(PWM2,1000,1000,500);` | 脉宽调制，用于调光/调速 |

---

## 范例：识别后串口输出

- 芯片：`asrpro`　范例名：`3-5.语音控制串口输出`　来源：官方 MCP example_get

### 原始代码（官方，可直接用）

```c
#include "asr.h"
extern "C"{ void * __dso_handle = 0 ;}
#include "setup.h"
#include "HardwareSerial.h"

uint32_t snid;
void ASR_CODE();

//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}
//{playid:10001,voice:欢迎使用智能净化器，用你好小智唤醒我。}
//{playid:10002,voice:我退下了，用你好小智唤醒我}

/*描述该功能...
*/
void ASR_CODE(){
  switch (snid) {
   case 0:
    Serial.println("ID=1");
    break;
   case 1:
    Serial.println("ID=2");
    break;
   case 2:
    Serial.println("ID=3");
    break;
  }

}

void setup()
{
  //{ID:0,keyword:"唤醒词",ASR:"你好小智",ASRTO:"我在"}
  //{ID:1,keyword:"命令词",ASR:"净化器开机",ASRTO:"好的"}
  //{ID:2,keyword:"命令词",ASR:"净化器关机",ASRTO:"好的"}
  setPinFun(13,SECOND_FUNCTION);
  setPinFun(14,SECOND_FUNCTION);
  Serial.begin(9600);
}
```

### 逐行讲解

| 代码 | 中文讲解 |
| --- | --- |
| `#include "asr.h"` | 引入 ASRPRO 语音识别驱动库（对应图形块的语音初始化类积木） |
| `#include "setup.h"` | 引入设置库，语音配置伪注释由它解析 |
| `#include "HardwareSerial.h"` | 串口对象，用于与电脑/其它设备通信 |
| `void ASR_CODE();` | 语音识别回调函数——每次识别到词条后自动执行，对应图形里 ASR_CODE 函数块 |
| `//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}` | 【语音配置伪注释】设置播报音色/音量/语速，看似注释实为编译配置，绝不能删 |
| `//{playid:10001,voice:欢迎使用智能净化器，用你好小智唤醒我。}` | 【语音配置伪注释】播报语音的 ID 与内容，删了语音功能失效，绝不能删 |
| `//{playid:10002,voice:我退下了，用你好小智唤醒我}` | 【语音配置伪注释】播报语音的 ID 与内容，删了语音功能失效，绝不能删 |
| `void ASR_CODE(){` | 语音识别回调函数——每次识别到词条后自动执行，对应图形里 ASR_CODE 函数块 |
| `  switch (snid) {` | 按识别 ID 分发动作：snid 是当前识别到的词条 ID（对应 asr_snid 块） |
| `    Serial.println("ID=1");` | 串口对象，用于与电脑/其它设备通信 |
| `    Serial.println("ID=2");` | 串口对象，用于与电脑/其它设备通信 |
| `    Serial.println("ID=3");` | 串口对象，用于与电脑/其它设备通信 |
| `  //{ID:0,keyword:"唤醒词",ASR:"你好小智",ASRTO:"我在"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:1,keyword:"命令词",ASR:"净化器开机",ASRTO:"好的"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  //{ID:2,keyword:"命令词",ASR:"净化器关机",ASRTO:"好的"}` | 【语音配置伪注释】唤醒词/命令词定义：ID 编号、类型、词条、应答，由 asr_id 块生成，绝不能删 |
| `  Serial.begin(9600);` | 串口对象，用于与电脑/其它设备通信 |

---

## 范例：STC8 GPIO 闪烁 LED

- 芯片：`stc8`　范例名：`1-2-P4_1高低电平闪烁控制LED`　来源：官方 MCP example_get

### 原始代码（官方，可直接用）

```c
#include <STC8HX.h>
uint32 sys_clk = 24000000;
//系统时钟确认
#include "lib/hc595.h"
#include "lib/rgb.h"
#include "lib/delay.h"

void twen_board_init()
{
  P0M1=0x00;P0M0=0x00;//双向IO口
  P1M1=0x00;P1M0=0x00;//双向IO口
  P2M1=0x00;P2M0=0x00;//双向IO口
  P3M1=0x00;P3M0=0x00;//双向IO口
  P4M1=0x00;P4M0=0x00;//双向IO口
  P5M1=0x00;P5M0=0x00;//双向IO口
  P6M1=0x00;P6M0=0x00;//双向IO口
  P7M1=0x00;P7M0=0x00;//双向IO口
  hc595_init();//HC595初始化
  hc595_disable();//HC595禁止点阵和数码管输出
  rgb_init();//RGB初始化
  delay(10);
  rgb_show(0,0,0,0);//关闭RGB
  delay(10);
}

void setup()
{
  twen_board_init();//天问51初始化
  P4M1&=~0x02;P4M0|=0x02;//推挽输出
  P4_1 = 1;
}

void loop()
{
  P4_1 = 1;
  delay(1000);
  P4_1 = 0;
  delay(1000);
}

void main(void)
{
  setup();
  while(1){
    loop();
  }
}
```

### 逐行讲解

| 代码 | 中文讲解 |
| --- | --- |
| `#include "lib/delay.h"` | 延时函数，毫秒级 |
| `  delay(10);` | 延时函数，毫秒级 |
| `  delay(10);` | 延时函数，毫秒级 |
| `  delay(1000);` | 延时函数，毫秒级 |
| `  delay(1000);` | 延时函数，毫秒级 |

---

## 范例：STC8 端口写数值

- 芯片：`stc8`　范例名：`2-4-P6写数值控制LED`　来源：官方 MCP example_get

### 原始代码（官方，可直接用）

```c
#include <STC8HX.h>
uint32 sys_clk = 24000000;
//系统时钟确认
#include "lib/hc595.h"
#include "lib/rgb.h"
#include "lib/delay.h"

void twen_board_init()
{
  P0M1=0x00;P0M0=0x00;//双向IO口
  P1M1=0x00;P1M0=0x00;//双向IO口
  P2M1=0x00;P2M0=0x00;//双向IO口
  P3M1=0x00;P3M0=0x00;//双向IO口
  P4M1=0x00;P4M0=0x00;//双向IO口
  P5M1=0x00;P5M0=0x00;//双向IO口
  P6M1=0x00;P6M0=0x00;//双向IO口
  P7M1=0x00;P7M0=0x00;//双向IO口
  hc595_init();//HC595初始化
  hc595_disable();//HC595禁止点阵和数码管输出
  rgb_init();//RGB初始化
  delay(10);
  rgb_show(0,0,0,0);//关闭RGB
  delay(10);
}

void setup()
{
  twen_board_init();//天问51初始化
  P6M1=0x00;P6M0=0xff;//推挽输出
  P6 = 0x01;
}

void loop()
{

}

void main(void)
{
  setup();
  while(1){
    loop();
  }
}
```

### 逐行讲解

| 代码 | 中文讲解 |
| --- | --- |
| `#include "lib/delay.h"` | 延时函数，毫秒级 |
| `  delay(10);` | 延时函数，毫秒级 |
| `  delay(10);` | 延时函数，毫秒级 |

---

共收录 5 个官方范例（0 个未取到）。取更多范例：`python universal/cli.py example-list <chip>`，再 `example-get`。
生成图形工程对照见 [04-hd-project-format.md](04-hd-project-format.md) 和 [10-blocks-reference.md](10-blocks-reference.md)。