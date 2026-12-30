# 第7章 DAC - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F09-%E7%AC%AC7%E7%AB%A0-DAC

文档 

# 第7章 DAC

 更新于 2026-12-11 · 文档路径 apm32f103/05-APM32F103编程手册/09-第7章-DAC

## 数字模拟转换 

## 本章导学 
     DAC（Digital-to-Analog Converter，数模转换器）走的是 ADC 的反方向：ADC 把引脚电压变成数字码，DAC 把 12 位数字码变成模拟电压。它看似只是“写一个数、引脚出一个电压”，真正要掌握的是三件事：码值如何按 VDDA 换算成目标电压、固定电压与连续波形分别用什么更新方式、程序写入的码值与万用表/示波器实测电压为什么不能画等号。本章不把 DAC 当成一个孤立积木来讲，而是沿着“概念—硬件—范例—库函数”一条线走：先分清 12 位码值、参考电压、更新节奏与波形频率；再看 APM32F103 的 PA4/PA5 双通道及定时器、DMA 路径；然后按七个图形化范例从固定电压递进到双通道波形与 ADC 回采；最后打开积木背后的库函数，说明 DAC_Init 、 DAC_Write 、 DAC_DMA_Start/Stop 、 DAC_Read 等接口的参数和返回值分别对应哪一层。 

## 7.1 DAC 概述 

### 7.1.1　DAC是什么 
 程序处理的对象本质上都是数字量，即由 0 和 1 构成的整数序列。然而现实中的多数控制对象所需的并非数字，而是具体的电压或电流，例如：调节灯泡亮度需要施加特定电压。数字域与模拟域之间因此需要一座接口桥梁。 
 DAC（Digital-to-Analog Converter，数模转换器）承担“数字 → 电压”的转换，ADC（Analog-to-Digital Converter，模数转换器）承担相反的“电压 → 数字”转换。二者通常成对使用：DAC 负责输出控制量，ADC 负责采集实际电压用于检测与反馈。若以语言翻译作类比，DAC 将数字“翻译”为电压，ADC 则将电压“翻译”回数字。 
 需要特别指出，DAC 并不能输出任意连续的电压，而只能从有限个固定电压等级中选取其一。以类比说明：一座楼梯若有 4096 级台阶，人只能站在某一级之上，无法停留在两级之间。DAC 的输出电压与之类似，表现为一系列离散台阶，而非平滑斜坡；台阶数量越多、级差越小，输出才越接近连续变化。 
 　位数决定级数与量化步长 
 
 台阶总数由 DAC 的位数决定，其规律为“总级数 = 2 的位数次方”。位数越高，分辨率越高，台阶越多，电压划分越精细。常见位数与码值范围的对应关系如表 1 所示。 
 表 1　位数、总级数与码值范围 
 位数 
 总级数（ 2ⁿ） 
 码值范围 
 
 8 位 
 256 
 0～255 
 
 10 位 
 1024 
 0～1023 
 
 12 位 
 4096 
 0～4095 
 
 本例为 12 位 DAC，故共有 4096 级台阶，编号为 0 至 4095。每级台阶的高度称为量化步长，等于总高度除以总级数： 
 量化步长 = 参考电压 ÷ 总级数 
 代入示例：3.30 V ÷ 4096 ≈ 0.806 mV。即码值每增加 1，输出电压仅抬高约 0.806 mV。该数值在解释满码电压与分析精度时还将反复使用。 
 码值即写入 DAC 的整数，其含义是“选择第几级台阶”。码值 0 对应楼梯最底端，码值 4095 对应最顶端。码值本身不带单位，仅是一个编号，其取值范围由分辨率决定，这正是表 1 所给出的对应关系。 
 需要明确一个关键点：写入码值 2048 究竟对应多少伏，取决于作为“尺子”的参考电压有多长。这一依赖关系在下一节中专门讨论。 

### 7.1.2　参考电压与换算公式 
 参考电压（通常记作 VREF）是 DAC 内部进行比较的基准，相当于量度电压的“尺子”，决定台阶地图的总高度与输出电压的上限。尺子不同，同一码值得到的结果也不同：写入 2048 时，3.30 V 的参考电压给出约 1.65 V，而 5.00 V 的参考电压则给出约 2.50 V。可见码值仅表示“占几分之几”，参考电压才决定该比例对应的实际电压。 
 
 由此得到理想换算公式： 
 输出电压 ≈ 码值 × 参考电压 ÷ 总级数 
 其含义为：码值占满量程的比例是多少，输出电压即为参考电压的多少比例。将示例参数（12 位、3.30 V、总级数 4096）代入，可得三个典型结果，如表 2 所示。 
 表 2　示例参数下的码值与输出电压 
 码值 
 计算过程 
 输出电压 
 
 0 
 0 × 3.30 ÷ 4096 
 ≈ 0 V 
 
 2048（满量程的一半） 
 2048 × 3.30 ÷ 4096 
 ≈ 1.65 V 
 
 4095（满码） 
 4095 × 3.30 ÷ 4096 
 ≈ 3.299 V 
 
 表 2 最后一行显示，满码 4095 的计算结果为 3.299 V，而非恰好 3.30 V，二者相差约 0.001 V。这并非计算误差，而是 DAC 的固有特性：总级数为 4096（编号 0 至 4095），满码 4095 只是最后一级，代表 4095/4096 份，距满量程尚差一份，而这一份恰为一个量化步长（0.806 mV）。故有： 
 满码电压 = 参考电压 − 一个量化步长 
 上述公式亦可反向使用。若已知目标电压 1.0 V，需求对应码值，可将公式变形为： 
 码值 ≈ 目标电压 × 总级数 ÷ 参考电压 
 计算结果若非整数，取最接近的整数即可，并应核验其是否落在有效范围（本例为 0～4095）之内，超出时须限定在边界值。 
 分辨率高仅表示台阶划分细致（级差小），并不保证每一级都准确。以量具类比：一把刻度精确到 0.1 毫米的尺子，若其整体被拉长 1%，测得结果依然失准。DAC 同理，实际输出与理想值之间存在多方面误差来源：参考电压偏差（基准本身不准）、负载效应（接上较重负载后电压被拉低）、稳定时间（写入后需经过一段过渡时间才能稳定），以及器件自身的非线性与失调等内部误差。 
 将量化步长与上述误差作数量级比较即可看出问题：本例步长为 0.806 mV，而参考电压若偏差 1%，将引入约 33 mV 的误差，相当于 40 个台阶之和。可见分辨率再高也无法弥补基准或负载带来的误差，“12 位划分很细”与“输出足够准确”是两个不同层面的问题。 
 DAC 输出的是信号，带负载能力较弱，不能作为电源为电流需求较大的负载供电。若后级电路负载较重，输出电压将被拖偏甚至产生失真。工程上通常的解决办法是在 DAC 之后接入缓冲器（例如电压跟随器），由缓冲器提供负载电流，DAC 只负责给出准确的电压信号。写入 2048 得到 1.65 V，指的是轻载条件下的准确值；一旦接入重负载而未加缓冲，实测电压便会低于该值。 

### 7.1.3 固定电压与连续波形 
     固定电压只需初始化 DAC 并写入一次码值。寄存器保留该值，主循环即使不反复写入，输出也会持续。若要产生波形，就要按固定节奏连续写入样本；把若干离散码值按顺序循环输出，示波器会看到阶梯状波形。 
     CPU 循环中逐点写入容易受其他任务和串口打印影响。当前 SDK 用定时器产生更新节奏，DMA 在每次触发时把波形数组的下一个 16 位值搬到 DAC，DAC 再转换成电压。CPU 负责准备数组、启动与监控，逐点搬运由硬件承担。 
     计算频率时要区分样本率和波形频率。若一个数组里恰好存放一个周期的 64 点，DMA 每秒输出 64000 点，则波形频率为 64000÷64=1000Hz。若同一长度内存了两个完整周期，频率就翻倍。数组内容还决定形状与幅度，改变点数或样本率则会改变时间尺度。 
     循环 DMA 读取的数组在运行期间必须保持有效且不能边传输边随意改写。本章范例使用全局 16 位数组；切换波形时先停止 DMA，再改选数组并启动。数组中的样本保持在 0~4095，示波器探头与板卡共地。 

 图7-2 定时器触发 DMA 从波形数组取值并更新 DAC 
     固定电压只需要一个码值，连续波形则需要一串码值和一个稳定的输出节奏。图7-2 中，波形数组保存一个或多个周期的离散样本；定时器按设定的样本率产生节拍；DMA 收到请求后从数组取出下一项送给 DAC；DAC 再把这一项转换成引脚电压。数组提供"输出什么"，定时器提供"什么时候输出"，DMA 负责搬运。 
     循环模式下，DMA 走到数组最后一项会回到第一项。波形频率 = 每秒输出点数 ÷ 每周期点数，若 64 项刚好描述一个完整周期、每秒送出 64000 项，数组每秒走完 1000 遍，则频率为 64000 ÷ 64 = 1000 Hz，输出波形就是 1000 Hz。若 64 项里画了两个周期，则每秒会重复 2000 个周期；因此不能只看数组长度或只看 sampleRate。 
     每个样本在下一次触发前保持不变，未滤波的引脚波形可理解为许多小台阶。增加每周期点数可以让形状更细，但在样本率不变时也会降低波形频率。数组必须在 DMA 工作期间保持有效，CPU 可以做其他事情，但若要切换整张表，应先按所用接口停止传输，再改数据源并重新启动。 

## 7.2 APM32F103 的 DAC 模块简介 

### 7.2.1 输出端与通道：PA4、PA5 和模拟模式 
 APM32F103 内部集成两路 12 位 DAC，每路对应一根固定引脚，不可任意改换： 
 
 DAC 通道 
 输出引脚 
 引脚上的复用功能 
 
 DAC 通道1 
 PA4 
 DAC_OUT1（同时可复用 ADC12_IN4） 
 
 DAC 通道2 
 PA5 
 DAC_OUT2（同时可复用 ADC12_IN5） 
 
 该表引自数据手册引脚复用表（PDF 第25页，页脚 Page 24）。对读者而言，其含义十分明确： 需要哪一路的电压，就将万用表或示波器探头接到对应引脚 。通道1 对应 PA4，通道2 对应 PA5，接错引脚便无法测得预期电压。 

 PA4、PA5 同时复用 ADC 输入通道，这一设计颇为有用：将 DAC 输出接至 ADC 输入，芯片即可自行读回输出电压，构成"数字 → 电压 → 数字"的验证闭环。 
 DAC 工作前须先配置对应 GPIO。初始化可归纳为三项操作： 
 将 PA4 或 PA5 配置为模拟模式 。该模式下引脚与数字输入/输出电路断开，避免数字开关噪声混入模拟电压。 
 使能 DAC 时钟 。DAC 是挂在时钟树上的外设，未开启时钟便不会工作。 
 打开对应通道 。两路通道彼此独立，可仅开启一路，也可两路同时开启。 
 图形化开发中，上述配置由"初始化 DAC 通道"积木一次完成，读者不必逐位写寄存器，但应了解积木背后执行的正是这三件事。 

### 7.2.2 定时器和DMA如何配合 
 要使输出按预期节奏变化，就必须回答" 何时把新码值送入输出寄存器 "这一问题，这正是触发。触发源由 DAC_CTRL 中的 TRGSELCHx 位选择，手册列出三类： 
 
 触发类型 
 来源 
 典型用途 
 
 软件触发 
 程序写 DAC_SWTRG 寄存器的 SWTRIGCHx 位 
 手动控制更新时机 
 
 定时器触发 
 定时器更新事件（TMR6/TMR7 等） 
 按固定节奏更新，产生波形 
 
 外部触发 
 外部中断线事件 
 由外部信号同步更新 
 
 重点是理解三类触发各自解决的问题。 
 软件触发最易理解：先将码值写入 DAC_DHx，在需要更新时向 DAC_SWTRG 寄存器对应位写 1，数据即传入输出寄存器，输出随之更新，该位由硬件自动清零。 
 它适合"由程序手动决定何时变化"的场景，例如按一次按键切换一个电压。但若需产生连续波形，就要以每秒成千上万次的频率反复触发，软件循环难以做到如此稳定，此时应交由定时器完成。 
 定时器触发是产生波形的关键。为定时器设定更新周期，它每到周期便发出一次更新事件，DAC 收到事件即搬运一个新码值。如此， 输出节奏由定时器的更新频率决定 ，不受主循环内其他任务干扰。 
 外部中断触发使 DAC 输出与外部事件同步，例如外部传感器信号每出现一个边沿便更新一次输出。此类用法在基础波形输出中较少涉及，知道存在这样一条通路即可。 
 触发之后要写入数据，DAC 为 12 位，码值范围 0 ~ 4095 （二进制 12 位全 0 至全 1）。这是一条基本纪律：写入值不得为负，也不得超过 4095。波形数组中的每个样本同样须落在 0~4095 内，越界部分会被截断，导致波形削顶或失真。 
 手册允许 12 位数据以 左对齐 或 右对齐 两种方式写入，对应不同的寄存器： 
 写入方式 
 单通道寄存器 
 有效位 
 
 12 位右对齐 
 DAC_DH12R1 / DAC_DH12R2 
 [11:0] 
 
 12 位左对齐 
 DAC_DH12L1 / DAC_DH12L2 
 [15:4] 
 
 8 位右对齐 
 DAC_DH8R1 / DAC_DH8R2 
 [7:0] 
 
 右对齐 是把 12 位数置于寄存器低 12 位（自 bit0 起）； 左对齐 是把 12 位数置于高 12 位（自 bit4 起，低 4 位空置）。同一数值若用错对齐方式，转换器读到的数会相差 16 倍（4 个二进制位），输出电压自然全然不对。 
 对读者而言，最稳妥的做法是 始终通过图形化积木或 SDK 函数写入 ，它们内部已按约定对齐方式封装，不必自行拼装寄存器位；只有直接操作寄存器时才须核对对齐方式。 
 两路通道同时工作时，为节省总线带宽，手册提供一组 共用寄存器 ，可一次写入两个通道的数据： 
 写入方式 
 双通道寄存器 
 通道1 有效位 
 通道2 有效位 
 
 12 位右对齐 
 DAC_DH12RDUAL 
 [11:0] 
 [27:16] 
 
 12 位左对齐 
 DAC_DH12LDUAL 
 [15:4] 
 [31:20] 
 
 8 位右对齐 
 DAC_DH8RD 
 低 8 位 
 高 8 位 
 
 可见，双通道寄存器把两路码值"打包"在一个 32 位字中：低半字给通道1，高半字给通道2。这也解释了为何图形化开发设置双通道波形时要分别准备两张数组——它们最终或被分别送入各自通道的保持寄存器，或合并写入共用寄存器。 
 手册中有两个易于混淆的概念： 
 DAC_DHx（数据保持寄存器） ：写入的数先存放于此； 
 DAC_DATAOCHx（输出寄存器） ：经触发后，数据由此进入转换器。 
 是否立即搬运，取决于 DAC_CTRL 中的触发使能位 TRGENCHx： 
 关闭触发 （TRGENCHx = 0）：写入 DAC_DHx 的值经一个 APB1 时钟后自动传入输出寄存器。 
 打开触发 （TRGENCHx = 1）：写入后须等待一次触发事件才搬运。 
 图形化开发里，"写 DAC 码值"积木需指定通道与数值。其底层调用 SDK 的写码值函数，作用是把这个 12 位数送入该通道的 数据保持寄存器 （DAC_DHx），再经触发传入输出寄存器 DAC_DATAOCHx，最终由转换器变为引脚电压。 
 依据手册的 DMA2 请求映射表（PDF 第96页，页脚 Page 95，表格46）： 
 
 DAC 通道 
 触发定时器 
 DMA 请求通路 
 
 DAC 通道1（PA4） 
 TMR6_UP 
 DMA2 通道3 
 
 DAC 通道2（PA5） 
 TMR7_UP 
 DMA2 通道4 
 
 两路 DAC 各有独立的定时器与 DMA 通路（通道1 走 TMR6 + DMA2_CH3，通道2 走 TMR7 + DMA2_CH4），因此可同时输出而不互相占用。图形化范例6 依次启动两个通道，通过两组波形数组形成 1:2 的输出频率关系：一路波形的两个周期恰好对应另一路的一个周期。 
 示波器可用两种方式观察： 
 双通道模式 ：同时接入 PA4 与 PA5，直接对比两路波形； 
 X-Y 模式 ：将 PA4 接 X、PA5 接 Y，可见闭合的李萨如图形，频率比越简单，图形越稳定。 
 SDK 启动波形输出时可设定循环模式：DMA 走到数组末项会自动返回首项，样本表因而被反复播放，形成周期波形。 循环 DMA 读取的数组在整个输出期间必须保持有效，不可边传输边随意改写 。若需切换到另一张波形表，正确顺序是"先停止 DMA → 换数组 → 重新启动"。图形化范例用按键切换波形时正是如此：先调用停止积木，再换数组，最后重启，以免切换瞬间出现杂散跳变。 
 另外，查询函数可判断 DMA 是否仍在运行、当前剩余点数以及下一次输出位置。循环模式下，位置会在数组内回绕，它表示“当前在数组中的下标”，不是从启动以来累计输出的点数。静态写入与 DMA 输出不要争用同一通道；当前 SDK 在 DMA 运行时会拒绝 DAC_Write。下一节按图中红圈逐步验证。 

## 7.3 图形化设计与范例 

### 7.3.1 DAC图形化指令 
 表6-1 DAC常用图形化指令 
 图形积木 
 说明 

 选择通道（PA4=DAC1 / PA5=DAC2），内部配置引脚为模拟模式 

 按毫伏值输出（0~3300mV），需给定VDDA毫伏值 

 直接写入12位数字码（0~4095） 

 回读DAC当前锁存的数字码 

 按采样率循环输出波形数组（可选循环模式） 

 查询DMA是否仍在输出 

 停止波形输出（切换波形前必须先停止） 

 关闭指定 DAC 通道，使该引脚不再由 DAC 驱动 

 读取 DMA 缓冲区当前尚未传输的样本数 

 读取 DMA 波形缓冲区的当前输出位置 
 
     七个范例按"静态电压→单路查表波形→按键换波→双路输出→ADC 回采"递进。每个案例中的红圈对应下方阶段步骤，先对照积木中的引脚、数组和参数，再按下载验证检查实物。示波器观察动态波形时，探头地夹接板卡 GND。 

### 7.3.2 范例1：DAC设置引脚模拟电压 
     打开范例代码"05-DAC/01-DAC设置引脚模拟电压.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化 DAC2，选择 PA5 作为模拟电压输出引脚。
     ② 目标电压设为 1650mV、VDDA 设为 3300mV。积木据此计算约 2048 的 12 位码值，写入 DAC2；3300mV 应与实测模拟电源相符。 
      重复执行阶段： 
     主循环为空。DAC 写入后仍持续输出，CPU 无需反复写入。 
     下载验证：用万用表测 PA5 对 GND，预期约 1.65V。读数有偏差时先测实际 VDDA，再检查探头接法与负载；不要只凭输入的 3300mV 判断板上电源必为 3.30V。 

### 7.3.3 范例2：读取DAC数码值（ADC→DAC透传） 
     打开范例代码"05-DAC/02-读取DAC数码值.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 声明 16 位无符号变量 adcValue，并初始化 UART1（115200 波特率）。
     ② 初始化 ADC1 的 PA4/CH4，采样周期为 71.5 个 ADC 时钟周期。
     ③ 初始化 DAC2 的 PA5 输出通道。 
      重复执行阶段： 
     ④ 读取 PA4 上的 ADC1 转换码，存入 adcValue。
     ⑤ 把 adcValue 写入 DAC2；在参考电压一致时，PA5 输出对应的模拟电压。
     ⑥ 图中"读取 DAC 数码值"读的是 DAC 输出数据寄存器的码值，再以码值×3.3÷4096估算电压并串口打印；它没有用 ADC 测量 PA5，因此打印的 V 是计算值。
     ⑦ 延时 1000 毫秒后再次采样。 
     下载验证：将 PA4 分别接到板卡允许的 3.3V 和 GND，测量时务必共地，不能接超过 ADC 允许范围的外部电压。观察串口的 DAC_num 与估算 V，并用万用表另测 PA5，比较两者差异。 

### 7.3.4 范例3：DAC循环DMA正弦波 
     打开范例代码"05-DAC/03-DAC循环DMA正弦波.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化 DAC1 的 PA4 输出通道，并设置 UART1 为 115200 波特率。
     ② 创建 64 点正弦波数组 waveBuf；码值以 2048 为中点，约在 248～3848 之间变化。
     ③ 以每秒 64000 点启动 DAC1 循环 DMA；64 点构成一个周期，输出频率为 1000 Hz。 
      重复执行阶段： 
     ④ 主循环查询 DAC DMA 的运行状态。检测到停止状态时，以 waveBuf 再次启动循环 DMA；随后通过串口打印"运行正常"，显示本轮状态处理已执行。 
     下载验证：示波器探头接 PA4、地夹接 GND，可观察约 1 kHz 的正弦波；串口每秒输出一次"运行正常"。波形由 64 点数组按每秒 64000 点循环送入 DAC 形成。 

### 7.3.5 范例4：DAC循环DMA分段二次抛物波 
     打开范例代码"05-DAC/04-DAC循环DMA分段二次抛物波.hd"，图形代码如下图所示： 

      初始化阶段： 
     ① 初始化 DAC1 的 PA4 输出通道，并设置 UART1 为 115200 波特率。
     ② 创建 64 点数组 waveBuf，用来保存一个周期的波形数字码。
     ③ 调用 buildParabolicWave：先按两段二次式生成一周期样本，再用整数运算缩放，避免浮点误差；图中注释给出的目标码值范围约为 248~3848。
     ④ 以每秒 64000 点启动 DAC1 循环 DMA，输出 1000 Hz 波形。 
      重复执行阶段： 
     ⑤ 检查 DMA 运行状态；若停止则重新启动，正常时打印状态并延时。 
      波形生成函数： 
     ⑥ buildParabolicWave 对 i=031 与 i=3263 分别计算二次式，再将计算结果乘 3600、加偏置并除以 961，最后加 248 写入 waveBuf。前半段上升、后半段下降，边界处保持连续。 
     下载验证：示波器观察 PA4 输出平滑过渡的1kHz抛物波形；串口打印"计算完成：最低码248，最高码3848"。 

### 7.3.6 范例5：DAC按键信号发生器（多波形切换） 
     打开范例代码"05-DAC/05-DAC按键信号发生器.hd"，图形代码如下图所示： 

      初始化阶段： 
     ① 初始化 UART1 和 DAC1，并把 PE2 配为上拉输入的按键引脚。
     ② 准备正弦、方波、三角波、抛物波四组 64 点波形数组。
     ③ 先以 64000 点/秒启动正弦波的循环 DMA 输出。 
      重复执行阶段： 
     ④ 读取上拉输入 PE2，低电平表示按下；延时 20ms 后再次确认，并用"(当前波形+1)%4"在正弦、方波、三角波、抛物波四种数组间循环。
     ⑤ 按当前波形的 0~3 分支处理：每个分支先停止 DAC1 DMA，再打印名称，然后以对应的 64 点数组和每秒 64000 点重新启动。这样避免 DMA 在切换时继续读旧数据源。
     ⑥ 等待按键释放，再进入下一轮扫描，避免一次按下连续切换。 
     下载验证：PE2 为上拉输入，按键需能将其可靠拉低并与板卡共地。每按一次，串口应依次显示四种波形名称；用示波器观察 PA4，确认 1kHz 频率及形状变化，若切换重复先检查按键抖动和释放等待。 

### 7.3.7 范例6：DAC双通道李萨如图形 
     打开范例代码"05-DAC/06-DAC双通道李萨如图形.hd"，图形代码如下图所示： 

      初始化阶段： 
     ① 声明两组 128 点全局数组 xWave、yWave，作为两路 DMA 的常驻数据源。
     ② 调用 buildLissajousWave 生成 X、Y 两路正弦样本。
     ③ 初始化 DAC1（PA4）和 DAC2（PA5），分别接到示波器 X、Y 通道。
     ④ 两个 DMA 都设为每秒 128000 点、每次循环 128 项。xWave 中有 1 个周期，yWave 中有 2 个周期，因此 X 轴约 1kHz、Y 轴约 2kHz；频率差来自数组，而非两路不同的采样率。 
      重复执行阶段： 
     ⑤ 检查两路 DMA 状态，若任一路停止则重新启动两路输出。 
      波形生成函数： 
     ⑥ buildLissajousWave 令 phase=2πi/128，并用 2048+1700sin(phase) 与 2048+1700sin(2phase) 填充 xWave、yWave；图中的"四舍五入"积木把浮点样本转成整数码值。 
     下载验证：示波器 X-Y 模式下，X 接 PA4、Y 接 PA5，两个探头共地；应看到 1:2 频率关系形成的李萨如轨迹。两路由独立定时器先后启动，图形方向和起始相位可能不同，若要求严格固定相位需另做同步设计。 

### 7.3.8 范例7：DAC正弦波ADC回采串口显示 
     打开范例代码"05-DAC/07-DAC正弦波ADC回采串口显示.hd"，图形代码如下图所示： 

      初始化阶段： 
     ① 设置 UART1 为 921600 波特率，创建 DAC 波形表、ADC DMA 缓冲区和串口环形队列等全局数组。
     ② 调用 buildSineWave 生成 256 点正弦表。
     ③ 初始化 DAC1（PA4），按 64000 点/秒启动循环 DMA，输出 250 Hz 正弦波。
     ④ 将 DAC1 的 PA4 输出用导线接到 ADC1/CH10 的 PC0 输入，并使两者共地。图中 ADC1 采用循环 DMA、256 点 adcDmaBuffer 与 71.5 周期采样；连续采样节奏由 ADC 配置决定，没有与 DAC 的 64k 点/秒触发严格同步。 
      ADC 回调阶段： 
     ⑤ ADC DMA 半传输或全传输中断到来时，分别从 adcDmaBuffer 的前 128 项或后 128 项取数据；若 DMA 报传输错误，图中设置 adcBlockError 供主循环打印。
     ⑥ 每 16 个采样求一次平均，并以 (sum+8)÷16 四舍五入，将结果写入 512 项环形串口队列；队列满时不覆盖未发数据，而是增加 adcQueueOverflow 计数。回调只整理数据，避免在中断里直接进行大量串口打印。 
      波形生成函数： 
     ⑦ buildSineWave 按正弦公式计算 256 点数字码，并写入 dacWave。 
      重复执行阶段： 
     ⑧ 主循环先报告采样错误，再从队列尾部逐项取出平均值并经 UART1 换行打印。串口的发送速度与上位机接收能力若不足，队列仍可能溢出，应检查 adcQueueOverflow。 
     下载验证：PA4 接 PC0，示波器探头和板卡共地；串口监视器设 921600，使用支持连续数值绘图的上位机观察回采序列。256 点波形表按每秒 64000 点输出，基波约为 250 Hz；ADC DMA 分块接收后，程序按每 16 点求平均值并输出。 
     七个范例把 DAC 的静态输出、查表播放、按键切换、双通道配合与 ADC 回采串成一条验证链。7.4 节按相同顺序对照函数接口，程序写入的码值与仪表实测电压仍需分别检查。 

## 7.4 库函数 

### 7.4.1 DAC库函数与初始化 
     在使用图形化编程之后，了解底层库函数有助于理解 DAC 的静态电压输出与 DMA 波形输出。SDK 的 lib/wiring.h 和 lib/wiring.c 提供了相应接口。一次完整输出包括以下步骤： 
     第一步，选定 PA4/DAC_CH1 或 PA5/DAC_CH2，调用 DAC_Init(option) 初始化。它会配置模拟引脚、使能 DAC，并把该通道初值设为 0；若同通道 DMA 正在运行，会先停止。 
     第二步，输出固定电压时，调用 DAC_Write(option, value) 写入 0~4095，或用 DAC_WriteMillivolts(option, millivolts, vddaMillivolts) 按给定 VDDA 换算。码值越界、通道未初始化或 DMA 正在运行时可能返回错误，调用方应检查结果。 
     第三步，连续波形先准备在 DMA 运行期间保持有效的 uint16_t 全局或静态数组，再调用 DAC_DMA_Start 指定通道、数组、点数、每秒输出点数及循环选项；通道1 使用 TMR6/DMA2_CH3，通道2 使用 TMR7/DMA2_CH4。 
     第四步，运行期间可用 DAC_DMA_IsRunning、DAC_DMA_GetRemaining、DAC_DMA_GetWriteIndex 查询状态。循环模式下索引回绕，分别展示 DMA 是否运行、剩余传输量和当前写入位置。 
     第五步，切换波形前先调用 DAC_DMA_Stop，确认停止后再使用另一数组并重新启动；不再需要某 DAC 通道时调用 DAC_DeInit。 

### 7.4.2 驱动库函数 
 每个驱动库函数下面依次给出：对应的图形块、下载时生成的 C++ 代码、天问库里真正实现的源码（寄存器路径）、这段代码怎么一步一步走通、使用时要注意什么、最终拨动了哪些寄存器，以及用 HAL 库实现同一件事的写法。DAC_CH1 固定接 PA4、DAC_CH2 固定接 PA5，代码里分别写作 DAC_OPT_PA4_DAC_CH1 和 DAC_OPT_PA5_DAC_CH2，引脚由硬件定死，没有重映射选项。两条路子最终拨动的是同一组开关。 

#### 一、初始化与静态电压输出 
 【调用链速览】图形块 → 生成的 C++ → DAC_Init / DAC_Write / DAC_WriteMillivolts → lib/wiring.c → DAC 的 CR、DHR12Rx、DORx 寄存器。所有静态输出积木最后都落到"往 DHR12Rx 写一个 12 位码"这一件事上。 
 1. DAC 初始化 
 【积木】DAC 初始化积木，下拉选择通道 CH1（PA4）或 CH2（PA5）。 
 
 【图形块生成的源码】 
 DAC_Init(DAC_OPT_PA4_DAC_CH1);//DAC初始化 
 函数说明 ：首次使用某 DAC 通道前调用，配置固定的模拟输出引脚、使能通道并把初始输出码置 0。静态输出和波形输出都需要已初始化的 DAC；若该通道已有 DMA 在运行，重新初始化会先停止它。 
 • option ：DAC_OPT_PA4_DAC_CH1 对应 PA4/通道1；DAC_OPT_PA5_DAC_CH2 对应 PA5/通道2。 
 • 返回值 ：int 值 0 表示通道已初始化；-1 表示通道选项无效或当前芯片构建不提供 DAC。返回 0 后再调用 DAC_Write 或 DAC_WriteMillivolts。 
 【天问库源码】 lib/wiring.h 、 lib/wiring.c 
 int DAC_Init(DAC_BlockOption option)
{
#if APM32_WIRING_HAS_DAC
 if (DAC_DMA_IsRunning(option))
 {
 (void)DAC_DMA_Stop(option);
 }
 if (option == DAC_OPT_PA4_DAC_CH1)
 {
 pinMode(PA4, GPIO_Mode_AIN);
 }
 else if (option == DAC_OPT_PA5_DAC_CH2)
 {
 pinMode(PA5, GPIO_Mode_AIN);
 }
 else
 {
 return -1;
 }

 RCC->APB1ENR |= RCC_APB1ENR_DACEN;

 if (option == DAC_OPT_PA4_DAC_CH1)
 {
 DAC->CR &= ~(DAC_CR_EN1 | DAC_CR_BOFF1 | DAC_CR_TEN1 | DAC_CR_TSEL1 |
 DAC_CR_WAVE1 | DAC_CR_MAMP1 | DAC_CR_DMAEN1);
 DAC->DHR12R1 = 0U;
 DAC->CR |= DAC_CR_EN1;
 }
 else
 {
 DAC->CR &= ~(DAC_CR_EN2 | DAC_CR_BOFF2 | DAC_CR_TEN2 | DAC_CR_TSEL2 |
 DAC_CR_WAVE2 | DAC_CR_MAMP2 | DAC_CR_DMAEN2);
 DAC->DHR12R2 = 0U;
 DAC->CR |= DAC_CR_EN2;
 }
 return 0;
#else
 (void)option;
 return -1;
#endif
} 
 【代码怎么走通】 
 ① 先看这个通道的 DMA 波形是否在跑；如果在跑，先调 DAC_DMA_Stop() 停掉，避免初始化和 DMA 同时配置同一个通道。 
 ② 按 option 把对应引脚配成模拟输入 GPIO_Mode_AIN 。PA4 对应 CH1、PA5 对应 CH2，选错引脚就是配错对象。这一步把引脚的数字输入/输出缓冲断开，否则数字电路会干扰模拟输出。 
 ③ 开 RCC->APB1ENR 里的 DACEN。DAC 挂在 APB1，时钟没开时写 DAC 寄存器不会生效，顺序不能反。 
 ④ 对目标通道做一次"先清后建"：把 CR 里本通道的 EN、BOFF、TEN、TSEL、WAVE、MAMP、DMAEN 全部清零，等于关闭输出缓冲关闭、关触发、关波形发生器、关 DMA，回到一个干净的手动转换状态；再把 DHR12Rx 写 0，让上电后的第一个输出是 0 V，而不是一个未知码值；最后才置 ENx 使能通道。 
 ⑤ 返回 0 表示通道已就绪，之后才能写码值。选项既不是 CH1 也不是 CH2 时直接返回 -1；构建里没有 DAC（APM32_WIRING_HAS_DAC 为 0）时同样返回 -1。 
 【注意点】 
 — 初始化会把该通道的 DMA 停掉。如果正在循环播放波形，直接再调 DAC_Init 会打断播放，切换波形应该用 DAC_DMA_Stop → 换数组 → DAC_DMA_Start，而不是重新初始化。 
 — BOFF 被清零意味着输出缓冲是打开的（BOFF=1 才是关闭缓冲），直接驱动引脚；DAC 输出阻抗较高，带重负载时电压会被拉低，必要时在硬件上加电压跟随器。 
 — 初值写 0 是写进 DHR12R1/2 的保持寄存器；EN 置位后经一个转换时钟进入 DOR1/2，引脚电压随后建立，不要指望写完立刻稳定。 
 — 这里没有重映射：PA4/PA5 是 DAC 的固定输出脚，图形块里也不提供引脚选择。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 GPIOA->CRL（PA4 或 PA5 对应位） 
 模拟模式 
 断开数字缓冲，交给 DAC 输出 
 
 RCC->APB1ENR.DACEN 
 1 
 使能 DAC 时钟 
 
 DAC->CR.ENx 
 1 
 使能目标通道 
 
 DAC->CR.BOFFx / TENx / TSELx / WAVEx / MAMPx / DMAENx 
 0 
 关缓冲关闭位、关触发、关波形、关 DMA，回到手动直写状态 
 
 DAC->DHR12Rx 
 0 
 初始输出码为 0 
 
 NVIC / 中断 
 未涉及 
 DAC 静态输出不需要中断 
 
 【换成 HAL 库怎么写】同样的初始化，HAL 把时钟和引脚交给 MspInit 回调 
 DAC_HandleTypeDef hdac;
hdac.Instance = DAC;
HAL_DAC_Init(&hdac); // 内部调 HAL_DAC_MspInit

void HAL_DAC_MspInit(DAC_HandleTypeDef *hdac) // 用户自己补
{
 __HAL_RCC_DAC_CLK_ENABLE();
 __HAL_RCC_GPIOA_CLK_ENABLE();
 GPIO_InitTypeDef gpio = {0};
 gpio.Pin = GPIO_PIN_4; // CH1 用 PA4
 gpio.Mode = GPIO_MODE_ANALOG;
 HAL_GPIO_Init(GPIOA, &gpio);
}

DAC_ChannelConfTypeDef sConfig = {0};
sConfig.DAC_Trigger = DAC_TRIGGER_NONE; // 手动转换，对应 TEN=0
sConfig.DAC_OutputBuffer = DAC_OUTPUTBUFFER_ENABLE;
HAL_DAC_ConfigChannel(&hdac, &sConfig, DAC_CHANNEL_1);
HAL_DAC_Start(&hdac, DAC_CHANNEL_1); // 置 EN1 
 本工程的 HAL_DAC_MspInit 是 weak 空实现（apm32f1xx_hal_dac.c），时钟和引脚要自己补。天问库的 DAC_Init 把引脚、时钟、通道使能一次性做完；HAL 拆成 Init + MspInit + ConfigChannel + Start 四步，但最后拨动的仍是同一组 CR 和 DHR12R1 位。 
 2. 按数字码输出 
 【积木】DAC 输出积木，VALUE 填 0～4095 的输出码。 
 
 【图形块生成的源码】 
 DAC_Write(DAC_OPT_PA4_DAC_CH1, 2048);//DAC输出 
 函数说明 ：把 12 位数字码写到已启用的 DAC 通道，用于输出固定电压或手动逐点改变电压。想直接控制数模转换码时使用；同一通道正由 DMA 输出波形时先停止 DMA，再进行静态写入。 
 • option ：已经初始化的 PA4/CH1 或 PA5/CH2 选项。
 • value ：右对齐的 12 位输出码，范围 0～4095；理想电压约为 value/4096×VDDA。 
 • 返回值 ：0 表示已接受并写入该码值；-1 表示码值超出 12 位范围、通道无效或未启用，或同通道 DMA 正在运行。返回值说明写码结果，不是引脚电压测量值。 
 【天问库源码】 lib/wiring.c 
 int DAC_Write(DAC_BlockOption option, uint16_t value)
{
#if APM32_WIRING_HAS_DAC
 if (DAC_DMA_IsRunning(option))
 {
 return -1;
 }
 if (value > 0x0FFFU)
 {
 return -1;
 }

 if (option == DAC_OPT_PA4_DAC_CH1)
 {
 if ((DAC->CR & DAC_CR_EN1) == 0U)
 {
 return -1;
 }
 DAC->DHR12R1 = (uint32_t)value;
 return 0;
 }
 if (option == DAC_OPT_PA5_DAC_CH2)
 {
 if ((DAC->CR & DAC_CR_EN2) == 0U)
 {
 return -1;
 }
 DAC->DHR12R2 = (uint32_t)value;
 return 0;
 }
 return -1;
#else
 (void)option;
 (void)value;
 return -1;
#endif
} 
 【代码怎么走通】 
 ① 先看同通道 DMA 是否在跑。DMA 正在往 DHR12Rx 写数据时，CPU 再写会互相打架，所以直接返回 -1；要用静态写入得先停 DMA。 
 ② 检查 value 不超过 0x0FFF（4095），即 12 位右对齐码的范围，越界返回 -1。 
 ③ 再查目标通道的 ENx 是否已经置位。没初始化就写码会被拒绝——这正是必须先 DAC_Init 的原因。 
 ④ 通过检查后把 value 写进 DHR12R1 或 DHR12R2 的低 12 位，返回 0。因为初始化时 TENx=0（触发关闭），写入保持寄存器后经过转换就自动送到输出端，不需要软件触发。 
 【注意点】 
 — 写入的是 12 位右对齐码，代码必须自己在 0～4095 内。4095 对应码值满量程，理想电压是 4095/4096×VDDA，比 VDDA 低一个 LSB，永远差一小步到不了满电源。 
 — 返回 0 只表示码值写进了寄存器，不是引脚电压测量值。码值正确但电压不对，要回头查 VDDA、负载和输出缓冲（6.1.2、6.5.3 的实测偏差）。 
 — 静态写入和 DMA 波形是互斥的：DMA 占用期间本函数一律返回 -1，这是软件层的保护，不是硬件限制。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DAC->CR.EN1 / EN2 
 读，须为 1 
 确认目标通道已使能，否则拒绝写入 
 
 DAC->DHR12R1 / DHR12R2 
 value（0～4095） 
 右对齐 12 位输出码 
 
 DAC->CR.TENx 
 保持 0 
 触发关闭，写保持寄存器即自动转换 
 
 DAC->DOR1 / DOR2 
 间接更新 
 保持寄存器的值经转换后出现在数据输出寄存器 
 
 【换成 HAL 库怎么写】HAL 用 HAL_DAC_SetValue 写码 
 HAL_DAC_SetValue(&hdac, DAC_CHANNEL_1, DAC_ALIGN_12B_R, 2048); 
 HAL_DAC_SetValue 内部按对齐方式算出 DHR12Rx 的地址（DAC_DHR12R1_ALIGNMENT(Alignment)），再把 Data 写进去，和天问库这一句落到同一个寄存器；但它不检查 DMA 占用，也不检查 EN 位，这些由调用方自己保证。 
 3. 按毫伏输出 
 【积木】DAC 按毫伏输出积木，MILLIVOLTS 填目标电压，VDDA_MILLIVOLTS 默认 3300。 
 
 【图形块生成的源码】 
 DAC_WriteMillivolts(DAC_OPT_PA4_DAC_CH1, 1650, 3300);//DAC按毫伏输出 
 函数说明 ：按给定的 VDDA 把目标毫伏数换算成 12 位码，再调用 DAC_Write。读者以"要输出多少毫伏"思考时使用，便于把电压目标直接写进程序；换算仍以传入的 VDDA 为基准。 
 • option ：已初始化的 DAC 通道。
 • millivolts ：目标电压，单位 mV，不能大于 vddaMillivolts。
 • vddaMillivolts ：模拟电源和参考电压 VDDA，单位 mV；必须大于 0，应填该系统实际采用的值。 
 • 返回值 ：0 表示已换算并写入；-1 表示 VDDA 为 0、目标大于 VDDA，或底层 DAC_Write 因通道状态、码值或 DMA 占用而未接受。函数返回的是写入状态，不是实际毫伏数。 
 【天问库源码】 lib/wiring.c 
 int DAC_WriteMillivolts(DAC_BlockOption option, uint32_t millivolts,
 uint32_t vddaMillivolts)
{
 uint32_t code;

 if (vddaMillivolts == 0U || millivolts > vddaMillivolts)
 {
 return -1;
 }

 /* Round millivolts * 4096 / VDDA to the nearest 12-bit DAC code. */
 code = (uint32_t)((((uint64_t)millivolts * 4096ULL) +
 ((uint64_t)vddaMillivolts / 2ULL)) /
 (uint64_t)vddaMillivolts);
 if (code > 0x0FFFU)
 {
 code = 0x0FFFU;
 }
 return DAC_Write(option, (uint16_t)code);
} 
 【代码怎么走通】 
 ① 先做参数校验：VDDA 不能为 0（除法分母），目标毫伏不能大于 VDDA，否则返回 -1。 
 ② 按 code = millivolts × 4096 / VDDA 换算，分子加 VDDA/2 做四舍五入。这里分母用的是 4096，对应 6.1.2 讲的"码值/4096×VDDA"换算，而不是 4095。 
 ③ 换算结果再夹一次上限 0x0FFF，然后调用 DAC_Write 真正写寄存器。所以本函数自己不碰硬件，是 DAC_Write 的一层换算外壳；DAC_Write 会做的 DMA 占用、EN 位、越界检查，这里同样会走到。 
 【注意点】 
 — 第三个参数 VDDA_MILLIVOLTS 一定要填系统实际采用的模拟电源电压。积木默认值是 3300 mV，如果板子实际不是 3.3 V，换算出的码值就会整体偏移，实测电压和设定值对不上。 
 — 换算只保证"程序里的目标电压"在数字上算对，实际电压还受参考电压误差、负载和输出缓冲影响——这正是 7.5.3 里实测值偏离设定值的原因。 
 — 目标电压等于 VDDA 时算出 4096，会被夹到 4095，输出仍比 VDDA 低一个 LSB；这是 12 位 DAC 满量程的固有限制，不是 bug。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 millivolts、vddaMillivolts 
 内存变量 
 换算用的目标电压与参考电压，不直接进寄存器 
 
 code 
 0～4095 
 换算并夹取后的 12 位码 
 
 DAC->DHR12R1 / DHR12R2 
 code 
 由 DAC_Write 写入，本函数间接拨动 
 
 【换成 HAL 库怎么写】HAL 没有毫伏接口，换算要自己做 
 uint32_t code = (uint32_t)((((uint64_t)millivolts * 4096ULL) +
 (3300ULL / 2ULL)) / 3300ULL);
HAL_DAC_SetValue(&hdac, DAC_CHANNEL_1, DAC_ALIGN_12B_R, code); 
 HAL 只接受码值，"电压 → 码值"这一步始终由应用完成；天问库把换算固定做进了 DAC_WriteMillivolts，代价是 VDDA 必须由调用方如实提供。 
 4. 读回输出码 
 【积木】读取 DAC 数码值积木，返回当前通道的输出码。 
 
 【图形块生成的源码】 
 DAC_Read(DAC_OPT_PA4_DAC_CH1) 
 函数说明 ：读取通道输出数据寄存器当前保存的 12 位码值，检查程序当前设置或 DMA 播放到的数字码时使用。它不启动 ADC，也不测量 PA4/PA5 引脚电压。 
 • option ：要读取的 DAC 通道选项。 
 • 返回值 ：0～4095 是当前输出数据寄存器中的码值；-1 表示选项无效或当前构建不提供 DAC。读回 2048 只说明寄存器码值，不等于实际测得的 1/2 VDDA。 
 【天问库源码】 lib/wiring.c 
 int DAC_Read(DAC_BlockOption option)
{
#if APM32_WIRING_HAS_DAC
 if (option == DAC_OPT_PA4_DAC_CH1)
 {
 return (int)(DAC->DOR1 & 0x0FFFU);
 }
 if (option == DAC_OPT_PA5_DAC_CH2)
 {
 return (int)(DAC->DOR2 & 0x0FFFU);
 }
 return -1;
#else
 (void)option;
 return -1;
#endif
} 
 【代码怎么走通】 
 ① 按 option 选择读哪一个通道。CH1 读 DOR1，CH2 读 DOR2，其它值返回 -1。 
 ② 把读回的寄存器值与 0x0FFF 相与，只取低 12 位，作为码值返回（0～4095）。 
 ③ 读的是 DORx——数据输出寄存器，也就是当前真正送到数模转换器的码，不是 DHR12Rx 那个尚未转换的保持值；但要注意它也不是引脚电压的测量值。 
 【注意点】 
 — DAC_Read 不做 ADC 采样、不测引脚电压。读回 2048 只说明输出寄存器里的码是 2048，不能代替万用表——这是初学者最容易误解的地方（6.4.1、6.5.3 都强调过）。 
 — DMA 波形播放期间读回的是 DORx 当前值，会随波形变化；若要看数组播放到哪一点，应该用 DMA 的剩余计数和写入位置接口，而不是 DAC_Read。 
 — 选项无效或构建不支持 DAC 时返回 -1；0～4095 之外的返回值都应当作错误处理。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DAC->DOR1 / DOR2 
 读低 12 位 
 当前数据输出寄存器的码值 
 
 无写操作 
 — 
 本函数只读寄存器，不写任何位 
 
 【换成 HAL 库怎么写】HAL 对应 HAL_DAC_GetValue 
 uint32_t code = HAL_DAC_GetValue(&hdac, DAC_CHANNEL_1); 
 HAL_DAC_GetValue 内部按通道返回 hdac->Instance->DOR1 或 DOR2，与天问库读的是同一个寄存器；区别是它返回 uint32_t、不做 0x0FFF 掩码，调用方要自己按对齐方式解释。 
 5. 关闭通道 
 【积木】DAC 关闭积木，选择要关闭的通道。 
 
 【图形块生成的源码】 
 DAC_DeInit(DAC_OPT_PA4_DAC_CH1);//关闭DAC通道 
 函数说明 ：不再使用某通道时调用，先停止该通道 DMA，再关闭 DAC 对应通道，使引脚不再由 DAC 驱动。准备把引脚交给其他用途，或在实验结束时释放通道时使用。 
 • option ：要关闭的 DAC 通道选项。 
 • 返回值 ：0 表示指定通道已经关闭；-1 表示通道选项无效或当前构建不提供 DAC。调用后重新输出前要再执行 DAC_Init。 
 【天问库源码】 lib/wiring.c 
 int DAC_DeInit(DAC_BlockOption option)
{
#if APM32_WIRING_HAS_DAC
 (void)DAC_DMA_Stop(option);
 if (option == DAC_OPT_PA4_DAC_CH1)
 {
 DAC->CR &= ~DAC_CR_EN1;
 }
 else if (option == DAC_OPT_PA5_DAC_CH2)
 {
 DAC->CR &= ~DAC_CR_EN2;
 }
 else
 {
 return -1;
 }

 /* Save power when neither DAC channel is active. */
 if ((DAC->CR & (DAC_CR_EN1 | DAC_CR_EN2)) == 0U)
 {
 RCC->APB1ENR &= ~RCC_APB1ENR_DACEN;
 }
 return 0;
#else
 (void)option;
 return -1;
#endif
} 
 【代码怎么走通】 
 ① 先无条件调 DAC_DMA_Stop()，把这个通道可能正在跑的 DMA 停掉，返回值用 (void) 丢弃——关闭通道时重点是清干净状态，不纠结停止过程的结果。 
 ② 按 option 清掉对应通道的 ENx 位，通道停止转换，引脚不再由 DAC 驱动。 
 ③ 再看两个通道的 EN 位是否都为 0：只有当 CH1、CH2 都关了，才把 RCC 里的 DACEN 清掉省电。只关一路时另一路还在用，DAC 时钟保持开启。 
 ④ 选项无效返回 -1，否则返回 0。 
 【注意点】 
 — 关闭后想再输出必须重新 DAC_Init；DAC_DeInit 只清 ENx，不会恢复初值，重新初始化才会把 DHR12Rx 写回 0。 
 — DAC 输出的是模拟电压，引脚此时处于模拟模式，既不是高阻数字口也不是普通 GPIO；要做别的用途，应把引脚重新 pinMode 成需要的功能。 
 — 两个通道共用同一个 DACEN 时钟位，SDK 用"两路 EN 都为 0 才关时钟"来避免关掉还在工作的另一路。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DAC->CR.ENx 
 0 
 关闭目标通道 
 
 DAC->CR.EN1 与 EN2 
 都为 0 时 
 判定两路都关，才允许关时钟 
 
 RCC->APB1ENR.DACEN 
 0（条件） 
 两路都停后关 DAC 时钟省电 
 
 DMA 通道 
 由 DAC_DMA_Stop 释放 
 停止并归还占用的 DMA 
 
 【换成 HAL 库怎么写】HAL 用 HAL_DAC_Stop + HAL_DAC_DeInit 
 HAL_DAC_Stop(&hdac, DAC_CHANNEL_1);
HAL_DAC_DeInit(&hdac); // 内部调 MspDeInit 关时钟、复位引脚 
 HAL 把关通道（Stop，清 EN1）和关外设（DeInit，关时钟）分成两步，且 DeInit 针对整个 DAC 句柄、不区分通道；天问库的 DAC_DeInit 一次完成"停 DMA + 关指定通道 + 两路都关时关时钟"。 

#### 二、DMA 波形输出 
 【调用链速览】图形块 → 生成的 C++ → DAC_DMA_Start/Stop 与查询接口 → lib/wiring.c → TMR6/TMR7、DMA2_CH3/CH4 与 DAC 的 CR、DHR12Rx。CPU 只交代数组、点数、采样率和循环选项，之后由定时器按节拍触发 DMA 逐点搬运。 
 通道和硬件资源是固定的：CH1（PA4）用 TMR6 更新事件触发、走 DMA2_CH3、写 DHR12R1；CH2（PA5）用 TMR7 更新事件触发、走 DMA2_CH4、写 DHR12R2。源码里用两个静态上下文 dac1DmaContext、dac2DmaContext 分别记录各自的 DMA 通道、定时器、数组长度和运行状态。 
 6. 启动 DMA 波形 
 【积木】启动 DAC DMA 波形输出积木，填数组名、点数、采样率和是否循环。 
 
 【图形块生成的源码】 
 DAC_DMA_Start(DAC_OPT_PA4_DAC_CH1, (const uint16_t *)waveBuf, (uint16_t)(64), (uint32_t)(44100), 1U, 0, 0);//启动DAC DMA波形输出 
 函数说明 ：把 uint16_t 数组作为一串 12 位输出码，由 TMR6/TMR7 按固定节奏触发 DMA 逐点写入 DAC。需要正弦波、阶梯波等连续波形时使用；数组在停止 DMA 前必须一直有效，一周期输出频率约等于 sampleRate 除以每周期点数。 
 • option ：PA4/CH1 或 PA5/CH2；分别使用对应的定时器和 DMA 通道。
 • buffer ：右对齐 12 位码的全局或静态 uint16_t 数组首地址；运行期间保持有效。
 • count ：数组元素个数，至少 1；循环模式下播放完最后一项回到第一项。
 • sampleRate ：每秒输出的点数，单位点/秒，必须大于 0 且在定时器可实现的范围内。
 • circular ：非零表示循环播放，0 表示播放一遍。
 • callback ：可选 DMA 事件回调，不需要时传 0。
 • userData ：传给回调的用户指针，不需要时传 0。 
 • 返回值 ：0（APM32_DMA_OK）表示波形播放已启动；-1 参数或采样速率无效，-2 同通道忙，-4 当前构建不支持该 DMA 路径；DMA 资源或传输配置也可能返回其对应负值错误码。只在返回 0 后把数组视为正在播放。 
 【天问库源码】 lib/wiring.c 
 int DAC_DMA_Start(DAC_BlockOption option, const uint16_t *buffer,
 uint16_t count, uint32_t sampleRate, uint8_t circular,
 APM32_DMA_Callback callback, void *userData)
{
#if APM32_WIRING_HAS_DAC_DMA
 DAC_DMA_Context *context = DAC_DMA_GetContext(option);
 volatile void *dataRegister;
 int result;

 if (context == (DAC_DMA_Context *)0 || buffer == (const uint16_t *)0 ||
 count == 0U || sampleRate == 0U)
 {
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }
 if (context->running)
 {
 return APM32_DMA_ERROR_BUSY;
 }
 if (DAC_Init(option) != 0)
 {
 return APM32_DMA_ERROR_UNSUPPORTED;
 }

 if (option == DAC_OPT_PA4_DAC_CH1)
 {
 RCC->APB1ENR |= RCC_APB1ENR_TIM6EN;
 dataRegister = (volatile void *)&DAC->DHR12R1;
 /* TSEL=000 selects TMR6_TRGO. */
 DAC->CR &= ~DAC_CR_TSEL1;
 }
 else
 {
 RCC->APB1ENR |= RCC_APB1ENR_TIM7EN;
 dataRegister = (volatile void *)&DAC->DHR12R2;
 /* TSEL=010 selects TMR7_TRGO. */
 DAC->CR = (DAC->CR & ~DAC_CR_TSEL2) | DAC_CR_TSEL2_1;
 }

 result = DAC_DMA_ConfigureTimer(context->timer, sampleRate);
 if (result != APM32_DMA_OK) return result;

 result = DMA_Claim(context->dmaChannel, APM32_DMA_OWNER_DAC);
 if (result != APM32_DMA_OK) return result;

 context->bufferCount = count;
 context->circular = circular ? 1U : 0U;
 context->running = 1U;
 context->callback = callback;
 context->userData = userData;

 result = DMA_PeripheralTransferStart(context->dmaChannel,
 APM32_DMA_OWNER_DAC,
 dataRegister, (void *)buffer, count,
 APM32_DMA_WIDTH_16BIT,
 APM32_DMA_MEMORY_TO_PERIPHERAL,
 1U, context->circular,
 DAC_DMA_InternalCallback, context);
 if (result != APM32_DMA_OK)
 {
 context->running = 0U;
 context->bufferCount = 0U;
 context->callback = (APM32_DMA_Callback)0;
 context->userData = (void *)0;
 (void)DMA_Release(context->dmaChannel, APM32_DMA_OWNER_DAC);
 return result;
 }

 DAC_DMA_SetRequest(option, 1U);
 context->timer->CR1 |= TIM_CR1_CEN;
 return APM32_DMA_OK;
#else
 (void)option; (void)buffer; (void)count; (void)sampleRate;
 (void)circular; (void)callback; (void)userData;
 return APM32_DMA_ERROR_UNSUPPORTED;
#endif
} 
 【代码怎么走通】 
 ① 先查参数：option 有效、buffer 非空、count 和 sampleRate 非 0；再查该通道 running 标志，已在播放就返回 BUSY，不允许重叠启动。 
 ② 调 DAC_Init(option) 确保通道已初始化——所以波形积木不需要先放一个 DAC 初始化积木，函数内部会做。DAC_Init 会停掉正在跑的 DMA，但上一步已经排除了 running，这里只是补齐初始化。 
 ③ 按通道开定时器时钟（CH1 开 TIM6、CH2 开 TIM7），把 DMA 的目标地址定为对应的 DHR12Rx，再设触发选择 TSEL：CH1 清 TSEL1 取 000 选 TMR6_TRGO，CH2 把 TSEL2 设成 010 选 TMR7_TRGO。这一步把"哪个定时器触发哪个通道"用寄存器固定下来。 
 ④ DAC_DMA_ConfigureTimer 按 sampleRate 算 PSC 和 ARR。它先取 APB1 定时器时钟（分频不为 1 时倍频），再找一个 16 位以内的 PSC/ARR 组合使更新频率最接近目标采样率：divisor≈timerClock/sampleRate，PSC=(divisor−1)/65536，ARR=period−1。最后把定时器 CR1 清零、CR2 的 MMS 设为更新事件输出到 TRGO、写 PSC/ARR、清 CNT、用 EGR.UG 装载。采样率为 0 或超出定时器能力返回参数错误。 
 ⑤ DMA_Claim 向公共管理器申请通道，防止别的外设占用。随后把数组指针、长度、16 位宽度、内存到外设方向、内存地址自增、循环标志和内部回调写进上下文，置 running=1。 
 ⑥ DMA_PeripheralTransferStart 配置 DMA：源是 buffer、目标是 DAC 的 DHR12Rx、长度 count、16 位宽度、循环模式由 circular 决定。启动失败时完整回滚——清 running、清回调和 userData、DMA_Release 归还通道，不留半成品状态。 
 ⑦ 最后 DAC_DMA_SetRequest(option, 1) 置 CR 的 DMAENx 与 TENx（允许 DMA 搬运、允许外部触发），再置定时器 CR1.CEN 启动计数。从这一刻起，每次定时器更新事件触发 DMA 搬一个码到 DHR12Rx。 
 【注意点】 
 — buffer 必须是在 DMA 停止前一直有效的全局或静态 uint16_t 数组。传函数内的局部数组会在返回后失效，DMA 搬到的是无效内存——积木默认名是 waveBuf，对应全局数组。 
 — 数组里存的是右对齐 12 位码（0～4095），不是毫伏值；按 4096×电压/VDDA 先换算好再填进数组。 
 — sampleRate 是每秒输出点数，波形频率约等于 sampleRate ÷ 每周期点数。例如 64 点、44100 点/秒，波形约 689 Hz。定时器只有 16 位 PSC/ARR，过高的采样率会因分频组合超出范围而返回参数错误。 
 — circular 非 0 时循环播放，数组写满后回到开头覆盖式重播；为 0 时播放一遍，内部回调会在 COMPLETE 事件后自动停定时器、清 DMAENx/TENx、清 running 并归还通道。 
 — 回调在 DMA 中断上下文执行，只适合置标志、搬数据，不要在里面做耗时操作；不需要回调时传 0。 
 — 返回值用的是 APM32_DMA 的错误码：0（APM32_DMA_OK）成功，-1（INVALID_ARGUMENT）参数或采样率无效，-2（BUSY）同通道忙，-4（UNSUPPORTED）构建不支持 DAC DMA；DMA 申请失败还会返回对应负值。只有返回 0 才视为真正开始播放。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB1ENR.TIM6EN / TIM7EN 
 1 
 开对应定时器时钟 
 
 DAC->CR.TSEL1 / TSEL2 
 000 / 010 
 CH1 选 TMR6_TRGO，CH2 选 TMR7_TRGO 
 
 TMR6/TMR7->CR2.MMS 
 更新为 TRGO 
 定时器更新事件输出给 DAC 作触发 
 
 TMR6/TMR7->PSC、ARR、CNT 
 按 sampleRate 计算 
 决定触发节拍，即采样率 
 
 TMR6/TMR7->EGR.UG 
 1 
 装载预分频与自动重装值 
 
 DMA2_CH3/CH4->CMAR、CPAR、CNDTR 
 buffer、&DHR12Rx、count 
 源、目标和长度 
 
 DMA2_CH3/CH4->CCR 
 16 位、内存到外设、循环位 
 搬运方式，EN=1 启动 
 
 DAC->CR.DMAENx、TENx 
 1 
 允许 DMA 搬运并允许外部触发 
 
 TMR6/TMR7->CR1.CEN 
 1 
 启动定时器计数 
 
 【换成 HAL 库怎么写】HAL 用 HAL_DAC_Start_DMA 配定时器触发 
 // sConfig.DAC_Trigger = DAC_TRIGGER_T6_TRGO; (CH1) 或 T7_TRGO (CH2)
HAL_DAC_ConfigChannel(&hdac, &sConfig, DAC_CHANNEL_1);
HAL_DAC_Start_DMA(&hdac, DAC_CHANNEL_1, (uint32_t *)waveBuf, 64,
 DAC_ALIGN_12B_R); 
 HAL 这边要在 ConfigChannel 里用 DAC_TRIGGER_T6_TRGO/T7_TRGO 选好触发源，并自行配置定时器 TRGO；HAL_DAC_Start_DMA 内部置 CR 的 DMAEN 与 TEN 并启动 DMA。天问库多做的是 DMA 通道申请/归还、采样率到 PSC/ARR 的换算和运行上下文维护，HAL 把这些交给用户和句柄。 
 7. 查询 DMA 是否运行 
 【积木】DAC DMA 波形运行状态积木，返回一个布尔值。 
 
 【图形块生成的源码】 
 DAC_DMA_IsRunning(DAC_OPT_PA4_DAC_CH1) 
 函数说明 ：查询某 DAC 通道的 DMA 波形输出是否正在运行。切换波形或改用 DAC_Write 静态写入前先查询，便于决定是否需要停止 DMA。 
 • option ：要查询的 DAC 通道。 
 • 返回值 ：非零表示 DMA 正在运行；0 表示未运行，或通道选项无效、当前构建不支持 DAC DMA。它是运行状态，不代表当前实际输出电压。 
 【天问库源码】 lib/wiring.c 
 uint8_t DAC_DMA_IsRunning(DAC_BlockOption option)
{
#if APM32_WIRING_HAS_DAC_DMA
 DAC_DMA_Context *context = DAC_DMA_GetContext(option);
 return context != (DAC_DMA_Context *)0 ? context->running : 0U;
#else
 (void)option;
 return 0U;
#endif
} 
 【代码怎么走通】 
 ① 通过 DAC_DMA_GetContext 把 option 映射到对应的上下文；CH1、CH2 各有一个静态上下文，其它值得到空指针。 
 ② 找到上下文就返回它的 running 标志，找不到返回 0。running 在 DAC_DMA_Start 成功后置 1，在停止或 DMA 完成回调里清 0。整个函数不读任何寄存器，是纯软件状态查询。 
 【注意点】 
 — 这是"模式标志"而不是"当前有电压"：返回 1 只说明 DMA 播放任务在跑，不代表某个具体输出电压。 
 — 无效通道或构建不支持 DAC DMA 时也返回 0，所以 0 要结合场景理解：可能是没在播放，也可能是通道无效。 
 — 切换波形、改用 DAC_Write 静态写入之前，先用它判断是否需要 DAC_DMA_Stop。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 context->running 
 读 
 软件运行标志，不对应寄存器位 
 
 USART / DAC / DMA 寄存器 
 不读 
 纯软件状态查询 
 
 【换成 HAL 库怎么写】查句柄状态 
 if (hdac.State == HAL_DAC_STATE_BUSY) { /* 正在输出 */ }
// DMA 是否忙可查 hdma->State 或 HAL_DMA_GetState() 
 HAL 用句柄里的 State 枚举表示忙闲，是软件状态；天问库把它封成一个直接的 0/1 返回值。 
 8. 查询本轮剩余点数 
 【积木】DAC DMA 剩余点数积木。 
 
 【图形块生成的源码】 
 DAC_DMA_GetRemaining(DAC_OPT_PA4_DAC_CH1) 
 函数说明 ：查看当前一轮 DMA 传输中还剩多少数组元素，适合观察播放进度。循环模式下，每轮末尾又会回到数组开头，因此该值周期性变化。 
 • option ：与波形启动时相同的通道选项。 
 • 返回值 ：返回当前一轮尚未传输的样本数；未运行、通道无效或构建不支持时返回 0。0 不单独表示"已永久结束"，循环模式下还要结合 DAC_DMA_IsRunning 判断。 
 【天问库源码】 lib/wiring.c 
 uint16_t DAC_DMA_GetRemaining(DAC_BlockOption option)
{
#if APM32_WIRING_HAS_DAC_DMA
 DAC_DMA_Context *context = DAC_DMA_GetContext(option);
 if (context == (DAC_DMA_Context *)0 || !context->running) return 0U;
 return DMA_GetRemaining(context->dmaChannel);
#else
 (void)option;
 return 0U;
#endif
} 
 【代码怎么走通】 
 ① 先查上下文有效且 running 为真，否则返回 0。 
 ② 再调 DMA_GetRemaining 读该 DMA 通道的剩余计数 CNDTR，得到当前这一轮还有多少个元素没搬。循环模式下 CNDTR 减到 0 后会由硬件自动重装初值，从头再计。 
 ③ 所以它反映的是"本轮剩余"，不是整个播放任务的累计剩余——循环播放没有总长度概念。 
 【注意点】 
 — 未运行、通道无效、构建不支持时也返回 0；单看这个返回值分不清"播完了"和"没在播"，要配合 DAC_DMA_IsRunning。 
 — 已输出的点数可以用 count − remaining 反推，但循环模式下这只对当前一轮有意义，跨轮累计要应用层自己记。 
 — CNDTR 属于 DMA 外设，不是 DAC；它只说明搬运进度，不代表引脚上已经输出的电压。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 context->running 
 读，须为 1 
 确认正在播放 
 
 DMA2_CH3/CH4->CNDTR 
 读 
 当前一轮剩余传输点数，循环到 0 自动重装 
 
 【换成 HAL 库怎么写】读 DMA 计数器自行换算 
 uint16_t remaining = __HAL_DMA_GET_COUNTER(&hdma_dac_ch1); 
 HAL 公共 DAC 接口没有暴露剩余点数，要直接读 hdma 句柄的计数器宏；天问库把它包成一条带运行检查的调用。 
 9. 查询当前写入位置 
 【积木】DAC DMA 写入位置积木。 
 
 【图形块生成的源码】 
 DAC_DMA_GetWriteIndex(DAC_OPT_PA4_DAC_CH1) 
 函数说明 ：取得 DMA 在波形数组中的下一传输位置，用于观察现在播放到哪一段。改写波形数组或在屏幕显示播放进度时，可结合运行状态和该索引。 
 • option ：与 DAC_DMA_Start 相同的通道选项。 
 • 返回值 ：返回 0～count-1 的位置；循环模式下会回到 0。未运行或选项无效时也返回 0，因此先查询 DAC_DMA_IsRunning。该值表示数组位置，不是输出电压或累计输出样本数。 
 【天问库源码】 lib/wiring.c 
 uint16_t DAC_DMA_GetWriteIndex(DAC_BlockOption option)
{
#if APM32_WIRING_HAS_DAC_DMA
 DAC_DMA_Context *context = DAC_DMA_GetContext(option);
 uint16_t remaining;
 if (context == (DAC_DMA_Context *)0 || !context->running ||
 context->bufferCount == 0U) return 0U;
 remaining = DMA_GetRemaining(context->dmaChannel);
 if (remaining == 0U || remaining >= context->bufferCount) return 0U;
 return (uint16_t)(context->bufferCount - remaining);
#else
 (void)option;
 return 0U;
#endif
} 
 【代码怎么走通】 
 ① 先确认上下文有效、running 为真、bufferCount 非 0，任一不满足返回 0。 
 ② 读 DMA 剩余计数 remaining。 
 ③ 用 bufferCount − remaining 反推 DMA 当前写到数组的哪个下标。对 remaining 为 0 或不小于 bufferCount 的异常值返回 0，避免算出越界下标。 
 ④ 返回的是本轮 0～count−1 的下标，循环模式写满后会回到 0。 
 【注意点】 
 — DMA 只管往数组搬数据，写到哪儿要由 CPU 用计数反推——这是循环缓冲区的通用做法，天问库替你把下标算好了（第4章串口 DMA 的 dmaReceiveWriteIndex 是同一个思路）。 
 — 返回值是数组下标，不是电压值，也不是累计输出点数；要判断某段数据是否已被新数据覆盖，需结合上一轮读到的下标比较。 
 — 未运行时也返回 0，所以先查 DAC_DMA_IsRunning 再解释这个结果。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DMA2_CH3/CH4->CNDTR 
 读 
 本轮剩余点数 
 
 context->bufferCount 
 读 
 启动时的数组长度 
 
 返回值 
 count − remaining 
 DMA 当前写入数组的下标 
 
 【换成 HAL 库怎么写】自己用计数值相减 
 uint16_t count = 64;
uint16_t remaining = __HAL_DMA_GET_COUNTER(&hdma_dac_ch1);
uint16_t pos = count - remaining; 
 HAL 不提供现成接口，长度、计数器、边界判断都要应用自己维护；这一块是两类库差距最明显的地方。 
 10. 停止 DMA 波形 
 【积木】停止 DAC DMA 波形输出积木。 
 
 【图形块生成的源码】 
 DAC_DMA_Stop(DAC_OPT_PA4_DAC_CH1);//停止DAC DMA波形输出 
 函数说明 ：准备更换波形数组、改用静态输出或结束连续波形时调用。它停止定时器触发和 DMA，并释放通道占用；返回后才可更换或释放原数组。 
 • option ：要停止的 DAC 通道选项。 
 • 返回值 ：0 表示已经停止，原本未运行时也返回 0；-1 表示选项无效；停止或释放 DMA 资源时可能返回相应负值错误码。 
 【天问库源码】 lib/wiring.c 
 int DAC_DMA_Stop(DAC_BlockOption option)
{
#if APM32_WIRING_HAS_DAC_DMA
 DAC_DMA_Context *context = DAC_DMA_GetContext(option);
 int result;
 if (context == (DAC_DMA_Context *)0)
 {
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }
 context->timer->CR1 &= ~TIM_CR1_CEN;
 DAC_DMA_SetRequest(option, 0U);
 if (!context->running) return APM32_DMA_OK;

 result = DMA_Stop(context->dmaChannel, APM32_DMA_OWNER_DAC);
 context->running = 0U;
 context->bufferCount = 0U;
 context->callback = (APM32_DMA_Callback)0;
 context->userData = (void *)0;
 if (DMA_Release(context->dmaChannel, APM32_DMA_OWNER_DAC) != APM32_DMA_OK &&
 result == APM32_DMA_OK)
 {
 result = APM32_DMA_ERROR_NOT_OWNER;
 }
 return result;
#else
 (void)option;
 return APM32_DMA_ERROR_UNSUPPORTED;
#endif
} 
 【代码怎么走通】 
 ① 查上下文有效性，无效返回参数错误。 
 ② 先清定时器 CR1.CEN 停计数，再调 DAC_DMA_SetRequest(option, 0) 清 CR 的 DMAENx 与 TENx——顺序是先断触发源和 DMA 请求，再停 DMA。 
 ③ 若本来就没在跑（running 为 0），到这儿就返回 OK——所以"停止一个没播放的通道"不算错误。 
 ④ 正在跑则 DMA_Stop 停通道，清 running、bufferCount、回调和 userData，再 DMA_Release 把通道还给公共管理器。归还失败而停止成功时，返回 NOT_OWNER 让调用方知道资源没还干净。 
 【注意点】 
 — 它是"中止"不是"等播完"：停止后数组里没播完的点不会补发，接收端（或波形观察）会看到半帧。 
 — 停止后引脚保持在最后一个写入的码值对应的电压，不会自动回到 0；要归零得再 DAC_Write(0) 或重新 DAC_Init。 
 — 确认返回成功后再更换或释放原数组——DMA 可能还在读这块内存，过早释放会读到无效数据。 
 — 和 DAC_Init 的关系：DAC_Init 内部会调 DAC_DMA_Stop，但主动切换波形时显式调用本函数更清楚，也便于检查返回值。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TMR6/TMR7->CR1.CEN 
 0 
 停定时器计数 
 
 DAC->CR.DMAENx、TENx 
 0 
 禁止 DMA 搬运和外部触发 
 
 DMA2_CH3/CH4->CCR.EN 
 0 
 停 DMA 通道 
 
 DMA 通道占用 
 归还 
 DMA_Release 交还公共管理器 
 
 【换成 HAL 库怎么写】停 DMA 再停通道 
 HAL_DAC_Stop_DMA(&hdac, DAC_CHANNEL_1);
// 或 HAL_DAC_Stop(&hdac, DAC_CHANNEL_1); 只停 DAC 转换 
 HAL_DAC_Stop_DMA 内部停 DMA 并清 DMAEN，但通道归还由 hdma 句柄管理；天问库显式调 DMA_Release()，并把定时器停止、触发关闭一起做掉。 
 11. 收尾：回调与完成处理 
 【代码怎么走通】最后看一眼 DMA 事件回调 DAC_DMA_InternalCallback，它决定一次播放什么时候算结束。 
 ① 回调收到 channel、event 和 userData（就是启动时传入的上下文）。 
 ② 若发生错误，或播放一遍结束（COMPLETE 且非循环模式），就把定时器 CEN 清 0、调 DAC_DMA_SetRequest 关掉 DMAENx/TENx、清 running 和 bufferCount、清回调与 userData，并 DMA_Release 归还通道。 
 ③ 最后如果调用方传了自己的回调，把它原样转发出去，用户代码就能在播放完成时得到通知。 
 ④ 循环模式下每播完一轮的 COMPLETE 事件不会触发这套清理，波形会一直重播，直到显式调用 DAC_DMA_Stop。 
 【注意点】 
 — 用户回调在 DMA 中断上下文执行，只置标志、不做耗时操作；需要更新界面或做计算，应在主循环里看到标志后再做。 
 — 非循环播放结束后 running 会自动变 0，此时再查 DAC_DMA_IsRunning 得到 0，这是正常结束，不是失败。 
 — 两路 DMA 各有独立上下文，CH1 和 CH2 可以同时循环播放各自的数组（7.3 里的双通道李萨如图形就是这么做的）。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 TMR6/TMR7->CR1.CEN 
 0 
 错误或单次播完时停计数 
 
 DAC->CR.DMAENx、TENx 
 0 
 关 DMA 搬运与触发 
 
 DMA 通道占用 
 归还 
 单次播完或出错时释放 
 
 context->running 
 0 
 软件运行标志清零 

## 7.5 AI Coding生成C++代码 

### 7.5.1 前言 
 前面几节以图形化范例走通了 DAC 的输出流程，但积木把引脚模式、通道使能和码值换算都封装在块里，读者看到的是"填参数"而不是"配置过程"。AI 编程助手提供了另一条路径：用自然语言描述需求，阅读生成的源码与注释，再对照工程源码和手册核验关键参数，即可在不逐位编写寄存器的情况下完成外设配置。本节按与助手的实际对话顺序记录两个场景：场景一用一段提示词让通道1、通道2 同时输出 1.65 V 与 0.825 V，验证双通道各自独立；场景二用一根杜邦线把 PA4 接到 PA5，让 ADC 回读自己输出的电压，构成"数字→电压→数字"的闭环。对话中的提问、助手的检索与自查、下载后的实测偏差都保留下来——除数取 4096 还是 4095、码值 0 时 ADC 为何读到 3、探头不共地会看到什么，这些正是 7.1、7.2 两节概念的落地检验。7.5.4 节再把上述做法提炼为五个步骤，供读者迁移到新的需求。 

### 7.5.2 场景一：双通道输出 1.65 V 与 0.825 V 

#### 7.5.2.1 提示词与生成过程 
 提交的提示词只交代四件事：芯片型号、两个通道各自的引脚、两个目标电压；另外要两样东西——对应的积木与带注释的源码。 
 请你写一个 APM32F103 用 DAC 通道1（PA4）输出 1.65V，DAC通道2（PA5）输出 0.825V 固定电压的程序，并说明它相当于天问 Block 中的哪些图形化指令。我要看源码和注释学习。 
 它没有提分辨率、对齐方式和参考电压，也没有提换算公式。这不是遗漏：这几项在 7.1、7.2 两节已经讲过，正好可以从生成结果里再认一遍；把参数全部写死的提示词看似严谨，实际会把最该学习的那一步替读者做掉。 

 验证表把两个预期值连原理一起写出：PA4 的 1.65 V 是 2048/4096×3.3，PA5 的 0.825 V 是 1024/4096×3.3——同一把尺子，只是取的份数不同。这正是本场景想让人记住的一句话：两个通道共用 VDDA，各自只决定"取几分之几"。 
 下载验证 ：万用表直流电压档，黑表笔接 GND，红表笔量 PA4 约 1.65 V、量 PA5 约 0.825 V；两路可同时测量，互不影响。 
 偏差怎么判断，助手给了一个界限：若某一路与预期差超过 ±50 mV，先怀疑板上 VDDA 不是 3.300 V。程序里的 3300 只是填进去的基准，USB 供电时 LDO 实际可能只有 3.2 V 左右；此时 DAC 的输出与万用表的读数都是"诚实"的，错的是公式里的那把尺子，量一下 3.3 V 电源轨即可确认。这条与 7.3.2 的提示是同一句话，只是这里给出了具体数值。 
 助手留下的两道思考题正好用本节内容回答，读者不妨先算再对照。其一，把 CH2_MV 由 825 改为 2475，PA5 应输出多少、码值是多少？——2475×4096÷3300 = 3072，即四分之三量程 2.475 V，可见"码值是编号，比例才决定电压"。其二，要让 PA4 的电压跟着一个 0~3.3 V 的电位器实时变化，该在哪里加一根线？——电位器抽头接 ADC 输入，程序把 ADC 结果写给 DAC，即 7.3.3 范例2 的透传思路，只是把采集与输出放在了同一颗芯片的两组引脚上。 

#### 7.5.2.2 完整源码与三段解读 
 程序全文如下。两个目标电压被提到文件开头做成宏（CH1_MV、CH2_MV），改电压只改这两个数，散落在函数调用里的常数则容易改漏；这也是后文核验时一眼能找到参数的原因。 
 ===================== 头文件 ======================//
 #include <APM32F103xx.h> // HAL + wiring(图形块 API) 统一入口
 #include <stdint.h> // uint16_t / uint32_t

 //====================== 宏定义 ======================//
 // 本板参考电压 VDDA = 3.3V = 3300mV。DAC 输出电压永远以它为上界。
 #define VDDA_MV 3300u
 #define CH1_MV 1650u // PA4 目标电压
 #define CH2_MV 825u // PA5 目标电压

 //====================== 主程序 ======================//
 int main(void)
{
 /* ============================================================================
 * 程序目标：DAC 双通道同时输出两路固定直流电压
 * 通道1 → PA4 = 1.65V (半量程，数字码约 2048)
 * 通道2 → PA5 = 0.825V (四分之一量程，数字码约 1024)
 *
 * 一句话理解：DAC 就是一个"数字水龙头"。你给它一个 0~4095 的刻度，
 * 它就在引脚上拧出 刻度/4096 × 3.3V 的电压。两个通道 = 两个独立水龙头。
 *
 * 电压公式（双向都成立）：Vout = 数字码 / 4096 × VDDA
 * 数字码 = 四舍五入(目标mV × 4096 / VDDA)
 * 1.65V → 1650 × 4096 / 3300 = 2048 → 回代 2048/4096×3.3 = 1.650V ✓
 * 0.825V→ 825 × 4096 / 3300 = 1024 → 回代 1024/4096×3.3 = 0.825V ✓
 * （巧合：这两个目标值正好落在整数码上，所以理论输出零误差）
 *
 * 数据流（顺着这条链路理解全程序）：
 * ① APM32F103xx_init() → 建立 1ms 系统时基（HAL/wiring 运行环境）
 * ② DAC_Init(CH1/CH2) → 开 DAC、GPIOA 时钟，把 PA4/PA5 配成模拟模式，
 * 使能两个通道，初始输出 0V
 * ③ DAC_WriteMillivolts → 把"目标毫伏"换算成 12 位码写入输出寄存器
 * ④ while(1) 空转 → DAC 是锁存型外设，写一次就一直保持，CPU 无事可做
 *
 * 验证方法：万用表直流档，黑表笔接 GND，
 * 红表笔量 PA4 → 约 1.65V；红表笔量 PA5 → 约 0.825V。
 *
 * 注意：PA4 同时是 SPI1_NSS/ADC1_IN4，PA5 同时是 SPI1_SCK/ADC1_IN5，
 * 用 DAC 时不要混用这几个外设的默认引脚。
 * ========================================================================== */
 APM32F103xx_init();

 /* ---- 第②步：初始化两个 DAC 通道 ----
 * 相当于天问 Block 图形化指令：
 * [初始化 DAC] 选 "PA4_DAC_CH1"
 * [初始化 DAC] 选 "PA5_DAC_CH2"
 * 返回 0 表示成功。函数内部完成：使能 DAC/GPIOA 时钟 → 引脚配模拟模式 → 使能通道。
 */
 DAC_Init(DAC_OPT_PA4_DAC_CH1);
 DAC_Init(DAC_OPT_PA5_DAC_CH2);

 /* ---- 第③步：设定两路输出电压 ----
 * 相当于天问 Block 图形化指令：
 * [DAC 写入电压] 通道=PA4_DAC_CH1 值=1650mV 参考=3300mV
 * [DAC 写入电压] 通道=PA5_DAC_CH2 值=825mV 参考=3300mV
 * 第三个参数是参考电压 VDDA(3300mV)，函数内部自动换算成数字码。
 * 返回 0 成功；-1 表示电压超过参考电压等参数错误。
 */
 DAC_WriteMillivolts(DAC_OPT_PA4_DAC_CH1, CH1_MV, VDDA_MV); // → 约 1.65V
 DAC_WriteMillivolts(DAC_OPT_PA5_DAC_CH2, CH2_MV, VDDA_MV); // → 约 0.825V

 /* ---- 第④步：保持输出 ----
 * DAC 写入后由硬件锁存，PA4/PA5 持续输出各自电压，无需刷新、无需中断。
 */
 while (1) {
 /* 空循环，两路电压稳定输出中 */
 }
 return 0;
}

/* ============================================================================
 * 附一：本程序等价的 HAL 底层写法（学习对照，勿取消注释，否则会与 main 冲突）
 * ----------------------------------------------------------------------------
 * 每一个图形块调用，在 HAL 层其实是这些操作（双通道）：
 *
 * DAC_Init(DAC_OPT_PA4_DAC_CH1) ≈
 * __HAL_RCC_DAC_CLK_ENABLE(); __HAL_RCC_GPIOA_CLK_ENABLE();
 * GPIOA: PA4 = GPIO_MODE_ANALOG, GPIO_NOPULL; // 模拟模式，断开数字缓冲
 * hdac.Instance = DAC1; HAL_DAC_Init(&hdac);
 * config.DAC_Trigger = DAC_TRIGGER_NONE; // 无触发：写了就自动输出
 * config.DAC_OutputBuffer = DAC_OUTPUTBUFFER_ENABLE; // 低阻抗可直驱动负载
 * HAL_DAC_ConfigChannel(&hdac, &config, DAC_CHANNEL_1);
 * HAL_DAC_Start(&hdac, DAC_CHANNEL_1);
 *
 * DAC_Init(DAC_OPT_PA5_DAC_CH2) ≈ 同上，引脚换 PA5，通道换 DAC_CHANNEL_2
 *
 * DAC_WriteMillivolts(CH1, 1650, 3300) ≈
 * HAL_DAC_SetValue(&hdac, DAC_CHANNEL_1, DAC_ALIGN_12B_R, 2048);
 * // 12 位右对齐写入 DHR → 自动传到 DOR → PA4 输出约 1.65V
 *
 * DAC_WriteMillivolts(CH2, 825, 3300) ≈
 * HAL_DAC_SetValue(&hdac, DAC_CHANNEL_2, DAC_ALIGN_12B_R, 1024);
 * // PA5 输出约 0.825V
 *
 * （若要两路"同一瞬间"更新，可用 HAL_DACEx_DualSetValue 写双通道寄存器。）
 * ========================================================================== */

/* ============================================================================
 * 附二：天问 Block 图形化指令对照表（积木块 ↔ 本代码）
 * ----------------------------------------------------------------------------
 * [初始化 DAC : PA4_DAC_CH1] → DAC_Init(DAC_OPT_PA4_DAC_CH1);
 * [初始化 DAC : PA5_DAC_CH2] → DAC_Init(DAC_OPT_PA5_DAC_CH2);
 * [DAC 输出模拟电压 : 1650 mV] → DAC_WriteMillivolts(..., 1650, 3300);
 * [DAC 输出模拟电压 : 825 mV] → DAC_WriteMillivolts(..., 825, 3300);
 * [DAC 写 12 位值 : 0~4095] → DAC_Write(DAC_OPT_PA4_DAC_CH1, 2048);
 * [DAC 读回当前输出码] → DAC_Read(DAC_OPT_PA4_DAC_CH1);
 * [关闭 DAC 通道] → DAC_DeInit(DAC_OPT_PA5_DAC_CH2);
 * [DAC 输出波形/DMA(正弦、三角等)] → DAC_DMA_Start(...) ← 本例未使用
 *
 * 本例只用到前三类积木：先"初始化 DAC"选定引脚，再"DAC 输出模拟电压"给数值，
 * 之后引脚就一直保持该电压，相当于给模拟电路提供两个稳定的基准电平。
 * ========================================================================== */ 
 整段程序看着长，真正起作用的只有 main 里的五行：一次 APM32F103xx_init()，两次 DAC_Init()，两次 DAC_WriteMillivolts()；其余都是注释、HAL 底层对照与积木对照。可以按三段读。 
 第一段 APM32F103xx_init() 建立 1 ms 系统时基，是 wiring 层相对纯 HAL 唯一的额外工作；本程序没有调用 delay，保留它只为与工程模板一致。 
 第二段两次 DAC_Init() 对应两块"初始化 DAC"积木，函数内部做三件事（6.2.1）：使能 DAC 与 GPIOA 时钟、把 PA4/PA5 置为模拟模式、打开对应通道并把初值置 0。两次调用没有先后要求，但都必须早于写入；两路通道、两个引脚、两条 DMA 通路互不相干，因此可以同时开。 
 第三段两次 DAC_WriteMillivolts() 对应两块"毫伏输出"积木，第三个实参 3300 即 VDDA。函数按目标毫伏×4096÷VDDA 算出 2048 与 1024，分别写入 DAC_DH12R1、DAC_DH12R2 的低 12 位；因为没开触发（TRGENCHx = 0），一个 APB1 时钟后数据自动搬进输出寄存器 DAC_DATAOCH1/2，转换器再把码值变成引脚电压（7.2.2）。 
 最后 while(1) 空循环。DAC 是锁存型外设，写入一次由硬件保持，CPU 不必刷新、也不必进中断，这就是 7.1.3 那句"固定电压只需写一次"。从波形范例转过来的读者容易条件反射地在主循环里反复调用写入函数，那是把静态输出当成逐点更新，既无必要，将来接入 DMA 时还会与波形争夺同一通道。 
 代码末尾的两段注释值得单独看。附一把每个调用展开成 HAL 步骤：DAC_Init 是"开时钟—配模拟引脚—HAL_DAC_ConfigChannel—HAL_DAC_Start"，DAC_WriteMillivolts 是 HAL_DAC_SetValue(..., 2048)；附二把积木、源码、寄存器三级对齐。两段不是凑篇幅：7.4 节的函数原型在这里落了地，想知道 DAC_Init 究竟做了什么，看附一比看函数声明直观。 

### 7.5.3 场景二：PA4 输出、PA5 回采的闭环 
 场景一验证了两个通道能各自输出，但输出的仍是"程序写进去的数"。要判断引脚上真的是 1.65 V，需要另一个能测电压的外设。7.2.1 提到 PA4、PA5 同时复用为 ADC 输入通道，这一设计正好用来做闭环：用杜邦线把 PA4 接到 PA5，DAC 负责输出、ADC 负责回读，同一行串口打印里就能同时看到"写进去的码值"与"读回来的电压"。 

#### 6.5.3.1 提示词与生成过程 
 第二个场景换了一个问法： 
 请你写一个 APM32F103 程序，PA4输出变化的码值，然后PA5用ADC读取电压，我已经用杜邦线连接PA4，PA5。从串口一打印：PA4：PA4的码值，PA5：PA5的电压 
 这句话比第一句多交代三件事：输出要"变化"、由谁去读、硬件已经连好。第三点尤其要紧——AI 看不到桌面上的线，读者若不说明，它可能给出与实际接线不符的提示（例如让 PA4 改接 PC0）。助手读入 DAC、ADC、UART 三份模块文档后先确认了一件事：PA4 是通道1 的输出脚，PA5 是 ADC1 通道5 的输入脚，两者不冲突，正是芯片留出的回环组合。 

 第一项，PA4 与 PA5 都配成 GPIO_MODE_ANALOG。DAC 的引脚若留在复用推挽，输出级会与内部数字缓冲互相拉扯；ADC 的输入若不是模拟模式，采样电容充到的就不是引脚上的真实电平。7.2.1 把这件事称为"断开数字电路"，两处道理相同。 
 第二项，DAC 侧用 DAC_TRIGGER_NONE 加输出缓冲使能。前者对应 7.2.2 的"关闭触发"：写入 DAC_DHx 后一个 APB1 时钟自动搬到输出寄存器，不必再向 DAC_SWTRG 写 1；后者把输出阻抗从数十千欧降到约 1.5 kΩ。这一项对本场景是必需的——ADC 采样时要在采样窗口内给内部采样电容充电，源阻抗高就充不满，读回值会系统性偏低。7.1.2 提到"后级负载重时应在 DAC 之后加电压跟随器"，输出缓冲就是芯片内建的那个跟随器。 
 第三项，ADC 时钟取 RCC_ADCPCLK2_DIV6，即 72 MHz ÷ 6 = 12 MHz。F103 的 ADC 时钟上限是 14 MHz，÷4 得 18 MHz 已经越限，÷8 得 9 MHz 虽安全但转换变慢，÷6 是既合规又够快的选择。 
 第四项，采样时间 55.5 个周期。这里要算两笔时间：DAC 从写入到输出稳定约需 3 µs（助手按缓冲使能估的值），而一次转换由采样与逐次比较两部分组成，55.5 + 12.5 = 68 个 ADC 时钟，在 12 MHz 下约 5.67 µs，比建立时间宽出一倍有余。采样时间若取得太短，读到的就是上一行的电压。 
 第五项，HAL_ADCEx_Calibration_Start 必须在首次转换前调用。这是 ADC 自身的失调校准，不校准也出数，但零点会偏若干毫伏——7.5.3.4 的实测数据里，DAC 写 0 时 ADC 读到 3，其中一部分正是这类残余失调。 
 第六项，时基用 HAL_Init()，整段程序走纯 HAL，没有混用 wiring 接口。HAL_Delay 依赖 SysTick 中断，而 wiring 的 APM32F103xx_init() 虽然也建立时基，两套初始化混用容易让人搞不清谁在管时钟 
 
 下载后串口每 200 ms 打印一行，DAC 码值从 0 起每次加 85，到 4080 后归零，共 49 行一轮。取 85 是有意的：4095÷85 ≈ 48.2，48 步就能把 0 到 4080（折合 3.29 V）走一遍，末值又不越界，一轮下来整段量程基本被扫到。 
 
 先看首行。DAC 写入 0，引脚本应是 0 V，ADC 却读到码值 3（约 2.4 mV）。这两三个码的偏差来自三处：DAC 的零点失调、输出缓冲的失调、ADC 自身的失调与量化。它正好回答 7.1.2 末尾那个问题——程序写的数与仪表测的数从来不是同一个数，"码值对"只说明寄存器写对了。 
 再看末行。PA4 写 3995，程序按 code×3300÷4095 打印 3219 mV；ADC 读到 4001，折合 3.222 V，两者相差约 4 mV。这 4 mV 里既有真实误差（VDDA 未必恰为 3.300 V、杜邦线的接触电阻与压降），也有计算口径的差异——程序里"码值转毫伏"用的是 ÷4095，而 7.1.2 的理想公式用 ÷4096，同一个码值两种算法相差约 0.8 mV。书中统一取 4096，是为了让"满码 = VDDA − 一个步长"这条关系成立；若只是想让 4095 显示成 3300 mV 更整齐，用 4095 也不算错，但必须知道自己在用哪一种口径。 
 中间各行不必逐行核对，抓趋势即可：DAC 码值每加 85，折合电压加约 68 mV，PA5 的读数应同步抬高相同的量。若 PA5 随码值增大而越来越多地偏低，先查输出缓冲是否使能、采样时间是否够；若整体偏移一个固定量，先怀疑 VDDA 与 ADC 校准；若读数乱跳而不是稳定偏移，多半是杜邦线没插紧——悬空引脚上的电平本来就是随机的。 
 助手在结尾给的两条建议值得留下。第一条：PA5 读数与 PA4 的折算值相差几个毫伏到十几毫伏属正常，偏差过大时先怀疑参考电压，可用芯片内部的 VREFINT 通道（采样时间需放到 239.5 个周期，因内部基准源内阻高）反推真实 VDDA——这等于把"参考电压是尺子"这句话变成了一次可执行的测量。第二条：杜邦线要插紧，且 PA4、PA5 同时是 SPI1 的 NSS 与 SCK，本工程未开 SPI1 故不冲突；若日后加上 SPI1，这两个引脚就不能再交给 DAC。 

#### 7.5.3.3 程序结构 
 程序全文见下。三个外设各有一个 MspInit 负责时钟与引脚，这正是 7.4 节里 DAC_Init 内部替读者做过的事；此刻它被摊开在眼前，也就明白库函数为什么"一行顶一串寄存器操作"。 
 /*
 * APM32F103 DAC + ADC 回环实验
 * PA4 = DAC1_CHANNEL_1 -> 输出不断变化的码值（模拟电压）
 * PA5 = ADC1_CHANNEL_5 -> 读回该电压
 * USART1(PA9/PA10, 115200) 打印：PA4 码值 / PA5 电压
 * 接线：用杜邦线直接把 PA4 连接到 PA5。
 */

//====================== 头文件 ======================//

#include <APM32F103xx.h>
#include <stdint.h>
#include <stdio.h> /* vsnprintf */
#include <stdarg.h> /* va_list */
#include <string.h> /* strlen */

//====================== 全局变量 ====================//

UART_HandleTypeDef huart1;
DAC_HandleTypeDef hdac1;
ADC_HandleTypeDef hadc1;

//====================== 函数声明 ====================//

static void UART1_Init(void);
static void DAC1_Init(void);
static void ADC1_Init(void);
static uint16_t ADC1_ReadChannel5(void);
static int UART1_Printf(const char *format, ...);

//====================== 主程序 ======================//

int main(void)
{
 uint16_t dacCode = 0;
 uint16_t adcCode;
 uint32_t dacMv, adcMv;

 HAL_Init(); /* HAL 1ms 时基（系统 72MHz 由 SystemInit 完成） */

 UART1_Init();
 DAC1_Init();
 ADC1_Init();

 UART1_Printf("\r\n=== APM32F103 DAC(PA4) -> ADC(PA5) loop test ===\r\n");
 UART1_Printf("PA4 code | PA4 mV | PA5 code | PA5 mV\r\n");
 UART1_Printf("---------------------------------------------\r\n");

 while (1)
 {
 /* 1. PA4 输出变化的码值（0~4095，步进 85，共 49 步） */
 HAL_DAC_SetValue(&hdac1, DAC_CHANNEL_1, DAC_ALIGN_12B_R, dacCode);

 /* 2. 等 DAC 建立（缓冲使能约 3us，这里留足余量） */
 HAL_Delay(5);

 /* 3. PA5 用 ADC 读取电压 */
 adcCode = ADC1_ReadChannel5();

 /* 4. 换算成毫伏：V = code / 4095 * 3300mV */
 dacMv = ((uint32_t)dacCode * 3300U) / 4095U;
 adcMv = ((uint32_t)adcCode * 3300U) / 4095U;

 UART1_Printf("PA4: code=%4u (%4u mV) PA5: code=%4u volt=%2u.%03u V\r\n",
 (unsigned int)dacCode, (unsigned int)dacMv,
 (unsigned int)adcCode,
 (unsigned int)(adcMv / 1000U), (unsigned int)(adcMv % 1000U));

 /* 5. 码值递增，超出满量程后归零循环 */
 dacCode += 85;
 if (dacCode > 4095)
 {
 dacCode = 0;
 }

 HAL_Delay(200);
 }
}

//====================== 函数实现 ====================//

/* USART1 底层：时钟 + PA9(TX) 复用推挽 + PA10(RX) 浮空输入 */
extern "C" void HAL_UART_MspInit(UART_HandleTypeDef *huart)
{
 if (huart->Instance == USART1)
 {
 __HAL_RCC_USART1_CLK_ENABLE(); /* APB2, 72MHz */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 GPIO_InitTypeDef g = {0};
 g.Pin = GPIO_PIN_9; /* TX */
 g.Mode = GPIO_MODE_AF_PP;
 g.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &g);

 g.Pin = GPIO_PIN_10; /* RX */
 g.Mode = GPIO_MODE_INPUT;
 g.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOA, &g);
 }
}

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

/* 格式化打印：直接走 HAL_UART_Transmit，不依赖 syscalls 的 _write() */
static int UART1_Printf(const char *format, ...)
{
 char buffer[128];
 va_list args;
 int length;

 va_start(args, format);
 length = vsnprintf(buffer, sizeof(buffer), format, args);
 va_end(args);

 if (length < 0)
 {
 return -1;
 }

 size_t sendLength = (size_t)length;
 if (sendLength >= sizeof(buffer))
 {
 sendLength = sizeof(buffer) - 1U;
 }

 if (HAL_UART_Transmit(&huart1, (uint8_t *)buffer,
 (uint16_t)sendLength, 1000U) != HAL_OK)
 {
 return -1;
 }
 return (int)sendLength;
}

/* DAC 底层：时钟 + PA4 模拟模式（必须 GPIO_MODE_ANALOG） */
extern "C" void HAL_DAC_MspInit(DAC_HandleTypeDef *hdac)
{
 if (hdac->Instance == DAC1)
 {
 __HAL_RCC_DAC_CLK_ENABLE(); /* APB1 */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 GPIO_InitTypeDef g = {0};
 g.Pin = GPIO_PIN_4; /* DAC1_OUT1 */
 g.Mode = GPIO_MODE_ANALOG;
 g.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOA, &g);
 }
}

static void DAC1_Init(void)
{
 hdac1.Instance = DAC1;
 HAL_DAC_Init(&hdac1);

 DAC_ChannelConfTypeDef config = {0};
 config.DAC_Trigger = DAC_TRIGGER_NONE; /* 写 DHR 后自动转换 */
 config.DAC_OutputBuffer = DAC_OUTPUTBUFFER_ENABLE; /* 低阻抗输出 ~1.5k */
 HAL_DAC_ConfigChannel(&hdac1, &config, DAC_CHANNEL_1);

 HAL_DAC_Start(&hdac1, DAC_CHANNEL_1);
}

/* ADC 底层：ADC 时钟 12MHz（72/6） + PA5 模拟模式 */
extern "C" void HAL_ADC_MspInit(ADC_HandleTypeDef *hadc)
{
 if (hadc->Instance == ADC1)
 {
 RCC_PeriphCLKInitTypeDef clk = {0};
 clk.PeriphClockSelection = RCC_PERIPHCLK_ADC;
 clk.AdcClockSelection = RCC_ADCPCLK2_DIV6; /* 72MHz/6 = 12MHz <= 14MHz */
 HAL_RCCEx_PeriphCLKConfig(&clk);

 __HAL_RCC_ADC1_CLK_ENABLE();
 __HAL_RCC_GPIOA_CLK_ENABLE();

 GPIO_InitTypeDef g = {0};
 g.Pin = GPIO_PIN_5; /* ADC1_IN5 */
 g.Mode = GPIO_MODE_ANALOG;
 g.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOA, &g);
 }
}

static void ADC1_Init(void)
{
 hadc1.Instance = ADC1;
 hadc1.Init.ScanConvMode = ADC_SCAN_DISABLE;
 hadc1.Init.ContinuousConvMode = DISABLE; /* 单次转换 */
 hadc1.Init.DiscontinuousConvMode = DISABLE;
 hadc1.Init.ExternalTrigConv = ADC_SOFTWARE_START;
 hadc1.Init.DataAlign = ADC_DATAALIGN_RIGHT;
 hadc1.Init.NbrOfConversion = 1;
 HAL_ADC_Init(&hadc1);

 ADC_ChannelConfTypeDef ch = {0};
 ch.Channel = ADC_CHANNEL_5; /* PA5 = ADC1_IN5 */
 ch.Rank = ADC_REGULAR_RANK_1;
 ch.SamplingTime = ADC_SAMPLETIME_55CYCLES_5; /* 源阻抗低，55.5 周期足够 */
 HAL_ADC_ConfigChannel(&hadc1, &ch);

 /* 首次转换前必须校准 */
 HAL_ADCEx_Calibration_Start(&hadc1);
}

/* 读取一次 PA5 电压，返回 12 位码值 0~4095 */
static uint16_t ADC1_ReadChannel5(void)
{
 uint16_t value = 0;

 HAL_ADC_Start(&hadc1);
 if (HAL_ADC_PollForConversion(&hadc1, 10) == HAL_OK)
 {
 value = (uint16_t)HAL_ADC_GetValue(&hadc1);
 }
 HAL_ADC_Stop(&hadc1);

 return value;
}

### 7.5.4 AI Coding 实战教程：从提示词到工程验证 
 两个场景给出的程序可以直接用，但读者的下一个需求不会正好是 1.65 V 与 0.825 V。把上面的做法提炼为五个步骤，即可独立完成一个新的 DAC 需求。为与 7.1.2 的换算公式相呼应，这里以"两路同时输出 1000 mV 与 2000 mV，并在上电提示中写出两路码值"为练习目标。 

#### ● 步骤一：把需求写成可验证的规格 
 向 AI 描述需求时，应把"要实现什么"与"怎样算做对了"分开写清。一条合格的提示词至少包含六项：芯片型号、通道与引脚、参考电压、分辨率与对齐方式、要完成的动作、可观察的验收现象。缺任何一项，生成结果都只能依赖 AI 的猜测。场景一省掉了参考电压与分辨率却不影响结果，是因为它同时要求"说明对应哪些积木"，答案里必然把这些补上；若只想要一段能跑的代码，这四项就得自己写清楚。 
 规格示例：APM32F103ZET6；DAC 通道1 输出 1000 mV（PA4）、通道2 输出 2000 mV（PA5）；VDDA 按 3.30 V 计（实际需实测）；12 位、右对齐、关闭触发、输出缓冲使能；上电打印两路目标电压与码值；万用表在 PA4、PA5 上分别读到约 1.00 V 与 2.00 V，串口打印 1241 与 2482。 

#### ● 步骤二：提交提示词并要求逐行注释 
 把下列提示词复制到天问 Block 的 AI 输入框。其中"逐行注释""不使用未经解释的术语""不编造工程中不存在的函数"三项约束，是把生成结果当作学习材料而非一次性代码的前提；场景一里助手主动去 grep wiring.h，正是这类约束在起作用。 
 请你为 APM32F103ZET6 编写一段程序，让 DAC 通道1（PA4）输出 1000 mV、通道2（PA5）输出 2000 mV： 
 VDDA 按 3.30 V 计，12 位、右对齐，关闭触发，输出缓冲使能； 
 上电后从串口打印一行提示，写出两路的目标电压与算出的码值。 
 请逐行添加注释，说明每个函数完成了哪一步； 
 不要使用未经解释的术语，也不要编造工程中不存在的函数。 
 另请在代码后说明：两个码值怎样算出来，分别写进哪个寄存器，双通道能否同一时刻更新。 

#### ● 步骤三：追问并对照手册核验 
 生成代码后不必立即下载。初学者一时看不出整段代码哪里不对，但能逐项核对几个具体数值，因此把核验固定为三个问题：参数填得对不对、换算算得对不对、依据在哪里。先按"参数—换算—依据"三层过一遍，再决定是否需要追问。 
 核对参数：两次 DAC_Init 的选项是否为 DAC_OPT_PA4_DAC_CH1 与 DAC_OPT_PA5_DAC_CH2；两次写入的目标毫伏是否为 1000 与 2000，第三个实参是否填了实测 VDDA；写入是否都在初始化之后；主循环里是否还留着多余的写入。 
 核对换算：1000×4096÷3300 = 1241.2，取 1241；2000×4096÷3300 = 2482.4，取 2482。反算 1241 → 999.8 mV、2482 → 1999.7 mV，偏差都在半个步长（0.403 mV）以内。若 AI 用 4095 作除数，本例结果仍是 1241 与 2482，注释与源码却对不上——场景一里助手正是这样改回 4096 的。 
 核对依据：公式出自 7.1.2；两路独立通路（TMR6/DMA2_CH3、TMR7/DMA2_CH4）见 6.2.2 的 DMA 请求映射表；双通道共用寄存器 DAC_DH12RDUAL 的低半字为通道1、高半字为通道2，若要求两路同一瞬间更新，必须写这个寄存器，而不是先后调用两次 DAC_WriteMillivolts。代码里若出现工程头文件找不到的函数或宏，应要求 AI 按实际头文件重写。 
 常用的追问模板如下，一次只问一件事，可按需单独提交： 
 请把两次写入还原成寄存器操作，标注各自写入哪个寄存器的哪些位。 
 若要求 PA4 与 PA5 在同一时刻更新，应改用什么寄存器？两次 DAC_WriteMillivolts 之间相差多少时间？ 
 把通道2 的目标电压改成 3.30 V，码值应取多少？为什么不能取 4096？ 

#### ● 步骤四：编译下载与现象验证 
 把核验后的代码粘入编程窗口，编译并下载；万用表分别量 PA4、PA5。验收时把两路实测值一起记下：若两路按同一比例偏低，查 VDDA；若一路正常一路偏低，查该通道是否初始化成功、探头是否落在正确引脚。 
 场景一的下载过程还暴露了一个常见问题：首次烧录失败，助手并没有改代码，而是先让操作者确认 BOOT 模式、串口占用与共地，三项排除后重试即成功。下载失败时先把这三类原因排除，比反复改代码有效得多。 

#### ● 步骤五：与天问库、图形化流程对照 
 同一个功能在三种写法里的步骤一一对应，差别只在于由谁完成参数换算： 
 天问 Block：拖两块「初始化 DAC」积木分别选 PA4 与 PA5，再拖两块「毫伏输出」积木填 1000/3300 与 2000/3300。换算与寄存器写入都在积木内部完成。 
 库函数：DAC_Init 两次 → DAC_WriteMillivolts 两次；DAC_Read 回读码值，DAC_DeInit 在不用时释放通道。一个通道两行写完，第三个实参决定换算基准。 
 寄存器：PA4/PA5 置模拟模式，使能 DAC 时钟，DAC_CTRL 中打开两个通道；1241 与 2482 分别写进 DAC_DH12R1、DAC_DH12R2 的低 12 位，触发关闭时一个 APB1 时钟后自动搬入输出寄存器；若写 DAC_DH12RDUAL，则一次把两个码值送进两个通道。 
 结论：积木与库函数把上述步骤封装成一句话或一个函数，寄存器层只剩若干位的赋值，而"用哪一把尺子换算"始终由人决定。先读懂库函数的流程，再看积木就能知道它替自己做了什么；反过来，用积木快速验证功能、再让 AI 展开成源码逐行阅读，是初学阶段较快的路径。 
 说明：本节的提示词可直接复制到天问 Block 的 AI 输入框使用，替换通道、引脚、目标毫伏与 VDDA 即可迁移到其他组合。AI 生成的代码须以工程实际头文件与《APM32F103xCxDxE 用户手册》为准核验，不应直接照搬未经核对的参数；串口打印的码值、ADC 回采值与万用表实测电压应分别记录、分别检查——DAC_Read 的返回值不能代替仪表读数，ADC 的回采值也不能代替示波器看波形。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第6章 ADC 
 下一篇 第8章 基本定时器
