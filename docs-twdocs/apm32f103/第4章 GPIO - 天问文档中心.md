# 第4章 GPIO - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F06-%E7%AC%AC4%E7%AB%A0-GPIO

文档 

# 第4章 GPIO

 更新于 2026-12-11 · 文档路径 apm32f103/05-APM32F103编程手册/06-第4章-GPIO

## 通用输入输出 

## 本章导学 
     如果把单片机比作一个人，CPU 是大脑，存储器是记忆，那么 GPIO 就是它伸向外部世界的手和脚——所有与外部打交道的动作，灯亮、蜂鸣器响、按键被按下、串口发出一个字节——落到电路上，都是某根引脚上的电压在变。最后都要经过引脚这一个物理接口完成。 
 GPIO 是 APM32F103 上结构最简单的外设，也是本书其他外设章节的地基：串口、PWM、I2C、ADC 的信号最终都从某些引脚进出，只不过那时引脚背后换成了另一个"接管者"。这一章把八种工作模式和"时钟—配置—读写"的流程弄透，后面每一章都会省力；反过来，这里含糊过去，后面几乎所有"程序跑了却没现象"的问题都会找不到原因。 
     本章分四步走。4.1 建立概念：从一根引脚讲起，说清 GPIO 是什么、内部由哪些电路组成、八种工作模式各意味着什么，以及怎样按用途挑选。4.2 认识这款芯片上的 GPIO：七组共 112 个引脚如何编号、时钟为什么必须先开、寄存器到底怎么用，以及本章实验要用的板载 LED 与按键接在哪些引脚。4.3 用十个图形化范例把它们跑起来：从点亮一个 LED，到整组端口输出、读取按键、按键消抖与自锁。4.4 回到代码：把每块积木对应到驱动库函数与底层寄存器，看清"拖一块积木"在芯片里究竟发生了什么。 
      学完本章，你应当能够： 
     • 说清推挽、开漏、上拉、下拉、复用、模拟各自的电气行为，并针对 LED、按键、I2C、串口、ADC 选对模式；
     • 独立完成"使能时钟—配置模式—写电平—读电平"的完整流程，让任意一根引脚按预期输出；
     • 读懂并修改书中的十个范例，解释整组写端口、按键消抖分别解决了什么问题；
     • 把任意一块 GPIO 积木对应到具体函数与寄存器，为后面各章的库函数学习打好底子。 
      学习建议： 每看一个范例就到开发板上跑通再往下读——GPIO 是"看得见"的外设，灯亮不亮、按键灵不灵，一秒就能给出反馈，这是建立硬件直觉最好的机会。现象不对时先查三件事：端口时钟使能了吗、引脚模式与外部电路配对了吗（板载 LED 低电平点亮、按键按下为低）、引脚编号选对了吗。十个范例难度递进，建议全部动手完成。 

## 4.1 GPIO概述 

### 4.1.1 什么是GPIO 
     GPIO 是 General Purpose Input/Output 的缩写，直译"通用输入输出"。名字里的"通用"是相对"专用"说的：芯片上有一些引脚出厂就固定给了某个功能，比如复位脚、晶振脚，用户改不了；而 GPIO 出厂时没有指派任何任务，由程序在运行时决定它扮演什么角色。正是这种灵活性，让 GPIO 成了每颗单片机必备、也最先要掌握的外设。 
     APM32F103 把 GPIO 按端口分组管理，一个端口有 16 根引脚，编号 Px0~Px15（如 PA0~PA15）。这里有三个词要分清：端口（Port）是 16 根引脚组成的一组；引脚（Pin）是其中的一根；位（Bit）是这根引脚的状态——高电平记作 1，低电平记作 0。一个端口正好 16 根引脚，芯片内部就用一个 16 位寄存器存放它们的状态，第 0 位对应 Px0、第 1 位对应 Px1，依次类推。后面"向 GPIOC 一次写入 0xFF55"就能同时决定 16 根引脚的高低，原因就在这里。 
     一根引脚在任何时刻只有两种方向：输入或输出。作为输出时，程序写 1 就在引脚上产生 3.3V，写 0 就产生 0V，用来点亮 LED、驱动蜂鸣器、给外部芯片送一个电平；作为输入时，引脚变成"耳朵"，程序随时可以读出它当前的电压是高还是低，用来判断按键有没有按下、外部模块送来的是高还是低。 
     输入和输出说的是方向，而"这个方向由谁控制"还有第三种答案：交给别的硬件。比如 USART2 的发送信号天生就接在 PA2 上，此时引脚由串口外设直接驱动，程序不再读写引脚，而是去操作串口的寄存器（第 4 章）；再比如引脚切换成模拟输入后，数字电路被断开，外部电压原封不动地送到 ADC 的采样电路（第 5 章）。同一个物理引脚，在不同场景下扮演不同角色——通用输入输出、复用功能、模拟通道——这是后面所有外设章节的共同前提。 
     那么程序凭什么能改变一根引脚？答案在寄存器。每个端口都有一组寄存器，分别记录"这根引脚是输入还是输出、输出时用哪种电路、现在是高还是低"。程序写寄存器，硬件照着做——这是嵌入式编程里最基本的一层对应关系。4.2 节打开这组寄存器，4.4 节再回头看每一块积木最终写到了哪里。 

### 4.1.2 引脚内部结构与八种工作模式 
     要理解工作模式，先看一眼引脚背后的电路。图4-1 是 APM32F103 一个 GPIO 引脚内部的简化结构：从引脚往右，依次是保护二极管、可开关的上拉/下拉电阻、施密特触发器、由一对 MOS 管组成的输出驱动器，最右侧是输入、输出两个数据寄存器。 
 
 图4-1 GPIO 引脚的内部结构 
     图里最关键的是那两只 MOS 管。MOS 管是一种由电压控制通断的电子开关，三个端子各有名字：栅极 G 加电压就导通；源极 S 接电源（P-MOS 接 VDD）或地（N-MOS 接 VSS）；漏极 D 接输出。符号上的箭头表示沟道类型——箭头指向沟道（向内）的是 N-MOS，背离沟道（向外）的是 P-MOS。两只管子的漏极连在一起接到引脚上：上管导通，引脚被拉到 3.3V；下管导通，引脚被拉到 0V。 
     引脚上还挂着两只保护二极管：引脚电压高于 VDD 时上面那只导通，把多余的电荷泄放到电源；低于 0V 时下面那只导通，把电流从地引上来。它们挡住了静电和瞬间过压，是芯片的第一道防线。 
     所谓工作模式，就是图中这些管子、开关和电阻的不同组合。组合下来一共八种，图形化编程的"模式"下拉框里正好就是这八项，各自的电气行为和典型用途见下表： 
 表4-1 GPIO的八种工作模式 
 分类 
 图形化选项 
 库函数宏 
 电气行为与典型应用 
 
 输入 
 浮空输入 
 GPIO_Mode_IN_FLOATING 
 外部电平已确定时使用；悬空时读数随机 

 上拉输入 
 GPIO_Mode_IPU 
 内部上拉到 3.3V，悬空读 1；按键接地时用 

 下拉输入 
 GPIO_Mode_IPD 
 内部下拉到地，悬空读 0；按键接电源时用 

 模拟输入 
 GPIO_Mode_AIN 
 关闭数字通道，引脚直连 ADC；采样模拟量 
 
 输出 
 通用推挽输出 
 GPIO_Mode_Out_PP 
 高、低都由芯片主动输出，驱动最强；驱动 LED 等负载 

 通用开漏输出 
 GPIO_Mode_Out_OD 
 只能主动拉低，写 1 呈高阻；I2C、线与、电平转换 
 
 复用 
 复用推挽输出 
 GPIO_Mode_AF_PP 
 交给外设驱动，硬件按时序翻转；TX、PWM、SCK 

 复用开漏输出 
 GPIO_Mode_AF_OD 
 外设驱动且为开漏；复用 I2C、SMBus，较少用 
 
     先看输入。四种输入模式只差一件事：引脚悬空时，谁来决定它的电平——也就是图4-2 中几只开关的不同位置。 
     浮空输入：引脚经电阻直接送进施密特触发器，内部既没有上拉也没有下拉，电平完全由外部电路决定。它适合外部信号本身就有确定电平的场合，比如另一颗芯片的推挽输出；一旦外部什么都没接，读数就会在 0 和 1 之间随机跳变，所以不能让浮空输入悬空。 
     上拉输入：引脚内部接一个约 30~50kΩ 的电阻到 3.3V。平时引脚被"拉"到高电平，读 1；外部把它接到地，读 0。板载按键一端接引脚、另一端接地，配上拉输入，就是"松开读 1、按下读 0"的经典接法。 
     下拉输入：把上拉电阻换到地，逻辑正好相反：平时读 0，外部把它接到 3.3V 时读 1。按键一端接引脚、另一端接电源的接法用它。 
     模拟输入：把施密特触发器连同数字通道整个断开，引脚上的电压原封不动地送到 ADC 的采样电路。此时用"读电平"的方式读它没有意义，程序要读的是 ADC 转换出来的数值（第 5 章）。断开数字部分还能减少对模拟信号的干扰，也更省电。 
 
 图4-2 四种输入模式的内部开关位置 
     再看输出。输出级的核心就是图4-1 里那对 MOS 管，它们的通断组合决定了四种输出模式。 
     通用推挽输出：上下两只管子轮流导通。写 1 时上管通、下管断，引脚被拉到 3.3V；写 0 时上管断、下管通，引脚被拉到 0V。两种状态下引脚都是低阻，既能灌电流也能拉电流，驱动能力最强，点亮 LED、驱动普通负载都用它（图4-3 左、中两个面板）。 
     通用开漏输出：拆掉上管，只剩一只下管。写 0 时把引脚拉到地，写 1 时下管也截止，引脚变成高阻——既不是高，也不是低。要得到高电平，必须外接上拉电阻，如图4-3 右侧面板所示。看上去是缺点，实际有两个不可替代的用途：一是"线与"，多根开漏引脚直接连在一起，只要有一根拉低，整条线就是低，I2C 的两根总线正是这样工作的（第 12 章）；二是电平转换，上拉电阻接几伏，线上就是几伏，3.3V 的芯片也能和 5V 的器件共用一根线。 
 
 图4-3 推挽输出的两种状态与开漏输出的高阻状态 
     复用推挽输出：把输出级的控制权交给外设。串口发送时，是 USART 硬件在按波特率翻转电平；PWM 输出时，是定时器硬件在比较匹配值（第 9 章）。为什么不干脆用程序在循环里翻转引脚？因为串口一个位只有几微秒，PWM 对频率和占空比的精度要求更高，软件循环根本跟不上，必须让硬件自己产生波形。串口 TX、PWM、SPI 的 SCK 用的都是它。 
     复用开漏输出：结构与复用推挽相同，只是输出级换成了开漏：引脚只能主动拉低，高电平要靠外部上拉。用于复用形态的 I2C、SMBus 等总线。所以凡是要让外设从引脚输出信号，都必须先把引脚配成对应的复用模式——这是初学者最容易漏掉的一步。 
     八种模式之外还有一个参数：输出速度，分 2MHz、10MHz、50MHz 三档。它限制的是引脚电平翻转的最大速率，也决定边沿的陡峭程度——档位越高，边沿越陡、响应越快，但高频分量带来的干扰和功耗也越大。初学阶段拿不准就选 50MHz，普通 LED、按键即使选 2MHz 也完全够用。 

### 4.1.3 怎样选对工作模式 
     八种模式看着多，选起来其实是三个问题，按顺序问一遍就行。 
     第一，这根引脚要做什么？读外部信号（按键、开关、传感器输出）选输入；驱动外部器件（LED、蜂鸣器）选输出；要让串口、PWM、SPI 等外设的信号从它进出，选复用；要采样模拟电压，选模拟。 
     第二，电气上有什么要求？输出侧，要能高能低、驱动能力强，选推挽；要与其他引脚并成一根线（线与），或者需要改变电平，选开漏。输入侧，外部电平已经确定，选浮空；不确定、怕悬空乱跳，就按"平时希望读到什么"选上拉或下拉——希望平时读 1 选上拉，希望平时读 0 选下拉。 
     第三，速度要多高？拿不准就选 50MHz，一般外设用这一档都不会错。 
 用途 
 图形化选项 
 理由 
 
 板载 LED （阴极接引脚） 
 通用推挽输出 
 高低都主动输出，灌、拉电流都强 
 
 外接有源蜂鸣器 
 通用推挽输出 
 同上；无源蜂鸣器改用定时器 PWM 
 
 按键接 3.3V （如 KEY_UP ） 
 下拉输入 
 未按下读 0 ，按下读 1 
 
 按键接地（如 KEY2 、 KEY3 ） 
 上拉输入 
 未按下读 1 ，按下读 0 
 
 另一颗芯片的推挽输出 
 浮空输入 
 外部电平已确定，不需要内部电阻 
 
 开漏输出的数字传感器 
 上拉输入 
 开漏只能拉低，必须有上拉才有高电平 
 
 I2C 的 SCL 、 SDA 
 复用开漏输出 
 需要线与，且高电平由外部上拉决定 
 
 串口 TX 、 PWM 、 SPI SCK 
 复用推挽输出 
 外设驱动，需要强驱动与陡边沿 
 
 ADC 采样引脚 
 模拟输入 
 断开数字通道，减少干扰、降低功耗 
 
 表4-2 按用途选工作模式 

     注意：APM32F103 的 IO 工作在 3.3V 电压域，输入电压必须限制在 0~3.3V，接 5V 信号时要经电阻分压或电平转换芯片后再进入引脚；数据手册里部分引脚标注了 5V 容忍（FT），那也只是输入耐压，输出依旧是 3.3V，不能拿来驱动 5V 器件。单根引脚的最大灌/拉电流约 25mA，这是绝对最大额定值而非长期工作值，实际设计要留足余量；继电器、电机、蜂鸣器这类大电流负载，必须经三极管、MOS 管或专用驱动芯片，不能让引脚直接带。多个引脚同时大电流输出时，还要核算整颗芯片的总电流，具体数值以数据手册的绝对最大额定值为准。 
     入门常见误区：
     • 配好了引脚，却忘了使能端口时钟——写进去的配置没有任何效果，这是"灯不亮"最常见的原因。
     • 输入引脚既不上拉也不下拉，外部又没有确定电平——读数在 0/1 之间乱跳，还白白耗电。
     • 按"高电平点亮"的思路写代码，板上却是低电平点亮——现象正好相反，容易误判成程序写错了。
     • 用推挽输出直接驱动电机或继电器线圈——轻则带不动，重则烧毁引脚。
     • 外设引脚忘了配成复用模式——外设参数全对，引脚上却一点波形都没有。
     • 以为"输出低电平"等于没有输出——低电平同样是有效的输出状态，板载 LED 正是靠它点亮的。 
     本节讲的八种模式，在图形化里是"模式"下拉框的八个选项，在库函数里是 GPIO_Mode_ 开头的宏，在寄存器里是每根引脚对应的 4 个配置位。三处说法不同，指的是同一件事——4.2 节从寄存器讲起，4.4 节再把它们一一对上。 

## 4.2 APM32F103的GPIO模块 

### 4.2.1 七组，112 根引脚 
     APM32F103ZET6 一共 112 个 GPIO，按端口分成 7 组：GPIOA~GPIOG，每组 16 个引脚，编号 Px0~Px15。所以 PA5 指的是 GPIOA 端口的第 5 号引脚，写成 Px5 时，x 只是端口的占位符。 
     有一件事必须提前分清：同一根引脚有两个编号。一个是端口内的位号（PB5 的那个 5），另一个是芯片封装上的引脚号（PB5 是第 135 脚）。看原理图、找焊盘、查数据手册用的是后者，写程序用的是前者——数据手册引脚表里括号中的那个数字，就是封装引脚号。刚开始学时最容易犯的错误之一，就是拿着原理图上的 135 去程序里找。 
     七组 GPIO 全部挂在 APB2 总线上，而每根引脚的模式和输出速度都能独立设置——这两点在下一节都要用到。 

### 4.2.2 时钟：每个外设的总闸 
     初学者最常遇到的困惑是：程序看着一点没错，为什么灯就是不亮？十有八九，是时钟没开。 
     芯片里每个外设都有一道总闸，叫时钟。默认状态下绝大多数外设的时钟是关着的，为的是省电。闸没合上时，外设等于处在断电状态：你可以往它的寄存器里写数（写操作本身不会报错），但模块内部不工作，配置不生效，引脚也不会有任何反应。 
 
 图4-4 时钟是外设的总闸：使能位不置 1，配置写了也不生效 
     所以操作任何外设的第一步都是使能时钟。GPIO 挂的是 APB2 总线，到时钟管理单元（RCM）里把对应端口的那一位打开，再去配置引脚，顺序不能反。图形化的"配置引脚"积木内部已经替你做了这件事；切到库函数，它是单独的第一步：GPIO_EnablePortClock(GPIOx)，底层就是给 RCM 的一个使能位写 1。 
 这里要提醒一个容易被资料绕晕的地方：APM32 的用户手册把时钟管理单元称作 RCM（寄存器如 RCM->APB2EN），而 STM32 的资料里同一个东西叫 RCC（寄存器 RCC->APB2ENR）。它们是同一个模块、同一位，只是两套名字，看不同来源的手册时不要以为是两个外设。 

### 4.2.3 寄存器：程序控制硬件的唯一通道 
     时钟打开之后，怎么把引脚变成推挽输出、又怎么让它输出高电平？答案是把寄存器里对应的位写成想要的值。 
     寄存器是芯片内部一块带地址的存储单元，CPU 用访问内存的普通指令就能读写它。芯片把每个外设的功能都摊在这样一组地址上：读某个地址，得到引脚当前的电平；写某个地址，改变引脚的状态。它是程序和外设硬件之间唯一的接口——没有第二条路可走。 
     图形化和库函数并没有绕开寄存器，它们只是把"写哪一位、写什么值"替你想好了。图4-5 是同一个动作的四个层次：拖一块积木，编译成一行 C 函数调用，函数再展开成几条写内存的指令，最终落到寄存器的某几位上，引脚上才出现电压。 
 
 图4-5 从积木到引脚：同一个动作的四个层次 
     既然有积木和库函数，为什么还要懂寄存器？三个理由。一是排查问题只能靠它：灯不亮、波形不对时，最后要确认的就是那几位到底写成了什么。二是效率：中断服务程序和需要高速翻转的场合，往往直接写寄存器。三是手册只写到这一层：数据手册讲外设，讲的都是寄存器，看不懂它就查不动资料。 
     用寄存器控制引脚，只有两类操作。一类是改配置：决定这根引脚是输入还是输出、推挽还是开漏、速度多高。麻烦在于一个寄存器管着同组 16 根引脚，直接给它赋一个新值，另外 15 根会被一起改掉。所以改配置位的标准动作是读-改-写——先读回当前值，用位运算只改目标位，再整体写回： 
 value = GPIOB->ODR; /* 读出当前 16 位 */
value |= (1 << 5); /* 只把第 5 位置 1 */
GPIOB->ODR = value; /* 写回，其余位不变 */ 
     为什么要多此一举：这段代码没有错，但有一个隐患：读和写之间如果来了中断，而中断里也改了同一个寄存器，那么写回去的就是过时的值，中断的修改被悄悄吃掉。为此芯片提供了专门的置位/复位寄存器：向某一位写 1 就把它置位或复位，一条指令完成，不经过"读"，也就不会被打断。多任务环境、中断服务程序里操作 GPIO，要用它。 
     另一类是读写数据：输出数据寄存器决定引脚输出什么电平，输入数据寄存器反映引脚当前的电平。4.3 节里"整组写 0xFF55"就是往输出数据寄存器一次写 16 位，"读端口"就是一次读回 16 位。一个端口就是一个 16 位寄存器，第 n 位对应 Pxn——记住这个对应关系，整组读写就不再神秘。 
 
 图4-6 一个端口就是一个 16 位寄存器：第 n 位对应 Pxn 
     至于寄存器叫什么名字、地址多少、哪几位管模式，查数据手册即可，不必背。这一节要带走三句话：时钟先开；配置位要读-改-写；置位/复位用专用寄存器保证原子性。4.4 节再把它们与 wiring.c 里的函数一一对上。 

### 4.2.4 本章用到的板载资源 
     十个范例只用得到开发板上的四个引脚，先把它们认清楚。 下表是这四个引脚的接法与应当配置的模式。 
 引脚 
 器件 
 接法 
 有效电平 
 应配模式 
 
 PB5 
 板载 LED 
 阳极经 300Ω 电阻接 3.3V ，阴极接引脚 
 低电平点亮，电流约 4mA 
 通用推挽输出 
 
 PA0 
 KEY_UP 
 一端接引脚，另一端接 3.3V 
 按下为高电平 
 下拉输入 
 
 PE3 
 KEY2 
 一端接引脚，另一端接地 
 按下为低电平 
 上拉输入 
 
 PE4 
 KEY3 
 一端接引脚，另一端接地 
 按下为低电平 
 上拉输入 
 
 表4-3 本章范例用到的引脚与配置 

     LED 这一行值得多说一句：它接成共阳极，阳极经 300Ω 限流电阻接 3.3V，阴极接 PB5。所以 PB5 输出低电平时灯亮，输出高电平时灯灭——这是 4.1.2 里说的共阳极接法。300Ω 限流下电流约 4mA，远小于单个引脚 25mA 的上限。 
 三个按键分两种接法：KEY_UP 另一端接 3.3V，按下把引脚拉到高电平，所以配下拉输入；KEY2、KEY3 另一端接地，按下把引脚拉到低电平，所以配上拉输入。按键一端接引脚、另一端接电源或地，靠引脚内部的上拉/下拉电阻给出“没按下”时的确定电平——这正是上拉输入和下拉输入的用处。后面写“按键控制灯”时，先把“按下是 1 还是 0”想清楚，程序就不会写反。 

## 4.3 图形化设计与范例 
     4.3 和 4.4 是本章的主体。十个范例按四个台阶往上走：范例1、2 练"单根引脚输出"，范例3~6 练"整组输出与位运算"，范例7、8 练"读输入"，范例9、10 练"按键"——从按一下亮一下，到带消抖、带自锁的可靠按键。建议按顺序做，每例都在开发板上跑通再往下；每张积木图上红圈里的数字，就是正文步骤的编号，对着看即可。 

### 4.3.1 GPIO图形化指令 
 图形积木 
 说明 

 指定端口 + 引脚号 + 模式（通用推挽输出、上拉输入、模拟输入等） 函数：pinMode(PIN, mode) 

 把 PA~PG 整组 16 个引脚统一配置为某模式， 适合整组输出。
 函数：GPIOX_Init(GPIOx, mode) 

 向指定引脚写高/低电平 
 函数：digitalWrite(PIN, HIGH 或 LOW) 

 向整组端口一次写入 16 位数据（如 0xFF55） 
 直写寄存器：GPIOx->ODR = 值（库中没有对应函数） 

 读取指定引脚的电平（返回 0/1） 
 函数：digitalRead(PIN) 

 一次读回整组 16 个引脚的电平，返回 16 位数据 
 直读寄存器：GPIOx->IDR（库中没有对应函数） 

 把外设引脚映射到备用位置（如 USART2 重映射到 PD5/PD6） 
 函数：GPIO_PinRemapConfig((PIN_Name)0, 选项) 
 
 表4-4 GPIO常用图形化指令 

### 4.3.2 范例1：板载LED闪烁 
     打开范例代码"02-GPIO/01-板载LED闪烁.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把 PB5 配置为通用推挽输出。板载 LED 接在 PB5 上、低电平点亮，推挽输出既能灌电流也能拉电流，驱动能力最强。 
      重复执行阶段： 
     ② PB5 输出高电平，此时 LED 熄灭。
     ③ 延时 1000 毫秒，让"灭"的状态保持 1 秒。
     ④ PB5 输出低电平，LED 点亮。
     ⑤ 再延时 1000 毫秒，让"亮"的状态保持 1 秒。五块积木循环执行，LED 就以 1 秒为周期闪烁。 
     下载验证：下载程序后，板载 LED 以 1 秒为间隔闪烁。 

### 4.3.3 范例2：普通GPIO引脚输出 
     打开范例代码"02-GPIO/02-普通GPIO引脚输出.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把 PB8 配置为通用推挽输出。本例与范例1 结构完全相同，只是把引脚换成 PB8，演示"任意引脚"的操作方法。 
      重复执行阶段： 
     ② PB8 输出高电平。
     ③ 延时 1000 毫秒。
     ④ PB8 输出低电平。
     ⑤ 再延时 1000 毫秒。外接 LED 时记得串一只 300Ω 限流电阻，避免电流超过 IO 约 25mA 的额定值。 
     下载验证：外接 LED 以 1 秒间隔闪烁；也可用万用表测 PB8 电压在 0V/3.3V 间跳变。 

### 4.3.4 范例3：GPIOC流水灯闪烁（整组输出） 
     打开范例代码"02-GPIO/03-GPIOC流水灯闪烁.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把 GPIOC 整组配置为通用推挽输出，一次配好 16 个引脚，省去逐个设置的重复积木。 
      重复执行阶段： 
     ② 用"端口输出"积木向 GPIOC 一次写入 0xFFFF，PC0~PC15 全部为高。端口操作一次控制 16 个引脚，适合总线式控制。
     ③ 延时 1000 毫秒。
     ④ 再向 GPIOC 写入 0x0000，16 个引脚全部为低。
     ⑤ 再延时 1000 毫秒，两个花样值轮流写入即可整组同时亮灭。 
     下载验证：若在 PC0~PC15 外接 16 个 LED，可见全部 LED 同时亮灭（外接杜邦线实验）。 

### 4.3.5 范例4：GPIOC流水灯奇偶交替闪烁 
     打开范例代码"02-GPIO/04-GPIOC流水灯奇偶交替闪烁.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把 GPIOC 整组配置为通用推挽输出。 
      重复执行阶段： 
     ② 向 GPIOC 写入 0xFF55。低 8 位是 0101 0101：PC0 为高、PC1 为低、PC2 为高……也就是偶数编号的引脚为高、奇数编号的引脚为低；高 8 位是 0xFF，PC8~PC15 全为高。 
     ③ 延时 1000 毫秒。 
     ④ 改写入 0xFFAA。低 8 位是 1010 1010，与上一步正好相反：奇数编号为高、偶数编号为低。 
     ⑤ 再延时 1000 毫秒——两个值轮流写入，PC0PC7 上的 LED 就奇偶交替亮灭。 
     下载验证：外接 LED 时，奇偶编号的 LED 交替闪烁。 

### 4.3.6 范例5：GPIOC流水灯效果一（多分支） 
     打开范例代码"02-GPIO/05-GPIOC流水灯效果一.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把 GPIOC 整组配置为通用推挽输出。 
      重复执行阶段： 
     ② for 循环让变量 i 从 0 数到 7（不含 8），每一轮代表一个流水节拍。
     ③ 用 if-elseif 多分支判断 i 的值：i=0、i=1、i=2……分别进入一条分支。
     ④ 在各分支里向 GPIOC 输出 0xFF01、0xFF02、0xFF04……0xFF80：低 8 位里始终只有一个 1，所以 PC0PC7 中每次只有一根引脚为高（外接 LED 高电平点亮时，就是"单灯流动"）；高 8 位恒为 1，PC8PC15 保持高电平。
     ⑤ 每流动一步延时 1000 毫秒，控制流水速度。 
     下载验证：外接 LED 时，单只 LED 从 PC0 向 PC7 依次流动。 

### 4.3.7 范例6：GPIOC流水灯效果二（移位运算） 
     打开范例代码"02-GPIO/06-GPIOC流水灯效果二.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把 GPIOC 整组配置为通用推挽输出。 
      重复执行阶段： 
     ② for 循环让变量 i 从 0 数到 7。
     ③ 用位运算 0x01<<i 直接算出花样值，一行代替上一例的八个分支——位运算与循环配合是生成规律性花样值的利器。
     ④ 每个花样值延时 1000 毫秒，流水效果与上一例相同，程序却简洁得多。 
     下载验证：效果与上一例相同，程序却简洁得多——这正是位运算的威力。 

### 4.3.8 范例7：按键控制板载灯（直通式） 
     打开范例代码"02-GPIO/07-按键控制板载灯.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① PB5 配置为通用推挽输出，驱动板载 LED。
     ② PA0 配置为下拉输入：按键未按时引脚被拉到地读作低电平，按下 KEY_UP 时接入 3.3V 读作高电平。 
      重复执行阶段： 
     ③ 重复执行里把 PA0 的读取值经"非"积木取反后直接写给 PB5——按下灯亮、松开灯灭。这是最直接的按键直通控制，一按即响。 
     下载验证：按下 KEY_UP 按键板载灯亮，松开即灭。 

### 4.3.9 范例8：按键控制板载灯（上拉输入） 
     打开范例代码"02-GPIO/08-按键取反控制板载灯.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① PB5 配置为通用推挽输出，驱动板载 LED。
     ② PE2 改用上拉输入：空闲时被内部电阻拉到高电平，只有外部把引脚接到地时，才读作低电平。 
      重复执行阶段： 
     ③ 读取值取反后驱动 PB5。与范例7 对照即可看懂上拉/下拉的区别：按键一端接 3.3V（KEY_UP）要配下拉，一端接地（KEY1~KEY3）才配上拉——接法与模式必须配对，否则按下和松开读到的是同一个电平。 
     下载验证：LED常亮，按下KEY2，LED熄灭，直至松开才点亮。即与范例7相反。 

### 4.3.10 范例9：按键变量自锁控制板载灯 
     打开范例代码"02-GPIO/09-按键变量自锁控制板载灯.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 声明无符号 8 位整数 state 并赋值为 0，用来保存灯的当前状态。
     ② PB5 配置为通用推挽输出，驱动板载 LED。
     ③ PE2 配置为上拉输入（对应一端接地的按键接法）。 
      重复执行阶段： 
     ④ 检测到按键按下（读取值为低，经"非"积木后条件成立）才进入处理，避免每轮都翻转。
     ⑤ 延时 200 毫秒消抖：机械按键触点会弹跳几毫秒到几十毫秒，不加处理会被误判为多次按键。
     ⑥ 把 state 取反（赋值 state 为非 state），实现"按一下翻一次"的自锁逻辑。
     ⑦ 把 state 输出到 PB5，灯就按翻转后的状态亮或灭。 
     下载验证：每按一次按键，板载灯状态翻转一次。 

### 4.3.11 范例10：按键等待弹起变量自锁控制板载灯 
     打开范例代码"02-GPIO/10-按键等待弹起变量自锁控制板载灯.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 声明无符号 8 位整数 state 并赋值为 0，保存灯的状态。
     ② PB5 配置为通用推挽输出，驱动板载 LED。
     ③ PE2 配置为上拉输入（对应一端接地的按键接法）。 
      重复执行阶段： 
     ④ 第一次检测按键是否按下。
     ⑤ 延时 100 毫秒消抖，躲过触点弹跳。
     ⑥ 第二次确认按键仍然按下——两次都成立才算一次有效按键。
     ⑦ 把 state 取反。
     ⑧ 用"重复直到"循环等待按键松开，因此长按也只会翻转一次。
     ⑨ 把 state 输出到 PB5。这是更完善的自锁按键写法。 
     下载验证：无论按键按多久，一次按键只翻转一次灯，无连续跳变。 
     按键消抖：机械按键按下与松开瞬间触点会弹跳几毫秒到几十毫秒，电平多次跳变，不加处理会被程序误判为多次按键。消抖方法：延时十几毫秒后再读一次，确认仍然按下才算数；书中为了把现象看清楚，用的是 100~200 毫秒。第9章还会介绍用外部中断实现按键响应。 

## 4.4 库函数 
     图形化范例展示了 GPIO 的操作顺序；写 C 程序时，要把"选引脚、选模式、读写电平"落实到函数调用。本节直接介绍函数本身，说明每个参数代表什么、什么时候调用，以及调用后会产生什么结果。 

### 4.4.1 GPIO函数的调用顺序 
     先确定引脚接了什么器件，再确定输入或输出模式。普通单引脚应用通常先用 pinMode() 配置，再用 digitalWrite() 输出电平，或用 digitalRead() 取得输入电平。pinMode()、GPIOX_Init() 和 GPIO_Init() 会在内部打开所选端口的时钟；如果直接读写端口寄存器，或先调用不负责配置的函数，则先显式调用 GPIO_EnablePortClock()。 
     配置同一端口的 16 个引脚为相同模式时，选 GPIOX_Init()；需要对多个指定引脚精细设定模式、上下拉和速度时，选 GPIO_Init()；只操作某一根引脚时，pinMode() 最直观。外设信号要改用备用引脚时，先按外设选择重映射，再配置新引脚的模式。 
 pinMode(PB5,GPIO_Mode_Out_PP);
digitalWrite(PB5, LOW); // 板载 LED 低电平点亮 
     上面两行是板载 LED 的最小调用链。PB5 的 LED 接到 3.3V，输出 LOW 时单片机从引脚吸入电流，LED 点亮；改为 HIGH 时熄灭。按键则把模式改为输入，用 digitalRead() 的返回值决定后续动作。 
 
 图4-7 七块积木、五个函数、三组寄存器：一条线走到底 
 图4-8 一次 pinMode(PB5, GPIO_Mode_Out_PP) 的完整调用链 

### 4.4.2 GPIO驱动库函数详解 
     下列声明来自本工程的 lib/wiring.h ，实现位于 lib/wiring.c 。引脚名使用 PIN_Name 枚举，例如 PA0、PB5、PE4；端口参数使用 GPIOA、GPIOB 等端口指针。只有 digitalRead() 声明了返回值，其余列出的 GPIO 函数均为 void，调用后不返回状态码。 
 表4-5 天问 GPIO 库的四组函数（下文按此分组） 
 家族 
 函数 
 做什么 
 
 时钟与配置 
 GPIO_EnablePortClock、pinMode、GPIOX_Init、GPIO_Init 
 开端口时钟；按单根、整组或掩码配置模式 
 
 单引脚电平 
 digitalWrite 、 digitalRead 、 digitalToggle 
 写高 / 低、读电平、翻转 
 
 整组端口 
 （无函数） 
 积木直写 ODR 、直读 IDR ，见 3.4.2“ 四 ”“ 六 ” 两段 
 
 外设重映射 
 GPIO_PinRemapConfig 
 把外设信号改到备用引脚组 
 
 完整流程按下面五步核对：
 第一步，开端口时钟。图形化的“配置引脚”积木内部已经替你做了这一步；如果绕过库直接写 GPIOx->ODR 、 GPIOx->IDR 、 GPIOx->CRL ，必须先调 GPIO_EnablePortClock(GPIOx) ，否则写进去的数不生效。
 第二步，配模式。单根引脚用 pinMode() ，整组引脚用 GPIOX_Init() ，同一组里只改几根用 GPIO_Init()。三个函数都会顺手把时钟开好。
 第三步，写电平。单根用 digitalWrite() ，整组用 GPIOx->ODR 。前者只动一位，后者一次覆盖 16 位。
 第四步，读电平。单根用 digitalRead() ，整组读 GPIOx->IDR 。读回的都是引脚上的真实电平，不是你写进去的意图。
 第五步，需要把外设信号改到备用引脚时，先 GPIO_PinRemapConfig() 改映射，再按外设要求配置新引脚的模式——两步都不能省。
 这五步里最容易漏的是第一步和第五步的后半句。前者导致“灯不亮”，后者导致“外设参数全对外面却没波形”。 

#### 1.    端口时钟配置 
 
 void GPIO_EnablePortClock(GPIO_TypeDef* GPIOx); 
 描述 ：打开指定 GPIO 端口的 APB2 时钟，让该端口的配置寄存器和数据寄存器能够工作。直接操作 GPIOx->ODR、GPIOx->IDR 等寄存器前应先调用；使用 pinMode()、GPIOX_Init() 或 GPIO_Init() 时，这三种配置函数已经在内部使能时钟。 
   GPIOx ：要操作的端口指针，例如 GPIOB；传 GPIOB 就开启 B 组端口时钟。 
 
#### 2. 引脚模式配置（简易版） 
 void pinMode(PIN_Name pin, GPIOMode_TypeDef mode); 
 描述 ：为引脚选择工作模式。写 LED、电平控制信号前选输出；读取按键前选输入；外设接管引脚时选复用模式。它只改变所选引脚的配置，并自动开启对应端口时钟，适合大多数单引脚应用。 
 pin ：引脚名，例如 PB5 或 PA0；这里写的是 PIN_Name 枚举名，不是芯片封装上的物理脚号。 
 mode ：可选 GPIO_Mode_Out_PP（推挽输出）、GPIO_Mode_Out_OD（开漏输出）、GPIO_Mode_AF_PP（复用推挽）、GPIO_Mode_AF_OD（复用开漏）、GPIO_Mode_IPU（上拉输入）、GPIO_Mode_IPD（下拉输入）、GPIO_Mode_IN_FLOATING（浮空输入）、GPIO_Mode_AIN（模拟输入）。输出 LED 常用推挽；接地按键常用上拉，接 3.3V 按键常用下拉；I2C 等需要开漏的信号选相应开漏模式。 

 【天问库源码】 lib/wiring.c ；引脚查表数组 DIGITAL_PIN_PORT / DIGITAL_PIN_NUM 在 lib/pins_arduino.h 。 
 void pinMode(PIN_Name pin, GPIOMode_TypeDef mode)
{
 if (!isPinValid(pin)) return;

 GPIO_TypeDef *GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[pin];
 uint32_t position = DIGITAL_PIN_NUM[pin];
 uint16_t gpio_pin = (uint16_t)(0x0001UL << position);

 /* 使能 GPIO 时钟 */
 GPIO_EnablePortClock(GPIOx);

 uint32_t config_value = 0;
 uint32_t reg_value;
 uint32_t speed = GPIO_Speed_50MHz & 0x03;

 switch (mode)
 {
 case GPIO_Mode_IN_FLOATING:
 config_value = 0x04; /* CNF=01(浮空), MODE=00 */
 break;
 case GPIO_Mode_IPD:
 config_value = 0x08; /* CNF=10(上拉/下拉), MODE=00 */
 GPIOx->ODR &= ~gpio_pin; /* 下拉 */
 break;
 case GPIO_Mode_IPU:
 config_value = 0x08; /* CNF=10(上拉/下拉), MODE=00 */
 GPIOx->ODR |= gpio_pin; /* 上拉 */
 break;
 case GPIO_Mode_Out_PP:
 config_value = speed | 0x00; /* CNF=00(推挽) */
 break;
 case GPIO_Mode_Out_OD:
 config_value = speed | 0x04; /* CNF=01(开漏) */
 break;
 case GPIO_Mode_AF_PP:
 config_value = speed | 0x08; /* CNF=10(复用推挽) */
 break;
 case GPIO_Mode_AF_OD:
 config_value = speed | 0x0C; /* CNF=11(复用开漏) */
 break;
 case GPIO_Mode_AIN:
 config_value = 0x00; /* CNF=00(模拟), MODE=00 */
 break;
 default:
 config_value = 0x04;
 break;
 }

 if (position < 8)
 {
 reg_value = GPIOx->CRL;
 reg_value &= ~(0x0FUL << (position * 4));
 reg_value |= (config_value << (position * 4));
 GPIOx->CRL = reg_value;
 }
 else
 {
 reg_value = GPIOx->CRH;
 reg_value &= ~(0x0FUL << ((position - 8) * 4));
 reg_value |= (config_value << ((position - 8) * 4));
 GPIOx->CRH = reg_value;
 }
}

static uint8_t isPinValid(PIN_Name pin)
{
 return ((uint32_t)pin < NUM_DIGITAL_PINS) ? 1U : 0U;
}

void GPIO_EnablePortClock(GPIO_TypeDef *GPIOx)
{
 if (GPIOx == GPIOA) RCC->APB2ENR |= RCC_APB2ENR_IOPAEN;
 else if (GPIOx == GPIOB) RCC->APB2ENR |= RCC_APB2ENR_IOPBEN;
 else if (GPIOx == GPIOC) RCC->APB2ENR |= RCC_APB2ENR_IOPCEN;
#if APM32_HAS_GPIOD
 else if (GPIOx == GPIOD) RCC->APB2ENR |= RCC_APB2ENR_IOPDEN;
#endif
#if APM32_HAS_GPIOE
 else if (GPIOx == GPIOE) RCC->APB2ENR |= RCC_APB2ENR_IOPEEN;
#endif
#if APM32_HAS_GPIOF
 else if (GPIOx == GPIOF) RCC->APB2ENR |= RCC_APB2ENR_IOPFEN;
#endif
#if APM32_HAS_GPIOG
 else if (GPIOx == GPIOG) RCC->APB2ENR |= RCC_APB2ENR_IOPGEN;
#endif
} 
 【代码怎么走通】 
 1 先用 isPinValid() 检查引脚名： PIN_Name 是枚举，PA0=0、PB5=21……超过本芯片的引脚总数就判为无效。无效时函数直接返回，不报错、不点亮任何东西。 
 2 用两张表把“PB5”翻译成“哪个端口、第几位”： DIGITAL_PIN_PORT[PB5] 得到 GPIOB 的基地址， DIGITAL_PIN_NUM[PB5] 得到 5。这一步说明库里的引脚名不是封装脚号，而是“端口 + 位号”。 
 3 调 GPIO_EnablePortClock(GPIOB) ：在 RCC->APB2ENR 里把 IOPBEN 置 1。时钟不开，后面写 CRL 也白写。 
 4 用 switch 把 GPIO_Mode_Out_PP 换算成 4 位配置值：推挽输出是 速度 | 0x00 ，而速度固定取 GPIO_Speed_50MHz & 0x03 ，得到 3，所以最终 4 位是 0011 。 
 5 位号小于 8 走 CRL、否则走 CRH；先用 &= ~(0x0F << 偏移) 清掉这 4 位，再 |= 新值 << 偏移 。这就是 4.2.3 说的读-改-写，同组另外 15 根不受影响。 
 6 如果模式是上拉或下拉输入，还要额外写 ODR 的对应位：上拉置 1、下拉清 0。这是 F103 的特点——上下拉没有独立寄存器，借 ODR 那一位来选。 
 【注意点】 
 — 无效引脚名会静默返回。写错成 PB15 （本芯片没有）不会报错，只会“什么都没发生”。 
 — 速度固定 50MHz。 pinMode 没有速度参数，想用 2MHz 得改成 GPIO_Init() 并传速度。 
 — 上下拉靠 ODR 那一位。所以“输入模式下写 ODR”等于改上拉/下拉，不是输出高电平——这条在范例8 和 AI 命令台的验证里都出现过。 
 — 只改 4 位，不影响同组其他引脚；这也是它比 GPIOX_Init() 安全的地方。 
 【寄存器落点】这一段源码最终拨动的开关 
 RCC->APB2ENR.IOPBEN = 1 —— 使能 GPIOB 端口时钟 
 GPIOB->CRL.MODE5[1:0] = 11 —— 输出模式，50MHz 
 GPIOB->CRL.CNF5[1:0] = 00 —— 通用推挽 
 GPIOB->CRL[23:20] = 0011 —— 上面两组拼成的 4 位 
 GPIOB->ODR.ODR5 = 1 / 0 —— 仅上拉/下拉输入时写：上拉置 1、下拉清 0 
 【换成 HAL 库怎么写】HAL 把“端口时钟”和“引脚参数”彻底分开 
 天问库的 pinMode() 顺手开时钟；HAL 不会， __HAL_RCC_GPIOB_CLK_ENABLE() 必须自己写。参数也从一个枚举变成四个字段：Pin、Mode、Pull、Speed。 
 GPIO_InitTypeDef g = {0};
__HAL_RCC_GPIOB_CLK_ENABLE(); // HAL 不会替你开
g.Pin = GPIO_PIN_5;
g.Mode = GPIO_MODE_OUTPUT_PP;
g.Pull = GPIO_NOPULL;
g.Speed = GPIO_SPEED_FREQ_HIGH;
HAL_GPIO_Init(GPIOB, &g); // 内部对 CRL 做读-改-写 

#### 3. 端口模式配置 
 
 void GPIOX_Init(GPIO_TypeDef* GPIOx, uint8_t mode); 
 描述 ：一次把所选端口的 16 个引脚配置为同一种模式，同时开启端口时钟。整组引脚共同驱动流水灯或共同作为输入时使用，省去逐根配置；调用会重写该端口全部 16 根引脚的模式，因此同一端口需要混合模式时应改用 pinMode() 或 GPIO_Init()。 
 GPIOx ：整组配置的端口，例如 GPIOC 表示 PC0～PC15。 
 mode ：统一使用的 GPIO_Mode_* 模式值，例如 GPIO_Mode_Out_PP、GPIO_Mode_IPU；输出类模式在本函数中配置为 50 MHz 档。 
 【天问库源码】 lib/wiring.c 
 void GPIOX_Init(GPIO_TypeDef* GPIOx, uint8_t mode)
{
 uint32_t config_value = 0;

 /* Make whole-port initialization independent of the global GPIO setup. */
 GPIO_EnablePortClock(GPIOx);

 switch (mode)
 {
 case GPIO_Mode_IN_FLOATING:
 config_value = 0x44444444; /* 全部浮空输入 */
 break;
 case GPIO_Mode_IPD:
 config_value = 0x88888888; /* 全部下拉输入 */
 GPIOx->ODR = 0x0000;
 break;
 case GPIO_Mode_IPU:
 config_value = 0x88888888; /* 全部上拉输入 */
 GPIOx->ODR = 0xFFFF;
 break;
 case GPIO_Mode_AIN:
 config_value = 0x00000000; /* 全部模拟输入 */
 break;
 case GPIO_Mode_Out_PP:
 config_value = 0x33333333; /* 全部推挽输出 50MHz */
 break;
 case GPIO_Mode_Out_OD:
 config_value = 0x77777777; /* 全部开漏输出 50MHz */
 break;
 case GPIO_Mode_AF_PP:
 config_value = 0xBBBBBBBB; /* 全部复用推挽输出 50MHz */
 break;
 case GPIO_Mode_AF_OD:
 config_value = 0xFFFFFFFF; /* 全部复用开漏输出 50MHz */
 break;
 default:
 config_value = 0x44444444;
 break;
 }
 GPIOx->CRL = config_value;
 GPIOx->CRH = config_value;
} 
 
 【代码怎么走通】
 1 先调用 GPIO_EnablePortClock(GPIOC) 开时钟。
 2 用 switch 把模式换成一个“重复的四位图案”，直接铺满 32 位：
 推挽输出 50MHz → 0x33333333；开漏输出 → 0x77777777；复用推挽 → 0xBBBBBBBB；复用开漏 → 0xFFFFFFFF；浮空输入 → 0x44444444；上拉/下拉输入 → 0x88888888；模拟输入 → 0x00000000。
 3 如果是上拉或下拉输入，再整体写 ODR：上拉 0xFFFF、下拉 0x0000。
 4 最后 CRL = CRH = 图案，一次把 16 根引脚全部改掉。
 【注意点】
 — 它会覆盖整个端口。同一组里想“几根输出、几根输入”，不能用它；要用 pinMode() 或 GPIO_Init()。
 — 上拉/下拉会整体改写 ODR。如果这组里还有别的引脚在单独控制，整组配置会把它们一起改掉。
 — 图案是“每根引脚的 4 位都相同”，所以只能配同一模式；这也正是它“一块顶十六块”的原因。
 【寄存器落点】
 • RCC->APB2ENR.IOPCEN = 1 —— 使能 GPIOC 时钟
 • GPIOC->CRL = 0x33333333 —— 低 8 根全部推挽 50MHz
 • GPIOC->CRH = 0x33333333 —— 高 8 根全部推挽 50MHz
 • GPIOC->ODR = 0xFFFF / 0x0000 —— 仅上拉/下拉输入时整体写
 【换成 HAL 库怎么写】HAL 没有“整组一个模式”的函数
 要整组配，只能把 GPIO_PIN_All 填进 Pin 字段，效果等价： 
 GPIO_InitTypeDef g = {0};
__HAL_RCC_GPIOC_CLK_ENABLE();
g.Pin = GPIO_PIN_All; // 16 根一起
g.Mode = GPIO_MODE_OUTPUT_PP;
g.Pull = GPIO_NOPULL;
g.Speed = GPIO_SPEED_FREQ_HIGH;
HAL_GPIO_Init(GPIOC, &g); 

#### 4. 引脚模式配置（高阶版） 
 void GPIO_Init(GPIO_TypeDef* GPIOx, uint16_t GPIO_Pin, uint32_t mode, uint32_t pull, uint32_t speed); 
 描述 ：按位掩码选择一个或多个引脚，并分别指定模式、上下拉和输出速度。需要精细控制这些配置，或要一次配置同组中若干指定引脚时使用。函数会自动打开对应端口时钟，只改掩码选中的引脚。 
 GPIOx ：目标端口指针，例如 GPIOB。 
 GPIO_Pin ：16 位引脚掩码，例如 GPIO_Pin_5 选 PB5；GPIO_Pin_5 | GPIO_Pin_8 同时选 PB5 和 PB8。 
 mode ：本工程实现接受的模式编码：0x00 浮空输入、0x02 带上拉或下拉的输入、0x01 推挽输出、0x04 开漏输出、0x12 复用推挽、0x14 复用开漏、0x03 模拟输入。这个参数的编码体系与 pinMode() 所用 GPIO_Mode_* 枚举不同，调用时不要混用。 
 pull ：mode=0x02 时，0x01 选择上拉，其余值选择下拉；其他模式下此参数不参与配置。 
 speed ：输出或复用输出的速度档，使用 GPIO_Speed_2MHz、GPIO_Speed_10MHz 或 GPIO_Speed_50MHz；输入和模拟模式下不参与配置。 
 寄存器配置与注意事项等与前文一致。只列出源码，其余不再重复。 
 【天问库源码】 lib/wiring.c 
 void GPIO_Init(GPIO_TypeDef* GPIOx, uint16_t GPIO_Pin, uint32_t mode, uint32_t pull, uint32_t speed)
{
 uint32_t pinpos;
 uint32_t pos = 0;
 uint32_t crl_value, crh_value;

 /* Enable the selected GPIO port before accessing its configuration registers. */
 GPIO_EnablePortClock(GPIOx);

 /* apm32f1xx GPIO 模式映射：
 MODE[1:0] + CNF[1:0] 组合成 4 位配置值 */
 uint32_t config_value = 0;

 /* 根据 HAL 风格的 mode 参数转换为 F1 的 CRL/CRH 配置值 */
 switch (mode)
 {
 case 0x00: /* GPIO_MODE_INPUT (浮空输入) */
 config_value = 0x04; /* CNF=01(浮空), MODE=00(输入) */
 break;
 case 0x02: /* GPIO_MODE_INPUT with pull */
 config_value = 0x08; /* CNF=10(上拉/下拉), MODE=00(输入) */
 break;
 case 0x01: /* GPIO_MODE_OUTPUT_PP (通用推挽输出) */
 config_value = (speed & 0x03) | 0x00; /* CNF=00(推挽), MODE=speed */
 break;
 case 0x04: /* GPIO_MODE_OUTPUT_OD (通用开漏输出) */
 config_value = (speed & 0x03) | 0x04; /* CNF=01(开漏), MODE=speed */
 break;
 case 0x02 | 0x10: /* GPIO_MODE_AF_PP (复用推挽输出) */
 config_value = (speed & 0x03) | 0x08; /* CNF=10(复用推挽), MODE=speed */
 break;
 case 0x04 | 0x10: /* GPIO_MODE_AF_OD (复用开漏输出) */
 config_value = (speed & 0x03) | 0x0C; /* CNF=11(复用开漏), MODE=speed */
 break;
 case 0x03: /* GPIO_MODE_ANALOG (模拟输入) */
 config_value = 0x00; /* CNF=00(模拟), MODE=00(输入) */
 break;
 default:
 config_value = 0x04; /* 默认浮空输入 */
 break;
 }

 /* 遍历 16 个引脚 */
 for (pinpos = 0; pinpos < 16; pinpos++)
 {
 pos = ((uint32_t)0x01) << pinpos;
 if (GPIO_Pin & pos)
 {
 if (pinpos < 8)
 {
 /* CRL 寄存器配置 */
 crl_value = GPIOx->CRL;
 crl_value &= ~(0x0FUL << (pinpos * 4));
 crl_value |= (config_value << (pinpos * 4));
 GPIOx->CRL = crl_value;
 }
 else
 {
 /* CRH 寄存器配置 */
 crh_value = GPIOx->CRH;
 crh_value &= ~(0x0FUL << ((pinpos - 8) * 4));
 crh_value |= (config_value << ((pinpos - 8) * 4));
 GPIOx->CRH = crh_value;
 }

 /* 对于上拉/下拉输入模式，通过 ODR 设置 */
 if (config_value == 0x08)
 {
 if (pull == 0x01) /* GPIO_PULLUP */
 {
 GPIOx->ODR |= pos;
 }
 else /* GPIO_PULLDOWN */
 {
 GPIOx->ODR &= ~pos;
 }
 }
 }
 }
} 

#### 5. 引脚电平输出 
 void digitalWrite(PIN_Name pin, uint8_t state); 
 描述 ：把已配置为输出的引脚置为高电平或低电平。控制 LED、片选、使能脚等只需两个电平的信号时使用。函数按指定引脚写入置位或复位寄存器，不会把同端口其他引脚的输出状态一起改掉。 
 pin ：已经配置为输出的引脚名，例如 PB5。 
 state ：HIGH 为 1，输出高电平；LOW 为 0，输出低电平。实际器件是高电平动作还是低电平动作，要按接线判断；本章板载 LED 在 PB5 输出 LOW 时点亮。 
 【天问库源码】 lib/wiring.c 
 void digitalWrite(PIN_Name pin, uint8_t state)
{
 if (!isPinValid(pin)) return;

 GPIO_TypeDef *GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[pin];
 uint32_t position = DIGITAL_PIN_NUM[pin];

 if (state != LOW)
 {
 GPIOx->BSRR = ((uint32_t)0x1 << position);
 }
 else
 {
 GPIOx->BRR = ((uint32_t)0x1 << position);
 }
} 
 
 【代码怎么走通】
 1 校验引脚名，查表得到端口与位号。
 2 判断电平：不是 LOW 就写 BSRR（置位寄存器）的对应位，是 LOW 就写 BRR（复位寄存器）的对应位。
 3 两个寄存器都是“写 1 有效、写 0 无效”，而且只影响被写的那一位——所以这条语句是原子的，不会碰到同组其他引脚，也不会被中断打断后写回旧值。
 【注意点】
 — 它不开时钟，也不检查引脚是否配成了输出。直接对一个输入引脚调用，引脚电平不会变，但会改掉 ODR 那一位——也就是改了这个输入引脚的“上拉/下拉”选择。这是本章最隐蔽的一个坑。
 — 所以正确顺序永远是：先 pinMode(…, 输出)，再 digitalWrite()。范例1 到范例6 都是这个顺序。
 — LOW 不等于“没有输出”。板载 LED 就是低电平点亮，写 LOW 才是“开灯”。
 【寄存器落点】
 • GPIOB->BSRR.BS5 = 1 —— 置位 ODR 第 5 位 → 输出高
 • GPIOB->BRR.BR5 = 1 —— 复位 ODR 第 5 位 → 输出低
 • （副作用）GPIOB->ODR.ODR5 = 0 / 1 —— 输入模式下这两条等价于改上拉/下拉
 【换成 HAL 库怎么写】 
 HAL_GPIO_WritePin(GPIOB, GPIO_PIN_5, GPIO_PIN_SET); // 高
HAL_GPIO_WritePin(GPIOB, GPIO_PIN_5, GPIO_PIN_RESET); // 低 
 HAL 的 GPIO_PIN_SET / GPIO_PIN_RESET 与天问库的 HIGH / LOW 是两套名字，含义相同；内部同样写 BSRR/BRR。 

#### 6. 引脚输入 
 
 uint8_t digitalRead(PIN_Name pin); 
 描述 ：读取指定引脚此刻的实际输入电平。按键判断、数字传感器状态检测或外部高低电平采样时，在循环或需要判断的时刻调用；调用前先把引脚配置成与外部电路相配的输入模式。 
 pin ：要采样的引脚名，例如 PA0；传入有效的 PIN_Name。 
 返回值 ：uint8_t 类型的 HIGH（数值 1）表示该引脚当前读到高电平，LOW（数值 0）表示读到低电平。它返回的是电平，不直接表示"按下"或"松开"：KEY_UP 接 3.3V 且配下拉输入，按下返回 HIGH；KEY2、KEY3 接地且配上拉输入，按下返回 LOW。实现对无效引脚也返回 LOW，因此应使用已定义且实际接线的引脚名。 
 【天问库源码】 lib/wiring.c 
 uint8_t digitalRead(PIN_Name pin)
{
 if (!isPinValid(pin)) return LOW;

 GPIO_TypeDef *GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[pin];
 uint32_t position = DIGITAL_PIN_NUM[pin];

 if ((GPIOx->IDR & (0x01UL << position)) != 0x00u)
 {
 return HIGH;
 }
 return LOW;
} 
 【代码怎么走通】
 1 校验引脚名，查表得到端口与位号。
 2 读 GPIOx->IDR 的对应位：为 1 返回 HIGH，否则返回 LOW。
 3 读的是“引脚上的真实电平”，不是 ODR 里写进去的意图——外部把它拉低，读回就是低，哪怕程序写的是高。
 【注意点】
 — 无效引脚返回 LOW，与“真的是低电平”无法区分。要用已定义且实际接线的引脚。
 — 读数前引脚必须配成与外部电路相配的输入模式；配成输出再读，读到的是自己驱动的电平。
 — 按键“按下是 1 还是 0”由接线决定：KEY_UP 接 3.3V、配下拉，按下读 1；KEY2/KEY3 接地、配上拉，按下读 0。
 【寄存器落点】
 • GPIOA->IDR.IDR0 = 0 / 1 —— PA0 引脚当前的真实电平
 【换成 HAL 库怎么写】 
 if (HAL_GPIO_ReadPin(GPIOA, GPIO_PIN_0) == GPIO_PIN_SET) { /* 高电平 */ } 

#### 7. 引脚翻转 
 void digitalToggle(PIN_Name pin); 
   描述 ：把一个输出引脚当前保存的输出状态翻转：原来是 HIGH 就改为 LOW，原来是 LOW 就改为 HIGH。需要周期性闪烁 LED 或翻转测试信号时使用，省去自己读取旧状态再判断。 
 pin ：已配置为输出的引脚名，例如 PB5。 
 调用示例 ：在定时循环中每隔 1000 ms 翻转一次 PB5，板载 LED 随之交替亮灭。 
 pinMode(PB5,GPIO_Mode_Out_PP);
digitalToggle(PB5); // 在需要翻转的时刻调用 

#### 8.    引脚重映射 
 void GPIO_PinRemapConfig(PIN_Name pin, uint32_t Alternate); 
   描述 ：改变某个外设信号使用的引脚组。例如默认引脚与其他器件冲突时，启用 USART2 的备用引脚。APM32F103 的重映射由外设的 AFIO 选项控制，通常会同时改变该外设相关信号的位置；选择后还要按外设要求配置新引脚。 
 pin ：为兼容调用形式保留的参数；本工程实现中没有用它选择重映射位置，具体目标由 Alternate 决定。调用示例使用 (PIN_Name)0。 
 Alternate ：GPIO_REMAP_* 选项，例如 GPIO_REMAP_USART2_ENABLE 选择 USART2 的重映射引脚组，GPIO_REMAP_USART2_DISABLE 恢复默认映射。支持哪些选项由当前芯片和工程配置决定。 
 【天问库源码】 lib/wiring.c （结构；完整实现是一张三百多行的选项表） 
 /* lib/wiring.c 第 1161～1539 行（节选）：
 1166～1274 是一张按型号裁剪的“支持性表”，1310～1533 是几十个同构的 case，
 这里只保留骨架与两个代表分支，粘进书里不必把 379 行全贴上。 */
void GPIO_PinRemapConfig(PIN_Name pin, uint32_t Alternate)
{
 uint8_t supported;

 /* ====== 1. 先查这颗芯片支不支持这个选项 ====== */
 switch (Alternate)
 {
 case GPIO_REMAP_NONE:
 supported = 1;
 break;
 case GPIO_REMAP_USART2_ENABLE:
 case GPIO_REMAP_USART2_DISABLE:
 supported = APM32_HAS_REMAP_USART2;
 break;
 /* …其余几十个选项同理，统一是 supported = APM32_HAS_REMAP_xxx… */
 default:
 supported = 0;
 break;
 }

 if (!supported)
 {
 return; /* 不支持就静默返回，一个寄存器也不碰 */
 }

 (void)pin; /* 第一个参数只为保留调用形式，函数里不用 */

 /* ====== 2. 开 AFIO 时钟，否则下面写 MAPR 不生效 ====== */
 RCC->APB2ENR |= RCC_APB2ENR_AFIOEN;

 /* ====== 3. 读-改-写：只清目标字段、只写目标字段 ====== */
 #define GPIO_REMAP_WRITE_MAPR(mask, value) do { \
 uint32_t mapr = AFIO->MAPR; \
 mapr &= ~(uint32_t)(mask); \
 mapr |= (uint32_t)(value); \
 AFIO->MAPR = mapr; \
 } while (0)

 /* SWJ 单独一个宏：只动 SWJ_CFG 三位，不碰其它重映射位 */
 #define GPIO_REMAP_WRITE_SWJ(value) do { \
 uint32_t mapr = AFIO->MAPR; \
 mapr &= ~AFIO_MAPR_SWJ_CFG; \
 mapr |= (uint32_t)(value); \
 AFIO->MAPR = mapr; \
 } while (0)

 switch (Alternate)
 {
 case GPIO_REMAP_USART2_ENABLE:
 GPIO_REMAP_WRITE_MAPR(AFIO_MAPR_USART2_REMAP, AFIO_MAPR_USART2_REMAP);
 break;
 case GPIO_REMAP_USART2_DISABLE:
 GPIO_REMAP_WRITE_MAPR(AFIO_MAPR_USART2_REMAP, 0U);
 break;

 /* ----- SWJ 调试接口：改错会丢下载口，所以单独处理 ----- */
 case GPIO_REMAP_SWJ_NOJTAG:
 GPIO_REMAP_WRITE_SWJ(AFIO_MAPR_SWJ_CFG_JTAGDISABLE);
 break;

 /* …其余选项与上面同构，一个 case 一行宏… */
 default:
 break;
 }

 #undef GPIO_REMAP_WRITE_MAPR
 #undef GPIO_REMAP_WRITE_SWJ
} 
 【代码怎么走通】 
 1 第一个参数 PD5 只是“给人看的”——函数里用 (void)pin; 明确声明不用它。真正决定重映射的是第二个参数。 
 2 进函数先查一张 switch 表：这个选项在当前芯片上支不支持。不支持就直接 return ，不报错、也不改任何寄存器。 
 3 支持则先开 AFIO 时钟： RCC->APB2ENR |= RCC_APB2ENR_AFIOEN 。不开这一步，后面写 AFIO->MAPR 无效——这是重映射失败最常见的原因。 
 4 再用“读-改-写”改 AFIO->MAPR ：先用掩码清掉目标字段，再写入新值。别的重映射位、以及 SWJ 调试位都保持原样。 
 5 SWJ 相关的选项走单独的宏：只清 AFIO_MAPR_SWJ_CFG 字段再写，避免误伤其他位——一旦把 SWJ 关掉，下载线就断了。 
 【注意点】 
 — 生成的第一个参数是引脚名（如 PD5 ），不是 (PIN_Name)0 。函数忽略它，写什么都能编译，但写成实际引脚更好读。 
 — 重映射只改“信号走哪根脚”，不改引脚模式。改完还要把新引脚配成复用推挽/复用开漏，否则外设信号还是出不来。 
 — 不支持的选项静默返回。写完发现没效果，先确认这颗芯片到底支不支持。 
 【寄存器落点】 
 RCC->APB2ENR.AFIOEN = 1 —— 使能 AFIO 时钟，否则 MAPR 写不进 
 AFIO->MAPR.USART2_REMAP = 1 —— USART2 从 PA2/PA3 改到 PD5/PD6 
 AFIO->MAPR.SWJ_CFG = 保留原值 —— 不能被误改，否则丢失调试口 
 【换成 HAL 库怎么写】HAL 把重映射做成宏 
 __HAL_RCC_AFIO_CLK_ENABLE(); // 同样要先开 AFIO 时钟
__HAL_AFIO_REMAP_USART2_ENABLE(); // 一条宏改 MAPR 的对应位 

## 4.5 AI Coding生成C++代码 
 在AI的普及下，学习单片机的方式正在发生改变。以下内容模拟了学习者与AI编程助手之间的对话场景，展示了如何通过提问、阅读源码和注释来掌握C语言开发程序的方法。每个对话示例后，都附有向AI编程助手下达的指令参考，供读者在实际操作中之间使用。 
 如果你不知道想要做什么，可以直接问天问助手：”GPIO这章有什么可以做的小项目吗？“他会根据板载资源给你推荐项目和接线。 

### 示例一 

 表3-7 提问前需要确认的硬件事实 
 项目 
 教程使用 
 如何核对 
 
 主控 
 APM32F103ZE 
 工程芯片型号、代码头文件 APM32F1xx.h 
 
 下载口 
 USB-TTL（CH340） 
 设备管理器出现 CH340 串口 
 
 命令台串口 
 USART1，PA9(TX) / PA10(RX) 
 板载丝印 TX / RX 与 PA9 / PA10 对齐 
 
 引脚范围 
 PA0~PG15，共 112 根 
 3.2.1 的七组引脚表 
 
 板载 LED 
 本章范例用 PA5（以原理图为准） 
 3.2.4 本章用到的板载资源 
 
 验证手段 
 万用表、LED、串口回显 
 手里有什么就先写什么 
 
 表里最容易被忽略的是"下载口和命令台串口是同一路"。这一条决定了后面所有命令能不能回显：USART1 既负责烧写，也负责打印，所以 命令台一旦把它改坏，你连报错都看不到 。还有一些调试口也是不能轻易动的，AI在思考中对它们也做了保护。 

 表3-8 一次提问应包含的信息 
 信息类型 
 本例中的写法 
 省略后的后果 
 
 主控与下载口 
 APM32F103，USB-TTL 
 按别的芯片或别的串口生成，命令收不到 
 
 命令台串口 
 串口里手动操作（默认 USART1） 
 打印发到了没接线的那一路，一片空白 
 
 引脚书写格式 
 PA0 / pa0 / A0 三种都能输 
 只认一种写法，换个大小写就报错 
 
 操作种类 
 mode out/in/analog、set、get、toggle 
 少了 get 就只能看现象猜，没法定量验证 
 
 验证手段 
 万用表或 LED 立刻验证 
 生成的东西没法当场判断对错 
 
 交付方式 
 程序要写好注释，我要学习理解 
 只给一堆能跑的代码，看不懂为什么这么写 
 
 有一点要如实说明：这段话里故意没写两处—— 命令台挂在哪个串口 、 哪些引脚不许改模式 。前者决定能不能回显，后者决定你还能不能把板子救回来，两处都会直接改变代码结构。工具随后针对这两点反问了，下一节处理。 
 
 第二个问题问 A~G 全部 112 个引脚是不是都允许改模式。我们需要保护 SWD 三脚（PA13/14/15） 
 因为这两组脚一改就回不来 ：PA13/14/15 是下载线，改掉之后连下载都失败；PA9/PA10 是命令台自己的嘴，改掉之后命令还能敲进去，但回显没了——现象看起来像"板子死了"，其实它还在跑，只是你看不见它。第三项更直接，一改就得把 BOOT0 接高电平重新上电才能救。

 生成效果： 
 
 设置PB5为推挽输出，分别点亮和熄灭LED。 

#### 生成代码及注释（点击左边箭头展开或收起） 
 //============================================================
// GPIO 自检台 —— APM32F103ZE + 串口命令行（Serial1 / PA9-PA10 / 115200 8N1）
//------------------------------------------------------------
// 【先读这 10 行，后面代码就都是它的展开】
//
// 1. 芯片里每个 GPIO 端口（GPIOA~GPIOG）就是一小块内存，结构固定：
// CRL / CRH —— 每个引脚的模式（4 位一组）
// IDR —— 引脚上“真实”的电平（输入数据寄存器）
// ODR —— 你想“输出”的电平（输出数据寄存器）
// BSRR / BRR —— 只写某一位去置高/拉低，不影响别的引脚
// 2. 配一个引脚 = 改 CRL 或 CRH 里对应的 4 位：
// Pin0~7 -> CRL ，Pin8~15 -> CRH ，每位引脚占 4 位
// 位布局：[ CNF1 CNF0 MODE1 MODE0 ]
// MODE=00 -> 输入；MODE!=00 -> 输出（数值大小=输出速度）
// CNF 在输入时选 浮空/上拉下拉/模拟；在输出时选 推挽/开漏/复用
// 3. 写电平不要去改 ODR，而是写 BSRR/BRR（HAL_GPIO_WritePin 内部就这样做），
// 原因是：BSRR 只影响你指定的那一位，一次写就是一个原子动作。
// 4. 本程序只做三件事：解析你敲的命令 -> 改对应寄存器 -> 回读寄存器/电平
// 并把结果打印出来，方便你用万用表或 LED 立刻对照验证。
//
// 【命令一览】（大小写都行，引脚可写 PA0 / pa0 / A0）
// H 或 HELP 打印帮助
// M PA5 OUT 设模式：OUT / OUT_OD / IN / IN_PU / IN_PD / ANALOG
// S PA5 1 置电平：1=高 0=低（输入模式下 = 改内部上拉/下拉）
// G PA5 读引脚真实电平（IDR）
// T PA5 翻转输出电平
// P PA5 查看该引脚的完整配置（寄存器解码）
// L 列出 A~G 所有引脚的模式与电平
// R A 打印整个 GPIOA 的 CRL/CRH/IDR/ODR 原始值
// CLS 清屏
//
// 【受保护、禁止改模式的引脚】
// PA9 / PA10 —— 命令台自己用的 USART1，改了你就看不到回显了
// PA13 / PA14 —— SWD 下载线（SWDIO/SWCLK）
// PA15 —— JTDI，和 SWD 同组，一起保住
// 注意：PA13/14/15 一旦被改成普通输出，就只能靠 BOOT0 上电来救板子。
//============================================================

//====================== 宏定义 ======================//

#define CMD_UART_BAUD 115200UL /* 必须和串口助手一致 */
#define CMD_LINE_MAX 64 /* 一行命令最多多少个字符 */
#define CMD_ARG_MAX 6 /* 一行最多拆成几个词 */
#define CMD_ECHO_ENABLE 1 /* 1 = 回显你敲的字符 */

//====================== 头文件 ======================//

#include <APM32F103xx.h> /* 工程统一入口：HAL + wiring + pins_arduino */
#include "HardwareSerial.h" /* Serial1 对象在这里声明 */
#include <stdint.h> /* uint8_t / uint16_t / uint32_t */
#include <stddef.h> /* NULL */
#include <string.h> /* memset / strcmp 等 */

//====================== 全局变量 ====================//

/* 命令行接收缓冲：串口来一个字节就存一个，收到回车再整体解析 */
static char g_line[CMD_LINE_MAX];
static uint8_t g_lineLen = 0;

/* 一个“引脚引用”：把 PA5 这种人类写法翻译成 HAL 能直接用的三件套 */
typedef struct
{
 GPIO_TypeDef *port; /* 端口基地址，如 GPIOA */
 uint8_t num; /* 引脚号 0~15 */
 uint16_t mask; /* GPIO_PIN_n，即 1<<num */
 char letter; /* 端口的字母，如 'A' */
} PinRef;

//====================== 函数声明 ====================//

static void Cmd_Init(void);
static void Cmd_PrintBanner(void);
static void Cmd_PrintHelp(void);
static void Cmd_Poll(void);
static void Cmd_Execute(char *line);

static char Char_Upper(char c);
static bool Char_IsAlpha(char c);
static bool Str_EqualIgnoreCase(const char *a, const char *b);
static int Str_Split(char *text, char *argv[], int maxArg);

static GPIO_TypeDef *Port_FromLetter(char letter);
static bool Pin_Parse(const char *text, PinRef *pin);
static bool Pin_IsModeName(const char *text);
static int Pin_ParseLevel(const char *text);
static bool Pin_IsProtected(const PinRef *pin);
static void Pin_ShowInfo(const PinRef *pin);
static bool Pin_ApplyMode(const PinRef *pin, const char *modeName);
static void Pin_SetLevel(const PinRef *pin, uint8_t level);
static void Pin_ReadLevel(const PinRef *pin);
static void Pin_ToggleLevel(const PinRef *pin);
static void Port_Dump(char letter);
static void List_All(void);

static void Uart_WriteUint(uint32_t value);
static void Uart_WriteHex(uint32_t value, uint8_t digits);
static void Uart_Error(const char *msg);
static const char *Pin_ModeText(uint32_t mode, uint32_t cnf, uint8_t odrBit);

//====================== 主程序 ======================//

int main(void)
{
 Cmd_Init(); /* 时钟、GPIO 端口时钟、SysTick 1ms、USART1 */

 Cmd_PrintBanner();
 Cmd_PrintHelp();

 while (1)
 {
 Cmd_Poll(); /* 死循环里只做一件事：收命令、执行命令 */
 }

 return 0;
}

//====================== 函数实现 ====================//

/**
 * @brief 系统与命令台初始化
 * @note 本程序用了 Serial1（wiring/扩展库接口），
 * 所以必须用 APM32F103xx_init()，不能再调 HAL_Init()，
 * 否则 SysTick 会被配置两次。
 */
static void Cmd_Init(void)
{
 APM32F103xx_init(); /* 时钟由 SystemInit() 配好 72MHz，这里配 SysTick 1ms */

 /* begin() 内部会调用 UART1_Init()：
 * - 使能 GPIOA 与 USART1 时钟
 * - PA9 配成“复用推挽输出”（引脚电平交给 USART 外设控制）
 * - PA10 配成浮空输入
 * - 打开 RXNE 中断，往环形缓冲区收数据
 * 这正是为什么后面 PA9/PA10 必须保护：改掉它们等于把嘴和耳朵拆了。 */
 Serial1.begin(CMD_UART_BAUD);
}

/**
 * @brief 开机横幅
 */
static void Cmd_PrintBanner(void)
{
 Serial1.println();
 Serial1.println("================================================");
 Serial1.println(" APM32F103 GPIO 自检台 (USART1 PA9/PA10)");
 Serial1.println(" 波特率 115200 8N1 换行用 CR 或 LF 都可以");
 Serial1.println("================================================");
}

/**
 * @brief 帮助文本：把每条命令、参数、典型用法都写清楚
 */
static void Cmd_PrintHelp(void)
{
 Serial1.println("引脚写法: PB5 / pb5 / B5 (端口字母A~G + 引脚号0~15，前面那个P可写可不写)");
 Serial1.println();
 Serial1.println("MODE|M <引脚> <模式> 设引脚模式");
 Serial1.println(" OUT 推挽输出 (驱动LED，能高能低)");
 Serial1.println(" OUT_OD 开漏输出 (只能拉低，高电平靠外部上拉)");
 Serial1.println(" IN 浮空输入 (引脚悬空时电平不确定)");
 Serial1.println(" IN_PU 上拉输入 (内部接上拉，悬空读1)");
 Serial1.println(" IN_PD 下拉输入 (内部接下拉，悬空读0)");
 Serial1.println(" ANALOG 模拟输入 (给ADC用，数字缓冲器关掉)");
 Serial1.println(" 例: M PB5 OUT 也可以简写成: PB5 OUT");
 Serial1.println();
 Serial1.println("SET|S <引脚> <0|1> 置电平。输出模式下改引脚电平；");
 Serial1.println(" 输入模式下等于选内部上拉(1)还是下拉(0)");
 Serial1.println(" 例: S PB5 1");
 Serial1.println();
 Serial1.println("GET|G <引脚> 读引脚真实电平(IDR)");
 Serial1.println("TOGGLE|T <引脚> 翻转输出电平（只有输出模式才有意义）");
 Serial1.println("PIN|P <引脚> 看配置：模式/上下拉/IDR/ODR/CRL位");
 Serial1.println("LIST|L 列出 A~G 全部引脚");
 Serial1.println(" 模式字符: -浮空 U上拉 D下拉 A模拟 P推挽 O开漏 F复用");
 Serial1.println(" 后面一位是该引脚的实时电平 0 或 1");
 Serial1.println("PORT|R <端口字母> 打印整个端口的 CRL/CRH/IDR/ODR 原始值");
 Serial1.println("HELP|H 或 ? 显示本帮助");
 Serial1.println("CLS 清屏");
 Serial1.println();
 Serial1.println("受保护(不许改模式): PA9 PA10(本串口) PA13 PA14 PA15(SWD下载)");
 Serial1.println();
}

/**
 * @brief 轮询串口，拼出一条命令行
 * @note 这里就是“手动输入”的全部秘密：一个字节一个字节收，
 * 遇到回车/换行就认为一条命令结束，交给 Cmd_Execute 解析。
 */
static void Cmd_Poll(void)
{
 while (Serial1.available() > 0)
 {
 int ch = Serial1.read();
 if (ch < 0)
 {
 break;
 }

 char c = (char)ch;

 /* 回车或换行 => 一条命令结束 */
 if (c == '\r' || c == '\n')
 {
 if (g_lineLen > 0) /* 空行直接忽略（"\r\n" 只算一次） */
 {
 g_line[g_lineLen] = '\0';
 g_lineLen = 0;
 Serial1.println();
 Cmd_Execute(g_line);
 }
 continue;
 }

 /* 退格：删掉一个字符，并在终端上擦掉它 */
 if (c == '\b' || (uint8_t)c == 0x7F)
 {
 if (g_lineLen > 0)
 {
 g_lineLen--;
 Serial1.print("\b \b");
 }
 continue;
 }

 /* 普通可见字符：存进缓冲，顺手回显 */
 if (g_lineLen < (CMD_LINE_MAX - 1))
 {
 g_line[g_lineLen++] = c;
#if CMD_ECHO_ENABLE
 Serial1.print(c);
#endif
 }
 }
}

/**
 * @brief 执行一条命令
 * @param line 已经以 '\0' 结尾的命令文本，本函数会就地把它切成若干单词
 */
static void Cmd_Execute(char *line)
{
 char *argv[CMD_ARG_MAX];
 int argc = Str_Split(line, argv, CMD_ARG_MAX);

 if (argc == 0)
 {
 return;
 }

 /* ---------------- 不需要引脚参数的命令 ---------------- */
 if (Str_EqualIgnoreCase(argv[0], "HELP") || Str_EqualIgnoreCase(argv[0], "H") ||
 Str_EqualIgnoreCase(argv[0], "?"))
 {
 Cmd_PrintHelp();
 return;
 }

 if (Str_EqualIgnoreCase(argv[0], "LIST") || Str_EqualIgnoreCase(argv[0], "L"))
 {
 List_All();
 return;
 }

 if (Str_EqualIgnoreCase(argv[0], "CLS") || Str_EqualIgnoreCase(argv[0], "CLEAR"))
 {
 Serial1.print("\033[2J\033[H"); /* ANSI 清屏+回家，串口助手不支持也无害 */
 return;
 }

 if (Str_EqualIgnoreCase(argv[0], "PORT") || Str_EqualIgnoreCase(argv[0], "R"))
 {
 if (argc < 2)
 {
 Uart_Error("用法: R <端口字母> 例: R A");
 return;
 }
 Port_Dump(argv[1][0]);
 return;
 }

 /* ---------------- 以下命令都要一个引脚参数 ---------------- */
 PinRef pin;
 if (argc < 2)
 {
 Uart_Error("缺少引脚参数，例: M PB5 OUT / S PB5 1 / G PB5 / T PB5");
 return;
 }

 if (!Pin_Parse(argv[1], &pin))
 {
 Uart_Error("引脚格式不对，正确写法: PB5 / pb5 / B5（端口字母A~G + 0~15）");
 return;
 }

 /* 简写：直接敲 "PB5 OUT" 而不写 MODE —— 第二个词是模式名就当 MODE 处理 */
 if (!Str_EqualIgnoreCase(argv[0], "MODE") && !Str_EqualIgnoreCase(argv[0], "M") &&
 argc >= 3 && Pin_IsModeName(argv[2]))
 {
 if (Pin_IsProtected(&pin))
 {
 Uart_Error("该引脚受保护，不允许改模式（串口或SWD下载线）");
 return;
 }
 if (Pin_ApplyMode(&pin, argv[2]))
 {
 Pin_ShowInfo(&pin); /* 改完立刻回读寄存器，眼见为实 */
 }
 return;
 }

 /* MODE：唯一允许改引脚配置的入口，所以保护检查放在这里 */
 if (Str_EqualIgnoreCase(argv[0], "MODE") || Str_EqualIgnoreCase(argv[0], "M"))
 {
 if (argc < 3)
 {
 Uart_Error("用法: M PA5 OUT (OUT/OUT_OD/IN/IN_PU/IN_PD/ANALOG)");
 return;
 }
 if (Pin_IsProtected(&pin))
 {
 Uart_Error("该引脚受保护，不允许改模式（串口或SWD下载线）");
 return;
 }
 if (Pin_ApplyMode(&pin, argv[2]))
 {
 Pin_ShowInfo(&pin); /* 改完立刻回读寄存器，眼见为实 */
 }
 return;
 }

 if (Str_EqualIgnoreCase(argv[0], "SET") || Str_EqualIgnoreCase(argv[0], "S"))
 {
 if (argc < 3)
 {
 Uart_Error("用法: S PB5 1 (1=高电平 0=低电平)");
 return;
 }

 int level = Pin_ParseLevel(argv[2]);
 if (level < 0)
 {
 Uart_Error("电平只能写 0 或 1");
 return;
 }

 Pin_SetLevel(&pin, (uint8_t)level);
 Pin_ShowInfo(&pin);
 return;
 }

 if (Str_EqualIgnoreCase(argv[0], "GET") || Str_EqualIgnoreCase(argv[0], "G") ||
 Str_EqualIgnoreCase(argv[0], "READ"))
 {
 Pin_ReadLevel(&pin);
 return;
 }

 if (Str_EqualIgnoreCase(argv[0], "TOGGLE") || Str_EqualIgnoreCase(argv[0], "T"))
 {
 if (Pin_IsProtected(&pin))
 {
 Uart_Error("该引脚受保护，不允许翻转（串口或SWD下载线）");
 return;
 }
 Pin_ToggleLevel(&pin);
 Pin_ShowInfo(&pin);
 return;
 }

 if (Str_EqualIgnoreCase(argv[0], "PIN") || Str_EqualIgnoreCase(argv[0], "P"))
 {
 Pin_ShowInfo(&pin);
 return;
 }

 Uart_Error("未知命令，敲 H 看帮助");
}

/*------------------------------------------------------------------
 * 小工具
 *----------------------------------------------------------------*/

static char Char_Upper(char c)
{
 if (c >= 'a' && c <= 'z')
 {
 return (char)(c - 'a' + 'A');
 }
 return c;
}

static bool Char_IsAlpha(char c)
{
 return ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) ? true : false;
}

/* 不区分大小写的字符串相等比较（自己写，省得依赖 strcasecmp） */
static bool Str_EqualIgnoreCase(const char *a, const char *b)
{
 if (a == NULL || b == NULL)
 {
 return false;
 }
 while (*a != '\0' && *b != '\0')
 {
 if (Char_Upper(*a) != Char_Upper(*b))
 {
 return false;
 }
 a++;
 b++;
 }
 return (*a == '\0' && *b == '\0') ? true : false;
}

/* 以空格切分单词，就地写 '\0' 分隔 */
static int Str_Split(char *text, char *argv[], int maxArg)
{
 int argc = 0;
 char *p = text;

 while (*p != '\0' && argc < maxArg)
 {
 while (*p == ' ' || *p == '\t')
 {
 p++;
 }
 if (*p == '\0')
 {
 break;
 }

 argv[argc] = p;
 argc++;

 while (*p != '\0' && *p != ' ' && *p != '\t')
 {
 p++;
 }
 if (*p != '\0')
 {
 *p = '\0';
 p++;
 }
 }

 return argc;
}

/**
 * @brief 端口字母 -> 端口基地址
 * @note 用 #if 保护，这样换成小容量芯片(没有E/F/G)也能编译
 */
static GPIO_TypeDef *Port_FromLetter(char letter)
{
 switch (Char_Upper(letter))
 {
 case 'A': return GPIOA;
 case 'B': return GPIOB;
 case 'C': return GPIOC;
#if APM32_HAS_GPIOD
 case 'D': return GPIOD;
#endif
#if APM32_HAS_GPIOE
 case 'E': return GPIOE;
#endif
#if APM32_HAS_GPIOF
 case 'F': return GPIOF;
#endif
#if APM32_HAS_GPIOG
 case 'G': return GPIOG;
#endif
 default: return NULL;
 }
}

/**
 * @brief 解析 "PB5" / "pb5" / "B5" 这样的引脚名
 * @retval true 解析成功，pin 里填好端口、引脚号、掩码
 * @note 引脚名有两种等价写法：
 * "PB5" —— 前面多一个 P 前缀（大家习惯这么写）
 * "B5" —— 直接端口字母 + 数字
 * 端口字母里没有 P，所以看到 "P" 后面还跟着字母，
 * 就说明第一个 P 是前缀，跳过它就好。
 */
static bool Pin_Parse(const char *text, PinRef *pin)
{
 if (text == NULL || pin == NULL)
 {
 return false;
 }
 if (!Char_IsAlpha(text[0]))
 {
 return false;
 }

 /* 判断前面有没有多余的 P 前缀 */
 uint8_t idx = 0;
 if (Char_Upper(text[0]) == 'P' && Char_IsAlpha(text[1]))
 {
 idx = 1; /* 跳过 "P"，端口字母在 text[1] */
 }

 if (!Char_IsAlpha(text[idx]))
 {
 return false;
 }

 GPIO_TypeDef *port = Port_FromLetter(text[idx]);
 if (port == NULL)
 {
 return false; /* 端口不存在 */
 }

 /* 端口字母后面必须紧跟十进制引脚号 */
 uint8_t num = 0;
 uint8_t i = (uint8_t)(idx + 1U);
 uint8_t digits = 0;

 while (text[i] >= '0' && text[i] <= '9')
 {
 num = (uint8_t)(num * 10U + (uint8_t)(text[i] - '0'));
 i++;
 digits++;
 if (num > 15U)
 {
 return false; /* 引脚号最大 15 */
 }
 }

 if (digits == 0 || text[i] != '\0')
 {
 return false; /* 没有数字，或数字后面还有怪字符 */
 }

 pin->port = port;
 pin->num = num;
 pin->mask = (uint16_t)(1U << num);
 pin->letter = Char_Upper(text[idx]);
 return true;
}

/**
 * @brief 判断一个词是不是合法的模式名
 * @note 给"简写命令"用：看到 "PB5 OUT" 就知道你其实想执行 MODE
 */
static bool Pin_IsModeName(const char *text)
{
 static const char *const names[] = {
 "OUT", "PP", "OUT_OD", "OD", "OPEN",
 "IN", "IN_FLOAT", "IN_PU", "UP", "PULLUP",
 "IN_PD", "DOWN", "PULLDOWN", "ANALOG", "ANA", "A"
 };

 for (uint8_t i = 0; i < (uint8_t)(sizeof(names) / sizeof(names[0])); i++)
 {
 if (Str_EqualIgnoreCase(text, names[i]))
 {
 return true;
 }
 }
 return false;
}

/**
 * @brief 解析电平参数
 * @retval 1 高电平 / 0 低电平 / -1 无法识别
 */
static int Pin_ParseLevel(const char *text)
{
 if (Str_EqualIgnoreCase(text, "1") || Str_EqualIgnoreCase(text, "HIGH") ||
 Str_EqualIgnoreCase(text, "ON"))
 {
 return 1;
 }
 if (Str_EqualIgnoreCase(text, "0") || Str_EqualIgnoreCase(text, "LOW") ||
 Str_EqualIgnoreCase(text, "OFF"))
 {
 return 0;
 }
 return -1;
}

/**
 * @brief 关键引脚保护表
 * @note PA9/PA10 是命令台自己的 USART1；PA13~PA15 是 SWD/JTAG 下载口。
 * 把它们改成普通输出后，你既看不到回显，也下载不进新程序。
 */
static bool Pin_IsProtected(const PinRef *pin)
{
 if (pin->letter == 'A')
 {
 if (pin->num == 9U || pin->num == 10U)
 {
 return true;
 }
 if (pin->num >= 13U && pin->num <= 15U)
 {
 return true;
 }
 }
 return false;
}

/**
 * @brief 把 (MODE, CNF) 4 位翻译成人话
 * @param mode MODEy[1:0]
 * @param cnf CNFy[1:0]
 * @param odrBit 该引脚 ODR 位（只有输入+上下拉时才有意义）
 */
static const char *Pin_ModeText(uint32_t mode, uint32_t cnf, uint8_t odrBit)
{
 if (mode == 0U)
 {
 /* MODE=00 都是“输入”，区别只在 CNF */
 switch (cnf)
 {
 case 0U: return "浮空输入";
 case 1U: return "模拟输入";
 case 2U: return (odrBit != 0U) ? "上拉输入" : "下拉输入";
 default: return "输入(保留配置)";
 }
 }

 /* MODE!=00 都是“输出”，MODE 数值表示最大翻转速度 */
 switch (cnf)
 {
 case 0U: return "推挽输出";
 case 1U: return "开漏输出";
 case 2U: return "复用推挽输出";
 default: return "复用开漏输出";
 }
}

/* 输出一屏该引脚的配置，全部从寄存器读回来，不靠记忆 */
static void Pin_ShowInfo(const PinRef *pin)
{
 /* Pin0~7 查 CRL，Pin8~15 查 CRH；每个引脚占 4 位 */
 uint32_t cr = (pin->num < 8U) ? pin->port->CRL : pin->port->CRH;
 uint32_t shift = (uint32_t)(pin->num & 7U) * 4U;
 uint32_t mode = (cr >> shift) & 0x3U;
 uint32_t cnf = (cr >> (shift + 2U)) & 0x3U;
 uint8_t odr = (uint8_t)((pin->port->ODR & pin->mask) ? 1U : 0U);
 uint8_t idr = (uint8_t)((pin->port->IDR & pin->mask) ? 1U : 0U);

 Serial1.print("P");
 Serial1.print(pin->letter);
 Uart_WriteUint(pin->num);
 Serial1.print(" : ");
 Serial1.print(Pin_ModeText(mode, cnf, odr));

 Serial1.print(" | IDR(引脚真实电平)=");
 Uart_WriteUint(idr);
 Serial1.print(" ODR(输出寄存器)=");
 Uart_WriteUint(odr);

 Serial1.print(" | ");
 Serial1.print((pin->num < 8U) ? "CRL" : "CRH");
 Serial1.print("[");
 Uart_WriteUint(shift + 3U);
 Serial1.print(":");
 Uart_WriteUint(shift);
 Serial1.print("]=0x");
 /* 拼回寄存器里的 4 位原值：高两位是 CNF，低两位是 MODE，
 * 也就是你在手册上看到的 [CNF1 CNF0 MODE1 MODE0] 顺序 */
 Uart_WriteHex((cnf << 2U) | mode, 1);

 if (Pin_IsProtected(pin))
 {
 Serial1.print(" <受保护>");
 }
 Serial1.println();
}

/**
 * @brief 设置引脚模式 —— 整个“自检台”最核心的一段
 * @retval true 成功
 */
static bool Pin_ApplyMode(const PinRef *pin, const char *modeName)
{
 GPIO_InitTypeDef gi;

 /* ① 先选择要往结构体里填什么。
 * 结构体清零很重要：没填的字段会变成随机值。 */
 memset(&gi, 0, sizeof(gi));
 gi.Pin = pin->mask;

 if (Str_EqualIgnoreCase(modeName, "OUT") || Str_EqualIgnoreCase(modeName, "PP"))
 {
 gi.Mode = GPIO_MODE_OUTPUT_PP; /* CNF=00, MODE=11 -> 推挽 50MHz */
 gi.Speed = GPIO_SPEED_FREQ_HIGH;
 gi.Pull = GPIO_NOPULL;
 }
 else if (Str_EqualIgnoreCase(modeName, "OUT_OD") || Str_EqualIgnoreCase(modeName, "OD") ||
 Str_EqualIgnoreCase(modeName, "OPEN"))
 {
 gi.Mode = GPIO_MODE_OUTPUT_OD; /* CNF=01, MODE=11 -> 开漏 50MHz */
 gi.Speed = GPIO_SPEED_FREQ_HIGH;
 gi.Pull = GPIO_NOPULL;
 }
 else if (Str_EqualIgnoreCase(modeName, "IN") || Str_EqualIgnoreCase(modeName, "IN_FLOAT"))
 {
 gi.Mode = GPIO_MODE_INPUT; /* CNF=00, MODE=00 -> 浮空输入 */
 gi.Pull = GPIO_NOPULL;
 gi.Speed = GPIO_SPEED_FREQ_LOW;
 }
 else if (Str_EqualIgnoreCase(modeName, "IN_PU") || Str_EqualIgnoreCase(modeName, "UP") ||
 Str_EqualIgnoreCase(modeName, "PULLUP"))
 {
 gi.Mode = GPIO_MODE_INPUT; /* CNF=10, MODE=00 + ODR=1 -> 上拉 */
 gi.Pull = GPIO_PULLUP;
 gi.Speed = GPIO_SPEED_FREQ_LOW;
 }
 else if (Str_EqualIgnoreCase(modeName, "IN_PD") || Str_EqualIgnoreCase(modeName, "DOWN") ||
 Str_EqualIgnoreCase(modeName, "PULLDOWN"))
 {
 gi.Mode = GPIO_MODE_INPUT; /* CNF=10, MODE=00 + ODR=0 -> 下拉 */
 gi.Pull = GPIO_PULLDOWN;
 gi.Speed = GPIO_SPEED_FREQ_LOW;
 }
 else if (Str_EqualIgnoreCase(modeName, "ANALOG") || Str_EqualIgnoreCase(modeName, "ANA") ||
 Str_EqualIgnoreCase(modeName, "A"))
 {
 gi.Mode = GPIO_MODE_ANALOG; /* CNF=01, MODE=00 -> 模拟通道 */
 gi.Pull = GPIO_NOPULL; /* 模拟口绝不能挂上下拉，会影响采样 */
 gi.Speed = GPIO_SPEED_FREQ_LOW;
 }
 else
 {
 Uart_Error("未知模式，可用: OUT/OUT_OD/IN/IN_PU/IN_PD/ANALOG");
 return false;
 }

 /* ② 必须先开端口时钟！
 * 寄存器写入需要时钟，没开时钟的端口写进去是不生效的。
 * GPIO_EnablePortClock() 是工程自带的工具函数，A~G 都覆盖了。 */
 GPIO_EnablePortClock(pin->port);

 /* ③ 真正写 CRL / CRH。HAL_GPIO_Init 内部做的事就是：
 * 按引脚号算出 CRL 还是 CRH、算出 4 位偏移，然后用掩码改写那 4 位，
 * 不碰同一寄存器里其它引脚。 */
 HAL_GPIO_Init(pin->port, &gi);

 return true;
}

/**
 * @brief 写引脚电平
 * @note HAL_GPIO_WritePin 内部：置高 -> 写 BSRR 的低 16 位；
 * 置低 -> 写 BRR。都是“只写指定的那一位”，不会踩到别的引脚。
 * 另外注意一个重要现象：
 * 输出模式下，这一句决定引脚电平；
 * 输入模式下，这一句决定内部是上拉(1)还是下拉(0)。
 */
static void Pin_SetLevel(const PinRef *pin, uint8_t level)
{
 GPIO_EnablePortClock(pin->port);
 HAL_GPIO_WritePin(pin->port, pin->mask,
 (level != 0U) ? GPIO_PIN_SET : GPIO_PIN_RESET);
}

/**
 * @brief 读引脚真实电平
 * @note 读的是 IDR —— 引脚上真正的电压。
 * 所以：输出模式下如果外部把它拉低，ODR 是 1 但 IDR 会是 0，
 * 这个差值正好能帮你判断外部电路有没有问题。
 */
static void Pin_ReadLevel(const PinRef *pin)
{
 GPIO_PinState st = HAL_GPIO_ReadPin(pin->port, pin->mask);

 Serial1.print("P");
 Serial1.print(pin->letter);
 Uart_WriteUint(pin->num);
 Serial1.print(" IDR = ");
 Uart_WriteUint((st == GPIO_PIN_SET) ? 1U : 0U);
 Serial1.print((st == GPIO_PIN_SET) ? " (高电平)" : " (低电平)");
 Serial1.println();
}

/**
 * @brief 翻转输出电平
 * @note HAL_GPIO_TogglePin 先读 ODR 那一位，再决定写 BSRR 还是 BRR。
 * 所以它只对“输出模式”有意义：输入模式下 ODR 只是上下拉选择位。
 */
static void Pin_ToggleLevel(const PinRef *pin)
{
 /* 先判断当前到底是不是输出模式，避免你以为翻转了其实没效果 */
 uint32_t cr = (pin->num < 8U) ? pin->port->CRL : pin->port->CRH;
 uint32_t shift = (uint32_t)(pin->num & 7U) * 4U;
 uint32_t mode = (cr >> shift) & 0x3U;

 if (mode == 0U)
 {
 Uart_Error("当前是输入模式，翻转没有意义（先 M 设成 OUT）");
 return;
 }

 GPIO_EnablePortClock(pin->port);
 HAL_GPIO_TogglePin(pin->port, pin->mask);

 /* 提示用的是“复用”模式的话，外设才控制引脚 */
 uint32_t cnf = (cr >> (shift + 2U)) & 0x3U;
 if (cnf >= 2U)
 {
 Serial1.println("提示: 该引脚是复用功能，电平由外设(USART/TIM等)决定，翻转可能无效");
 }
}

/**
 * @brief 打印一个端口的 4 个关键寄存器原始值
 * @note 看一眼 CRL/CRH 就能确认“配置到底写进去了没有”，
 * 这是排查 GPIO 问题最直接的手段。
 */
static void Port_Dump(char letter)
{
 GPIO_TypeDef *port = Port_FromLetter(letter);
 if (port == NULL)
 {
 Uart_Error("端口不存在，可用 A~G");
 return;
 }

 GPIO_EnablePortClock(port);

 Serial1.print("GPIO");
 Serial1.print(Char_Upper(letter));
 Serial1.println(" 寄存器快照:");

 Serial1.print(" CRL (Pin 0~7 模式) = 0x");
 Uart_WriteHex(port->CRL, 8);
 Serial1.println();

 Serial1.print(" CRH (Pin 8~15 模式) = 0x");
 Uart_WriteHex(port->CRH, 8);
 Serial1.println();

 Serial1.print(" IDR (引脚真实电平) = 0x");
 Uart_WriteHex(port->IDR, 4);
 Serial1.println();

 Serial1.print(" ODR (输出寄存器) = 0x");
 Uart_WriteHex(port->ODR, 4);
 Serial1.println();
}

/**
 * @brief 列出 A~G 全部引脚的“模式字符 + 电平”
 * @note 模式字符含义见 HELP：- 浮空 / U 上拉 / D 下拉 / A 模拟
 * P 推挽 / O 开漏 / F 复用
 */
static void List_All(void)
{
 Serial1.println("模式:- 浮空 U 上拉 D 下拉 A 模拟 P 推挽 O 开漏 F 复用");

 for (char letter = 'A'; letter <= 'G'; letter++)
 {
 GPIO_TypeDef *port = Port_FromLetter(letter);
 if (port == NULL)
 {
 continue; /* 该型号没有这个端口 */
 }

 GPIO_EnablePortClock(port);

 Serial1.print("P");
 Serial1.print(letter);
 Serial1.print(" ");

 for (uint8_t num = 0; num < 16U; num++)
 {
 uint32_t cr = (num < 8U) ? port->CRL : port->CRH;
 uint32_t shift = (uint32_t)(num & 7U) * 4U;
 uint32_t mode = (cr >> shift) & 0x3U;
 uint32_t cnf = (cr >> (shift + 2U)) & 0x3U;
 uint16_t mask = (uint16_t)(1U << num);
 char mc;

 if (mode == 0U)
 {
 if (cnf == 0U)
 {
 mc = '-';
 }
 else if (cnf == 1U)
 {
 mc = 'A';
 }
 else if (cnf == 2U)
 {
 mc = ((port->ODR & mask) != 0U) ? 'U' : 'D';
 }
 else
 {
 mc = '?';
 }
 }
 else if (cnf == 0U)
 {
 mc = 'P';
 }
 else if (cnf == 1U)
 {
 mc = 'O';
 }
 else
 {
 mc = 'F';
 }

 Serial1.print(mc);
 Serial1.print(((port->IDR & mask) != 0U) ? '1' : '0');
 Serial1.print(" ");
 }

 Serial1.println();
 }
}

/*------------------------------------------------------------------
 * 打印辅助
 *----------------------------------------------------------------*/

static void Uart_WriteUint(uint32_t value)
{
 char buf[11]; /* 32 位最大 4294967295，10 位 + '\0' */
 uint8_t i = 10U;

 buf[i] = '\0';
 if (value == 0U)
 {
 buf[--i] = '0';
 }
 while (value > 0U && i > 0U)
 {
 buf[--i] = (char)('0' + (value % 10U));
 value /= 10U;
 }

 Serial1.print(&buf[i]);
}

static void Uart_WriteHex(uint32_t value, uint8_t digits)
{
 char buf[9]; /* 最多 8 位十六进制 + '\0' */

 if (digits == 0U)
 {
 digits = 1U;
 }
 if (digits > 8U)
 {
 digits = 8U;
 }
 buf[digits] = '\0';

 for (uint8_t i = 0; i < digits; i++)
 {
 uint8_t nib = (uint8_t)((value >> (4U * (digits - 1U - i))) & 0x0FU);
 buf[i] = (nib < 10U) ? (char)('0' + nib) : (char)('A' + nib - 10U);
 }

 Serial1.print(buf);
}

static void Uart_Error(const char *msg)
{
 Serial1.print("ERR: ");
 Serial1.println(msg);
} 

## 4.7.5 提问方法小结 
 把上面的过程压缩一下，用工具生成这一段程序可以归纳成六个阶段，见表4-10。前四个阶段决定代码能不能用，第五阶段决定问题能不能发现，第六阶段决定下一次能不能更快。 
 表4-10 AI Coding 提问方法小结 
 阶段 
 人要做的事 
 本例对应内容 
 
 准备 
 确认主控、下载口、命令台串口、可用引脚 
 APM32F103、USART1 PA9/PA10、PA0~PG15 
 
 提问 
 一次写全串口、引脚写法、操作种类、验证手段、交付 
 图3-17 的首次提问 
 
 回答反问 
 按板上事实选，不信默认项 
 串口选 USART1；保护 SWD 与串口脚 
 
 核对代码 
 检查时钟使能、只改 4 位、保护名单、注释 
 见下段四点 
 
 记录问题 
 把现象写具体再问下一次 

 最后说明两点。第一，工具生成的代码仍然要人核对，重点看四处： 有没有先开对应端口的时钟 、 改模式时是不是只改目标的 4 位而不是整组重写 、 保护名单里有没有 SWD 与命令台串口脚 、 关键行有没有注释说明"为什么" 。前三处错了，程序能编译、能下载，但要么不生效，要么把自己锁死。第二，提问时如实写出自己的判断，包括拿不准的地方——本例故意没写串口和保护范围，工具用两次反问就把它挑了出来，比自己事后翻代码省时间。 

### 示例二 

 提问原文 
 
 表4-11 实验类提问要交代的四件事 
 要素 
 本例中的写法 
 省略后的后果 
 
 对比对象 
 主循环轮询 vs EXTI 中断 
 只说"做个按键实验"，工具不知道在比什么 
 
 触发源 
 用 key 触发，快速连按 
 引脚和按法不明，两边统计的不是同一个信号 
 
 输出形式 
 串口同时打印两个数字 
 只打一个数，没有对比就没有结论 
 
 交付要求 
 帮我写好注释 
 拿到能跑的代码，但不知道每行为什么这么写 
 
 注意这里没有写"引脚接在哪""按多少次""怎么清零"——这些是工具可以替你定的，定完在输出里告诉你。 真正不能省的是"对比对象"和"输出形式" ，因为它们是结论的骨架。 
 
 工具没有反问，但给了三条设计决定 
 这一次工具没有反问，直接给了设计。这时要做的不是照抄，而是 逐条核对这些决定的理由 ，它们决定了实验结论成不成立。 
 第一条：两条路必须盯同一根引脚、同一个信号。 
 轮询在主循环里读 KEY1（PE2）的电平找跳变，中断用 EXTI Line 2 的下降沿。两边统计的都是"按下次数"，语义严格一致。如果一边用 PE2、一边用 PE3，数字再好看也没有可比性——这是实验设计里最低的要求，也是最容易在抄代码时抄错的地方。 
 第二条：轮询这一路不能用 KEY.scan() 。 
 这一条最值钱。 scan() 内部带 delay(10) ，用它测出来的差距会变成"轮询因为有 10 ms 延时所以丢键"——那是 你自己埋进去的 ，不是轮询本身的毛病，结论就成了假的。真该对比的是 KEY.read() ：它只读一次 IDR 寄存器，零延时，才是干净的轮询样本。 
 KEY.read(); /* 只读一次 IDR，零延时 —— 这才是干净的轮询样本 */
KEY.scan(); /* 内部带 delay(10) —— 测出来的是“延时导致的丢键” */ 
 第三条：丢键的真正机制是"采样窗口"。 
 轮询像每隔一段时间抬头看一眼。如果"按下 + 松开"整段都发生在两次抬头之间，这次按键就彻底消失。这是采样定理，不是代码写得差。中断靠硬件把边沿锁在 EXTI->PR 里，脉冲再短也丢不掉。 
 这一条也解释了为什么"把主循环写快"能改善轮询——不是代码变好了，是把抬头的间隔缩短了。 
 
 怎么把"丢键"现象做出来 
 程序里留了两个宏开关，改一下重新下载，就是一次对照实验，见表4-12。 
 表4-12 改宏做对照 
 设置 
 你该观察到 
 说明 
 
 LOOP_BUSY_MS = 0 、 DEBOUNCE_MS = 0 
 POLL ≈ IRQ，基本不漏 
 主循环十几微秒转一圈，采样窗口比按键短 
 
 LOOP_BUSY_MS = 50 
 采样周期涨到约 50000 μs，POLL 明显落后 
 主循环一慢，轮询直接崩，中断几乎不受影响 
 
 DEBOUNCE_MS = 30 
 间隔小于 30 ms 的连按被当成抖动吞掉，IRQ 反而变少 
 去抖窗口太大，中断也会丢键 
 
 第三种情况最值得体会： 中断不是永久的赢家。 它和轮询都会丢键，只是丢的原因相反——轮询是"没看见"，中断是"看见了，但自己主动丢掉"。这一句比"中断比轮询快"有用得多，因为真实项目里，去抖窗口设大了同样会丢按键。 
 yu 
 两个容易被忽略的设计 
 清零为什么走中断，不走轮询。 
 KEY2（PE3）按一下清零，它用的是中断。原因很实在：这个实验本身就要把主循环改慢到 50 ms，越慢轮询越按不动，而清零必须在慢循环下也能按得着。 这个小设计本身就是实验结论的一个应用 ——它说明"什么时候该用中断"不是背出来的，是被需求逼出来的。 
 中断入口不能自己再定义一遍。 
 APM32F1xx_KEY.h 里已经定义了 EXTI0/2/3/4_IRQHandler ，自己的文件里再写一个，链接时会报重复定义。正确做法是用驱动提供的入口，它在清 EXTI->PR 之后调用你注册的回调——你只需要写回调函数，不碰中断向量。 

 效果： 

 需要说明的一点 
 上面那些数字（POLL=7、IRQ=13、RAW=21）是按代码逻辑 推演的预期输出，不是实测 。真实的数取决于你按得多快、这颗按键抖得有多厉害，每个人按出来都不一样。 
 真正需要你确认的只有两件事： 
 上电能看到横幅 ——说明串口和固件都正常； 
 按住 KEY1 不放时，"键"那一栏变成"按下" ——说明按键引脚和板子对得上。 
 这两条成立之后，POLL 与 IRQ 差多少，才是这个实验真正要教的东西。如果按住时那一栏还显示"松开"，先别急着看计数，那是引脚或接线的问题，不是实验结论。 
 
 三个数字的含义 
 刷出来的每一行有四个字段，见表3-13。 
 表4-13 一行输出怎么读 
 字段 
 含义 
 这一行说明了什么 
 
 POLL 
 轮询看到的按下次数 
 快速连按十次只看到 7，漏了 3 次 
 
 IRQ 
 中断记录的有效按下次数 
 可能比 10 多，因为机械抖动被算进去了 
 
 RAW 
 硬件数到的原始下降沿 
 比 IRQ 大，差值就是抖动贡献的边沿数 
 
 采样周期 
 主循环转一圈的时间 
 这是轮询"反应速度"的上限 
 
 第一次看到 IRQ 比实际按的次数还多，会以为程序写错了。其实不是：机械按键闭合瞬间会上下来回抖几次，每个下降沿都是硬件眼里的一次"按下"。所以在 DEBOUNCE_MS = 0 时， RAW 和 IRQ 只差软件去抖这一层，两个数一比， 抖动到底贡献了多少次中断就一目了然 。工具专门加 RAW 这个字段，就是为了让人看见这件事，而不是把它藏起来。 
 人手的点击速度太慢，时钟几乎无法察觉区别，只有当程序变得很复杂时，轮询的拖累效果才会明显。 

#### 生成代码及注释（点击左边箭头展开或收起） 
 //============================================================
// EXTI 中断 vs 主循环轮询 —— 反应速度 / 丢键对比实验
// APM32F103ZE + Serial1(PA9/PA10) 115200 8N1
//------------------------------------------------------------
// 【实验要回答的问题】
// 快速连按按键时，为什么"中断计数"能跟上、"轮询计数"会漏？
//
// 【实验设计：必须让两条路盯同一根引脚、同一个信号】
// 用板载 KEY1（PE2，上拉输入，按下为低电平）：
// 路径A 轮询：主循环里反复读 PE2 电平，软件自己找"松开->按下"的跳变
// 路径B 中断：EXTI Line 2 下降沿触发，硬件锁存边沿，进中断就 +1
// 两条路统计的都是"按下次数"，语义严格一致，数字才有可比性。
//
// 【为什么不用 KEY.scan() 做轮询？】
// 因为 KEY.scan() 内部有 delay(10) 做去抖。若用它，对比就变成了
// "卡住10ms的扫描 vs 中断"，你能看到的只是"延时导致的丢键"，
// 而不是"轮询这种方式本身"的问题。所以这里用 KEY.read()：
// 它是直接读 IDR 寄存器、没有任何延时，才是干净的轮询样本。
// （这个坑很容易踩，直接用 scan() 得出的结论是假的。）
//
// 【丢键的真正机制：采样窗口】
// 轮询就像每隔一段时间抬头看一眼按键。如果"按下+松开"整段过程
// 都发生在你两次抬头之间，那这次按键你就彻底看不见 —— 这是采样定理。
// 中断则不同：边沿一到，硬件立刻把标志位锁住（EXTI->PR），
// 哪怕脉冲只有几百纳秒也不会丢，CPU 晚点再处理也来得及。
//
// 【代价：中断不是免费的，它会"多收"】
// 机械按键闭合瞬间会抖动（几 ms 内反复通断），每个下降沿都是一次中断。
// 所以你会发现：中断计数常常大于你实际按的次数，而轮询反而"看起来准"。
// 这不是轮询更好，而是轮询低频采样恰好把抖动也一起漏掉了。
// 用下面的 DEBOUNCE_MS 打开中断内去抖，就能看到另一个权衡：
// 去抖窗口设太大，快速连按会被当成抖动吞掉 —— 中断也会"丢键"。
//
// 【怎么亲手做这个实验】
// 1. 先保持 LOOP_BUSY_MS = 0，快速连按 KEY1 十次，记下两列数字。
// 2. 把 LOOP_BUSY_MS 改成 50（主循环每圈故意忙等 50ms），重新下载，
// 再快速连按十次。观察 POLL 是否明显掉下去，而 IRQ 几乎不变。
// 3. 把 DEBOUNCE_MS 改成 30，再快速连按，观察 IRQ 是否被"吞"掉一部分。
// 4. KEY2 按一下 = 清零，重新开始一轮（用中断实现，所以循环再慢也能清零）。
//
// 【接线】
// 只需 USB-TTL 接 PA9(TX)/PA10(RX) 看串口，按键用板载 KEY1/KEY2，无需额外接线。
//============================================================

//====================== 宏定义 ======================//

#define REPORT_PERIOD_MS 200 /* 每 200ms 打印一次累计统计 */
#define LOOP_BUSY_MS 0 /* ★开关1：主循环每圈人为忙等的毫秒数
 * 0 = 纯轮询最快的情况（对轮询公平）
 * 50 = 模拟"主循环里还有别的事要做"
 * 100 = 极慢主循环，丢键会非常明显 */
#define DEBOUNCE_MS 0 /* ★开关2：中断回调里的最小间隔窗口
 * 0 = 不去抖，每个下降沿都算（会多收抖动）
 * 5~20 = 常见机械按键去抖窗口
 * >100 = 会开始吞掉真实快速连按 */

//====================== 头文件 ======================//

#include <APM32F103xx.h> /* 统一入口：HAL + wiring + pins_arduino */
#include "HardwareSerial.h" /* Serial1 */
#include "APM32F1xx_KEY.h" /* KEY 对象 + KEY1/KEY2 引脚定义 + EXTI 入口 */
#include <stdint.h> /* uint8_t / uint32_t */

//====================== 全局变量 ====================//

/* ---------------- 两个主角计数器 ---------------- */

/* 中断路径：由 EXTI 回调递增。
 * 必须 volatile：它的值会在中断里被改，主循环读它时不能被编译器优化成
 * "寄存器缓存"，否则你会永远打印出初值 0。 */
static volatile uint32_t g_irqCount = 0;

/* 轮询路径：由主循环里的边沿检测递增 */
static volatile uint32_t g_pollCount = 0;

/* 原始边沿数：中断里不做任何过滤就 +1，用来和"去抖后"的中断计数对比，
 * 让你看清抖动到底贡献了多少次中断 */
static volatile uint32_t g_irqRawCount = 0;

/* 上一次中断的时刻，用于 DEBOUNCE_MS 去抖窗口判断 */
static volatile uint32_t g_irqLastMs = 0;

/* ---------------- 轮询用的状态 ---------------- */

/* 轮询记得的"上次按键状态"：1=按下，0=松开。
 * 只在主循环里访问，所以不需要 volatile。
 * 这个变量就是软件在模拟硬件的行为 —— 硬件用 EXTI->PR 记住"有边沿来过"，
 * 软件只能自己记住"上次看到的是几"。 */
static uint8_t g_lastPressed = 0;

/* 自上次清零以来主循环跑了多少圈 —— 用来反推轮询的采样周期 */
static volatile uint32_t g_sampleCount = 0;

/* 清零请求：由 KEY2 中断置位，主循环执行清零。
 * 为什么用中断而不是在主循环里轮询 KEY2？
 * 因为主循环越慢，轮询 KEY2 越按不动 —— 你正需要"慢循环下也能清零"，
 * 所以清零键必须走中断。这本身就是本实验结论的一个应用。 */
static volatile uint8_t g_clearRequest = 0;

/* 打印节拍 */
static uint32_t g_reportMs = 0;

//====================== 函数声明 ====================//

static void Report_Init(void);
static void Loop_PollKey(void);
static void Report_HandleClear(void);
static void Report_MaybePrint(void);
static uint32_t Report_LoopUs(uint32_t elapsedMs);

/* 中断回调：由 KEY.attachInterrupt() 注册，运行在 EXTI 中断上下文 */
static void OnKey1Edge(void);
static void OnClearKeyEdge(void);

//====================== 主程序 ======================//

int main(void)
{
 Report_Init();

 Serial1.println();
 Serial1.println("================================================");
 Serial1.println(" EXTI 中断 vs 主循环轮询：快速连按丢不丢键");
 Serial1.println(" KEY1(PE2) = 信号源 KEY2(PE3) = 清零");
 Serial1.println("================================================");
 Serial1.print (" 当前设置: LOOP_BUSY_MS=");
 Serial1.print ((unsigned long)LOOP_BUSY_MS);
 Serial1.print (" DEBOUNCE_MS=");
 Serial1.println((unsigned long)DEBOUNCE_MS);
 Serial1.println(" 快速连按 KEY1 十次，看 POLL 与 IRQ 的差距");
 Serial1.println();

 g_reportMs = millis();

 while (1)
 {
 /* ---------- 路径A：主循环轮询 ---------- */
 Loop_PollKey(); /* ① 读电平、找边沿、计数 */

 /* ---------- 故意拖慢主循环（实验开关1） ---------- */
#if LOOP_BUSY_MS > 0
 delay(LOOP_BUSY_MS); /* 模拟"主循环里还有液晶刷新/传感器等待等业务" */
#endif

 /* ---------- 清零与打印 ---------- */
 Report_HandleClear();
 Report_MaybePrint();
 }

 return 0;
}

//====================== 函数实现 ====================//

/**
 * @brief 初始化：系统时钟、命令台串口、按键输入、EXTI 中断
 */
static void Report_Init(void)
{
 APM32F103xx_init(); /* SysTick 1ms + SysTick_Handler 里喂 HAL_IncTick() */

 Serial1.begin(115200); /* 命令台/观察窗口：USART1 PA9/PA10 */

 /* begin() 把 4 个按键配成输入（KEY1/2/3 上拉，WK_UP 下拉）并开 GPIO 时钟。
 * 这一步对轮询路径是必需的：KEY.read() 是直接读 IDR，
 * 若引脚没配成输入，读到的电平毫无意义。 */
 KEY.begin();

 /* attachInterrupt() 会自动完成三件事，你不需要手写任何寄存器：
 * 1) 把 PE2 配成上拉输入（与按键有效电平匹配）
 * 2) 配置 EXTI Line 2 = 下降沿触发，并打开 EXTI->IMR 中断屏蔽
 * 3) 设置 NVIC 优先级 2 并使能 EXTI2_IRQn
 * 中断服务函数 EXTI2_IRQHandler 已经在 APM32F1xx_KEY.h 里写好了，
 * 它清除 EXTI->PR 挂起标志后调用我们注册的回调。
 * 所以本文件不需要、也不应该再定义 EXTI2_IRQHandler（会重复定义）。 */
 KEY.attachInterrupt(KEY1, OnKey1Edge);

 /* KEY2 用作清零键，同样走中断（Line 3 -> EXTI3_IRQn） */
 KEY.attachInterrupt(KEY2, OnClearKeyEdge);

 /* 轮询状态与按键实际状态对齐，避免上电第一圈误判出一次"按下" */
 g_lastPressed = KEY.read(KEY1) ? 1U : 0U;
}

/**
 * @brief 路径A：主循环轮询按键（软件边沿检测）
 * @note 这条路的全部"反应速度"就取决于主循环多久转一圈。
 * 函数本身只要几百纳秒，慢的不是它，是它被调用的间隔。
 */
static void Loop_PollKey(void)
{
 /* KEY.read(KEY1) 返回 true 表示"按下"：
 * PE2 接上拉、按键接地，按下时引脚被拉低；
 * read() 内部已经把这个低电平翻译成了 true，所以 true 就是按下。
 * 它内部只做了一件事：读 GPIOE->IDR 的第 2 位。没有任何延时。 */
 uint8_t pressed = KEY.read(KEY1) ? 1U : 0U;

 /* 软件边沿检测：只有"上次松开、这次按下"才算一次按键。
 * 等价于硬件 EXTI 在找的那个下降沿。
 * 关键点：这个判断要求"松开"和"按下"这两个状态
 * 至少各被采样到一次，否则整次按键就消失得无影无踪。 */
 if (pressed != g_lastPressed)
 {
 if (pressed == 1U)
 {
 g_pollCount++; /* 松开 -> 按下，记一次 */
 }
 g_lastPressed = pressed; /* 记住新状态，供下一圈比较 */
 }

 g_sampleCount++; /* 记录采样次数，用来算采样周期 */
}

/**
 * @brief 中断路径的回调：KEY1 每次下降沿都会进来一次
 * @note 中断上下文！这里绝对不要 delay()/Serial.print()/长循环。
 * 只做计数和去抖判断，把耗时的事留给主循环。
 */
static void OnKey1Edge(void)
{
 /* ① 先无条件记一笔原始边沿数。
 * 这个数字等于硬件真真切切数到的下降沿个数，
 * 包含按键抖动带来的额外边沿 —— 后面的对比就靠它。 */
 g_irqRawCount++;

#if DEBOUNCE_MS > 0
 /* ② 可选去抖：距离上次中断不到 DEBOUNCE_MS 就认为还在抖，忽略。
 * millis() 读的是 SysTick 维护的 1ms 计数，是 volatile 变量，
 * 在中断里读是安全的（32 位读取在 Cortex-M3 上是单条指令，不会被撕裂）。 */
 {
 uint32_t now = millis();
 if ((now - g_irqLastMs) < (uint32_t)DEBOUNCE_MS)
 {
 return; /* 判定为抖动，不计数 */
 }
 g_irqLastMs = now;
 }
#endif

 /* ③ 通过去抖（或没开去抖）后，正式记一次有效按下 */
 g_irqCount++;
}

/**
 * @brief 清零键（KEY2）的中断回调
 * @note 只置一个标志位，真正的清零动作放在主循环做。
 * 这是"中断里只做最少的事"的标准写法。
 */
static void OnClearKeyEdge(void)
{
 g_clearRequest = 1;
}

/**
 * @brief 执行清零（在主循环里做，避免与中断里的计数竞争）
 */
static void Report_HandleClear(void)
{
 if (g_clearRequest == 0)
 {
 return;
 }
 g_clearRequest = 0;

 /* 清零 5 个与中断共享的变量时短暂关中断，
 * 保证不会出现"清了一半、中断插进来改了一个"的不一致。
 * 这几条语句只占用几十个时钟周期，对按键实验没有影响。 */
 __disable_irq();
 g_irqCount = 0;
 g_pollCount = 0;
 g_irqRawCount = 0;
 g_sampleCount = 0;
 __enable_irq();

 /* 轮询状态重新对齐，避免清零瞬间被误记一次边沿 */
 g_lastPressed = KEY.read(KEY1) ? 1U : 0U;
 g_reportMs = millis();

 Serial1.println("--> 已清零，重新开始对比");
}

/**
 * @brief 算一下主循环一圈大概多少微秒（= 轮询的采样周期）
 * @param elapsedMs 本轮统计经过的毫秒数
 * @note 这个数字是理解丢键现象的钥匙：
 * 采样周期越接近甚至超过"按键按下时长"，轮询就越容易整次漏掉。
 */
static uint32_t Report_LoopUs(uint32_t elapsedMs)
{
 uint32_t samples;

 /* 读一次就够：32 位变量在 Cortex-M3 上是原子读取，不会读到半个值 */
 samples = g_sampleCount;

 if (samples == 0U)
 {
 return 0U; /* 正常不会发生，防除零 */
 }

 return (elapsedMs * 1000U) / samples;
}

/**
 * @brief 到点就打印一行统计
 */
static void Report_MaybePrint(void)
{
 uint32_t now = millis();
 uint32_t elapsed = now - g_reportMs;

 if (elapsed < (uint32_t)REPORT_PERIOD_MS)
 {
 return;
 }
 g_reportMs = now;

 /* 顺序很重要：先算采样周期（用到 g_sampleCount），再清零样本数 */
 uint32_t loopUs = Report_LoopUs(elapsed);
 g_sampleCount = 0;

 /* 读三个 volatile 计数器。它们的值可能在你读第一条和读第三条之间
 * 被中断改掉，所以三个数字不是"同一瞬间"的快照。
 * 这里故意不去关中断：一旦关中断就可能漏掉真实边沿，
 * 那才是对实验本身的破坏。对观察趋势来说这点误差无关紧要。 */
 uint32_t irq = g_irqCount;
 uint32_t poll = g_pollCount;
 uint32_t raw = g_irqRawCount;

 Serial1.print("POLL=");
 Serial1.print((unsigned long)poll);
 Serial1.print(" IRQ=");
 Serial1.print((unsigned long)irq);
 Serial1.print(" RAW=");
 Serial1.print((unsigned long)raw);
 Serial1.print(" 采样周期=");
 Serial1.print((unsigned long)loopUs);
 Serial1.print("us 键=");
 Serial1.println(KEY.read(KEY1) ? "按下" : "松开");
} 
 每次ai生成的代码不同，有什么不懂的直接向它提问即可。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第3章 寄存器与内存映射IO 
 下一篇 第5章 串口通信
