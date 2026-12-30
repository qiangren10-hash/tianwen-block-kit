# 第17章 RTC实时时钟 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F19-%E7%AC%AC17%E7%AB%A0-RTC%E5%AE%9E%E6%97%B6%E6%97%B6%E9%92%9F

文档 

# 第17章 RTC实时时钟

 更新于 2026-12-12 · 文档路径 apm32f103/05-APM32F103编程手册/19-第17章-RTC实时时钟

## 时间显示、备份保存与中断回调 

## 本章导学 
     前几章的 delay() 能测量"程序运行了多久"，却不能直接回答"现在是几月几日几点"。记录日志、按时提醒和统计开机次数，需要一个持续计时的外设以及少量能跨主程序重启保存的数据。RTC 与备份寄存器正好承担这两类工作。 
      本章按四步学习： 17.1 认识低速时钟、秒计数器、软件日历与备份域；17.2 了解板载 LSE 晶振、VBAT 和案例使用的 UART1、PB5；17.3 对照三张图形化案例读取时间、保存开机次数并响应秒事件与闹钟；17.4 把积木对应到 RTC 库接口。 
      学完本章，你应当能够： ①说清 RTC 如何把低速时钟变为每秒增加的计数；②区分 RTC 计数器、calendar 字段和备份寄存器；③用编号 1 的备份寄存器解释开机次数怎样保存；④说明秒回调和闹钟回调各在什么事件下运行。 
      学习建议： 先跟着图17-1看清"时钟源→预分频→秒计数"，再把案例图里的读写积木接到相应层次。上机核对三件事：UART1 是否以 115200 波特率打开、设置的年月日时分秒与希望观察的时刻一致、验证断电保留时 VBAT 是否持续供电。 

## 17.1 RTC与备份域概述 

### 17.1.1 RTC怎样把振荡变成时间 
 在开始之前先引入一些寄存器和名词的解释： 
 名字 
 是什么 
 一句话 
 
 LSE 
 外部 32.768 kHz 晶振 
 手表的晶振，准 
 
 LSI 
 芯片内部 RC 
 不用外接，但会飘 
 
 VBAT 
 备用电池引脚 
 断电后只给"表"供电 
 
 BKP 
 备份寄存器 
 断电也不丢的 42 个小格子 
 
 ALR 
 闹钟比较值 
 数到它就响 
 
 NVIC 
 中断管家 
 决定谁先响应 
 
 表17-2 术语表 
     RTC 是实时时钟外设。在这颗芯片中，它的核心是一个 32 位秒计数器，并没有分别保存"年""月""日"的硬件日历格子。低速时钟先经过预分频器得到 1 Hz 节拍，计数器随后每秒加一。主程序忙于串口输出或等待时，这个计数过程仍由 RTC 外设进行。 
 用直白易懂的话讲，RTC 就是芯片里的一块电子表。它只干一件事——每秒把数字加 1。 至于这个数字代表"2026 年 8 月 12 日 9:30"，是软件算出来的；芯片本身不存年月日。32 位的意思是它能数到 42 亿，按秒算约 136 年，够用。 

 图17-1 低速时钟经预分频后驱动RTC秒计数器 
     时钟源：本工程优先使用板载 32.768 kHz 的 LSE 晶振。它与常见电子钟的低速晶振相同，适合长期走时；启动失败时库可改选标称约 40 kHz 的 LSI 内部时钟。LSI 不需要外部晶振，但频率误差通常更大。 
     预分频器：它把源时钟的许多次振荡换成一次秒节拍。以 32.768 kHz 为例，预分频值为 32767，经过"预分频值加一"次源时钟后，计数器增加一秒。 
     秒计数器：计数值表示从库采用的基准时刻累计了多少秒。设置时间并非拨动一组年月日硬件寄存器，而是把指定日期换算成秒数写进计数器。 
    三种时钟源要分清，它们直接决定走时准不准。LSE 是板载的 32.768 kHz 晶振，精度由晶振决定，常见 ±20 ppm；LSI 是芯片内部的 RC 振荡器，标称 40 kHz，实际频率随温度和电压漂移，误差可能到百分之几；HSE 经 128 分频也能给 RTC，但主晶振是为 CPU 服务的，一般不这么用。三者的对比见表17-1。 
 表17-2 RTC 三种时钟源的对比 
 时钟源 
 频率 
 典型精度 
 启动时间 
 适用场景 
 
 LSE （外部晶振） 
 32.768 kHz 
 ±20 ppm （每月约 ±52 s ） 
 1 ~ 2 s 
 长期走时，本章用它 
 
 LSI （内部 RC ） 
 ≈40 kHz 
 ±1% ~ ±5% （随温度） 
 几十 µs 
 快速起步、精度要求低 
 
 HSE / 128 
 8 MHz ÷ 128 = 62.5 kHz 
 取决于主晶振 
 主晶振起振后 
 主晶振已起振、不想加晶振 
 
 为什么偏偏是 32.768 kHz ？因为它是 2 的 15 次方： 32768 次振荡正好一秒，预分频值填 32767 （加一等于 32768 ），不需要做小数分频。换成整兆赫兹的晶振，分频就除不尽，误差会一点点累积。 
 ppm 是百万分之一。±20 ppm 折算下来：每天 86 400 s × 20×10⁻⁶ ≈ 1.7 s，一个月就是 52 s。这也解释了为什么便宜的电子钟“走一阵就差几分钟”。 

### 17.1.2 秒数与calendar字段 
     一个计数值可以拆成两部分：完整的天数决定年、月、日和星期；不足一天的秒数决定时、分、秒。换算时要处理每个月的天数与闰年。库用 RTC_SetTime() 把输入日期转换为秒数，用 RTC_GetTime() 从当前计数刷新全局 calendar 结构。 
 
 图17-2 同一RTC计数值可换算成日期和当天时间 
 calendar 里有七个字段，按三组记：日期、时间、星期。 
 字段 
 含义 
 取值范围 
 
 calendar.year / month / date 
 年 / 月 / 日 
 1970~2105 / 1~12 / 1~31 
 
 calendar.hour / min / sec 
 时 / 分 / 秒 
 0~23 / 0~59 / 0~59 
 
 calendar.week 
 星期 
 0 = 周日，1 ~ 6 = 周一 ~ 周六 
 
     当前工程在 RTC 秒中断中刷新 calendar。这样主循环读取字段时，看到的是最近一次更新的日历值。秒中断服务于软件字段刷新；即使不打印串口，RTC 硬件秒计数仍会继续。17.1.3 节转向时间以外的备份数据。 
 32 位秒计数最多 4 294 967 295 秒，约 136 年，从 1970 年算起在 2106 年溢出。库把年份上限限制在 2105，正是为了避开这个边界。 

### 17.1.3 备份域与16位备份寄存器 
     备份域是一小片与主程序供电区分开的电路，其中包括 RTC 与备份寄存器。主电源 VDD 正常时芯片照常工作；主电源断开而 VBAT 仍由备用电源供电时，备份域可继续保持 RTC 走时与寄存器数值。普通 SRAM 中的 bootCount 变量不会因这个备用供电而得到保存。 
 
 图17-3 主电源断开后由VBAT维持RTC与备份寄存器 
     本芯片提供 42 个有效宽度为 16 位的备份寄存器。工程库把它们编为 0～41，对应硬件 DR1～DR42。其中编号 0 用于记录 RTC 时钟源标记；案例2 从编号 1 开始保存用户的开机次数。读写编号应与该库的编号规则一致，而不是把"编号 1"误认为硬件 DR1。 
     读出再写回：案例2 启动后先读编号 1，把值加一，再写回同一个编号。若备用供电持续，主程序重新启动时还能读到上一次保存的值。 
     容量边界：每个备份寄存器只保存一个 16 位数，适合次数、标志或少量配置值，不适合长文本或大量采样数据。大数据应放在前面章节介绍的 Flash 或文件系统中。 
     保留数据说的是供电范围，而不是所有重启都一定保留；本章的下载验证以备份域持续得到供电为条件。下节看 RTC 如何把"每秒"和"到点"变成事件。 

### 17.1.4 秒事件、闹钟与回调 
     RTC 每走过一秒可以产生秒中断；当当前秒计数与已设置的闹钟计数相等时，可以产生闹钟事件。秒事件按固定节奏重复，闹钟事件在指定时刻触发。图形化事件积木把它们包装成"每秒钟自动执行"和"闹钟到时执行"两个容器。 
 
 图17-4 秒事件与闹钟事件分别调用各自的回调 
     秒回调：本工程先刷新 calendar，再调用已注册的秒回调。案例3 在其中翻转 PB5，因此 LED 随每秒事件改变一次状态。 
     闹钟回调：案例3 把闹钟设为初始时刻之后 10 秒。到点时，回调把 flag 置 1；重复执行区看见 flag 后将其清零并打印提示。这让中断负责记录事件，主循环负责串口显示。 
     两条回调路径相互独立：每秒事件不会先经过闹钟回调，闹钟到点也不是靠主循环每秒轮询发现。17.2 节说明这些概念对应的板载资源。 

## 17.2 板载时钟源与实验资源 

### 17.2.1 LSE、VBAT、UART1与PB5 
     LSE 晶振：开发板已焊接 32.768 kHz 晶振，RTC 库初始化时优先启动它。应用使用"初始化实时时钟"积木，不需要额外配置普通 GPIO 来替代晶振脚。 
     VBAT：备用电池接到 VBAT 后，主电源断开期间为备份域供电。案例2 的跨主电源断电保存现象以 VBAT 持续供电为前提；仅按复位键时，备份域本来也可以继续保持。 
     UART1：三个案例都用 115200 波特率向串口监视器输出时间、开机次数或闹钟提示。串口文字是观察结果，不属于 RTC 的计数机制。 
     PB5 板载 LED：案例3 把 PB5 配为推挽输出，秒回调每次翻转其电平。LED 变化提供无需盯着串口也能看到的每秒节拍。 
 表17-1 本章硬件与程序资源 
 资源 
 在本章中的角色 
 案例 
 
 LSE 32.768 kHz 
 优先提供 RTC 的低速时钟 
 1、2、3 
 
 VBAT 备用供电 
 主电源断开时维持备份域 
 2 
 
 UART1 
 打印日期、次数与闹钟提示 
 1、2、3 
 
 PB5 板载 LED 
 随秒回调翻转 
 3 

### 17.2.2 从初始化到观察结果 
     图形化程序先初始化 UART1，再初始化 RTC。设置时间积木给计数器一个明确起点；读取时间字段时无需逐次手算秒数。使用备份寄存器时按"读取→更新→写回"的顺序保存；使用事件积木时先放入要执行的回调内容，再设定闹钟时刻。 
     RTC 本身没有要求给普通 GPIO 接一根"时间线"。三个案例的可见输出来自串口与 LED。17.3 节逐张对照截图，红圈贴在对应的积木旁，正文同号解释。 

## 17.3 图形化设计与范例 
     三个范例依次建立时间显示、备份数据保存和中断事件处理。第2个范例文件名保留原项目名称，截图中的实际操作是开机次数的备份寄存器读写；设置闹钟并触发回调的积木出现在第3个范例。 

### 17.3.1 RTC图形化指令 
 表17-2 RTC图形化指令 
 图形积木 
 说明 

 初始化 RTC：优先启动 LSE，建立 1 Hz 计数与秒事件；本工程可回退使用 LSI。 

 按年、月、日、时、分、秒设置当前时间；库把日期换算为计数器秒数。 

 从已维护的当前时间读取指定字段，如年、月、日、时、分、秒或星期。 

 判断当前时间是否已经达到积木中指定的年月日时分秒。 

 按年月日时分秒设置一次闹钟比较时刻。 

 注册秒事件回调；每秒到来时执行积木容器内的操作。 

 注册闹钟事件回调；计数达到闹钟时刻时执行积木容器。 

 读取指定编号备份寄存器的 16 位值；用户数据从编号 1 开始。 

 把一个 16 位数值写入指定编号的备份寄存器。 

### 17.3.2 范例1：RTC显示时间 
     打开范例"14-RTC时钟/01-RTC显示时间.hd"，图形代码如下图所示： 
 
      初始化与重复执行： 
     ① 将 UART1 设置为 115200 波特率，先打印"RTC 实时时钟测试"作为串口输出的起点。
     ② 执行"初始化实时时钟"，让库选取低速时钟源并建立秒计数与 calendar 更新。
     ③ 设置当前时间为 2026 年 8 月 12 日 09:30:00，再打印"已设置初始时间"提示。
     ④ 在重复执行区把"时间："与年、月、日、时、分、秒字段及分隔符连接，通过 UART1 打印当前时间。六个字段来自同一个 RTC 时间结构。
     ⑤ 每轮末尾延时 1000 ms，再读取并打印下一次时间；串口因此按约一秒的间隔显示逐秒变化的时刻。 
     下载验证：串口首先显示测试标题和设定初始时间的提示，之后连续打印从 2026-08-12 09:30:00 起递增的日期时间。 

### 17.3.3 范例2：备份寄存器记录开机次数 
     打开范例"14-RTC时钟/02-RTC闹钟与备份寄存器.hd"，图形代码如下图所示： 
 
      初始化与重复执行： 
     ① 声明 32 位变量 bootCount，初值为 0；初始化 UART1 为 115200 波特率，并打印备份寄存器测试标题。
     ② 执行"初始化实时时钟"，使 RTC 与备份域相关操作进入本例的工作流程。
     ③ 从编号 1 的备份寄存器读出旧值，赋给 bootCount。编号 1 对应用户保存本次开机次数的位置。
     ④ 把 bootCount 加 1，得到这次启动后的新次数。
     ⑤ 把新值写回编号 1 的备份寄存器，留给下次启动读取。
     ⑥ 串口先打印"开机次数："，再打印 bootCount，让本次更新结果直接可见。
     ⑦ 重复执行区把当前年月日时分秒和"开机次数："及 bootCount 连接为一条输出，持续显示时间与累计次数。
     ⑧ 每轮延时 1000 ms，再进行下一次显示；次数更新发生在初始化阶段，普通循环只负责显示。 
     下载验证：首次运行时串口显示读出并加一后的开机次数；复位或在 VBAT 持续供电的条件下重新给主电源上电，初始化阶段再次读取、加一并写回，串口显示新的次数。 

### 17.3.4 范例3：RTC中断回调控制LED 
     打开范例"14-RTC时钟/03-RTC中断回调控制LED.hd"，图形代码如下图所示： 
 
      初始化、两个事件与重复执行： 
     ① 声明 volatile 32 位变量 flag，初值为 0；设置 UART1 为 115200 波特率并将 PB5 配为推挽输出，用串口与 LED 显示结果。
     ② 打印本例标题后，执行"初始化实时时钟"，建立秒事件与闹钟事件的时间基准。
     ③ 在"每秒钟自动执行"容器内，读取 PB5 当前电平并取反后写回；每到一秒，板载 LED 改变一次状态。
     ④ 在"闹钟到时执行"容器内给 flag 赋值 1，让重复执行区知道闹钟事件已经发生。
     ⑤ 将当前时间设置为 2026 年 8 月 12 日 09:30:00。
     ⑥ 将闹钟设置为同一天的 09:30:10，与刚才的初始时刻相隔 10 秒。
     ⑦ 重复执行区判断 flag 是否为 1；若成立，先把 flag 清零，再通过 UART1 打印">>> 闹钟时间到！"。
     ⑧ 同一重复执行区继续拼接年、月、日、时、分、秒，通过 UART1 输出当前时间。
     ⑨ 每轮末尾延时 1000 ms；秒回调负责 LED 翻转，主循环按自己的节奏输出时间和闹钟提示。 
     下载验证：PB5 LED 随秒事件持续翻转；时间到达 09:30:10 后，闹钟回调置位 flag，重复执行区打印一次"闹钟时间到！"并继续输出当前时间。 
     至此，三张截图分别展示"读时间""跨重启保存一个数""让秒事件和闹钟事件各做一件事"。17.4 节把这些积木落到当前工程的库接口。 

## 17.4 RTC实时时钟库函数 
 本章 17.3.1 表17-2 列出 9 块 RTC 积木：初始化实时时钟、设置当前时间、读取当前时间的某个字段、当前时间是否已达、设置闹钟、每秒钟自动执行、闹钟到时执行、读取备份寄存器、保存到备份寄存器。本节按这 9 块逐条解剖，不跳块，也不引其他章的积木。 
 资料来源限定为本章和天问 Block APM32F103 库：积木图与生成源码取自本章 17.3.1～17.3.4 和 9.4.3【积木解析】；库源码取自 D:\software\twenblock\apm32f103\lib\APM32F1xx_RTC.h （与本章工程 lib 目录逐行核对一致）；HAL 对照取自同一 SDK 的 Peripheral/Src/apm32f1xx_hal_rtc.c 与 apm32f1xx_hal_rtc_ex.c 。生成器在用到第一块 RTC 积木时写入 #include "APM32F1xx_RTC.h" ，9 块积木共用这一个头文件和一套 RTC_* 接口。 
 说明 　本节【换成 HAL 库怎么写】只给等效调用逻辑，不含 LSE/LSI 起振、PWR/BKP 时钟、DBP 与 NVIC 的完整配置，不能直接复制编译。 RTC_* 与 HAL 的 HAL_RTC_* 是两套独立接口，计时模型不同，不能混用。 
 【调用链速览】图形块 → 生成器（ haodabit_blocks/generators/APM32F103.js ）→ RTC_Init / RTC_SetTime / calendar.* / RTC_SetAlarm / RTC_AttachXXXCallback / RTC_ReadBackup / RTC_WriteBackup → lib/APM32F1xx_RTC.h → RCC->BDCR 、 RTC->CRL/CRH 、 RTC->CNTH:CNTL 、 RTC->ALRH:ALRL 、 BKP->DR1~DR42 。 
 先看头文件开头这组常量和全局变量，后面每一块都会碰到，不重复编号： 
 /******************************************************************************************
 * 宏定义
 ******************************************************************************************/

/* BKP0 用作"已初始化 + 时钟源"标记 */
#define RTC_BKP_FLAG_LSE 0x5050U /* 使用 LSE */
#define RTC_BKP_FLAG_LSI 0x5051U /* 使用 LSI */
#define RTC_BKP_FLAG_INVALID 0xFFFFU /* 标记异常, 需重新初始化 */

/* RTC 时钟源频率 (预分频目标值 = 频率 - 1) */
#define RTC_LSE_FREQ 32768U
#define RTC_LSI_FREQ 40000U /* LSI 标称 40KHz (误差较大, 见 F103 参考手册) */

/* 等待超时 (ms) */
#define RTC_RTOFF_TIMEOUT_MS 100U
#define RTC_RSF_TIMEOUT_MS 150U
#define RTC_LSE_TIMEOUT_MS 1000U
#define RTC_LSI_TIMEOUT_MS 100U

/* BKP 备份寄存器数量 (DR1~DR42), DR0 保留作初始化标记 */
#define RTC_BKP_REG_COUNT 42U

/******************************************************************************************
 * 枚举定义
 ******************************************************************************************/

/* RTC 函数返回状态 */
typedef enum
{
 RTC_OK = 0,
 RTC_ERR = -1,
 RTC_ERR_PARAM = -2,
 RTC_ERR_TIMEOUT = -3,
 RTC_ERR_LSE_FAILED = -4, /* LSE 启动失败 (已自动回退 LSI, 但精度变差) */
 RTC_ERR_NOT_RUNNING = -5 /* RTC 未在运行, 需重新初始化 */
} RTC_Status;

/* RTC 时钟源 */
typedef enum
{
 RTC_CLOCK_NONE = 0,
 RTC_CLOCK_LSE = 1,
 RTC_CLOCK_LSI = 2
} RTC_ClockSource;

/* 时间结构体 (兼容原 _calendar_obj, 字段名保持一致) */
typedef struct
{
 uint8_t hour; /* 时 0~23 */
 uint8_t min; /* 分 0~59 */
 uint8_t sec; /* 秒 0~59 */
 uint16_t year; /* 年 (1970~2105) */
 uint8_t month; /* 月 1~12 */
 uint8_t date; /* 日 1~31 */
 uint8_t week; /* 星期 0=周日, 1~6=周一~周六 */
} _calendar_obj;

/* 秒中断 / 闹钟中断回调函数原型 */
typedef void (*RTC_Callback)(void);

/******************************************************************************************
 * 全局变量
 ******************************************************************************************/
volatile static _calendar_obj calendar; /* 当前时间 (中断自动刷新) */
volatile static RTC_ClockSource rtc_clock_source = RTC_CLOCK_NONE;
volatile static RTC_Callback rtc_second_callback = NULL;
volatile static RTC_Callback rtc_alarm_callback = NULL; 
 返回状态用 RTC_Status ： RTC_OK=0 、 RTC_ERR=-1 、 RTC_ERR_PARAM=-2 、 RTC_ERR_TIMEOUT=-3 、 RTC_ERR_LSE_FAILED=-4 、 RTC_ERR_NOT_RUNNING=-5 。时钟源用 RTC_ClockSource ： RTC_CLOCK_NONE=0 、 RTC_CLOCK_LSE=1 、 RTC_CLOCK_LSI=2 。备份寄存器一共 42 格，库编号 0～41 对应硬件 BKP->DR1~DR42 ，编号 0 被库占作时钟源标记，用户数据从编号 1 开始。头文件注释写「DR0 保留作初始化标记」，实际读写走的是 (&BKP->DR1)[bkrx] ，以指针平移的结果为准。 

#### 一、初始化与时间读取 
 【调用链速览】图形块 → 生成的 RTC_Init() / RTC_SetTime() / calendar.xxx / 比较表达式 → lib/APM32F1xx_RTC.h → RCC->BDCR 、 RTC->CRL/CNT 、 BKP->DR1 。时钟源只在初始化里选一次；设置时间和读字段都不再碰时钟源选择位。 

##### 1、初始化实时时钟（RTC_Init） 
 【积木】 启动实时时钟。优先用外部 32.768 kHz 晶振（LSE），起不来改内部低速时钟（LSI）。首次上电默认是 2020-01-01 00:00:00，需要再用"设置当前时间"校准。 
 
 【图形块生成的源码】 
 /* 生成器 setup 区：基础初始化由工程固定插入 */
APM32F103xx_init();
RTC_Init(); 
 【函数说明】 程序开始使用 RTC 前调用一次。函数先读备份域标记判断是不是首次配置：需要配置时开启 LSE 并等待起振，超时回退 LSI，设置 RTC 时钟源与 1 Hz 预分频，打开秒中断与闹钟中断，必要时写入默认时间；已经配置过时只检查计数器是否还在走。读完这些再刷新 calendar ，使主循环一开始就有日期字段可用。 
 【参数与返回值】 
 • 无参数。 
 • 返回值 RTC_Status ： RTC_OK(0) 表示 RTC 已初始化并在计数； RTC_ERR_LSE_FAILED(-4) 表示 LSE 未起振，库已回退到 LSI 并继续配置，走时精度变差； RTC_ERR_TIMEOUT(-3) 表示等 RTOFF 或 RSF 超时； RTC_ERR_NOT_RUNNING(-5) 表示备份域标记存在但计数器不动，库已复位备份域，需再次调用本函数。图形块丢弃返回值，无论返回哪种状态都会继续执行后面的积木。 
 【天问库源码】 lib/APM32F1xx_RTC.h （宏与全局声明、备份域访问、三个等待函数、 RTC_Init ） 
 /******************************************************************************************
 * 宏定义
 ******************************************************************************************/

/* BKP0 用作"已初始化 + 时钟源"标记 */
#define RTC_BKP_FLAG_LSE 0x5050U /* 使用 LSE */
#define RTC_BKP_FLAG_LSI 0x5051U /* 使用 LSI */
#define RTC_BKP_FLAG_INVALID 0xFFFFU /* 标记异常, 需重新初始化 */

/* RTC 时钟源频率 (预分频目标值 = 频率 - 1) */
#define RTC_LSE_FREQ 32768U
#define RTC_LSI_FREQ 40000U /* LSI 标称 40KHz (误差较大, 见 F103 参考手册) */

/* 等待超时 (ms) */
#define RTC_RTOFF_TIMEOUT_MS 100U
#define RTC_RSF_TIMEOUT_MS 150U
#define RTC_LSE_TIMEOUT_MS 1000U
#define RTC_LSI_TIMEOUT_MS 100U

/* BKP 备份寄存器数量 (DR1~DR42), DR0 保留作初始化标记 */
#define RTC_BKP_REG_COUNT 42U

/******************************************************************************************
 * 枚举定义
 ******************************************************************************************/

/* RTC 函数返回状态 */
typedef enum
{
 RTC_OK = 0,
 RTC_ERR = -1,
 RTC_ERR_PARAM = -2,
 RTC_ERR_TIMEOUT = -3,
 RTC_ERR_LSE_FAILED = -4, /* LSE 启动失败 (已自动回退 LSI, 但精度变差) */
 RTC_ERR_NOT_RUNNING = -5 /* RTC 未在运行, 需重新初始化 */
} RTC_Status;

/* RTC 时钟源 */
typedef enum
{
 RTC_CLOCK_NONE = 0,
 RTC_CLOCK_LSE = 1,
 RTC_CLOCK_LSI = 2
} RTC_ClockSource;

/* 时间结构体 (兼容原 _calendar_obj, 字段名保持一致) */
typedef struct
{
 uint8_t hour; /* 时 0~23 */
 uint8_t min; /* 分 0~59 */
 uint8_t sec; /* 秒 0~59 */
 uint16_t year; /* 年 (1970~2105) */
 uint8_t month; /* 月 1~12 */
 uint8_t date; /* 日 1~31 */
 uint8_t week; /* 星期 0=周日, 1~6=周一~周六 */
} _calendar_obj;

/* 秒中断 / 闹钟中断回调函数原型 */
typedef void (*RTC_Callback)(void);

/******************************************************************************************
 * 全局变量
 ******************************************************************************************/
volatile static _calendar_obj calendar; /* 当前时间 (中断自动刷新) */
volatile static RTC_ClockSource rtc_clock_source = RTC_CLOCK_NONE;
volatile static RTC_Callback rtc_second_callback = NULL;
volatile static RTC_Callback rtc_alarm_callback = NULL;
/**
 * @brief 使能 PWR/BKP 时钟并取消备份域写保护 (访问 BKP/RTC 配置寄存器前必须调用)
 */
static void RTC_EnableBackupAccess(void)
{
 RCC->APB1ENR |= RCC_APB1ENR_PWREN;
 RCC->APB1ENR |= RCC_APB1ENR_BKPEN;
 PWR->CR |= PWR_CR_DBP;
}
/**
 * @brief 等待 RTC 上一次写操作完成 (RTOFF = 1)
 * @note RTC 寄存器写入前必须确保 RTOFF=1, 否则写入被忽略
 * @retval RTC_OK / RTC_ERR_TIMEOUT
 */
static RTC_Status RTC_WaitRTOff(void)
{
 uint32_t start = millis();
 while ((RTC->CRL & RTC_CRL_RTOFF) == 0U)
 {
 if ((millis() - start) > RTC_RTOFF_TIMEOUT_MS)
 {
 return RTC_ERR_TIMEOUT;
 }
 }
 return RTC_OK;
}
/**
 * @brief 等待 RTC 寄存器同步 (RSF = 1)
 * @note 复位或唤醒后 APB 接口与 RTC 核心可能不同步, 读 CNT/ALR/DIV 前必须等待
 * @retval RTC_OK / RTC_ERR_TIMEOUT
 */
static RTC_Status RTC_WaitRSF(void)
{
 uint32_t start = millis();
 /* 清除 RSF 后等待硬件置位 */
 RTC->CRL &= ~RTC_CRL_RSF;
 while ((RTC->CRL & RTC_CRL_RSF) == 0U)
 {
 if ((millis() - start) > RTC_RSF_TIMEOUT_MS)
 {
 return RTC_ERR_TIMEOUT;
 }
 }
 return RTC_OK;
}
/**
 * @brief 进入 RTC 配置模式 (CNF=1), 之前需确保 RTOFF=1
 */
static void RTC_EnterConfig(void)
{
 (void)RTC_WaitRTOff();
 RTC->CRL |= RTC_CRL_CNF;
}
/**
 * @brief 退出 RTC 配置模式 (CNF=0), 并等待写操作完成
 */
static void RTC_ExitConfig(void)
{
 RTC->CRL &= ~RTC_CRL_CNF;
 (void)RTC_WaitRTOff();
}
/**
 * @brief RTC 初始化 (自动选择时钟源)
 * @note 流程:
 * 1. 读取 BKP0 标记判断是否已初始化
 * 2. 若未初始化: 启动 LSE (超时则回退 LSI), 设置 RTCSEL 与预分频, 写入默认时间
 * 3. 若已初始化: 等待寄存器同步, 检测 RTC 是否在运行 (DIVL 变化)
 * 4. 使能秒中断 (自动刷新 calendar), 配置 NVIC
 * @retval RTC_OK 成功; RTC_ERR_LSE_FAILED (已回退 LSI); RTC_ERR_NOT_RUNNING (需重新调用)
 */
RTC_Status RTC_Init(void)
{
 uint16_t bkpflag;
 uint16_t retry;
 uint32_t tempreg;
 uint32_t clockfreq = 0;
 uint8_t lse_failed = 0;

 RTC_EnableBackupAccess();
 bkpflag = RTC_ReadBackup(0);

 if (bkpflag != RTC_BKP_FLAG_LSE) /* 之前不是 LSE (首次或换源) */
 {
 RCC->BDCR |= RCC_BDCR_LSEON; /* 开启 LSE */
 retry = 200U;
 while (retry != 0U && ((RCC->BDCR & RCC_BDCR_LSERDY) == 0U))
 {
 retry--;
 delay(5);
 }

 tempreg = RCC->BDCR;
 tempreg &= ~RCC_BDCR_RTCSEL; /* 清除 RTCSEL[1:0] */

 if (retry == 0U) /* LSE 启动失败 */
 {
 lse_failed = 1;
 RCC->CSR |= RCC_CSR_LSION; /* 改用 LSI */
 {
 uint32_t start = millis();
 while ((RCC->CSR & RCC_CSR_LSIRDY) == 0U)
 {
 if ((millis() - start) > RTC_LSI_TIMEOUT_MS) break;
 }
 }
 tempreg |= RCC_BDCR_RTCSEL_LSI;
 clockfreq = RTC_LSI_FREQ - 1U; /* LSI ~40KHz */
 RTC_WriteBackup(0, RTC_BKP_FLAG_LSI);
 }
 else
 {
 tempreg |= RCC_BDCR_RTCSEL_LSE;
 clockfreq = RTC_LSE_FREQ - 1U; /* LSE 32.768KHz */
 RTC_WriteBackup(0, RTC_BKP_FLAG_LSE);
 }

 tempreg |= RCC_BDCR_RTCEN; /* 使能 RTC 时钟 */
 RCC->BDCR = tempreg;

 /* 等待 RTOFF + 寄存器同步 */
 if (RTC_WaitRTOff() != RTC_OK) return RTC_ERR_TIMEOUT;
 if (RTC_WaitRSF() != RTC_OK) return RTC_ERR_TIMEOUT;

 /* 使能秒中断 + 闹钟中断 */
 if (RTC_WaitRTOff() != RTC_OK) return RTC_ERR_TIMEOUT;
 RTC->CRH |= RTC_CRH_SECIE | RTC_CRH_ALRIE;

 /* 配置预分频器 */
 RTC_EnterConfig();
 RTC->PRLH = 0U;
 RTC->PRLL = clockfreq;
 RTC_ExitConfig();

 if (bkpflag != RTC_BKP_FLAG_LSI) /* 首次初始化, 设置默认时间 */
 {
 RTC_SetTime(2020, 1, 1, 0, 0, 0);
 }

 rtc_clock_source = lse_failed ? RTC_CLOCK_LSI : RTC_CLOCK_LSE;
 }
 else /* 已初始化 (LSE), 等待同步并检测运行状态 */
 {
 if (RTC_WaitRSF() != RTC_OK) return RTC_ERR_TIMEOUT;

 /* 检测 RTC 是否在计数: 读两次 DIVL 看是否变化 */
 retry = 100U;
 tempreg = RTC->DIVL;
 while (retry != 0U)
 {
 delay(5);
 retry--;
 if (tempreg != RTC->DIVL)
 {
 break; /* DIVL 变化说明 RTC 在运行 */
 }
 }

 if (retry == 0U) /* RTC 未运行, 复位备份域 */
 {
 RTC_WriteBackup(0, RTC_BKP_FLAG_INVALID);
 RCC->BDCR = RCC_BDCR_BDRST;
 delay(10);
 RCC->BDCR = 0;
 return RTC_ERR_NOT_RUNNING;
 }

 if (RTC_WaitRTOff() != RTC_OK) return RTC_ERR_TIMEOUT;
 RTC->CRH |= RTC_CRH_SECIE; /* 使能秒中断 */
 rtc_clock_source = RTC_CLOCK_LSE;
 }

 NVIC_SetPriority(RTC_IRQn, 0);
 NVIC_EnableIRQ(RTC_IRQn);

 RTC_GetTime(); /* 首次读取时间 */
 return lse_failed ? RTC_ERR_LSE_FAILED : RTC_OK;
} 
 【代码怎么走通】 
 ① RTC_EnableBackupAccess() 置 RCC->APB1ENR.PWREN 与 BKPEN ，再置 PWR->CR.DBP ，之后才能读写备份域。 bkpflag = RTC_ReadBackup(0) 读的是 BKP->DR1 。 
 ② 标记不等于 0x5050 就走配置分支：开 RCC->BDCR.LSEON ，循环 200 次 delay(5) 等 LSERDY （约 1 s）；超时则置 RCC->CSR.LSION 、等 LSIRDY （最多 100 ms），把 0x5051 写回备份标记。随后清 RCC->BDCR.RTCSEL 、写入 LSE 或 LSI 的选择并置 RTCEN 。 
 ③ 等 RTC->CRL.RTOFF 与 RSF 后置 RTC->CRH.SECIE | ALRIE ；进配置模式写 PRLH=0 、 PRLL=32767 （LSE）或 39999 （LSI），退出配置模式。原标记不是 0x5051 时调 RTC_SetTime(2020, 1, 1, 0, 0, 0) 给一个起点。 
 ④ 配置 NVIC： RTC_IRQn 优先级 0、使能中断；最后调一次 RTC_GetTime() 把计数器折成 calendar ，返回 RTC_OK 或 RTC_ERR_LSE_FAILED 。 
 ⑤ 标记正好是 0x5050 时走快路径：等 RSF ，连读 RTC->DIVL 共 100 次、每次 delay(5) ；值有变化说明在计数，只补置 SECIE 就返回；值一直不变则写 0xFFFF 标记、置 BDRST 复位备份域，返回 RTC_ERR_NOT_RUNNING 。 
 【注意点】 
 — 配置分支的条件是 bkpflag != RTC_BKP_FLAG_LSE ，标记是 LSI 时也会重新尝试 LSE；只有标记恰好为 LSE 才走"已初始化"快路径。源码注释把编号 0 叫作 BKP0、把 DR0 说成保留，实际读写都落在 DR1，读代码按 (&BKP->DR1)[bkrx] 理解。 
 — RTC_ERR_LSE_FAILED 不是停机错误：库已经回退到 LSI 继续配置，返回 −4 只提醒走时精度已变。图形块不接收这个返回值，串口里看不到晶振故障。 
 — 快路径只置 SECIE ，没有重新置 ALRIE 。复位后闹钟中断是否仍有效，取决于备份域里 RTC->CRH.ALRIE 是否保持；不能假定每次复位都重新打开了闹钟中断。 
 — 等 LSERDY 用 delay(5) 循环，前提是 SysTick 1 ms 已经起来，图形工程由 APM32F103xx_init() 完成。 
 — 返回 RTC_ERR_NOT_RUNNING 时库已经把备份域复位，用户写在 BKP 里的数据一并清掉；必须再次调用 RTC_Init() 才会重新配置。 
 【寄存器与内存落点】 RTC_Init() 实际拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB1ENR.PWREN / BKPEN 
 1 
 开 PWR 与 BKP 时钟 
 
 PWR->CR.DBP 
 1 
 解除备份域写保护 
 
 BKP->DR1（库编号 0） 
 0x5050 / 0x5051 / 0xFFFF 
 LSE / LSI / 需重新初始化标记 
 
 RCC->BDCR.LSEON / LSERDY 
 1 / 等到 1 
 外部 32.768 kHz 起振 
 
 RCC->CSR.LSION / LSIRDY 
 1 / 等到 1 
 LSI 回退起振 
 
 RCC->BDCR.RTCSEL[1:0] 
 LSE 或 LSI 
 选择 RTC 时钟源 
 
 RCC->BDCR.RTCEN 
 1 
 使能 RTC 时钟 
 
 RTC->CRL.RTOFF / RSF 
 等到 1 
 上次写完成 / 寄存器同步 
 
 RTC->CRH.SECIE / ALRIE 
 1 
 开秒中断与闹钟中断（配置分支） 
 
 RTC->PRLH / PRLL 
 0 / 32767 或 39999 
 得到 1 Hz 节拍 
 
 RTC->CRL.CNF 
 1→0 
 进 / 出配置模式 
 
 RTC->CNTH:CNTL 
 2020-01-01 的秒数 
 首次默认时间 
 
 RTC->DIVL 
 连续读两次比较 
 快路径检测计数器是否运行 
 
 NVIC（RTC_IRQn） 
 优先级 0、使能 
 开中断 
 
 calendar / rtc_clock_source 
 RAM 静态变量 
 当前时间与时钟源的软件状态 
 
 【换成 HAL 库怎么写】 先选时钟源，再初始化句柄 
 /* MspInit 里开 PWR/BKP 时钟、置 DBP、配 LSE 引脚与 NVIC */
RTC_HandleTypeDef hrtc;
hrtc.Instance = RTC;
hrtc.Init.AsynchPrediv = RTC_AUTO_1_SECOND;
hrtc.Init.OutPut = RTC_OUTPUTSOURCE_NONE;
HAL_RTC_Init(&hrtc);
HAL_RTCEx_SetSecond_IT(&hrtc);
HAL_NVIC_SetPriority(RTC_IRQn, 0, 0);
HAL_NVIC_EnableIRQ(RTC_IRQn); 
 HAL_RTC_Init 按 AsynchPrediv 写预分频、开备份域访问、等 RTOFF/RSF，但不替你选 LSE/LSI；时钟源要靠 __HAL_RCC_LSE_CONFIG() 与 __HAL_RCC_RTC_CONFIG() 在 MspInit 里定。LSE 失败自动回退 LSI 并写 BKP 标记这套逻辑 HAL 里没有，需要自己写。本 SDK 启动表只有 RTC_IRQn （IRQ 3），秒与闹钟共用一个向量，两种 HAL 入口都要在 RTC_IRQHandler() 里调，见第 6、7 块。 

##### 2、设置当前时间（RTC_SetTime） 
 【积木】 按年、月、日、时、分、秒设置当前时间；库把日期换算成计数器秒数。 
 
 【图形块生成的源码】 
 RTC_SetTime((uint16_t)(2025), (uint8_t)(1), (uint8_t)(1),
 (uint8_t)(0), (uint8_t)(0), (uint8_t)(0)); 
 本章范例1 把同一块积木填成 2026、8、12、9、30、0，串口从 09:30:00 开始逐秒打印。 
 【函数说明】 建立初始时间或由外部校时时调用。函数把公历日期时间折成距 1970-01-01 的 32 位秒数，写进 RTC 计数器后立即刷新 calendar 。主循环读字段不需要再手算秒数。 
 【参数与返回值】 
 • syear ：年份，函数只拒绝小于 1970 的值；注释写的可用范围是 1970～2105，因为 32 位秒数在 2106 年溢出。 
 • smon ：月份，1～12。 
 • sday ：日期，1～31。函数不核对当月实际天数，2 月 30 日也会通过检查。 
 • hour ：小时，0～23。 
 • min ：分钟，0～59。 
 • sec ：秒，0～59。 
 • 返回值 ： RTC_OK(0) 表示时间已写入并刷新 calendar ； RTC_ERR_PARAM(-2) 表示上述字段越界。本函数只有这两条返回路径：进 / 出配置模式时内部的 RTOFF 等待结果被强制丢弃，超时不会返回 -3 。 
 【天问库源码】 lib/APM32F1xx_RTC.h （ RTC_SetTime 与它调用的 RTC_Date2Sec 、 RTC_IsLeapYear ；本函数注释写 RTC_ERR_TIMEOUT ，实际返回路径里没有） 
 /**
 * @brief 判断闰年
 * @retval 1 闰年; 0 平年
 */
static uint8_t RTC_IsLeapYear(uint16_t year)
{
 if (((year % 4U) == 0U && (year % 100U) != 0U) || (year % 400U) == 0U)
 {
 return 1U;
 }
 return 0U;
}
/**
 * @brief 公历日期时间转秒数 (基于 1970-01-01 00:00:00)
 * @note 算法移植自原 rtc.c (Kim Larsen 公式), 兼容 unix 时间戳
 * uint32_t 范围可表示至 2106 年
 * @retval 距 1970-01-01 的秒数
 */
static uint32_t RTC_Date2Sec(uint16_t syear, uint8_t smon, uint8_t sday,
 uint8_t hour, uint8_t min, uint8_t sec)
{
 uint32_t Y, M, D, X, T;
 int32_t monx = (int32_t)smon; /* 月份转为大格式值, 便于运算 */

 if ((monx -= 2) <= 0) /* 1..12 -> 11,12,1..10 (把 2 月放最后) */
 {
 monx += 12;
 syear -= 1U;
 }

 Y = (uint32_t)(syear - 1U) * 365U + (syear / 4U) - (syear / 100U) + (syear / 400U);
 M = (367U * (uint32_t)monx) / 12U - 30U + 59U;
 D = (uint32_t)sday - 1U;
 X = Y + M + D - 719162U; /* 减去公元元年到 1970 年的天数 */
 T = ((X * 24U + hour) * 60U + min) * 60U + sec;
 return T;
}
/**
 * @brief 设置 RTC 时间
 * @param syear : 年 (1970~2105)
 * @param smon : 月 1~12
 * @param sday : 日 1~31
 * @param hour : 时 0~23
 * @param min : 分 0~59
 * @param sec : 秒 0~59
 * @retval RTC_OK 成功; RTC_ERR_TIMEOUT 写入超时
 */
RTC_Status RTC_SetTime(uint16_t syear, uint8_t smon, uint8_t sday,
 uint8_t hour, uint8_t min, uint8_t sec)
{
 uint32_t seccount;

 if (syear < 1970U || smon == 0U || smon > 12U || sday == 0U || sday > 31U ||
 hour > 23U || min > 59U || sec > 59U)
 {
 return RTC_ERR_PARAM;
 }

 seccount = RTC_Date2Sec(syear, smon, sday, hour, min, sec);
 RTC_EnableBackupAccess();

 RTC_EnterConfig();
 RTC->CNTL = seccount & 0xFFFFU;
 RTC->CNTH = seccount >> 16;
 RTC_ExitConfig();

 RTC_GetTime(); /* 设置后立即刷新 */
 return RTC_OK;
} 
 【代码怎么走通】 
 ① 六个字段做范围检查，任一越界直接返回 -2 ，不碰任何寄存器。 
 ② RTC_Date2Sec() 把 1、2 月挪到上一年末尾，用 (syear-1)*365 + syear/4 - syear/100 + syear/400 算此前整年的天数，加上当月表偏移与日偏移，减 719162 得到距 1970-01-01 的天数；再乘 86400 并加时分秒，得到 uint32_t 秒数。 
 ③ RTC_EnableBackupAccess() 解保护； RTC_EnterConfig() 等 RTOFF 后置 CRL.CNF ；先写 CNTL 低 16 位，再写 CNTH 高 16 位； RTC_ExitConfig() 清 CNF 并再等一次 RTOFF。 
 ④ 调 RTC_GetTime() 把新秒数折回日历字段，紧接着读 calendar 就是刚设的时间。 
 【注意点】 
 — 年份上限只写在注释里，代码只判 syear < 1970 ；传 2106 及以上会让秒数在 uint32_t 上绕回，库不会拦。 
 — 不校验月日组合：2 月 30 日、4 月 31 日都照常写进去，之后由 RTC_Date2Sec 按自然日进位，读回来是另一天。 
 — 写 CNT 必须进配置模式并等 RTOFF，而等待超时在这里被丢掉。极端情况下写入可能被硬件忽略却仍返回 RTC_OK ，关键场合要读回 CNTH:CNTL 核对。 
 — 本函数不动闹钟比较值。若新时间已越过原闹钟时刻，闹钟不会再触发，需要重新调用 RTC_SetAlarm() 。 
 — 本函数不写备份标记，复位后是否继续走时取决于备份域供电，不取决于这次设置。 
 【寄存器与内存落点】 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB1ENR.PWREN / BKPEN、PWR->CR.DBP 
 1 
 打开备份域写权限 
 
 RTC->CRL.RTOFF 
 等到 1 
 确认上次写完成 
 
 RTC->CRL.CNF 
 1→0 
 进 / 出配置模式 
 
 RTC->CNTL / RTC->CNTH 
 秒数低 16 位 / 高 16 位 
 32 位秒计数器 
 
 calendar（RAM） 
 刷新后的年月日时分秒星期 
 RTC_GetTime() 写入，图形块读它 
 
 seccount（局部变量） 
 uint32_t 
 日期换算出的秒数 
 
 【换成 HAL 库怎么写】 分设时间与日期 
 RTC_TimeTypeDef t = {0};
t.Hours = 9; t.Minutes = 30; t.Seconds = 0;
HAL_RTC_SetTime(&hrtc, &t, RTC_FORMAT_BIN);

RTC_DateTypeDef d = {0};
d.Year = 26; d.Month = 8; d.Date = 12; // 2026-08-12
HAL_RTC_SetDate(&hrtc, &d, RTC_FORMAT_BIN); 
 HAL 只把"当天秒数"（0～86399）写进计数器，年月日存在 hrtc->DateToUpdate 里（RAM），按经过天数推进；天问库把完整日期折成秒写进 32 位计数器，日期每次由秒数反算。 HAL_RTC_SetDate 会重算星期并把计数器对齐到同一天，这两套模型不兼容。 

##### 3、读取当前时间的某个字段（calendar.xxx） 
 【积木】 从已维护的当前时间读取指定字段，可选年、月、日、时、分、秒、星期。 
 
 【图形块生成的源码】 这是值积木，不生成独立语句，直接把字段名嵌进外层表达式： 
 calendar.year // 选“年”
calendar.month // 选“月”
calendar.date // 选“日”
calendar.hour // 选“时”
calendar.min // 选“分”
calendar.sec // 选“秒”
calendar.week // 选“星期” 
 【函数说明】 读的是 calendar 里的字段快照，不是直接读 RTC 计数器。 calendar 由秒中断每秒刷新一次； RTC_SetTime() 写完也会立即刷新一次，所以设置后紧接着读能看到新值。 
 【参数与返回值】 
 • 无运行参数；积木上的下拉框决定取哪个字段。 
 • 返回值： year 为 uint16_t （四位年份），其余字段为 uint8_t 。月 1～12，日 1～31，时 0～23，分 / 秒 0～59，星期 0＝周日、1～6＝周一～周六。 
 【天问库源码】 lib/APM32F1xx_RTC.h （ calendar 声明、 RTC_GetTime 、 RTC_GetWeek ） 
 /**
 * @brief 从 RTC 计数器刷新 calendar 时间结构体
 * @note 秒中断会自动调用本函数; 用户也可随时手动调用获取最新时间
 */
void RTC_GetTime(void)
{
 static uint16_t daycnt = 0;
 uint32_t seccount;
 uint32_t temp;
 uint16_t temp1;
 const uint8_t month_table[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

 seccount = RTC->CNTH;
 seccount <<= 16;
 seccount += RTC->CNTL;

 temp = seccount / 86400U; /* 天数 */

 if (daycnt != temp) /* 跨天, 重新计算日期 */
 {
 daycnt = temp;
 temp1 = 1970;

 while (temp >= 365U)
 {
 if (RTC_IsLeapYear(temp1))
 {
 if (temp >= 366U)
 {
 temp -= 366U;
 }
 else
 {
 break;
 }
 }
 else
 {
 temp -= 365U;
 }
 temp1++;
 }

 calendar.year = temp1;
 temp1 = 0;

 while (temp >= 28U)
 {
 if (RTC_IsLeapYear(calendar.year) && temp1 == 1U) /* 闰年 2 月 */
 {
 if (temp >= 29U)
 {
 temp -= 29U;
 }
 else
 {
 break;
 }
 }
 else
 {
 if (temp >= month_table[temp1])
 {
 temp -= month_table[temp1];
 }
 else
 {
 break;
 }
 }
 temp1++;
 }

 calendar.month = temp1 + 1U;
 calendar.date = temp + 1U;
 }

 temp = seccount % 86400U; /* 当天秒数 */
 calendar.hour = temp / 3600U;
 calendar.min = (temp % 3600U) / 60U;
 calendar.sec = (temp % 3600U) % 60U;
 calendar.week = RTC_GetWeek(calendar.year, calendar.month, calendar.date);
}
/**
 * @brief 根据公历日期计算星期
 * @param year : 年
 * @param month : 月 1~12
 * @param day : 日 1~31
 * @retval 0=周日; 1~6=周一~周六
 */
uint8_t RTC_GetWeek(uint16_t year, uint8_t month, uint8_t day)
{
 uint8_t week;

 if (month < 3U)
 {
 month += 12U;
 year--;
 }

 week = (uint8_t)((day + 1U + 2U * month + 3U * (month + 1U) / 5U +
 year + (year >> 2) - year / 100U + year / 400U) % 7U);
 return week;
} 
 【代码怎么走通】 
 ① 生成器按字段下拉框直接替换成 calendar.year / calendar.month / … / calendar.week ，不产生库函数调用。 
 ② 秒中断里 RTC_IRQHandler() 先调 RTC_GetTime() ：读 RTC->CNTH 、 RTC->CNTL 拼成 32 位秒数， temp = seccount / 86400 得到天数，余数是当天秒数。 
 ③ 静态变量 daycnt 记住上次的天数，只有跨天时才用逐年逐月扣减重算年月日；时分秒每次都从当天余秒除以 3600、取模再除 60 得到。 
 ④ 最后调 RTC_GetWeek() 用蔡勒式公式算星期，写回 calendar.week 。 
 【注意点】 
 — 读到的是最近一次秒中断刷新的快照，最坏滞后接近 1 秒。要立刻拿当前值，可以先主动调一次 RTC_GetTime() 。 
 — calendar 在头文件里是 volatile static _calendar_obj ，属于包含该头文件的那个翻译单元；中断和用户代码必须在同一个 TU，否则各看到各的副本。 
 — 星期是算法从年月日算出来的，不是硬件寄存器；年份从 1970 起算。 
 — 本块不做范围检查，年份过大时换算结果不可信，参考价值有限。 
 【寄存器与内存落点】 
 寄存器 / 内存 
 值 
 作用 
 
 RTC->CNTH / CNTL 
 读 32 位秒数 
 RTC_GetTime() 只读取，不写 
 
 calendar.year/month/date/hour/min/sec/week 
 RAM 静态结构 
 秒中断刷新，图形块读取 
 
 daycnt 
 RTC_GetTime() 内 static uint16_t 
 天数缓存，跨天才重算日期 
 
 month_table[12] 
 函数内 const 数组 
 每月天数，闰年 2 月单独处理 
 
 【换成 HAL 库怎么写】 先取时间，再取日期 
 RTC_TimeTypeDef t = {0};
RTC_DateTypeDef d = {0};
HAL_RTC_GetTime(&hrtc, &t, RTC_FORMAT_BIN);
HAL_RTC_GetDate(&hrtc, &d, RTC_FORMAT_BIN); // 必须跟在 GetTime 之后
Serial1.println(t.Hours);
Serial1.println(d.Year); 
 HAL 没有全局 calendar 。跨天进位发生在 HAL_RTC_GetTime() 内部（ apm32f1xx_hal_rtc.c 里 hours >= 24 时调 RTC_DateUpdate ），所以先取日期会拿到旧日期。日期年份是 0～99，表示 2000～2099，与天问库的四位年份不同。 

##### 4、当前时间是否已达（calendar 字段比较） 
 【积木】 判断当前时间是否已经达到积木中指定的年月日时分秒。 
 
 【图形块生成的源码】 生成器把六个字段按年→月→日→时→分→秒拼成短路或表达式，前五级用 > ，最后一级用 >= ： 
 calendar.year > (2025) ||
 calendar.year == (2025) && calendar.month > (1) ||
 calendar.year == (2025) && calendar.month == (1) && calendar.date > (1) ||
 calendar.year == (2025) && calendar.month == (1) && calendar.date == (1) && calendar.hour > (0) ||
 calendar.year == (2025) && calendar.month == (1) && calendar.date == (1) && calendar.hour == (0) && calendar.min > (0) ||
 calendar.year == (2025) && calendar.month == (1) && calendar.date == (1) && calendar.hour == (0) && calendar.min == (0) && calendar.sec >= (0) 
 【函数说明】 纯软件比较，不生成库函数调用，也不访问 RTC 寄存器。把当前日历与目标时刻按字段逐项比较，任一级已经超过就判为"已达"，因此语义是"到达或超过"，不是"恰好等于"。 
 【参数与返回值】 
 • 六个设定值分别对应年、月、日、时、分、秒；生成时缺省为 2025、1、1、0、0、0。 
 • 返回值：布尔表达式，真表示当前时间已到或已过目标时刻。 
 【天问库源码】 本块没有独立库函数，只依赖第 3 块的 calendar 声明与 RTC_GetTime() 刷新： 
 volatile static _calendar_obj calendar; /* 当前时间 (中断自动刷新) */ 
 【代码怎么走通】 
 ① 生成器依次拼出 calendar.year > 目标年 || (calendar.year == 目标年 && calendar.month > 目标月) || … ，秒一级用 >= 。 
 ② 表达式里的 calendar.* 是 RAM 快照，由秒中断每秒刷新一次。 
 ③ 任一级为真短路返回真；只有前五级全相等且秒 >= 目标秒时才在最后一级判真。 
 【注意点】 
 — 这是轮询比较，不是闹钟：不进中断、不触发回调，主循环要自己反复判断。 
 — 判断粒度约 1 秒，误差来自 calendar 的刷新间隔。要按中断时刻动作，用"设置闹钟"加"闹钟到时执行"。 
 — 不校验目标时刻合法性；填 2025-02-30 这种日期照样拼进表达式，但 calendar 永远不会出现 2 月 30 日，条件不会成立。 
 — 同样受 calendar 的翻译单元限制：用户代码必须和中断服务在同一个 TU 里包含 APM32F1xx_RTC.h 。 
 【寄存器与内存落点】 只读写 RAM，不拨任何寄存器 
 内存 
 值 
 作用 
 
 calendar.year/month/date/hour/min/sec 
 秒中断刷新的快照 
 比较左侧 
 
 生成器字面量 
 2025 / 1 / 1 / 0 / 0 / 0 等 
 比较右侧 
 
 【换成 HAL 库怎么写】 字段换成 HAL 结构体，比较逻辑不变 
 HAL_RTC_GetTime(&hrtc, &t, RTC_FORMAT_BIN);
HAL_RTC_GetDate(&hrtc, &d, RTC_FORMAT_BIN);
if ((d.Year > 25) || (d.Year == 25 && d.Month > 8) || ...) { /* 已到点 */ } 
 HAL 的日期字段是两位年份、 RTC_MONTH_xxx 或 BIN 月值，比较前要先确定传的是 BIN 还是 BCD；其余逻辑相同。 

#### 二、闹钟与事件 
 【调用链速览】图形块 → 生成的 RTC_SetAlarm() / APM32_RTC_SecondCallback / APM32_RTC_AlarmCallback → lib/APM32F1xx_RTC.h → RTC->ALRH:ALRL 、 RTC->CRH.ALRIE/SECIE 、 RTC->CRL.ALRF/SECF 。闹钟只写比较值，事件块只挂函数指针。 

##### 5、设置闹钟为（RTC_SetAlarm） 
 【积木】 按年月日时分秒设置一次闹钟比较时刻。 
 
 【图形块生成的源码】 
 RTC_SetAlarm((uint16_t)(2025), (uint8_t)(1), (uint8_t)(1),
 (uint8_t)(0), (uint8_t)(0), (uint8_t)(0)); 
 本章范例3 把闹钟设为 2026、8、12、9、30、10，与初始时刻相隔 10 秒。 
 【函数说明】 把指定绝对时刻折成秒数写入闹钟寄存器。计数走到该值时硬件置 ALRF 进中断，调用已注册的闹钟回调。本函数不返回"已经到点"的布尔值，到点由中断通知。 
 【参数与返回值】 
 • syear ：闹钟年份，按本章日历范围使用，代码只拒绝小于 1970 的值。 
 • smon / sday / hour / min / sec ：月 1～12、日 1～31、时 0～23、分 0～59、秒 0～59。 
 • 返回值 ： RTC_OK(0) 表示闹钟时刻已写入； RTC_ERR_PARAM(-2) 表示字段越界。进 / 出配置模式的 RTOFF 等待被丢弃，不返回 -3 。 
 【天问库源码】 lib/APM32F1xx_RTC.h （ RTC_SetAlarm ；日期换算复用第 2 块的 RTC_Date2Sec ） 
 /**
 * @brief 设置闹钟 (到时触发闹钟中断, 调用已注册的闹钟回调)
 * @param syear : 年
 * @param smon : 月
 * @param sday : 日
 * @param hour : 时
 * @param min : 分
 * @param sec : 秒
 * @retval RTC_OK 成功; RTC_ERR_TIMEOUT 写入超时
 */
RTC_Status RTC_SetAlarm(uint16_t syear, uint8_t smon, uint8_t sday,
 uint8_t hour, uint8_t min, uint8_t sec)
{
 uint32_t seccount;

 if (syear < 1970U || smon == 0U || smon > 12U || sday == 0U || sday > 31U ||
 hour > 23U || min > 59U || sec > 59U)
 {
 return RTC_ERR_PARAM;
 }

 seccount = RTC_Date2Sec(syear, smon, sday, hour, min, sec);
 RTC_EnableBackupAccess();

 RTC_EnterConfig();
 RTC->ALRL = seccount & 0xFFFFU;
 RTC->ALRH = seccount >> 16;
 RTC_ExitConfig();

 return RTC_OK;
} 
 【代码怎么走通】 
 ① 六个字段做范围检查，越界返回 -2 。 
 ② RTC_Date2Sec() 把日期折成 uint32_t 秒数，与设置当前时间用同一套算法。 
 ③ 解备份域写保护，等 RTOFF 后置 CNF ，先写 ALRL 低 16 位、再写 ALRH 高 16 位，清 CNF 并再等 RTOFF，返回 RTC_OK 。 
 ④ 闹钟中断使能位 CRH.ALRIE 由 RTC_Init() 的配置分支置起；计数匹配时 CRL.ALRF 置位进 RTC_IRQHandler() ，回调路径见第 7 块。 
 【注意点】 
 — 一次性闹钟：ALR 只有一个比较值，到点后库不会改成第二天；要再次触发必须重设。 
 — 函数不检查设定时刻是否在未来。设定值小于等于当前计数时，下一次计数比较就会触发，没有"未来时刻"保护。 
 — 不写 calendar ，也不清 ALRF 。上一次闹钟标志没清干净会立刻再进一次中断；正常路径由 RTC_IRQHandler() 清标志。 
 — 快路径初始化只置 SECIE ，不重开 ALRIE 。复位后若 CRH.ALRIE 未保持，闹钟不会触发，即使 ALR 值还在。 
 — 年份同样只判下限，超上限会让秒数绕回。 
 【寄存器与内存落点】 
 寄存器 / 位 
 值 
 作用 
 
 RTC->CRL.RTOFF / CNF 
 等到 1 / 1→0 
 写前确认、进 / 出配置模式 
 
 RTC->ALRL / RTC->ALRH 
 秒数低 16 位 / 高 16 位 
 闹钟比较值 
 
 RTC->CRH.ALRIE 
 1（Init 配置分支） 
 闹钟中断使能 
 
 RTC->CRL.ALRF 
 硬件置 1，ISR 清 0 
 到点标志 
 
 PWR->CR.DBP 等 
 1 
 写寄存器前解保护 
 
 【换成 HAL 库怎么写】 闹钟只有当天时刻 
 RTC_AlarmTypeDef a = {0};
a.AlarmTime.Hours = 9; a.AlarmTime.Minutes = 30; a.AlarmTime.Seconds = 10;
a.Alarm = RTC_ALARM_A;
HAL_RTC_SetAlarm_IT(&hrtc, &a, RTC_FORMAT_BIN); 
 HAL 的 RTC_AlarmTypeDef 只有时分秒，没有日期字段，闹钟只能定在当天某时刻； SetAlarm_IT() 发现设定时刻早于当前时刻会自动加一天（ apm32f1xx_hal_rtc.c 里 counter_alarm < counter_time 分支），还会清 ALRAF 、开 RTC_IT_ALRA 和 EXTI 上升沿，但 NVIC 要自己在 MspInit 里开。天问库则是把完整日期折成秒直接写 ALR，没有自动加一天的动作。 

##### 6、每秒钟自动执行（RTC_AttachSecondCallback） 
 【积木】 注册秒事件回调；每秒到来时执行积木容器内的操作。本章范例3 在里面翻转 PB5。 
 
 【图形块生成的源码】 生成器把容器内语句放进 definitions 区的固定函数，把注册放进 setup 区： 
 /* definitions 区 */
void APM32_RTC_SecondCallback(void) {
 /* 积木容器内的语句，例如翻转 PB5 */
}

/* setup 区 */
RTC_AttachSecondCallback(APM32_RTC_SecondCallback); 
 【函数说明】 登记秒事件处理函数。秒中断本身由 RTC_Init() 打开，并且在调回调之前先刷新 calendar ；本块只负责把用户函数地址交给库。 
 【参数与返回值】 
 • callback ：无参数、无返回值的函数地址，类型 RTC_Callback ；传 NULL 可取消秒回调。 
 • 返回值： void 。 
 【天问库源码】 lib/APM32F1xx_RTC.h （ RTC_AttachSecondCallback 与完整 RTC_IRQHandler ；第 7 块复用同一个中断函数） 
 /**
 * @brief 注册秒中断回调 (每秒触发一次)
 * @param callback : 回调函数 (在中断中调用, 禁止阻塞操作)
 * @note 秒中断在 RTC_Init 中已默认使能, 用于自动刷新 calendar;
 * 注册回调后, 每秒刷新 calendar 后会额外调用本回调
 */
void RTC_AttachSecondCallback(RTC_Callback callback)
{
 rtc_second_callback = callback;
}
/**
 * @brief RTC 全局中断服务函数
 * @note 处理秒中断 (刷新 calendar) 和闹钟中断 (调用回调)
 */
void RTC_IRQHandler(void)
{
 if ((RTC->CRL & RTC_CRL_SECF) != 0U) /* 秒中断 */
 {
 RTC_GetTime();
 RTC->CRL &= ~RTC_CRL_SECF;
 if (rtc_second_callback != NULL)
 {
 rtc_second_callback();
 }
 }

 if ((RTC->CRL & RTC_CRL_ALRF) != 0U) /* 闹钟中断 */
 {
 RTC->CRL &= ~RTC_CRL_ALRF;
 if (rtc_alarm_callback != NULL)
 {
 rtc_alarm_callback();
 }
 }

 RTC->CRL &= ~RTC_CRL_OWF; /* 清溢出标志 */

 (void)RTC_WaitRTOff(); /* 等待写操作完成再退出 */
} 
 【代码怎么走通】 
 ① 生成器把"每秒钟自动执行"容器里的语句包进 APM32_RTC_SecondCallback() ，在 setup 区生成注册语句。 
 ② RTC_AttachSecondCallback() 把地址存进静态函数指针 rtc_second_callback 。 
 ③ RTC_Init() 已置 CRH.SECIE 并使能 RTC_IRQn ；每秒 CRL.SECF 置位进入中断。 
 ④ RTC_IRQHandler() 先调 RTC_GetTime() 刷新 calendar ，清 SECF ，再检查指针非空并调用回调；退出前等 RTOFF。 
 【注意点】 
 — 回调在中断上下文执行，不能放 delay() 、长字符串串口打印等阻塞操作。范例3 只翻转 PB5，符合要求；要打印就照范例3 那样在回调里置 flag，由主循环输出。 
 — 库先刷新 calendar 再调回调，所以回调里读到的时间已经是新的一秒。 
 — 秒中断由 RTC_Init() 打开，本积木不负责开中断；反过来，只调 RTC_Init() 不挂回调也能走时。 
 — 传 NULL 可取消； RTC_DetachCallbacks() 会同时清掉秒与闹钟两个回调，不能单独取消秒回调而保留闹钟回调。 
 — 回调名固定为 APM32_RTC_SecondCallback 。生成器用同名键覆盖，放多个"每秒钟自动执行"积木不会得到多个回调，只会留下最后一个。 
 【寄存器与内存落点】 
 寄存器 / 内存 
 值 
 作用 
 
 rtc_second_callback（RAM 静态指针） 
 函数地址 / NULL 
 保存用户回调 
 
 RTC->CRH.SECIE 
 1 
 秒中断使能，由 RTC_Init() 置起 
 
 RTC->CRL.SECF 
 硬件置 1、ISR 清 0 
 每秒事件标志 
 
 calendar（RAM） 
 中断中先刷新 
 回调读到的时间快照 
 
 RTC->CRL.RTOFF 
 退出前等到 1 
 确认写操作完成 
 
 【换成 HAL 库怎么写】 固定回调名，只置标志 
 void HAL_RTCEx_RTCEventCallback(RTC_HandleTypeDef *h) {
 if (h->Instance == RTC) { g_sec_flag = 1; }
}
void RTC_IRQHandler(void) {
 HAL_RTCEx_RTCIRQHandler(&hrtc); // 秒事件：清 SEC 标志并调上面回调
 HAL_RTC_AlarmIRQHandler(&hrtc); // 闹钟事件，见第 7 块
}
HAL_RTCEx_SetSecond_IT(&hrtc);
HAL_NVIC_EnableIRQ(RTC_IRQn); 
 HAL 不支持任意函数指针注册，秒事件回调固定为 HAL_RTCEx_RTCEventCallback() ；通常只在里面置标志，实际动作放主循环。本 SDK 启动表里没有 RTC_Alarm_IRQHandler ，只有 RTC_IRQn ，所以两个 HAL 入口要写进同一个 RTC_IRQHandler() 。 

##### 7、闹钟到时执行（RTC_AttachAlarmCallback） 
 【积木】 注册闹钟到点回调；计数达到闹钟时刻时执行积木容器。本章范例3 在里面把 flag 置 1。 
 
 【图形块生成的源码】 
 /* definitions 区 */
void APM32_RTC_AlarmCallback(void) {
 /* 积木容器内的语句，例如 flag = 1; */
}

/* setup 区 */
RTC_AttachAlarmCallback(APM32_RTC_AlarmCallback); 
 【函数说明】 登记闹钟到点处理函数。它只负责保存函数地址；真正触发依赖第 5 块写入的 ALR 值和 RTC_Init() 打开的闹钟中断。中断里先清 ALRF 再调回调，回调只置标志、不打印，打印交给主循环。 
 【参数与返回值】 
 • callback ：无参数、无返回值的函数地址；传 NULL 可取消闹钟回调。 
 • 返回值： void 。 
 【天问库源码】 lib/APM32F1xx_RTC.h （ RTC_AttachAlarmCallback ； RTC_IRQHandler 与第 6 块是同一个函数，这里完整列出） 
 /**
 * @brief 注册闹钟中断回调 (闹钟时间到时触发一次)
 * @param callback : 回调函数 (在中断中调用, 禁止阻塞操作)
 * @note 闹钟中断在 RTC_Init 中已使能, 但需先 RTC_SetAlarm 设置闹钟时间才会触发
 */
void RTC_AttachAlarmCallback(RTC_Callback callback)
{
 rtc_alarm_callback = callback;
}
/**
 * @brief RTC 全局中断服务函数
 * @note 处理秒中断 (刷新 calendar) 和闹钟中断 (调用回调)
 */
void RTC_IRQHandler(void)
{
 if ((RTC->CRL & RTC_CRL_SECF) != 0U) /* 秒中断 */
 {
 RTC_GetTime();
 RTC->CRL &= ~RTC_CRL_SECF;
 if (rtc_second_callback != NULL)
 {
 rtc_second_callback();
 }
 }

 if ((RTC->CRL & RTC_CRL_ALRF) != 0U) /* 闹钟中断 */
 {
 RTC->CRL &= ~RTC_CRL_ALRF;
 if (rtc_alarm_callback != NULL)
 {
 rtc_alarm_callback();
 }
 }

 RTC->CRL &= ~RTC_CRL_OWF; /* 清溢出标志 */

 (void)RTC_WaitRTOff(); /* 等待写操作完成再退出 */
} 
 【代码怎么走通】 
 ① 生成器把容器内的语句包进 APM32_RTC_AlarmCallback() ，在 setup 区生成注册语句。 
 ② RTC_AttachAlarmCallback() 把地址存进静态函数指针 rtc_alarm_callback 。 
 ③ 计数与 ALR 相等时 CRL.ALRF 置位，进入 RTC_IRQHandler() ；秒中断分支与闹钟分支各自独立判断，先处理秒事件，再处理闹钟事件。 
 ④ 闹钟分支清 ALRF 、检查指针非空并调用回调；回调置 flag 后退出，主循环看到 flag 再清零并打印提示。 
 【注意点】 
 — 只注册回调、不调 RTC_SetAlarm() 写 ALR，事件永远不会发生。 
 — 闹钟是一次性的，到点后不会自动改到下一时刻；连续触发要重新设置 ALR。 
 — 回调在中断上下文，不能做阻塞操作。范例3 的 flag = 1 是正确写法。 
 — RTC_DetachCallbacks() 一次清掉两个回调，没有单独取消闹钟回调的接口。 
 — 复位后 CRH.ALRIE 是否保持决定了闹钟是否还能触发；快路径初始化的 RTC_Init() 只置 SECIE ，不会补开闹钟中断。 
 【寄存器与内存落点】 
 寄存器 / 内存 
 值 
 作用 
 
 rtc_alarm_callback（RAM 静态指针） 
 函数地址 / NULL 
 保存用户回调 
 
 RTC->ALRH:ALRL 
 第 5 块写入的秒数 
 比较基准 
 
 RTC->CRH.ALRIE 
 1 
 闹钟中断使能 
 
 RTC->CRL.ALRF 
 硬件置 1、ISR 清 0 
 到点标志 
 
 flag（用户 volatile 变量） 
 回调置 1、主循环清 0 
 跨上下文通知 
 
 【换成 HAL 库怎么写】 闹钟回调独立，中断入口仍共用 
 void HAL_RTC_AlarmAEventCallback(RTC_HandleTypeDef *h) {
 alarm_flag = 1;
}
/* 与第 6 块同一个 RTC_IRQHandler，里面先后调两个入口 */
void RTC_IRQHandler(void) {
 HAL_RTCEx_RTCIRQHandler(&hrtc);
 HAL_RTC_AlarmIRQHandler(&hrtc); // 调 AlarmAEventCallback，再清 ALRAF 与 EXTI 挂起
} 
 HAL 的闹钟回调固定为 HAL_RTC_AlarmAEventCallback() ，不支持函数指针注册。 HAL_RTC_AlarmIRQHandler() 内部先检查 RTC_IT_ALRA 与 ALRAF ，调回调后清标志和 EXTI 线 17 挂起； HAL_RTC_SetAlarm_IT() 已把 EXTI 配好，NVIC 仍需用户自己开。 

#### 三、备份寄存器 
 【调用链速览】图形块 → 生成的 RTC_ReadBackup((uint32_t)(idx)) / RTC_WriteBackup((uint32_t)(idx), (uint16_t)(data)) → lib/APM32F1xx_RTC.h → (&BKP->DR1)[bkrx] 。写函数会解备份域写保护，读函数内部不做任何使能。 

##### 8、读取备份寄存器（RTC_ReadBackup） 
 【积木】 读取指定编号备份寄存器的 16 位值；用户数据从编号 1 开始。 
 
 【图形块生成的源码】 
 uint16_t boots = RTC_ReadBackup((uint32_t)(0)); // 生成器默认编号 0 
 本章范例2 把编号填成 1，读出上次保存的开机次数。 
 【函数说明】 读取备份域里的一个 16 位寄存器。主电源断开而 VBAT 仍在供电时，备份域继续保存数据；普通 SRAM 变量没有这个能力。函数本身不解保护、不开时钟，能读到值的前提是 RTC_Init() 已经置好 PWR/BKP 时钟和 DBP。 
 【参数与返回值】 
 • bkrx ：库编号 0～41，对应 BKP->DR1~DR42 ；用户数据用 1～41，编号 0 是库的时钟源标记。 
 • 返回值 ： uint16_t ，所选寄存器的值；编号大于等于 42 时返回 0。有效寄存器也可能存 0，读到 0 不能单独判定为编号错误。 
 【天问库源码】 lib/APM32F1xx_RTC.h （ RTC_ReadBackup ） 
 /**
 * @brief 读取 BKP 备份寄存器 (16 位)
 * @param bkrx : 备份寄存器编号 0~41 (对应 DR1~DR42, DR0 保留作初始化标记)
 * @retval 读取的 16 位值
 */
uint16_t RTC_ReadBackup(uint32_t bkrx)
{
 if (bkrx >= RTC_BKP_REG_COUNT)
 {
 return 0U;
 }
 return (uint16_t)(&BKP->DR1)[bkrx];
} 
 【代码怎么走通】 
 ① 先判 bkrx >= RTC_BKP_REG_COUNT(42) ，越界返回 0，不访问硬件。 
 ② 用 (&BKP->DR1)[bkrx] 做指针平移：编号 0 落在 DR1 ，编号 1 落在 DR2 ，编号 41 落在 DR42 。 
 ③ 取回 16 位值，不做符号扩展、不做范围换算。 
 【注意点】 
 — 生成器默认编号是 0，照抄会读到库的时钟源标记（0x5050/0x5051/0xFFFF），不是用户数据。案例2 用编号 1 才是对的。 
 — 库编号与硬件 DRx 差 1：编号 0 → DR1，编号 41 → DR42。头文件注释里的"DR0 保留"只是注释，按指针平移理解。 
 — 读到 0 分不清"没写过"和"存的就是 0"；需要区分时另用一个标志寄存器。 
 — 每个寄存器只有 16 位。开机次数超过 65535 会回绕，把变量声明成 32 位也没用，写回时会被截成 16 位。 
 — 主电源断开而 VBAT 没供电时数据丢失；只按复位键不会切备份域供电，数据保持。 
 【寄存器与内存落点】 
 寄存器 / 内存 
 值 
 作用 
 
 BKP->DR1~DR42 
 (&BKP->DR1)[bkrx] 
 16 位备份数据 
 
 bkrx 
 0～41 
 库编号，与硬件 DRx 差 1 
 
 PWR->CR.DBP、RCC->APB1ENR 
 由 RTC_Init() / 写函数置起 
 访问备份域的前提 
 
 【换成 HAL 库怎么写】 宏从 DR1 起算 
 uint16_t boots = (uint16_t)HAL_RTCEx_BKUPRead(&hrtc, RTC_BKP_DR2); // 库编号 1 
 HAL 的 RTC_BKP_DR1 是 1、 RTC_BKP_DR2 是 2，宏值与硬件 DRx 对得上；天问库编号比它小 1，所以库编号 1 对应 HAL 的 RTC_BKP_DR2 。 HAL_RTCEx_BKUPRead() 内部按 BKP_BASE + BackupRegister*4 取 32 位地址再掩低 16 位，与库走 (&BKP->DR1)[idx] 是同一组物理寄存器。 

##### 9、保存到备份寄存器（RTC_WriteBackup） 
 【积木】 把一个 16 位数值写入指定编号的备份寄存器。 
 
 【图形块生成的源码】 
 RTC_WriteBackup((uint32_t)(0), (uint16_t)(0)); // 生成器默认编号 0、值 0 
 本章范例2 的写法是读出编号 1、加一后写回编号 1。 
 【函数说明】 需要在复位后继续使用的简短计数或标志时调用。函数先解备份域写保护，再把 16 位值写到对应寄存器；VBAT 持续供电时，主电源断开再上电仍能读到这个值。 
 【参数与返回值】 
 • bkrx ：目标编号 0～41；用户数据用 1～41，避开库占用的编号 0。 
 • data ：要保存的 16 位值，范围 0～65535，超出部分被截断。 
 • 返回值： void 。编号大于等于 42 时函数直接返回，不写任何寄存器。 
 【天问库源码】 lib/APM32F1xx_RTC.h （ RTC_WriteBackup 与它调用的 RTC_EnableBackupAccess ） 
 /**
 * @brief 使能 PWR/BKP 时钟并取消备份域写保护 (访问 BKP/RTC 配置寄存器前必须调用)
 */
static void RTC_EnableBackupAccess(void)
{
 RCC->APB1ENR |= RCC_APB1ENR_PWREN;
 RCC->APB1ENR |= RCC_APB1ENR_BKPEN;
 PWR->CR |= PWR_CR_DBP;
}
/**
 * @brief 写入 BKP 备份寄存器 (16 位)
 * @param bkrx : 备份寄存器编号 0~41
 * @param data : 要写入的 16 位值
 * @note 会自动使能 PWR/BKP 时钟并取消备份写保护
 */
void RTC_WriteBackup(uint32_t bkrx, uint16_t data)
{
 if (bkrx >= RTC_BKP_REG_COUNT)
 {
 return;
 }
 RTC_EnableBackupAccess();
 (&BKP->DR1)[bkrx] = data;
} 
 【代码怎么走通】 
 ① 判 bkrx >= 42 ，越界直接返回。 
 ② RTC_EnableBackupAccess() 置 RCC->APB1ENR.PWREN 、 BKPEN ，再置 PWR->CR.DBP ，解除备份域写保护。 
 ③ (&BKP->DR1)[bkrx] = data ，16 位写入。调用方不需要自己置 DBP。 
 ④ 备份域由 VBAT 维持，主电源断开后再上电，第 8 块能读回同一个值。 
 【注意点】 
 — 编号 0 是库的时钟源标记，写它会破坏初始化状态判断；用户数据必须从 1 开始。生成器默认填 0，要改。 
 — 写入值按 16 位截断，32 位的开机次数要自己判断是否接近 65535。 
 — 备份寄存器没有"写完成"标志可等，连续写同一编号最后一次有效。 
 — 范例2 在初始化阶段做"读→加一→写"，每次复位都会加一；如果程序跑飞反复进入初始化，次数也会涨，不是可靠的开机计数。 
 — 写操作本身不改变 RTC 计数器；备份域掉电时数据和时间一起丢。 
 【寄存器与内存落点】 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB1ENR.PWREN / BKPEN 
 1 
 开 PWR 与 BKP 时钟 
 
 PWR->CR.DBP 
 1 
 解除备份域写保护 
 
 BKP->DR1~DR42 
 (&BKP->DR1)[bkrx] = data 
 写入 16 位数据 
 
 【换成 HAL 库怎么写】 编号比库大 1 
 uint16_t boots = (uint16_t)HAL_RTCEx_BKUPRead(&hrtc, RTC_BKP_DR2);
HAL_RTCEx_BKUPWrite(&hrtc, RTC_BKP_DR2, (uint32_t)(uint16_t)(boots + 1U)); // 库编号 1 
 HAL_RTCEx_BKUPWrite() 不自动解备份域写保护，写之前仍要置 DBP；这一点和天问库 RTC_WriteBackup() 内部自动调 RTC_EnableBackupAccess() 不同。 
 附：没有图形块、但库里公开的接口 
 第 17.4 节还列了几个没有对应积木的接口，这里只记落点，不按块展开： 
 接口 
 用途 
 落点与说明 
 
 RTC_ClockSource RTC_GetClockSource(void) 
 读软件记录的时钟源 
 返回静态变量 rtc_clock_source ，LSE=1、LSI=2、NONE=0；不是当前年月日 
 
 uint8_t RTC_GetWeek(year, month, day) 
 纯算法算星期 
 蔡勒式公式，0＝周日； RTC_GetTime() 内部会调 
 
 void RTC_DetachCallbacks(void) 
 一次清掉两个回调指针 
 不关中断、不清时间、不动 ALR 
 
 rtc_init / rtc_get_time / rtc_set_time / rtc_set_alarm / rtc_get_week / rtc_read_bkr / rtc_write_bkr 
 兼容旧版 rtc.c 的短名接口 
 都是上面新接口的薄封装，返回 0 成功、1 失败，丢掉了具体失败原因 
 
 对应源码： 
 /**
 * @brief 获取当前 RTC 时钟源
 */
RTC_ClockSource RTC_GetClockSource(void)
{
 return rtc_clock_source;
}
/**
 * @brief 注销所有中断回调
 */
void RTC_DetachCallbacks(void)
{
 rtc_second_callback = NULL;
 rtc_alarm_callback = NULL;
}
/**
 * @brief 兼容接口: RTC 初始化 (返回 0 成功 / 1 失败)
 */
uint8_t rtc_init(void)
{
 RTC_Status sta = RTC_Init();
 return (sta == RTC_OK || sta == RTC_ERR_LSE_FAILED) ? 0U : 1U;
}

/**
 * @brief 兼容接口: 刷新时间
 */
void rtc_get_time(void)
{
 RTC_GetTime();
}

/**
 * @brief 兼容接口: 设置时间 (返回 0 成功 / 1 失败)
 */
uint8_t rtc_set_time(uint16_t syear, uint8_t smon, uint8_t sday,
 uint8_t hour, uint8_t min, uint8_t sec)
{
 return (RTC_SetTime(syear, smon, sday, hour, min, sec) == RTC_OK) ? 0U : 1U;
}

/**
 * @brief 兼容接口: 设置闹钟 (返回 0 成功 / 1 失败)
 */
uint8_t rtc_set_alarm(uint16_t syear, uint8_t smon, uint8_t sday,
 uint8_t hour, uint8_t min, uint8_t sec)
{
 return (RTC_SetAlarm(syear, smon, sday, hour, min, sec) == RTC_OK) ? 0U : 1U;
}

/**
 * @brief 兼容接口: 计算星期
 */
uint8_t rtc_get_week(uint16_t year, uint8_t month, uint8_t day)
{
 return RTC_GetWeek(year, month, day);
}

/**
 * @brief 兼容接口: 读取备份寄存器
 */
uint16_t rtc_read_bkr(uint32_t bkrx)
{
 return RTC_ReadBackup(bkrx);
}

/**
 * @brief 兼容接口: 写入备份寄存器
 */
void rtc_write_bkr(uint32_t bkrx, uint16_t data)
{
 RTC_WriteBackup(bkrx, data);
} 

#### 四、串起来：一次完整调用与常见故障 
 把 9 块积木按本章三个范例的顺序串起来，就是一个能跑的 RTC 骨架。初始化只做一次；备份寄存器是跨复位状态，不要在重复执行区反复写入。 
 volatile uint8_t flag = 0;

/* 初始化阶段：UART1 115200；PB5 推挽输出 */
APM32F103xx_init();
Serial1.begin(115200);
RTC_Status rc = RTC_Init(); // 积木1
if (rc == RTC_OK || rc == RTC_ERR_LSE_FAILED) {
 RTC_ClockSource src = RTC_GetClockSource();
 RTC_SetTime((uint16_t)(2026), (uint8_t)(8), (uint8_t)(12),
 (uint8_t)(9), (uint8_t)(30), (uint8_t)(0)); // 积木2
 RTC_SetAlarm((uint16_t)(2026), (uint8_t)(8), (uint8_t)(12),
 (uint8_t)(9), (uint8_t)(30), (uint8_t)(10)); // 积木5
 uint16_t boots = RTC_ReadBackup((uint32_t)(1)); // 积木8
 RTC_WriteBackup((uint32_t)(1), (uint16_t)(boots + 1U)); // 积木9
}

/* 积木6：每秒翻转 PB5 */
void APM32_RTC_SecondCallback(void) {
 digitalWrite(PB5, !digitalRead(PB5));
}
/* 积木7：闹钟到点只置标志 */
void APM32_RTC_AlarmCallback(void) {
 flag = 1;
}

/* 重复执行区：积木3 读字段，积木4 做判断，处理闹钟标志 */
while (1) {
 if (flag != 0U) {
 flag = 0;
 Serial1.println(">>> 闹钟时间到！");
 }
 Serial1.println(calendar.year); // 积木3
 Serial1.println(calendar.hour);
 delay(1000);
} 
 注册语句由生成器放在 setup 区（ RTC_AttachSecondCallback(APM32_RTC_SecondCallback) 与 RTC_AttachAlarmCallback(APM32_RTC_AlarmCallback) ），回调定义放在 definitions 区。秒回调只翻转 LED，闹钟回调只置 flag，打印留给主循环，这是本章范例3 的上下文分工。 
 跑不通按现象查：串口没有秒推进，先查 LSE 是否起振、备份标记是不是 0x5050 、返回码是不是 RTC_ERR_LSE_FAILED ；复位后时间清零，查 VBAT 是否供电、 RTC_ERR_NOT_RUNNING 是否出现过；读到的是库标记而不是开机次数，查积木里的备份编号是不是还停在默认的 0；闹钟不触发，查是否真的写过 ALR、复位后 CRH.ALRIE 是否还在、回调是否注册； calendar 不走，查用户代码是否和中断服务在同一个翻译单元包含头文件；秒回调里打印导致卡死，查是否在中断上下文放了阻塞操作。 

### 17.5 AI Coding生成C++代码 
    这里要求它做一个掉电走时电子钟，板上有 LSE 晶振、VBAT 电池、板载按键。用串口1（115200）输出时间，用板载 KEY 校准时间——这也能证明“复位后时间不清零”这个最关键的验证点。 
 结果出现了时间错乱的bug ，直接跟ai提现象。 

 最终演示效果： 
 
 生成代码及注释（点击左边箭头展开或收起） 
 #include <APM32F103xx.h>
#include <stdint.h>
#include <stdio.h>

#include "HardwareSerial.h"
#include "APM32F1xx_KEY.h"

//====================== 宏定义 ======================//

/* 计数器纪元：计数器值 0 代表 2000-01-01 00:00:00
 * 32 位计数器最大 0xFFFFFFFF 秒 ≈ 136 年，足够用到 2136 年 */
#define EPOCH_YEAR 2000U

/* BKP 备份寄存器（VBAT 供电下保持，MCU 复位/掉电不丢） */
#define BKP_MAGIC 0x5A5AU
#define BKP_REG_FLAG RTC_BKP_DR1 /* “已初始化”标记 */
#define BKP_REG_BOOTCNT RTC_BKP_DR2 /* 启动次数（直观验证 BKP 保持） */

/* 首次上电写入的默认时间 */
#define DEFAULT_YEAR 2025U
#define DEFAULT_MONTH 1U
#define DEFAULT_DATE 1U
#define DEFAULT_HOUR 12U
#define DEFAULT_MIN 0U
#define DEFAULT_SEC 0U

#define SEC_PER_DAY 86400U
#define SEC_PER_HOUR 3600U
#define SEC_PER_MIN 60U

/* 振荡器起振超时 */
#define LSE_TIMEOUT_MS 3000U
#define LSI_TIMEOUT_MS 1000U
#define RTOFF_TIMEOUT_MS 100U

/* 时间合理性上限：2000-01-01 起 36525 天 = 2100-01-01。
 用于拦截 BKP/计数器被破坏后的异常数据，同时避免日期越界 */
#define MAX_COUNTER_SEC (36525UL * SEC_PER_DAY)

//====================== 全局变量 ====================//

RTC_HandleTypeDef hrtc;

static volatile uint8_t g_sec_flag = 0; /* 秒中断标志（中断置位，主循环消费） */
static uint8_t g_clock_is_lse = 0; /* 1=LSE 32768Hz 0=LSI ~40kHz */
static uint8_t g_boot_mode = 0; /* 0=首次初始化 1=备份域恢复 */
static uint16_t g_boot_count = 0;

static const char *const WEEK_NAME[7] =
{
 "周日", "周一", "周二", "周三", "周四", "周五", "周六"
};

//====================== 函数声明 ====================//

static HAL_StatusTypeDef RTC_Start(void);
static HAL_StatusTypeDef RTC_ClockSourceConfig(void);
static HAL_StatusTypeDef RTC_InitFirstBoot(void);
static HAL_StatusTypeDef RTC_InitRestore(void);

static uint16_t BkpRead(uint32_t reg);
static void BkpWrite(uint32_t reg, uint16_t value);

static uint8_t RTC_WaitRTOFF(void);
static uint32_t RTC_ReadCounter(void);
static HAL_StatusTypeDef RTC_WriteCounter(uint32_t seconds);
static uint8_t RTC_IsRunning(void);

static uint8_t IsLeapYear(uint16_t year);
static uint8_t MonthDays(uint8_t month, uint16_t year);
static uint8_t WeekdayOf(uint16_t year, uint8_t month, uint8_t date);
static uint32_t DateTimeToCounter(uint16_t year, uint8_t month, uint8_t date,
 uint8_t hour, uint8_t min, uint8_t sec);
static void CounterToDateTime(uint32_t counter, uint16_t *year, uint8_t *month,
 uint8_t *date, uint8_t *hour, uint8_t *min, uint8_t *sec);

static void PrintDateTime(void);
static void AdjustCounter(int32_t delta);
static void HandleKey(void);

//====================== 主程序 ======================//

int main(void)
{
 char line[96];

 /* wiring 层初始化：SysTick 1ms 中断 + HAL 时基 + GPIO 时钟。
 wiring.c 的 SysTick_Handler 会调用 HAL_IncTick()，因此
 HAL_Delay / HAL_GetTick / HAL 外设 API 均可正常使用。
 禁止在此之后再调用 HAL_Init()，否则 SysTick 被配置两次。 */
 APM32F103xx_init();

 /* 诊断外设必须早于 RTC：RTC 失败时仍能打印错误码 */
 Serial1.begin(115200);
 delay(50);

 Serial1.println("");
 Serial1.println("========================================");
 Serial1.println(" APM32F103 RTC 掉电走时电子钟");
 Serial1.println("========================================");

 KEY.begin(); /* KEY1=PE2 KEY2=PE3 KEY3=PE4，按下为低 */

 if (RTC_Start() != HAL_OK)
 {
 Serial1.println("[RTC] 初始化失败：LSE/LSI 均未起振，请检查 32.768kHz 晶振");
 while (1)
 {
 delay(1000);
 }
 }

 if (g_boot_mode == 1U)
 {
 Serial1.println("[RTC] 备份域有效 -> 时间从上次继续走（未清零）");
 }
 else
 {
 Serial1.println("[RTC] 备份域无效 -> 首次初始化，写入默认时间");
 }

 /* 每次复位 +1：直观验证 BKP 在复位后仍然保持 */
 g_boot_count = (uint16_t)(BkpRead(BKP_REG_BOOTCNT) + 1U);
 BkpWrite(BKP_REG_BOOTCNT, g_boot_count);

 snprintf(line, sizeof(line), "[RTC] 时钟源: %s 第 %u 次启动",
 (g_clock_is_lse != 0U) ? "LSE(32768Hz)" : "LSI(~40kHz)",
 (unsigned)g_boot_count);
 Serial1.println(line);

 Serial1.println("[KEY] KEY1=小时+1 KEY2=分钟+1 KEY3=恢复默认时间");
 Serial1.println("----------------------------------------");

 /* 秒中断只负责置标志，读时间/打印放主循环 */
 if (HAL_RTCEx_SetSecond_IT(&hrtc) != HAL_OK)
 {
 Serial1.println("[RTC] 秒中断使能失败");
 }
 HAL_NVIC_SetPriority(RTC_IRQn, 2, 0);
 HAL_NVIC_EnableIRQ(RTC_IRQn);

 PrintDateTime(); /* 初始化成功后立刻显示一次 */

 while (1)
 {
 if (g_sec_flag != 0U)
 {
 g_sec_flag = 0;
 PrintDateTime();
 }

 HandleKey();
 }

 return 0;
}

//====================== 函数实现 ====================//

/* ---------------- 备份寄存器读写 ---------------- */

static uint16_t BkpRead(uint32_t reg)
{
 return (uint16_t)HAL_RTCEx_BKUPRead(&hrtc, reg);
}

static void BkpWrite(uint32_t reg, uint16_t value)
{
 HAL_RTCEx_BKUPWrite(&hrtc, reg, (uint32_t)value);
}

/* ---------------- RTC 计数器原始读写 ---------------- */

/**
 * @brief 等待上一次寄存器写入完成（RTOFF=1）
 * @retval 1=完成 0=超时
 */
static uint8_t RTC_WaitRTOFF(void)
{
 uint32_t start = HAL_GetTick();

 while ((RTC->CRL & RTC_CRL_RTOFF) == 0U)
 {
 if ((HAL_GetTick() - start) > RTOFF_TIMEOUT_MS)
 {
 return 0U;
 }
 }

 return 1U;
}

/**
 * @brief 读取 32 位秒计数器，带进位撕裂保护
 * @note 计数器每秒 +1；高 16 位在读取过程中变化则重读，
 * 避免读到“旧高位 + 新低位”的错误值
 */
static uint32_t RTC_ReadCounter(void)
{
 uint32_t h1, h2, l;

 do
 {
 h1 = RTC->CNTH;
 l = RTC->CNTL;
 h2 = RTC->CNTH;
 } while (h1 != h2);

 return (h1 << 16) | (l & 0xFFFFU);
}

/**
 * @brief 写入 32 位秒计数器
 * @note 写 CNT 必须进入配置模式（置 CRL.CNF），写完退出并等 RTOFF。
 * 这里刻意不使用 HAL_RTC_SetTime：它只能写入“当天秒数”，
 * 会让日期信息丢失。
 */
static HAL_StatusTypeDef RTC_WriteCounter(uint32_t seconds)
{
 if (RTC_WaitRTOFF() == 0U)
 {
 return HAL_TIMEOUT;
 }

 RTC->CRL |= RTC_CRL_CNF; /* 进入配置模式 */
 RTC->CNTH = seconds >> 16;
 RTC->CNTL = seconds & 0xFFFFU;
 RTC->CRL &= ~RTC_CRL_CNF; /* 退出配置模式 */

 if (RTC_WaitRTOFF() == 0U)
 {
 return HAL_TIMEOUT;
 }

 return HAL_OK;
}

/**
 * @brief 通过预分频当前值 DIVL 是否变化，判断 RTC 是否在计数
 * @retval 1=在运行 0=已停止
 */
static uint8_t RTC_IsRunning(void)
{
 uint32_t first = RTC->DIVL;
 uint32_t start = HAL_GetTick();

 while ((HAL_GetTick() - start) < 50U)
 {
 if (RTC->DIVL != first)
 {
 return 1U;
 }
 }

 return 0U;
}

/* ---------------- 日期与计数器换算 ---------------- */

static uint8_t IsLeapYear(uint16_t year)
{
 if (((year % 4U) == 0U && (year % 100U) != 0U) || ((year % 400U) == 0U))
 {
 return 1U;
 }
 return 0U;
}

static uint8_t MonthDays(uint8_t month, uint16_t year)
{
 static const uint8_t days[12] =
 {
 31U, 28U, 31U, 30U, 31U, 30U, 31U, 31U, 30U, 31U, 30U, 31U
 };

 if ((month < 1U) || (month > 12U))
 {
 return 31U;
 }

 if ((month == 2U) && (IsLeapYear(year) != 0U))
 {
 return 29U;
 }

 return days[month - 1U];
}

/**
 * @brief 由公历日期求星期（Sakamoto 算法）
 * @retval 0=周日 1~6=周一~周六
 */
static uint8_t WeekdayOf(uint16_t year, uint8_t month, uint8_t date)
{
 static const uint8_t offset[12] =
 {
 0U, 3U, 2U, 5U, 0U, 3U, 5U, 1U, 4U, 6U, 2U, 4U
 };

 uint32_t y = year;

 if (month < 3U)
 {
 y -= 1U;
 }

 return (uint8_t)((y + (y / 4U) - (y / 100U) + (y / 400U)
 + offset[month - 1U] + date) % 7U);
}

/**
 * @brief 公历日期时间 -> 32 位秒计数器值（纪元 2000-01-01 00:00:00）
 */
static uint32_t DateTimeToCounter(uint16_t year, uint8_t month, uint8_t date,
 uint8_t hour, uint8_t min, uint8_t sec)
{
 uint32_t days = 0;
 uint16_t y;
 uint8_t m;

 for (y = EPOCH_YEAR; y < year; y++)
 {
 days += (IsLeapYear(y) != 0U) ? 366U : 365U;
 }

 for (m = 1U; m < month; m++)
 {
 days += MonthDays(m, year);
 }

 days += (uint32_t)(date - 1U);

 return (days * SEC_PER_DAY)
 + ((uint32_t)hour * SEC_PER_HOUR)
 + ((uint32_t)min * SEC_PER_MIN)
 + (uint32_t)sec;
}

/**
 * @brief 32 位秒计数器值 -> 公历日期时间
 * @note 这就是“掉电走时”的核心：日期完全由计数器推算，
 * 不依赖任何 RAM 变量，所以复位/断电后重新上电依然正确
 */
static void CounterToDateTime(uint32_t counter, uint16_t *year, uint8_t *month,
 uint8_t *date, uint8_t *hour, uint8_t *min, uint8_t *sec)
{
 uint32_t days = counter / SEC_PER_DAY;
 uint32_t tod = counter % SEC_PER_DAY;
 uint16_t y = EPOCH_YEAR;
 uint8_t m = 1U;
 uint16_t ydays; /* 必须是 16 位：365/366 放不进 uint8_t */

 while (1)
 {
 ydays = (IsLeapYear(y) != 0U) ? 366U : 365U;

 if (days < (uint32_t)ydays)
 {
 break;
 }

 days -= ydays;
 y++;
 }

 while (1)
 {
 uint8_t md = MonthDays(m, y);

 if (days < (uint32_t)md)
 {
 break;
 }

 days -= md;
 m++;

 /* 防御：年月同时越界时不再进位，直接收敛到有效日期 */
 if (m > 12U)
 {
 m = 1U;
 y++;

 if (y > 2135U)
 {
 y = 2135U;
 m = 12U;
 days = 31U - 1U;
 break;
 }
 }
 }

 *year = y;
 *month = m;
 *date = (uint8_t)(days + 1U);
 *hour = (uint8_t)(tod / SEC_PER_HOUR);
 *min = (uint8_t)((tod % SEC_PER_HOUR) / SEC_PER_MIN);
 *sec = (uint8_t)(tod % SEC_PER_MIN);
}

/* ---------------- 时钟源配置 ---------------- */

/**
 * @brief 起振 RTC 低速时钟并选为 RTC 时钟源
 * @note 优先 LSE（精度高）；LSE 超时未起振则回退 LSI。
 * 必须留超时出口，否则晶振缺失/损坏会让程序永久卡死
 */
static HAL_StatusTypeDef RTC_ClockSourceConfig(void)
{
 uint32_t start;

 __HAL_RCC_PWR_CLK_ENABLE();
 __HAL_RCC_BKP_CLK_ENABLE();
 HAL_PWR_EnableBkUpAccess(); /* PWR_CR.DBP=1，否则 RTC/BKP 写入被忽略 */

 __HAL_RCC_LSE_CONFIG(RCC_LSE_ON);
 start = HAL_GetTick();
 while (__HAL_RCC_GET_FLAG(RCC_FLAG_LSERDY) == RESET)
 {
 if ((HAL_GetTick() - start) >= LSE_TIMEOUT_MS)
 {
 break;
 }
 }

 if (__HAL_RCC_GET_FLAG(RCC_FLAG_LSERDY) != RESET)
 {
 __HAL_RCC_RTC_CONFIG(RCC_RTCCLKSOURCE_LSE);
 g_clock_is_lse = 1;
 }
 else
 {
 __HAL_RCC_LSE_CONFIG(RCC_LSE_OFF);
 __HAL_RCC_LSI_ENABLE();

 start = HAL_GetTick();
 while (__HAL_RCC_GET_FLAG(RCC_FLAG_LSIRDY) == RESET)
 {
 if ((HAL_GetTick() - start) >= LSI_TIMEOUT_MS)
 {
 return HAL_TIMEOUT;
 }
 }

 __HAL_RCC_RTC_CONFIG(RCC_RTCCLKSOURCE_LSI);
 g_clock_is_lse = 0;
 }

 __HAL_RCC_RTC_ENABLE(); /* 先选时钟源，再使能 RTC */
 return HAL_OK;
}

/* ---------------- 首次初始化 ---------------- */

/**
 * @brief 首次上电 / 备份域无效时的完整初始化
 * @note 会复位备份域，清空计数器与全部 BKP 寄存器
 */
static HAL_StatusTypeDef RTC_InitFirstBoot(void)
{
 uint32_t seconds;

 g_clock_is_lse = 0;

 __HAL_RCC_PWR_CLK_ENABLE();
 __HAL_RCC_BKP_CLK_ENABLE();
 HAL_PWR_EnableBkUpAccess();

 /* 复位备份域：清除旧计数器与 BKP，使 RTCSEL 可以可靠重选 */
 __HAL_RCC_BACKUPRESET_FORCE();
 __HAL_RCC_BACKUPRESET_RELEASE();

 if (RTC_ClockSourceConfig() != HAL_OK)
 {
 return HAL_ERROR;
 }

 /* 句柄必须先于任何 HAL_RTC_* 调用建立 */
 hrtc.Instance = RTC;
 hrtc.Init.AsynchPrediv = RTC_AUTO_1_SECOND; /* 自动算出 1Hz 时基 */
 hrtc.Init.OutPut = RTC_OUTPUTSOURCE_NONE;

 if (HAL_RTC_Init(&hrtc) != HAL_OK)
 {
 return HAL_ERROR;
 }

 /* 直接把“完整日期时间”折算成秒写入计数器 */
 seconds = DateTimeToCounter(DEFAULT_YEAR, DEFAULT_MONTH, DEFAULT_DATE,
 DEFAULT_HOUR, DEFAULT_MIN, DEFAULT_SEC);
 if (RTC_WriteCounter(seconds) != HAL_OK)
 {
 return HAL_ERROR;
 }

 BkpWrite(BKP_REG_FLAG, BKP_MAGIC);
 return HAL_OK;
}

/* ---------------- 从备份域恢复 ---------------- */

/**
 * @brief MCU 复位 / 断电重启后继续计时
 * @note 要点：
 * 1) 计数器在 VBAT 下由硬件持续累加，复位不清零；
 * 2) 日期由计数器换算而来，不依赖 RAM 中的 DateToUpdate；
 * 3) 因此这里只需恢复时钟与预分频，无需重写计数器。
 * 千万不要调用 HAL_RTC_GetTime/SetDate：它们会把计数器
 * “折叠”回当天，把天数搬进 RAM，复位后日期就丢了。
 */
static HAL_StatusTypeDef RTC_InitRestore(void)
{
 uint32_t src;
 uint32_t start;

 g_clock_is_lse = 0;

 __HAL_RCC_PWR_CLK_ENABLE();
 __HAL_RCC_BKP_CLK_ENABLE();
 HAL_PWR_EnableBkUpAccess();

 src = __HAL_RCC_GET_RTC_SOURCE();

 if (src == RCC_RTCCLKSOURCE_LSE)
 {
 start = HAL_GetTick();
 while (__HAL_RCC_GET_FLAG(RCC_FLAG_LSERDY) == RESET)
 {
 if ((HAL_GetTick() - start) >= LSE_TIMEOUT_MS)
 {
 return HAL_ERROR; /* 晶振异常，交给首次流程重来 */
 }
 }
 g_clock_is_lse = 1;
 }
 else if (src == RCC_RTCCLKSOURCE_LSI)
 {
 __HAL_RCC_LSI_ENABLE();

 start = HAL_GetTick();
 while (__HAL_RCC_GET_FLAG(RCC_FLAG_LSIRDY) == RESET)
 {
 if ((HAL_GetTick() - start) >= LSI_TIMEOUT_MS)
 {
 return HAL_ERROR;
 }
 }
 g_clock_is_lse = 0;
 }
 else
 {
 return HAL_ERROR; /* 无有效时钟源 */
 }

 __HAL_RCC_RTC_ENABLE();

 hrtc.Instance = RTC;
 hrtc.Init.AsynchPrediv = RTC_AUTO_1_SECOND;
 hrtc.Init.OutPut = RTC_OUTPUTSOURCE_NONE;

 /* HAL_RTC_Init 只写预分频并等待同步，不会清零 CNT */
 if (HAL_RTC_Init(&hrtc) != HAL_OK)
 {
 return HAL_ERROR;
 }

 if (RTC_IsRunning() == 0U)
 {
 return HAL_ERROR; /* 计数器不动，备份域数据不可信 */
 }

 if (RTC_ReadCounter() > MAX_COUNTER_SEC)
 {
 return HAL_ERROR; /* 计数器值不合理 */
 }

 return HAL_OK;
}

/* ---------------- 统一启动入口 ---------------- */

static HAL_StatusTypeDef RTC_Start(void)
{
 uint16_t flag;
 uint32_t src;

 hrtc.Instance = RTC; /* 先建立句柄，BKP 读写才安全 */
 hrtc.State = HAL_RTC_STATE_RESET;
 hrtc.Lock = HAL_UNLOCKED;

 __HAL_RCC_PWR_CLK_ENABLE();
 __HAL_RCC_BKP_CLK_ENABLE();
 HAL_PWR_EnableBkUpAccess();

 flag = BkpRead(BKP_REG_FLAG);
 src = __HAL_RCC_GET_RTC_SOURCE();

 if ((flag == BKP_MAGIC) && (src != 0U))
 {
 if (RTC_InitRestore() == HAL_OK)
 {
 g_boot_mode = 1;
 return HAL_OK;
 }

 /* 恢复失败：重置句柄，允许走首次初始化 */
 hrtc.State = HAL_RTC_STATE_RESET;
 hrtc.Lock = HAL_UNLOCKED;
 }

 g_boot_mode = 0;
 return RTC_InitFirstBoot();
}

/* ---------------- 时间显示 ---------------- */

static void PrintDateTime(void)
{
 uint32_t counter;
 uint16_t year;
 uint8_t month, date, hour, min, sec;
 char line[80];

 counter = RTC_ReadCounter();
 CounterToDateTime(counter, &year, &month, &date, &hour, &min, &sec);

 snprintf(line, sizeof(line), "%04u-%02u-%02u %s %02u:%02u:%02u",
 (unsigned)year,
 (unsigned)month,
 (unsigned)date,
 WEEK_NAME[WeekdayOf(year, month, date)],
 (unsigned)hour,
 (unsigned)min,
 (unsigned)sec);
 Serial1.println(line);
}

/* ---------------- 时间调整 ---------------- */

/**
 * @brief 在计数器上直接增减秒数
 * @note 因为日期由计数器换算，"小时+1" 跨过午夜时日期会自动进位，
 * 比手工维护时/分/日三个变量更不容易出错
 */
static void AdjustCounter(int32_t delta)
{
 int64_t next = (int64_t)RTC_ReadCounter() + (int64_t)delta;

 if (next < 0)
 {
 next = 0;
 }
 if (next > (int64_t)MAX_COUNTER_SEC)
 {
 next = (int64_t)MAX_COUNTER_SEC;
 }

 (void)RTC_WriteCounter((uint32_t)next);
}

/* ---------------- 按键处理 ---------------- */

static void HandleKey(void)
{
 uint8_t key = KEY.scan(0); /* 0 = 单击模式，按住只触发一次 */

 if (key == KEY1_PRES)
 {
 AdjustCounter((int32_t)SEC_PER_HOUR);
 Serial1.println("[KEY] 小时 +1");
 PrintDateTime();
 }
 else if (key == KEY2_PRES)
 {
 AdjustCounter((int32_t)SEC_PER_MIN);
 Serial1.println("[KEY] 分钟 +1");
 PrintDateTime();
 }
 else if (key == KEY3_PRES)
 {
 (void)RTC_WriteCounter(DateTimeToCounter(DEFAULT_YEAR, DEFAULT_MONTH, DEFAULT_DATE,
 DEFAULT_HOUR, DEFAULT_MIN, DEFAULT_SEC));
 Serial1.println("[KEY] 已恢复默认时间");
 PrintDateTime();
 }
}

//====================== 中断与回调 ==================//

extern "C" void RTC_IRQHandler(void)
{
 HAL_RTCEx_RTCIRQHandler(&hrtc);
}

extern "C" void HAL_RTCEx_RTCEventCallback(RTC_HandleTypeDef *hrtc_ptr)
{
 if (hrtc_ptr->Instance == RTC)
 {
 g_sec_flag = 1; /* 中断内只置标志，不做阻塞操作 */
 }
}

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第16章 电源管理与低功耗实践 
 下一篇 第18章 外部SRAM
