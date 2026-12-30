# 第9章 PWM - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F11-%E7%AC%AC9%E7%AB%A0-PWM

文档 

# 第9章 PWM

 更新于 2026-12-11 · 文档路径 apm32f103/05-APM32F103编程手册/11-第9章-PWM

## APM32F103的定时器PWM模块 

## 本章导学 
 PWM（Pulse Width Modulation，脉冲宽度调制）是嵌入式系统控制功率输出最基本的手段。本章首先建立PWM的时间参数概念，明确周期、频率与占空比的定义及其相互关系；随后阐述定时器时基单元与比较单元如何共同产生PWM波形，以及APM32F103各定时器在通道数、互补输出与刹车功能上的差异；最后以七个图形化范例由简入深地完成从单路输出、变频发声、输入测量到DMA自动更新与互补保护的实践，并打开积木背后那套库函数，说明频率、占空比、死区三个参数如何换算成寄存器里的数值。 
 本章的内容组织遵循“先建立概念、再动手实践、最后看背后的代码”的顺序。全章只走一条线：积木做了什么、它调的是哪几个函数、这些参数最后变成寄存器里的什么数。读者不必会写寄存器，但走完这条线，看到波形不对时能说出问题在哪一层。最后还会用 HAL 库把同一件事再走一遍——那是 AI 默认会给出的写法，作为对照。 

## 9.1 PWM概述 

### 9.1.1 什么是PWM 
 PWM是周期性高低电平的序列。引脚在一个固定周期内先保持高电平、再保持低电平，循环往复。改变一个周期内高电平所占的时间比例，负载所获得的平均功率随之改变，这就是PWM控制功率的基本原理。 
 
 图9-1 同一周期内改变高电平所占时间 
 设周期为T、高电平持续时间为t(on)，则频率f=1/T，占空比D=t(on)/T×100%。图9-1中两路波形的周期相同，占空比分别为25%与75%，后者高电平持续时间是前者的三倍。 
 需要强调的是，PWM并不改变引脚的瞬时电压。引脚上始终只有高、低两种电平，示波器观察到的仍是方波。LED看似亮度变化，是人眼对高频闪烁的平均；直流电机转速变化，是绕组电流来不及跟随每一次开关的结果。因此，频率的选择需与负载特性匹配：频率过低会产生可见闪烁或可闻噪声，过高则使驱动电路来不及完成开关。 

### 9.1.2 PWM 的实际用途 
 PWM 几乎出现在所有需要“连续调节”的场合，而控制器能给出的只有高、低两种电平。常见的有七类： 
 · LED 调光：频率取几百赫兹以上，人眼就看不到闪烁，只看到亮度变化； 
 · 直流电机调速：几 kHz 到几十 kHz，频率太低会听到啸叫，转矩也会脉动； 
 · 舵机定位：固定 50Hz，靠 0.5～2.5ms 的高电平宽度表示角度； 
 · 蜂鸣器发声：无源蜂鸣器的音高由频率决定，占空比影响音色； 
 · 加热与电源：用占空比控制平均功率，频率在热惯性与开关损耗之间权衡。 
 · 互补与死区：半桥/全桥驱动电机时，上下管要两路相反的 PWM，切换瞬间留出死区，防止直通短路； 
 · 刹车保护：过流或急停时，刹车输入让硬件立刻关断输出，不依赖软件响应。 
 
 图9-2 互补输出与死区：切换瞬间两路同时关断，避免上下桥臂直通 
 本章后面的七个范例，基本都落在这几类用途上。 

### 9.1.3 频率与占空比 
 频率决定波形每秒重复的次数，占空比决定一个周期内高电平的比例。两者相互独立：频率由定时器的计数节拍与重装值决定，占空比由比较值决定。工程上调整亮度或转速时通常只改占空比，调整音高或周期时才会改动频率。 
 本章的图形化积木与PWM库统一采用千分比表示占空比，即0～1000对应0%～100%。这一约定只存在于软件层，定时器本身并不识别千分比，它只比较计数值与比较寄存器中的数值，换算关系见后文“PWM频率与占空比计算”。 

### 9.1.4 PWM与定时器的关系 
 PWM波形由定时器的时基单元与比较单元共同产生。时基单元由预分频寄存器PSC、计数器CNT和自动重装寄存器ARR组成，负责产生周期；比较单元由比较寄存器CCx构成，负责在一个周期内确定翻转时刻。 
 
 图9-3 定时器产生 PWM：CNT 与 CCRx 比较决定输出电平 
 以向上计数模式为例：CNT从0开始，每个计数时钟加1，计到ARR后归零并重新开始；当CNT与CCx相等时，比较单元输出翻转信号。因此，改变ARR改变周期，改变CCx改变高电平宽度，二者互不影响。 

### 9.1.5 PWM输出模式 
 PWM输出就是对外输出脉宽（占空比）可调的方波：频率由自动重装寄存器ARR决定，占空比由比较寄存器CCR决定。按比较结果决定“有效电平”的方向，PWM分为PWM1与PWM2两种模式；再按计数方向，又分为边沿对齐与中心对齐两类。 
 定时器产生 PWM 的方式有许多种，下面我们以边沿对齐模式（即递增计数模式/递减计数模式）为例， PWM 模式 1 或者 PWM 模式 2 产生 PWM 的示意图，如下图所示： 
 
 图9-4 同一比较值下 PWM1 与 PWM2 的四种组合（递增/递减） 
 两种模式的差别可以用一张表概括。注意表中的“递增”“递减”指的是计数器CNT的计数方向，不是PWM输出本身的上升沿或下降沿。 
 模式 
 计数方式 
 说明 
 
 PWM1 
 递增 
 CNT<CCR 时通道为有效电平，否则为无效电平 
 
 PWM1 
 递减 
 CNT>CCR 时通道为无效电平，否则为有效电平 
 
 PWM2 
 递增 
 CNT<CCR 时通道为无效电平，否则为有效电平 
 
 PWM2 
 递减 
 CNT>CCR 时通道为有效电平，否则为无效电平 
 
 表9-1 PWM1与PWM2的区别 

### 9.1.6 边沿对齐模式 
 边沿对齐是最常用的模式：CNT只朝一个方向计数，从0计到ARR，归零后重新开始。以PWM1、递增计数为例，CNT<CCR时输出有效电平，CNT≥CCR时输出无效电平，一个周期结束时产生更新事件。 
 
 图9-6 PWM模式1向上计数的时序（引自《APM32F103用户手册》图26） 
 图9-6中，AUTORLD是重装值，CCx是比较值，OCxREF是通道内部的参考信号。可以看到：计数器每计满一次，OCxREF就翻转一次；CCR越大，高电平持续的时间越长；改变ARR只改变周期，不影响占空比。这就是“改占空比调亮度、改周期调音高”的硬件依据。 

### 9.1.7 中心对齐模式 
 中心对齐模式下，CNT从0递增到ARR，再从ARR递减回0，一个PWM周期包含“上去”和“下来”两段。比较匹配在这两段里各发生一次，输出因此左右对称。 
 
 图9-7 PWM模式1中央对齐的时序（引自《APM32F103用户手册》图28） 
 因为一个周期要走两遍计数范围，中心对齐的输出频率只有边沿对齐的一半；换句话说，要得到同样的频率，ARR只需取边沿对齐时的一半。代价是同样ARR下分辨率不变，但可用的最高频率降低。 
 
 图9-8 同样的 CCR：边沿对齐周期为 T，中心对齐为 2T 
 两种模式各有用途：边沿对齐实现简单、频率高，适合LED调光、蜂鸣器、普通电机调速；中心对齐的波形对称，谐波分量小，适合FOC这类对电流纹波敏感的场景。本章的七个范例都工作在边沿对齐模式。 
 “有效电平”是高还是低，由通道极性位CCxPOL决定：CCxPOL=0时高电平有效，CCxPOL=1时低电平有效。同一路波形，改变极性即可得到反相输出，但占空比的含义也随之反转。 

### 9.1.8 频率、占空比与分辨率：三个数怎么算 
 前面说“改 ARR 改周期、改 CCR 改占空比”，这一节把这句话变成能代进去的算式。 
 先看频率。一个计数节拍的长度由 PSC 决定：节拍 = (PSC+1)/fTMR 秒。CNT 从 0 数到 ARR，一帧共 (ARR+1) 个节拍，所以 
 f_PWM = fTMR ÷ ((PSC+1) × (ARR+1)) 
 再看占空比。边沿对齐、PWM1、高电平有效时，CNT<CCR 输出高，高电平占 CCR 个节拍，所以 D = CCR/(ARR+1)。反过来，给定千分比 D‰： 
 CCR = (ARR+1) × D ÷ 1000 （四舍五入） 
 这里有两个容易写错的边界：CCR=0 是 0%，而 100% 要写 CCR=ARR+1（此时 CNT 永远小于 CCR，输出常高），不是 ARR。库里的 compare = (ARR+1) × duty / 1000 正是按这个边界写的。 
 代入一组数：fTMR=72MHz，要 1kHz。先定 (PSC+1)×(ARR+1)=72000；取 PSC=71（72 分频，节拍 1µs），则 ARR+1=1000、ARR=999。占空比 300‰ 时 CCR=300，高电平 300µs。 
 接下来是取舍。一个周期里有 (ARR+1) 个节拍，CCR 就有 (ARR+1) 档可调；档数越多，占空比越细。但 (PSC+1)×(ARR+1) 又被 fTMR/f_PWM 锁死了，于是： 
 分辨率 × 频率 ≤ fTMR ÷ (PSC+1) 
 想要频率高，一帧里的节拍就少，档数就少。1kHz 时有 72000 个节拍可以随便分；100kHz 时只剩 720 个，占空比只能按 1/720 一档一档跳。 
 用途 
 目标频率 
 PSC 
 ARR 
 一帧档数 
 一档占空比 
 
 LED 调光 
 1 kHz 
 71 
 999 
 1000 
 0.1% 
 
 无源蜂鸣器 
 4 kHz 
 17 
 999 
 1000 
 0.1% 
 
 舵机定位 
 50 Hz 
 71 
 19999 
 20000 
 0.005% 
 
 表9-2 三个常用场景的 PSC/ARR 取法（fTMR=72MHz） 
 还有一件事要讲清楚：积木与库用 0～1000 表示占空比，这只是软件约定，定时器本身不认识千分比。当 ARR+1 小于 1000 时，好几个相邻的千分比会算出同一个 CCR，看起来“调了没反应”；当 ARR+1 大于 1000 时，千分比只是粗调，直接写 CCR 还能更细。所以改频率之后要重新看一遍占空比分辨率，而不是换个 ARR 就完事。 
 算完先验算频率、再算 CCR，两步都对了波形才对。这也是 9.4.2 里那块“PWM 初始化”积木内部做的事——它就是把频率和千分比换成 PSC、ARR、CCR 三个数。 

### 9.1.9 互补输出、死区与刹车 
 前面讲的都是“一路输出”。驱动半桥或全桥时，一个桥臂有上下两个开关管，它们必须 永远不同时导通 ：同时导通等于把电源正负极直接短路，电流只受管子内阻限制，几微秒就能烧掉。 
 互补输出解决“怎么给两路相反的信号”：高级定时器的 CH1～CH3 各带一路互补输出 CHxN，CHx 与 CHxN 反相。但“反相”还不够——功率管关断需要时间（存储时间），如果上管刚收到关断命令、还没真正关断，下管就已经开通，仍然会直通。于是切换瞬间要插入一段“两路都关断”的时间，这就是死区。 
 
 图9-9 死区：先关断一个管子，等 dt 之后再开另一个，切换瞬间两路都关断 
 图9-9 中每个切换沿都留了一段橙色区间：CHx 已经关断、CHxN 还没开通，两路都是关断电平。这段时间就是死区 dt。开一个管子之前先等另一个真正关断，直通就被堵死了。 
 死区时间由 BDTR 寄存器的 DTG 位段折算。它不是随便填的数值，而是一组分段编码：DTG[7:5] 选步长（依次是 1、2、8、16 倍的计数周期），低位给格数，四段还各带一个偏移（0、64、32、32）。所以在 72MHz 下能写出的死区是离散的——从几十纳秒到十几微秒，中间有空档。库里的 TIM_DeadTimeNsToRegister() 做的就是“给一个纳秒数，找最接近的编码”。 
 死区有两个代价。一是它吃掉一点占空比：每个切换沿都少一段导通时间，占空比很小时影响明显。二是“请求值”和“实际值”不相等：写 500ns，实际会落到最近的一格上，差出十几纳秒甚至更多，取决于量化。所以在示波器上量到的死区，和代码里写的那位数往往差一点，这是正常的。 
 刹车是最后一道保险。BKIN 引脚（本章用 PA6）检测到有效电平，硬件立刻把输出置为安全状态——不是等软件进中断再关，而是直接封住输出，中间不隔任何指令。要恢复，可以软件清标志，也可以打开“自动恢复”（AOE），让下一个更新事件自动解除。 
 概念 
 谁在管 
 关键位 
 配错的后果 
 
 互补输出 
 通道使能 
 CCER 的 CCxE / CCxNE 
 只有一路输出，另一路恒低 
 
 死区 
 死区发生器 
 BDTR 的 DTG 
 上下管直通，烧管 
 
 刹车 
 刹车输入 
 BDTR 的 BKE/BKP/AOE 
 过流不断开，或误触发停机 
 
 表9-4 互补、死区与刹车各管一段 
 三个注意点。第一，刹车脚不能悬空：悬空时电平不定，可能随机触发。范例7 特意把 PA6 配成下拉，并且在刹车配置之后再设一次——因为当前 SDK 在打开刹车时会先把 PA6 改成浮空输入，这一步收尾是必要的。第二，死区不是越大越安全：太大等于把有效占空比削掉，低速时电机抖动明显，按管子关断时间的 1.5～2 倍取就够。第三，互补与刹车只在高级定时器（TMR1/TMR8）上有，通用定时器（TMR2～TMR5）没有，选型时先看表9-5。 

## 9.2 APM32F103的PWM模块简介 
 APM32F103的定时器分为高级定时器、通用定时器和基本定时器三类。三类定时器都以时基单元为核心，但在通道数量、互补输出与刹车功能上存在差异，具体如表9-2所示。 
 类型 
 实例 
 通道数 
 互补输出 
 刹车输入 
 典型用途 
 
 高级定时器 
 TMR1 、 TMR8 
 4 
 CH1 ～ CH3 带 CHxN 
 支持 
 半桥 / 全桥、电机控制 
 
 通用定时器 
 TMR2 ～ TMR5 
 4 
 无 
 不支持 
 LED 调光、蜂鸣器、普通 PWM 
 
 基本定时器 
 TMR6 、 TMR7 
 无输出 
 无 
 不支持 
 定时中断、触发 DAC 
 
 表9-2 APM32F103定时器资源对比 

 图9-9 通用定时器结构框图（引自《APM32F103用户手册》图42） 
 通用定时器的每个通道只有一路输出，可独立设置比较值与极性；高级定时器在此基础上为CH1～CH3各增加一路互补输出CHxN，并增加了死区插入与刹车输入，用于驱动半桥的上下两个开关管。 

### 9.2.1 本章使用的通道与引脚 
 本章的七个范例共使用四只定时器、六个引脚，对应关系如表9-3所示。表中“通道”一列为库中的通道名，“所属定时器”一列为芯片手册中的外设编号，二者指同一硬件资源。 
 引脚 
 通道 
 所属定时器 
 本章用途 
 
 PB8 
 TIM4_CH3 
 通用 TMR4 
 范例 1 、 2 ：蜂鸣器输出 
 
 PA6 
 TIM3_CH1 
 通用 TMR3 
 范例 3 、 4 ： PWM 输出与比较 
 
 PA0 
 TIM2_CH1 
 通用 TMR2 
 范例 3 ：输入捕获 
 
 PB5 
 TIM3_CH2 
 通用 TMR3 
 范例 5 ： LED 调光（ DMA ） 
 
 PC6 
 TIM8_CH1 
 高级 TMR8 
 范例 6 、 7 ：互补主输出 
 
 PA7 
 TIM8_CH1N 
 高级 TMR8 
 范例 6 、 7 ：互补输出 
 
 表9-3 本章范例的引脚与通道分配 
 表9-3 只列了本章用到的六个引脚，背后却是一张很大的引脚复用表。芯片的引脚数远少于内部外设需要的信号数，于是每个引脚都做成一个多路选择器：同一时刻只能选一路功能，选了定时器通道，就不能同时当普通 IO 用。 
 反过来，一只定时器的四个通道也只引到固定的一组引脚上，而且大多按引脚编号顺序排列——TIM3 的 CH1~CH4 就依次落在 PA6、PA7、PB0、PB1。所以“几个相邻的引脚往往属于同一只定时器”不是巧合，是封装布线时按通道顺序排好的。 
 至于 PC5 这类引脚，它的复用表里根本没有定时器通道，只有 ADC 的 IN15 或普通 GPIO。这不是配置写错了，而是芯片里就没有这条通路——寄存器怎么配都不会冒出 PWM 或捕获信号。 
 所以选脚之前先翻数据手册的“引脚定义”表（或本章表9-2、表9-3），比烧进去再调试省事得多。当然，在天问图形化创建中并不需要您查阅手册，能够使用的引脚才会在选择器中列出。 
 其中PB5为TMR3的部分重映射引脚，PA6同时可作TMR8的刹车输入BKIN使用，因此范例4与范例7不能同时运行。引脚与通道的对应关系在配置前必须核对，这是PWM实验中最常见的错误来源。 

### 9.2.2 定时器时钟 
 定时器的计数时钟既不等于总线时钟，也不等于芯片的最高主频。APM32F103的系统时钟最高可到96MHz（其中APB2域最高96MHz、APB1域最高48MHz），但实际运行在多少，取决于工程的时钟配置。 
 本章工程由SystemInit固定配置为72MHz：外部8MHz晶振经PLL九倍频得到系统时钟72MHz，APB1二分频为36MHz，APB2不分频保持72MHz。TMR1与TMR8挂在APB2上，计数时钟即72MHz；TMR2～TMR5挂在APB1上，因APB1的分频系数不为1，定时器时钟会自动倍频，同样为72MHz。 
 所以本章的计算示例都以72MHz为例。需要说明的是，72MHz是本工程的配置而非芯片上限：若把系统时钟改为96MHz，PWM_Init仍会按实际时钟反算PSC与ARR，输出频率不变，但按72MHz手算出的PSC、ARR数值需重新计算。 
 这一细节直接决定了频率计算的正确性。若误将36MHz当作计数时钟，算出的频率会偏小一半，示波器上就会看到“频率差2倍”的现象，其原因不在程序，而在时钟链的理解。 
 下图引自《STMF103参考手册》，与APM32时钟树架构是一样的，只是最大时钟有区别。 
 
 图9-10 APM32F103的时钟树（引自《STM32F103参考手册》56页） 

## 9.3 硬件连接与零代码图形化初体验 

### 9.3.1 PWM图形化指令 
 图形积木 
 说明 

 设置占空比千分比的满量程，默认值为 1000 

 按通道、引脚、频率和初始占空比初始化 PWM 

 运行中更新指定通道的占空比 

 运行中同时更新 PWM 频率和占空比 

 在 CH1 或 CH2 上初始化 PWM 输入捕获 

 读取捕获的新数据标志、占空比、周期或频率 

 写入指定 PWM 通道的 CCR 比较值 

 读取比较值、匹配标志等输出比较信息 

 清除指定通道的输出比较标志 

 把千分比占空比数组换算为 CCR 数组 

 以数组启动 PWM DMA，可选更新/比较触发及循环模式 

 停止指定通道的 PWM DMA 

 读取 DMA 是否运行、剩余量、传输位置或结果 

 初始化高级定时器互补 PWM 并设置死区 

 运行中设置互补 PWM 占空比 

 配置死区、刹车使能、触发极性与自动恢复 
 
 表9-1 PWM常用图形化指令 
     七个范例按"单路输出→频率播放→测量与比较→DMA 调光→互补输出和刹车"递进。截图红圈编号与下方步骤一一对应，正文按实际积木顺序解释输出、更新和捕获过程。 

### 9.3.2 范例1：PWM蜂鸣器（占空比扫描） 
     打开范例代码"07-PWM/01-PWM蜂鸣器.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把 PWM 最大占空比值设为 1000，即后续占空比采用千分比。
     ② 初始化 PB8/TIM4_CH3，设置频率 5000 Hz、初始占空比 0。 
      初始化中的扫描过程： 
     ③ 初始化扫描中的循环变量 i 从 −1 起，按图中的步长 100 递增，依次形成提交给占空比积木的数值。
     ④ 将 i 送入 PWM 占空比更新积木。PWM_Duty_Update 接收无符号 16 位参数，并把有效占空比限定在 0~1000‰；循环执行时，PB8 上的 PWM 占空比逐档更新。
     ⑤ 每档保持 300 毫秒，让该档 PWM 输出持续一段时间；这组扫描积木在初始化阶段依次执行。 
     下载验证：下载后可在 PB8 观察 5 kHz PWM 输出及初始化阶段的逐档占空比变化。每档保持 300 毫秒，蜂鸣器随占空比变化呈现相应的输出效果。 

### 9.3.3 范例2：PWM演奏音乐（变频PWM） 
     打开范例代码"07-PWM/02-PWM演奏音乐.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 将 PWM 最大占空比设为 1000。
     ② song 保存各音符频率（图上可见 330、294、330、441Hz 等），durt 保存对应毫秒时长（前几项为 250ms）；两数组须保持相同可用长度。
     ③ 初始化 PB8/TIM4_CH3，频率 1000 Hz、初始占空比 30。 
      重复执行阶段： 
     ④ 变量 i 从 0 遍历 song 的长度，步长 1。
     ⑤ 把 TIM4_CH3 的频率设为 song[i]，占空比设为 400‰。音高主要跟随频率变化；400 是 40%，不是 400%。
     ⑥ 按 durt 第 i 项延时，作为该音符的节拍时长。需保证 durt 长度不小于 song。 
     下载验证：下载后，PB8 按 song 数组中的频率和 durt 数组中的时长顺序播放各个音符；每次更新 PWM 频率时，占空比保持 400‰。 

### 9.3.4 范例3：PWM输入捕获（测频率与占空比） 
     打开范例代码"07-PWM/03-PWM输入捕获.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化 UART1，波特率 115200。
     ② 在 PA6/TIM3_CH1 输出 4999 Hz、占空比 500‰ 的 PWM。
     ③ 在 PA0/TIM2_CH1 初始化上升沿 PWM 输入捕获，用导线连接 PA6→PA0 并共地。捕获模式占用 TIM2 的 CH1/CH2，不要再将这两个通道独立设为输出。 
      重复执行阶段： 
     ④ 每轮先延时 1000 毫秒。
     ⑤ 仅在 TIM2_CH1 有新捕获数据时打印。
     ⑥ 读取 0～1000 的占空比值，除以 10 后显示为百分比。
     ⑦ 读取捕获周期；当前 SDK 默认计数基准约 1MHz，因此输出数值以微秒解释。4999Hz 的周期约 200μs；低频超过约 65.5ms 单次量程时读数不再可靠。
     ⑧ 读取频率并以 Hz 打印。实际值受时钟与测量误差影响。 
     下载验证：连接 PA6→PA0 后打开 115200 波特率串口，观察占空比约 50%、周期约 200 μs、频率约 5 kHz；输出值以实测为准。 

### 9.3.5 范例4：PWM输出比较 
     打开范例代码"07-PWM/04-PWM输出比较.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化 UART1，波特率 115200。
     ② 在 PA6/TIM3_CH1 初始化 1000Hz、500‰ PWM。顶部 PSC=1、ARR=35999、CCR=18000 是以 72MHz 为前提的计算示例，不是显式赋值；实际寄存器数值须与当前时钟核对。 
      重复执行阶段： 
     ③ 判断 TIM3_CH1 是否发生输出比较匹配。
     ④ 匹配后读取 TIM3_CH1 的 CCR 并打印。以 72MHz 计时钟及 50% 占空比估算约 18000；它是比较门限，不是匹配次数。
     ⑤ 清除 TIM3_CH1 的比较标志，避免同一事件反复处理。
     ⑥ 每次查询后延时 500ms。由于匹配标志是单个位，期间多次 1kHz 匹配会合并为"发生过"，本程序无法统计每次事件。 
     下载验证：打开 115200 波特率串口观察"当前CCR比较值"；理论 72 MHz 条件下约为 18000，但应以程序读出的 TIM3_CH1 寄存器值为准。 

### 9.3.6 范例5：PWM的DMA呼吸灯 
     打开范例代码"07-PWM/05-PWM_DMA呼吸灯.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 把最大占空比设为 1000。
     ② 在 PB5/TIM3_CH2 初始化 100 Hz、占空比 0 的 PWM。
     ③ 声明各 32 点的 dutyBuf、compareBuf 数组。
     ④ 调用 buildBreathWave 生成一轮"渐亮→渐暗"的占空比表。
     ⑤ 将 dutyBuf 的千分比占空比换算为 TIM3_CH2 的 CCR 比较值，写入 compareBuf。
     ⑥ 以更新事件为触发、循环模式启动 PWM DMA，每个 100Hz 周期从 compareBuf 取下一项；32 点一轮，表播放频率为 100÷32≈3.125 轮/秒。 
      波形生成函数： 
     ⑦ 函数内变量 i 从 0 到 31 遍历 32 个点。
     ⑧ i=015 时写入 i×62，码值从 0 升到 930；LED 是渐亮还是渐暗取决于板上有效电平。 
     ⑨ i=1631 时写入 (32−i)×62，从 992 逐步降到 62，再循环回 0。图上只有初始化和函数定义，顶部注释所说的主循环 DMA 状态监控并未实现。 
     下载验证：示波器先观察 PB5 的 100Hz PWM，再看占空比按 32 点序列循环；LED 应出现周期性明暗变化，亮暗方向按板上接法判断。若需 DMA 异常重启，应另外加入运行状态判断及重启积木。 

### 9.3.7 范例6：互补PWM（占空比扫描） 
     打开范例代码"07-PWM/06-互补PWM.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化 TIM8_CH1：PC6 为主输出、PA7 为互补输出，频率 1000Hz、占空比 500‰、请求死区 500ns。死区内两路可能同时关闭，不能把互补理解成任一瞬间简单取反。 
      重复执行阶段： 
     ② 目标占空比从 0 到 1000，每次加 100。
     ③ 将目标值写入互补 PWM 占空比，并延时 100 毫秒。
     ④ 随后目标占空比从 1000 递减到 0，每次减 100。
     ⑤ 再次写入互补 PWM 占空比，并延时 100 毫秒，完成一次往返扫描。 
 
     下载验证：示波器两探头分别测 PC6、PA7 并共地，观察占空比往返扫描及切换边缘的死区。500ns 是请求值，实际间隔由定时器时钟量化和输出电路决定；先在空载引脚验证。两相波形对称取反，这就是互补。B1-B2有500ns的死区。 

### 9.3.8 范例7：互补PWM刹车保护 
     打开范例代码"07-PWM/07-互补PWM刹车保护.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化 UART1 并打印刹车、恢复与接线提示。
     ② 首次将 PA6 配为下拉输入，让 BKIN 在未连接 3.3V 时保持低电平；这是设置刹车前的状态。
     ③ 初始化 PC6/PA7 互补 PWM：1000 Hz、500‰、500 ns 死区。
     ④ 配置 TIM8 刹车为高电平有效并允许解除后自动恢复。当前 SDK 在打开刹车时先把 PA6 改成浮空输入，所以还要看下一步重新设置下拉。
     ⑤ 再次把 PA6 配为下拉输入是必要的收尾：它恢复被 SDK 刹车配置覆盖的空闲低电平设置，避免 BKIN 悬空误触发。主循环为空，刹车由硬件响应。 
 
     下载验证：先在空载下观察 PC6/PA7；PA6 保持低电平时两路正常输出，将 PA6 接到 3.3V 应触发关断，断开后在后续更新事件恢复。PA6 不能接 5V，刹车功能应结合实际功率级另行验证。 
     七个范例从输出到捕获，再到 DMA 和保护，串联了 PWM 时间参数、共享定时器资源与引脚极性的用法。9.4 节沿这条路径说明 SDK 函数在代码中的用法。 

## 9.4 库函数 

### 9.4.1 PWM库函数与初始化 
 普通 PWM、输入捕获、输出比较和 DMA 接口位于 lib/APM32F1xx_PWM.h；互补输出与刹车接口位于 lib/APM32F1xx_timer.h。先确认目标芯片提供所选实例、通道和引脚，并留意同一 TIM 的通道共用 PSC/ARR。 
 第一步，按负载选择频率，再以 0~1000 千分比给定初始占空比，调用 PWM_Init(channel, pin, freq, duty)。当前 SDK 初始化会重配整个定时器，不能无计划地覆盖其他通道设置。 
 第二步，动态调光或变音分别调用 PWM_Duty_Update、PWM_Frequency_Update；输出比较读出的 CCR 是门限，处理一次匹配后用 PWM_Compare_ClearFlag 清标志。 
 第三步，外部 PWM 测量在 CH1 或 CH2 上调用 PWM_Capture_Init；它占用该定时器的一对捕获通道。先检查 Available，再读取占空比、周期和频率，并核对默认约 1MHz 计数的量程。 
 第四步，DMA 输出先用 PWM_DMA_ConvertDutyBuffer 将 0~1000 数组转换为 CCR 数组，再调用 PWM_DMA_Start。按周期换值时用 UPDATE 触发；数组在 DMA 停止前必须保持有效。 
 第五步，互补 PWM 用 TIM_ComplementaryPWM_InitNs 配主/互补引脚和死区，再用 TIM_AdvancedConfigNs 配刹车极性和自动恢复。当前 SDK 的刹车配置会把 BKIN 引脚设为浮空输入，若需空闲下拉应在配置之后重新设置。 

### 9.4.2 驱动库函数 
 本节把每个库函数拆开讲：从图形块生成的 C++ 出发，贴出天问库里的真实源码，逐句走通，点出使用陷阱，最后落到寄存器，并给出 HAL 库的对应写法。PWM 的普通输出、输入捕获、输出比较和 DMA 接口在 lib/APM32F1xx_PWM.h ，互补输出与刹车在 lib/APM32F1xx_timer.h 。PWM_DUTY_MAX 为 1000：普通占空比用千分比，而 DMA 数组里放的是原始 CCR 比较值，两者不要混用。 
 先看满量程这条积木，它设定占空比参数的上限。 
 
 库里对应一个编译期宏： #define PWM_DUTY_MAX 1000U 。目标电压、占空比、CCR 三者之间用 (ARR + 1) × duty / PWM_DUTY_MAX 换算，下面每个写占空比的函数都遵循这条式子。 

#### 一、初始化与输出 

### 9.4.2 驱动库函数 
 本节把每个库函数拆开讲：从图形块生成的 C++ 出发，贴出天问库里的真实源码，逐句走通，点出使用陷阱，最后落到寄存器，并给出 HAL 库的对应写法。PWM 的普通输出、输入捕获、输出比较和 DMA 接口在 lib/APM32F1xx_PWM.h ，互补输出与刹车在 lib/APM32F1xx_timer.h 。PWM_DUTY_MAX 为 1000：普通占空比用千分比，而 DMA 数组里放的是原始 CCR 比较值，两者不要混用。 
 先看满量程这条积木，它设定占空比参数的上限。 
 
 库里对应一个编译期宏： #define PWM_DUTY_MAX 1000U 。目标电压、占空比、CCR 三者之间用 (ARR + 1) × duty / PWM_DUTY_MAX 换算，下面每个写占空比的函数都遵循这条式子。 

#### 一、初始化与输出 
 【调用链速览】图形块 → 生成的 C++ → PWM_Init / PWM_Duty_Update / PWM_Frequency_Update → lib/APM32F1xx_PWM.h → 定时器 PSC/ARR/CCR 与 GPIO、AFIO、CR1 寄存器。所有输出积木最后都落到"改写 CCR 比较值、由硬件比较产生占空比"这件事上。 
 1 PWM 初始化 
 【积木】PWM 初始化积木，下拉选择通道与引脚，填入频率和初始千分比占空比。 
 
 【图形块生成的源码】 
 PWM_Init(TIM4_CH3, PB8, (uint32_t)(1000), (uint16_t)(500)); 
 函数说明 ：在第一次输出 PWM 前调用，配置通道、引脚、定时器计数基准和初始占空比，并立即启动。蜂鸣器、LED 调光或测试方波都先从此处建立输出；同一个定时器的通道共享 PSC、ARR，重新初始化会重配该定时器。 
 • channel ：通道名，例如 TIM4_CH3。
 • pin ：该通道允许的输出脚；范例蜂鸣器使用 TIM4_CH3/PB8。
 • freq ：目标 PWM 频率，单位 Hz，必须大于 0 且能由计数时钟实现。
 • duty ：初始占空比，0～1000 对应 0～100%；超过 1000 时实现会钳到 1000。 
 • 返回值 ：PWM_OK（0）表示输出已配置并启动；PWM_ERR_PARAM（-2）表示通道或频率不合法；PWM_ERR_PIN（-3）表示引脚不是该通道的有效映射。返回状态用于确认初始化过程，不代表外接负载的物理响应。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 PWM_Status PWM_Init(PWM_CHANNEL_Name channel, PIN_Name pin, uint32_t freq, uint16_t duty)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 PWM_RemapMode remap;
 uint32_t psc, arr, compare;

 if (info == NULL || freq == 0U)
 {
 return PWM_ERR_PARAM;
 }
 if (!PWM_PinMatches(info, pin, &remap))
 {
 return PWM_ERR_PIN;
 }
 if (PWM_CalcBase(info->tim, freq, &psc, &arr) != PWM_OK)
 {
 return PWM_ERR_PARAM;
 }
 if (duty > PWM_DUTY_MAX) duty = PWM_DUTY_MAX;

 /* Reconfiguring this timer for output invalidates any capture session. */
 PWM_CAPTURE_STATE[info->tim_index].initialized = 0U;

 PWM_ApplyRemap(info, remap);
 PWM_EnableTimerClock(info->tim);
 PWM_ConfigGPIO(pin);

 info->tim->CR1 &= ~TIM_CR1_CEN;
 info->tim->CR1 = TIM_CR1_ARPE;
 info->tim->CR2 = 0;
 info->tim->SMCR = 0;
 info->tim->DIER = 0;
 info->tim->CCER = 0;
 info->tim->CNT = 0;
 info->tim->PSC = psc;
 info->tim->ARR = arr;

 compare = ((arr + 1U) * duty) / PWM_DUTY_MAX;
 PWM_ConfigChannel(info->tim, info->ch_index, compare);

 if (PWM_IsAdvanced(info->tim))
 {
 info->tim->RCR = 0;
 info->tim->BDTR |= TIM_BDTR_MOE;
 }

 info->tim->EGR = TIM_EGR_UG;
 info->tim->SR = 0;
 info->tim->CR1 |= TIM_CR1_CEN;

 return PWM_OK;
} 
 【代码怎么走通】 
 ① PWM_GetInfo 遍历通道表 PWM_CHANNEL_INFO[] ，取出该通道的定时器指针、定时器序号、通道序号和四种可选引脚；通道不在表里返回 PWM_ERR_PARAM 。 
 ② PWM_PinMatches 把传入引脚与默认脚、部分映射脚、完全映射脚逐一比较，记下用的是哪种映射；不匹配返回 PWM_ERR_PIN ，这一步就替你拦掉了"通道和引脚对不上"的接线错误。 
 ③ PWM_CalcBase 先算定时器时钟（ PWM_GetTimerClock 读 RCC->CFGR 的分频位，APB 分频时乘 2），再按目标频率拆出 PSC 和 ARR，拆不出来返回 PWM_ERR_PARAM 。 duty 超过 1000 时钳到 1000。 
 ④ 清掉该定时器上的输入捕获会话标记——同一个定时器不能在捕获和输出之间共用，重新初始化输出就等于作废之前的测量。 
 ⑤ PWM_ApplyRemap 根据映射模式调 GPIO_PinRemapConfig 切 AFIO 映射位； PWM_EnableTimerClock 置 RCC 的定时器时钟使能位； PWM_ConfigGPIO 调 pinMode(pin, GPIO_Mode_AF_PP) 把引脚配成复用推挽。 
 ⑥ 停计数、把 CR1 写成 ARPE（开自动重装预装载），清 CR2、SMCR、DIER、CCER、CNT，再写入算好的 PSC 和 ARR。 
 ⑦ compare = (ARR + 1) × duty / 1000 ，交给 PWM_ConfigChannel ：先清 CCER 的使能位，按通道把 CCMR 的位清出后再写入 PWM 模式 6（110，PWM mode 1）与预装载位，写 CCR，清 CCxNE（互补输出默认关），最后置 CCxE 使能输出。 
 ⑧ 高级定时器额外清 RCR、置 BDTR.MOE 打开主输出；最后 EGR = UG 把 PSC/ARR 装载进影子寄存器， SR = 0 清标志， CR1 |= CEN 启动计数。 
 【注意点】 
 — 同一 TIM 的四个通道共用 PSC 与 ARR。这个函数重配 整个定时器 ，不是只配一个通道；如果 TIM4_CH1 已经在输出，再初始化 TIM4_CH3 会把 CH1 的频率一起改掉。 
 — 初始化一个定时器为 PWM 输出，会把该定时器的输入捕获会话作废（第 ④ 步）；反过来也不会两者同时成立。 
 — 高级定时器（TIM1/TIM8）必须置 BDTR.MOE 才有输出，函数已代劳；直接写寄存器时容易漏这一位导致"配置完了没波形"。 
 — 库文件是 implementation-style header，函数体直接写在 .h 里，只能被一个翻译单元包含，重复包含会导致函数重复定义。 
 — 返回值只说明配置过程， PWM_OK 不代表外接负载有物理响应。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB2ENR.AFIOEN 
 1 
 使能 AFIO，才能改引脚重映射 
 
 RCC->APB1ENR.TIM2/3/4EN 或 APB2ENR.TIM1EN 
 1 
 使能对应定时器时钟 
 
 GPIOx->CRL / CRH 对应位 
 复用推挽 
 引脚交给定时器输出 
 
 AFIO->MAPR 
 对应重映射值 
 选默认/部分/完全映射 
 
 TIMx->CR1 
 ARPE，CEN 最后置 1 
 开自动重装，最后启动计数 
 
 TIMx->CR2 / SMCR / DIER / CCER / CNT 
 0 
 清主模式、从模式、中断与输出使能、计数值 
 
 TIMx->PSC / ARR 
 psc / arr 
 决定 PWM 频率 
 
 TIMx->CCMR1 / CCMR2 
 PWM 模式 6 + OCxPE 
 设输出比较模式并使能预装载 
 
 TIMx->CCR1~4 
 compare 
 初始占空比对应的比较值 
 
 TIMx->RCR / BDTR.MOE（高级） 
 0 / 1 
 清重复计数，开主输出 
 
 TIMx->EGR.UG 
 1 
 把 PSC/ARR 装载进影子寄存器 
 
 TIMx->SR 
 0 
 清更新等标志 
 
 【换成 HAL 库怎么写】用句柄配置后再启动 
 TIM_HandleTypeDef htim;
TIM_OC_InitTypeDef oc = {0};
htim.Instance = TIM4;
htim.Init.Prescaler = psc;
htim.Init.CounterMode = TIM_COUNTERMODE_UP;
htim.Init.Period = arr;
HAL_TIM_PWM_Init(&htim);
oc.OCMode = TIM_OCMODE_PWM1;
oc.Pulse = compare;
HAL_TIM_PWM_ConfigChannel(&htim, &oc, TIM_CHANNEL_3);
HAL_TIM_PWM_Start(&htim, TIM_CHANNEL_3); 
 HAL 把时钟、引脚交给 MSP 回调，把 CR1/PSC/ARR/CCMR/CCR 的分散写整合进 HAL_TIM_PWM_Init 与 HAL_TIM_PWM_ConfigChannel ，最后一步 HAL_TIM_PWM_Start 才置 CEN；拨动的仍是同一批寄存器位。 
 2 更新占空比 
 【积木】PWM 占空比更新积木，选择已初始化的通道并填入新的千分比数值。 
 
 【图形块生成的源码】 
 PWM_Duty_Updata(TIM4_CH3, (uint16_t)(400)); 
 函数说明 ：保持当前频率，仅改变指定通道的比较值。LED 呼吸、调速或音量扫描时反复调用；占空比数值使用 0～1000 千分比。 
 • channel ：已初始化的 PWM 通道。
 • duty ：新的千分比占空比；超过 1000 的输入钳到 1000。 
 • 返回值 ：PWM_OK（0）表示已把新 CCR 值写入通道；PWM_ERR_PARAM（-2）表示通道无效。函数不返回新的占空比，参数 duty 才是请求值。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 PWM_Status PWM_Duty_Update(PWM_CHANNEL_Name channel, uint16_t duty)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 volatile uint32_t *ccr;

 if (info == NULL) return PWM_ERR_PARAM;
 if (duty > PWM_DUTY_MAX) duty = PWM_DUTY_MAX;

 ccr = PWM_GetCCR(info->tim, info->ch_index);
 if (ccr == NULL) return PWM_ERR_PARAM;

 *ccr = ((info->tim->ARR + 1U) * duty) / PWM_DUTY_MAX;
 return PWM_OK;
} 
 【代码怎么走通】 
 ① 查通道信息，通道无效返回 PWM_ERR_PARAM ；千分比超过 1000 钳到 1000。 
 ② PWM_GetCCR 按通道序号返回 CCR1～CCR4 的地址指针。 
 ③ 用当前 ARR + 1 作分子重算比较值，直接写进 CCR。ARR 没变时频率不变，CCR 一改占空比立即改变（CCR 有预装载，实际在两个周期边界生效）。 
 【注意点】 
 — 图形块生成的是 PWM_Duty_Updata （历史拼写别名），它只是转发： void PWM_Duty_Updata(...) { (void)PWM_Duty_Update(channel, duty); } 。别名没有返回值，要判断成败请用 PWM_Duty_Update 。 
 — 这里用 当前 ARR 换算，所以先改频率再改占空比，和反过来改，CCR 的结果不同。 
 — 返回的状态码只反映通道是否有效，函数不回传实际写入的 CCR 值。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->ARR 
 读 
 取当前自动重装值作换算分母 
 
 TIMx->CCR1~4 
 (ARR+1)×duty/1000 
 写入新的比较值，改变占空比 
 
 【换成 HAL 库怎么写】直接改比较寄存器 
 __HAL_TIM_SET_COMPARE(&htim, TIM_CHANNEL_3, compare); 
 HAL 的宏本质也是写 htim.Instance->CCR3 ，和天问库写 CCR 是同一动作；天问库多用了一步由千分比换算。 
 3 更新频率与占空比 
 【积木】PWM 频率更新积木，选择通道后同时填入新的频率和占空比。 
 
 【图形块生成的源码】 
 PWM_Frequency_Updata(TIM4_CH3, (uint32_t)(2000), (uint16_t)(400)); 
 函数说明 ：需要改变输出音高或周期时调用。它重新计算该通道所在定时器的 PSC 和 ARR，并用 duty 重新设置 CCR；由于同一定时器通道共用计数基准，频率改变会影响该定时器的其他通道。 
 • channel ：已配置的 PWM 通道。
 • freq ：新的频率，单位 Hz，必须大于 0 且可实现。
 • duty ：新频率下的千分比占空比，超过 1000 会钳到 1000。 
 • 返回值 ：PWM_OK（0）表示新频率和占空比已写入；PWM_ERR_PARAM（-2）表示通道或频率不合法。返回值是状态码，不是实际输出的 Hz 数。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 PWM_Status PWM_Frequency_Update(PWM_CHANNEL_Name channel, uint32_t freq, uint16_t duty)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 uint32_t psc, arr;

 if (info == NULL || freq == 0U) return PWM_ERR_PARAM;
 if (PWM_CalcBase(info->tim, freq, &psc, &arr) != PWM_OK) return PWM_ERR_PARAM;
 if (duty > PWM_DUTY_MAX) duty = PWM_DUTY_MAX;

 info->tim->CR1 &= ~TIM_CR1_CEN;
 info->tim->PSC = psc;
 info->tim->ARR = arr;
 (void)PWM_Duty_Update(channel, duty);
 info->tim->EGR = TIM_EGR_UG;
 info->tim->CR1 |= TIM_CR1_CEN;

 return PWM_OK;
} 
 【代码怎么走通】 
 ① 查通道、校验频率非零，用 PWM_CalcBase 重新算 PSC/ARR，千分比超 1000 钳位。 
 ② 先清 CR1.CEN 停计数，再写新的 PSC 与 ARR；接着调 PWM_Duty_Update 用 新 ARR 把占空比换算成 CCR 写进去。 
 ③ EGR = UG 把新的 PSC/ARR 装载进去，最后置 CEN 重新计数。 
 【注意点】 
 — 图形块生成的是 PWM_Frequency_Updata （拼写别名）， void 返回、转发到带状态返回的本函数。 
 — 改的是整个定时器的 PSC/ARR，同一定时器其他通道的频率随之改变；那些通道的 CCR 不动，占空比会随 ARR 变化而偏移。 
 — 中途停计数再启动，输出会有一个短暂断续；对波形连续性要求高的场合要自行评估。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->CR1.CEN 
 0，末尾再置 1 
 停计数，改完再启动 
 
 TIMx->PSC / ARR 
 新 psc / arr 
 新的计数基准与周期 
 
 TIMx->CCR1~4 
 (新ARR+1)×duty/1000 
 按新周期重算比较值 
 
 TIMx->EGR.UG 
 1 
 装载新的预分频与重装值 
 
 【换成 HAL 库怎么写】改句柄的时基参数 
 htim.Init.Prescaler = psc;
htim.Init.Period = arr;
HAL_TIM_PWM_Init(&htim);
__HAL_TIM_SET_COMPARE(&htim, TIM_CHANNEL_3, compare); 
 HAL 通过重新初始化句柄改写 PSC/ARR；天问库直接写寄存器并自己处理停表与装载。 

#### 二、捕获与输出比较 
 【调用链速览】图形块 → 生成的 C++ → PWM_Capture_Init / PWM_Capture_Read / PWM_Compare_Set 等 → lib/APM32F1xx_PWM.h → TIMx 的 CCMR、CCER、SMCR、CCR、SR 寄存器。捕获把边沿时刻记进 CCR 再由软件算出频率与占空比，输出比较则是软件写 CCR、硬件比较后置 SR 标志。 
 4 输入捕获初始化 
 【积木】PWM 输入捕获初始化积木，指定 CH1 或 CH2、映射引脚和以哪种边沿作周期基准。 
 
 【图形块生成的源码】 
 PWM_Capture_Init(TIM2_CH1, PA0, PWM_CAPTURE_RISING); 
 函数说明 ：把输入波形接到定时器 CH1 或 CH2，配置为 PWM 输入捕获。需要测量周期、频率和占空比时先调用；本实现用同一定时器的两个捕获通道配合测量一条输入线。 
 • channel ：带捕获能力的 CH1 或 CH2，例如 TIM2_CH1。
 • pin ：该通道映射的输入引脚，范例使用 TIM2_CH1/PA0。
 • edge ：PWM_CAPTURE_RISING 或 PWM_CAPTURE_FALLING，指定用哪种边沿作为周期基准。 
 • 返回值 ：PWM_OK（0）表示捕获计数已启动；PWM_ERR_PARAM（-2）表示通道或边沿无效；PWM_ERR_UNSUPPORTED（-4）表示选择 CH3/CH4；PWM_ERR_PIN（-3）表示引脚映射不符。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 PWM_Status PWM_Capture_Init(PWM_CHANNEL_Name channel, PIN_Name pin,
 PWM_CaptureEdge edge)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 PWM_CaptureState *state;
 PWM_RemapMode remap;
 uint32_t timer_clock;
 uint32_t divider;
 uint32_t filter;

 if (info == NULL || (edge != PWM_CAPTURE_RISING &&
 edge != PWM_CAPTURE_FALLING))
 {
 return PWM_ERR_PARAM;
 }
 if (info->ch_index != 1U && info->ch_index != 2U)
 {
 return PWM_ERR_UNSUPPORTED;
 }
 if (!PWM_PinMatches(info, pin, &remap)) return PWM_ERR_PIN;

 timer_clock = PWM_GetTimerClock(info->tim);
 divider = (timer_clock + (PWM_CAPTURE_TICK_HZ / 2U)) /
 PWM_CAPTURE_TICK_HZ;
 if (divider == 0U || divider > 65536U) return PWM_ERR_PARAM;

 PWM_ApplyRemap(info, remap);
 PWM_EnableTimerClock(info->tim);
 PWM_ConfigCaptureGPIO(pin);

 info->tim->CR1 &= ~TIM_CR1_CEN;
 info->tim->CR1 = 0U;
 info->tim->CR2 = 0U;
 info->tim->SMCR = 0U;
 info->tim->DIER = 0U;
 info->tim->CCER = 0U;
 info->tim->CCMR1 = 0U;
 info->tim->CCMR2 = 0U;
 info->tim->CNT = 0U;
 info->tim->PSC = divider - 1U;
 info->tim->ARR = 0xFFFFU;

 filter = PWM_CAPTURE_FILTER & 0x0FU;
 if (info->ch_index == 1U)
 {
 info->tim->CCMR1 = TIM_CCMR1_CC1S_0 | TIM_CCMR1_CC2S_1 |
 (filter << TIM_CCMR1_IC1F_Pos) |
 (filter << TIM_CCMR1_IC2F_Pos);
 info->tim->CCER = TIM_CCER_CC1E | TIM_CCER_CC2E;
 if (edge == PWM_CAPTURE_RISING)
 info->tim->CCER |= TIM_CCER_CC2P;
 else
 info->tim->CCER |= TIM_CCER_CC1P;
 info->tim->SMCR = TIM_SMCR_TS_2 | TIM_SMCR_TS_0 | TIM_SMCR_SMS_2;
 }
 else
 {
 info->tim->CCMR1 = TIM_CCMR1_CC2S_0 | TIM_CCMR1_CC1S_1 |
 (filter << TIM_CCMR1_IC1F_Pos) |
 (filter << TIM_CCMR1_IC2F_Pos);
 info->tim->CCER = TIM_CCER_CC1E | TIM_CCER_CC2E;
 if (edge == PWM_CAPTURE_RISING)
 info->tim->CCER |= TIM_CCER_CC1P;
 else
 info->tim->CCER |= TIM_CCER_CC2P;
 info->tim->SMCR = TIM_SMCR_TS_2 | TIM_SMCR_TS_1 | TIM_SMCR_SMS_2;
 }

 state = &PWM_CAPTURE_STATE[info->tim_index];
 state->channel = channel;
 state->tim = info->tim;
 state->tick_hz = timer_clock / divider;
 state->period_ticks = 0U;
 state->active_ticks = 0U;
 state->main_channel = info->ch_index;
 state->initialized = 1U;
 state->primed = 0U;
 state->fresh = 0U;
 state->edge = edge;

 info->tim->EGR = TIM_EGR_UG;
 info->tim->SR = 0U;
 info->tim->CR1 |= TIM_CR1_CEN;
 return PWM_OK;
} 
 【代码怎么走通】 
 ① 校验通道存在、边沿合法、通道序号是 CH1 或 CH2（CH3/CH4 返回 PWM_ERR_UNSUPPORTED ）、引脚与通道匹配。 
 ② 按 PWM_CAPTURE_TICK_HZ （默认 1 MHz）算分频： divider = (timer_clock + tick/2) / tick ，超过 16 位返回参数错误。分频后的计数时钟就是测量的时间基准。 
 ③ 配置 AFIO 映射、开定时器时钟、把引脚配成浮空输入（ PWM_ConfigCaptureGPIO ），再清 CR1/CR2/SMCR/DIER/CCER/CCMR/CNT，PSC 写分频值、ARR 写 0xFFFF。 
 ④ 用一对通道配合测一路信号：CH1 为主（作周期基准）时，CCMR1 让 CH1 直连 TI1、CH2 间接接 TI1；CH2 为主时反过来。两路都使能，沿的极性由 edge 决定（主通道记周期，另一路在反相边沿锁存）。 
 ⑤ SMCR 配成从模式复位（SMS=100，触发选 TI1 或 TI2），每次周期起始边沿把计数器清零，于是 CCR 里直接得到周期与半周期 ticks。 
 ⑥ 保存上下文（定时器、时钟频率、主通道、边沿），置 initialized=1 ， primed=0 表示第一个边沿还不算完整周期。最后 EGR=UG 装载、 SR=0 、 CR1|=CEN 启动。 
 【注意点】 
 — 一对捕获通道被独占：初始化 CH1 后 CH2 也归捕获用，不能再拿 CH2 输出 PWM；把同一定时器重新初始化为 PWM 输出会作废这次捕获。 
 — 默认 1 MHz 计数、16 位 ARR，最多测约 65.5 ms 的周期（约 15 Hz 以上）；更低的频率会溢出。 
 — 数字滤波值由 PWM_CAPTURE_FILTER （默认 4）决定，写进 IC1F/IC2F；干扰大时可调整这个宏。 
 — PWM_ApplyRemap 会把所用引脚切到对应映射，因此rx脚的 AFIO 映射状态也会改变，注意与其他外设共用时的冲突。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB2ENR.AFIOEN、定时器时钟位 
 1 
 使能映射与定时器时钟 
 
 GPIOx->CRL / CRH 
 浮空输入 
 捕获脚设为输入 
 
 AFIO->MAPR 
 对应重映射值 
 选捕获脚映射 
 
 TIMx->CR1 
 0，末尾置 CEN 
 清配置后启动计数 
 
 TIMx->CR2 / DIER / CCMR 
 0 后按捕获配置 
 清无关位 
 
 TIMx->CCMR1 
 CCxS 直连/间接 + ICxF 滤波 
 CH1/CH2 接同一输入的两条沿 
 
 TIMx->CCER 
 CC1E / CC2E = 1，按边沿置 CCxP 
 使能两路捕获并选极性 
 
 TIMx->SMCR 
 TS + SMS=复位模式 
 周期起始沿复位计数器 
 
 TIMx->PSC / ARR 
 divider−1 / 0xFFFF 
 1 MHz 基准与最大量程 
 
 TIMx->EGR.UG / SR 
 1 / 0 
 装载并清标志 
 
 【换成 HAL 库怎么写】用输入捕获模式配置 
 TIM_IC_InitTypeDef ic = {0};
HAL_TIM_IC_Init(&htim);
ic.ICPolarity = TIM_ICPOLARITY_RISING;
ic.ICSelection = TIM_ICSELECTION_DIRECTTI;
ic.ICFilter = 4;
HAL_TIM_IC_ConfigChannel(&htim, &ic, TIM_CHANNEL_1);
HAL_TIM_IC_Start_IT(&htim, TIM_CHANNEL_1); 
 HAL 要应用自己配复位从模式和另一路捕获；天问库把"PWM 输入"这套双通道配置一次做好，调用方只需读结果。 
 5 读取捕获 
 【积木】读取捕获积木，下拉选"是否有新数据 / 周期 / 频率 / 占空比"，依次返回一次完整周期是否就绪、周期计数值、换算后的 Hz 频率与 0～1000 千分比占空比。 
 
 【图形块生成的源码】 
 PWM_Capture_Available(TIM2_CH1) // 下拉"是否有新数据" 
 函数说明 ：轮询是否得到一组新的完整周期和有效时间，再决定何时读取测量结果。适合在主循环里按新数据刷新显示，避免反复处理同一周期。 
 • channel ：初始化时使用的输入捕获通道。 
 • 返回值 ：非零表示已有一组新的完整捕获数据；0 表示尚无新数据或通道未配置为有效捕获。它是新数据标志，不是频率或占空比数值。 
 PWM_Capture_Read(TIM2_CH1) // 下拉"周期" 
 函数说明 ：读取最近一组完整 PWM 周期的计数值，适合直接分析周期；本工程捕获计数基准约为 1 MHz，通常约 1 个计数代表 1 μs。调用会消费"新数据"标志。 
 • channel ：已初始化的输入捕获通道。 
 • 返回值 ：返回完整周期的计数值；0 表示尚无未读取的新周期或通道无效。它是计数值，不是 Hz；同一次数据读取后再次调用，没有新捕获时返回 0。 
 PWM_Capture_GetFrequency(TIM2_CH1) // 下拉"频率" 
 函数说明 ：直接获取 SDK 根据最近捕获周期和实际捕获时钟算出的频率。需要以 Hz 显示输入 PWM 时使用，可与周期计数互相核对。 
 • channel ：已配置的输入捕获通道。 
 • 返回值 ：返回最近一次有效周期换算出的整数 Hz；0 表示没有有效周期或通道无效。它读取保存的最近测量值，不是新的捕获事件计数。 
 PWM_Capture_GetDuty(TIM2_CH1) // 下拉"占空比" 
 函数说明 ：根据最近一组有效高低电平时间计算占空比。监测输入 PWM 的调速指令或回采自己的输出时使用；结果与输出接口一样采用千分比。 
 • channel ：已配置的输入捕获通道。 
 • 返回值 ：返回 0～1000 的占空比，500 表示约 50%；没有有效周期或通道无效时返回 0。0 也可能表示有效的零占空比，应结合捕获状态解释。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 uint8_t PWM_Capture_Available(PWM_CHANNEL_Name channel)
{
 return PWM_Capture_Update(PWM_Capture_GetState(channel));
}

uint32_t PWM_Capture_Read(PWM_CHANNEL_Name channel)
{
 PWM_CaptureState *state = PWM_Capture_GetState(channel);
 if (state == NULL) return 0U;
 (void)PWM_Capture_Update(state);
 if (!state->fresh) return 0U;
 state->fresh = 0U;
 return state->period_ticks;
}

uint32_t PWM_Capture_GetFrequency(PWM_CHANNEL_Name channel)
{
 PWM_CaptureState *state = PWM_Capture_GetState(channel);
 if (state == NULL) return 0U;
 (void)PWM_Capture_Update(state);
 if (state->period_ticks == 0U) return 0U;
 return (state->tick_hz + (state->period_ticks / 2U)) /
 state->period_ticks;
}

uint16_t PWM_Capture_GetDuty(PWM_CHANNEL_Name channel)
{
 PWM_CaptureState *state = PWM_Capture_GetState(channel);
 uint64_t duty;

 if (state == NULL) return 0U;
 (void)PWM_Capture_Update(state);
 if (state->period_ticks == 0U) return 0U;

 duty = ((uint64_t)state->active_ticks * PWM_DUTY_MAX +
 (state->period_ticks / 2U)) / state->period_ticks;
 if (duty > PWM_DUTY_MAX) duty = PWM_DUTY_MAX;
 return (uint16_t)duty;
} 
 四个函数都先调 PWM_Capture_Update ，它读 SR 的标志、算周期与有效电平 ticks，是这一组函数共用的内部核心： 
 static uint8_t PWM_Capture_Update(PWM_CaptureState *state)
{
 uint32_t main_flag;
 uint32_t clear_flags;
 uint32_t period;
 uint32_t edge_ticks;

 if (state == NULL || !state->initialized) return 0U;

 main_flag = (state->main_channel == 1U) ? TIM_SR_CC1IF : TIM_SR_CC2IF;
 if ((state->tim->SR & main_flag) == 0U) return state->fresh;

 if (state->main_channel == 1U)
 {
 period = state->tim->CCR1;
 edge_ticks = state->tim->CCR2;
 }
 else
 {
 period = state->tim->CCR2;
 edge_ticks = state->tim->CCR1;
 }

 clear_flags = TIM_SR_CC1IF | TIM_SR_CC2IF;
#if defined(TIM_SR_CC1OF) && defined(TIM_SR_CC2OF)
 clear_flags |= TIM_SR_CC1OF | TIM_SR_CC2OF;
#endif
 state->tim->SR &= ~clear_flags;

 if (!state->primed)
 {
 state->primed = 1U;
 return state->fresh;
 }
 if (period == 0U) return state->fresh;

 state->period_ticks = period;
 if (state->edge == PWM_CAPTURE_RISING)
 {
 state->active_ticks = (edge_ticks <= period) ? edge_ticks : period;
 }
 else
 {
 state->active_ticks = (edge_ticks <= period) ?
 (period - edge_ticks) : 0U;
 }
 state->fresh = 1U;
 return 1U;
} 
 【代码怎么走通】 
 ① 四个下拉项共用一份捕获上下文： PWM_Capture_GetState 按通道查到已初始化的那一路，再统一调 PWM_Capture_Update 。它测主通道的 CCxIF，没有新捕获就返回上次的 fresh ；有标志则读两个 CCR（主通道 CCR 是周期 ticks，另一通道是边沿位置 ticks），随后清 CC1IF/CC2IF 与溢出标志 CC1OF/CC2OF。 
 ② 第一个边沿只用来 primed=1 ，不算完整周期；从第二个边沿起，把周期写进 period_ticks ，按边沿极性把边沿 ticks 换算成高电平 ticks（下降沿基准要用周期减去边沿值），置 fresh=1 。 
 ③ "是否有新数据"（ PWM_Capture_Available ）直接把 Update 的返回值交出去，只回答有没有新完整周期，不消费 fresh 。 
 ④ "周期"（ PWM_Capture_Read ）先 Update，再查 fresh ：为 0 返回 0；否则清 fresh 后返回 period_ticks ，一个周期的数据只取走一次。返回值是计数 ticks，默认基准 1 MHz，所以数值上等于微秒数，不是 Hz。 
 ⑤ "频率"（ PWM_Capture_GetFrequency ）用保存的 tick_hz 除以周期 ticks，加半个 ticks 做四舍五入得 Hz，不消费 fresh ，同一周期可反复调用。默认 tick_hz = 1 MHz ，等价于 1000000 / period_us 。 
 ⑥ "占空比"（ PWM_Capture_GetDuty ）用 64 位运算算 active_ticks × 1000 / period_ticks ，加半个周期做四舍五入并钳到 1000，返回与输出同刻度的千分比，可直接喂给占空比更新积木；同样不消费 fresh 。 
 【注意点】 
 — PWM_Capture_Update 本身会清捕获标志，所以多次调用不会重复处理同一次捕获。 
 — 第一个周期没有结果，启动后先读到 0 是正常的。 
 — fresh 一旦被 PWM_Capture_Read （"周期"）读取消费就清 0，要再来一个新周期才会重新置 1； PWM_Capture_GetFrequency （"频率"）与 PWM_Capture_GetDuty （"占空比"）不消费 fresh ，同一组捕获值可以反复读。要先判 PWM_Capture_Available 再读是常见写法，但不能指望它重复返回同一个值。 
 — 有效电平是"高电平" ticks：若边沿选的是下降沿，库内部用周期减去捕获值做换算。 
 — 默认 1 MHz 计数、16 位 ARR，约 15 Hz 以下会溢出，读数为 0 时要结合初始化状态判断。 
 — 占空比返回 0～1000 千分比，不是百分数，也不是 ticks；用 64 位中间量避免 ticks × 1000 溢出 32 位。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->SR.CC1IF / CC2IF 
 读 
 Update 判断是否有新捕获 
 
 TIMx->SR.CC1IF / CC2IF / CC1OF / CC2OF 
 清 0 
 Update 清本次捕获与溢出标志 
 
 TIMx->CCR1 / CCR2 
 读 
 取周期与边沿位置 ticks 
 
 上下文 period_ticks / fresh 
 "周期"读后清 fresh 
 取走一个已就绪的周期值 
 
 上下文 tick_hz / period_ticks 
 "频率"读 
 用计数频率与周期 ticks 算 Hz 
 
 上下文 active_ticks / period_ticks 
 "占空比"读 
 用高电平 ticks 与周期 ticks 算千分比 
 
 【换成 HAL 库怎么写】自己判标志、读值、清标志再换算 
 if (__HAL_TIM_GET_FLAG(&htim, TIM_FLAG_CC1)) {
 uint32_t period = HAL_TIM_ReadCapturedValue(&htim, TIM_CHANNEL_1);
 uint32_t high = HAL_TIM_ReadCapturedValue(&htim, TIM_CHANNEL_2);
 __HAL_TIM_CLEAR_FLAG(&htim, TIM_FLAG_CC1);
 uint32_t hz = period ? (1000000U + period / 2U) / period : 0U;
 uint32_t duty = period ? (high * 1000U + period / 2U) / period : 0U;
} 
 HAL 要自己判断标志、读值、清标志，还要按边沿极性换算高电平 ticks、自己做 Hz 与千分比换算；天问库把这一串封装进 PWM_Capture_Update ，再给四个下拉项各备好结果。 
 6 写比较值 
 【积木】输出比较写入积木，选择通道并填入要写进 CCR 的原始比较值。 
 
 【图形块生成的源码】 
 PWM_Compare_Set(TIM2_CH1, (uint32_t)(3600)); 
 函数说明 ：直接写入输出通道的 CCR 原始比较值，适合已经按 PSC/ARR 算好比较门限的场景。它与 PWM_Duty_Update 的千分比参数不同，调用前应读出 ARR 或确认当前周期。 
 • channel ：已配置的 PWM 输出通道。
 • compare ：原始 CCR 值，不超过当前 ARR+1。 
 • 返回值 ：PWM_OK（0）表示 CCR 已写入；PWM_ERR_PARAM（-2）表示通道无效或 compare 超出当前 ARR+1。返回值不是写入后的 CCR，可用 PWM_Compare_Get 读取。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 PWM_Status PWM_Compare_Set(PWM_CHANNEL_Name channel, uint32_t compare)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 volatile uint32_t *ccr;

 if (info == NULL) return PWM_ERR_PARAM;
 if (compare > (info->tim->ARR + 1U)) return PWM_ERR_PARAM;

 ccr = PWM_GetCCR(info->tim, info->ch_index);
 if (ccr == NULL) return PWM_ERR_PARAM;
 *ccr = compare;
 return PWM_OK;
} 
 【代码怎么走通】 
 ① 查通道信息，无效返回参数错误。 
 ② 用 原始比较值 的尺度校验上限： compare 不得大于 ARR + 1 。允许等于 ARR+1 是因为 PWM 模式下这个值代表持续有效（100%）。 
 ③ PWM_GetCCR 取 CCR 地址，直接写入 compare。这是"输出比较"视角下的写，不做千分比换算——与 PWM_Duty_Update 的区别就在这里。 
 【注意点】 
 — 参数单位是 CCR 计数，不是千分比。想按 0～1000 设占空比请用 PWM_Duty_Update 。 
 — 通道必须先由 PWM_Init 配成 PWM 输出；否则写 CCR 也不会有预期的波形。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->ARR 
 读 
 取上限 ARR+1 做参数校验 
 
 TIMx->CCR1~4 
 compare 
 写入原始比较值 
 
 【换成 HAL 库怎么写】直接写比较值 
 __HAL_TIM_SET_COMPARE(&htim, TIM_CHANNEL_1, compare); 
 两者都是写 CCRx；HAL 宏不做范围检查，天问库多了一道上限校验。 
 7 输出比较读取 
 【积木】输出比较读取积木，下拉选"比较值 / 匹配标志"，分别返回当前 CCR 原始比较值与是否发生过比较匹配。 
 
 【图形块生成的源码】 
 PWM_Compare_Get(TIM2_CH1) // 下拉"比较值" 
 函数说明 ：读取当前 CCR 原始值，用于核对输出比较门限或从寄存器确认占空比换算结果。 
 • channel ：要查看的 PWM 通道。 
 • 返回值 ：返回该通道当前的 CCR 值；通道无效时返回 0。CCR 为 0 也可以是有效配置，所以它不能独立用来判断通道是否初始化。 
 PWM_Compare_Available(TIM2_CH1) // 下拉"匹配标志" 
 函数说明 ：轮询该通道的比较匹配标志。需要在计数值到达 CCR 时执行一次处理的程序先查它，再处理并清除标志。 
 • channel ：要查询匹配标志的通道。 
 • 返回值 ：1 表示对应比较标志已置位；0 表示未置位或通道无效。它表示发生过比较事件，不是比较值或匹配次数。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 uint32_t PWM_Compare_Get(PWM_CHANNEL_Name channel)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 volatile uint32_t *ccr;

 if (info == NULL) return 0U;
 ccr = PWM_GetCCR(info->tim, info->ch_index);
 return (ccr == NULL) ? 0U : *ccr;
}

uint8_t PWM_Compare_Available(PWM_CHANNEL_Name channel)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 uint32_t flag;

 if (info == NULL) return 0U;
 flag = PWM_GetCompareFlag(info->ch_index);
 if (flag == 0U) return 0U;
 return ((info->tim->SR & flag) != 0U) ? 1U : 0U;
} 
 【代码怎么走通】 
 ① "比较值"（ PWM_Compare_Get ）先查通道，无效返回 0；再由 PWM_GetCCR 取 CCR1～CCR4 的地址，读回当前比较值。返回的是原始 CCR 计数，不是千分比。 
 ② "匹配标志"（ PWM_Compare_Available ）同样先查通道， PWM_GetCompareFlag 把通道序号映射成 TIM_SR_CC1IF～CC4IF；读 TIMx->SR 测对应标志位，置位返回 1，否则 0。此函数只读不清。 
 【注意点】 
 — "比较值"返回 0 既可能是真的写了 0，也可能是通道无效；需要区分时先用其他方式确认通道有效。 
 — 若 CCR 开了预装载，读到的是已生效的值还是刚写入的影子值，取决于读取时刻；一般按"当前生效比较值"理解即可。 
 — "匹配标志"置位后不会自动消失，硬件也不会自动清；处理完匹配事件后要调 PWM_Compare_ClearFlag ，否则会一直读到 1。 
 — PWM 输出模式下 CCR 匹配在每个周期都会发生，标志会反复置起；它更适合输出比较/单次事件场景。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->CCR1~4 
 读 
 "比较值"取当前比较值 
 
 TIMx->SR.CC1IF～CC4IF 
 读 
 "匹配标志"查询比较匹配标志，只读不清 
 
 【换成 HAL 库怎么写】读 CCR 与读标志 
 uint32_t cmp = __HAL_TIM_GET_COMPARE(&htim, TIM_CHANNEL_1);
if (__HAL_TIM_GET_FLAG(&htim, TIM_FLAG_CC1)) { /* 匹配发生 */ } 
 HAL 用两个宏分别读比较值与标志位，清标志还要另调 __HAL_TIM_CLEAR_FLAG ；天问库把查询收在这两个函数里。 
 8 清比较标志 
 【积木】输出比较清标志积木，清除指定通道的比较匹配标志。 
 
 【图形块生成的源码】 
 PWM_Compare_ClearFlag(TIM2_CH1); 
 函数说明 ：处理完一次比较事件后清除该通道的匹配标志，为下次事件做准备。它不改变 CCR，也不停止 PWM 输出。 
 • channel ：要清除匹配标志的通道。 
 • 返回值 ：PWM_OK（0）表示已执行清除；PWM_ERR_PARAM（-2）表示通道无效。返回值是操作状态，不是清除前标志的值。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 PWM_Status PWM_Compare_ClearFlag(PWM_CHANNEL_Name channel)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 uint32_t flag;

 if (info == NULL) return PWM_ERR_PARAM;
 flag = PWM_GetCompareFlag(info->ch_index);
 if (flag == 0U) return PWM_ERR_PARAM;
 info->tim->SR &= ~flag;
 return PWM_OK;
} 
 【代码怎么走通】 
 ① 查通道、把通道序号映射成对应的 CCxIF 掩码。 
 ② 对 TIMx->SR 做 &= ~flag 清掉该位，返回 PWM_OK 。 
 【注意点】 
 — 只清指定通道那一位，其他通道的标志不受影响。 
 — 与 PWM_Capture_Update 里"读后自动清标志"不同，输出比较这条路径必须显式清标志。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->SR.CC1IF～CC4IF 
 0 
 清比较匹配标志 
 
 【换成 HAL 库怎么写】清标志位 
 __HAL_TIM_CLEAR_FLAG(&htim, TIM_FLAG_CC1); 

#### 三、DMA 波形输出 
 【调用链速览】图形块 → 生成的 C++ → PWM_DMA_Start/Stop 与换算、查询接口 → lib/APM32F1xx_PWM.h → TIMx->DIER 触发源 + DMAx_Channely 的 CMAR/CPAR/CNDTR/CCR + TIMx->CCR。CPU 只交代比较值数组与点数，之后由定时器更新/比较事件触发 DMA 逐点改写 CCR。 
 9 DMA 占空比换算 
 【积木】DMA 占空比换算积木，下拉选"单点换算 / 批量换算"：前者把一个 0～1000 千分比换成 16 位 CCR 值，后者把整个千分比数组换成 CCR 数组。 
 
 【图形块生成的源码】 
 PWM_DMA_DutyToCompare(TIM4_CH3, (uint16_t)(500)) // 下拉"单点换算" 
 函数说明 ：把一个 0～1000 千分比值换算为适合 DMA 传入 CCR 的 uint16_t 原始比较值。准备少量波形点或需要理解数组转换结果时使用。 
 • channel ：已经初始化、拥有当前 ARR 的 PWM 通道。
 • duty ：目标占空比千分比，超过 1000 会钳到 1000。 
 • 返回值 ：返回原始 CCR 值，按当前 ARR+1 换算并限制到 16 位；通道无效时返回 0。0 也可对应有效的 0% 占空比，所以应先确认通道有效。 
 PWM_DMA_ConvertDutyBuffer(TIM4_CH3, (const uint16_t *)dutyBuf, (uint16_t *)compareBuf, (uint16_t)(64)); // 下拉"批量换算" 
 函数说明 ：将一整组千分比占空比点转换成原始 CCR 数组，再把转换结果交给 DMA。做呼吸灯或周期性占空比曲线时，先初始化 PWM，再用此函数准备数组。 
 • channel ：已初始化的 PWM 通道。
 • duty_buffer ：输入数组，每项是 0～1000 的千分比值。
 • compare_buffer ：输出数组，至少可容纳 count 个 uint16_t 原始 CCR；DMA 运行期间须保持有效。
 • count ：数组元素数，必须大于 0。 
 • 返回值 ：APM32_DMA_OK（0）表示 count 个点已转换；APM32_DMA_ERROR_INVALID_ARGUMENT（-1）表示通道、指针或 count 无效。返回 0 后才把输出数组交给 PWM_DMA_Start。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 uint16_t PWM_DMA_DutyToCompare(PWM_CHANNEL_Name channel, uint16_t duty)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 uint32_t compare;

 if (info == NULL) return 0U;
 if (duty > PWM_DUTY_MAX) duty = PWM_DUTY_MAX;
 compare = ((info->tim->ARR + 1U) * duty) / PWM_DUTY_MAX;
 /* A 16-bit DMA transfer cannot encode 65536; 65535 is effectively 100%. */
 if (compare > 0xFFFFU) compare = 0xFFFFU;
 return (uint16_t)compare;
}

int PWM_DMA_ConvertDutyBuffer(PWM_CHANNEL_Name channel,
 const uint16_t *duty_buffer,
 uint16_t *compare_buffer, uint16_t count)
{
 uint16_t i;
 if (PWM_GetInfo(channel) == NULL || duty_buffer == NULL ||
 compare_buffer == NULL || count == 0U)
 {
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }
 for (i = 0U; i < count; i++)
 {
 compare_buffer[i] = PWM_DMA_DutyToCompare(channel, duty_buffer[i]);
 }
 return APM32_DMA_OK;
} 
 【代码怎么走通】 
 ① "单点换算"（ PWM_DMA_DutyToCompare ）查通道，无效返回 0；千分比超过 1000 钳位。按当前 ARR 算 (ARR+1)×duty/1000 。DMA 以 16 位搬运，无法表示 65536，所以结果大于 0xFFFF 时钳到 65535（等效 100% 占空比），再强转 16 位返回。 
 ② "批量换算"（ PWM_DMA_ConvertDutyBuffer ）先校验通道、两个数组指针和点数，任一非法返回 APM32_DMA_ERROR_INVALID_ARGUMENT ；然后逐点调用 PWM_DMA_DutyToCompare ，把千分比数组换成 CCR 数组，返回 DMA 成功码。 
 【注意点】 
 — 换算依赖当前 ARR：必须先 PWM_Init 建立频率，再换算 DMA 数组；改频率后原来的 CCR 数组不再对应原来的占空比，要重新换算。 
 — 16 位钳制是本函数与 PWM_Duty_Update 的关键差别：后者写 32 位 CCR 可以放 ARR+1=65536，DMA 的 16 位传输做不到。 
 — 两个数组都要在调用期间有效，且目标数组至少能放 count 个 16 位数。 
 — 不要在 PWM_DMA_Start 播放中改写正在被 DMA 读的数组。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->ARR 
 读 
 单点换算取当前周期作换算分母 
 
 TIMx->ARR 
 读 
 批量换算每个点时取当前周期 
 
 返回值 / 内存 compare_buffer[] 
 0～0xFFFF / 换算后的 CCR 
 供 DMA 搬运的值，不直接写寄存器 
 
 【换成 HAL 库怎么写】自己换算后交给 DMA 
 uint16_t ccr = (uint16_t)((__HAL_TIM_GET_AUTORELOAD(&htim) + 1U) * duty / 1000U);
if (ccr > 0xFFFFU) ccr = 0xFFFFU;
for (uint16_t i = 0; i < count; i++)
 compareBuf[i] = (uint16_t)(((htim.Instance->ARR + 1U) * dutyBuf[i]) / 1000U); 
 HAL 不提供千分比换算，需自己算并做 16 位钳位；批量换算也只是把单点换算放进循环。 
 10 启动 DMA 波形 
 【积木】DMA 启动积木，选通道、CCR 数组、点数、触发源（更新/比较）与是否循环。 
 
 【图形块生成的源码】 
 PWM_DMA_Start(TIM4_CH3, (const uint16_t *)compareBuf, (uint16_t)(64), PWM_DMA_TRIGGER_UPDATE, 1U, 0, 0); 
 函数说明 ：让 DMA 在定时器事件到来时依次把数组元素写入 CCR。做无需 CPU 逐点写寄存器的呼吸灯或波形时使用；先调用 PWM_Init，并让 compare_buffer 在传输期间持续有效。 
 • channel ：已经启动 PWM 的通道。
 • compare_buffer ：原始 uint16_t CCR 数组，不是千分比数组；每项必须在所选触发方式允许的比较范围内。
 • count ：数组长度，必须大于 0。
 • trigger ：PWM_DMA_TRIGGER_UPDATE 按周期边界更新；PWM_DMA_TRIGGER_COMPARE 在所选通道的比较事件触发，须有对应 DMA 映射。
 • circular ：非零表示数组循环播放，0 表示传完一次结束。
 • callback ：可选 DMA 事件回调，不需要可传 0。
 • user_data ：回调附带的用户指针，不需要可传 0。 
 • 返回值 ：APM32_DMA_OK（0）表示 DMA 已启动；-1 表示参数或比较值不合法，-2 表示通道 DMA 正忙，-4 表示请求映射不支持，-6 表示定时器未运行；资源申请与传输配置还可能返回其他 APM32_DMA_Result 负值。返回 0 表示任务启动，完成情况可再查运行状态。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 int PWM_DMA_Start(PWM_CHANNEL_Name channel, const uint16_t *compare_buffer,
 uint16_t count, PWM_DMA_Trigger trigger, uint8_t circular,
 APM32_DMA_Callback callback, void *user_data)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 PWM_DMA_State *state;
 APM32_DMA_Channel dma_channel;
 volatile uint32_t *ccr;
 uint32_t request_mask;
 uint32_t compare_limit;
 uint16_t i;
 int result;

 if (info == NULL || compare_buffer == NULL || count == 0U ||
 (trigger != PWM_DMA_TRIGGER_UPDATE &&
 trigger != PWM_DMA_TRIGGER_COMPARE))
 {
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }
 state = &PWM_DMA_STATE[(uint32_t)channel];
 if (state->running) return APM32_DMA_ERROR_BUSY;
 if ((info->tim->CR1 & TIM_CR1_CEN) == 0U)
 return APM32_DMA_ERROR_TRANSFER;
 compare_limit = info->tim->ARR +
 ((trigger == PWM_DMA_TRIGGER_UPDATE) ? 1U : 0U);
 for (i = 0U; i < count; i++)
 {
 if ((uint32_t)compare_buffer[i] > compare_limit)
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }

 result = PWM_DMA_GetChannel(channel, trigger, &dma_channel);
 if (result != APM32_DMA_OK) return result;
 ccr = PWM_GetCCR(info->tim, info->ch_index);
 if (ccr == NULL) return APM32_DMA_ERROR_INVALID_ARGUMENT;
 if (trigger == PWM_DMA_TRIGGER_COMPARE && *ccr > info->tim->ARR)
 return APM32_DMA_ERROR_INVALID_ARGUMENT;

 request_mask = (trigger == PWM_DMA_TRIGGER_UPDATE) ? TIM_DIER_UDE :
 PWM_DMA_GetCompareRequestMask(info->ch_index);
 if (request_mask == 0U) return APM32_DMA_ERROR_UNSUPPORTED;

 result = DMA_Claim(dma_channel, APM32_DMA_OWNER_TIMER);
 if (result != APM32_DMA_OK) return result;

 state->channel = channel;
 state->tim = info->tim;
 state->dma_channel = dma_channel;
 state->request_mask = request_mask;
 state->count = count;
 state->running = 1U;
 state->circular = circular ? 1U : 0U;
 state->result = APM32_DMA_OK;
 state->callback = callback;
 state->user_data = user_data;

 info->tim->DIER &= ~request_mask;
 result = DMA_PeripheralTransferStart(
 dma_channel, APM32_DMA_OWNER_TIMER, (volatile void *)ccr,
 (void *)compare_buffer, count, APM32_DMA_WIDTH_16BIT,
 APM32_DMA_MEMORY_TO_PERIPHERAL, 1U, state->circular,
 PWM_DMA_InternalCallback, state);
 if (result != APM32_DMA_OK)
 {
 state->running = 0U;
 state->result = result;
 state->callback = (APM32_DMA_Callback)0;
 state->user_data = (void *)0;
 (void)DMA_Release(dma_channel, APM32_DMA_OWNER_TIMER);
 return result;
 }

 info->tim->DIER |= request_mask;
 return APM32_DMA_OK;
} 
 【代码怎么走通】 
 ① 参数校验：通道、数组、点数、触发源；若该通道已在播放返回 BUSY ，定时器没在计数返回 TRANSFER ——所以必须先 PWM_Init 启动输出。 
 ② 按触发源定比较值上限：UPDATE 触发允许到 ARR+1，COMPARE 触发只允许到 ARR；逐点检查数组，越界返回参数错误。 
 ③ PWM_DMA_GetChannel 按芯片 DMA 请求表选固定通道：UPDATE 触发按时器选（TIM1→DMA1_CH5、TIM2→DMA1_CH2、TIM3→DMA1_CH3、TIM4→DMA1_CH7 等）；COMPARE 触发按具体通道选（TIM1_CH1→DMA1_CH2 等），TIM3_CH2 与 TIM4_CH4 没有独立请求，返回不支持。 
 ④ request_mask 决定开哪个 DMA 请求：UPDATE 用 TIM_DIER_UDE，COMPARE 用对应通道的 CCxDE；掩码为 0 说明该通道不支持，返回不支持。 
 ⑤ DMA_Claim 向公共 DMA 管理器申请通道占用，防止与串口、ADC 等冲突。 
 ⑥ 填好上下文（通道、定时器、DMA 通道、掩码、点数、循环标志、回调、用户数据）。 
 ⑦ 先清掉 TIMx->DIER 的请求位，再调 DMA_PeripheralTransferStart 配置 DMA：目标 CCR、源数组、16 位宽、内存到外设、循环/单次，回调是 PWM_DMA_InternalCallback 。 
 ⑧ 启动失败时回滚运行标志、结果、回调，归还 DMA 通道；成功才置 TIMx->DIER 的请求位，让定时器开始发 DMA 请求。顺序是先就绪 DMA、再开请求，避免请求先到而 DMA 没配好。 
 【注意点】 
 — 必须先 PWM_Init 启动定时器；直接调用会返回 APM32_DMA_ERROR_TRANSFER 。 
 — 数组里放的是原始 CCR 值，不是千分比；用 PWM_DMA_ConvertDutyBuffer 换算。 
 — 数组在 DMA 停止前必须保持有效，不能是局部自动变量。循环模式下永不自动停止，要一直有效到 PWM_DMA_Stop 。 
 — COMPARE 触发只在芯片请求表提供了独立 CHx 映射的通道上可用；TIM3_CH2 与 TIM4_CH4 不支持。若当前 CCR 已等于 ARR+1（无匹配），COMPARE 触发也起不来。 
 — 图形块把 callback 与 user_data 都传 0，也就是不注册回调；需要完成/错误处理时要自己写这两个参数。 
 — 返回的错误码： -1 通用失败、 -2 参数无效、 -3 忙（已在运行）、 -4 不支持该通道或触发、 -5 传输错误。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->CR1.CEN 
 读，须为 1 
 确认定时器已运行 
 
 TIMx->DIER.UDE 或 CCxDE 
 先清后置 1 
 允许定时器向 DMA 发请求 
 
 TIMx->CCR1~4 
 读 
 校验 COMPARE 触发的起始条件 
 
 DMAx_Channely->CMAR 
 compare_buffer 地址 
 DMA 数据源 
 
 DMAx_Channely->CPAR 
 CCR 地址 
 DMA 目标 
 
 DMAx_Channely->CNDTR 
 count 
 传输点数 
 
 DMAx_Channely->CCR 
 16 位、内存到外设、循环位、EN=1 
 搬运方式并启动 
 
 【换成 HAL 库怎么写】用定时器 DMA 接口 
 HAL_TIM_PWM_Start_DMA(&htim, TIM_CHANNEL_3, (uint32_t *)compareBuf, count); 
 HAL 一条调用完成启动，但通道映射、占用管理、越界检查由用户或 CubeMX 配置负责；天问库把这些规则收在 PWM_DMA_Start 里。 
 11 停止 DMA 波形 
 【积木】DMA 停止积木，选择通道停止正在进行的 PWM DMA。 
 
 【图形块生成的源码】 
 PWM_DMA_Stop(TIM4_CH3); 
 函数说明 ：准备更换波形数组或结束自动更新时停止 DMA，并释放所用通道；停止后可安全更换数组内容。 
 • channel ：要结束 DMA 更新的 PWM 通道。 
 • 返回值 ：APM32_DMA_OK（0）表示停止完成或原本未运行；-1 表示通道无效；DMA 停止或释放失败时返回相应负值。手动停止会把"最近结果"记录为传输中止状态，需结合主动停止这一操作理解。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 int PWM_DMA_Stop(PWM_CHANNEL_Name channel)
{
 const PWM_ChannelInfo *info = PWM_GetInfo(channel);
 PWM_DMA_State *state;
 int result;
 int release_result;

 if (info == NULL) return APM32_DMA_ERROR_INVALID_ARGUMENT;
 state = &PWM_DMA_STATE[(uint32_t)channel];
 if (!state->running) return APM32_DMA_OK;

 state->tim->DIER &= ~state->request_mask;
 result = DMA_Stop(state->dma_channel, APM32_DMA_OWNER_TIMER);
 state->running = 0U;
 state->result = (result == APM32_DMA_OK) ?
 APM32_DMA_ERROR_TRANSFER : result;
 state->callback = (APM32_DMA_Callback)0;
 state->user_data = (void *)0;
 release_result = DMA_Release(state->dma_channel, APM32_DMA_OWNER_TIMER);
 if (result == APM32_DMA_OK && release_result != APM32_DMA_OK)
 result = release_result;
 return result;
} 
 【代码怎么走通】 
 ① 查通道，无效返回参数错误；若本来就没在跑，直接返回成功。 
 ② 先清 TIMx->DIER 的 DMA 请求位，切断新的请求；再调 DMA_Stop 停 DMA 通道。 
 ③ 清运行标志、记录结果、清回调与用户数据；调 DMA_Release 归还 DMA 通道占用。 
 ④ 停止成功而归还失败时，返回归还的错误码，保证占用状态不被静默忽略。 
 【注意点】 
 — 主动停止时把结果记为 -5 传输错误，这是给回调/查询用的"非正常完成"标记，不代表 DMA_Stop 失败。 
 — 停止之后数组就可以释放或改写了；这也是循环模式下唯一安全的改数组时机。 
 — 定时器本身没有被停止，PWM 输出仍按最后的 CCR 继续产生波形；要停波形得另调 PWM_Disable 或重新配置。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->DIER.UDE 或 CCxDE 
 0 
 先切断 DMA 请求 
 
 DMAx_Channely->CCR.EN 
 0 
 停 DMA 通道 
 
 运行状态 running / callback / user_data 
 0 
 软件标志与回调清理 
 
 【换成 HAL 库怎么写】停掉定时器 DMA 
 HAL_TIM_PWM_Stop_DMA(&htim, TIM_CHANNEL_3); 
 HAL 会清 DIER 的请求位并停 DMA；天问库还额外做了通道占用归还。 
 12 DMA 状态读取 
 【积木】DMA 状态读取积木，下拉选"是否运行中 / 剩余量 / 传输位置 / 结果"，分别返回播放任务状态、本轮剩余点数、当前数组下标与最近一次 DMA 完成码。 
 
 【图形块生成的源码】 
 PWM_DMA_IsRunning(TIM4_CH3) // 下拉"是否运行中" 
 函数说明 ：确认指定通道的 DMA 波形任务是否仍在执行。决定是否能更换数组、是否需要停止，或是否应等待单次波形结束时使用。 
 • channel ：正在查询的 PWM 通道。 
 • 返回值 ：非零表示 DMA 仍运行；0 表示已结束、未启动或通道无效。它不代表当前占空比，也不表示已传输了多少点。 
 PWM_DMA_GetRemaining(TIM4_CH3) // 下拉"剩余量" 
 函数说明 ：查看本轮 DMA 数组还有多少点尚未搬运到 CCR。用于显示进度或判断循环播放中的当前位置。 
 • channel ：DMA 对应的 PWM 通道。 
 • 返回值 ：返回本轮剩余元素数；DMA 未运行或通道无效时返回 0。循环模式下数值会随每轮重新变化，不能当作累计播放点数。 
 PWM_DMA_GetTransferIndex(TIM4_CH3) // 下拉"传输位置" 
 函数说明 ：查询本轮 DMA 已经越过数组中的多少个位置。需要在软件界面显示波形进度时，与数组长度一起使用。 
 • channel ：DMA 对应的 PWM 通道。 
 • 返回值 ：返回 count-remaining，运行时范围可到 count；未运行或通道无效时返回 0。它表示本轮位置，不是累计传输次数；循环播放时会回到起点。 
 PWM_DMA_GetLastResult(TIM4_CH3) // 下拉"结果" 
 函数说明 ：在单次 DMA 波形结束后读取最近一次任务的结果，也可在排查 DMA 启动或运行状态时参考。应与 PWM_DMA_IsRunning 和是否主动调用 PWM_DMA_Stop 一起解释。 
 • channel ：要查询最近 DMA 结果的 PWM 通道。 
 • 返回值 ：APM32_DMA_OK（0）表示最近一次单次传输正常结束或当前状态为成功；APM32_DMA_ERROR_TRANSFER（-6）表示运行错误，也会在主动停止成功后作为中止记录；通道无效返回 -1。该值不是当前 CCR。 
 【天问库源码】 lib/APM32F1xx_PWM.h 
 uint8_t PWM_DMA_IsRunning(PWM_CHANNEL_Name channel)
{
 if (PWM_GetInfo(channel) == NULL) return 0U;
 return PWM_DMA_STATE[(uint32_t)channel].running;
}

uint16_t PWM_DMA_GetRemaining(PWM_CHANNEL_Name channel)
{
 PWM_DMA_State *state;
 if (PWM_GetInfo(channel) == NULL) return 0U;
 state = &PWM_DMA_STATE[(uint32_t)channel];
 return state->running ? DMA_GetRemaining(state->dma_channel) : 0U;
}

uint16_t PWM_DMA_GetTransferIndex(PWM_CHANNEL_Name channel)
{
 PWM_DMA_State *state;
 uint16_t remaining;
 if (PWM_GetInfo(channel) == NULL) return 0U;
 state = &PWM_DMA_STATE[(uint32_t)channel];
 if (!state->running || state->count == 0U) return 0U;
 remaining = DMA_GetRemaining(state->dma_channel);
 return (remaining <= state->count) ? (state->count - remaining) : 0U;
}

int PWM_DMA_GetLastResult(PWM_CHANNEL_Name channel)
{
 if (PWM_GetInfo(channel) == NULL)
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 return PWM_DMA_STATE[(uint32_t)channel].result;
} 
 【代码怎么走通】 
 ① "是否运行中"（ PWM_DMA_IsRunning ）查通道存在后，直接返回该通道 DMA 上下文的 running 软件标志：启动成功置 1，停止或完成回调里清 0，全程不读寄存器。 
 ② "剩余量"（ PWM_DMA_GetRemaining ）在 running 为真时调 DMA_GetRemaining 读该 DMA 通道的 CNDTR，返回本轮剩余点数；未运行返回 0。循环模式下 CNDTR 减到 0 后由硬件自动重装初值，所以这是"本轮剩余"，不是整个播放任务的累计剩余。 
 ③ "传输位置"（ PWM_DMA_GetTransferIndex ）同样读 CNDTR，只有 remaining <= count 时才有意义，否则返回 0 避免算出越界下标；再用 count − remaining 反推已搬走的点数，也就是当前数组下标。DMA 不直接暴露下标，只能这样算。 
 ④ "结果"（ PWM_DMA_GetLastResult ）返回上下文里的 result ：启动时置成功码；回调收到完成事件且非循环时置成功，收到错误事件置传输错误；主动停止时置传输错误；启动失败时置失败码。 
 【注意点】 
 — "是否运行中"是"播放任务是否在运行"，不是引脚上有没有电压；DMA 停了，PWM 输出仍按最后 CCR 继续。 
 — "剩余量"和"传输位置"在未运行、通道无效时都返回 0，单看 0 分不清"播完了"和"没在播"，要配合 PWM_DMA_IsRunning 。 
 — CNDTR 属于 DMA 外设，只说明搬运进度，不代表引脚当前电压；"传输位置"是 DMA 访问数组的位置，与引脚实际输出之间还差一次装载。 
 — 循环模式下"传输位置"每轮都会回绕到 0，判断某段数据是否被新数据覆盖，要比较前后两次读到的下标。 
 — "结果"是软件记录的最近一次结果，不是实时硬件状态；下一次启动会重置为成功码。循环模式不会因"播完"而改变结果，因为循环永不完成。 
 — 错误码含义：0 成功、 -2 参数无效、 -3 忙、 -4 不支持、 -5 传输错误。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 上下文 running 
 读 
 "是否运行中"软件标志，不对应寄存器位 
 
 DMAx_Channely->CNDTR 
 读 
 "剩余量"读本轮剩余点数，循环到 0 自动重装 
 
 DMAx_Channely->CNDTR 
 读 
 "传输位置"读本轮剩余点数 
 
 上下文 count 
 读 
 启动时的数组长度，用于反推下标 
 
 上下文 result 
 读 
 "结果"最近一次 DMA 结果的软件记录 
 
 【换成 HAL 库怎么写】查句柄状态、计数器并在回调里记状态 
 if (hdma.State == HAL_DMA_STATE_BUSY) { /* DMA 进行中 */ }
uint16_t remaining = __HAL_DMA_GET_COUNTER(&hdma);
uint16_t idx = count - remaining;
void HAL_TIM_PWM_DMACompleteCallback(TIM_HandleTypeDef *htim) { lastResult = 0; }
void HAL_TIM_PWM_DMAErrorCallback(TIM_HandleTypeDef *htim) { lastResult = -5; } 
 HAL 查句柄状态枚举、自己读计数器并做减法；完成与错误通过回调分发，结果要用户自己存。天问库把这四个查询封成直接的 0/1、数值与完成码。 

#### 四、互补输出与高级配置 
 【调用链速览】图形块 → 生成的 C++ → TIM_ComplementaryPWM_InitNs / TIM_ComplementaryPWM_SetDuty / TIM_AdvancedConfigNs → lib/APM32F1xx_timer.h → 高级定时器 TIM1/TIM8 的 CCER、BDTR、CCR 寄存器。主输出与互补输出共用一套 CCR，死区和刹车都集中在 BDTR 里配置。 
 13 互补 PWM 初始化 
 【积木】互补 PWM 初始化积木，选高级定时器、通道、主/互补引脚、频率、占空比和纳秒死区。 
 
 【图形块生成的源码】 
 TIM_ComplementaryPWM_InitNs(TIM8, TIM_CH1, PC6, PA7, (uint32_t)(1000), (uint16_t)(500), (uint32_t)(500)); 
 函数说明 ：用高级定时器生成主输出及互补输出，并设置两路切换之间的死区。需要驱动半桥等互补信号时先初始化；该函数完成 PWM 输出、互补通道使能和纳秒死区配置。 
 • TIMx ：高级定时器 TIM1 或 TIM8。
 • channel ：互补输出通道 TIM_CH1、TIM_CH2 或 TIM_CH3。
 • main_pin ：主输出脚，如 TIM8_CH1/PC6。
 • comp_pin ：对应互补输出脚，如 TIM8_CH1N/PA7。
 • freq_hz ：PWM 频率，单位 Hz。
 • duty_permille ：0～1000 的初始千分比占空比。
 • deadtime_ns ：请求的死区时间，单位 ns；实际硬件按计数时钟量化。 
 • 返回值 ：TIM_OK（0）表示主、互补输出及死区已配置；TIM_ERR_UNSUPPORTED（-3）表示实例不是高级定时器或选择 CH4；TIM_ERR_PARAM（-2）表示频率、占空比或死区等参数无法配置。 
 【天问库源码】 lib/APM32F1xx_timer.h 
 TIM_Status TIM_ComplementaryPWM_InitNs(TIM_TypeDef *TIMx, TIM_Channel channel,
 PIN_Name main_pin, PIN_Name comp_pin,
 uint32_t freq_hz, uint16_t duty_permille,
 uint32_t deadtime_ns)
{
 uint32_t shift;
 TIM_Status status;

 if (!TIM_IsAdvanced(TIMx) || channel == TIM_CH4)
 {
 return TIM_ERR_UNSUPPORTED;
 }

 status = TIM_PWM_Init(TIMx, channel, main_pin, freq_hz, duty_permille);
 if (status != TIM_OK)
 {
 return status;
 }

 TIM_ConfigPinOutput(comp_pin);
 shift = TIM_ChannelShift(channel);
 TIMx->CCER |= (1UL << (shift + 2U));
 return TIM_AdvancedConfigNs(TIMx, deadtime_ns, 0U, 0U, 1U);
} 
 【代码怎么走通】 
 ① TIM_IsAdvanced 只认 TIM1/TIM8；CH4 没有互补输出，这两种情况返回 TIM_ERR_UNSUPPORTED 。 
 ② 先调 TIM_PWM_Init 按主引脚、频率和千分比把主通道配成 PWM 输出（内部同样做时钟、引脚、PSC/ARR、CCR 与启动）。 
 ③ TIM_ConfigPinOutput(comp_pin) 把互补脚配成输出；按通道算出 CCER 的位移，置 CCxNE （位 2、6、10）使能互补输出。 
 ④ TIM_AdvancedConfigNs 把纳秒死区编码进 BDTR.DTG，固定关刹车（break_enable=0）、关刹车极性高、开自动输出（AOE=1），最后置 MOE。 
 【注意点】 
 — 只有高级定时器的 CH1～CH3 有互补输出，CH4 没有。 
 — 死区时间是 请求值 ，硬件按计数时钟量化到最接近的可表示编码，实际值可能与请求有偏差； TIM_DeadTimeNsToRegister 超范围返回参数错误。 
 — 主/互补引脚必须是一对硬件映射脚，接错脚不会有互补波形。 
 — 初始化时刹车被关闭；需要刹车保护要再调 TIM_AdvancedConfigNs 打开。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB2ENR.TIM1EN / TIM8EN 
 1 
 开高级定时器时钟 
 
 GPIOx->CRL / CRH 
 复用推挽 
 主输出脚与互补脚设为输出 
 
 TIMx->PSC / ARR / CCRx 
 按频率与占空比 
 主通道的周期与占空比 
 
 TIMx->CCER.CC1NE / CC2NE / CC3NE 
 1 
 使能互补输出 
 
 TIMx->BDTR.DTG 
 死区编码 
 设置死区时间 
 
 TIMx->BDTR.AOE / MOE 
 1 / 1 
 自动恢复输出并开主输出 
 
 【换成 HAL 库怎么写】主通道加互补通道 
 HAL_TIM_PWM_Init(&htim);
HAL_TIM_PWM_ConfigChannel(&htim, &oc, TIM_CHANNEL_1);
TIM_BreakDeadTimeConfigTypeDef bdt = {0};
bdt.DeadTime = deadtime_code;
bdt.AutomaticOutput = TIM_AUTOMATICOUTPUT_ENABLE;
HAL_TIMEx_ConfigBreakDeadTime(&htim, &bdt);
HAL_TIM_PWM_Start(&htim, TIM_CHANNEL_1);
HAL_TIMEx_PWMN_Start(&htim, TIM_CHANNEL_1); 
 HAL 要把主通道和互补通道分别启动，死区经 HAL_TIMEx_ConfigBreakDeadTime 配置；天问库一条初始化调用把这几件一起做完。 
 14 互补 PWM 占空比 
 【积木】互补 PWM 占空比积木，选定时器与通道后填入新的千分比。 
 
 【图形块生成的源码】 
 TIM_ComplementaryPWM_SetDuty(TIM8, TIM_CH1, (uint16_t)(300)); 
 函数说明 ：互补输出已经初始化后，仅改变主输出的占空比；互补输出继续受同一通道硬件和死区设置控制。需要扫描功率或测试波形时调用。 
 • TIMx ：已配置互补输出的 TIM1 或 TIM8。
 • channel ：先前初始化的 TIM_CH1～TIM_CH3。
 • duty_permille ：目标千分比占空比，范围 0～1000。 
 • 返回值 ：TIM_OK（0）表示新占空比已写入；TIM_ERR_UNSUPPORTED（-3）表示不是高级定时器或通道为 CH4；TIM_ERR_PARAM（-2）表示占空比或通道参数无效。 
 【天问库源码】 lib/APM32F1xx_timer.h 
 TIM_Status TIM_ComplementaryPWM_SetDuty(TIM_TypeDef *TIMx,
 TIM_Channel channel,
 uint16_t duty_permille)
{
 if (!TIM_IsAdvanced(TIMx) || channel == TIM_CH4)
 {
 return TIM_ERR_UNSUPPORTED;
 }
 return TIM_PWM_SetDuty(TIMx, channel, duty_permille);
} 
 【代码怎么走通】 
 ① 校验是高级定时器且通道不是 CH4，否则返回不支持。 
 ② 转给 TIM_PWM_SetDuty ：按当前 ARR 把千分比换算成 CCR 写进主通道；互补通道共用同一个 CCR 和死区设置，所以互补波形随之改变，不需要单独写。 
 【注意点】 
 — 占空比参数是 0～1000 千分比，不是 CCR 原始值。 
 — 必须在 TIM_ComplementaryPWM_InitNs 之后调用；单独调不会自动建立互补输出。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->ARR 
 读 
 取当前周期做换算 
 
 TIMx->CCR1～CCR3 
 (ARR+1)×duty/1000 
 改写比较值，主/互补占空比一起变 
 
 【换成 HAL 库怎么写】改主通道比较值 
 __HAL_TIM_SET_COMPARE(&htim, TIM_CHANNEL_1, compare); 
 HAL 只需改主通道 CCR，互补通道由硬件反相产生。 
 15 高级配置（死区与刹车） 
 【积木】高级配置积木，设置死区纳秒数、刹车使能、刹车极性与解除后自动恢复。 
 
 【图形块生成的源码】 
 TIM_AdvancedConfigNs(TIM8, (uint32_t)(500), 1U, 1U, 1U); 
 函数说明 ：在互补输出建立后进一步配置死区与刹车输入。需要让 BKIN 在指定电平到来时关闭输出，并决定解除刹车后是否自动恢复时调用。启用刹车会配置对应 BKIN 输入脚，外部电路须提供明确电平。 
 • TIMx ：高级定时器 TIM1 或 TIM8。
 • deadtime_ns ：目标死区时间，单位 ns，由硬件编码成最接近的可表示值。
 • break_enable ：非零开启刹车输入，0 关闭。
 • break_active_high ：非零表示高电平有效，0 表示低电平有效。
 • automatic_output ：非零允许解除刹车后自动恢复输出，0 则不启用此自动行为。 
 • 返回值 ：TIM_OK（0）表示死区和刹车位已配置；当前纳秒接口对非高级定时器、死区超出可表示范围或时钟参数无效均返回 TIM_ERR_PARAM（-2）。 
 【天问库源码】 lib/APM32F1xx_timer.h 
 TIM_Status TIM_AdvancedConfigNs(TIM_TypeDef *TIMx, uint32_t deadtime_ns,
 uint8_t break_enable, uint8_t break_active_high,
 uint8_t automatic_output)
{
 uint8_t deadtime;
 TIM_Status status = TIM_DeadTimeNsToRegister(TIMx, deadtime_ns, &deadtime);
 if (status != TIM_OK)
 {
 return status;
 }
 return TIM_AdvancedConfig(TIMx, deadtime, break_enable,
 break_active_high, automatic_output);
} 
 TIM_AdvancedConfig 真正写 BDTR： 
 bdtr &= ~(TIM_BDTR_DTG | TIM_BDTR_BKE | TIM_BDTR_BKP | TIM_BDTR_AOE);
 bdtr |= deadtime;
 if (break_enable) bdtr |= TIM_BDTR_BKE;
 if (break_active_high) bdtr |= TIM_BDTR_BKP;
 if (automatic_output) bdtr |= TIM_BDTR_AOE;
 bdtr |= TIM_BDTR_MOE;
 TIMx->BDTR = bdtr; 
 【代码怎么走通】 
 ① TIM_DeadTimeNsToRegister 先按定时器时钟把纳秒死区编码成 DTG 的 8 位值：按 TIM_DeadTimeCodeToTicks 反推最接近的编码，请求超出可表示范围返回参数错误。 
 ② TIM_AdvancedConfig 先清 BDTR 的 DTG、BKE、BKP、AOE 四位，再把新的死区编码写进去。 
 ③ 按三个开关参数决定是否置 BKE（刹车使能）、BKP（刹车高电平有效）、AOE（解除刹车后自动恢复），最后置 MOE 开主输出，整体写回 BDTR。 
 【注意点】 
 — 启用刹车会把 BKIN 引脚配成浮空输入，若外部电路需要确定的空闲电平，应在配置之后再设该引脚（如加上拉/下拉）。 
 — 死区是硬件量化值，读回的 DTG 编码未必对应精确的纳秒数。 
 — 这个函数会清掉之前的 BKE/BKP/AOE 再重设，等于是覆盖式配置，不是增量修改。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TIMx->BDTR.DTG 
 死区编码 
 主/互补切换的死区时间 
 
 TIMx->BDTR.BKE 
 1 或 0 
 刹车输入使能 
 
 TIMx->BDTR.BKP 
 1 或 0 
 刹车有效电平极性 
 
 TIMx->BDTR.AOE 
 1 或 0 
 解除刹车后自动恢复输出 
 
 TIMx->BDTR.MOE 
 1 
 主输出使能 
 
 BKIN 引脚 
 浮空输入 
 由刹车配置带入，必要时重新设置 
 
 【换成 HAL 库怎么写】用刹车死区配置函数 
 TIM_BreakDeadTimeConfigTypeDef bdt = {0};
bdt.DeadTime = deadtime_code;
bdt.BreakState = TIM_BREAK_ENABLE;
bdt.BreakPolarity = TIM_BREAKPOLARITY_HIGH;
bdt.AutomaticOutput = TIM_AUTOMATICOUTPUT_ENABLE;
HAL_TIMEx_ConfigBreakDeadTime(&htim, &bdt); 
 HAL 以结构体集中配置 BDTR 各位；天问库用四个参数分别控制，底层写的仍是同一个 BDTR 寄存器。 

## 9.5 AI Coding生成C++代码 
 PWM 的参数是频率与占空比两个彼此独立的量，而且输出对不对，肉眼看不出来——蜂鸣器只会响，不会叫出数字。所以本节的两个场景分工不同。场景一只做输出：用按键改 ARR 实现变调，把"改周期调音高、定占空比定音色"落到代码上。场景二把 PA6 的输出用一根杜邦线接回 PB6，让同一颗芯片的输入捕获去量自己的输出，串口打印"设定值 / 实测值 / 误差"。后者的难点不在写码，而在两处容易被跳过的细节：100% 档为什么只能做到 99.996%，捕获为什么必须补上 2 个计数的固定偏置。对话过程、编译与烧录结果、数据不对时的定位表都保留下来，9.5.4 节再提炼为五个步骤。 

### 9.5.1 场景一：按键触发无源蜂鸣器变调 

#### 9.5.1.1 提示词与生成过程 
 提示词把六件事一次说清： 
 写一个 APM32F103 的程序，驱动无源蜂鸣器做简易电子琴：蜂鸣器引脚是 PB8，板载 KEY1~KEY3（PE2/PE3/PE4）分别演奏 do、re、mi，运行时改 ARR 实现音高频率（do=262Hz、re=294Hz、mi=330Hz），占空比固定 50%，松开按键停响。 
 六项是：芯片、输出引脚、按键与音名的对应、三个目标频率、占空比、松开按键的行为。其中"运行时改 ARR 实现音高"不是现象描述，而是技术要求——它把实现路径限死了：不能每次重算 PSC（改 PSC 等于改计数节拍，共用该定时器的其它通道一起变，换算也麻烦），只能固定节拍、只动 ARR。这一句写与不写，生成出来是两种结构的程序。 

 编译通过（text 4308、data 328），烧录却报了 Failed to init device, timeout。注意处理顺序：没有回头改代码，而是先给四条链路排查（串口占用、BOOT 模式、接线、供电），确认后重跑 flash.bat 才成功。下载失败先查链路、不查代码，与具体外设无关。 

#### 9.5.1.2 完整源码与三段解读 
 程序全文如下。真正起作用的仍是五行：一次 APM32F103xx_init()、一次 Buzzer_PWM_Init()、一次 KEY.begin()，加上主循环里那串 if-else 中的 Note_Play() 与 Note_Stop()。 
 //====================== 宏定义 ======================//
/* TIM4 计数时钟 = 72MHz / (PSC+1) = 1MHz，音符 ARR = 1MHz/频率 - 1 */
#define TICK_1MHZ 1000000UL
#define ARR_DO (TICK_1MHZ / 262UL - 1UL) /* 3815 → 1MHz/3816 = 262.1Hz */
#define ARR_RE (TICK_1MHZ / 294UL - 1UL) /* 3400 → 1MHz/3401 = 294.0Hz */
#define ARR_MI (TICK_1MHZ / 330UL - 1UL) /* 3029 → 1MHz/3030 = 330.0Hz */

//====================== 头文件 ======================//
#include <APM32F103xx.h>
#include <stdint.h>
#include "myLib/APM32F1xx_KEY.h"

//====================== 全局变量 ====================//
TIM_HandleTypeDef htim4;

//====================== 函数声明 ====================//
static void Buzzer_PWM_Init(void);
static void Note_Play(uint32_t arr);
static void Note_Stop(void);

//====================== 主程序 ======================//
int main(void)
{
 APM32F103xx_init(); /* wiring 时基，KEY 库依赖 */

 Buzzer_PWM_Init(); /* TIM4 CH3 / PB8 PWM 初始化 */
 KEY.begin(); /* PE2/PE3/PE4 上拉输入 */

 Note_Stop(); /* 上电静音 */

 while (1)
 {
 /* 实时读取按键电平（read 无阻塞延时，适合"按住响松开停"）
 优先级: KEY1(do) > KEY2(re) > KEY3(mi) */
 if (KEY.read(KEY1))
 {
 Note_Play(ARR_DO);
 }
 else if (KEY.read(KEY2))
 {
 Note_Play(ARR_RE);
 }
 else if (KEY.read(KEY3))
 {
 Note_Play(ARR_MI);
 }
 else
 {
 Note_Stop(); /* 无按键：CCR=0 → 输出恒低 → 停响 */
 }
 }
 return 0;
}

//====================== 函数实现 ====================//
/* TIM4 MspInit：使能时钟 + PB8 复用推挽 */
extern "C" void HAL_TIM_PWM_MspInit(TIM_HandleTypeDef *htim)
{
 if (htim->Instance == TIM4)
 {
 __HAL_RCC_TIM4_CLK_ENABLE(); /* APB1，定时器时钟 72MHz */
 __HAL_RCC_GPIOB_CLK_ENABLE();

 GPIO_InitTypeDef g = {0};
 g.Pin = GPIO_PIN_8; /* PB8 = TIM4_CH3 → 蜂鸣器 */
 g.Mode = GPIO_MODE_AF_PP; /* 必须复用推挽 */
 g.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOB, &g);
 }
}

/* PWM 初始化：PSC=71 → 1MHz 计数，初始 ARR 随意（发声时动态改） */
static void Buzzer_PWM_Init(void)
{
 htim4.Instance = TIM4;
 htim4.Init.Prescaler = 71;
 htim4.Init.Period = ARR_DO;
 htim4.Init.CounterMode = TIM_COUNTERMODE_UP;
 htim4.Init.ClockDivision = TIM_CLOCKDIVISION_DIV1;
 htim4.Init.AutoReloadPreload = TIM_AUTORELOAD_PRELOAD_ENABLE; /* 换音不产生毛刺 */
 HAL_TIM_PWM_Init(&htim4);

 TIM_OC_InitTypeDef pwm = {0};
 pwm.OCMode = TIM_OCMODE_PWM1;
 pwm.Pulse = 0; /* 初始 CCR=0，静音 */
 pwm.OCPolarity = TIM_OCPOLARITY_HIGH;
 pwm.OCFastMode = TIM_OCFAST_DISABLE;
 HAL_TIM_PWM_ConfigChannel(&htim4, &pwm, TIM_CHANNEL_3);

 HAL_TIM_PWM_Start(&htim4, TIM_CHANNEL_3);
}

/* 播放指定音符：一次改 ARR(频率) + CCR(50% 占空比) */
static void Note_Play(uint32_t arr)
{
 __HAL_TIM_SET_AUTORELOAD(&htim4, arr);
 __HAL_TIM_SET_COMPARE(&htim4, TIM_CHANNEL_3, arr / 2); /* 恒定 50% */
}

/* 停止发声：CCR=0，PWM1 模式下输出持续低电平 */
static void Note_Stop(void)
{
 __HAL_TIM_SET_COMPARE(&htim4, TIM_CHANNEL_3, 0);
} 
 按三段读。 
 第一段是三个宏。ARR = 1 MHz ÷ 频率 − 1，为什么要减 1：CNT 从 0 数到 ARR 一共 ARR+1 个计数，一个周期就是 ARR+1 拍。以 do 为例，1000000/262 = 3816.8，整数除法取 3816 拍，故 ARR 写 3815，实际频率 1000000/3816 = 262.05 Hz（代码注释里取整写作 262.1）。这 0.05 Hz 的偏差来自取整，不是写错；re、mi 同理（3401 拍、3030 拍），人耳分辨不出，但读者应知道它从哪来。 
 第二段是 Buzzer_PWM_Init。PSC=71 使 72 MHz ÷ 72 = 1 MHz，选 1 MHz 的理由很实际：频率换算简化成一次整数除法，不必记 72 的倍数；代价是最高频率被压到 1 MHz，低频时分辨率变差——场景二会在捕获侧遇到同一个取舍的另一面。ARR 初值填 ARR_DO 只是占位，发声时由 Note_Play 改写。 
 通道配置四项里，Pulse=0 是关键：PWM1 模式下 CNT<CCR 才输出高电平，CCR=0 时没有计数小于 0，输出恒为低，蜂鸣器不响。这就是"上电静音"与"松开停响"的实现方式，比停表更轻，下一次发声也不必重新启动。AutoReloadPreload 使能则保证写 ARR 时新值先落到预装载寄存器、等下一个更新事件才生效，换音不会在周期中间截出一个畸形波，也就是注释里的"换音不产生毛刺"。 
 第三段是主循环。三路 if-else 用 KEY.read() 读实时电平，按住就持续发声，松开落到 else 分支把 CCR 清 0。Note_Play 里两行紧挨着：先改 ARR，再把 CCR 设成 ARR/2。顺序和紧邻都是有意的——只改 ARR 不改 CCR，CCR 还是旧值，占空比会随之跳变；两行之间有一两个周期的过渡，在 1 MHz 计数、4 ms 周期的尺度下人耳听不出来。 
 与 9.3.3 范例2 对照：范例2 把音符频率与时长写成两张表按序播放，是"自动演奏"；本例把选哪个音交给按键，是"手动弹奏"。底层是同一件事——改频率、占空比固定，也就是本章"改周期调音高"那句话。差别在接口：范例2 背后的 PWM_Frequency_Update 会重算 PSC 与 ARR，本例固定 PSC 只改 ARR，不会动到同一定时器上其它通道的节拍。 

#### 9.5.1.3 说明表与下载验证 
 助手把整段程序压成一张表（下屏），引脚、时钟、三个音、占空比、换音与按键逐项对应，读者可以拿它当阅读源码的提纲。 
 
 头一行"PB8 = TIM4_CH3 默认引脚，无需重映射"对应表 9-3 的分配，但"默认引脚"还有一层意思：不必动 AFIO 的重映射寄存器，少一类常见错误。第二行"PSC=71 → 计数 1 MHz"把时钟链写成了算式，其中 72 MHz 是 APB1 的定时器时钟、不是 36 MHz 的总线时钟，本章"定时器时钟"一节专门强调过这一点——误按 36 MHz 算，示波器上就会看到频率低一半。占空比那一行"CCR = ARR/2，随音符自动保持 50%"提醒一件容易忽略的事：改频率时占空比不会自动跟随，每次换音都得重算 CCR，这正是 Note_Play 两行绑在一起的原因。 
 
 末两段讲了两件事。其一是为什么用 read() 而不是 scan()：需求是"按住响、松开停"，read() 每圈回来一次当前电平，适合持续判定；scan() 内部有 10 ms 去抖延时，会拖慢响应，而且它报的是"按下/松开"事件，不适合判"现在还按着没有"。两条接口没有优劣，只看需求——场景二要"按一下换一档"，用的就是 scan()。其二是下载失败的四条排查，顺序值得记：先软件占用、再启动模式、再接线、最后供电。 
 下载验证 ：按住 KEY1、KEY2、KEY3 应分别听到 do、re、mi，松开即停；示波器接 PB8 可读到 262 Hz、294 Hz、330 Hz 的方波，占空比约 50%。若频率对而音不对，先确认蜂鸣器是无源的——有源蜂鸣器内部自带振荡，改频率只改变断续节奏，不会变调。这是本实验最常见的失败原因，也是模型与实物之间最容易被忽略的一层。 

### 9.5.2 场景二：PWM 自环回采，串口打印设定与偏差 
 场景一只能靠耳朵判断对错。要把"对不对"变成数字，需要另一只眼：把 PA6 的 PWM 输出用杜邦线接回 PB6，用 TIM4 的输入捕获测自己发出的波形，再把设定值与实测值一起打印。这件事在 9.3.4 范例3 里用积木做过（PA6→PA0、约 1 MHz 计数、读占空比与频率），本场景把精度要求提高一档：捕获侧取 72 MHz 计数，串口直接给出误差百分比。 

#### 9.5.2.1 提示词与生成过程 
 提示词如下： 
 写一个 APM32F103 的程序，功能是实现 PWM 输出加输入捕获，输出 TIM3_CH1/PA6，捕获 TIM4_CH1/PB6，四个按键按下切换不同占空比 PE2, PE3, PE4 分别对应 20%, 50%, 100% 占空比，把「设定值 / 实测值 / 误差」打印到串口 1，PA9, P10 
 这句话有一处自相矛盾：开头说"四个按键"，后面只给了 PE2、PE3、PE4 三个。助手没有替读者补出第四个键，而是在动手前用一次提问确认，最终按三档实现（后屏的结论是"按键用 PE2/PE3/PE4 三档"）。写提示词时应避免这类数量不一致；反过来，看到 AI 先追问再动手，说明它在按硬件事实办事，而不是按字面猜。 
 
 第二、三屏是检索过程：读 PWM、定时器、串口、按键四份库文档，读 wiring.c 里 APM32F103xx_init 的实现，读 makefile、build.bat 与芯片配置文件，再查启动文件与外设头里的宏名。这一屏值得给学生看——一次"生成"之前，助手先弄清了这个工程怎么编译、怎么烧、芯片是什么型号，后面才能直接调用 build.bat 与 flash.bat，而不是丢一段脱离工程的代码。 

 编译一次通过。中间只改了一处打印逻辑（缘由见 9.5.3.4 关于 4799 与 4800 的说明），改完重新编译、烧录成功：text 11744、data 432、bss 3560，写入 12176 字节，从 0x08000000 启动，识别到的芯片为 STM32F10xxx High-density、Flash 512 KiB、RAM 64 KiB。 

#### 9.5.2.2 关键配置逐项看 
 说明表（下屏）把引脚、模式与输出格式列在一起。逐项追问"为什么是这个值"，六项都能在本章找到依据。 
 
 第一项，输出侧 PSC=0、ARR=23999。72 MHz ÷ 1 ÷ 24000 = 3 kHz，占空比步进 1/24000 = 0.0042%，这是"能分辨多细"的下限。之所以不用 1 MHz 节拍，是因为 3 kHz 在 1 MHz 下只剩 333 个计数，20% 档仅 66 个计数，量化误差约 ±0.3%，会把要观察的误差整个淹没。 
 第二项，捕获侧同样 PSC=0。1 个计数 13.89 ns，3 kHz 周期 24000 个计数，远小于 16 位上限 65535，不会溢出；若按 1 MHz 计数则只剩 333 个。两个场景对 PSC 的取舍正好相反：场景一取 1 MHz 图换算方便，这里取 72 MHz 图测量精度，同一个寄存器在两个需求下答案不同。 
 第三项，PWMI 模式：CH1 直连 TI1、上升沿，测整个周期；CH2 交叉映射到 TI1、下降沿，测高电平宽度。交叉映射用的是内部 TI1 信号，不占用 PB7，所以外面只需一根线接 PB6。这也是 8.3.4 范例3 那套积木背后的寄存器版本。 
 第四项，从模式 RESET：TI1FP1 的上升沿让硬件把 CNT 清零，每个周期都从 0 开始计，省掉软件处理 16 位回卷。 
 第五项，URS=1。这一条最容易漏：默认 URS=0 时，从模式复位每来一个上升沿就产生一次更新事件，cap_ovf 每个 PWM 周期加 1，正常测量会被判成"完全没有上升沿"。置位后只有计数器真正溢出才计数，"线没接"这个判断才成立。 
 第六项，捕获滤波设为 0。自环是板内短接线，不需要抗扰；更要紧的是滤波器会带来固定延迟，两通道必须取同一个值，否则周期与高宽的延迟不对称，算出的占空比会偏。 
 另外，按键这次用 KEY.scan(0) 单击模式，与场景一的 read() 相反：这里要"按一下换一档"，按住不放不应连续切换。 

#### 9.5.2.3 完整源码与三处要点 
 程序全文见下。数据流有两条：主循环按档位写 CCR；捕获中断把每次的周期与高宽放进两个全局变量，主循环每 100 ms 取一次平均。 
 //====================== 宏定义 ======================//
/* 硬件连接（APM32F103ZET6，SYSCLK = 72MHz，APB1 定时器时钟 x2 = 72MHz）
 * ┌────────────┬────────────────┬────────────────────────────────────────┐
 * │ 功能 │ 引脚 │ 配置 │
 * ├────────────┼────────────────┼────────────────────────────────────────┤
 * │ PWM 输出 │ PA6 / TIM3_CH1 │ 复用推挽 AF_PP，3kHz │
 * │ 输入捕获 │ PB6 / TIM4_CH1 │ 上拉输入，PWMI 模式测周期与高电平 │
 * │ 按键 20% │ PE2 / KEY1 │ 上拉输入，按下为低电平 │
 * │ 按键 50% │ PE3 / KEY2 │ 上拉输入，按下为低电平 │
 * │ 按键 100% │ PE4 / KEY3 │ 上拉输入，按下为低电平 │
 * │ 串口 1 │ PA9 / PA10 │ TX / RX，115200 8N1 │
 * │ 自环线 │ PA6 <-> PB6 │ 杜邦线短接，把 PWM 输出直接喂回捕获端 │
 * └────────────┴────────────────┴────────────────────────────────────────┘
 *
 * 频率与精度计算
 * PWM : 72MHz / ((0+1) x (23999+1)) = 3000Hz，占空比步进 = 1/24000
 * 捕获计数 : PSC = 0 -> 72MHz，1 count ≈ 13.89ns
 * 3kHz 周期 = 24000 count（< 65535，16 位计数器不溢出）
 * 若改用 PSC = 71（1MHz 计数），3kHz 周期只剩 333 count，
 * 20% 占空比仅 66 count，量化误差约 ±0.3%，会把真实误差淹没，
 * 因此捕获侧坚持用 72MHz 计数（量化误差 < 0.005%）。
 */
#define PWM_TIM_CLK_HZ 72000000UL /* TIM3 时钟 */
#define PWM_FREQ_HZ 3000UL /* 目标频率 3kHz */
#define PWM_PERIOD (PWM_TIM_CLK_HZ / PWM_FREQ_HZ) /* 24000 周期计数 */
#define PWM_ARR (PWM_PERIOD - 1UL) /* 23999 自动重装值 */

#define CAP_TIM_CLK_HZ 72000000UL /* TIM4 计数时钟(72MHz) */
#define CAP_PSC 0UL /* 不分频，1 count ≈ 13.89ns */
#define CAP_ARR 0xFFFFUL /* 16 位满量程 */

/* 占空比统一用「0.01%」为单位（2000 = 20.00%），全程整数运算无浮点 */
#define DUTY_UNIT_FULL 10000UL /* 100.00% */
#define DUTY_STEP_NUM 3U /* 三档：20% / 50% / 100% */

/* 捕获固定偏置标定值（单位：捕获计数）
 * 从模式复位(RESET)下，TI1 上升沿需同时"锁存 CCR"和"清零 CNT"，
 * 硬件复位比捕获锁存提前生效约 2 个时钟，导致周期 P 与高宽 H 都恒少 2 count。
 * 实测：理论 24000/12000 对应实测 23998/11998，与占空比无关，是确定偏置。
 * 补偿后频率与占空比回到标称值。
 * 注意：此为当前配置(72MHz 捕获时钟)的实测标定值，改捕获 PSC 或频率后需重新标定。*/
#define CAP_BIAS_COUNT 2UL

#define MEAS_WINDOW_MS 100U /* 每 100ms 统计一次（约 300 个周期） */

/* 1 count 对应的纳秒数（x100 定点，整数打印用） */
#define CAP_NS_PER_COUNT_X100 (100ULL * 1000000000ULL / CAP_TIM_CLK_HZ)

//====================== 头文件 ======================//
#include <APM32F103xx.h>
#include <stdint.h>
#include <stddef.h> /* size_t */
#include <stdio.h> /* vsnprintf */
#include <stdarg.h> /* va_list */
#include "myLib/APM32F1xx_KEY.h"

//====================== 全局变量 ====================//
UART_HandleTypeDef huart1;
TIM_HandleTypeDef htim3; /* PWM 输出 TIM3_CH1 / PA6 */
TIM_HandleTypeDef htim4; /* 输入捕获 TIM4_CH1 / PB6 */

volatile uint16_t cap_period = 0; /* 一个完整周期的计数值（CCR1） */
volatile uint16_t cap_high = 0; /* 同一周期内高电平的计数值（CCR2） */
volatile uint8_t cap_high_new = 0; /* 本周期的下降沿已锁存，等待上升沿配成一对 */
volatile uint8_t cap_ready = 0; /* 一组「周期 + 高宽」齐备，等主循环取走 */
volatile uint32_t cap_ovf = 0; /* 计数器真溢出次数（完全没有上升沿时才会增长） */

/* 三档占空比设定表，单位 0.01%：2000 = 20.00%，5000 = 50.00%，10000 = 100.00% */
static const uint32_t duty_set_x100[DUTY_STEP_NUM] = { 2000UL, 5000UL, 10000UL };
static const char *duty_name[DUTY_STEP_NUM] = { "20%", "50%", "100%" };
static const char *key_pin_name[DUTY_STEP_NUM] = { "PE2", "PE3", "PE4" };

//====================== 函数声明 ====================//
static void UART1_Init(void);
static int UART1_Printf(const char *fmt, ...);
static uint32_t DutyToCcr(uint32_t duty_x100);
static void PWM_Out_Init(uint32_t duty_x100);
static void PWM_SetDuty(uint32_t duty_x100);
static void Capture_In_Init(void);
static void ReportDuty(uint32_t set_x100, uint32_t sumP, uint32_t sumH,
 uint32_t n, uint32_t ovf);

//====================== 主程序 ======================//
int main(void)
{
 uint8_t step = 0; /* 当前占空比档位 */
 uint32_t set_x100 = duty_set_x100[0]; /* 当前设定值（0.01% 单位） */
 uint32_t sumP = 0; /* 窗口内周期计数累加 */
 uint32_t sumH = 0; /* 窗口内高电平计数累加 */
 uint32_t cnt = 0; /* 窗口内有效周期个数 */
 uint32_t ovf0 = 0; /* 窗口起点时的溢出计数 */
 uint32_t winStart;

 /* APM32F103xx_init() 配置 SysTick 1ms 中断（wiring.c 的 SysTick_Handler
 * 同时调用 _systick_count++ 与 HAL_IncTick()），因此 delay()/millis()
 * 和 HAL_Delay()/HAL_GetTick() 都可正常使用；不要重复写 HAL_Init()。 */
 APM32F103xx_init();

 UART1_Init(); /* USART1 PA9/PA10 115200 8N1 */
 PWM_Out_Init(set_x100); /* TIM3_CH1 / PA6 输出 3kHz */
 Capture_In_Init(); /* TIM4_CH1 / PB6 输入捕获 */
 KEY.begin(); /* 按键 PE2/PE3/PE4 上拉输入 */

 UART1_Printf("\r\n=== APM32F103 PWM Output + Input Capture ===\r\n");
 UART1_Printf("OUT : TIM3_CH1 / PA6 %luHz (AF push-pull)\r\n",
 (unsigned long)PWM_FREQ_HZ);
 UART1_Printf("IN : TIM4_CH1 / PB6 capture clk %luHz (PSC=%lu)\r\n",
 (unsigned long)CAP_TIM_CLK_HZ, (unsigned long)CAP_PSC);
 UART1_Printf("WIRE: jumper PA6 <-> PB6 by DuPont line (self loop)\r\n");
 UART1_Printf("UART: PA9(TX) / PA10(RX) 115200 8N1\r\n");
 UART1_Printf("KEY : PE2 -> 20%% PE3 -> 50%% PE4 -> 100%%\r\n");
 UART1_Printf("1 count = %lu.%02luns, 3kHz period = %lu counts\r\n",
 (unsigned long)(CAP_NS_PER_COUNT_X100 / 100ULL),
 (unsigned long)(CAP_NS_PER_COUNT_X100 % 100ULL),
 (unsigned long)PWM_PERIOD);
 UART1_Printf("duty resolution = 1/%lu = 0.004%%\r\n",
 (unsigned long)PWM_PERIOD);
 UART1_Printf("NOTE: 100%% step uses CCR = ARR, hardware limit 99.996%%\r\n");
 UART1_Printf(" (PWM1 mode needs CNT < CCR, so 1 count stays low)\r\n");
 UART1_Printf("NOTE: flash and serial monitor share PA9/PA10,\r\n");
 UART1_Printf(" download first, then open serial assistant\r\n\r\n");

 UART1_Printf("SET=%s MEAS=-- ERR=--\r\n", duty_name[step]);

 winStart = HAL_GetTick();
 ovf0 = cap_ovf;

 while (1)
 {
 /* ---- 1. 按键扫描（单击模式：按住期间只触发一次） ---- */
 uint8_t k = KEY.scan(0);

 if (k != 0U)
 {
 if (k == KEY1_PRES) step = 0U; /* PE2 -> 20% */
 else if (k == KEY2_PRES) step = 1U; /* PE3 -> 50% */
 else if (k == KEY3_PRES) step = 2U; /* PE4 -> 100% */

 set_x100 = duty_set_x100[step];
 PWM_SetDuty(set_x100);

 /* 换档后统计清零，避免新旧占空比混在一个窗口里 */
 sumP = 0; sumH = 0; cnt = 0;
 cap_ready = 0;
 cap_high_new = 0;
 ovf0 = cap_ovf;
 winStart = HAL_GetTick();

 UART1_Printf("[KEY] %s pressed -> SET=%s, CCR=%lu/%lu\r\n",
 key_pin_name[step], duty_name[step],
 (unsigned long)DutyToCcr(set_x100),
 (unsigned long)PWM_ARR);
 continue;
 }

 /* ---- 2. 收集中断里准备好的「周期 + 高宽」数据 ---- */
 if (cap_ready)
 {
 sumP += cap_period;
 sumH += cap_high;
 cnt++;
 cap_ready = 0;
 }

 /* ---- 3. 窗口到期，换算并打印「设定值 / 实测值 / 误差」 ---- */
 if ((HAL_GetTick() - winStart) >= MEAS_WINDOW_MS)
 {
 ReportDuty(set_x100, sumP, sumH, cnt, cap_ovf - ovf0);

 sumP = 0; sumH = 0; cnt = 0;
 ovf0 = cap_ovf;
 winStart = HAL_GetTick();
 }
 }
}

//====================== 函数实现 ====================//
/* 把 0.01% 单位的设定值换算成 CCR 比较值
 * 100% 档：CCR 会被钳到 ARR。PWM1 模式要求 CNT < CCR 才输出高电平，
 * CNT 只到 ARR，所以 CCR = ARR 时硬件极限是 23999/24000 = 99.996%，
 * 仍保留每个周期 1 拍的缺口，捕获端才能测到下降沿。 */
static uint32_t DutyToCcr(uint32_t duty_x100)
{
 uint32_t ccr = (uint32_t)(((uint64_t)PWM_PERIOD * (uint64_t)duty_x100) / DUTY_UNIT_FULL);

 if (ccr > PWM_ARR)
 {
 ccr = PWM_ARR;
 }
 return ccr;
}

/* 运行时修改占空比：立即写 CCR，下个计数器周期生效，无需停止 PWM */
static void PWM_SetDuty(uint32_t duty_x100)
{
 __HAL_TIM_SET_COMPARE(&htim3, TIM_CHANNEL_1, DutyToCcr(duty_x100));
}

/* 输出「设定值 / 实测值 / 误差」，全整数定点，避免浮点误差
 * set_x100 : 设定值（0.01% 单位）
 * sumP : 窗口内周期计数累加
 * sumH : 窗口内高电平计数累加
 * n : 窗口内有效周期个数
 * ovf : 窗口内计数器溢出次数（区分「线没接」与「高电平接近 100%」） */
static void ReportDuty(uint32_t set_x100, uint32_t sumP, uint32_t sumH,
 uint32_t n, uint32_t ovf)
{
 uint32_t meas_x100, freq_x10, eabs;
 int32_t err;

 if ((n == 0U) || (sumP == 0U))
 {
 UART1_Printf("SET=%lu.%02lu%% MEAS=-- ERR=-- ",
 (unsigned long)(set_x100 / 100UL),
 (unsigned long)(set_x100 % 100UL));

 if (ovf == 0U)
 {
 /* 有上升沿在复位 CNT（没溢出），但一个下降沿都没捕到：高电平接近 100% */
 UART1_Printf("| no falling edge: duty ~100%% (DC high)\r\n");
 }
 else
 {
 /* 完全没有边沿，CNT 一路数到 0xFFFF 回卷 */
 UART1_Printf("| no rising edge: check PA6-PB6 jumper\r\n");
 }
 return;
 }

 /* RESET 模式固定偏置补偿：周期与高宽都恒少 CAP_BIAS_COUNT 个计数，两边同补 */
 sumP += n * (uint32_t)CAP_BIAS_COUNT;
 sumH += n * (uint32_t)CAP_BIAS_COUNT;

 /* 实测占空比，单位 0.01% */
 meas_x100 = (uint32_t)((uint64_t)sumH * (uint64_t)DUTY_UNIT_FULL / (uint64_t)sumP);

 /* 实测频率，单位 0.1Hz：f x10 = 72e6 * 10 * n / sumP */
 freq_x10 = (uint32_t)(((uint64_t)CAP_TIM_CLK_HZ * 10ULL * (uint64_t)n)
 / (uint64_t)sumP);

 err = (int32_t)meas_x100 - (int32_t)set_x100;
 eabs = (err < 0) ? (uint32_t)(-err) : (uint32_t)err;

 UART1_Printf("SET=%3lu.%02lu%% MEAS=%3lu.%02lu%% ERR=%c%lu.%02lu%% f=%lu.%luHz n=%lu\r\n",
 (unsigned long)(set_x100 / 100UL), (unsigned long)(set_x100 % 100UL),
 (unsigned long)(meas_x100 / 100UL), (unsigned long)(meas_x100 % 100UL),
 (err < 0) ? '-' : '+',
 (unsigned long)(eabs / 100UL), (unsigned long)(eabs % 100UL),
 (unsigned long)(freq_x10 / 10UL), (unsigned long)(freq_x10 % 10UL),
 (unsigned long)n);
}

/* USART1 初始化：PA9 = TX（复用推挽），PA10 = RX（浮空输入），115200 8N1 */
static void UART1_Init(void)
{
 huart1.Instance = USART1;
 huart1.Init.BaudRate = 115200;
 huart1.Init.WordLength = UART_WORDLENGTH_8B;
 huart1.Init.StopBits = UART_STOPBITS_1;
 huart1.Init.Parity = UART_PARITY_NONE;
 huart1.Init.Mode = UART_MODE_TX_RX;
 huart1.Init.HwFlowCtl = UART_HWCONTROL_NONE;
 huart1.Init.OverSampling = UART_OVERSAMPLING_16;
 HAL_UART_Init(&huart1);
}

/* 应用内格式化打印：直接走 HAL_UART_Transmit，不依赖 _write 重定向 */
static int UART1_Printf(const char *fmt, ...)
{
 char buffer[192];
 va_list args;
 int len;

 va_start(args, fmt);
 len = vsnprintf(buffer, sizeof(buffer), fmt, args);
 va_end(args);

 if (len < 0)
 {
 return -1;
 }
 if ((size_t)len >= sizeof(buffer))
 {
 len = (int)sizeof(buffer) - 1;
 }
 HAL_UART_Transmit(&huart1, (uint8_t *)buffer, (uint16_t)len, 1000U);
 return len;
}

/* TIM3_CH1 PWM 输出：72MHz / (1 x 24000) = 3000Hz */
static void PWM_Out_Init(uint32_t duty_x100)
{
 TIM_OC_InitTypeDef oc = {0};

 htim3.Instance = TIM3;
 htim3.Init.Prescaler = 0; /* 72MHz / 1 */
 htim3.Init.CounterMode = TIM_COUNTERMODE_UP;
 htim3.Init.Period = PWM_ARR; /* 23999 -> 24000 计数 */
 htim3.Init.ClockDivision = TIM_CLOCKDIVISION_DIV1;
 htim3.Init.RepetitionCounter = 0; /* 通用定时器必须为 0 */
 htim3.Init.AutoReloadPreload = TIM_AUTORELOAD_PRELOAD_ENABLE;
 HAL_TIM_PWM_Init(&htim3);

 oc.OCMode = TIM_OCMODE_PWM1; /* CNT < CCR 输出高 */
 oc.Pulse = DutyToCcr(duty_x100);
 oc.OCPolarity = TIM_OCPOLARITY_HIGH;
 oc.OCFastMode = TIM_OCFAST_DISABLE;
 HAL_TIM_PWM_ConfigChannel(&htim3, &oc, TIM_CHANNEL_1);

 HAL_TIM_PWM_Start(&htim3, TIM_CHANNEL_1); /* 内部自动使能 CNT */
}

/* TIM4 输入捕获（PWMI 模式，只用 PB6 一根脚）
 * CH1：TI1 直连，上升沿 -> 捕获完整周期计数值（CCR1）
 * CH2：交叉到 TI1，下降沿 -> 捕获高电平计数值（CCR2）
 * —— 交叉选择用的是内部 TI1，不需要 PB7 引脚，所以外部只需接 PB6
 * 从模式 RESET：上升沿(TI1FP1)硬件清零 CNT，使每个周期都从 0 开始计
 * 注意：CH1/CH2 必须使用同一对通道，这是 PWMI 硬件联动的固定约束 */
static void Capture_In_Init(void)
{
 TIM_IC_InitTypeDef ic = {0};
 TIM_SlaveConfigTypeDef slave = {0};

 htim4.Instance = TIM4;
 htim4.Init.Prescaler = CAP_PSC; /* 不分频，72MHz 计数 */
 htim4.Init.CounterMode = TIM_COUNTERMODE_UP;
 htim4.Init.Period = CAP_ARR; /* 16 位满量程 */
 htim4.Init.ClockDivision = TIM_CLOCKDIVISION_DIV1;
 htim4.Init.RepetitionCounter = 0;
 htim4.Init.AutoReloadPreload = TIM_AUTORELOAD_PRELOAD_DISABLE;
 HAL_TIM_IC_Init(&htim4);

 /* CH1：直连 TI1，上升沿，测周期 */
 ic.ICPolarity = TIM_ICPOLARITY_RISING;
 ic.ICSelection = TIM_ICSELECTION_DIRECTTI;
 ic.ICPrescaler = TIM_ICPSC_DIV1;
 ic.ICFilter = 0x00; /* 关滤波：自环直连无需抗扰，且滤波器会带入固定延迟 */
 HAL_TIM_IC_ConfigChannel(&htim4, &ic, TIM_CHANNEL_1);

 /* CH2：交叉映射到 TI1，下降沿，测高电平宽度（不占用 PB7） */
 ic.ICPolarity = TIM_ICPOLARITY_FALLING;
 ic.ICSelection = TIM_ICSELECTION_INDIRECTTI;
 ic.ICPrescaler = TIM_ICPSC_DIV1;
 ic.ICFilter = 0x00; /* 两通道滤波必须一致，否则高宽与周期延迟不对称 */
 HAL_TIM_IC_ConfigChannel(&htim4, &ic, TIM_CHANNEL_2);

 /* 从模式复位：上升沿到来时硬件清 CNT，避免 16 位溢出处理 */
 slave.SlaveMode = TIM_SLAVEMODE_RESET;
 slave.InputTrigger = TIM_TS_TI1FP1;
 slave.TriggerPolarity = TIM_TRIGGERPOLARITY_NONINVERTED;
 slave.TriggerFilter = 0x0;
 HAL_TIM_SlaveConfigSynchro(&htim4, &slave);

 /* 【关键】URS = 1：只让「计数器真溢出」产生更新事件。
 * 若 URS = 0（默认），从模式复位每来一个上升沿都会产生一次更新事件，
 * 下面的 cap_ovf 就会每个 PWM 周期 +1，把正常测量全部误判成失败。
 * 置位后，cap_ovf 才真正代表「完全没有上升沿 -> 计数器跑到 0xFFFF 回卷」。*/
 __HAL_TIM_URS_ENABLE(&htim4);

 HAL_NVIC_SetPriority(TIM4_IRQn, 1, 0); /* 高于按键 EXTI(2)，先保周期数据 */
 HAL_NVIC_EnableIRQ(TIM4_IRQn);

 HAL_TIM_IC_Start_IT(&htim4, TIM_CHANNEL_1);
 HAL_TIM_IC_Start_IT(&htim4, TIM_CHANNEL_2);

 /* 先清掉初始化阶段可能残留的更新标志，再使能更新中断，
 * 这样 cap_ovf 从 0 开始的第一次计数一定对应真实的 16 位溢出 */
 __HAL_TIM_CLEAR_FLAG(&htim4, TIM_FLAG_UPDATE);
 __HAL_TIM_ENABLE_IT(&htim4, TIM_IT_UPDATE);
}

/* MspInit 分工（重要）：
 * HAL_TIM_PWM_Init -> HAL_TIM_PWM_MspInit （TIM3 时钟 + PA6 复用推挽）
 * HAL_TIM_IC_Init -> HAL_TIM_IC_MspInit （TIM4 时钟 + PB6 捕获输入）
 * HAL_UART_Init -> HAL_UART_MspInit （USART1 + PA9/PA10） */
extern "C" void HAL_TIM_PWM_MspInit(TIM_HandleTypeDef *htim)
{
 GPIO_InitTypeDef g = {0};

 if (htim->Instance == TIM3)
 {
 __HAL_RCC_TIM3_CLK_ENABLE(); /* APB1，定时器时钟 72MHz */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 g.Pin = GPIO_PIN_6; /* PA6 = TIM3_CH1 */
 g.Mode = GPIO_MODE_AF_PP; /* 必须复用推挽，普通推挽会被 GPIO 覆盖 */
 g.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &g);
 }
}

extern "C" void HAL_TIM_IC_MspInit(TIM_HandleTypeDef *htim)
{
 GPIO_InitTypeDef g = {0};

 if (htim->Instance == TIM4)
 {
 __HAL_RCC_TIM4_CLK_ENABLE(); /* APB1，定时器时钟 72MHz */
 __HAL_RCC_GPIOB_CLK_ENABLE();

 g.Pin = GPIO_PIN_6; /* PB6 = TIM4_CH1 捕获输入 */
 g.Mode = GPIO_MODE_INPUT;
 g.Pull = GPIO_PULLUP; /* 线没接时保持高电平，不产生假边沿 */
 HAL_GPIO_Init(GPIOB, &g);
 }
}

extern "C" void HAL_UART_MspInit(UART_HandleTypeDef *huart)
{
 GPIO_InitTypeDef g = {0};

 if (huart->Instance == USART1)
 {
 __HAL_RCC_USART1_CLK_ENABLE(); /* APB2，72MHz */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 g.Pin = GPIO_PIN_9; /* PA9 = USART1_TX */
 g.Mode = GPIO_MODE_AF_PP;
 g.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &g);

 g.Pin = GPIO_PIN_10; /* PA10 = USART1_RX */
 g.Mode = GPIO_MODE_INPUT;
 g.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOA, &g);
 }
}

/* TIM4 统一中断入口 */
extern "C" void TIM4_IRQHandler(void)
{
 HAL_TIM_IRQHandler(&htim4);
}

/* 捕获回调：下降沿(CH2)先锁存高电平宽度，随后上升沿(CH1)锁存周期 -> 一组数据齐
 * 中断里只做读寄存器 + 置标志，耗时处理全部放主循环 */
extern "C" void HAL_TIM_IC_CaptureCallback(TIM_HandleTypeDef *htim)
{
 if (htim->Instance == TIM4)
 {
 if (htim->Channel == HAL_TIM_ACTIVE_CHANNEL_2)
 {
 cap_high = (uint16_t)HAL_TIM_ReadCapturedValue(htim, TIM_CHANNEL_2);
 cap_high_new = 1U;
 }
 else if (htim->Channel == HAL_TIM_ACTIVE_CHANNEL_1)
 {
 cap_period = (uint16_t)HAL_TIM_ReadCapturedValue(htim, TIM_CHANNEL_1);

 /* 必须配到本周期的新高宽才算一组合法数据，
 * 否则 100% 档（无下降沿）会拿旧的 cap_high 算出假占空比 */
 if (cap_high_new)
 {
 cap_high_new = 0U;
 cap_ready = 1U;
 }
 }
 }
}

/* TIM4 更新事件：RESET 模式正常工作时不触发，触发即代表没有复位边沿（线没接） */
extern "C" void HAL_TIM_PeriodElapsedCallback(TIM_HandleTypeDef *htim)
{
 if (htim->Instance == TIM4)
 {
 cap_ovf++;
 }
} 
 三处值得单独看。 
 一是中断里的分工。捕获回调只做两件事：读寄存器、置标志。CH2（下降沿）先锁存高宽，CH1（上升沿）锁存周期，只有本周期的下降沿已经来过（cap_high_new 为 1），才凑成一组有效数据置 cap_ready。这个配对判断不是多余：100% 档没有下降沿，若不配对，就会拿上一档的旧高宽算出假占空比。 
 二是 n==0 时分成两种情况。同样是"这一窗口没测到数"，ovf 为 0 说明上升沿还在复位计数器（线是通的），只是没有下降沿，那是 100% 档的正常现象；ovf 大于 0 说明连上升沿都没有，才提示查 PA6–PB6 跳线。把"没数据"拆成两种原因，程序才能自己说清故障在哪一层。 
 三是 CAP_BIAS_COUNT。从模式复位下，TI1 的上升沿要同时做两件事：锁存 CCR、清零 CNT，硬件的复位比锁存早约 2 个时钟，于是周期与高宽都恒定少 2 个计数（理论 24000/12000，实测 23998/11998），与占空比无关。这是结构性偏差而不是随机误差，所以在 ReportDuty 里按样本数 n 把两边同时补回来。2 这个数只对当前配置有效，改了捕获 PSC 或频率就得重新标定——9.5.4 的练习正好会碰到它。 

#### 9.5.2.4 串口输出怎么读 
 接线只有一根：PA6 接 PB6，共地。串口助手选 COM6、115200 8N1，复位后先打印一组参数自检行，随后每 100 ms 一行测量结果。 
 
 开头那组参数行把本次运行的配置写在最前面：输出 3 kHz、捕获时钟 72 MHz（PSC=0）、自环接线、串口参数、按键对应、1 个计数 13.89 ns 与占空比分辨率 0.004%。它们的用处是事后对账——数据不对时，先看这几行是不是自己想要的那一组参数。之后第一行 SET=20% 后跟着两个短横，表示还没凑齐第一组捕获，属正常。 
 稳定后每行形如： 
 SET= 20.00% MEAS= 20.00% ERR=+0.00% f=3000.0Hz n=300 
 SET 是设定值，MEAS 是捕获端算出的实测值，ERR 为实测减设定、单位 0.01%，f 是窗口内的平均频率，n 是本窗口凑齐的周期个数。n 常见 300 或 288 而不是恒定值——串口打印是阻塞的，打印期间会漏掉几组捕获，但分子分母取自同一窗口，比值不受影响，n 只用来判断样本够不够。 
 
 每次按键先打印一行确认，例如 [KEY] PE3 pressed -> SET=50%, CCR=12000/23999，把设定值与真正写进寄存器的 CCR 一起给出，便于核对换算。三档对应 CCR = 4800、12000、23999，最后一个是钳位的结果。 
 100% 档实测 99.99%、ERR=-0.01%，这不是 bug。PWM1 模式要求 CNT<CCR 才输出高电平，CNT 最大只到 ARR=23999，所以 CCR 被钳在 23999，每个周期留 1 拍低电平（13.89 ns），硬件极限 23999/24000 = 99.996%。而这一拍恰恰是捕获端能测到下降沿的原因；若真输出一条直流高电平，反而没有边沿、算不出占空比。这是模式的固有约束，不是代码没写对。 
 还有一个数的差别值得说清。说明表里写的 CCR 是 4799，实际打印是 4800，根源在分母取 ARR 还是 ARR+1：23999×20% = 4799.8，24000×20% = 4800。CNT 从 0 数到 ARR 共 24000 拍，占空比按 CCR/24000 定义，所以应取 4800；取 4799 会把 20% 做成 19.996%，误差虽小却是系统性偏小。 
 数据不对时按助手给的定位表走：提示 no rising edge 查跳线与接触不良；一直 MEAS=-- 但伴随 no falling edge，是 100% 档的正常现象；f 不等于 3 kHz 查 PSC/ARR 是否被改过；完全无输出则查串口波特率与 TX/RX 是否接反。 
 接好线后的整段实录如下（下屏），可以看到 20%、50%、100% 三档的切换过程，以及 n 在 288 与 300 之间浮动、ERR 稳定在 ±0.01% 以内的情形。 

### 9.5.3 AI Coding 实战教程：从提示词到工程验证 
 两个场景的程序可以直接用，但需求一换就得重来。把做法提炼为五步，这里以"把输出改成 1 kHz、占空比 30%，自环回采并打印实测周期（µs）"为练习目标。选它不是为了凑数：3 kHz 换成 1 kHz 会立刻撞上 16 位计数器的上限，正好把 ARR、PSC 与标定值三者的关系讲透。 

#### ● 步骤一：把需求写成可验证的规格 
 一条合格的提示词至少包含六项：芯片型号、输出通道与引脚、捕获通道与引脚、计数时钟与目标频率占空比、要完成的动作、可观察的验收现象。缺一项，生成结果就只剩猜。 
 规格示例：APM32F103ZET6；TIM3_CH1/PA6 输出 1 kHz、30%；TIM4_CH1/PB6 捕获、自环短接；定时器时钟 72 MHz；串口 1 每 100 ms 打印设定值、实测值、误差与周期；实测 1.000 kHz、1000 µs、30.00%。 

#### ● 步骤二：提交提示词并要求逐行注释 
 提示词如下。三项约束在这里尤其重要，因为本程序涉及从模式、URS、PWMI 这类位级配置，没有注释根本无从核对。 
 请你为 APM32F103ZET6 编写一段 PWM 输出 + 输入捕获的程序： 
 TIM3_CH1/PA6 输出 1 kHz、占空比 30%，TIM4_CH1/PB6 捕获，PA6 与 PB6 用杜邦线短接； 
 串口 1（PA9/PA10，115200 8N1）每 100 ms 打印设定值、实测值、误差与实测周期（µs）； 
 请逐行添加注释，说明每个函数与每一位配置完成了哪一步； 
 不要使用未经解释的术语，也不要编造工程中不存在的函数。 
 另请在代码后说明：1 kHz 在 72 MHz 计数下需要多大的 ARR，是否超出 16 位范围；若超出，PSC 应取多少。 

#### ● 步骤三：追问并对照手册核验 
 生成代码后不必立即下载，先按"参数—换算—依据"三层过一遍。 
 核对参数：输出侧 PSC、ARR 是否与 1 kHz 对应；CCR 是否为 30% 对应的计数；捕获侧 PSC 是否同上、CH1 是否上升沿直连、CH2 是否下降沿交叉、从模式是否 RESET、URS 是否置位。 
 核对换算：72 MHz 直接计数时 ARR = 72000000/1000 − 1 = 71999，超过 16 位上限 65535，不可用；改 PSC=1（36 MHz）后 ARR = 36000000/1000 − 1 = 35999，CCR = 36000×30% = 10800；1 个计数 27.78 ns，1000 µs 对应 36000 个计数。若 AI 直接给出 71999，说明它没有检查位宽。 
 核对依据：ARR 是 16 位寄存器，上限 65535，见手册定时器章节的时基单元说明；PWMI 的通道配对约束见 8.3.4 范例3 的说明；URS 的作用见手册 CR1 的 URS 位。CAP_BIAS_COUNT 不是手册值，是实测标定值，改 PSC 之后必须重测。 
 常用追问模板，一次只问一件事： 
 1 kHz、30% 在 36 MHz 计数下的 ARR 与 CCR 各是多少？为什么不能用 72 MHz 直接计数？ 
 捕获 PSC 从 0 改成 1 后，CAP_BIAS_COUNT 还是 2 吗？请给出重新标定的步骤。 
 若把目标频率改成 50 Hz，16 位计数器还能满足吗？PSC 应如何取？ 

#### ● 步骤四：编译下载与现象验证 
 接线：PA6 与 PB6 一根杜邦线、共地；串口选对 COM 口，115200 8N1。下载前先关掉串口助手，否则 flash.bat 会报 PermissionError——这是场景二末尾专门提醒过的一条，很多人却以为是自己代码写错了。 
 验收：串口每 100 ms 一行，SET=30.00%、MEAS 约 30.00%、ERR 落在 ±0.01% 内、f=1000.0 Hz、周期 1000 µs；示波器在 PA6 上看到 1 kHz、30% 的方波。若 MEAS 一直是短横，先看后面的提示是 rising 还是 falling：前者查线，后者是占空比接近 100% 的正常现象。 

#### ● 步骤五：与天问库、图形化流程对照 
 同一个功能在三种写法里的步骤一一对应，差别只在由谁完成换算： 
 天问 Block：拖「PWM 初始化」积木选 TIM3_CH1/PA6，填 1000 Hz 与 300‰；再把 PA6 接回 PB6，拖「PWM 输入捕获」积木读占空比、周期与频率。换算与寄存器写入都在积木内部完成，占空比用千分比。 
 库函数：PWM_Init(TIM3_CH1, PA6, 1000, 300) 一行完成 PSC、ARR、CCR 与启动；改频率用 PWM_Frequency_Update(..., 1000, 300)，它会重算 PSC 与 ARR，同一定时器的其它通道跟着变；只改占空比用 PWM_Duty_Update(..., 300)；捕获侧用 PWM_Capture_Init 加 Available、Read、GetDuty（9.4.2 二）。 
 寄存器：PSC 与 ARR 决定 1 kHz，CCR1 决定 30%，通道模式在 CCMR1 的 OC1M 位选 PWM1，输出使能在 CCER 的 CC1E 位；捕获侧 PSC 相同，CCMR1 的 CC1S、CC2S 选直连与交叉，SMCR 的 TS 与 SMS 选 TI1FP1 与复位模式，CR1 的 URS 决定更新事件从哪来。 
 结论：积木与库函数把上述步骤封装成一句话，寄存器层只剩若干位的赋值；而"用多少 Hz 的计数节拍"始终由人决定——场景一取 1 MHz 图省事，场景二取 72 MHz 图精度，同一个 PSC 在两个需求下答案相反。先读懂库函数的流程，再看积木就知道它替自己做了什么；反过来，用积木快速验证，再让 AI 展开成源码逐行读，是初学阶段较快的路径。 
 说明：本节的提示词可直接复制到天问 Block 的 AI 输入框使用，替换通道、引脚、频率与占空比即可迁移到其它组合，但改 PSC 后必须重新标定捕获偏置。AI 生成的代码须以工程实际头文件与《APM32F103xCxDxE 用户手册》为准核验；串口打印的实测值来自本芯片自己的捕获，能证明"输出—捕获"这条链通了，但仍不能代替示波器看波形质量——上升时间、过冲与抖动，只有模拟量看得见。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第8章 基本定时器 
 下一篇 第10章 输入捕获
