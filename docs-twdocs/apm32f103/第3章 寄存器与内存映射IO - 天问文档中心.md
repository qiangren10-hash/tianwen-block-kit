# 第3章 寄存器与内存映射IO - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F05-%E7%AC%AC3%E7%AB%A0-%E5%AF%84%E5%AD%98%E5%99%A8%E4%B8%8E%E5%86%85%E5%AD%98%E6%98%A0%E5%B0%84IO

文档 

# 第3章 寄存器与内存映射IO

 更新于 2026-12-11 · 文档路径 apm32f103/05-APM32F103编程手册/05-第3章-寄存器与内存映射IO

## 本章导学 
 上一单元我们处理的是普通变量：数据存放在内存里，读写它们只是改变软件世界的内容。单片机真正要控制的是芯片内部与外部的硬件——让引脚输出高电平、读取按键是否被按下、判断串口是否收到字节。硬件并不"自带变量"，它把这些控制点暴露成一串串有固定地址的存储单元，称为寄存器。本章回答三个问题：寄存器到底是什么、程序为什么能像读写内存一样读写它、以及怎样在 APM32F103 的头文件里把一串地址变成可操作的 GPIOA、RCM 这样的对象。 
 本章的所有地址、寄存器名称和位定义都取自极海APM32F10x_SDK 的器件头文件 apm32f103xe.h 与主头文件apm32f10x.h；示例代码以点亮一颗LED 和读取一个输入引脚为例。学完本章后你能看懂寄存器与IO映射之间的关系、能用寄存器完成"开时钟—配模式—读写数据"的完整流程，并理解库函数与直接操作寄存器之间的层次关系。 

### 一、存储器映射与4GB 地址空间 
 存储器映射地址总共是4GB 地址，分配的地址包括内核（包括内核外设）、片上 Flash（包括主存储区、系统存储区、选项字节）、片上 SRAM、EMMC、总线外设（包括 AHB、APB 外设）。各类地址的具体信息参考对应型号的数据手册。 

### 二、嵌入式SRAM 与位段 
 内置静态SRAM 可以以字节、半字（16 位）或全字（32 位）访问，起始地址为 0x2000 0000。Cortex-M3 存储器映射有两个位段（bit-band）区，把别名存储器区中的每个字映射到位段存储器的一个位。外设寄存器和 SRAM 都被映射到位段区，允许执行单一的位段写/读操作。映射公式为：bit_word_addr = bit_band_base + (byte_offset×32) + (bit_number×4)。 

### 三、系统架构：四驱动+ 四被动 
 主系统由四个驱动单元和四个被动单元构成。驱动单元是连接Cortex ® -M3 内核的 DCode 总线（D-bus）、系统总线（S-bus）以及 DMA1、DMA2；被动单元是内部 SRAM、内部闪存存储器、EMMC 和 AHB 到 APB 的桥（AHB/APBx），其中 AHB/APBx 连接所有 APB 设备。它们通过多级 AHB 总线架构相互连接。 

### 四、GPIO 外设与寄存器地址映射 
 GPIO 端口通过 32 位的配置寄存器（GPIOx_CFGLOW / GPIOx_CFGHIG）和两个32 位的数据寄存器（GPIOx_IDATA / GPIOx_ODATA）配置输入、输出与复用功能，并可作为外部中断/唤醒线、支持锁定 IO 配置。GPIO 各寄存器的偏移地址：CFGLOW=0x00、CFGHIG=0x04、IDATA=0x08、ODATA=0x0C、BSC=0x10、BC=0x14、LOCK=0x18。 

### 五、GPIO 七个寄存器接口 
 表3-1 GPIO 七个寄存器接口一览 
 寄存器 
 偏移 
 作用 
 关键位 
 
 GPIOx_CFGLOW 
 0x00 
 端口配置低 8 位（引脚 0~7） 
 MODEy[1:0]、CFGy[1:0] 
 
 GPIOx_CFGHIG 
 0x04 
 端口配置高 8 位（引脚 8~15） 
 MODEy[1:0]、CFGy[1:0] 
 
 GPIOx_IDATA 
 0x08 
 端口输入数据（只读） 
 IDATAy[15:0] 
 
 GPIOx_ODATA 
 0x0C 
 端口输出数据（读写） 
 ODATAy[15:0] 
 
 GPIOx_BSC 
 0x10 
 位设置 /清除（只写） 
 BSy 置 1 / BCy 清 0 
 
 GPIOx_BC 
 0x14 
 位清除（只写） 
 BCy[15:0] 
 
 GPIOx_LOCK 
 0x18 
 端口配置锁定 
 LOCKy[15:0]、LOCKKEY 

### 六、C 语言访问寄存器 
 外设寄存器位于存储器映射的固定地址上，可用C 语言指针按地址读写；也可以把地址定义成宏、用结构体对齐寄存器列表，再用结构体指针访问。三种写法的完整代码见 3.6.5 节的代码，它们与寄存器落点的对应关系见 3.7 节。 

### 七、寄存器位操作要点 
 只修改寄存器的某几位、其余位保持不变，需要借助按位与、按位或、异或等位操作：某位清零用&= ~(1<<n)，连续位清零用&= ~(mask<<n)，某几位赋值用|= (val<<n)，某位取反用^= (1<<n)。对应代码见3.11 节的代码。 

## 3.1 寄存器 
 本节先建立寄存器的基本概念，再说明它与普通变量的差别、它的地址由什么组成、以及读和写在硬件上为何不是一回事。 

### 3.1.1 寄存器是硬件暴露出来的控制开关 
 一个普通变量在内存中占据若干字节，读写它由CPU 和存储器完成，断电即消失。寄存器则不同：它是芯片内部一段特殊硬件电路的"对外接口"，每一个寄存器背后都连着一组触发器、锁存器或状态机。你往某个地址写一个 1，可能真的让一根引脚输出高电平；你从某个地址读出一个 0，可能意味着某个外设此刻没有准备好。可以把寄存器理解成"位置被硬件预先确定、含义由硬件规定的特殊变量"。 
 以GPIO（通用输入输出）为例：控制 A 端口第 0 脚输出电平，靠的就是端口里的"输出数据寄存器 ODATA"（STM32 系列中对应 ODR）。ODATA 的第 0 位为 1，对应引脚输出高电平；为 0，输出低电平。位与引脚、寄存器与外设之间的对应关系，全部写在芯片手册和固件库头文件里，由硬件设计决定，不是程序员可以随意安排的。 

### 3.1.2 地址、位与读写属性 
 每个寄存器都有一个固定的32 位宽地址，例如 GPIOA 端口基地址是 0x4001 0800，它的ODATA 寄存器就位于基地址偏移 0x0C 处，即 0x4001 080C。寄存器内部由若干位（bit）组成，每一位或每几位组合表示一个独立的控制含义。读寄存器和写寄存器是两个动作，固件库用 CMSIS 提供的三个宏来标注寄存器的访问权限： 
 #define __I volatile const /* 只读：只能读取，写入无效 */
#define __O volatile /* 只写：只能写入，读回无意义 */
#define __IO volatile /* 读写：既可读也可写 */

/* 极海 SDK 的 apm32f10x.h 另有一组等价名字，含义完全相同：
 __IM 等于 __I，__OM 等于 __O，__IOM 等于 __IO */ 
 只读寄存器（如输入数据寄存器IDATA、各类状态寄存器）反映的是硬件当前状态，程序只能看不能改；只写寄存器（如 BSC、BC 这类触发寄存器）写下去会启动某个动作，读回无意义；读写寄存器则两者皆可。头文件里 GPIO_T 的成员正是按这三种属性分别修饰的：CFGLOW、CFGHIG、ODATA、LOCK 用__IOM，IDATA 用__IM，BSC 与BC 用__OM——与手册标注的读写属性一一对应 

### 3.1.3 复位值与"写1置位、写1清零" 
 寄存器在上电复位后都有一个确定的初始值，称为复位值，芯片手册每个寄存器都会标注。复位值决定了外设的默认状态，例如所有GPIO 时钟默认是关闭的、引脚默认是浮空输入。 
 GPIO 提供了一组便于安全操作的寄存器：位设置/清除寄存器 BSC 和位清除寄存器 BC。写 BSC 的低 16 位中某一位为 1，会把 ODATA 对应位置 1（引脚置高）；写 BSC 的高 16 位中某一位为 1，会把 ODATA 对应位清 0（引脚拉低）。BC 寄存器则只做清零。这种"写 1 才有效、其余位不受影响"的设计，让你不必先读回、再修改、再写回，就能精准改变一个位，避免了"读-改-写"过程中的竞态问题。 

## 3.2 内存映射 I/O 与地址空间 
 本节先说明外设为什么能像内存一样被读写，再给出APM32F103 的地址分区、SRAM 的位置以及位段机制——它们是后面所有寄存器操作的地基。 

### 3.2.1 统一编址：外设像内存一样被访问 
 早期一些CPU 为外设单独设置一套"端口地址"，用专门的 IN/OUT 指令访问。ARM Cortex-M 则采用"内存映射 I/O"（Memory-Mapped I/O）：把外设寄存器也纳入统一的 32 位地址空间，与 Flash、SRAM 用同一套编址、同一条读写指令（LDR/STR）来访问。这带来一个巨大的便利——你可以用操作内存的同一套指针语法去操作硬件，C 语言的指针和结构体因此能直接表达寄存器操作。 

### 3.2.2 APM32F103 的地址空间 
 存储器映射地址总共是4GB 地址，分配的地址包括内核（包括内核外设）、片上 Flash（包括主存储区、系统存储区、选项字节）、片上 SRAM、EMMC、总线外设（包括 AHB、APB 外设），各类地址具体信息请参考对应型号的数据手册。固件库头文件用一组宏把其中常用的几段划分开来，从低到高依次是 Flash、SRAM，再到外设区，外设区又按总线分成 APB1、APB2、AHB 三段： 
 表3-2 APM32F103 主要地址分区 
 起始地址 
 区域 
 内容与典型外设 
 
 0x0800 0000 
 Flash 
 存放程序代码与常量（只读存储器） 
 
 0x2000 0000 
 SRAM 
 变量、数组、函数栈等运行时数据 
 
 0x4000 0000 
 APB1 外设 
 USART2/3、SPI2、I2C1/2、TMR2/3/4 等低速外设 
 
 0x4001 0000 
 APB2 外设 
 GPIOA/B、USART1、SPI1、TMR1、ADC1、AFIO 等高速外设 
 
 0x4002 0000 
 AHB 外设 
 RCM、DMA1、FMC（闪存接口） 
 
 GPIOA 位于 APB2 段，头文件中的地址计算链条如下： 
 #define PERIPH_BASE 0x40000000UL
#define APB2PERIPH_BASE (PERIPH_BASE + 0x00010000UL) /* 0x4001 0000 */
#define GPIOA_BASE (APB2PERIPH_BASE + 0x0800UL) /* 0x4001 0800 */ 

### 3.2.3 嵌入式 SRAM 
 内置静态SRAM。它可以以字节、半字（16 位）或全字（32 位）访问。SRAM 的起始地址是 0x2000 0000。 

### 3.2.4 位段 
 Arm Cortex-M3 存储器映射有两个位段（bit-band）区，它将每个在别名存储器区中的字映射到位段存储器的一个位。在别名存储区写入一个字，会有对位段区的目标执行读-改-写操作的相同效果。外设寄存器和 SRAM 都被映射到一个位段区里，允许执行单一的位段的写和读操作。 
 映射公式 ：bit_word_addr = bit_band_base + (byte_offset×32) + (bit_number×4)。详细信息请参考《Arm-Cortex-M3 技术参考手册》。 

## 3.3 系统架构与总线 
 本节给出系统架构框图和内部各总线的功能说明，帮助理解内核、存储器与外设之间的连接关系。 

### 3.3.1 系统架构框图 
 主系统主要由四个驱动单元和四个被动单元构成。四个驱动单元分别是连接Arm ® Cortex ® -M3 内核的 DCode 总线（D-bus）、系统总线（S-bus）、通用 DMA1 和 DMA2。四个被动单元分别是内部 SRAM、内部闪存存储器、EMMC 和 AHB 到 APB 的桥（AHB/APBx），其中，AHB/APBx 连接所有的 APB 设备。这些都是通过一个多级的 AHB 总线构架相互连接的，如下图所示。 

### 3.3.2 总线名称 
 芯片内部各总线单元的作用如下表所述。 
 表3-3 总线名称与作用 
 名称 
 说明 
 
 ICode Bus 
 连接Arm Cortex -M3 内核的指令总线与闪存指令接口，用于预取指令。 
 
 DCode Bus 
 连接Arm Cortex -M3 内核的 DCode 总线与闪存存储器的数据接口，用于加载常量和访问调试。 
 
 系统总线 
 连接Arm Cortex -M3 内核的系统总线（外设总线）与总线矩阵。 
 
 DMA 总线 
 连接 DMA 的 AHB 主控接口与总线矩阵。 
 
 总线矩阵 
 协调内核和 DMA 的访问；协调 CPU 的 DCode 和 DMA 到 SRAM、Flash 和外设的访问。AHB 外设通过总线矩阵与系统总线相连，允许 DMA 访问。 
 
 AHB/APB 桥 
 两个桥在 AHB 和两个 APB 总线间提供同步连接。APB1、APB2 的最高操作速度不同。当对 APB 寄存器进行非 32 位访问时，访问会被自动转换成 32 位。 

## 3.4 GPIO 外设 
 本节介绍GPIO 外设的主要特征与引脚内部结构，为下一节的寄存器接口说明作铺垫。 

### 3.4.1 主要特征 
 GPIO 端口可以通过 32 位的配置寄存器（GPIOx_CFGLOW / GPIOx_CFGHIG）和两个32 位的数据寄存器（GPIOx_IDATA / GPIOx_ODATA）配置以下功能： 
 输入模式：模拟输入、浮空输入、上拉输入、下拉输入 
 输出模式：推挽输出、开漏输出、可配置最大输出速率 
 复用模式：推挽复用功能、开漏复用功能 
 GPIO 都可以作为外部中断/唤醒线 
 支持锁定I/O 配置功能 

### 3.4.2 结构框图 
 下图为一个GPIO 引脚的结构框图，包含输出控制、P-MOS/N-MOS、TTL 施密特触发器、输入/输出数据寄存器以及复用功能通路。 

## 3.5 GPIO 寄存器接口 
 必须以字（32 位）的方式操作这些外设寄存器。 

### 3.5.1 寄存器地址映射 
 GPIO 外设各寄存器在同一基地址上按偏移地址排列，具体如下表 

### 3.5.2 端口配置低 8 位寄存器（GPIOx_CFGLOW） 
 偏移地址：0x00；复位值：0x4444 4444。MODEy[1:0] 配置端口 x 的模式（y=0…7），CFGy[1:0] 配置端口 x 的功能（y=0…7），各位含义见下表。 

### 3.5.3 端口配置高 8 位寄存器（GPIOx_CFGHIG） 
 偏移地址：0x04；复位值：0x4444 4444。结构与 CFGLOW 相同，但对应引脚 y=8…15。 

### 3.5.4 端口输入数据寄存器（GPIOx_IDATA） 
 偏移地址：0x08；复位值：0x0000 XXXX。低 16 位 IDATAy 为只读，存储对应 I/O 端口的输入值。 

### 3.5.5 端口输出数据寄存器（GPIOx_ODATA） 
 偏移地址：0x0C；复位值：0x0000 0000。低 16 位 ODATAy 可读可写，只能以字的形式操作。 

### 3.5.6 端口位设置/清除寄存器（GPIOx_BSC） 
 偏移地址：0x10；复位值：0x0000 0000。低 16 位 BSy 用于置位、高 16 位 BCy 用于清除，均只写。若同时设置 BSy 与 BCy 的对应位，BSy 起作用。 

### 3.5.7 端口位清除寄存器（GPIOx_BC） 
 偏移地址：0x14；复位值：0x0000 0000。低 16 位 BCy 用于清除对应 ODATAy 位，只写。 

### 3.5.8 端口配置锁定寄存器（GPIOx_LOCK） 
 偏移地址：0x18；复位值：0x0000 0000。LOCKy 决定端口配置是否锁定，LOCKKEY 为锁键值，需要通过指定的写入序列（写 1、写 0、写 1、读 0、读 1）才能激活锁定。锁定后到下一次系统复位前不能再修改端口配置。 

## 3.6 寄存器头文件定义 
 手册给出的是寄存器名与偏移地址，头文件要把它变成C 语言里可以直接读写的东西。这一步分四个动作：先定义基地址宏，再用结构体描述寄存器的排列，然后把地址转成结构体指针，最后为各个位和可选参数起名字。 

### 3.6.1 基地址宏：从一个数字开始 
 如3.2.2 所示，固件库先把每个外设的起始地址定义成宏。GPIOA_BASE 是一个纯粹的地址数字，本身还不能直接读写，需要下一步把它"变成"一个寄存器集合。同样地，时钟外设 RCM 挂在 AHB 段，AHBPERIPH_BASE 是PERIPH_BASE + 0x0002 0000 即0x4002 0000，RCM_BASE 再加偏移0x1000 得到 0x4002 1000。 

### 3.6.2 寄存器结构体：按偏移排布 
 一个外设往往有多个寄存器，它们按固定偏移连续排列。固件库用结构体把这种排布如实描述出来，结构体成员的顺序与芯片手册里的偏移一一对应： 
 typedef struct
{
 __IOM uint32_t CFGLOW; /* 0x00 端口配置低 8 位寄存器 (Pin0-7) */
 __IOM uint32_t CFGHIG; /* 0x04 端口配置高 8 位寄存器 (Pin8-15) */
 __IM uint32_t IDATA; /* 0x08 端口输入数据寄存器（只读） */
 __IOM uint32_t ODATA; /* 0x0C 端口输出数据寄存器 */
 __OM uint32_t BSC; /* 0x10 端口位设置/清除寄存器（只写） */
 __OM uint32_t BC; /* 0x14 端口位清除寄存器（只写） */
 __IOM uint32_t LOCK; /* 0x18 端口配置锁定寄存器 */
} GPIO_T; 
 代码 3-3 GPIO_T 结构体（按手册偏移排布） 
 手册"GPIO 章节"会先给出一张外设寄存器汇总表，列出每个 GPIO 端口的寄存器名称与偏移地址；把它与上面的结构体逐行对照，就能确认结构体的成员顺序与芯片完全吻合（见 3.5.1 的图3-3）。 
 表3-4 GPIO_T 成员、手册寄存器名与对应名 
 偏移 
 结构体成员 
 手册寄存器名 
 STM32 对应名 
 作用 
 
 0x00 
 CFGLOW 
 GPIOx_CFGLOW 
 CRL 
 配置 Pin0～Pin7 的输入/输出模式与速度 
 
 0x04 
 CFGHIG 
 GPIOx_CFGHIG 
 CRH 
 配置 Pin8～Pin15 的输入/输出模式与速度 
 
 0x08 
 IDATA 
 GPIOx_IDATA 
 IDR 
 读取引脚当前电平（只读） 
 
 0x0C 
 ODATA 
 GPIOx_ODATA 
 ODR 
 读 /写引脚输出电平 
 
 0x10 
 BSC 
 GPIOx_BSC 
 BSRR 
 低 16 位写 1 置位、高 16 位写 1 清零（只写） 
 
 0x14 
 BC 
 GPIOx_BC 
 BRR 
 低 16 位写 1 清零（只写） 
 
 0x18 
 LOCK 
 GPIOx_LOCK 
 LCKR 
 端口配置锁定寄存器 
 
 表中第三、第四列是同一个寄存器、同一个偏移地址的两套叫法：左边是Geehy 手册与极海 SDK 使用的官方名，右边是 STM32 系列沿用多年、在大量例程与教程中出现的名字。读 STM32 的资料时按右列对照，写 APM32 的代码时用左列，两者不要混用。 

### 3.6.3 把地址变成对象：类型转换宏 
 有了"地址"和"结构体类型"，把它们接起来的只是一次指针类型转换：把 GPIOA_BASE 这个整数强制当作GPIO_T 结构体的地址，再解引用，于是GPIOA->ODATA 就等价于"往地址 0x4001 080C 读写一个 32 位寄存器"。这就是内存映射 I/O 在 C 语言里的全部魔法。 
 #define GPIOA ((GPIO_T *)GPIOA_BASE) /* 0x4001 0800 */
#define GPIOB ((GPIO_T *)GPIOB_BASE) /* 0x4001 0C00 */ 

### 3.6.4 位定义：把含义编码成掩码 
 外设的开关、模式往往藏在某个寄存器的某一位里。头文件用两种方式给这些位"起名字"，让你用可读的名字代替裸数字：一是位域联合体，GPIO_T 里每个寄存器都有一个同名的_B 结构体，把32 位拆成可按名字访问的位域；二是枚举，时钟使能这类"选择外设"的参数用枚举表示，枚举值本身就是对应的位掩码。 
 /* 一、位域联合体：CFGLOW_B 把 32 位拆成 MODE0/CFG0 … MODE7/CFG7 */
GPIOB->CFGLOW_B.MODE5 = 2; /* MODE5[1:0] = 10 → 输出模式、最大 2MHz */
GPIOB->CFGLOW_B.CFG5 = 0; /* CFG5[1:0] = 00 → 通用推挽输出 */

/* 二、枚举：RCM_APB2_PERIPH_GPIOB 在 apm32f10x_rcm.h 中定义为 BIT3，
 即 APB2CLKEN 的 PBEN 位，作为参数传给库函数 */
RCM_EnableAPB2PeriphClock(RCM_APB2_PERIPH_GPIOB); 

### 3.6.5 三种访问写法的完整代码 
 外设寄存器位于存储器映射的固定地址上，可以用C 语言指针按绝对地址读写，也可以把地址定义成宏、或用结构体对齐寄存器列表后以结构体指针访问。三段代码均以 GPIOB 端口为例：GPIOB 基地址为 0x4001 0C00，即外设基地址0x4000 0000 加 APB2 偏移 0x0001 0000、再加 GPIOB 在 APB2 上的偏移 0x0C00，与 SDK 头文件中的 GPIOB_BASE 定义一致。 
 代码 通过绝对地址访问寄存器 
 #include <stdint.h>

/* GPIOB 基地址 = 0x4001 0000 + 0x0C00 = 0x4001 0C00
 寄存器地址 = 基地址 + 偏移：
 CFGLOW 0x00、IDATA 0x08、ODATA 0x0C */

void GPIO_PB0_Init_Abs(void)
{
 /* 配置 PB0：先清低 4 位，再写 MODE0=10、CFG0=00
 MODE0=10 为输出模式、最大 2MHz；CFG0=00 为通用推挽输出 */
 *(volatile uint32_t *)0x40010C00UL &= ~0x0FUL;
 *(volatile uint32_t *)0x40010C00UL |= 0x02UL;

 /* 让 PB0 输出高电平：ODATA 的 bit0 置 1 */
 *(volatile uint32_t *)0x40010C0CUL |= 0x01UL;
}

uint8_t GPIO_PB0_Read_Abs(void)
{
 /* 读 IDATA 的 bit0，得到 PB0 的输入电平，返回 0 或 1 */
 return (uint8_t)(*(volatile uint32_t *)0x40010C08UL & 0x01UL);
} 
 代码 通过寄存器地址宏访问寄存器 
 #include <stdint.h>

/* 基地址定义核准自 SDK 头文件 apm32f103xe.h：
 GPIOB_BASE = APB2PERIPH_BASE + 0x0C00 = 0x4001 0C00 */
#define PERIPH_BASE 0x40000000UL
#define APB2PERIPH_BASE (PERIPH_BASE + 0x00010000UL)
#define GPIOB_BASE (APB2PERIPH_BASE + 0x00000C00UL)

/* 把“基地址 + 偏移”定义成左值宏，可像变量一样读写 */
#define GPIOB_CFGLOW (*(volatile uint32_t *) \
 (GPIOB_BASE + 0x00UL))
#define GPIOB_CFGHIG (*(volatile uint32_t *) \
 (GPIOB_BASE + 0x04UL))
#define GPIOB_IDATA (*(volatile uint32_t *) \
 (GPIOB_BASE + 0x08UL))
#define GPIOB_ODATA (*(volatile uint32_t *) \
 (GPIOB_BASE + 0x0CUL))
#define GPIOB_BSC (*(volatile uint32_t *) \
 (GPIOB_BASE + 0x10UL))

void GPIO_PB0_Init_Macro(void)
{
 /* PB0 通用推挽输出、最大 2MHz */
 GPIOB_CFGLOW = (GPIOB_CFGLOW & ~0x0FUL) | 0x02UL;

 /* PB0 输出高电平 */
 GPIOB_ODATA |= 0x01UL;

 /* 注意：BSC 为只写寄存器，读回的是复位值，
 不能对它使用 |=、&= 这类读-改-写操作 */
} 
 代码 通过结构体指针访问寄存器 
 #include <stdint.h>

/* 成员顺序必须与手册的偏移顺序一致，每个成员 32 位，共 28 字节 */
typedef struct
{
 volatile uint32_t CFGLOW; /* 偏移 0x00：端口配置低 8 位 */
 volatile uint32_t CFGHIG; /* 偏移 0x04：端口配置高 8 位 */
 volatile uint32_t IDATA; /* 偏移 0x08：端口输入数据 */
 volatile uint32_t ODATA; /* 偏移 0x0C：端口输出数据 */
 volatile uint32_t BSC; /* 偏移 0x10：端口位设置/清除 */
 volatile uint32_t BC; /* 偏移 0x14：端口位清除 */
 volatile uint32_t LOCK; /* 偏移 0x18：端口配置锁定 */
} GPIO_T;

#define PERIPH_BASE 0x40000000UL
#define APB2PERIPH_BASE (PERIPH_BASE + 0x00010000UL)
#define GPIOA_BASE (APB2PERIPH_BASE + 0x00000800UL)
#define GPIOB_BASE (APB2PERIPH_BASE + 0x00000C00UL)

#define GPIOA ((GPIO_T *)GPIOA_BASE)
#define GPIOB ((GPIO_T *)GPIOB_BASE)

void GPIO_PB0_Init_Struct(void)
{
 GPIOB->CFGLOW = (GPIOB->CFGLOW & ~0x0FUL) | 0x02UL;
 GPIOB->ODATA |= 0x01UL;
} 
 SDK 中的 GPIO_T 还为每个寄存器提供了位域联合体（如CFGLOW_B 中的MODE0、CFG0），用于按位访问；上述结构体只保留 32 位寄存器本体，地址布局与手册完全一致。若工程中已包含 apm32f10x.h，应直接使用其中的GPIO_T、GPIOA、GPIOB 等定义，不要重复定义。 

## 3.7 地址、寄存器与函数接口的完整对应 
 前面几节都在讲"寄存器长什么样"，这一节把四层关系串起来：手册里叫 GPIOx_ODATA 的东西，在地址空间里占哪个字节，在C 语言里用什么标识符表示，最终又是哪个函数接口在操作它。把这四层对上号，读库函数源码时才不会觉得它"凭空冒出来"。 

### 3.7.1 从 4GB 空间到寄存器：地址的三级偏移 
 外设寄存器的绝对地址不是手册直接给出的，而是一层层加偏移算出来的：先在4GB 空间里定位总线外设区（0x4000 0000 起），加上 APB2 总线的偏移 0x0001 0000 得到 APB2PERIPH_BASE，再加上GPIOB 在 APB2 上的偏移 0x0000 0C00 得到 GPIOB_BASE，最后加寄存器自身的偏移（图3-3 给出的 0x00~0x18）才落到具体寄存器。手册只负责最后一层，前面三层要按总线归属推算，SDK 头文件 apm32f103xe.h 里已经把它们写成了宏。 

### 3.7.2 同一操作的四种写法与寄存器落点 
 以"让 PB5 输出高电平"为例，绝对地址、地址宏、结构体指针三种写法最终都落在同一个地址 0x4001 0C0C 上，对这个32 位寄存器做读-改-写；而库函数 GPIO_SetBit() 走的是另一条路——它的函数体只有一句 port->BSC = pin;，写的是BSC 寄存器（0x4001 0C10）的 BS5 位，由硬件去改 ODATA，因此不需要读-改-写，也不可能误改其它引脚。 
 
 四种写法的效果完全等价。寄存器写法直观、能看清硬件动作，适合教学与调试；库函数写法可读性好，换型号时不用改地址，适合工程代码。 

### 3.7.3 寄存器与函数接口对照表 
 下表把GPIOB 的七个寄存器、它们的绝对地址、SDK 中的 C 标识符以及操作它们的库函数接口列在一起，对应关系已按 SDK 源码 apm32f10x_gpio.c 逐个核对。 
 表3-5 GPIOB 寄存器、地址与库函数接口对照 
 寄存器 
 偏移 
 绝对地址（ GPIOB） 
 SDK 中的 C 标识符 
 操作它的库函数接口 
 
 GPIOx_CFGLOW 
 0x00 
 0x4001 0C00 
 GPIOB->CFGLOW 
 GPIO_Config() 读-改-写 
 
 GPIOx_CFGHIG 
 0x04 
 0x4001 0C04 
 GPIOB->CFGHIG 
 GPIO_Config() 读-改-写 
 
 GPIOx_IDATA 
 0x08 
 0x4001 0C08 
 GPIOB->IDATA 
 GPIO_ReadInputBit() 只读 
 
 GPIOx_ODATA 
 0x0C 
 0x4001 0C0C 
 GPIOB->ODATA 
 GPIO_ReadOutputBit() 只读 
 
 GPIOx_BSC 
 0x10 
 0x4001 0C10 
 GPIOB->BSC 
 GPIO_SetBit()、GPIO_WriteBitValue() 只写 
 
 GPIOx_BC 
 0x14 
 0x4001 0C14 
 GPIOB->BC 
 GPIO_ResetBit()、GPIO_WriteBitValue() 只写 
 
 GPIOx_LOCK 
 0x18 
 0x4001 0C18 
 GPIOB->LOCK 
 GPIO_ConfigPinLock() 按指定序列写 
 
 "只写"的寄存器读回的是复位值，所以库函数里对 BSC、BC 只有赋值语句，看不到 |=；GPIO_ConfigPinLock() 则连续写LOCK 三次（写 1、写 0、写 1）再读两次，对应手册规定的锁定序列。 

### 3.7.4 函数参数如何落到寄存器位 
 再看一层：库函数的参数最终变成寄存器里的哪几位。GPIO_Config(GPIOB, &cfg) 的函数体先取mode = cfg->mode & 0x0f，若cfg->mode 的最高位为1（输出类模式）再把 cfg->speed 或进去，最后把这个4 位值写进 CFGLOW 或 CFGHIG 中对应引脚的位置——这正是 3.11 节代码3-16 的写法。各枚举值与寄存器 4 位值的对应如下表。 
 表3-6 GPIO_MODE_T 枚举与寄存器 4 位值的对应 
 GPIO_MODE_T 枚举 
 枚举值 
 & 0x0f 
 叠加 speed 
 写入的 4 位 
 MODEy / CFGy 
 对应模式 
 
 GPIO_MODE_ANALOG 
 0x00 
 0x0 
 否 
 0000 
 00 / 00 
 模拟输入 
 
 GPIO_MODE_IN_FLOATING 
 0x04 
 0x4 
 否 
 0100 
 00 / 01 
 浮空输入 
 
 GPIO_MODE_IN_PD 
 0x28 
 0x8 
 否 
 1000 
 00 / 10 
 下拉输入（同时用 BC 清 ODATAy） 
 
 GPIO_MODE_IN_PU 
 0x48 
 0x8 
 否 
 1000 
 00 / 10 
 上拉输入（同时用 BSC 置 ODATAy） 
 
 GPIO_MODE_OUT_PP 
 0x80 
 0x0 
 是 
 0011 
 11 / 00 
 通用推挽输出（ 50MHz） 
 
 GPIO_MODE_OUT_OD 
 0x84 
 0x4 
 是 
 0111 
 11 / 01 
 通用开漏输出（ 50MHz） 
 
 GPIO_MODE_AF_PP 
 0x88 
 0x8 
 是 
 1011 
 11 / 10 
 复用推挽输出（ 50MHz） 
 
 GPIO_MODE_AF_OD 
 0x8C 
 0xC 
 是 
 1111 
 11 / 11 
 复用开漏输出（ 50MHz） 
 
 表中4 位值按 GPIO_SPEED_50MHz（枚举值3）计算；换成 GPIO_SPEED_10MHz（1）或 GPIO_SPEED_2MHz（2）时，只有 MODEy 两位变化，CFGy 不变。 

## 3.8 用寄存器点亮一盏 LED 
 下面用纯寄存器操作，让接在PB5 上的 LED 点亮。任何片上外设在使用前都遵循同一套流程：先开时钟、再配模式、最后读或写数据。 

### 3.8.1 第一步：开启外设时钟 
 GPIOB 挂在 APB2 总线上，它的时钟由 RCM 的 APB2 外设时钟使能寄存器 APB2CLKEN 的 PBEN 位控制。复位后该位为 0，端口不工作；必须先把它置 1。用"读-改-写"配合或运算只改动这一位、不碰其他位： 
 /* RCM_APB2_PERIPH_GPIOB 在 SDK 中定义为 BIT3，即 APB2CLKEN 的 PBEN 位 */
RCM->APB2CLKEN |= RCM_APB2_PERIPH_GPIOB; /* 打开 GPIOB 时钟 */ 
 这一位的确切位置可在手册"复位与时钟管理(RCM)"章节的"APB2 外设时钟使能寄存器(RCM_APB2CLKEN)"寄存器位图中查到：bit3 为 PBEN，正是 SDK 中 RCM_APB2_PERIPH_GPIOB 所指向的位。 

### 3.8.2 第二步：把 PB5 配置为推挽输出 
 PB5 属于低 8 脚，配置在 CFGLOW 寄存器里。CFGLOW 中每个引脚占用连续的 4 位：低 2 位 MODEy 选择工作模式与速度（10 表示输出模式、最大 2MHz），高 2 位 CFGy 选择输出类型（00 表示推挽）。推挽输出 2MHz 对应的 4 位即 0b0010 = 0x2。PB5 对应 CFGLOW 的 [23:20] 位段（其中 bit21:20 是 MODE5、bit23:22 是 CFG5），因此先把 PB5 这 4 位清零，再写入模式： 
 GPIOB->CFGLOW &= ~(0xFu << 20); /* 清除 PB5 的配置位 [23:20] */
GPIOB->CFGLOW |= (0x2u << 20); /* PB5 = 推挽输出, 2MHz */ 
 手册GPIO 章节的 CFGLOW 寄存器位定义（图3-4）把 32 位按每 4 位一段划分给 Pin0～Pin7，并分别给出每个引脚的 MODEy、CFGy 编码表。对照这张图，就能理解 0x2u << 20 为什么恰好把PB5 设为推挽输出 2MHz。 

### 3.8.3 第三步：输出电平 
 引脚配置好之后，通过输出数据寄存器或位设置/清除寄存器控制 PB5。ODATA 采用读-改-写；BSC 则"写 1 有效、不影响其他位"，更安全： 
 GPIOB->ODATA |= (1u << 5); /* 方法一：置 PB5 高（读-改-写） */
GPIOB->BSC = (1u << 5); /* 方法二：置 PB5 高（BS5 写 1） */
GPIOB->BSC = (1u << (5 + 16)); /* 清 PB5：BC5 写 1 */
GPIOB->BC = (1u << 5); /* 清 PB5：BC 等价写法 */ 
 手册的ODATA 与 BSC 位定义（图3-7、图3-8）说明了这种差别：ODATA 的低 16 位直接镜像输出电平；BSC 的低 16 位 BSy 写 1 置位、高 16 位 BCy 写 1 清零，两者互不干扰。这解释了 BSC 高 16 位移位 1u << (5+16) 的写法。 

### 3.8.4 完整示例 
 代码 寄存器方式点亮 PB5 上的 LED 
 #include "apm32f10x.h"

int main(void)
{
 RCM->APB2CLKEN |= RCM_APB2_PERIPH_GPIOB; /* 1. 开 GPIOB 时钟 */
 GPIOB->CFGLOW &= ~(0xFu << 20); /* 2. 清除 PB5 配置 bit23:20 */
 GPIOB->CFGLOW |= (0x2u << 20); /* PB5 推挽输出 2MHz */

 GPIOB->BSC = (1u << 5); /* 3. PB5 置高，点亮 LED */

 while (1)
 {
 for (volatile uint32_t i = 0; i < 0x80000; ++i); /* 粗略延时 */
 GPIOB->BSC = (1u << (5 + 16)); /* PB5 拉低 */
 for (volatile uint32_t i = 0; i < 0x80000; ++i);
 GPIOB->BSC = (1u << 5); /* PB5 拉高 */
 }
} 

## 3.9 读寄存器：输入与状态 
 写控制硬件，读获取硬件的状态。读取一个输入引脚用端口输入数据寄存器IDATA，先读回整个端口再用掩码取出感兴趣的位： 
 uint8_t key = (GPIOA->IDATA >> 0) & 0x1u; /* 读取 PA0 当前电平 */ 
 读取外设数据时还有一个通用规律：很多设备要求"先查状态、再读数据"。例如串口在数据寄存器 DR 之前有一个状态寄存器，表示"接收缓冲区是否已有新字节"。正确做法是先轮询状态位，等它就绪后再读数据，否则可能读到上一次的残留值。寄存器读取一定要配合 volatile，确保每一轮while 都真的重新去访问硬件地址，而不是被编译器优化成一个死循环。 

## 3.10 库函数与直接寄存器操作 
 本章用裸寄存器演示，是为了让你看清底层。实际开发中更多使用固件库提供的函数，例如让PA0 输出高电平可以写成： 
 GPIO_Config_T cfg = {0};

cfg.pin = GPIO_PIN_0; /* 要配置的引脚 */
cfg.mode = GPIO_MODE_OUT_PP; /* 通用推挽输出 */
cfg.speed = GPIO_SPEED_2MHz; /* 最大 2MHz */

RCM_EnableAPB2PeriphClock(RCM_APB2_PERIPH_GPIOA); /* 开时钟 */
GPIO_Config(GPIOA, &cfg); /* 配置模式 */
GPIO_SetBit(GPIOA, GPIO_PIN_0); /* 置高 */ 
 库函数内部做的，正是本章这些寄存器读写。GPIO_Config() 的函数体先把mode 取低4 位、输出类模式再叠加 speed，然后按引脚号算出移位量，对CFGLOW 或 CFGHIG 做"清零—写入"；GPIO_SetBit() 只有一句对BSC 的赋值。二者是同一件事的不同抽象层次：库函数可读、可移植、不易写错位；直接操作寄存器则透明、可控、适合调试底层与追求效率。理解寄存器之后，再回头看库函数的实现，你会发现它只是把你手动做的事封装成了函数调用。各函数落在哪个寄存器上，见 3.7.3 的表3-5。 

## 3.11 寄存器位操作方法 
 只修改寄存器的某几位而其余位保持不变时，需要借助按位与、按位或、异或等操作。以下三段代码沿用3.6 节的结构体写法，仍以 GPIOB 为例。 
 代码3-15 对某位清零 
 /* 把 PB5 的输出电平清零，其余 15 个引脚不受影响 */
GPIOB->ODATA &= ~(1UL << 5);

/* 连续多位清零：把 PB1 的 MODE1、CFG1 共 4 位清零 */
GPIOB->CFGLOW &= ~(0x0FUL << 4);
/* ~(0x0FUL << 4) 等于 0xFFFFFF0F，只有位 7:4 被清零 */ 
 代码3-16 对某几位赋值 
 /* 把 PB1 配置为通用推挽输出、最大 50MHz：
 MODE1=11、CFG1=00，即 CFGLOW 的位 7:4 写入 0x3 */
GPIOB->CFGLOW = (GPIOB->CFGLOW & ~(0x0FUL << 4)) | (0x03UL << 4);

/* 通用写法：引脚 pin(0~7) 固定占 4 位，先清零再写入 */
static void GPIO_SetModeLow(GPIO_T *port, uint8_t pin, uint32_t cfg)
{
 uint32_t shift = (uint32_t)pin * 4UL;

 port->CFGLOW &= ~(0x0FUL << shift); /* 清 4 位 */
 port->CFGLOW |= ((cfg & 0x0FUL) << shift); /* 写新值 */
} 
 代码3-17 对某位取反 
 /* 方式一：对 ODATA 做读-改-写，异或 bit0 翻转 PB0 电平 */
GPIOB->ODATA ^= (1UL << 0);

/* 方式二：改用只写的 BSC 单独置位/清零（与方式一二选一）
 BSy 在低 16 位、BCy 在高 16 位，同时置 1 时 BSy 优先 */
if (GPIOB->ODATA & (1UL << 0))
{
 GPIOB->BSC = (1UL << 16); /* 当前为高，BC0=1 清 0 */
}
else
{
 GPIOB->BSC = (1UL << 0); /* 当前为低，BS0=1 置 1 */
} 

## 总结 
 寄存器是硬件暴露给程序的特殊变量；内存映射I/O 让 CPU 用同一套地址和读写指令访问它们；固件库通过"基地址宏 + 寄存器结构体 + 指针类型转换 + 位掩码"这四步，把一串冰冷的地址变成 GPIOA->ODATA 这样直观的可操作对象。掌握"开时钟—配模式—读/写数据"这条主线，就掌握了所有片上外设使用的共同骨架。 
 寄存器是硬件对外暴露的控制接口，拥有固定硬件地址，区别于断电丢失的普通内存变量，依托内存映射 I/O 机制，Cortex‑M3 内核将外设寄存器纳入 4GB 统一地址空间，可和 Flash、SRAM 共用读写指令访问。APM32F103 通过基地址叠加寄存器偏移得到绝对地址，固件库借助基地址宏、寄存器结构体、指针强制转换，把硬件地址封装为 GPIOA、RCM 等可直接操作的对象，同时用 volatile 修饰寄存器指针，避免编译器优化造成硬件读写失效，还区分只读、只写、读写三种访问权限匹配硬件寄存器属性。 
 GPIO 作为典型内存映射外设，包含配置、输入输出、位置清、锁定七组寄存器，使用外设必须遵循 开启外设时钟‑配置引脚模式‑读写数据 的通用流程。操作寄存器时需利用位运算实现指定位修改，对于 BSC 这类只写寄存器禁止读‑改‑写操作；固件库本质是对寄存器操作的上层封装，和直接寄存器操作最终作用于同一硬件，二者分别适配工程开发与底层调试场景。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第2章 程序设计基础 
 下一篇 第4章 GPIO
