# 第6章 ADC - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F08-%E7%AC%AC6%E7%AB%A0-ADC

文档 

# 第6章 ADC

 更新于 2026-12-15 · 文档路径 apm32f103/05-APM32F103编程手册/08-第6章-ADC

## 模拟数字转换 

## 本章导学 
     GPIO 只能分辨"高"与"低"，但光线强弱、传感器电压往往在两者之间连续变化。ADC 把这类电压变成程序能比较、记录和显示的数字。本章从原始采样值出发，说明参考电压、采样时间以及电压换算各自起什么作用，再用板载光敏传感器完成测量。 
     本章按四步展开。6.1 从模拟量、12 位量化和采样保持说起，解释原始值、电压与物理量的区别；6.2 找到 APM32F103 的 ADC 实例、通道、时钟和 PF8 板载传感器；6.3 对照红圈编号运行图形化范例，逐步说明读取、换算与串口显示；6.4 回到 SDK 函数，比较单次读取和 DMA 连续采集。第7章 DAC 的回读实验会再次用到这些知识。 
      学完本章，你应当能够： 
     • 解释 12 位 ADC 为什么输出 0~4095，并区分 4096 个量化等级与最大码值 4095；
     • 把 PF8/ADC3 通道 6 的原始值换算为近似电压，说明参考电压实测值会怎样影响结果；
     • 调整采样时间并比较亮、暗条件下的读数，判断高阻信号源为什么需要更久采样；
     • 指出图形化"初始化、读取、DMA"积木对应的 SDK 函数，并说明 DMA 缓冲区下标会循环。 
      学习建议： 先复习第4章的模拟输入模式和第5章的串口监视器，再看本章示意图，最后动手遮挡与照亮传感器。观察时分别记录 ADC 实例、PF8/CH6 通道、采样时间、原始值和换算显示值，理解各参数在本例中的作用。 

## 6.1 ADC 概述 

### 6.1.1 连续电压怎样变成数字 
 什么是ADC 
 用万用表测量电压时，把红、黑表笔分别接入待测点和地，表上就会显示该点对地的电压值。比如待测点对地是1.65V，表上就显示1V，是3.3V，就显示3.3V。可以说他们有如下的对应关系 
 测试点电压 
 万用表显示的值 
 
 0.00V 
 0 
 
 1.65V 
 1.65 
 
 3.3V 
 3.3 
 
 于是我们有了概念：万用表是一种感知电压大小的器件。 
 
 ADC也是这样的器件。不过呢ADC不能显示小数，我们以STM32F1单片机12位ADC为例。他只能显示0-4095这些整数。 
 4095=(1111 1111 1111) 二进制=2 12 −1，这就是12位ADC的含义。 
 
 那么ADC的电压对应关系就要改一改，没有像电压表一样一一对应。具体关系如下 
 测试点电压 
 ADC的测试值 
 
 0.00V 
 0 
 
 1.65V 
 2048 
 
 3.3V 
 4096 
 
 这个关系如果写成如下公式。 
 ADC 的返回值 = ∗ 4096 ，Vx=待测电压 ；Vref=参考电压，一般为3.3V 
 掌握对应关系就可以，没必要背公式 

 比如我用ADC去测量1V的电压，那么ADC返回的数值是 
 * 4096 = 1241 
 当单片机收到ADC返回的1241，单片机就可以知道待测电压是1V了。 
 版权声明：本文为CSDN博主「四臂西瓜」的原创文章，遵循CC 4.0 BY-SA版权协议。引用了部分内容。从“什么是ADC”到此处为引用部分。 

 ADC的精度 
 光敏传感器的输出电压可以随着光照连续变化，而程序保存和比较的是整数。ADC（Analog-to-Digital Converter，模数转换器）在某一时刻测量输入电压，并把它归到有限的数字等级中。图6-1 用少量台阶示意"量化"；实际 APM32F103 使用 12 位结果，共有 4096 个等级，编号为 0~4095。 
 
 图6-1 连续电压经 ADC 量化成有限的数字等级 
     分辨率回答的是"相邻两个等级约差多少电压"，不等于测量准确度。若参考电压 VREF+ 为 3.30V，一个等级约为 3.30V/4096≈0.806mV；电源噪声、参考电压误差、传感器阻抗以及 ADC 本身误差，都会让实际结果偏离理想值。 
     软件读到的是原始码 raw。做端点近似换算时，可用电压≈raw×VREF+/4095，使 raw=0 对应 0V、raw=4095 对应 VREF+。硬件量化的等级宽度仍约为 VREF+/4096；"4095"和"4096"用于不同问题，不能互相代替。 
 那么，4095 这个数是怎么来的？不是“量”出来的，是 一次一次比出来的 。ADC 内部有一个比较器，先把量程一分为二，看输入电压落在哪一半；再把那一半一分为二……这样试 12 次，就把 4096 格缩小到只剩一格。这套办法叫“逐次逼近”。 
 
 图6-2 逐次逼近：像猜数字一样，每次砍掉一半     
 所以 “12 位 ” 的真实含义是：把 0~3.3 V 切成 4096 份，每份约 0.8 mV 。读数每加 1 ，就代表电压多了约 0.8 mV—— 这也是你能分辨的最小电压差。 
 一句话记住：ADC 是“比”出来的，不是“量”出来的；位数越多，比得越细，但速度越慢。 
 ADC 只能测引脚上的电压，不能直接知道光照是多少Lux(勒克斯)。要得到物理量，先要弄清传感器怎样把光照变成电压，再做标定。6.3 节先只比较亮暗与原始值。 

### 6.1.2 为什么采样时间会影响读数 
     ADC 并非在引脚上瞬间"拍照"。输入端通过采样开关给内部小电容充电，开关关闭后再用保存的电压完成比较。传感器输出阻抗越高，电容充到真实输入电压所需的时间越久；采样过短，数字值可能系统性偏低或随前一个通道变化。 
 
 图6-3 高阻信号源需要更长时间为采样电容充电 
 本系列采样时间可选 1.5~239.5 个 ADC 时钟周期。转换本身还需要约 12.5 个周期，因此总时间约为“采样周期+12.5”除以 ADC 时钟。当前 SDK 将 ADC 时钟设为 PCLK2/6；若 PCLK2=72MHz，ADC 时钟为 12MHz，1.5 周期采样的一次转换理论上约需 14/12MHz≈1.17μs，串口打印和程序延时并不包含在内。 
 图形案例选了 1.5 周期以演示最短采样，但光敏分压电路的实际输出阻抗需要结合电路确认。若亮暗相同却读数跳动，先把采样时间改成 71.5 或 239.5 周期比较；为慢速光照测量牺牲少量速度，通常比追求最短周期更有意义。 
 一旦理解采样保持，就能解释为什么 “ 程序每秒读一次 ” 与 “ADC 每次采样 1.5 个时钟周期 ” 不是同一个时间：前者是两次测量的间隔，后者是每次测量时输入电容接通的时长。 
 为什么同一个电压，读几次会跳？打个比方： ADC 输入端挂着一只很小的 “ 杯子 ” ，每次测量就是拧开水龙头给杯子加水，加满后再拿去称。水管粗（信号源阻抗低），一下就满；水管细（阻抗高），要等更久。 
 采样时间，就是“允许加水的时间”。水没加满就关阀门，称出来的自然偏低——这就是高阻信号源读数偏小、还会随上一路变化的根本原因。图6-4 是这只杯子的充水曲线。 
 图6-4 采样时间就是给内部小电容充电的时间 

 ADC模块的采样时间都需要表示成时钟周期的倍数。 
 一次转换要多久？分两段：先采样，再转换。12 位一次转换固定要 12.5 个 ADC 时钟，采样时间则按档位可选。 
 举例：假设采样时间为0.1us，转换时间为0.9us,采用14MHZ的ADC时钟频率。 
 得到：采样时间=1.5倍的时钟周期。 转换时间=12.5倍的时钟周期。 
 图6-5    采样时间与转换时间的计算 
   本系列采样时间可选 1.5~239.5 个 ADC 时钟周期。转换本身还需要约 12.5 个周期，因此总时间约为"采样周期+12.5"除以 ADC 时钟。当前 SDK 将 ADC 时钟设为 PCLK2/6；若 PCLK2=72MHz，ADC 时钟为12MHz，1.5 周期采样的一次转换理论上约需 14/12MHz≈1.17μs，串口打印和程序延时并不包含在内。 
     图形案例选了 1.5 周期以演示最短采样，但光敏分压电路的实际输出阻抗需要结合电路确认。若亮暗相同却读数跳动，先把采样时间改成 71.5 或 239.5 周期比较；为慢速光照测量牺牲少量速度，通常比追求最短周期更有意义。 
   一旦理解采样保持，就能解释为什么"程序每秒读一次"与"ADC 每次采样 1.5 个时钟周期"不是同一个时间：前者是两次测量的间隔，后者是每次测量时输入电容接通的时长。 

### 6.1.3 参考电压、量程与安全范围 
 ADC参考/模拟输入电压 
 如下图所示为APM32中VREF+/-参考电压说明。在VREF+/-精度要求不高情况下，可以直接接入到VDDA，如果需要精准参考电压，需要外接VREF芯片或单独电路模块单独生成。 
 参考电压 VREF+ 决定 raw=4095 大致对应多高的电压。若把计算中的参考值写成 3.30V，板上实际 VREF+ 却只有 3.20V，输出电压会按同样比例偏高。需要可信的电压读数，应测量实际参考电压，并把它写进换算式。 
     输入电压必须保持在芯片允许范围内，不能因为程序会把结果限制在 0~4095，就把高于供电的信号直接接到 ADC 脚。测量外部高压时先用分压或缓冲电路，并确认分压后不会超过 VREF+。 
 
 拿到读数，怎么变成电压？一句话：读数× 满量程电压 ÷ 4095。 

## 6.2 APM32F103 的 ADC 模块 

### 6.2.1 三个 ADC 与通道编号 
 我们确定好 ADC 输入电压之后，那么电压怎么输入到 ADC？这里我们引入通道的概念， APM32 的ADC 多达 18 个通道，其中外部的 16 个通道就是框图中的 ADCx_IN0、 ADCx_IN1… ADCx_IN5。这 16 个通道对应着不同的 IO 口，具体是哪一个 IO 口可以从手册查询到。 
 其中 ADC1/2/3 还有内部通道： ADC1 的通道 16 连接到了芯片内部的温度传感器， Vrefint 连接到了通道 17。 ADC2 的模拟通道 16 和 17 连接到了内部的 VSS。 ADC3 的模拟通道 9、 14、 15、 16 和 17 连接到了内部的 VSS。 
     普通慢速测量先选一个通道做单次转换；需要把多路数据按顺序采集，可使用规则组扫描；需与某个事件紧密配合时再研究注入组。这些模式解决的是不同采样安排，并不改变 12 位原始码的含义。 
 表6-4 ADC 通道与引脚的对应（APM32F103ZET6） 
 通道 
 ADC1 / ADC2 引脚 
 ADC3 引脚 
 
 CH0 
 PA0 
 PA0 
 
 CH1 
 PA1 
 PA1 
 
 CH2 
 PA2 
 PA2 
 
 CH3 
 PA3 
 PA3 
 
 CH4 
 PA4 
 PF6 
 
 CH5 
 PA5 
 PF7 
 
 CH6 
 PA6 
 PF8 （本章光敏） 
 
 CH7 
 PA7 
 PF9 
 
 CH8 
 PB0 
 PF10 
 
 CH9 
 PB1 
 无 
 
 CH10 
 PC0 
 PC0 
 
 CH11 
 PC1 
 PC1 
 
 CH12 
 PC2 
 PC2 
 
 CH13 
 PC3 
 PC3 
 
 CH14 
 PC4 
 无 
 
 CH15 
 PC5 
 无 
 
 CH16 / CH17 
 内部温度 / 内部参考（仅 ADC1 ） 
 无 
 
 一句话记住：ADC1 和 ADC2 的引脚一样；ADC3 的 CH4~CH8 跑到了 PF 口；CH16、CH17 是芯片内部的温度和参考，只有 ADC1 能测。 

### 6.2.2 ADC转换顺序 
 外部的 16 个通道在转换的时候又分为规则通道和注入通道，其中规则通道最多有 16 路，注入通道最多有 4 路。 
 那这两个通道有什么区别？在什么时候使用？ 
 规则通道 规则通道：顾名思意，规则通道就是很规矩的意思，我们平时一般使用的就是这个通道，或者应该说我们用到的都是这个通道，没有什么特别要注意的可讲。 
 注入通道 注入，可以理解为插入，插队的意思，是一种不安分的通道。它是一种在规则通道转换的时候强行插入要转换的一种通道。如果在规则通道转换过程中，有注入通道插队，那么就要先转换完注入通道，等注入通道转换完成后，再回到规则通道的转换流程。这点跟中断程序很像，都是不安分的主。所以，注入通道只有在规则通道存在时才会出现。 

### 6.2.3 中断 
 转换结束中断 
数据转换结束后，可以产生中断，中断分为三种：规则通道转换结束中断，注入转换通道转换结
束中断，模拟看门狗中断。其中转换结束中断很好理解，跟我们平时接触的中断一样，有相应的
中断标志位和中断使能位，我们还可以根据中断类型写相应配套的中断服务程序。
 模拟看门狗中断 
当被 ADC 转换的模拟电压低于低阈值或者高于高阈值时，就会产生中断，前提是我们开启了模
拟看门狗中断，其中低阈值和高阈值由 ADC_LTR 和 ADC_HTR 设置。例如我们设置高阈值是
2.5V，那么模拟电压超过 2.5V 的时候，就会产生模拟看门狗中断，反之低阈值也一样。
 DMA 请求 
规则和注入通道转换结束后，除了产生中断外，还可以产生 DMA 请求，把转换好的数据直接存
储在内存里面。要注意的是只有 ADC1 和 ADC3 可以产生 DMA 请求。 

### 6.2.2 时钟、引脚与校准 
     和 GPIO 一样，ADC 时钟不使能，模块就不能工作。程序还要把目标引脚设为模拟输入，让数字输入/输出电路退出这条信号路径，并在上电后完成 ADC 校准。SDK 的 ADC_Init(option, sample, resolution) 已按通道选项完成时钟、引脚与校准，所以图形化"初始化 ADC"积木在读取前必须先执行。 
     当前 SDK 把 ADC 时钟分频设置为 PCLK2/6。采样周期是这个 ADC 时钟的周期数，不是 CPU 指令周期，也不是延时积木的毫秒数。理解这三种时间，才能合理解释 5.3 节里"1.5 周期采样、1000 毫秒打印一次"的组合。 

### 6.2.3 单次读取与 DMA 连续采集 
     ADC_Read(option) 会启动一次转换、等待结束并返回结果，适合本章一秒读一次光敏电压的场景。若要连续高速采集，程序逐次等待就会占用大量时间；DMA 可以把每次转换结果直接搬到 uint16_t 数组中。当前 SDK 为 ADC1 和 ADC3 提供 DMA，ADC2 没有独立 DMA 请求。 
     循环 DMA 的缓冲区写满后又从开头写，查询函数返回的是"本轮写入位置"，不是自启动以来的总采样数。缓冲区必须在 DMA 运行期间保持有效，长度至少为 2 且为偶数；开始前先 ADC_Init，结束时再 ADC_DMA_StopChannel。5.4 节会把这些函数逐个对应到积木。 
 DMA 是什么？一句话：ADC 每转换完一次，就有个“搬运工”把结果搬进数组，CPU 不用管。 

### 6.2.4 本章板载光敏传感器 
     本章原范例把板载光敏分压电路接到 PF8，即 ADC3 通道 6。光敏器件与固定电阻组成分压，光照变化让 PF8 电压变化，ADC 再把电压变成 0~4095 的数字。分压的接法决定"更亮时数字变大还是变小"，应以板上实际亮暗对比为准，不能只凭"光敏"二字推断方向。 
 
 图6-3 光敏传感器电路连接 
 
 图6-3 PF8 上的传感器电压到串口读数的路径 
     先用手遮挡，再用稳定光源照亮，分别记录三次 raw；若两组数明显分开，说明通道与传感器基本连通。想把它变成"光照百分比"甚至勒克斯，还须确定电路方向并用已知光照条件标定。接下来 6.3 节按红圈步骤完成读数。 

## 6.3 图形化设计与范例 
     本章只有一个图形化范例，先完成"初始化串口与 ADC"，再按一秒的节奏读值、换算并打印。图上的红圈编号与下方步骤一一对应。阅读时先找图上的积木，再对照正文理解每一步的数据流。 

### 6.3.1 ADC图形化指令 
 表6-1 ADC常用图形化指令 
 图形积木 
 说明 

 选择ADC实例+通道（自动对应引脚）与采样时间 
 ADC_Init(option, sample, 12); 

 软件启动一次转换并返回12位结果（0~4095） 
 ADC_Read(option) 

 DMA循环采样写入指定数组，用于连续采集ADC_Init(option, sample, 12); 
 ADC_DMA_Start(option, buf, count, adcDmaCallback, 0); 

 读取DMA缓冲数组中指定下标的采样值 

 半完成/完成/错误事件判断（配合回调积木） 
 ((uint16_t)adcBuf[index])（无函数，直接取数组元素） 

 终止该ADC的循环DMA采样并释放通道 
 ADC_DMA_StopChannel(option); 

 判断该ADC的循环DMA采样是否正在进行 ADC_DMA_IsRunningChannel(option) 

 返回DMA缓冲区当前的写入下标，用于定位最新数据ADC_DMA_GetWriteIndexChannel(option) 

 注册半完成/完成/错误事件的回调函数 
 static void adcDmaCallback(...)定义后作为参数传给ADC_DMA_Start 

 返回本轮还剩多少个采样没搬完ADC_DMA_GetRemainingChannel(option) 

### 6.3.2 范例1：读取光敏传感器 ADC 值 
     打开范例代码"04-ADC/04.1-读取ADC值.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化串口1（UART1，波特率115200），把采集结果输出到串口监视器。
     ② 初始化 ADC3 的 PF8/CH6 通道，采样时间选择 1.5 个 ADC 时钟周期。初始化过程同时完成 ADC 时钟、模拟输入模式和校准，为后续读取做好准备。
     ③ 声明无符号 16 位变量 v，用来保存按百分之一伏表示的换算结果。 
      重复执行阶段： 
     ④ 延时1000毫秒，程序每秒采集一次。
     ⑤ 第一次读取 ADC3，得到 0~4095 的原始采样值，并与"AD="连接后打印。随后打印第二个"AD="前缀，引出下一行电压显示。
     ⑥ 再次读取 ADC3，以本次原始值乘 423、除 4095，所得整数存入 v。这里的 423 是程序使用的百分之一伏换算系数，v 为后续分段显示的数值。
     ⑦ 先打印 v÷100 的整数部分，再打印小数点和 v%100 的余数，最后附加"V"。串口按这一拼接顺序显示程序计算出的电压数值。 
     标定练习：先记录"全亮"和"全暗"的 raw，再决定映射方向和 0~100% 范围。这个百分比只是针对该传感器和环境的相对量；没有已知光照标准，不能标成勒克斯。 
     数据流可概括为两条：第一条读取 ADC 原始值并打印"AD="及采样结果；第二条再次读取 ADC，用 raw×423÷4095 得到 v，然后依次打印 v÷100、小数点、v%100 和"V"。两条输出都以当前光敏传感器电压为输入。 
     下载验证：将串口监视器设为 115200，观察传感器在固定光照下的读数，再分别遮挡和照亮。串口逐秒更新原始采样值和换算显示值；两组数值随 PF8 输入电压变化。 
 
 图 5-4 下载要注意的设置 
 
 图6-5 程序演示效果 

## 6.4 库函数 

### 6.4.1 ADC库函数与初始化 
     本章的积木最终调用 SDK 中 lib/wiring.h 与 lib/wiring.c 的 ADC 接口。初始化决定测哪一路、采样多久；单次读取适合慢速观察；DMA 连续采样适合批量数据。完整流程按下面五步核对，结果不对时先查 option、时钟和引脚，再看缓冲区。
 第一步 ，调用 ADC_Init(option, sample, resolution) 。option 绑定 ADC 实例、通道与引脚；sample 决定采样时间。当前芯片固定 12 位，resolution 参数保留兼容，通常传 12。
 第二步 ，需要一秒读一次时调用 ADC_Read(option) ，一次调用得到一次 0～4095 的结果；失败返回 −1，换算前应先判断返回值。
 第三步 ，若要持续采集，先准备在运行期间保持有效的 uint16_t 缓冲区，再调用 ADC_DMA_Start(option, buffer, count, callback, userData) 。count 至少为 2 且必须为偶数。
 第四步 ，用 ADC_DMA_IsRunningChannel(option) 检查采集是否启动，用 ADC_DMA_GetWriteIndexChannel(option) 查看环形缓冲区当前位置；读取最新值时还要处理写指针回绕，避免误把位置当作总样本数。
 第五步 ，用 ADC_DMA_StopChannel(option) 停止并释放通道。回调可报告半满、全满或错误事件；停止前不可释放 DMA 仍会写入的缓冲区。
 这五步对应的函数，都集中在 lib/wiring.h 的第 705～724 行和 lib/wiring.c 的第 1985～2253 行。wiring.h 里声明的 ADC 接口一共十三个： ADC_Init 、 ADC_Read 、 ADC_DMA_Start 、 ADC_DMA_StopChannel 、 ADC_DMA_IsRunningChannel 、 ADC_DMA_GetRemainingChannel 、 ADC_DMA_GetWriteIndexChannel ，以及四个保留旧名字的兼容函数（ ADC_DMA_Stop 、 ADC_DMA_IsRunning 、 ADC_DMA_GetRemaining 、 ADC_DMA_GetWriteIndex ）。本章只讲前七个，因为它们才是积木会生成的调用；兼容函数不带通道参数，一次只认 ADC1，新代码不要再用。 

### 6.4.2 驱动库函数 
 本节按 6.3.1 表6-5 的顺序，把十个 ADC 积木逐个拆开。每一块的写法与第5章串口那一章一致：先给积木本身，再给生成的 C++ 代码、库源码位置、执行路径、注意点与寄存器落点，最后给出同一件事用 HAL 库怎么写。两条路子最终拨动的是同一组开关，区别在于谁替你算参数、谁替你等标志。
 在看具体积木之前，先弄清 option 到底是什么。它是 ADC_BlockOption 枚举值，一个值同时打包了“哪个 ADC 实例、哪根引脚、哪个硬件通道”三件事，例如 ADC_OPT_PF8_ADC3_CH6。图5-9 画了这条链：积木下拉框的选择被翻译成 option，库再查一张表把它还原成实例、引脚、通道，最后写进时钟、GPIO 和 ADC 的寄存器。 
 本章库函数均位于软件安装路径: lib/wiring.c 和 lib/wiring.h ，由于后续可能更新，行号会变动，请搜索对应函数查看细节。后文不再标出行号与路径。 
 
 图6-6    一个 ADC_BlockOption 怎样变成三组寄存器 

####  一、初始化与单次转换 
 
 int ADC_Init(ADC_BlockOption option, uint32_t sample, uint32_t resolution); 
 函数说明： 在第一次读取某通道前调用，完成 ADC 时钟、模拟引脚、采样时间和校准配置。需要改采样时间或切换硬件通道时，也应先按目标 option 初始化；同一 ADC 实例正在运行 DMA 时不重新初始化。 
 option： 目标 ADC 实例、引脚与通道的组合；板载 PF8 可填 ADC_OPT_PF8_ADC3_CH6。 
 sample： 采样时间枚举，如 ADC_SAMPLE_239_5。信号源阻抗较高时选较长采样时间；内部温度或参考通道会使用最长采样时间。 
 resolution： 本系列转换结果固定为 12 位；接口保留该参数，当前实现不据此切换分辨率，通常传 12。 
 返回值： int 值 0 表示初始化和校准完成；-1 表示 option 与通道不匹配、对应 ADC 正在执行 DMA，或校准等待未完成。只有返回 0 后再读取该通道。 
 扩展知识（选读） 
 【天问库源码】 
 int ADC_Init(ADC_BlockOption option, uint32_t sample, uint32_t resolution)
{
 const ADC_BlockChannelInfo *info = ADC_FindBlockOption(option);
 if (info == NULL)
 {
 return -1;
 }
 return ADC_InitChannel(info->instance, info->channel, sample, resolution);
}

static int ADC_InitChannel(ADC_Instance adc_instance, ADC_Channel channel, uint32_t sample, uint32_t resolution)
{
 (void)resolution;

 ADC_TypeDef *ADCx;
 uint8_t ch_num;

 /* 验证通道是否有效 */
 if (!ADC_IsChannelValid(adc_instance, channel))
 {
 return -1;
 }

 /* Reading DR in software while ADC1 DMA is active would steal a sample. */
 if (ADC_DMA_InstanceRunning(adc_instance))
 {
 return -1;
 }

 ADCx = ADC_GetInstance(adc_instance);
 if (ADCx == NULL) return -1;
 ADC_EnableClock(adc_instance);

 /* ADC 时钟必须不超过 14MHz；72MHz PCLK2 下使用 /6 = 12MHz */
 RCC->CFGR &= ~RCC_CFGR_ADCPRE;
 RCC->CFGR |= RCC_CFGR_ADCPRE_DIV6;

 /* 配置 GPIO 引脚 */
 ADC_ConfigPin(adc_instance, channel);

 /* ADC 基本配置 */
 ADCx->CR1 = 0;
 ADCx->CR2 = 0;

 if (sample > ADC_SAMPLE_239_5)
 {
 sample = ADC_SAMPLE_239_5;
 }

 /* 内部通道只允许 ADC1，建议使用最长采样时间 */
 if (channel == ADC_CH16_TEMP || channel == ADC_CH17_VREFINT)
 {
 ADCx->CR2 |= ADC_CR2_TSVREFE;
 if (sample < ADC_SAMPLE_239_5)
 {
 sample = ADC_SAMPLE_239_5;
 }
 }

 /* ADC 使能并校准 */
 ADCx->CR2 |= ADC_CR2_ADON;
 for (volatile int i = 0; i < 1000; i++);

 ADCx->CR2 |= ADC_CR2_RSTCAL;
 if (!ADC_WaitClear(&ADCx->CR2, ADC_CR2_RSTCAL, 1000000UL)) return -1;
 ADCx->CR2 |= ADC_CR2_CAL;
 if (!ADC_WaitClear(&ADCx->CR2, ADC_CR2_CAL, 1000000UL)) return -1;

 /* 设置采样周期 */
 ch_num = ADC_GetChannelNumber(channel);
 ADC_SetSampleTime(ADCx, ch_num, sample);

 /* 单次转换模式，软件触发 */
 ADCx->CR2 |= ADC_CR2_EXTSEL | ADC_CR2_EXTTRIG;
 ADCx->CR1 &= ~ADC_CR1_SCAN;
 ADCx->CR2 &= ~ADC_CR2_CONT;

 return 0;
} 
 【代码怎么走通】 
 1 ADC_Init() 只做一件事：拿 option 去 ADC_BLOCK_CHANNEL_INFO[] 这张表里查行。查到就把实例、引脚、通道三个值取出来，交给 ADC_InitChannel() ；查不到直接返回 −1。
 2 ADC_InitChannel() 先校验通道在这个实例上是否合法，再看该实例的 DMA 是否正在运行——软件读 DR 会把 DMA 的一个样本“偷走”，所以运行期间禁止重新初始化，返回 −1。
 3 接着开外设时钟：RCC->APB2ENR |= RCC_APB2ENR_ADC3EN。然后把 RCC->CFGR 的 ADCPRE 位段清掉、写成 /6：72MHz 的 PCLK2 除以 6 得到 12MHz，正好卡在 14MHz 上限之下。
 4 引脚由 ADC_ConfigPin() 设成模拟输入：对 PF8 就 pinMode(PF8, GPIO_Mode_AIN) ，GPIOF 的 CRL/CRH 里对应 4 位写 0b1000。
 5 清 CR1、CR2，再置 ADON 上电，空循环等约 1000 次让模拟电路稳定；随后置 RSTCAL 复位校准寄存器、等它自动清 0，再置 CAL 启动自校准、等它清 0。任一步超时就返回 −1。
 6 用 ADC_GetChannelNumber() 把 PF8/CH6 的别名换算成硬件通道号 6，再写采样时间：通道 ≤9 走 SMPR2，否则走 SMPR1。71.5 周期对应编码 6，落到 SMPR2[20:18] = 110。
 7 最后设成单次、软件触发：清 SCAN、清 CONT，置 EXTSEL 与 EXTTRIG。注意它置的是“触发选择 + 触发使能”，真正启动靠下一步 ADC_Read() 里的 SWSTART。 
 【注意点】 
 — 校准必须在 ADC 上电之后、首次转换之前完成。库把这一步放进初始化里，所以你每调一次 ADC_Init，就重新上电、重新校准一次；初始化块摆进重复执行区，等于每秒重新校准一次，读数会抖，DMA 运行时还会直接失败。
 — resolution 参数当前不参与计算：F103 的 ADC 固定 12 位，传 12 只是为了接口统一，传别的值也不会变成 10 位或 8 位。
 — 引脚必须是模拟输入。若之前用 pinMode(PF8, INPUT) 配过，施密特触发器会把模拟电压硬判成 0 或 1；ADC_Init 会把它改回来，但如果你在初始化之后又手动改了一次引脚模式，读数就只剩 0 和 4095 两个值。
 — 时钟分频是全局的：ADCPRE 只有一组，改它会影响 ADC1/2/3 三个实例。若别的模块已经把 ADC 时钟设成 /4，这里会改回 /6。 
 【寄存器落点】 
 这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB2ENR.ADC3EN 
 1 
 使能 ADC3 外设时钟 
 
 RCC->APB2ENR.IOPFEN 
 1 
 使能 GPIOF 时钟（由 pinMode 打开） 
 
 RCC->CFGR.ADCPRE[15:14] 
 10 
 PCLK2/6，72MHz → 12MHz 
 
 GPIOF->CRL[31:28] 
 1000 
 PF8 模拟输入（AIN） 
 
 ADC3->CR2.ADON 
 1 
 ADC 上电 
 
 ADC3->CR2.RSTCAL 
 1→0 
 复位校准，硬件自动清零 
 
 ADC3->CR2.CAL 
 1→0 
 启动自校准，硬件自动清零 
 
 ADC3->SMPR2[20:18] 
 110 
 通道 6 采样 71.5 周期 
 
 ADC3->CR1.SCAN 
 0 
 关闭扫描，只转一个通道 
 
 ADC3->CR2.CONT 
 0 
 单次转换 
 
 ADC3->CR2.EXTSEL / EXTTRIG 
 111 / 1 
 选软件触发源并使能触发 
 
 【换成 HAL 库怎么写】 
 HAL 把“参数”和“底层”拆成两层
 HAL 的 HAL_ADC_Init() 只管参数（对齐、扫描、连续、触发源），时钟、分频和引脚要你在 HAL_ADC_MspInit() 里自己补；校准也不再顺带完成，要单独调 HAL_ADCEx_Calibration_Start() 。 
 换句话说，天问库把“初始化 + 校准”压成了一步，HAL 把它拆成了三步。（点击左边▲收起/展开代码） 
 ADC_HandleTypeDef hadc3;
void HAL_ADC_MspInit(ADC_HandleTypeDef *hadc) // 用户自己补
{
 if (hadc->Instance == ADC3) 
 {
 __HAL_RCC_ADC3_CLK_ENABLE();
 __HAL_RCC_GPIOF_CLK_ENABLE();
 RCC->CFGR = (RCC->CFGR & ~RCC_CFGR_ADCPRE) | RCC_CFGR_ADCPRE_DIV6;
 GPIO_InitTypeDef g = {0};
 g.Pin = GPIO_PIN_8;
 g.Mode = GPIO_MODE_ANALOG;
 g.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOF, &g);
 }
}

void ADC3_Init(void)
{
 hadc3.Instance = ADC3;
 hadc3.Init.DataAlign = ADC_DATAALIGN_RIGHT;
 hadc3.Init.ScanConvMode = ADC_SCAN_DISABLE;
 hadc3.Init.ContinuousConvMode = DISABLE;
 hadc3.Init.NbrOfConversion = 1;
 hadc3.Init.DiscontinuousConvMode = DISABLE;
 hadc3.Init.ExternalTrigConv = ADC_SOFTWARE_START;
 HAL_ADC_Init(&hadc3); // 触发 MspInit

 ADC_ChannelConfTypeDef ch = {0};
 ch.Channel = ADC_CHANNEL_6;
 ch.Rank = ADC_REGULAR_RANK_1;
 ch.SamplingTime = ADC_SAMPLETIME_71CYCLES_5;
 HAL_ADC_ConfigChannel(&hadc3, &ch); // 写 SMPR2 与 SQR3

 HAL_ADCEx_Calibration_Start(&hadc3); // 天问库在 ADC_Init 里代做了
} 

#### 二、读取ADC值 
 
 int ADC_Read(ADC_BlockOption option); 
 函数说明： 在已初始化的通道上触发一次转换并取得原始采样值。单次测电压、读取板载模拟传感器或周期性显示数值时调用；同一 ADC 实例由 DMA 连续采样期间不再调用单次读取。 
 option： 与 ADC_Init 使用相同的通道选项，例如 ADC_OPT_PF8_ADC3_CH6 。 
 返回值 ：0～4095 是 12 位原始转换码，0 约对应输入量程下端，4095 接近上端；它不是直接的伏特数。-1 表示通道无效、同实例 DMA 正在运行或本次转换未在等待期内完成。先判断值是否非负，再按实际 VDDA 换算电压。 
 扩展知识（选读） 
 【天问库源码】 
 int ADC_Read(ADC_BlockOption option)
{
 const ADC_BlockChannelInfo *info = ADC_FindBlockOption(option);
 if (info == NULL)
 {
 return -1;
 }
 return ADC_ReadChannel(info->instance, info->channel);
}

static int ADC_ReadChannel(ADC_Instance adc_instance, ADC_Channel channel)
{
 ADC_TypeDef *ADCx;
 uint8_t ch_num;

 /* 验证通道是否有效 */
 if (!ADC_IsChannelValid(adc_instance, channel))
 {
 return -1;
 }

 /* Reading DR in software while ADC1 DMA is active would steal a sample. */
 if (ADC_DMA_InstanceRunning(adc_instance))
 {
 return -1;
 }

 ADCx = ADC_GetInstance(adc_instance);
 if (ADCx == NULL) return -1;

 /* 获取实际通道号 */
 ch_num = ADC_GetChannelNumber(channel);

 /* 设置转换通道 */
 ADCx->SR = 0;
 ADCx->SQR1 = 0;
 ADCx->SQR3 = ch_num & 0x1F;

 /* 启动转换 */
 ADCx->CR2 |= ADC_CR2_SWSTART;

 /* 等待转换完成 */
 if (!ADC_WaitSet(&ADCx->SR, ADC_SR_EOC, 1000000UL))
 {
 return -1;
 }

 return (int)(ADCx->DR & 0xFFF);
}

static uint8_t ADC_WaitClear(volatile uint32_t *reg, uint32_t mask, uint32_t timeout)
{
 while (((*reg) & mask) != 0U)
 {
 if (timeout-- == 0U) return 0U;
 }
 return 1U;
}

static uint8_t ADC_WaitSet(volatile uint32_t *reg, uint32_t mask, uint32_t timeout)
{
 while (((*reg) & mask) == 0U)
 {
 if (timeout-- == 0U) return 0U;
 }
 return 1U;
} 
 【代码怎么走通】 
 1 ADC_Read() 同样先查表拿实例与通道，再转给 ADC_ReadChannel() ；option 无效返回 −1。 
 2 进函数先看该实例的 DMA 是否在跑：在跑就返回 −1，避免软件读走 DMA 的样本。 
 3 把状态寄存器 SR 清零，SQR1 清零（规则组只转 1 个），SQR3 写通道号 6——这一步决定“这次转哪一路”。
 4 置 CR2.SWSTART 启动转换；随后在 ADC_WaitSet() 里等 SR.EOC 置位，最长等 1000000 次循环。
 5 EOC 到了就读 DR & 0xFFF，得到 0～4095。EOC 由读 DR 自动清除，下一轮从第 3 步重来。 
 【注意点】 
 — 返回 −1 时千万不要赋给 uint16_t。 −1 变无符号就是 65535，看起来像一个“很大的正常值”，实际上是一次失败的转换。
 — ADC_Read() 每次都会重写 SQR3。 同一个 ADC 实例上交替读两个通道时，不会自动切换采样时间以外的配置—采样时间在初始化时按通道写过，切换通道前最好重新 ADC_Init 一次，别指望“读的时候顺便改”。
 — 等待超时是 1000000 次空循环，不是毫秒。 主频不同，这个“超时”的实际时长也不同；它只用来防止死等，不用来做精确计时。 
 【寄存器落点】 
 这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 ADC3->SR 
 0 
 清掉上一轮的 EOC/STRT 等标志 
 
 ADC3->SQR1.L[3:0] 
 0 
 规则组长度为 1 
 
 ADC3->SQR3.SQ1[4:0] 
 6 
 第 1 个转换通道是 CH6 
 
 ADC3->CR2.SWSTART 
 1 
 软件启动一次转换（自清零位） 
 
 ADC3->SR.EOC 
 1 
 转换完成，硬件置位 
 
 ADC3->DR[11:0] 
 0～4095 
 读取结果，同时清 EOC 
 
 【换成 HAL 库怎么写】 
 启动、等待、取值三步分开
 HAL 把“启动”和“等结果”拆成两个函数，中间你还可以去做别的事；天问库把三步封在一次调用里，代码短，但调用期间 CPU 只能等。（点击左边▲收起/展开代码） 
 HAL_ADC_Start(&hadc3); // 置 ADON + SWSTART
if (HAL_ADC_PollForConversion(&hadc3, 10) == HAL_OK) // 等 EOC，10ms 超时
{ 
 uint16_t raw = (uint16_t)HAL_ADC_GetValue(&hadc3); // 读 DR
}
HAL_ADC_Stop(&hadc3); 

#### 三、DMA 连续采样 
 
 int ADC_DMA_Start(ADC_BlockOption option, uint16_t *buffer, uint16_t count, 
 APM32_DMA_Callback callback, void *userData); 
      函数说明： 先对目标通道调用 ADC_Init，再让 DMA 循环把每次 12 位采样结果写入 uint16_t 数组。需要稳定、连续采集一串样本供波形或平均值处理时使用；本工程 ADC DMA 支持 ADC1 和 ADC3，不用于 ADC2。 
 option： 已初始化的 ADC1 或 ADC3 通道选项。 
 buffer： 持续有效的 uint16_t 数组首地址；DMA 运行期间不得释放或挪作他用，通常使用全局或静态数组。 
 count： 数组元素个数，至少 2 且为偶数；循环写满后从头继续。 
 callback： 可选回调；不需要事件通知时传 0。回调接收 channel、event、userData，可按 HALF、COMPLETE、ERROR 处理。 
 userData： 原样传回回调的用户指针；不需要时传 0。 
      返回值： int 值 0（APM32_DMA_OK）表示已启动；-1 参数或初始化状态不符合要求，-2 通道忙，-4 该 ADC 实例不支持 DMA；DMA 资源申请或配置失败时返回相应 APM32_DMA_Result 错误码。只有返回 0 才把缓冲区当作正在更新的数据源。 
 扩展知识（选读） 
 【天问库源码】 
 typedef struct
{
 ADC_Instance instance;
 ADC_TypeDef *adc;
 APM32_DMA_Channel dmaChannel;
 volatile uint8_t running;
 uint16_t bufferCount;
 APM32_DMA_Callback callback;
 void *userData;
} ADC_DMA_Context;

static ADC_DMA_Context adc1DmaContext = {
 ADC1_INSTANCE, ADC1, APM32_DMA1_CHANNEL1, 0U, 0U,
 (APM32_DMA_Callback)0, (void *)0
};

#if APM32_WIRING_HAS_ADC3
static ADC_DMA_Context adc3DmaContext = {
 ADC3_INSTANCE, ADC3, APM32_DMA2_CHANNEL5, 0U, 0U,
 (APM32_DMA_Callback)0, (void *)0
};
#endif

static ADC_DMA_Context *ADC_DMA_GetContext(ADC_Instance instance)
{
 if (instance == ADC1_INSTANCE)
 {
 return &adc1DmaContext;
 }
#if APM32_WIRING_HAS_ADC3
 if (instance == ADC3_INSTANCE)
 {
 return &adc3DmaContext;
 }
#endif
 return NULL;
}

int ADC_DMA_Start(ADC_BlockOption option, uint16_t *buffer, uint16_t count,
 APM32_DMA_Callback callback, void *userData)
{
 const ADC_BlockChannelInfo *info = ADC_FindBlockOption(option);
 ADC_DMA_Context *context;
 uint8_t channelNumber;
 int result;

 if (info == NULL || buffer == NULL || count < 2U || (count & 1U) != 0U)
 {
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }
 context = ADC_DMA_GetContext(info->instance);
 if (context == NULL)
 {
 /* ADC2 has no independent DMA request on APM32F103. */
 return APM32_DMA_ERROR_UNSUPPORTED;
 }
 if (context->running)
 {
 return APM32_DMA_ERROR_BUSY;
 }
 /* ADC_Init() performs clock setup, pin setup and calibration. */
 if ((context->adc->CR2 & ADC_CR2_ADON) == 0U)
 {
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }

 result = DMA_Claim(context->dmaChannel, APM32_DMA_OWNER_ADC);
 if (result != APM32_DMA_OK)
 {
 return result;
 }

 channelNumber = ADC_GetChannelNumber(info->channel);
 context->adc->CR2 &= ~(ADC_CR2_DMA | ADC_CR2_CONT);
 context->adc->CR1 &= ~ADC_CR1_SCAN;
 context->adc->SR = 0U;
 context->adc->SQR1 = 0U;
 context->adc->SQR2 = 0U;
 context->adc->SQR3 = channelNumber & 0x1FU;

 context->bufferCount = count;
 context->callback = callback;
 context->userData = userData;
 context->running = 1U;

 result = DMA_PeripheralTransferStart(context->dmaChannel,
 APM32_DMA_OWNER_ADC,
 (volatile void *)&context->adc->DR,
 buffer, count,
 APM32_DMA_WIDTH_16BIT,
 APM32_DMA_PERIPHERAL_TO_MEMORY,
 1U, 1U,
 ADC_DMA_InternalCallback, context);
 if (result != APM32_DMA_OK)
 {
 context->running = 0U;
 context->bufferCount = 0U;
 context->callback = (APM32_DMA_Callback)0;
 context->userData = (void *)0;
 (void)DMA_Release(context->dmaChannel, APM32_DMA_OWNER_ADC);
 return result;
 }

 context->adc->CR2 |= ADC_CR2_DMA | ADC_CR2_CONT | ADC_CR2_EXTSEL |
 ADC_CR2_EXTTRIG | ADC_CR2_ADON;
 context->adc->CR2 |= ADC_CR2_SWSTART;
 return APM32_DMA_OK;
}

static void ADC_DMA_InternalCallback(APM32_DMA_Channel channel,
 APM32_DMA_Event event, void *userData)
{
 ADC_DMA_Context *context = (ADC_DMA_Context *)userData;
 APM32_DMA_Callback callback;
 void *callbackData;

 if (context == NULL)
 {
 return;
 }
 callback = context->callback;
 callbackData = context->userData;

 if (event == APM32_DMA_EVENT_ERROR)
 {
 context->adc->CR2 &= ~(ADC_CR2_DMA | ADC_CR2_CONT);
 context->running = 0U;
 context->bufferCount = 0U;
 context->callback = (APM32_DMA_Callback)0;
 context->userData = (void *)0;
 (void)DMA_Release(channel, APM32_DMA_OWNER_ADC);
 }

 if (callback != (APM32_DMA_Callback)0)
 {
 callback(channel, event, callbackData);
 }
} 
 【代码怎么走通】 
 1 ADC_DMA_Start() 先校验三个前提：option 查得到、buffer 非空、count ≥2 且为偶数；再确认这个实例有独立的 DMA 上下文（ADC1 用 DMA1_CH1，ADC3 用 DMA2_CH5，ADC2 没有，直接返回 −4）。
 2 检查 CR2.ADON 是否为 1。这一位是 ADC_Init 置上的，所以“初始化并启动”积木必须先把初始化那一行生成出来；只调 ADC_DMA_Start 会返回 −1。
 3 向 DMA 管理器申请通道（DMA_Claim，所有者记为 APM32_DMA_OWNER_ADC ），避免和串口、SPI 抢同一个通道。
 4 把 DR 接到 buffer：外设地址 &ADC3->DR、内存地址 adcBuf、长度 count、宽度 16 位、方向“外设→内存”、两边地址都自增、循环模式。配好后再打开 ADC 的 CR2.DMA 与 CR2.CONT，让 ADC 每次转换完就发一次 DMA 请求。
 5 置 SWSTART 启动第一次转换。此后每转完一个样本，DMA 就把 DR 搬进 buffer 的下一个格子；搬满 count 个自动回绕，全程不需要 CPU 参与。
 6 搬完半缓冲区触发一次 HALF 事件，搬完整个缓冲区触发一次 COMPLETE 事件，两者都进 ADC_DMA_InternalCallback() ；出错时它先关掉 CR2.DMA 与 CR2.CONT、清运行标志、释放通道，再把事件转给你的 adcDmaCallback。 
 【注意点】 
 — count 必须是偶数。 DMA 的半传输中断按“搬了一半”触发，奇数长度会让“一半”落在两个样本之间，半满与全满事件的位置就对不上了；库因此在入口直接拒绝奇数。
 — 回调函数要短。 它在中断上下文里执行，串口打印、延时、动态内存分配都会拖长中断，轻则丢样本，重则触发看门狗。回调里只做置标志、存下标这类轻活，重活放回主循环。
 — 回调的 userData 原样传回。 天问库自己用这个指针存 ADC_DMA_Context ，所以积木生成的调用把最后一个参数写成 0；如果你手写代码想传自己的结构体，别覆盖库的上下文——正确做法是用第二个参数 callback 换成自己的函数，userData 仍由库管理。
 — 停止顺序不能反。 ADC_DMA_StopChannel() 先清 ADC 的 DMA 与 CONT 位，让 ADC 不再发请求，再停 DMA、释放通道；反过来先停 DMA，ADC 还在往一个已经关掉的通道发请求，行为不可预期。 
 【寄存器落点】 
 这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->AHBENR.DMA2EN 
 1 
 使能 DMA2 时钟（DMA 管理器代做） 
 
 DMA2_Channel5.CPAR 
 &ADC3->DR 
 外设地址：数据寄存器 
 
 DMA2_Channel5.CMAR 
 adcBuf 
 内存地址：采样数组 
 
 DMA2_Channel5.CNDTR 
 64 
 传输个数 
 
 DMA2_Channel5.CCR.MSIZE/PSIZE 
 01/01 
 内存、外设都是 16 位 
 
 DMA2_Channel5.CCR.DIR 
 0 
 外设 → 内存 
 
 DMA2_Channel5.CCR.MINC/PINC 
 1/1 
 两边地址都自增 
 
 DMA2_Channel5.CCR.CIRC 
 1 
 循环模式，搬满回绕 
 
 DMA2_Channel5.CCR.TCIE/HTIE 
 1 
 全满、半满都进中断 
 
 ADC3->CR2.DMA 
 1 
 每次转换完发 DMA 请求 
 
 ADC3->CR2.CONT 
 1 
 连续转换，不停 
 
 ADC3->CR2.SWSTART 
 1 
 启动第一次转换 
 
 ADC3->SQR3.SQ1 
 6 
 通道 6 
 
 ADC3->SQR1.L 
 0 
 规则组长度 1 
 
 【换成 HAL 库怎么写】 
 DMA 要自己配
 HAL 的 HAL_ADC_Start_DMA() 只负责“打开 ADC 的 DMA 请求并启动转换”，DMA 通道本身（地址、宽度、循环、中断）要你在 HAL_ADC_MspInit() 里用 HAL_DMA_Init() 配好，还要自己开 NVIC。天问库的 ADC_DMA_Start() 把这一整套压进了一次调用。（点击左边▲收起/展开代码） 
 // MspInit 里补 DMA（ADC3 → DMA2_Channel5）
hdma_adc3.Instance = DMA2_Channel5;
hdma_adc3.Init.Direction = DMA_PERIPH_TO_MEMORY;
hdma_adc3.Init.PeriphInc = DMA_PINC_DISABLE;
hdma_adc3.Init.MemInc = DMA_MINC_ENABLE;
hdma_adc3.Init.PeriphDataAlignment = DMA_PDATAALIGN_HALFWORD;
hdma_adc3.Init.MemDataAlignment = DMA_MDATAALIGN_HALFWORD;
hdma_adc3.Init.Mode = DMA_CIRCULAR;
hdma_adc3.Init.Priority = DMA_PRIORITY_HIGH;
HAL_DMA_Init(&hdma_adc3);
__HAL_LINKDMA(&hadc3, DMA_Handle, hdma_adc3);
HAL_NVIC_EnableIRQ(DMA2_Channel4_5_IRQn);
// 启动
uint32_t buf32[64]; // HAL 的接口是 uint32_t*
HAL_ADC_Start_DMA(&hadc3, buf32, 64); // 底层仍按 16 位宽度搬 

#### 四、查询DMA是否在运行 
 
 uint8_t ADC_DMA_IsRunningChannel(ADC_BlockOption option); 
      函数说明： 查询指定 ADC 实例的 DMA 采样是否仍在运行。开始后、停止前或切换采集方式时调用，便于决定当前应该从 DMA 数组取数还是进行单次读取。 
 option： 与启动时对应的通道选项；查询的是该选项所属 ADC 实例。 
      返回值： 非零表示 DMA 仍在采样；0 表示未运行，或者 option 无效、该实例不支持 DMA。它表示运行状态，不表示缓冲区内已经写入多少样本。 
 【天问库源码】 
 /* lib/wiring.c 第 2146～2156 行 */
uint8_t ADC_DMA_IsRunningChannel(ADC_BlockOption option)
{
 const ADC_BlockChannelInfo *info = ADC_FindBlockOption(option);
 ADC_DMA_Context *context;
 if (info == NULL)
 {
 return 0U;
 }
 context = ADC_DMA_GetContext(info->instance);
 return context != NULL ? context->running : 0U;
} 
 【注意点】 
 —该查询使用软件标志位记录，读的是 ADC_DMA_Context.running 变量 
 — 这个查询只看实例，不看通道。同一个 ADC3 上换一个硬件通道查询，结果还是该实例的状态。 
 【换成 HAL 库怎么写】 
 if (HAL_ADC_GetState(&hadc3) & HAL_ADC_STATE_REG_BUSY) { /* 正在转换 */ } 

#### 五、查询DMA写入位置 
 
 uint16_t ADC_DMA_GetWriteIndexChannel(ADC_BlockOption option); 
      函数说明： 取得循环缓冲区下一次写入的位置，用于知道 DMA 已采样到数组的哪一段。处理连续波形时可结合半满、全满回调安排读取，避免把正在改写的元素当作稳定数据。 
 option： 与 ADC_DMA_Start 相同实例的 ADC_BlockOption。 
      返回值： uint16_t 位置在 0～count-1 范围内循环；0 既可能是缓冲区起点或回绕位置，也会在未运行、选项无效等情况下返回，因此先用 ADC_DMA_IsRunningChannel 判断运行状态。返回值是位置，不是自启动以来的总采样数，也不是采样值。 
 bufferCount − remaining 就是“下一次要写的位置”。 remaining 等于 bufferCount （刚搬完一圈）或 0（刚好归零）时返回 0，避免下标越界。 
 【天问库源码】 
 /* lib/wiring.c 第 2174～2194 行 */
uint16_t ADC_DMA_GetWriteIndexChannel(ADC_BlockOption option)
{
 const ADC_BlockChannelInfo *info = ADC_FindBlockOption(option);
 ADC_DMA_Context *context;
 uint16_t remaining;
 if (info == NULL)
 {
 return 0U;
 }
 context = ADC_DMA_GetContext(info->instance);
 if (context == NULL || !context->running || context->bufferCount == 0U)
 {
 return 0U;
 }
 remaining = DMA_GetRemaining(context->dmaChannel);
 if (remaining == 0U || remaining >= context->bufferCount)
 {
 return 0U;
 }
 return (uint16_t)(context->bufferCount - remaining);
} 
 【代码怎么走通】 
 1 查表拿实例，取上下文；没在跑或 count 为 0，返回 0。
 2 读 DMA 的剩余计数 remaining = DMA_GetRemaining(channel)：DMA 每搬一个，它减 1。
 3 返回 count − remaining。例如 count=64、remaining=61，说明已经写了 3 个，下一次写 buf[3]，返回 3。
 4 remaining 为 0（刚好搬满一圈）或大于等于 count（异常）时返回 0，表示“下一圈从头开始”。 
 【注意点】 
 — 刚启动、一个样本都没搬时返回 0；刚搬满一圈也返回 0。两种情况返回值一样，靠“已经跑了多久”区分。
 — 返回的是“下一次写哪里”，不是“最新样本在哪里”。最新样本在它的前一个位置：(next + count − 1) % count。
 — 它是瞬时值，读完就可能已经变了。要拿多个样本做平均，先停 DMA 再读，或按半满/全满事件成块读。 
 【寄存器落点】 
 寄存器 / 位 
 值 
 作用 
 
 DMA2_Channel5.CNDTR 
 count−n 
 剩余传输个数，每搬一个减 1 
 
 无，计算值 
 count − CNDTR 
 已写入的个数，即下一次写入下标 
 
 【换成 HAL 库怎么写】 
 HAL 不提供这个封装
 HAL 没有“写指针”接口，要自己读 hdma_adc3.Instance->CNDTR 再算，算法与上面第 2、3 步相同。 

#### 六、停止循环采样 
 
 int ADC_DMA_StopChannel(ADC_BlockOption option); 
      函数说明： 不再连续采样或准备更换缓冲区时调用，停止 DMA 并释放该 ADC 实例占用的 DMA 通道。函数返回后才可结束旧数组的有效期；若原本未运行，调用也视为已停止。 
      ◦ option： 要停止的 ADC 通道选项，通常与 ADC_DMA_Start 的 option 相同。 
      返回值： 0 表示已停止或原本未运行；-1 表示 option 无效，-4 表示该实例不支持 DMA；停止或释放 DMA 资源时还可能返回对应的 DMA 错误码。 
 【天问库源码】 
 int ADC_DMA_StopChannel(ADC_BlockOption option)
{
 const ADC_BlockChannelInfo *info = ADC_FindBlockOption(option);
 ADC_DMA_Context *context;
 if (info == NULL)
 {
 return APM32_DMA_ERROR_INVALID_ARGUMENT;
 }
 context = ADC_DMA_GetContext(info->instance);
 if (context == NULL)
 {
 return APM32_DMA_ERROR_UNSUPPORTED;
 }
 return ADC_DMA_StopContext(context);
}

static int ADC_DMA_StopContext(ADC_DMA_Context *context)
{
 int result;

 if (context == NULL || !context->running)
 {
 return APM32_DMA_OK;
 }

 /* Stop ADC requests before disabling and releasing the DMA channel. */
 context->adc->CR2 &= ~(ADC_CR2_DMA | ADC_CR2_CONT);
 result = DMA_Stop(context->dmaChannel, APM32_DMA_OWNER_ADC);
 context->running = 0U;
 context->bufferCount = 0U;
 context->callback = (APM32_DMA_Callback)0;
 context->userData = (void *)0;
 if (DMA_Release(context->dmaChannel, APM32_DMA_OWNER_ADC) != APM32_DMA_OK &&
 result == APM32_DMA_OK)
 {
 result = APM32_DMA_ERROR_NOT_OWNER;
 }
 return result;
} 
 【代码怎么走通】 
 1 查表拿实例，找到对应的 DMA 上下文；option 无效返回 −1，ADC2 返回 −4。
 2 若本来就没在跑，直接按成功返回——所以“停两次”是安全的。
 3 先清 CR2.DMA 与 CR2.CONT，让 ADC 不再发新请求；再 DMA_Stop() 停通道；最后 DMA_Release() 把通道还给管理器。
 4 清运行标志、缓冲区长度、回调与 userData。函数返回之后，旧数组才真正“只属于你”。 
 【注意点】 
 — 停止顺序不能反，原因见本节“四、DMA 循环采样”的注意点。
 — 停止之后 ADC_Read() 才能重新使用这个实例；DMA 运行期间单次读取一律返回 −1。
 — 只想换缓冲区，也要先停再启。直接改数组指针不会生效，DMA 的地址寄存器是启动时写死的。 
 【寄存器落点】 
 寄存器 / 位 
 值 
 作用 
 
 ADC3->CR2.DMA 
 0 
 关闭 ADC 的 DMA 请求 
 
 ADC3->CR2.CONT 
 0 
 停止连续转换 
 
 DMA2_Channel5.CCR.EN 
 0 
 关闭 DMA 通道 
 
 DMA2->IFCR 
 对应位 
 清该通道的全部标志 
 
 【换成 HAL 库怎么写】 
 HAL_ADC_Stop_DMA(&hadc3); // 停 ADC 的 DMA 请求并停通道 

#### 七、积木的共同点 
 把这六块积木的“寄存器落点”并排看，会发现一件有意思的事：真正碰 ADC 的只有两个函数—— ADC_InitChannel() 与 ADC_ReadChannel() ，一个负责把 ADC 配好，一个负责转一次；其余八个函数，做的都是“查表、记状态、算下标、调 DMA”。
 这也解释了为什么这章的函数看起来多、学起来却不难：只要抓住两条主线——初始化写哪几个寄存器、一次转换怎么启动和收尾——剩下的都是围绕这两条主线的簿记工作。 

### 5.4.3 参数怎么落到寄存器 
 积木上填的是“实例、通道、采样周期”，寄存器里存的是位段。这一节只算清一件事：三个参数怎么变成那几个数。
 先看初始化这件最复杂的事。表5-8 把同一件事拆成四层：积木下拉框选了什么、ADC_Init 的实参是什么、函数的哪个分支处理它、最后写进哪个寄存器的哪几位。
 表5-8 初始化的四层说法：从积木到寄存器
 
 积木上的选项 
 函数实参 
 函数里怎么处理 
 寄存器位与取值 
 
 实例 ADC3 
 option = ADC_OPT_PF8_ADC3_CH6 
 查表得到 ADC3_INSTANCE ， ADC_GetInstance() 返回 ADC3 
 RCC->APB2ENR.ADC3EN = 1 
 
 引脚 PF8 
 同上（打包在 option 里） 
 ADC_ConfigPin() 按实例 + 通道匹配到 PF8 
 GPIOF->CRL[31:28] = 1000 （ AIN ） 
 
 通道 CH6 
 同上（打包在 option 里） 
 ADC_GetChannelNumber() 把别名换成 6 
 ADC3->SQR3.SQ1[4:0] = 6 
 
 采样周期 71.5 周期 
 sample = ADC_SAMPLE_71_5 （值 6 ） 
 ADC_SetSampleTime() ：通道 ≤9 写 SMPR2 
 ADC3->SMPR2[20:18] = 110 
 
 12 位 
 resolution = 12 
 函数里 (void)resolution ，不参与计算 
 F103 固定 12 位，无对应位 
 
 （隐含） ADC 时钟 
 无参数 
 初始化里硬编码 /6 
 RCC->CFGR.ADCPRE[15:14] = 10 
 
 这张表最值得注意的是第一行的长度：一个 option 里塞了三件事。这也是为什么“通道选错了”这种错误特别隐蔽——引脚、通道、实例是一起改的，界面上只显示一个下拉框，看不出它们其实同属一个枚举值。
 再看读取。ADC_Read(option) 的实参仍然是那个 option，但真正写进寄存器的只有两处：SQR3 的通道号和 CR2 的 SWSTART。表5-9 把这两处与返回值对齐。
 表5-9 读取的四层说法：从积木到寄存器
 
 积木上的选项 
 函数实参 
 函数里怎么处理 
 寄存器位与取值 
 
 实例 ADC3 
 ADC_OPT_PF8_ADC3_CH6 
 查表、校验、取 ADC3 
 只读不写（时钟已在初始化时开） 
 
 通道 CH6 
 同上 
 ADC_GetChannelNumber() → 6 
 ADC3->SQR3.SQ1[4:0] = 6 
 
 （无）启动 
 无参数 
 清 SR ，置 SWSTART 
 ADC3->CR2.SWSTART = 1 
 
 （无）等待 
 无参数 
 ADC_WaitSet(&SR, EOC, 1000000) 
 轮询 ADC3->SR.EOC 
 
 （无）结果 
 返回 int 
 DR & 0xFFF 
 ADC3->DR[11:0] = 0 ～ 4095 
 
 最后看 DMA。启动 DMA 的实参有五个，落到寄存器上分两摊：一半在 DMA 控制器里，一半在 ADC 里。表6-10 按参数逐个对齐。
 表6-10 DMA 的四层说法：从积木到寄存器 
 积木上的选项 
 函数实参 
 函数里怎么处理 
 寄存器位与取值 
 
 实例 ADC3 / DMA2_CH5 
 option + 上下文 
 ADC_DMA_GetContext() 返回 adc3DmaContext 
 DMA2 时钟使能、通道 5 归 ADC 
 
 硬件通道 PF8/CH6 
 option 
 同上，取通道号 6 
 ADC3->SQR3.SQ1 = 6 
 
 数组 adcBuf 
 buffer 
 传给 DMA_PeripheralTransferStart() 
 DMA2_Channel5.CMAR = adcBuf 
 
 采样数量 64 
 count 
 校验偶数、写入上下文 
 DMA2_Channel5.CNDTR = 64 
 
 采样周期 71.5 
 sample 
 已在 ADC_Init 里写 SMPR2 
 ADC3->SMPR2[20:18] = 110 
 
 回调 adcDmaCallback 
 callback 
 存进上下文，由内部回调转发 
 不写寄存器 
 
 （隐含）循环模式 
 无参数 
 启动函数里固定 CIRC=1 
 DMA2_Channel5.CCR.CIRC = 1 
 
 三张表放在一起，可以看出一条规律：积木上的每个选择，最终都能在表里找到唯一一行。反过来说，读数不对时也可以倒着查：先看 DR 拿到的是不是 0～4095，再看 SQR3 指向的通道对不对，然后看 SMPR2 的采样档够不够长，最后看 ADCPRE 分频出来的时钟是不是 12MHz。这个倒查顺序，比“从头读一遍代码”快得多。
 6.4.4 本章碰到的寄存器盘点
 把前面十块积木的“寄存器落点”合起来，本章真正碰到的寄存器不到二十个，见表6-11。这张表的作用不是让你背下来，而是给你一张“出问题时先看哪里”的清单：每个寄存器都标了它由哪个函数写、写错会出什么现象。
 表6-11 本章 ADC 相关寄存器一览
 
 寄存器 
 关键位 
 谁写它 
 写错的现象 
 
 RCC->APB2ENR 
 ADC1EN / ADC2EN / ADC3EN 
 ADC_EnableClock() 
 时钟没开，所有配置都不生效，读数恒为 0 或乱跳 
 
 RCC->APB2ENR 
 IOPFEN （等其他端口） 
 pinMode() 
 引脚配置写不进， PF8 仍是普通 I/O 
 
 RCC->CFGR 
 ADCPRE[15:14] 
 ADC_InitChannel() 
 分频不对， ADC 时钟超 14MHz ，读数发飘 
 
 GPIOF->CRL / CRH 
 PF8 的 4 位 
 pinMode(PF8, GPIO_Mode_AIN) 
 不是 AIN ，读数只剩 0 和 4095 
 
 ADCx->CR1 
 SCAN 
 ADC_InitChannel() / ADC_DMA_Start() 
 置 1 后单次读取只拿到第一路 
 
 ADCx->CR2 
 ADON 
 ADC_InitChannel() 
 没上电，转换不启动 
 
 ADCx->CR2 
 CONT / DMA 
 ADC_DMA_Start() / ADC_DMA_StopChannel() 
 停了 DMA 没清 CONT ， ADC 还在空转 
 
 ADCx->CR2 
 RSTCAL / CAL 
 ADC_InitChannel() 
 没校准，读数带固定偏移 
 
 ADCx->CR2 
 EXTSEL / EXTTRIG 
 ADC_InitChannel() 
 触发源选错， SWSTART 也启动不了 
 
 ADCx->CR2 
 SWSTART 
 ADC_ReadChannel() / ADC_DMA_Start() 
 只写一次，单次读取每次都要重写 
 
 ADCx->SMPR2 
 SMP0 ～ SMP9 
 ADC_SetSampleTime() 
 采样太短，高阻信号读数偏低 
 
 ADCx->SMPR1 
 SMP10 ～ SMP17 
 ADC_SetSampleTime() 
 通道 ≥10 时改错寄存器，采样时间没变 
 
 ADCx->SQR1 
 L[3:0] 
 ADC_InitChannel() / ADC_ReadChannel() 
 长度不是 1 ，读取时多转了几路 
 
 ADCx->SQR3 
 SQ1[4:0] 
 ADC_ReadChannel() / ADC_DMA_Start() 
 通道号错，测的是别的脚 
 
 ADCx->SR 
 EOC / STRT 
 硬件置位、 ADC_ReadChannel() 清零 
 没清旧标志，第一次读拿到上一次的结果 
 
 ADCx->DR 
 D[11:0] 
 硬件写入、软件读出 
 读两次，第二次拿到的是新样本 
 
 DMA2_Channel5.CPAR 
 外设地址 
 DMA_PeripheralTransferStart() 
 指向别的寄存器，搬回一堆无关数据 
 
 DMA2_Channel5.CMAR 
 内存地址 
 同上 
 指向局部数组，函数返回后数据错乱 
 
 DMA2_Channel5.CNDTR 
 传输个数 
 同上 
 长度奇数，半满 / 全满事件错位 
 
 DMA2_Channel5.CCR 
 CIRC/MINC/PSIZE/MSIZE/DIR 
 同上 
 不循环只搬一次；宽度错，样本被拆成两半 
 
 DMA2->INTSTS / IFCR 
 HTIF5 / TCIF5 / TEIF5 
 硬件置位、驱动清零 
 标志没清，回调反复进 
 
 表6-11 里最容易被忽视的是最后一行。DMA 的中断标志不清，回调会反复进；但“反复进”这个现象在串口上不一定看得出来，因为你的回调可能只是置一个标志。等哪天回调里加了打印，才发现串口被刷屏——那时再回头查标志，已经绕了一大圈。 

### 6.4.5 常见误区：六个能编译、能下载、现象不对的坑 
 这一节的六条，都不报错、不崩溃，只是让屏幕上的数悄悄错掉。它们对应本章 6.1～6.4 的六个知识点，出问题时按顺序对照即可。
 一、把 −1 赋给 uint16_t。 ADC_Read() 失败返回 −1，赋给无符号变量就变成 65535。65535 看起来像一个“满量程的超大值”，实际上是转换根本没成功。正确做法是用 int 接返回值，先判断 >= 0 再用。
 二、忘了先初始化。 直接调 ADC_Read() 或 ADC_DMA_Start()，前者可能读到上一次的残留配置，后者直接返回 −1（ADON 没置）。图形化里就是初始化块没摆、或摆到了重复执行区之后。
 三、采样时间太短。 光敏分压、热敏电阻这类几十 kΩ 以上的信号源，用 1.5 周期采样，读数会系统性偏低，还会随上一路变化。先把档位改到 71.5 或 239.5，读数稳了再往下调。
 四、实例、通道、引脚三者对不上。 比如想测 PF8，却选了 ADC_OPT_PA6_ADC1_CH6——通道号都是 6，引脚却是 PA6。option 是一个整体，三件事必须一起选对。
 五、4095 和 4096 混用。 换算电压时除 4095，讨论“一格多宽”时除 4096。两者混用的后果是满量程差一格，平时看不出来，做精密测量时就是系统性偏差。
 六、DMA 缓冲区用局部变量。 uint16_t buf[64]; 写在函数里，函数一返回，栈空间就被别的调用覆盖，DMA 还在往里搬，读出来是随机值。必须用全局或静态数组。 

### 6.4.6 与 HAL 库的对照 
 同一件事，天问库与 HAL 走的路线不同，最后拨的是同一组寄存器。表6-12 把本章用到的四类操作并排列出，方便你在两种代码之间来回对照。
 表6-12 天问 ADC 库与 HAL 库的对照
 
 操作 
 天问库（积木背后） 
 HAL 库 
 差别在哪 
 
 初始化 
 ADC_Init(option, sample, 12) 
 HAL_ADC_Init() + HAL_ADC_ConfigChannel() 
 天问一步， HAL 两步； HAL 还要自己写 MspInit 
 
 时钟与引脚 
 初始化里代做 
 HAL_ADC_MspInit() 里手写 
 HAL 只留空壳，时钟引脚全靠用户 
 
 校准 
 初始化里代做 
 HAL_ADCEx_Calibration_Start() 
 HAL 要单独调一次 
 
 单次读取 
 ADC_Read(option) 
 HAL_ADC_Start() + HAL_ADC_PollForConversion() + HAL_ADC_GetValue() 
 天问一次调用， HAL 三步 
 
 连续采样 
 ADC_DMA_Start(..., buffer, count, cb, ud) 
 HAL_DMA_Init() + HAL_ADC_Start_DMA() + NVIC 
 天问把 DMA 配置也包了， HAL 要自己配 
 
 停止 
 ADC_DMA_StopChannel(option) 
 HAL_ADC_Stop_DMA() 
 等价 
 
 状态查询 
 ADC_DMA_IsRunningChannel() 
 HAL_ADC_GetState() 
 天问查自己的标志， HAL 查状态机 
 
 写指针 
 ADC_DMA_GetWriteIndexChannel() 
 自己读 CNDTR 再算 
 HAL 没封装 
 
 一句话概括这套库：它把“算参数、配引脚、开时钟、写寄存器、等标志”压进两个函数，调用者只给三个参数。代价是灵活性——它不支持扫描、不支持注入组、采样时间只能按通道整体设；真需要这些，就得自己写寄存器，或退回 HAL。 

## 6.5 AI Coding生成C++代码 
 如果你不知道想要做什么，可以直接问天问助手：”ADC这章有什么可以做的小项目吗？“他会根据板载资源给你推荐项目和接线。 

### 示例一 
 6.4 把 ADC 的库函数讲完了，但真正的活往往是"搭一个小仪表"：读一个电位器、换算成电压、在串口上画个进度条。这类活交给 AI 工具很快， 前提是它知道你的实物到底怎么接的 。 
 开发板板载一个贴片滑动变阻器，电路设计见图开发板电位器部分原理图 。 

 这里提个小醒，电位器旁边有选择排针，在ADC和DAC间切换，需要将排针选择到对应丝印处。 
 
 表6-6 提问前需要确认的硬件事实 
 项目 
 本章取值 
 如何核对 
 
 主控 
 APM32F103，主频 72MHz 
 工程芯片型号、 SystemCoreClock 
 
 下载口 
 USB-TTL（CH340），与串口打印同一路 
 设备管理器出现 CH340 串口 
 
 测量引脚 
 PA5 = ADC1_IN5 
 5.2.1 的三组通道编号表 
 
 电位器接法 
 两端接 3.3V / GND，中间抽头接 PA5 
 万用表量抽头对 GND，应在 0~3.3V 之间连续变化 
 
 参考电压 
 3.3V（VDDA） 
 5.1.3 参考电压、量程与安全范围 
 
 ADC 时钟 
 必须 ≤14MHz，72MHz 除 6 得 12MHz 
 5.2.2 时钟、引脚与校准 
 
 表里最容易被忽略的是"PA5 同时还是 DAC_OUT2"。要，但以后要同时用 DAC，这两个功能会在同一根脚上打架。先知道，比事后查好。 
 
 表6-7 一次提问应包含的信息 
 信息类型 
 本例中的写法 
 省略后的后果 
 
 主控与串口 
 APM32F103，串口打印 
 打印发到没接的那一路，看不到数 
 
 引脚与通道 
 电位器接在 PA5 
 通道号靠猜，猜错读的是别的脚, 没有数值 
 
 物理接法 
 （本例未写，由工具反问补上） 
 只写"接在 PA5"，工具分不清分压还是直连 
 
 输出形式 
 电压 + 进度条 [#####-----] 
 只打一个原始数，看不出与量程的对应关系 
 
 刷新节奏 
 （未写，工具定为 300ms） 
 太快会闪，太慢看不出旋钮的连续变化 
 
 交付要求 
 功能正常，写好注释 
 拿到代码，但不知每段为什么这么写 
 
 有一点要如实说明：这次 故意没写接法 。因为"接在 PA5"这句话本身是有歧义的——可以直接接 3.3V，也可以是分压中点，量程完全不同。工具果然先反问了这一条，下一节处理。 

### 6.5.1 回答工具的反问 
 工具在动手前开了两个问题，见图5-9。 
 【图6-9 下载前的两个反问】 
 第一个问电位器怎么接。选项里把"分压接法（两端 3.3V / GND，中间接 PA5）"和"直接接"分开列，这里选分压。原因是量程：只有分压中点，抽头电压才会随旋钮在 0~3.3V 之间连续变化；直接接到 3.3V，读出来永远满格，进度条也就没有意义了。 
 第二个问现在能不能下载。选"串口已关闭，下载"。这一条看着琐碎，其实是常见卡点：串口助手占着 CH340 的端口时，下载工具打不开同一个口，会直接报"无法打开串口"。 先关助手，再下载，下完再打开助手 ，是这台板子上固定的动作顺序。 
 两个问题答完，工具才继续。回答时按实物选，别选"应该可以"——这两个问题问的都是 会影响结果的事实 ，猜错一条，后面所有数字都白测。 
 工具还顺带提醒了一处硬件冲突：PA5 与 DAC_OUT2 复用。这类提醒不是啰嗦，它把"以后同时开 DAC 才会出现的问题"提前摆在桌面上。 

 程序烧进去以后，串口每 300ms 刷一行，见图5-10。

 第一屏是横幅，写明量程（4095 = 3.3V）和分辨率（约 0.8mV/格）；之后每行给出四个信息：原始 ADC 值、换算出的电压、百分比、以及 20 格的进度条。 

 图5-10 串口输出：电压与进度条 

### 6.5.2 提问方法小结 
 把上面的过程压缩一下，用工具生成这段程序可以归纳成六个阶段，见表6-10。 
 表6-10 AI Coding 提问方法小结 
 阶段 
 人要做的事 
 
 准备 
 确认引脚与通道、接法、参考电压、串口 
 
 提问 
 一次写全引脚、输出形式、交付要求 
 
 回答反问 
 按实物选，别选"应该可以" 
 
 核对代码 
 模拟模式、 NOPULL 、时钟分频、打印方式 
 
 下载验证 
 测试功能运行情况 
 
 记录问题 
 把现象写具体再问下一次 
 
 最后说明两点。第一，工具生成的代码仍然要人核对，重点看四处： 引脚有没有配成 GPIO_MODE_ANALOG 、 上拉有没有关掉 、 ADC 时钟分频后是否 ≤14MHz 、 打印函数是不是真的能出字符 。这四处错了，程序能编译、能下载，但屏上（或串口里）的数字是错的。第二，"实物怎么接"这件事必须写清楚，它比"接在 PA5"重要得多——本例就是因为没写清，工具才反问了一句，而这一句恰好是最容易出错的地方。 

#### 生成代码及注释（点击左边箭头展开或收起） 
 //============================================================
// 电位器电压表 + 串口进度条
// APM32F103ZE + Serial1(PA9/PA10) 115200 8N1
//------------------------------------------------------------
//
// ⚠ 重要：只能把滑动端接到 PA5，绝不要把 3.3V 直接短到 GND！
// 另外 PA5 的电压不能超过 3.3V，否则会损坏芯片引脚。
//
// 【数据是怎么走的：一条完整链路】
// 旋钮位置 → 分压比 → PA5 电压(模拟量)
// → ADC 采样保持电容 → 12 位数字 0~4095
// → 换算成电压 / 百分数
// → 串口打印进度条
//
// 【为什么 PA5 要配成"模拟输入"？】
// 普通数字输入引脚内部有个施密特触发器，会把电压判成 0 或 1；
// 模拟模式下这个数字缓冲器被断开，引脚直接连到 ADC 的采样电路，
// 这样才能测到电压的"中间值"。配错成 IN 会导致读数乱跳或恒为 0/4095。
//
// 【一个关键事实：ADC 时钟不能超过 14MHz】
// 本工程 APB2 = 72MHz，直接给 ADC 用会超限（结果不准甚至不稳）。
// 所以要 72MHz / 6 = 12MHz，正好在安全范围内。
//
// 【分辨率与精度是两件事】
// 12 位 ADC 的分辨率 = 3.3V / 4096 ≈ 0.8mV，这是"能分辨的最小变化"。
// 但精度还受参考电压稳定性、采样时间、信号源阻抗影响。
// 电位器阻值大（如 100kΩ）时，采样时间要放长，否则读数会偏。
//============================================================

//====================== 宏定义 ======================//

#define ADC_REF_VOLTAGE 3.3f /* 参考电压(V)：VDDA 实际值，一般等于 3.3V */
#define ADC_FULL_SCALE 4095.0f /* 12 位 ADC 满量程值 */
#define BAR_WIDTH 20 /* 进度条格子数，改这里可调长短 */

#define PRINT_PERIOD_MS 300 /* 打印周期(ms)：太小会刷屏，太大手感迟滞 */
#define AVG_SAMPLES 8 /* 每次打印前连采几次取平均，用来压噪声 */

/* 采样时间：55.5 个 ADC 周期。
 * 12MHz 下转换时间 = (55.5 + 12.5) / 12MHz ≈ 5.67us。
 * 电位器阻值较大时这里要加大（如 239.5 周期），否则采样电容充不满、读数偏低。 */
#define ADC_SAMPLE_TIME ADC_SAMPLETIME_55CYCLES_5

//====================== 头文件 ======================//

#include <APM32F103xx.h> /* 统一入口：HAL + wiring + pins_arduino */
#include "HardwareSerial.h" /* Serial1 */
#include <stdint.h> /* uint8_t / uint16_t / uint32_t */

//====================== 全局变量 ====================//

/* ADC 句柄：一个软件对象，里面存着 ADC1 的配置和运行状态 */
static ADC_HandleTypeDef g_hadc1;

//====================== 函数声明 ====================//

static void Meter_Init(void);
static uint16_t Meter_ReadRaw(void);
static void Meter_PrintOne(uint16_t raw);
static void Print_Bar(uint8_t percent);
static void Print_Fixed2(float value);
static void Print_Uint(uint32_t value);

//====================== 主程序 ======================//

int main(void)
{
 Meter_Init();

 Serial1.println();
 Serial1.println("================================================");
 Serial1.println(" 电位器电压表 ADC1_IN5 / PA5");
 Serial1.println(" 转动旋钮，观察电压与进度条变化");
 Serial1.println("================================================");
 Serial1.println(" 满量程 4095 = 3.3V 分辨率约 0.8mV/格");
 Serial1.println();

 uint32_t lastMs = millis();

 while (1)
 {
 /* 每 PRINT_PERIOD_MS 打印一次。不用死等延迟，
 * 用 millis() 比较时间差，这样以后想加别的事也不会被卡住。 */
 if ((millis() - lastMs) < (uint32_t)PRINT_PERIOD_MS)
 {
 continue;
 }
 lastMs = millis();

 /* 连采多次取平均。
 * 单次读数总会有几个 LSB 的跳动（电源噪声、内部噪声），
 * 平均一下进度条才不会一直抖。 */
 uint32_t sum = 0;
 for (uint8_t i = 0; i < AVG_SAMPLES; i++)
 {
 sum += Meter_ReadRaw();
 }
 uint16_t raw = (uint16_t)(sum / AVG_SAMPLES);

 Meter_PrintOne(raw);
 }

 return 0;
}

//====================== 函数实现 ====================//

/**
 * @brief ADC1 初始化（对应 PA5 = ADC1_IN5）
 * @note 顺序很重要，不能颠倒：
 * 1) 配时钟分频（72MHz -> 12MHz，必须 <=14MHz）
 * 2) 开 ADC 与 GPIOA 时钟
 * 3) 把 PA5 配成模拟输入
 * 4) 填 ADC 基本参数 -> HAL_ADC_Init
 * 5) 指定用哪个通道 -> HAL_ADC_ConfigChannel
 * 6) 校准（首次转换前必须做）
 */
static void Meter_Init(void)
{
 /* --- ⓪ 系统与串口初始化【顺序第一，缺一不可】 ---
 *
 * APM32F103xx_init()：
 * - 使能 GPIOA~G 与 AFIO 时钟
 * - 配置 SysTick 1ms 中断，并在 SysTick_Handler 里喂 HAL_IncTick()
 * → 这一步决定了 millis() / HAL_GetTick() 会不会走时间
 * 如果漏掉它，SysTick->LOAD 为 0、根本不产生中断，
 * 于是 millis() 永远是 0，主循环里 `(millis() - lastMs) < 300`
 * 永远成立，程序会一直 continue —— 连打印函数都进不去。
 *
 * Serial1.begin()：
 * - 内部调用 UART1_Init()：使能 USART1 时钟、PA9 复用推挽、
 * PA10 浮空输入、设波特率、开 RXNE 中断
 * 如果漏掉它，USART1 的寄存器是复位默认值（UE=0，外设根本没开），
 * PA9 也只是普通输入脚，一个字节都发不出去。
 *
 * 本程序用了 Serial1（wiring 接口），所以用 APM32F103xx_init()，
 * 不要再额外调 HAL_Init()，否则 SysTick 会被配置两次。 */
 APM32F103xx_init();
 Serial1.begin(115200);

 /* --- ① ADC 时钟分频：APB2 72MHz / 6 = 12MHz --- */
 RCC_PeriphCLKInitTypeDef clk;
 clk.PeriphClockSelection = RCC_PERIPHCLK_ADC;
 clk.AdcClockSelection = RCC_ADCPCLK2_DIV6;
 HAL_RCCEx_PeriphCLKConfig(&clk);

 /* --- ② 使能外设时钟（不开时钟，后面写寄存器全无效） --- */
 __HAL_RCC_ADC1_CLK_ENABLE();
 __HAL_RCC_GPIOA_CLK_ENABLE(); /* PA5 属于 GPIOA */

 /* --- ③ PA5 配成模拟输入 ---
 * 必须是 GPIO_MODE_ANALOG，且不能挂上下拉：
 * 上/下拉电阻会与电位器分压，把你的测量结果改掉。 */
 GPIO_InitTypeDef gpio;
 gpio.Pin = GPIO_PIN_5;
 gpio.Mode = GPIO_MODE_ANALOG; /* CNF=01, MODE=00 */
 gpio.Pull = GPIO_NOPULL;
 gpio.Speed = GPIO_SPEED_FREQ_LOW; /* 模拟模式下此项无意义 */
 HAL_GPIO_Init(GPIOA, &gpio);

 /* --- ④ ADC 基本参数 --- */
 g_hadc1.Instance = ADC1;
 g_hadc1.Init.ScanConvMode = ADC_SCAN_DISABLE; /* 只测一个通道，不用扫描 */
 g_hadc1.Init.ContinuousConvMode = DISABLE; /* 每次手动启动一次转换 */
 g_hadc1.Init.DiscontinuousConvMode = DISABLE;
 g_hadc1.Init.ExternalTrigConv = ADC_SOFTWARE_START; /* 软件触发：调用 Start 就开始 */
 g_hadc1.Init.DataAlign = ADC_DATAALIGN_RIGHT;/* 结果右对齐，占低 12 位 */
 g_hadc1.Init.NbrOfConversion = 1; /* 序列里只有 1 个通道 */
 HAL_ADC_Init(&g_hadc1);

 /* --- ⑤ 指定通道：PA5 对应 ADC1 的通道 5 ---
 * 通道号和引脚号在这里刚好都是 5，但这是巧合，不要记成规律：
 * PA0~PA7 是 IN0~IN7，PB0/PB1 却是 IN8/IN9，必须查表。 */
 ADC_ChannelConfTypeDef ch;
 ch.Channel = ADC_CHANNEL_5; /* PA5 = ADC1_IN5 */
 ch.Rank = ADC_REGULAR_RANK_1;
 ch.SamplingTime = ADC_SAMPLE_TIME;
 HAL_ADC_ConfigChannel(&g_hadc1, &ch);

 /* --- ⑥ 校准 ---
 * 芯片内部有电容偏差，校准会把补偿值写进校准寄存器。
 * 不做这一步，读数会有几十个 LSB 的系统偏差。 */
 HAL_ADCEx_Calibration_Start(&g_hadc1);
}

/**
 * @brief 读一次 ADC 原始值（0~4095）
 * @note 三步：启动转换 -> 等转换完成 -> 取结果。
 * 这是"轮询"方式：CPU 在这里等，因为转换只要 5.67us，等得起。
 */
static uint16_t Meter_ReadRaw(void)
{
 HAL_ADC_Start(&g_hadc1); /* 软件触发，开始转换 */

 /* 等 EOC 标志置位。超时 10ms 远大于实际 5.67us，
 * 真超时说明 ADC 配置有问题，返回 0 并继续，不要卡死程序。 */
 if (HAL_ADC_PollForConversion(&g_hadc1, 10) != HAL_OK)
 {
 HAL_ADC_Stop(&g_hadc1);
 return 0;
 }

 uint16_t value = (uint16_t)HAL_ADC_GetValue(&g_hadc1); /* 0~4095 */
 HAL_ADC_Stop(&g_hadc1);
 return value;
}

/**
 * @brief 把一次采样结果打印成"电压 + 占空比 + 进度条"
 */
static void Meter_PrintOne(uint16_t raw)
{
 /* --- 数字换算：原始值 -> 电压、百分数 ---
 * 电压 = 原始值 / 4095 × 3.3V
 * 百分数同理。注意用浮点算，整数除法会把小数全丢掉。 */
 float voltage = ((float)raw / ADC_FULL_SCALE) * ADC_REF_VOLTAGE;
 float percentF = ((float)raw / ADC_FULL_SCALE) * 100.0f;

 /* --- 打印 --- */
 Serial1.print("ADC=");
 Print_Uint(raw);
 Serial1.print(" 电压=");
 Print_Fixed2(voltage);
 Serial1.print("V ");

 /* 百分数保留整数位，宽度 3 便于对齐（0~100 只占 1~3 位） */
 uint8_t percent = (uint8_t)(percentF + 0.5f); /* 四舍五入 */
 if (percent > 100U)
 {
 percent = 100U; /* 防浮点误差跳到 101 */
 }
 if (percent < 100U)
 {
 Serial1.print(" ");
 }
 if (percent < 10U)
 {
 Serial1.print(" ");
 }
 Print_Uint(percent);
 Serial1.print("% ");

 Print_Bar(percent);
 Serial1.println(); /* 换行结束这一行 */
}

/**
 * @brief 打印进度条，形如 [######--------------]
 * @param percent 0~100
 * @note 用 '#' 表示已填充、'-' 表示空白，左右加方括号。
 */
static void Print_Bar(uint8_t percent)
{
 /* 计算要填多少格。
 * 百分数 0~100 映射到 0~BAR_WIDTH 格，加 50 做四舍五入：
 * 例如 BAR_WIDTH=20 时，50% -> (50*20+50)/100 = 10 格，正好一半。 */
 uint8_t filled = (uint8_t)(((uint32_t)percent * BAR_WIDTH + 50U) / 100U);

 if (filled > BAR_WIDTH)
 {
 filled = BAR_WIDTH;
 }

 Serial1.print("[");
 for (uint8_t i = 0; i < BAR_WIDTH; i++)
 {
 /* 已填部分打 '#'，其余打 '-' */
 Serial1.print((i < filled) ? '#' : '-');
 }
 Serial1.print("]");
}

/**
 * @brief 打印保留 2 位小数的浮点数
 * @note 为什么不用 Serial1.print(float)？
 * 那会走 C 库的浮点格式化，占空间大，而且小数位数不可控。
 * 这里手动拆成"整数部分.两位小数"，只用到整数运算，
 * 既省 Flash 又能明确控制格式。
 */
static void Print_Fixed2(float value)
{
 if (value < 0.0f)
 {
 Serial1.print('-');
 value = -value;
 }

 /* 先整体放大 100 倍，再四舍五入取整，就把小数变成了整数 */
 uint32_t scaled = (uint32_t)(value * 100.0f + 0.5f);

 Print_Uint(scaled / 100U); /* 整数部分 */
 Serial1.print('.'); /* 小数点 */

 uint32_t frac = scaled % 100U; /* 小数部分，0~99 */
 if (frac < 10U)
 {
 Serial1.print('0'); /* 补前导零：0.05 不能打印成 0.5 */
 }
 Print_Uint(frac);
}

/**
 * @brief 打印无符号整数
 * @note 自己实现数字转字符，避开 printf/sprintf。
 * 本工程的 syscalls.c 里 _write() 是空实现，
 * 标准 printf 不会输出任何东西，所以不能用 printf 调试。
 */
static void Print_Uint(uint32_t value)
{
 char buf[11]; /* 32 位最大 4294967295，10 位 + 结束符 */
 uint8_t i = 10U;

 buf[i] = '\0';

 if (value == 0U)
 {
 buf[--i] = '0';
 }
 else
 {
 while (value > 0U && i > 0U)
 {
 buf[--i] = (char)('0' + (value % 10U)); /* 取最低位 */
 value /= 10U; /* 去掉最低位 */
 }
 }

 Serial1.print(&buf[i]);
} 

### 示例二 

 表6-6 一次提问应包含的五类信息 

 温度传感器不像DHT11那样直接返回温度值，而是像DS18B20一样返回模拟电压，通过ADC值计算出来的，不是直接读某个寄存器就有的数值。内部温度传感器通道在INT16， AI生成的计算公式不能直接套，他们用的都是典型值，每批次的板子有差异，当你感觉温度明显不对，那你就需要查表、验证公式参数值。 
 
 VDDA并不一定是供电电压，在其他项目中可能由硬件设计选择外部参考电压。但这里我们接的就是3.3V。 

#### 生成代码及注释（点击左边箭头展开或收起） 
 //====================== 宏定义 ======================//

/* ---------- 需要标定的三个参数 ---------- */
/* V25：25°C 时温度传感器输出的电压(mV)。
 *
 * 手册典型值是 1410mV，但【这颗芯片实测需要 1342mV】。
 * 反推过程（用你实测的 raw=1669 / VREFINT=1492 / 室温26°C）：
 *
 * VDDA = 1200 * 4095 / 1492 = 3293.6 mV
 * Vsense = 1669 * 3293.6 / 4095 = 1342.4 mV
 * V25 = Vsense + slope*(26-25) = 1342.4 + 4.2 = 1346.6 mV
 *
 * 为什么和手册差 60 多 mV？
 * 手册原文注明：Data is guaranteed by analysis on features,
 * and is NOT TESTED IN PRODUCTION（靠特性分析保证，不逐颗测试）。
 * 也就是说 V25 是"典型值"，不是每颗芯片的实测值。
 * 这正是"读出来的温度比现实高 12°C"的根本原因 —— 不是算错，
 * 而是用了一个属于"平均芯片"的参数去套这颗具体芯片。
 *
 * 换环境或换板子需重算：V25 = Vsense实测 + 4.2 × (室温 - 25) */
#define TEMP_V25_MV 1347L

/* AVG_SLOPE：温度每升高 1°C，传感器电压下降多少微伏(µV)。
 * 4.2mV/°C 取自 APM32F103 数据手册 5.3.12 节（范围 4.1~4.5）。
 * 注意：这是 APM32 的参数，不是 STM32 的 4.3mV/°C，不要混用。
 * 此参数只影响「温升幅度」的换算，不影响「电压→温度」的零点。 */
#define TEMP_AVG_SLOPE_UV 4200L

/* Vrefint：内部基准电压(mV)，用于反推真实 VDDA。
 * 它是不随供电波动变化的内部标尺，用它算 VDDA 比直接假设 3.3V 准得多。
 * 实测 VREFINT=1492 时反推 VDDA=3293mV，与 3.3V 供电吻合，
 * 说明 ADC 链路本身是可靠的 —— 误差不在这里。 */
#define VREFINT_TYP_MV 1200L

/* ---------- 固定参数 ---------- */
#define ADC_FULL_SCALE 4095L /* 12 位满量程 */
#define SMP_INTERNAL ADC_SAMPLETIME_239CYCLES_5 /* 内部通道必须 ≥17.1us */
#define AVG_TIMES 16 /* 每次读数平均次数 */
#define REFRESH_MS 500 /* 打印周期 */
#define PRINT_VDDA 1 /* 1=附带打印 VDDA，用于监视供电 */

//====================== 头文件 ======================//
#include <APM32F103xx.h>
#include <stdint.h>
#include <stdio.h>
#include "HardwareSerial.h"

//====================== 全局变量 ====================//
ADC_HandleTypeDef hadc1;

static uint16_t baseRawTemp = 0; /* 开机基线，用于算相对温升 */
static uint32_t baseVddaMv = 3300;

//====================== 函数声明 ====================//
static void ADC1_Init(void);
static uint16_t ReadChannel(uint32_t channel, uint8_t times);
static uint32_t ReadVddaMv(void);
static int32_t RawToTempX10(uint16_t raw, uint32_t vdda_mv);
static uint32_t RawToVsenseMv(uint16_t raw, uint32_t vdda_mv);
static void PrintCalibInfo(void);
static void PrintLive(void);

//====================== 主程序 ======================//
int main(void)
{
 APM32F103xx_init();
 Serial1.begin(115200);
 delay(300);

 ADC1_Init();
 PrintCalibInfo();

 /* 采基线：记录开机瞬间的温度传感器原始值与供电电压 */
 baseRawTemp = ReadChannel(ADC_CHANNEL_TEMPSENSOR, AVG_TIMES);
 baseVddaMv = ReadVddaMv();

 Serial1.println("---- Live (press finger on chip: dT must rise) ----");

 while (1) {
 PrintLive();
 delay(REFRESH_MS);
 }
 return 1;
}

//====================== 函数实现 ====================//

extern "C" void HAL_ADC_MspInit(ADC_HandleTypeDef *hadc)
{
 if (hadc->Instance == ADC1) {
 RCC_PeriphCLKInitTypeDef clk = {0};
 clk.PeriphClockSelection = RCC_PERIPHCLK_ADC;
 clk.AdcClockSelection = RCC_ADCPCLK2_DIV6; /* 72MHz/6 = 12MHz，上限 14MHz */
 HAL_RCCEx_PeriphCLKConfig(&clk);

 __HAL_RCC_ADC1_CLK_ENABLE();
 /* 内部通道无 GPIO，无需配置引脚 */
 }
}

/* 顺序关键：HAL_ADC_Init 内部会清 TSVREFE，必须先 Init 再 ConfigChannel */
static void ADC1_Init(void)
{
 hadc1.Instance = ADC1; /* 内部通道只有 ADC1 能访问 */
 hadc1.Init.ScanConvMode = ADC_SCAN_DISABLE;
 hadc1.Init.ContinuousConvMode = DISABLE;
 hadc1.Init.DiscontinuousConvMode = DISABLE;
 hadc1.Init.ExternalTrigConv = ADC_SOFTWARE_START;
 hadc1.Init.DataAlign = ADC_DATAALIGN_RIGHT;
 hadc1.Init.NbrOfConversion = 1;
 HAL_ADC_Init(&hadc1);

 HAL_ADCEx_Calibration_Start(&hadc1); /* 校准一次即可，切通道不用重做 */
}

static uint16_t ReadChannel(uint32_t channel, uint8_t times)
{
 ADC_ChannelConfTypeDef ch = {0};
 uint32_t sum = 0;
 uint8_t i;

 ch.Channel = channel;
 ch.Rank = ADC_REGULAR_RANK_1;
 ch.SamplingTime = SMP_INTERNAL; /* 内部通道固定用最长采样时间 */

 if (HAL_ADC_ConfigChannel(&hadc1, &ch) != HAL_OK) {
 return 0;
 }

 if (times == 0) times = 1;
 for (i = 0; i < times; i++) {
 HAL_ADC_Start(&hadc1);
 if (HAL_ADC_PollForConversion(&hadc1, 10) == HAL_OK) {
 sum += HAL_ADC_GetValue(&hadc1);
 }
 HAL_ADC_Stop(&hadc1);
 }
 return (uint16_t)(sum / times);
}

/* 用 Vrefint 反推真实 VDDA：Vrefint 不受供电波动影响，相当于内部标尺 */
static uint32_t ReadVddaMv(void)
{
 uint16_t rawVref = ReadChannel(ADC_CHANNEL_VREFINT, AVG_TIMES);

 if (rawVref == 0) return 3300;
 return (uint32_t)(VREFINT_TYP_MV * ADC_FULL_SCALE / (int32_t)rawVref);
}

/* 原始值 → 传感器电压(mV) */
static uint32_t RawToVsenseMv(uint16_t raw, uint32_t vdda_mv)
{
 return (uint32_t)((uint32_t)raw * vdda_mv / ADC_FULL_SCALE);
}

/* 电压 → 温度×10，全程整数，避免浮点开销 */
static int32_t RawToTempX10(uint16_t raw, uint32_t vdda_mv)
{
 int32_t vsense_mv = (int32_t)RawToVsenseMv(raw, vdda_mv);

 return (int32_t)(((TEMP_V25_MV - vsense_mv) * 10000L) / TEMP_AVG_SLOPE_UV) + 250L;
}

static void PrintCalibInfo(void)
{
 char line[100];

 Serial1.println("");
 Serial1.println("===== ADC Internal Temp Sensor =====");
 snprintf(line, sizeof(line), " V25 = %ld mV (calibrated)", (long)TEMP_V25_MV);
 Serial1.println(line);
 snprintf(line, sizeof(line), " slope = %ld uV/C", (long)TEMP_AVG_SLOPE_UV);
 Serial1.println(line);
 snprintf(line, sizeof(line), " Vref = %ld mV, SMP = 239.5cyc", (long)VREFINT_TYP_MV);
 Serial1.println(line);
 Serial1.println("====================================");
}

static void PrintLive(void)
{
 char line[120];
 uint16_t rawTemp;
 uint32_t vdda_mv;
 uint32_t vsense_mv;
 int32_t temp_x10;
 int32_t base_temp_x10;
 int32_t delta_x10;
 int32_t abs_delta;

 rawTemp = ReadChannel(ADC_CHANNEL_TEMPSENSOR, AVG_TIMES);
 vdda_mv = ReadVddaMv();
 vsense_mv = RawToVsenseMv(rawTemp, vdda_mv);
 temp_x10 = RawToTempX10(rawTemp, vdda_mv);

 base_temp_x10 = RawToTempX10(baseRawTemp, baseVddaMv);
 delta_x10 = temp_x10 - base_temp_x10;
 abs_delta = (delta_x10 < 0) ? -delta_x10 : delta_x10;

#if PRINT_VDDA
 snprintf(line, sizeof(line),
 "raw=%4u Vs=%4lumV T=%ld.%ldC dT=%+ld.%ldC VDDA=%4lumV",
 (unsigned)rawTemp, (unsigned long)vsense_mv,
 (long)(temp_x10 / 10),
 (long)((temp_x10 < 0 ? -temp_x10 : temp_x10) % 10),
 (long)(delta_x10 / 10), (long)(abs_delta % 10),
 (unsigned long)vdda_mv);
#else
 snprintf(line, sizeof(line),
 "raw=%4u Vs=%4lumV T=%ld.%ldC dT=%+ld.%ldC",
 (unsigned)rawTemp, (unsigned long)vsense_mv,
 (long)(temp_x10 / 10),
 (long)((temp_x10 < 0 ? -temp_x10 : temp_x10) % 10),
 (long)(delta_x10 / 10), (long)(abs_delta % 10));
#endif

 Serial1.println(line);
} 
 每次ai生成的代码不同，有什么不懂的直接向它提问即可。如果没有什么灵感，也可以直接问ai。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第5章 串口通信 
 下一篇 第7章 DAC
