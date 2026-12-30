# 第14章 SPI总线 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F16-%E7%AC%AC14%E7%AB%A0-SPI%E6%80%BB%E7%BA%BF

文档 

# 第14章 SPI总线

 更新于 2026-12-11 · 文档路径 apm32f103/05-APM32F103编程手册/16-第14章-SPI总线

## 读写外部Flash 

## 本章导学 
 第11章用 I²C 访问 EEPROM：主机先选地址，再在同两根线上发送和接收。SPI 把时钟与两个数据方向分开，主机还能用片选线明确选择外部 Flash。本章从一字节怎样沿时钟移动讲起，让读者能够看懂"发送指令、读回芯片 ID"的整段过程。 
 本章按四步展开。14.1 认识四根信号线、全双工和 CPOL/CPHA，再看 0x90 读 ID 的字节顺序；14.2 找到 APM32F103 的 SPI2 引脚与硬件、软件两种时序实现；14.3 对照红圈完成两个图形化范例；14.4 将积木对应到 SDK 函数及参数。 
 学完本章，你应当能够：①说清 CS、SCK、MOSI、MISO 的方向；②依据 CPOL 和 CPHA 判断采样边沿；③解释为什么读取 ID 时仍有发送动作；④从两个接收字节拼出 0xEF15，并说明串口为何显示 W25Q128。 
 学习建议： 先复习第11章的总线概念和第4章的串口监视器，再按图14-1接线、按图14-4追踪字节。上机时依次核对三件事：PB12 片选是否接到 Flash 的 CS、PB13/PB15/PB14 是否分别接 SCK/MOSI/MISO、SPI 模式与分频是否按案例设置。 

## 14.1 SPI总线概述 

### 14.1.1 SPI协议的四根线各做什么 
 SPI（Serial Peripheral Interface，串行外设接口）是由主机提供时钟的同步串行通信方式。本章用 APM32F103 作主机，W25Q 系列 Flash 作从机。主机先让片选 CS 进入有效电平，接着随时钟逐位发送指令，从机再在同一组时钟下返回数据。 
 
 图14-1 SPI2读外部Flash时四根信号线的连接与方向 
 CS／NSS：片选线决定本轮通信由哪颗器件参与。本章把 PB12 配为普通推挽输出，初始化时拉高；进入重复执行后拉低，选中所接的 Flash。片选由 GPIO 积木控制，因此 SPI2 的数据传输与选中器件这两个动作在图形程序里分开显示。 
 SCK：主机输出的时钟线。本章硬件 SPI2 使用 PB13；软件版也让 PB13 按软件时序翻转。每个时钟周期推动一位数据交换，连续八个周期完成一个字节。 
 MOSI：Master Out Slave In，主机输出、从机输入。本章 PB15 沿这条线送出 0x90 指令和后面的三个 0 字节。 
 MISO：Master In Slave Out，主机输入、从机输出。Flash 在读取阶段经 PB14 依次返回厂商码与器件码。四根信号线之外，两端还要有共同的 GND 和与 Flash 相符的供电。 
 片选解决"选谁"，时钟决定"何时移动一位"，MOSI 与 MISO 分别承担两个方向的数据。14.1.2 节接着解释两个数据方向为什么能同时工作。 
 硬件SPI和软件SPI的区别 

### 14.1.2 全双工与哑元字节 
 SPI 每发出一位时也读入一位，发送与接收共用同一组时钟。把两端看成各有一个八位移位寄存器：主机寄存器从 MOSI 移出一位，从 MISO 移入一位；从机做相反动作。八个时钟后，双方各完成一个字节的交换。 
 
 图14-2 一个时钟同时推动MOSI与MISO两个方向移位 
 因此，"发送一个字节"并非没有接收过程，而是当前积木不使用收到的值；"读取一个字节"也并非没有发送过程，主机仍送出哑元字节，让 SCK 继续产生八个时钟。当前硬件库的 read_data() 与软件库的 read_data() 都在内部送出 0xFF。图中的"读写1个字节"积木则把发送值与同一轮接收值一起交给程序。 
 本章的 0x90、00、00、00 先经 MOSI 送出，之后两次读取从 MISO 得到 ID 的高、低字节。接下来要确定时钟的哪条边沿用于采样。 

### 14.1.3 CPOL与CPHA决定采样时刻 
 
 图14-3 CPOL改变空闲电平，CPHA改变采样边沿 
 表14-1 SPI四种工作模式 
 模式 
 CPOL 
 CPHA 
 采样边沿 
 
 0 
 0 
 0 
 空闲低，第一个边沿为上升沿 
 
 1 
 0 
 1 
 空闲低，第二个边沿为下降沿 
 
 2 
 1 
 0 
 空闲高，第一个边沿为下降沿 
 
 3 
 1 
 1 
 空闲高，第二个边沿为上升沿 
 
 CPOL 是时钟极性，决定不传输时 SCK 停在低电平还是高电平；CPHA 是时钟相位，决定每一位在第一个还是第二个有效边沿被采样。两个参数组合成四种工作模式。W25Q 系列 Flash 支持模式 0 和模式 3，读者先看图14-3 的模式0与模式3，再用下表查完整组合。 
 
 本章两个范例采用模式0：CPOL=0、CPHA=0，SCK 在空闲时为低电平，接收方在每位的第一个上升沿采样。硬件版显式设置两个参数；软件版的库按模式0逐位翻转 GPIO。一个字节的八个位按高位先行送出。 

### 14.1.4 **用 0x90 命令读取**ID的完整字节顺序 
 W25Q 系列 Flash 的 0x90 指令读取制造商与器件 ID**从而识别型号**。主机在片选有效后先送 0x90，再送三个地址字节；本章范例三个字节都填 0。接着主机保持时钟并读取两个返回字节。它们在程序中被组合成 16 位 flash_id。 
 
 图14-4 案例用0x90、三个零字节和两次读取构成芯片ID 
 把这次读 ID 的收发按字节顺序展开：主机在第 1 个字节经 MOSI 送出 0x90 命令，同时从 MISO 采回无效值；第 2 至第 4 个字节依次送出三个 0 地址字节，MISO 上仍为无效值，此时 Flash 正在解码命令并锁存地址；第 5 个字节主机送出哑元 0xFF 以提供时钟，MISO 上才出现厂商码 EF；第 6 个字节同样送出哑元，MISO 上出现器件码 17。可见变的只是接收方向，主机发出的始终是命令和哑元，EF 与 17 由 Flash 回送。 
 以本章识别 W25Q128 的分支为例，高字节 EFh 表示厂商码，低字节 17h 表示器件码。程序先把高字节左移 8 位，再与低字节按位或，得到 0xEF17；程序用 switch 语句把这个完整 ID 与多个固定常量逐个比对，命中哪个 case 就执行对应分支并打印型号，都不匹配则进入 default 分支打印 FLASH ERR； 
 例如本次ID为17h，switch 根据这个完整 ID 打印 W25Q128。 UART1 串口把字符串发到电脑，在串口调试助手窗口显示。Flash 通过 MISO 返回的只是 EF、17 两个数字字节，“W25Q128”这串文字是单片机查表后自行生成、再经串口发出的。图中的其他分支完整 ID 0xEF13 至 0xEF17 依次对应 W25Q80、W25Q16、W25Q32、W25Q64、W25Q128 

 Flash 芯片的数据引脚、时钟模式和指令字节至此有了完整关系。14.2 节把这条连接落到 APM32F103 的 SPI2 与 PB12～PB15。 

## 14.2 APM32F103的SPI外设 

### 14.2.1 分频、模式与两种实现 
 硬件范例先初始化 SPI2，再把通信速率设为 2 分频，2 分频表示 SCK 频率等于 SPI2 输入时钟即 APB1 的二分之一，分频数只决定时钟快慢，分频越大 SCK 越慢。并设置 CPOL=0、CPHA=0。分频数决定 SCK 相对于 SPI2 输入时钟的节奏；模式参数决定空闲电平和采样边沿。外设按这些配置自动移动数据位，图形程序只需逐字节调用发送或读取积木。 
 软件范例初始化时明确填写 SCK=PB13、MOSI=PB15、MISO=PB14。软件库通过 GPIO 改变 SCK 与 MOSI，再读取 MISO，按八次循环组成一个字节。两种实现使用相同接线、相同 0x90 指令、相同 ID 组合与型号分支，差别只在位级时序由硬件外设还是软件循环产生。 
 
 硬件 SPI 的时钟与数据引脚由外设接管；PB12 仍由 GPIO 积木直接拉高或拉低。软件 SPI 则让 PB13、PB15、PB14 都由 GPIO 时序函数控制，但读者看到的"发送指令、接收 ID"顺序不变。 
 为什么 SCK／MOSI 一定要复用模式？因为设成复用后，引脚电平不再由 CPU 写 GPIO 寄存器决定，而是由 SPI2 内部的时钟发生器和移位寄存器直接驱动——只有这样，“初始化后逐字节调用积木”才成立。若误设成普通输出，引脚就和 SPI2 外设断开了，代码写得再对也产生不出时钟波形。 
 
 片选信号在硬件 SPI 和软件 SPI 两种方案中都由普通 GPIO 推挽输出控制，程序通过拉低、拉高 PB12 选中或释放 Flash 

### 14.2.2 SPI资源与实验引脚 
 
 SPI 实例 
 所在总线 
 典型默认引脚 
 本章用途 
 
 SPI1 
 APB2（72M） 
 PA4/CS、PA5/SCK、PA6/MISO、PA7/MOSI 
 未用 
 
 SPI2 
 APB1（36M） 
 PB12/CS、PB13/SCK、PB14/MISO、PB15/MOSI 
 硬件 SPI 范例 
 
 SPI3 
 APB1（36M） 
 PA15/CS、PB3/SCK、PB4/MISO、PB5/MOSI 
 未用 
 
 APM32F103ZET6 具有 SPI1、SPI2、SPI3 等硬件 SPI 实例，实例是指：同一类外设，芯片里做了几套，就有几个实例。SPI1、SPI2、SPI3 不是三个变量，而是三套彼此独立、各有寄存器和默认引脚的 SPI 控制器。 
 
 表14-2 本章SPI2与外部Flash的引脚对应 
 开发板引脚 
 信号 
 硬件**** SPI 模式 
 本章作用 
 
 PB12 
 CS 
 复用推挽输出 
 初始化拉高；重复执行时拉低以选中 Flash 
 
 PB13 
 SCK 
 复用推挽输出 
 主机输出传输时钟 
 
 PB15 
 MOSI 
 输入（浮空／上拉） 
 主机送出指令及地址字节 
 
 PB14 
 MISO 
 普通推挽输出 
 Flash 返回两个 ID 字节 
 
 本章选 SPI2 作硬件范例。SPI2 由 APB1 总线供时钟，默认使用 PB13/SCK、PB14/MISO、PB15/MOSI。片选由 PB12 普通 GPIO 输出控制。这四根线正好与软件 SPI 范例的引脚选择相同，便于比较两种实现。 
 读者先用硬件范例认识 SPI2 的固定引脚和分频，再看软件范例如何把同一协议展开为 GPIO 时序。14.3 节按截图红圈解释两组积木。 

## 14.3 图形化设计与范例 
 两个范例沿同一条路线递进：范例1由硬件 SPI2 完成字节传输；范例2在相同引脚上改用软件 SPI。两例都以 UART1 输出识别的 Flash 型号。案例截图的红圈①～⑧与正文步骤一一对应，阅读时从初始化走到重复执行即可。 

### 14.3.1 SPI图形化指令 
 表14-3 SPI常用图形化指令 
 图形积木 
 说明 

 初始化硬件 SPI1、SPI2 或 SPI3，配置相应 SCK、MOSI、MISO 引脚。 

 发送一个字节的同时返回本次收到的字节，用于全双工交换。 

 发送一个字节；本次同时收到的数据不作为积木输出。 

 读取一个字节；主机在读取期间发送哑元字节提供时钟。 

 停止所选硬件 SPI 外设。 

 从 2、4、8、16、32、64、128、256 中选择时钟分频。 

 设置 CPOL 与 CPHA，确定空闲电平和采样边沿。 

 指定 SCK、MOSI、MISO 三个 GPIO 引脚并初始化软件 SPI。 

 用指定的三个 GPIO 引脚发送一个字节。 

 用指定的三个 GPIO 引脚读取一个字节。 

 通过硬件 SPI DMA 从字节数组发送指定数量的数据。 

 通过硬件 SPI DMA 接收指定数量的数据到字节数组。 

 用 DMA 同时发送和接收等长字节序列。 

 停止所选硬件 SPI 的 DMA 传输。 

 查询 DMA 是否运行、剩余字节数、当前索引或最近结果。 

### 14.3.2 范例1：硬件SPI读写外部Flash芯片ID 
 打开范例代码"11-SPI/01-硬件SPI读写外部Flash芯片ID.hd"，图形代码如下图所示： 

 初始化阶段： 
 ① 声明无符号 16 位变量 flash_id 并赋值 0，初始化 UART1 为 115200 波特率。flash_id 保存后面拼出的两个 ID 字节。
 ② 把 PB12 配为通用推挽输出并设为高电平。PB12 接 Flash 片选 CS，初始化时保持未选中状态。
 ③ 初始化硬件 SPI2，设置 2 分频和模式0（CPOL=0、CPHA=0）。SPI2 使用 PB13/SCK、PB14/MISO、PB15/MOSI。 
 重复执行阶段： 
 ④ 将 PB12 拉低，选中外部 Flash，开始本轮 ID 读取。
 ⑤ 依次发送 0x90、0、0、0 四个字节。0x90 是读制造商／器件 ID 指令，后面三个 0 是本例送出的地址字节。
 ⑥ 连续读取两个字节：第一个左移 8 位放到 flash_id 高八位，第二个与 flash_id 按位或放到低八位，形成 0xEFxx 类型的完整 ID。
 ⑦ switch 比较 flash_id 与 0xEF13～0xEF17，分别通过 UART1 打印 W25Q80、W25Q16、W25Q32、W25Q64、W25Q128；默认分支打印 FLASH ERR。
 ⑧ 延时 1000 毫秒后进入下一轮读取，串口按一秒间隔显示识别结果。 
 下载验证：外接 W25Q 系列 Flash，PB12 接 CS、PB13 接 SCK、PB15 接 MOSI、PB14 接 MISO，使用 3.3 V 供电并共地。程序按一秒间隔读取 ID；本例的 0xEF15 分支在串口显示 W25Q128。 

### 14.3.3 范例2：软件SPI读写外部Flash芯片ID 
 打开范例代码"11-SPI/02-软件SPI读写外部Flash芯片ID.hd"，图形代码如下图所示： 

 初始化阶段： 
 ① 声明 flash_id 并赋初值 0，初始化 UART1 为 115200 波特率，用它输出型号文字。
 ② 把 PB12 配为通用推挽输出并先拉高，作为外部 Flash 的片选线。
 ③ 初始化软件 SPI，明确指定 SCK=PB13、MOSI=PB15、MISO=PB14。软件函数随后按这三个引脚产生模式0的时序。 
 重复执行阶段： 
 ④ 将 PB12 拉低，选中 Flash。
 ⑤ 用软件 SPI 积木按顺序发送 0x90 和三个 0 字节；每次调用都带有 PB13、PB15、PB14 的引脚参数。
 ⑥ 连续读取两个字节，先将第一个左移 8 位，再与第二个按位或，把完整 ID 存入 flash_id。
 ⑦ switch 按 0xEF13～0xEF17 匹配芯片型号，经 UART1 输出对应的 W25Q 系列名称；默认分支输出 FLASH ERR。
 ⑧ 延时 1000 毫秒后重复，串口持续按周期显示本轮识别出的型号。 
 下载验证：保持与硬件范例相同的外部 Flash 接线。程序通过 PB13、PB15、PB14 的软件时序读取芯片 ID；读取到 0xEF15 时，串口每秒输出 W25Q128。 
 两个范例的字节顺序和识别分支相同，只是送收一个字节的实现不同。14.4 节将表14-3 中的积木逐项对应到 SDK 接口。 

## 14.4 库函数 

### 14.4.1 SPI库函数与初始化 
 硬件 SPI 接口由 lib/APM32F1xx_HARDSPI.h 的 HARDSPI 类提供；软件 SPI 接口由 lib/APM32F1xx_SOFTSPI.h 的 SOFTSPI 类提供。两类接口都按字节执行通信，片选 PB12 由 GPIO 操作单独控制。 
 第一步，初始化 UART1 和 flash_id，并把 PB12 配为输出、高电平，建立串口结果通道和空闲片选状态。 
 第二步，硬件版调用 begin(HARD_SPI2)、set_speed(2) 和 set_mode(0, 0)；软件版调用 begin(PB13, PB15, PB14)，由库按模式0逐位收发。 
 第三步，将 PB12 拉低；随后按 0x90、0、0、0 的顺序发送四个字节。硬件和软件函数都以一个字节为传输单位。 
 第四步，连续两次调用 read_data()，将第一个结果左移 8 位，再与第二个结果按位或，得到 flash_id。 
 第五步，用 switch 比较完整 ID，并通过 UART1 输出对应型号；延时 1000 毫秒后开始下一轮。 

### 14.4.2 驱动库函数 
 SPI 每发送一个字节，也同时接收一个字节。访问外部 Flash 时，先选硬件或软件 SPI、配置时钟和片选，再按命令协议发送指令与地址；仅读取时仍要发送哑元字节以提供时钟。下面分别说明全局对象 hardspi 和 softspi 的单字节接口，再说明硬件 SPI 的 DMA 批量传输。函数声明与返回路径依据 lib/APM32F1xx_HARDSPI.h 和 lib/APM32F1xx_SOFTSPI.h。片选 GPIO 由调用程序按器件协议控制。 

#### 一、硬件 SPI 配置 
 【调用链速览】图形块 → 生成的 C++ → HARDSPI::begin/end/set_speed/set_mode → SPI 的 CR1/CR2 与 GPIO 的 CRL/CRH 、 RCC 时钟位。这一组积木只做配置，不搬数据。 
 1 初始化硬件 SPI 
 【积木】选择 SPI1/SPI2/SPI3 ，库按固定引脚配好 SCK/MISO/MOSI 并启动 8 位主模式。 
 
 【图形块生成的源码】 
 hardspi2.begin(HARD_SPI2); 
 函数说明 ：在硬件 SPI 传输前选择 SPI1、SPI2 或 SPI3，配置对应的 SCK/MISO/MOSI 引脚并启动 8 位主模式。范例使用 SPI2 的 PB13/PB14/PB15；调用后可继续设置分频和 CPOL/CPHA。 
 • spi_port：HARD_SPI1、HARD_SPI2 或 HARD_SPI3；省略时选择 HARD_SPI1。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 void HARDSPI::begin(HARD_SPI_Name spi_port)
{
 uint32_t reg_val;
 const uint32_t cfg_af_pp = 0x0B; /* 复用推挽输出 50MHz */
 const uint32_t cfg_in_float = 0x04; /* 浮空输入 */

 (void)stopDMA();
 _spi = NULL;
 _port = spi_port;

 ...
 if(spi_port == HARD_SPI1) {
 _apb_freq = 36000000;
 RCC->APB2ENR |= RCC_APB2ENR_IOPAEN | RCC_APB2ENR_SPI1EN;
 GPIOA->CRL = reg_val;
 else if(spi_port == HARD_SPI2) {
 _apb_freq = 18000000;
 RCC->APB2ENR |= RCC_APB2ENR_IOPBEN;
 RCC->APB1ENR |= RCC_APB1ENR_SPI2EN;
 GPIOB->CRH = reg_val;
 else if(spi_port == HARD_SPI3) {
 _apb_freq = 18000000;
 RCC->APB2ENR |= RCC_APB2ENR_IOPBEN;
 RCC->APB1ENR |= RCC_APB1ENR_SPI3EN;
 RCC->APB2ENR |= RCC_APB2ENR_AFIOEN;
 _spi->CR1 |= SPI_CR1_SWRST;
 _spi->CR1 &= ~SPI_CR1_SWRST;
 _spi->CR1 = SPI_CR1_MSTR | SPI_CR1_SSM | SPI_CR1_SSI;
 _spi->CR1 |= (2 << 3); /* 8 分频 */
 _spi->CR2 &= ~(SPI_CR2_RXDMAEN | SPI_CR2_TXDMAEN);
 ...

 /* 使能 SPI */
 _spi->CR1 |= SPI_CR1_SPE;
} 
 【代码怎么走通】 
 ① begin() 先调 stopDMA() 清掉可能残留的 DMA 状态，记下端口 _port，再按 spi_port 走对应分支。 
 ② SPI1 分支开 GPIOA 与 SPI1 时钟，把 PA5/PA7 配成复用推挽、PA6 配成浮空输入；SPI2 分支开 GPIOB 与 SPI2 时钟，配 PB13/PB15 复用推挽、PB14 浮空输入。时钟没开时写寄存器不生效，顺序不能反。 
 ③ 接着软件复位 SPI（置位再清 CR1.SWRST ），然后写 CR1 = MSTR|SSM|SSI 设为主模式、软件片选，BR 位先填 2 得到默认 8 分频，并清掉 CR2 里的 DMA 使能位。 
 ④ 最后置 CR1.SPE 打开 SPI。此时外设就绪，但片选 PB12 仍由调用程序用 GPIO 积木控制，库不碰它。 
 【注意点】 
 — 源码里 _apb_freq ：SPI1 记 36000000，SPI2/SPI3 记 18000000，这是库内部记的时钟值；外部时钟配置不同步时，分频算出的实际速率会和这个记录不一致。 
 — begin() 是节选。SPI3 分支还要开 AFIO 时钟、写 AFIO->MAPR 关 JTAG，因为 PB3/PB4/PB5 与调试口复用。 
 — 引脚是固定的：SPI2 只能是 PB13/14/15。要换脚只能改用软件 SPI，不能用 begin() 重新指定。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB2ENR.IOPBEN / SPI1EN 
 1 
 开 GPIOB、SPI1 时钟（SPI1 分支） 
 
 RCC->APB2ENR.IOPBEN + APB1ENR.SPI2EN 
 1 
 开 GPIOB、SPI2 时钟（SPI2 分支） 
 
 GPIOA->CRL[23:20]/[31:28] 
 0x0B 
 PA5/PA7 复用推挽 50 MHz（SCK/MOSI） 
 
 GPIOA->CRL[27:24] 
 0x04 
 PA6 浮空输入（MISO） 
 
 GPIOB->CRH[21:18]/[29:26] 
 0x0B 
 PB13/PB15 复用推挽（SCK/MOSI） 
 
 GPIOB->CRH[25:22] 
 0x04 
 PB14 浮空输入（MISO） 
 
 SPI->CR1.SWRST 
 1 再清 0 
 软件复位 SPI 
 
 SPI->CR1.MSTR/SSM/SSI 
 1/1/1 
 主模式、软件从器件管理、内部片选为高 
 
 SPI->CR1.BR[2:0] 
 2 
 默认 8 分频（set_speed 可改） 
 
 SPI->CR2.RXDMAEN/TXDMAEN 
 0 
 初始化时关 DMA 请求 
 
 SPI->CR1.SPE 
 1 
 使能 SPI 
 
 【换成 HAL 库怎么写】HAL 把时钟和引脚交给 MspInit 回调 
 SPI_HandleTypeDef hspi2;
hspi2.Instance = SPI2;
hspi2.Init.Mode = SPI_MODE_MASTER;
hspi2.Init.Direction = SPI_DIRECTION_2LINES;
hspi2.Init.DataSize = SPI_DATASIZE_8BIT;
hspi2.Init.CLKPolarity = SPI_POLARITY_LOW;
hspi2.Init.CLKPhase = SPI_PHASE_1EDGE;
hspi2.Init.NSS = SPI_NSS_SOFT;
hspi2.Init.BaudRatePrescaler = SPI_BAUDRATEPRESCALER_8;
hspi2.Init.FirstBit = SPI_FIRSTBIT_MSB;
HAL_SPI_Init(&hspi2);
// 时钟与引脚在回调里配（工程里已有）：
void HAL_SPI_MspInit(SPI_HandleTypeDef *hspi)
{
 __HAL_RCC_SPI2_CLK_ENABLE();
 __HAL_RCC_GPIOB_CLK_ENABLE();
 GPIO_InitTypeDef gpio = {0};
 gpio.Pin = GPIO_PIN_13 | GPIO_PIN_15;
 gpio.Mode = GPIO_MODE_AF_PP;
 HAL_GPIO_Init(GPIOB, &gpio);
 gpio.Pin = GPIO_PIN_14;
 gpio.Mode = GPIO_MODE_INPUT;
 gpio.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOB, &gpio);
} 
 天问库的 begin 一步完成选外设、配引脚、开时钟；HAL 把这两件事拆开——spi2 的通信参数填进 Init 结构体交给 HAL_SPI_Init ，时钟和引脚则放到 HAL_SPI_MspInit 回调里配置。MISO 设成输入、 SCK/MOSI 设成复用推挽，与天问库的引脚初始化是同一组开关，只是分散在两个函数里。 
 2 停止硬件 SPI 
 【积木】关闭所选硬件 SPI 外设；库会先停掉仍在运行的 DMA。 
 
 【图形块生成的源码】 
 hardspi2.end(); 
 函数说明 ：结束硬件 SPI 会话时关闭 SPI 外设；若 DMA 仍活动，先停止当前 DMA。切换外设用途或完成一段通信后调用。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 void HARDSPI::end()
{
 if (_spi == NULL) return;

 (void)stopDMA();
 _spi->CR1 &= ~SPI_CR1_SPE;
} 
 【代码怎么走通】 
 ① 若 _spi 为空（没初始化过），直接返回，避免空指针。 
 ② 无条件先调 stopDMA() ，把可能还在进行的 DMA 事务收掉并释放通道。 
 ③ 清 CR1.SPE 关闭 SPI。片选脚不在这里处理，仍是 GPIO 的事。 
 【注意点】 
 — end() 不清 CR1 的其余配置位，再次 begin() 会重写 CR1，所以不必担心残留模式。 
 — 关掉 SPI 后 MISO 脚回到普通输入状态，从机若仍在驱动总线，读数无意义。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SPI->CR1.SPE 
 0 
 关闭 SPI 外设 
 
 DMA 通道 
 stopDMA() 释放 
 结束并归还 RX/TX 通道 
 
 【换成 HAL 库怎么写】HAL 用 DeInit 关闭外设 
 HAL_SPI_DeInit(&hspi2); // 复位 SPI 外设并关闭时钟 
 天问库的 end 在关闭外设前会先停掉仍在运行的 DMA；HAL_SPI_DeInit 只复位外设、关时钟，不会替你中止 DMA。若此时 DMA 仍活动，需要先调用 HAL_SPI_Abort （见第 14 块）再 DeInit ，顺序不能颠倒。 
 3 设置时钟分频 
 【积木】从 2、4、8、16、32、64、128、256 中选一个分频系数，决定 SCK 相对总线时钟的快慢。 
 
 【图形块生成的源码】 
 hardspi2.set_speed(2); 
 函数说明 ：设置 SPI 串行时钟相对外设总线时钟的分频系数。初始化后、发送命令前调用，使时钟符合器件规格；当前代码在 DMA 活动时不修改该配置。 
 • speed ：分频系数 2、4、8、16、32、64、128 或 256；传入其他数值时当前实现采用 8 分频。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 void HARDSPI::set_speed(uint16_t speed)
{
 if (_spi == NULL || _dmaActive) return;

 uint8_t br_val;
 switch(speed) {
 case 2: br_val = 0; break;
 case 4: br_val = 1; break;
 case 8: br_val = 2; break;
 case 16: br_val = 3; break;
 case 32: br_val = 4; break;
 case 64: br_val = 5; break;
 case 128: br_val = 6; break;
 case 256: br_val = 7; break;
 default: br_val = 2;
 }

 uint16_t cr1_tmp = _spi->CR1;
 cr1_tmp &= ~SPI_CR1_SPE;
 _spi->CR1 = cr1_tmp;
 cr1_tmp &= ~SPI_CR1_BR;
 cr1_tmp |= (br_val << 3);
 _spi->CR1 = cr1_tmp;
 _spi->CR1 |= SPI_CR1_SPE;
} 
 【代码怎么走通】 
 ① 未初始化或 DMA 正在活动时直接返回——传输中改分频会打乱正在进行的时钟节奏。 
 ② switch 把分频系数换成 CR1.BR 的 3 位编码：2→0、4→1、8→2……256→7；传进来的值不在这些数里时按默认 8 分频（编码 2）处理。 
 ③ 改 CR1 前先清 SPE 关掉 SPI，改完 BR 位再置回 SPE。SPI 工作时不允许改波特率字段，所以必须这样“关—改—开”。 
 【注意点】 
 — 实际 SCK = 总线时钟 ÷ 分频。SPI2 挂在 APB1，代码里按 36 MHz 算，2 分频得 18 MHz；若系统时钟改了，这个换算要自己重新核对。 
 — 库只在 begin() 时用默认 8 分频，选 2 分频必须在 begin() 之后另调本函数。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SPI->CR1.SPE 
 先 0 后 1 
 关 SPI 以便改配置，改完再开 
 
 SPI->CR1.BR[2:0] 
 0～7 
 分频编码，2→0 …… 256→7 
 
 【换成 HAL 库怎么写】分频在初始化结构体里一次给全 
 hspi2.Init.BaudRatePrescaler = SPI_BAUDRATEPRESCALER_2; // 2 分频
HAL_SPI_Init(&hspi2); 
 HAL 没有单独的分频设置函数；改分频就是改 Init 结构体里的 BaudRatePrescaler 再重新 Init。可选值从 SPI_BAUDRATEPRESCALER_2 到 SPI_BAUDRATEPRESCALER_256 。 
 4 设置 CPOL 与 CPHA 
 【积木】设时钟空闲电平与采样边沿。两参数都为 0 是模式 0，本章两个范例都用模式 0。 
 
 【图形块生成的源码】 
 hardspi2.set_mode(0, 0); 
 函数说明 ：设置时钟空闲电平和采样边沿。器件要求模式0时两个参数都为 0；在开始传输前设置，当前代码在 DMA 活动时不更改。 
 • CPOL ：0 表示 SCK 空闲为低，非零表示空闲为高。 
 • CPHA ：0 表示第一个边沿采样，非零表示第二个边沿采样。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 void HARDSPI::set_mode(uint8_t CPOL, uint8_t CPHA)
{
 if (_spi == NULL || _dmaActive) return;

 uint16_t cr1_tmp = _spi->CR1;
 cr1_tmp &= ~(SPI_CR1_CPOL | SPI_CR1_CPHA);
 if(CPOL) cr1_tmp |= SPI_CR1_CPOL;
 if(CPHA) cr1_tmp |= SPI_CR1_CPHA;
 _spi->CR1 = cr1_tmp;
} 
 【代码怎么走通】 
 ① 未初始化或 DMA 活动中直接返回。 
 ② 先清 CR1 的 CPOL 与 CPHA 两位，再按参数置位：CPOL 非零置 CPOL，CPHA 非零置 CPHA。 
 ③ 模式 0 就是两位都保持 0：SCK 空闲低、第一个上升沿采样，与软件 SPI 约定的时序一致。 
 【注意点】 
 — 必须在传输前设好。通信中途改 CPOL/CPHA 会让主从采样边沿错位，收到的数据整字节偏移。 
 — 软件 SPI 的模式固定在头文件宏 SOFTSPI_CPOL/SOFTSPI_CPHA （都是 0），不能用积木改。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SPI->CR1.CPOL 
 0 或 1 
 0=空闲低，1=空闲高 
 
 SPI->CR1.CPHA 
 0 或 1 
 0=第一个边沿采样，1=第二个边沿 
 
 【换成 HAL 库怎么写】CPOL/CPHA 填进 Init 结构体 
 hspi2.Init.CLKPolarity = SPI_POLARITY_LOW; // CPOL=0
hspi2.Init.CLKPhase = SPI_PHASE_1EDGE; // CPHA=0，模式 0
HAL_SPI_Init(&hspi2); 
 天问库的 set_mode 直接改 CR1 的 CPOL、CPHA 两位；HAL 把这两个参数并进 Init 结构体，CPOL 取 SPI_POLARITY_LOW/HIGH、CPHA 取 SPI_PHASE_1EDGE/2EDGE，再重新 HAL_SPI_Init。模式 0 就是低空闲、第一边沿采样，和积木里两个参数都填 0 等价。 

#### 二、硬件 SPI 单字节收发 
 【调用链速览】图形块 → 生成的 C++ → HARDSPI::wr_data() → 轮询 SR.TXE / SR.RXNE → 读、写 SPI->DR 。三个积木里，全双工是核心，另两个都调用它。 
 5 全双工收发一个字节 
 【积木】发送一个字节的同时返回本次收到的字节，用于全双工交换。 
 
 【图形块生成的源码】 
 uint8_t received = hardspi2.wr_data(0x90); 
 函数说明 ：发送一个字节，同时返回同一轮时钟从 MISO 收到的字节。需要在写命令的同时读取器件回送值，或实现自定义全双工协议时使用。 
 • dat ：本轮 MOSI 要送出的 8 位字节。 
 • 返回值 ：返回本轮从 MISO 收到的 uint8_t 值，范围 0～255。当前实现未初始化、DMA 活动或等待超时也返回 0，因此 0 既可能是实际接收值，也可能是这些条件下的返回值；它不是独立的状态码。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 uint8_t HARDSPI::wr_data(uint8_t dat)
{
 if (_spi == NULL || _dmaActive) return 0;

 uint32_t timeout = SPI_TIMEOUT_DEF;
 while(!(_spi->SR & SPI_SR_TXE)) {
 if(--timeout == 0) return 0;
 }
 _spi->DR = dat;

 timeout = SPI_TIMEOUT_DEF;
 while(!(_spi->SR & SPI_SR_RXNE)) {
 if(--timeout == 0) return 0;
 }
 return (uint8_t)_spi->DR;
} 
 【代码怎么走通】 
 ① 未初始化或 DMA 活动中直接返回 0，不做任何传输。 
 ② 先等 SR.TXE 置 1（发送缓冲区空），超时计数递减到 0 也返回 0；等到后把 dat 写进 DR，硬件开始逐位移出。 
 ③ 再等 SR.RXNE 置 1（接收缓冲区非空），同样带超时；等到后读 DR 并强转 uint8_t 返回。这一步读到的就是同一轮 8 个时钟从 MISO 移进来的字节。 
 ④ 发送和接收共用 8 个 SCK 脉冲，所以“写一个字节”和“读一个字节”其实都做了全双工交换，区别只是要不要用收到的值。 
 【注意点】 
 — 返回值 0 有两种可能：真的收到 0x00，或未初始化/DMA 活动/等待超时。它是数据值，不是状态码，不要拿 0 判断成败。 
 — 超时上限 SPI_TIMEOUT_DEF = 10000 次循环。时钟没开、从机不拉 MISO 时会等满超时再返回 0，排查时要想到这条路径。 
 — 库函数不控制片选。要先由 GPIO 积木把 PB12 拉低选中 Flash，再调 wr_data。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SPI->SR.TXE 
 等到 1 
 发送缓冲区空，可写 DR 
 
 SPI->DR 
 写入 dat 
 启动一字节发送 
 
 SPI->SR.RXNE 
 等到 1 
 接收缓冲区非空，可读 DR 
 
 SPI->DR 
 读出 
 取回本轮 MISO 收到的字节 
 
 【换成 HAL 库怎么写】HAL 用 HAL_SPI_TransmitReceive 一次完成全双工 
 uint8_t tx = 0x90, rx = 0;
HAL_SPI_TransmitReceive(&hspi2, &tx, &rx, 1, 100); 
 HAL_SPI_TransmitReceive 内部同样轮询 TXE/RXNE 再读写 DR，只是把超时换成了毫秒参数。返回值是 HAL 状态码，收到的字节在 rx 里，不要拿返回状态当接收数据——这和天问库 wr_data 直接把 MISO 字节当返回值不同。 
 6 发送一个字节 
 【积木】发送一个字节，本次同时收到的数据不作为积木输出。 
 
 【图形块生成的源码】 
 hardspi2.write_data(0x90); 
 函数说明 ：只关心发送内容时调用。它内部执行一次 wr_data 并舍弃同一轮收到的字节，适合命令、地址或占位字节的发送阶段。 
 • dat ：要发送的 8 位字节。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 void HARDSPI::write_data(uint8_t dat)
{
 (void)wr_data(dat);
} 
 【代码怎么走通】 
 ① 函数体只有一句：调 wr_data(dat) 并把返回值丢掉。 
 ② 时序和全双工那块完全一样——照样发 8 位、收 8 位，只是收到的字节不返回给调用者。 
 ③ 发命令、发地址、发哑元这些只关心“送出去”的阶段用这个积木，代码更简洁。 
 【注意点】 
 — 丢掉接收值不等于没有接收。从机仍在往 MISO 送数据，只是程序不读那一次的结果。 
 — 它不能报告失败： wr_data 超时返回 0 被一并丢弃，发命令阶段若从机没准备好，程序看不出异常。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SPI->SR.TXE / SPI->DR 
 等到 1 / 写入 dat 
 由 wr_data() 完成发送 
 
 SPI->SR.RXNE / SPI->DR 
 等到 1 / 读出丢弃 
 同一轮接收被舍弃 
 
 【换成 HAL 库怎么写】HAL 用 HAL_SPI_Transmit 只发不收 
 uint8_t cmd = 0x90;
HAL_SPI_Transmit(&hspi2, &cmd, 1, 100); 
 HAL_SPI_Transmit 只把 tx 送出去，同一轮 MISO 收到的字节被丢弃，对应 write_data 的语义。它内部仍是等 TXE、写 DR、等结束，只是多了句柄和超时；换成 HAL 就不用自己写那几个 while。 
 7 读取一个字节 
 【积木】读取一个字节；主机在读取期间发送哑元字节提供时钟。 
 
 【图形块生成的源码】 
 uint8_t high = hardspi2.read_data(); 
 函数说明 ：从从机读取一个字节，同时由主机发送 0xFF 哑元以产生时钟。外部 Flash 在命令和地址阶段完成后，用它依次读取 ID 高、低字节。 
 • 返回值 ：返回本轮接收的 uint8_t 值。当前实现调用 wr_data(0xFF)，所以未初始化、DMA 活动或等待超时时也可能得到 0；0 同样可为实际数据值。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 uint8_t HARDSPI::read_data(void)
{
 return wr_data(0xFF);
} 
 【代码怎么走通】 
 ① 函数体只有一句： return wr_data (0xFF)。 
 ② 0xFF ——主机本身不发有意义的数据，但 SPI 是全双工，要产生 8 个 SCK 时钟从机才会把一位数据放到 MISO 上。 
 ③ 发出的 0xFF 被从机忽略，同一轮 MISO 收到的字节作为本函数返回值。读 ID 高、低字节时连续调两次即可。 
 【注意点】 
 — 读之前必须先发完命令和地址（如 0x90 + 三个 0 字节），否则 Flash 还没进入数据输出阶段，读到的是无效值。 
 — 和 wr_data 一样，返回 0 也可能是超时或 DMA 活动，不是独立状态码。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SPI->DR 
 写入 0xFF 
 哑元，产生 8 个 SCK 时钟 
 
 SPI->SR.RXNE / SPI->DR 
 等到 1 / 读出 
 取回 Flash 输出的字节 
 
 【换成 HAL 库怎么写】HAL 用 Receive，内部自动发哑元 
 uint8_t data = 0;
HAL_SPI_Receive(&hspi2, &data, 1, 100); 
 HAL_SPI_Receive 在非接收期间自动往 DR 写 0xFF 之类的哑元来产生时钟，语义与 read_data() 一致。传入的超时值是整段接收的总上限，不是每字节的等待时间。 

#### 三、软件 SPI 单字节收发 
 【调用链速览】图形块 → 生成的 C++ → SOFTSPI::begin/wr_data → GPIO 的 BSRR/BRR/IDR 逐位翻转。这一组完全不碰 SPI 外设寄存器，时序由软件循环产生。 
 8 初始化软件 SPI 
 【积木】指定 SCK、MOSI、MISO 三个 GPIO 引脚并初始化软件 SPI。 
 
 【图形块生成的源码】 
 SOFTSPI_PB13_PB15_PB14.begin(PB13, PB15, PB14); 
 生成器这里有个细节：它会自动声明一个对象，名字由三个引脚拼出来，所以看到的不是简单的 softspi。 
 函数说明 ：选择三个 GPIO 实现软件时钟、输出和输入。需要复用非硬件 SPI 引脚或演示逐位时序时先调用；本工程软件实现按模式0、最高位先传输。 
 • sckpin ：SCK 时钟脚，例如 PB13。 
 • mosipin ：MOSI 主机输出脚，例如 PB15。 
 • misopin ：MISO 主机输入脚，例如 PB14。 
 【天问库源码】 lib/APM32F1xx_SOFTSPI.h 
 void SOFTSPI::begin(uint8_t sckpin, uint8_t mosipin, uint8_t misopin)
{
 uint32_t reg_value;
 const uint32_t config_out = 0x03; /* 推挽输出 50MHz: MODE=11, CNF=00 */
 const uint32_t config_in = 0x04; /* 浮空输入: MODE=00, CNF=01 */
 ...
 SCK_GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[sckpin];
 SI_GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[mosipin];
 SO_GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[misopin];
 sck_position = DIGITAL_PIN_NUM[sckpin];
 si_position = DIGITAL_PIN_NUM[mosipin];
 so_position = DIGITAL_PIN_NUM[misopin];
 GPIO_EnablePortClock(SCK_GPIOx);
 GPIO_EnablePortClock(SI_GPIOx);
 GPIO_EnablePortClock(SO_GPIOx);
 reg_value |= (config_out << (sck_position * 4));
 SCK_GPIOx->CRL = reg_value;
 reg_value |= (config_out << ((sck_position - 8) * 4));
 SCK_GPIOx->BRR = (1U << sck_position);
 reg_value |= (config_out << (si_position * 4));
 SI_GPIOx->CRL = reg_value;
 reg_value |= (config_out << ((si_position - 8) * 4));
 reg_value |= (config_in << (so_position * 4));
 SO_GPIOx->CRL = reg_value;
 reg_value |= (config_in << ((so_position - 8) * 4));
 ...
 }
} 
 【代码怎么走通】 
 ① 先用 DIGITAL_PIN_PORT / DIGITAL_PIN_NUM 两个表，把 SCK、MOSI、MISO 三个引脚号换成对应的 GPIO 端口和位号。 
 ② 调 GPIO_EnablePortClock 把三个端口的时钟打开——和硬件 SPI 一样，时钟没开写寄存器不生效。 
 ③ 把 SCK、MOSI 配成推挽输出（CNF=00/MODE=11）、MISO 配成浮空输入（CNF=01/MODE=00）。引脚号小于 8 写 CRL，否则写 CRH，这是 STM32/APM32 低位/高位配置寄存器的分界。 
 ④ 按 CPOL=0 用 BRR 把 SCK 拉到空闲低电平，MOSI 也默认拉低，之后位翻转函数就能直接操作这些端口。 
 【注意点】 
 — 模式固定为 0（头文件宏 SOFTSPI_CPOL / SOFTSPI_CPHA 都是 0），没有 set_mode ，不能像硬件 SPI 那样切模式。 
 — SOFTSPI_DELAY_USEC 宏默认 0，即不额外延时；要兼容很慢的从机可以调大这个宏降速。 
 — 三个引脚可以任意选，不必是硬件 SPI 的固定脚——这正是软件 SPI 存在的意义。本章范例仍用 PB13/14/15，是为了和硬件范例同接线便于对比。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC（经 GPIO_EnablePortClock） 
 对应端口位=1 
 开 SCK/MOSI/MISO 所在 GPIO 时钟 
 
 GPIOx->CRL 或 CRH 
 0x03 
 SCK/MOSI 推挽输出 50 MHz 
 
 GPIOx->CRL 或 CRH 
 0x04 
 MISO 浮空输入 
 
 SCK_GPIOx->BRR 
 1<<位号 
 SCK 空闲拉低（CPOL=0） 
 
 SI_GPIOx->BRR 
 1<<位号 
 MOSI 默认输出低 
 
 【换成 HAL 库怎么写】软件 SPI 在 HAL 里没有对应积木 
 软件 SPI 的本质是软件翻转 GPIO，HAL 库不提供“软件 SPI”外设——这段逻辑若照搬到 HAL，就是自己调 HAL_GPIO_WritePin / HAL_GPIO_ReadPin 手写位循环。真要用 HAL 做同样的事，通常直接换回硬件 SPI2 初始化（见第 1 块）。 
 9 软件发送一个字节 
 【积木】用指定的三个 GPIO 引脚发送一个字节。 
 
 【图形块生成的源码】 
 SOFTSPI_PB13_PB15_PB14.write_data(0x90); 
 函数说明 ：只发送一个软件 SPI 字节并忽略同时收到的数据。适合命令、地址和不需处理返回字节的阶段。 
 • data ：MOSI 要发出的 8 位数据。 
 【天问库源码】lib/APM32F1xx_SOFTSPI.h 
 void SOFTSPI::write_data(uint8_t data)
{
 (void)wr_data(data);
} 
 真正产生时序的是 wr_data()，write_data() 只是丢掉它的接收值： 
 uint8_t SOFTSPI::wr_data(uint8_t data)
{
 ...
 for(uint8_t i = 0; i < 8; i++)
 SCK_GPIOx->BRR = (1U << sck_position);
 SCK_GPIOx->BSRR = (1U << sck_position);
 if(data & 0x80) {
 SI_GPIOx->BSRR = (1U << si_position);
 SI_GPIOx->BRR = (1U << si_position);
 data <<= 1;
 SCK_GPIOx->BSRR = (1U << sck_position);
 SCK_GPIOx->BRR = (1U << sck_position);
 rx_byte <<= 1;
 if((SO_GPIOx->IDR & (1U << so_position)) != 0) {
 rx_byte |= 0x01;
 SCK_GPIOx->BRR = (1U << sck_position);
 SCK_GPIOx->BSRR = (1U << sck_position);
 ...
 return rx_byte;
} 
 【代码怎么走通】 
 ① write_data() 调 wr_data(dat) 并丢掉返回值，时序与“全双工收发”一致。 
 ② wr_data() 用 for 循环做 8 次：先把 SCK 拉到空闲电平并稍作延时（建立数据）。 
 ③ 取 data 最高位（data & 0x80），决定 MOSI 输出高或低，然后 data <<= 1 准备下一位——这就是“最高位先发”。 
 ④ 把 SCK 翻到有效电平（上升沿），从机在这时采样 MOSI；再读 MISO 的 IDR 输入位，左移进 rx_byte。 
 ⑤ 8 位结束后把 SCK 拉回空闲电平，返回 rx_byte 。 write_data() 不用这个返回值。 
 【注意点】 
 — 时序靠循环和 delayMicroseconds 堆出来，不依赖任何硬件 SPI 寄存器； SOFTSPI_DELAY_USEC=0 时速度完全由指令周期决定。 
 — 每发一位同时采一位 MISO，所以 write_data 也在读，只是把结果丢了。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SCK_GPIOx->BRR / BSRR 
 1<<位号 
 逐位拉低/拉高 SCK，产生时钟 
 
 SI_GPIOx->BSRR / BRR 
 1<<位号 
 按 data 最高位输出 MOSI 
 
 SO_GPIOx->IDR 
 读位 
 采样 MISO 输入位 
 
 【换成 HAL 库怎么写】HAL 无软件 SPI，逐位翻转自己写循环 
 // HAL 无“软件 SPI”，逐位翻转等价于自己写循环：
HAL_GPIO_WritePin(GPIOB, GPIO_PIN_13, GPIO_PIN_RESET); // SCK 空闲
if (data & 0x80)
 HAL_GPIO_WritePin(GPIOB, GPIO_PIN_15, GPIO_PIN_SET); // MOSI
else
 HAL_GPIO_WritePin(GPIOB, GPIO_PIN_15, GPIO_PIN_RESET);
HAL_GPIO_WritePin(GPIOB, GPIO_PIN_13, GPIO_PIN_SET); // 上升沿
bit = HAL_GPIO_ReadPin(GPIOB, GPIO_PIN_14); // MISO 
 天问库的 SOFTSPI 把位循环封装好了，HAL 下没有现成积木，只能按同样的时序手写：先把 MOSI 放到线上，再翻转 SCK 产生边沿，然后在另一边沿读 MISO。代码变长，但拨动的仍是那几个 GPIO 位，和寄存器落点一节看到的是同一组开关。 
 10 软件读取一个字节 
 【积木】用指定的三个 GPIO 引脚读取一个字节。 
 
 【图形块生成的源码】 
 uint8_t value = SOFTSPI_PB13_PB15_PB14.read_data(); 
 函数说明 ：软件 SPI 读取一个字节；内部通过发送 0xFF 哑元来产生八个 SCK 时钟。器件进入数据输出阶段后连续调用。 
 • 返回值 ：返回 MISO 上采集到的 uint8_t 字节，范围 0～255。它是数据值，不是传输状态。 
 【天问库源码】 lib/APM32F1xx_SOFTSPI.h 
 uint8_t SOFTSPI::read_data()
{
 return wr_data(0xFF);
} 
 同样落到 wr_data() 的逐位循环（见第 9 块），只是这里把返回值交给调用者： 
 uint8_t SOFTSPI::wr_data(uint8_t data)
{
 ...
 return rx_byte;
} 
 【代码怎么走通】 
 ① read_data() 只有一句： return wr_data (0xFF)。 
 ② 0xFF 是无用数据。主机靠发出 8 位（全是 1）产生 SCK 时钟，从机才会在 MISO 上逐位给出数据。 
 ③ wr_data 的 8 次循环同时采样 MISO，把采到的位拼成 rx_byte 返回——这就是读到的字节。 
 【注意点】 
 — 和硬件 read_data 一样，读之前要先发完命令与地址，否则读到无效值。 
 — 软件时序没有超时机制：从机一直不响应，循环照样跑完 8 次，只是读到的数据无意义。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SCK_GPIOx->BRR / BSRR 
 1<<位号 
 软件产生 8 个时钟 
 
 SI_GPIOx->BSRR 
 1<<位号 
 输出哑元 0xFF（全 1） 
 
 SO_GPIOx->IDR 
 读位 
 采样 MISO 得到数据位 
 
 【换成 HAL 库怎么写】HAL 无软件 SPI 读积木 
 // 等价做法：逐位读 MISO（HAL_GPIO_ReadPin），或改用硬件 SPI：
uint8_t data = 0;
HAL_SPI_Receive(&hspi2, &data, 1, 100); 
 软件读取要逐位读 MISO（ HAL_GPIO_ReadPin ）；若手上已有硬件 SPI2，更省事的做法是改用 HAL_SPI_Receive 让外设自动产生时钟，写入同名数组。两种路径读到的字节相同，区别只在于时钟由 GPIO 循环还是 SPI 外设产生。 

#### 四、硬件 SPI DMA 批量传输 
 【调用链速览】图形块 → 生成的 C++ → HARDSPI 的 DMA 接口 → DMA_Claim / DMA_PeripheralTransferStart → SPI->CR2 的 RXDMAEN/TXDMAEN → SPI->DR 。三个传输积木最终都汇到私有的 transferDMA() 。 
 11 DMA 发送数组 
 【积木】通过硬件 SPI DMA 从字节数组发送指定数量的数据。 
 
 【图形块生成的源码】 
 hardspi2.writeDMA((const uint8_t *)txBuf, (uint16_t)(4), 0U, 0, 0); 
 函数说明 ：由 DMA 连续发送一段字节；SPI 仍是全双工，接收数据由内部哑元变量承接并丢弃。适合批量输出命令后续的数据流，启动后发送数组保持有效。 
 • buffer ：持续有效的发送数组首地址。 
 • count ：发送字节数，至少 1。 
 • circular ：0 表示传完一次结束，非零表示循环传输。 
 • callback ：可选 DMA 事件回调，默认 0。 
 • userData ：回调附带的用户指针，默认 0。 
 • 返回值 ： APM32_DMA_OK(0) 表示任务已启动；-1 表示未初始化、指针或长度无效，-2 表示 DMA 正忙，-4 表示所选外设没有可用映射；资源申请或配置也会返回相应负值 DMA 结果。完成状态另查 dmaActive 与 dmaLastResult 。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 int HARDSPI::writeDMA(const uint8_t *buffer, uint16_t count,
 uint8_t circular, APM32_DMA_Callback callback,
 void *userData)
{
 return transferDMA(buffer, NULL, count, circular, callback, userData);
} 
 它转调私有函数 transferDMA() ，把 rxBuffer 传 NULL——接收数据由内部哑元变量承接： 
 int HARDSPI::transferDMA(const uint8_t *txBuffer, uint8_t *rxBuffer,
 uint16_t count, uint8_t circular,
 APM32_DMA_Callback callback, void *userData)
{
 ...
 if (_spi == NULL || count == 0U ||
 if (_dmaActive) {
 if (!getDMAChannels(&_rxDmaChannel, &_txDmaChannel)) {
 result = DMA_Claim(_rxDmaChannel, APM32_DMA_OWNER_SPI);
 if (result != APM32_DMA_OK) {
 result = DMA_Claim(_txDmaChannel, APM32_DMA_OWNER_SPI);
 if (result != APM32_DMA_OK) {
 discarded = _spi->DR;
 _dmaCount = count;
 rxMemory = rxBuffer != NULL ? (void *)rxBuffer : (void *)&_dmaDummyRx;
 txMemory = txBuffer != NULL ? (void *)txBuffer : (void *)&_dmaDummyTx;
 result = DMA_PeripheralTransferStart(
 if (result != APM32_DMA_OK) {
 result = DMA_PeripheralTransferStart(
 if (result != APM32_DMA_OK) {
 _spi->CR2 |= SPI_CR2_RXDMAEN | SPI_CR2_TXDMAEN;
 ...
 _dmaResult = APM32_DMA_OK;
 return APM32_DMA_OK;
} 
 【代码怎么走通】 
 ① writeDMA() 只有一句： return transferDMA(buffer, NULL, count, circular, callback, userData) 。发送数组给 txBuffer ，接收数组传 NULL 。 
 ② transferDMA() 先做参数检查：未初始化、count 为 0、两数组都空都返回错误码；DMA 正忙返回 BUSY；找不到通道映射返回 UNSUPPORTED 。 
 ③ 申请 RX、TX 两个 DMA 通道；申请失败时逐个归还已申请的，避免通道泄漏。 
 ④ 读一次 DR 和 SR 丢弃，清掉上一轮残留的接收/溢出状态，再记录 count、循环标志、回调。 
 ⑤ rxBuffer 为 NULL ， rxMemory 指向内部 _dmaDummyRx ； txBuffer 有效， txMemory 指向发送数组。于是 RX 通道把收到的数据丢进哑元变量，TX 通道把数组发出去。 
 ⑥ 两路 DMA 都配置好后置 CR2 的 RXDMAEN/TXDMAEN ，SPI 开始用 DMA 搬运。返回 APM32_DMA_OK 只表示“启动成功”。 
 【注意点】 
 — 启动后发送数组必须一直有效到 DMA 结束，中途不要释放或改写，否则 DMA 读到的数据不可控。 
 — 即使只发不收，SPI 全双工仍占用 RX 通道收哑元； dmaRemaining() 读的也是 RX 通道计数，用来看进度。 
 — 返回 0 只是启动成功，不代表传完。要确认完成得看 dmaActive() 变 false 或 dmaLastResult() 。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DMA 通道 CCR 
 由 DMA_PeripheralTransferStart 配置 
 申请并启动 RX/TX 两路 DMA 
 
 SPI->DR 
 读一次丢弃 
 清残留接收/溢出状态 
 
 SPI->CR2.RXDMAEN / TXDMAEN 
 1 
 打开 SPI 的 DMA 请求 
 
 【换成 HAL 库怎么写】HAL 用 HAL_SPI_Transmit_DMA 
 uint8_t txBuf[4] = {0x90, 0, 0, 0};
HAL_SPI_Transmit_DMA(&hspi2, txBuf, 4); 
 HAL 的 DMA 版本内部同样申请 DMA 通道、开 CR2 的 TXDMAEN，并用传输完成回调代替这里的 callback 参数。启动后立即返回，发送数组要保持有效直到回调触发；完成状态查 HAL_SPI_GetState，不能用返回值判断。 
 12 DMA 接收数组 
 【积木】通过硬件 SPI DMA 接收指定数量的数据到字节数组。 
 
 【图形块生成的源码】 
 hardspi2.readDMA((uint8_t *)rxBuf, (uint16_t)(4), 0U, 0, 0); 
 函数说明 ：由 DMA 接收一段连续字节，同时主机自动反复发送 0xFF 哑元以提供时钟。器件已进入数据输出阶段后使用，接收数组在 DMA 完成前保持有效。 
 • buffer ：接收数组首地址，容量至少 count 字节。 
 • count ：要接收的字节数，至少 1。 
 • circular ：0 为单次，非零为循环。 
 • callback ：可选 DMA 回调。 
 • userData ：传给回调的用户指针。 
 • 返回值 ：APM32_DMA_OK（0）表示接收 DMA 已启动；-1、-2、-4 及资源错误的含义与 writeDMA 相同。返回 0 只说明启动，结束后再读取数组。 
 【天问库源码】 lib/APM32F1xx_HARDSPI.h 
 int HARDSPI::readDMA(uint8_t *buffer, uint16_t count,
 uint8_t circular, APM32_DMA_Callback callback,
 void *userData)
{
 return transferDMA(NULL, buffer, count, circular, callback, userData);
} 
 同样落到 transferDMA()，这次把 txBuffer 传 NULL——主机自动反复发哑元提供时钟： 
 int HARDSPI::readDMA(uint8_t *buffer, uint16_t count,
 uint8_t circular, APM32_DMA_Callback callback,
 void *userData)
{
 return transferDMA(NULL, buffer, count, circular, callback, userData);
} 
 【代码怎么走通】 
 ① readDMA() 只有一句： return transferDMA(NULL, buffer, count, circular, callback, userData) 。接收数组给 rxBuffer ，发送数组传 NULL 。 
 ② transferDMA() 里 txBuffer 为 NULL ， txMemory 指向内部 _dmaDummyTx（初值 0xFF）。TX 通道持续把 0xFF 送出，产生 SCK 时钟。 
 ③ rxBuffer 有效，rxMemory 指向调用者的接收数组，RX 通道把 MISO 上移进来的字节写进去。 
 ④ 其余流程与 DMA 发送一致：申请通道、清残留状态、置 CR2 的 RXDMAEN/TXDMAEN、启动 DMA。 
 【注意点】 
 — 接收数组在 DMA 完成前必须保持有效，且容量不小于 count。 
 — 调用前 Flash 要已进入数据输出阶段（命令和地址已发完），否则 DMA 收到的全是无效数据。 
 — 内部哑元 _dmaDummyTx 初值是 0xFF，正好充当读取时钟用的哑元字节。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DMA 通道 CCR 
 由 transferDMA 配置 
 申请并启动 RX/TX 两路 DMA 
 
 SPI->CR2.RXDMAEN / TXDMAEN 
 1 
 打开 SPI 的 DMA 请求 
 
 内部 _dmaDummyTx 
 0xFF 
 TX 通道发出的哑元，产生时钟 
 
 【换成 HAL 库怎么写】HAL 用 HAL_SPI_Receive_DMA 
 uint8_t rxBuf[4];
HAL_SPI_Receive_DMA(&hspi2, rxBuf, 4); 
 HAL_SPI_Receive_DMA 内部同样用哑元维持时钟，把收到的字节写进 rxBuf。启动返回 HAL_OK 只说明任务已排队，和天问库返回 APM32_DMA_OK 是同一层含义；真正的完成要看回调或 GetState。 
 13 DMA 同时收发 
 【积木】用 DMA 同时发送和接收等长字节序列。 
 
 【图形块生成的源码】 
 hardspi2.transferDMA((const uint8_t *)txBuf, (uint8_t *)rxBuf, (uint16_t)(4), 0U, 0, 0); 
 函数说明 ：让 DMA 同时处理发送数组和接收数组，一轮传输中两路都推进 count 个字节。需要保留每个命令字节对应的回送数据时使用；只给发送或只给接收数组时分别相当于 writeDMA 或 readDMA。 
 • txBuffer ：发送数组；若为 0，内部以 0xFF 哑元发送。 
 • rxBuffer ：接收数组；若为 0，接收字节丢弃。两者不能同时为 0。 
 • count ：同步交换的字节数，至少 1。 
 • circular ：0 为单次传输，非零为循环。 
 • callback ：可选 DMA 事件回调。 
 • userData ：回调用户指针。 
 • 返回值 ：APM32_DMA_OK（0）表示双通道 DMA 已启动；-1 表示对象、指针组合或 count 无效，-2 表示已有 DMA 活动，-4 表示通道映射不支持；DMA 资源申请与配置还可返回其他负值。 
 【天问库源码】lib/APM32F1xx_HARDSPI.h 
 int HARDSPI::transferDMA(const uint8_t *txBuffer, uint8_t *rxBuffer,
 uint16_t count, uint8_t circular,
 APM32_DMA_Callback callback, void *userData)
{
 ...
 if (_spi == NULL || count == 0U ||
 if (_dmaActive) {
 if (!getDMAChannels(&_rxDmaChannel, &_txDmaChannel)) {
 result = DMA_Claim(_rxDmaChannel, APM32_DMA_OWNER_SPI);
 if (result != APM32_DMA_OK) {
 result = DMA_Claim(_txDmaChannel, APM32_DMA_OWNER_SPI);
 if (result != APM32_DMA_OK) {
 discarded = _spi->DR;
 _dmaCount = count;
 rxMemory = rxBuffer != NULL ? (void *)rxBuffer : (void *)&_dmaDummyRx;
 txMemory = txBuffer != NULL ? (void *)txBuffer : (void *)&_dmaDummyTx;
 result = DMA_PeripheralTransferStart(
 if (result != APM32_DMA_OK) {
 result = DMA_PeripheralTransferStart(
 if (result != APM32_DMA_OK) {
 _spi->CR2 |= SPI_CR2_RXDMAEN | SPI_CR2_TXDMAEN;
 ...
 _dmaResult = APM32_DMA_OK;
 return APM32_DMA_OK;
} 
 【代码怎么走通】 
 ① 这是三个 DMA 积木里最原始的那个——writeDMA 和 readDMA 都是包一层它。它同时接收 txBuffer 和 rxBuffer。 
 ② 参数检查、申请通道、清残留状态的步骤与前两块相同。 
 ③ rxMemory 指向调用者的接收数组，txMemory 指向调用者的发送数组：两路 DMA 在同一轮 count 个字节里同步推进，每个发送字节都对应一个收到的字节。 
 ④ 置 CR2 的 RXDMAEN/TXDMAEN 启动；任一路 DMA 配置失败都会归还已申请的通道并报错。 
 【注意点】 
 — 两个数组都要有效且长度不小于 count，否则 DMA 会越界读写。 
 — txBuffer 和 rxBuffer 用 const / 非 const 区分读写意图，但底层是同一组 SPI 时钟，不能理解成两次独立传输。 
 — 回调 callback 在 RX 完成时触发（非循环模式），循环模式下则每次完成都通知。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DMA 通道 CCR 
 由 transferDMA 配置 
 申请并启动 RX/TX 两路 DMA 
 
 SPI->DR 
 读一次丢弃 
 清残留接收/溢出状态 
 
 SPI->CR2.RXDMAEN / TXDMAEN 
 1 
 打开 SPI 的 DMA 请求 
 
 【换成 HAL 库怎么写】HAL 用 HAL_SPI_TransmitReceive_DMA 
 uint8_t txBuf[4] = {0x90, 0, 0, 0};
uint8_t rxBuf[4];
HAL_SPI_TransmitReceive_DMA(&hspi2, txBuf, rxBuf, 4); 
 HAL_SPI_TransmitReceive_DMA 一次调用同时启动两路 DMA，语义与 transferDMA 完全对应；只发或只收时分别退回 Transmit_DMA / Receive_DMA。两个数组都要保持有效到回调触发，否则 DMA 会读到已被覆盖的内容。 
 14 停止 DMA 传输 
 【积木】停止所选硬件 SPI 的 DMA 传输。 
 
 【图形块生成的源码】 
 hardspi2.stopDMA(); 
 函数说明 ：取消正在进行的 DMA 任务并释放 RX/TX 两个 DMA 通道。需要结束循环传输或更换数组时调用。 
 • 返回值 ：返回 APM32_DMA_OK（0），表示停止调用完成；手动停止后 dmaLastResult 记录传输中止状态，应结合主动停止这一操作理解。 
 【天问库源码】lib/APM32F1xx_HARDSPI.h 
 int HARDSPI::stopDMA(void)
{
 if (!_dmaActive) return APM32_DMA_OK;
 finishDMA(APM32_DMA_EVENT_ERROR, false);
 return APM32_DMA_OK;
} 
 它调私有 finishDMA()，那是真正清理的地方： 
 void HARDSPI::finishDMA(APM32_DMA_Event event, bool notify)
{
 ...
 _spi->CR2 &= ~(SPI_CR2_RXDMAEN | SPI_CR2_TXDMAEN);
 (void)DMA_Stop(_rxDmaChannel, APM32_DMA_OWNER_SPI);
 (void)DMA_Stop(_txDmaChannel, APM32_DMA_OWNER_SPI);
 (void)DMA_Release(_rxDmaChannel, APM32_DMA_OWNER_SPI);
 (void)DMA_Release(_txDmaChannel, APM32_DMA_OWNER_SPI);
 _dmaActive = false;
 _dmaCount = 0U;
 _dmaResult = (event == APM32_DMA_EVENT_COMPLETE) ?
 APM32_DMA_OK : APM32_DMA_ERROR_TRANSFER;
 ...
} 
 【代码怎么走通】 
 ① stopDMA() 先看 _dmaActive：没在跑就直接返回 OK。 
 ② 在跑就用 APM32_DMA_EVENT_ERROR 调 finishDMA()，notify 传 false——主动停止不触发用户回调。 
 ③ finishDMA() 清 CR2 的 DMA 使能位，停止并释放 RX/TX 两个通道，清 _dmaActive 与 _dmaCount。 
 ④ 因为传的是 ERROR 事件，_dmaResult 被写成 APM32_DMA_ERROR_TRANSFER。主动停止后读 dmaLastResult() 会看到这个“中止”状态。 
 【注意点】 
 — 主动 stopDMA() 会把结果标记成 ERROR_TRANSFER，这是“被中止”而不是“传输出错”，读 dmaLastResult() 时要结合自己调过 stop 这个事实理解。 
 — 循环 DMA 模式下必须主动 stop 才会结束，否则 DMA 会一直循环。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 SPI->CR2.RXDMAEN / TXDMAEN 
 0 
 关闭 SPI 的 DMA 请求 
 
 DMA 通道 
 Stop + Release 
 停止并归还 RX/TX 通道 
 
 【换成 HAL 库怎么写】HAL 用 Abort 中止当前传输 
 HAL_SPI_Abort(&hspi2); // 中止当前 SPI 传输并停止 DMA 
 天问库的 stopDMA 释放 RX/TX 两个通道并记录中止状态；HAL 对应的是 HAL_SPI_Abort，它会中止当前 SPI 传输并释放 DMA。调用后 dmaLastResult 一类“最近结果”在 HAL 侧由 HAL_SPI_GetState 与 HAL_SPI_ErrorCallback 反映。 
 15 查询 DMA 状态 
 【积木】查询 DMA 是否运行、剩余字节数、当前索引或最近结果（下拉选择其中一项）。 
 
 【图形块生成的源码】 
 hardspi2.dmaActive() // 是否活动
hardspi2.dmaRemaining() // 剩余字节
hardspi2.dmaTransferIndex() // 本轮已推进位置
hardspi2.dmaLastResult() // 最近一次结果 
 函数说明 ：状态查询积木按所选项目调用对应接口。dmaActive 查看硬件 SPI 的 DMA 是否仍在运行，单次传输完成后再读取接收数组、或在下一次传输前确认状态时使用；dmaRemaining 读取当前一轮 DMA 尚未传输的字节数，用于显示批量传输进度，循环模式下每轮重新计数；dmaTransferIndex 查询 DMA 在本轮数组中已经推进的位置，用于按数组下标显示传输进度；dmaLastResult 在 DMA 结束后获取最近一次任务的结果，启动返回值用于判断能否开始、最近结果用于判断完成情况。 
 • 返回值 ：按所选项目不同——dmaActive 返回 true 表示 DMA 任务活动、false 表示未运行或已经结束，不表示已传字节数；dmaRemaining 返回 RX DMA 的剩余字节数、未活动时返回 0；dmaTransferIndex 活动期间返回 count-remaining、未活动/刚开始或剩余量为 0 时返回 0，循环模式下会回到起点而非累计字节数；dmaLastResult 返回 APM32_DMA_OK（0）表示最近一次任务正常完成或初始状态、APM32_DMA_ERROR_TRANSFER（-6）表示运行错误（也会在主动 stopDMA 后作为中止记录），启动阶段失败可保存其他负值结果。 
 【天问库源码】lib/APM32F1xx_HARDSPI.h 
 bool HARDSPI::dmaActive(void) const
{
 return _dmaActive;
}
uint16_t HARDSPI::dmaRemaining(void) const
{
 return _dmaActive ? DMA_GetRemaining(_rxDmaChannel) : 0U;
}
uint16_t HARDSPI::dmaTransferIndex(void) const
{
 uint16_t remaining;
 if (!_dmaActive || _dmaCount == 0U) return 0U;
 remaining = DMA_GetRemaining(_rxDmaChannel);
 if (remaining == 0U || remaining >= _dmaCount) return 0U;
 return (uint16_t)(_dmaCount - remaining);
}
int HARDSPI::dmaLastResult(void) const
{
 return _dmaResult;
} 
 【代码怎么走通】 
 ① dmaActive() 直接返回内部标志 _dmaActive，表示有没有一轮 DMA 在跑。 
 ② dmaRemaining() 在活动状态下读 RX 通道 DMA 的剩余计数；不活动时返回 0。虽然 writeDMA 是“只发”，SPI 全双工仍占用 RX 通道，所以用它看进度。 
 ③ dmaTransferIndex() 用 _dmaCount 减去剩余数算出已推进位置，并做了边界处理：剩余为 0、或不小于总数时都返回 0，避免越界或刚启动时的误读。 
 ④ dmaLastResult() 返回 _dmaResult：正常完成是 APM32_DMA_OK，运行错误或主动停止是 APM32_DMA_ERROR_TRANSFER。 
 【注意点】 
 — dmaRemaining() / dmaTransferIndex() 读的是 RX 通道，不是 TX。这是刻意选择——RX 计数器全程随全双工传输推进，能反映真实进度。 
 — dmaTransferIndex() 在“刚好传完”（remaining=0）时返回 0，不是 count。循环模式下位置会回到起点，它不是累计字节数。 
 — dmaActive() 变 false 只说明这轮结束，成没成还要看 dmaLastResult()。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 DMA 通道 CNDTR 
 DMA_GetRemaining 读取 
 取剩余传输计数 
 
 内部 _dmaActive / _dmaCount / _dmaResult 
 读取标志与计数 
 状态查询不拨动硬件，只读软件状态 
 
 【换成 HAL 库怎么写】HAL 用 GetState 与 DMA 剩余计数宏 
 HAL_SPI_StateTypeDef st = HAL_SPI_GetState(&hspi2);
if ((st & HAL_SPI_STATE_BUSY_TX) != 0U) { /* 仍在传输 */ }
uint32_t remaining = __HAL_DMA_GET_COUNTER(&hdma_spi2_rx); 
 HAL 用状态寄存器的 BUSY 位判断是否活动，用 __HAL_DMA_GET_COUNTER 读剩余计数；对应 dmaActive() 与 dmaRemaining()。最近一次结果则看 HAL_SPI_GetState 的错误位与 HAL_SPI_ErrorCallback——和 dmaLastResult 一样，都要在传输结束后读，启动返回值不能代替完成状态。 

## 14.5 AI Coding生成C++代码 

### 14.5.1 前言 
 前面几节按图形化范例走通了 SPI 读 Flash 的流程：拖积木、填四根引脚，命令字节与哑元字节的先后由积木内部安排，读者看到的是"填参数"而不是"时序过程"。14.4 节把库函数摊开，认出了硬件 SPI 的初始化与单字节收发，但一次完整识别要发哪几条命令、返回的字节怎样翻成芯片型号，仍散在各处。AI 编程助手提供了另一条路径：用自然语言把芯片、引脚、串口和"上电发一次"说清，读生成的源码与注释，再对照工程头文件和本章概念核验关键参数，就能在不逐位写寄存器的情况下完成一次完整识别。本节记录与助手的一次对话：提示词只给出芯片型号、四根 SPI 引脚、串口引脚和"尽量用中文"的要求；助手读入硬件 SPI 与串口两份模块文档，确认 SPI2 默认引脚正好是 PB13/14，写出纯 HAL 程序，上电打印 JEDEC ID、制造商与设备 ID、状态寄存器和 64 位唯一 ID。对话中的检索、编译、下载、实测输出与排错表都原样保留——容量代码怎样算出容量、为什么 0xAB 要放在最前面、读到 00 或 FF 该查什么，这些正是 14.1、14.2 两节概念的落地检验。14.5.3 节再把上述做法提炼为五个步骤，供读者迁移到新的命令组合。 

### 14.5.2 场景：硬件 SPI 读取外部 Flash 的全部型号信息 

#### 14.5.2.1 提示词与生成过程 
 提交的提示词把芯片、四根线、串口和发送次数一次说清，另外要求"尽量用中文"： 
 写一个APM32F103的程序，串口一PA9PA10返回外部FLASH的全部型号信息，外部FLASH的CS引脚是PB12，MISO是PB14，SCK是PB13，MOSI是PB15，采用硬件SPI读写，上电后发送一次，尽量用中文 
 它没有提时钟频率、工作模式和命令码。这不是遗漏：模式 0 的采样边沿在 14.1.3 讲过，0x90 的字节顺序在 14.1.4 画过，正好从生成结果里再认一遍；把参数全部写死的提示词看似严谨，实际会把最该学习的那一步替读者做掉。"尽量用中文"这一句反而决定了输出的形态：屏幕上不能只出现 EF、17 两个裸字节，而要有"Winbond 华邦""W25Qxx 系列"这样的句子——14.1.4 末尾讲过，型号文字是单片机查表后自行生成、再经串口发出的，这句要求正落在那里。 
 
 截图里助手先列出可用的硬件模块技能、读入硬件 SPI 与串口两份文档，确认 SPI2 默认引脚正好是 PB13/14，然后写码、编译、执行下载脚本。这条路径读者并不陌生——14.4 节刚读过这几个函数的原型，助手的检索与读者翻头文件是同一件事，只是快得多。 
 
 编译通过后，助手把硬件配置列成表：三根 SPI 线、片选、串口收发逐项对应。表末两条值得留意——SPI 模式 0、36 MHz 除以 8 得 4.5 MHz；串口用 vsnprintf 加 HAL_UART_Transmit 直接发出，不重定向工程里的 _write。后者看似只是写法差异，实际免去了工程配置里最容易出错的一环。 

#### 14.5.2.2 关键配置逐项看 
 助手接着给出上电后应看到的输出示例，一次打印完就进入空循环。先看这份示例，再回头核对代码里每条命令发了什么，更容易把字节和文字对上。 
 
 第一项，六根引脚的分工。PB13/SCK、PB15/MOSI 设为复用推挽，PB14/MISO 设为浮空输入，PB12/CS 设为普通推挽输出、初始拉高。为什么 CS 不用硬件 NSS：14.2.1 说过片选由 GPIO 控制，图形程序里数据传输与选中器件分开显示，代码里 hspi2.Init.NSS = SPI_NSS_SOFT 正是这句话的落实。为什么 MOSI 与 MISO 模式不同：主机只驱动 SCK 与 MOSI，MISO 由 Flash 驱动，主机侧自然配成输入。 
 第二项，模式 0 与分频。CLKPolarity 取 LOW、CLKPhase 取 1EDGE，即 SCK 空闲为低、第一个边沿采样，与 14.1.3 的表 12-1 一致；PCLK1 为 36 MHz，八分频后 SCK 为 4.5 MHz。分频只决定时钟快慢，不改变字节顺序；若要提高速率，须先确认所用 Flash 支持的最高 SCK。 
 第三项，高位先行。FirstBit 取 MSB，W25Q 系列的命令与地址都从最高位开始发，14.1.4 那张 0x90 字节顺序图正是按这个前提画的。若误设成 LSB，命令会被从机按相反顺序解读，读回的全是无效值。 
 第四项，五条命令的先后。0xAB 放在最前面，它既释放深度掉电又顺带返回设备 ID——芯片若处于掉电状态，后面的命令不会应答；0x9F 一条命令直接返回三字节 JEDEC ID，是最权威的型号信息；0x90 要跟三个地址字节 0x000000；0x05 与 0x35 分别读状态寄存器 1、2；0x4B 读 64 位唯一 ID，部分型号不支持。程序按这个顺序逐条发，每条各自拉低、拉高片选。 
 第五项，容量代码怎么变成容量。JEDEC 的第三个字节不是直接写多少 MB，而是 2 的指数：代码用 1 左移该字节得到字节数，再分别除以 1024、1048576、131072 得 KB、MB、Mbit。0x17 算出 8 MB，对应 W25Q64；0x18 算出 16 MB，对应 W25Q128。型号名由 Flash_ModelName 按"厂商码 + 容量代码"拼出，这是 14.1.4 那段查表过程的程序实现。 

#### 14.5.2.3 下载与查看输出 
 下载环节曾因串口未被识别而中断，助手列出检查项并给出处理方式；处理硬件连接后重试成功，问题不在代码。 
 
 烧录结果里芯片识别为高密度系列、512 KB Flash、64 KB RAM，写入 12996 字节，与 APM32F103ZET6 相符。助手接着给出三步查看输出：打开串口助手选 COM6、设 115200 8-N-1、按一次复位键——因为程序只在上电时发送一次，此刻早已经发完了。 

#### 14.5.2.4 完整源码与解读 
 程序全文如下。带着上一小节的输出示例读它，容易分清哪一段发命令、哪一段收字节、哪一段把数字翻成中文。 
 //======================================================================
// APM32F103 外部 SPI FLASH 型号信息读取（硬件 SPI2 + USART1 上报）
// 接线：
// 外部 Flash SCK <- PB13 (SPI2_SCK)
// 外部 Flash MISO -> PB14 (SPI2_MISO)
// 外部 Flash MOSI <- PB15 (SPI2_MOSI)
// 外部 Flash CS <- PB12 (普通 GPIO 推挽输出，软件片选，低电平选中)
// USART1 TX -> PA9 (接 USB-TTL 的 RX)
// USART1 RX <- PA10 (接 USB-TTL 的 TX)
// 说明：上电后读取并打印一次外部 Flash 的全部型号信息，随后程序停止。
//======================================================================

//====================== 头文件 ======================//
#include <APM32F103xx.h>
#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <stdarg.h>
#include <string.h>

//====================== 宏定义 ======================//
/* ---------- 外部 Flash 片选（软件控制） ---------- */
#define FLASH_CS_PORT GPIOB
#define FLASH_CS_PIN GPIO_PIN_12
#define FLASH_CS_LOW() HAL_GPIO_WritePin(FLASH_CS_PORT, FLASH_CS_PIN, GPIO_PIN_RESET)
#define FLASH_CS_HIGH() HAL_GPIO_WritePin(FLASH_CS_PORT, FLASH_CS_PIN, GPIO_PIN_SET)

/* ---------- SPI Flash 标准命令码 ---------- */
#define CMD_RELEASE_POWERDOWN 0xAB /* 释放深度掉电并读取设备 ID */
#define CMD_JEDEC_ID 0x9F /* 读取 JEDEC ID：制造商 + 存储类型 + 容量 */
#define CMD_MANU_DEVICE_ID 0x90 /* 读取制造商 / 设备 ID（需 3 字节地址 0x000000） */
#define CMD_READ_UNIQUE_ID 0x4B /* 读取 64 位唯一 ID（部分型号不支持） */
#define CMD_READ_STATUS1 0x05 /* 读取状态寄存器 1 */
#define CMD_READ_STATUS2 0x35 /* 读取状态寄存器 2（部分型号不支持） */

/* ---------- 调试串口参数 ---------- */
#define DEBUG_UART_BAUDRATE 115200U

//====================== 全局变量 ====================//
UART_HandleTypeDef huart1; /* 调试串口：USART1 PA9/PA10 */
SPI_HandleTypeDef hspi2; /* 外部 Flash 总线：SPI2 PB13/14/15 */

//====================== 函数声明 ====================//
static int UART1_Printf(const char *format, ...);
static HAL_StatusTypeDef UART1_Init(void);
static HAL_StatusTypeDef SPI2_Init(void);

static uint8_t Flash_ReadDeviceIdAb(void);
static void Flash_ReadJedecId(uint8_t *id);
static void Flash_ReadManuDeviceId(uint8_t *id);
static void Flash_ReadUniqueId(uint8_t *uid);
static uint8_t Flash_ReadStatus(uint8_t cmd);

static const char *Flash_VendorName(uint8_t manuId);
static const char *Flash_MemoryTypeName(uint8_t typeCode);
static void Flash_ModelName(uint8_t manuId, uint8_t capCode, char *out, size_t outSize);
static void Flash_PrintAllInfo(void);

//====================== 主程序 ======================//
int main(void)
{
 /* 纯 HAL 用法：只调用 HAL_Init() 建立 SysTick 1ms 时基 */
 HAL_Init();

 if (UART1_Init() != HAL_OK)
 {
 while (1) { }
 }

 if (SPI2_Init() != HAL_OK)
 {
 UART1_Printf("SPI2 初始化失败，请检查硬件！\r\n");
 while (1) { }
 }

 UART1_Printf("\r\n");
 UART1_Printf("========================================================\r\n");
 UART1_Printf(" APM32F103 外部 SPI FLASH 型号信息读取 \r\n");
 UART1_Printf("========================================================\r\n");
 UART1_Printf("调试串口 : USART1 PA9(TX) / PA10(RX) %u 8-N-1\r\n", DEBUG_UART_BAUDRATE);
 UART1_Printf("SPI 总线 : 硬件 SPI2 PB13(SCK) PB14(MISO) PB15(MOSI)\r\n");
 UART1_Printf("片选引脚 : PB12（普通 GPIO 推挽输出，低电平选中）\r\n");
 UART1_Printf("时钟速率 : PCLK1 36MHz / 8 = 4.5MHz，模式 0（CPOL=0, CPHA=0）\r\n");
 UART1_Printf("--------------------------------------------------------\r\n");

 /* 读取并打印全部型号相关信息 */
 Flash_PrintAllInfo();

 UART1_Printf("--------------------------------------------------------\r\n");
 UART1_Printf("信息已发送完成。按需求，程序仅在复位后输出一次。\r\n");
 UART1_Printf("如需重新读取，请按复位键或重新上电。\r\n");
 UART1_Printf("========================================================\r\n");

 while (1)
 {
 /* 只发送一次，此处不再做任何动作 */
 }

 return 0;
}

//====================== 函数实现 ====================//

/* -------------------- 串口打印实现 -------------------- */
/* 直接调用 HAL_UART_Transmit 输出，不依赖 newlib 的 _write() 重定向 */
static int UART1_Printf(const char *format, ...)
{
 char buffer[256];
 va_list args;
 int length;
 size_t sendLength;

 va_start(args, format);
 length = vsnprintf(buffer, sizeof(buffer), format, args);
 va_end(args);

 if (length <= 0)
 {
 return -1;
 }

 sendLength = (size_t)length;
 if (sendLength >= sizeof(buffer))
 {
 sendLength = sizeof(buffer) - 1U; /* 超长内容截断，保证末字节为 '\0' 之前的有效数据 */
 }

 if (HAL_UART_Transmit(&huart1, (uint8_t *)buffer,
 (uint16_t)sendLength, 1000U) != HAL_OK)
 {
 return -1;
 }

 return (int)sendLength;
}

/* -------------------- USART1 底层引脚配置 -------------------- */
extern "C" void HAL_UART_MspInit(UART_HandleTypeDef *huart)
{
 if (huart->Instance == USART1)
 {
 GPIO_InitTypeDef gpio = {0};

 __HAL_RCC_USART1_CLK_ENABLE(); /* USART1 挂在 APB2（72MHz） */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 /* PA9 = TX，复用推挽输出 */
 gpio.Pin = GPIO_PIN_9;
 gpio.Mode = GPIO_MODE_AF_PP;
 gpio.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &gpio);

 /* PA10 = RX，浮空输入 */
 gpio.Pin = GPIO_PIN_10;
 gpio.Mode = GPIO_MODE_INPUT;
 gpio.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOA, &gpio);
 }
}

/* -------------------- USART1 初始化 -------------------- */
static HAL_StatusTypeDef UART1_Init(void)
{
 huart1.Instance = USART1;
 huart1.Init.BaudRate = DEBUG_UART_BAUDRATE;
 huart1.Init.WordLength = UART_WORDLENGTH_8B;
 huart1.Init.StopBits = UART_STOPBITS_1;
 huart1.Init.Parity = UART_PARITY_NONE;
 huart1.Init.Mode = UART_MODE_TX_RX;
 huart1.Init.HwFlowCtl = UART_HWCONTROL_NONE;
 huart1.Init.OverSampling = UART_OVERSAMPLING_16;

 return HAL_UART_Init(&huart1);
}

/* -------------------- SPI2 底层引脚配置 -------------------- */
extern "C" void HAL_SPI_MspInit(SPI_HandleTypeDef *hspi)
{
 if (hspi->Instance == SPI2)
 {
 GPIO_InitTypeDef gpio = {0};

 __HAL_RCC_SPI2_CLK_ENABLE(); /* SPI2 挂在 APB1（36MHz） */
 __HAL_RCC_GPIOB_CLK_ENABLE();

 /* PB13 = SCK，PB15 = MOSI：复用推挽输出 */
 gpio.Pin = GPIO_PIN_13 | GPIO_PIN_15;
 gpio.Mode = GPIO_MODE_AF_PP;
 gpio.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOB, &gpio);

 /* PB14 = MISO：浮空输入 */
 gpio.Pin = GPIO_PIN_14;
 gpio.Mode = GPIO_MODE_INPUT;
 gpio.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOB, &gpio);

 /* PB12 = CS：普通推挽输出，初始为高（不选中芯片） */
 gpio.Pin = GPIO_PIN_12;
 gpio.Mode = GPIO_MODE_OUTPUT_PP;
 gpio.Speed = GPIO_SPEED_FREQ_HIGH;
 gpio.Pull = GPIO_PULLUP;
 HAL_GPIO_Init(GPIOB, &gpio);

 FLASH_CS_HIGH();
 }
}

/* -------------------- SPI2 初始化（主机，模式 0） -------------------- */
static HAL_StatusTypeDef SPI2_Init(void)
{
 hspi2.Instance = SPI2;
 hspi2.Init.Mode = SPI_MODE_MASTER; /* 主机模式 */
 hspi2.Init.Direction = SPI_DIRECTION_2LINES; /* 全双工双线 */
 hspi2.Init.DataSize = SPI_DATASIZE_8BIT; /* 8 位数据 */
 hspi2.Init.CLKPolarity = SPI_POLARITY_LOW; /* 模式 0：SCK 空闲低 */
 hspi2.Init.CLKPhase = SPI_PHASE_1EDGE; /* 模式 0：第一个边沿采样 */
 hspi2.Init.NSS = SPI_NSS_SOFT; /* 软件 NSS，CS 由 GPIO 控制 */
 hspi2.Init.BaudRatePrescaler = SPI_BAUDRATEPRESCALER_8; /* 36MHz / 8 = 4.5MHz */
 hspi2.Init.FirstBit = SPI_FIRSTBIT_MSB; /* 高位先发 */
 hspi2.Init.TIMode = SPI_TIMODE_DISABLE;
 hspi2.Init.CRCCalculation = SPI_CRCCALCULATION_DISABLE;

 return HAL_SPI_Init(&hspi2);
}

/* -------------------- 读取 0xAB：释放掉电 + 设备 ID -------------------- */
/* 命令后跟 3 个 dummy 字节，第 4 个字节为设备 ID */
static uint8_t Flash_ReadDeviceIdAb(void)
{
 uint8_t cmd = CMD_RELEASE_POWERDOWN;
 uint8_t rx[4] = {0xFF, 0xFF, 0xFF, 0xFF};

 FLASH_CS_LOW();
 HAL_SPI_Transmit(&hspi2, &cmd, 1, 100U);
 HAL_SPI_Receive(&hspi2, rx, 4, 100U);
 FLASH_CS_HIGH();

 HAL_Delay(1U); /* 等待芯片完全退出深度掉电模式 */
 return rx[3];
}

/* -------------------- 读取 0x9F：JEDEC ID（3 字节） -------------------- */
static void Flash_ReadJedecId(uint8_t *id)
{
 uint8_t cmd = CMD_JEDEC_ID;

 id[0] = 0xFF;
 id[1] = 0xFF;
 id[2] = 0xFF;

 FLASH_CS_LOW();
 HAL_SPI_Transmit(&hspi2, &cmd, 1, 100U);
 HAL_SPI_Receive(&hspi2, id, 3, 100U);
 FLASH_CS_HIGH();
}

/* -------------------- 读取 0x90：制造商 / 设备 ID（2 字节） -------------------- */
static void Flash_ReadManuDeviceId(uint8_t *id)
{
 uint8_t cmd = CMD_MANU_DEVICE_ID;
 uint8_t addr[3] = {0x00, 0x00, 0x00};

 id[0] = 0xFF;
 id[1] = 0xFF;

 FLASH_CS_LOW();
 HAL_SPI_Transmit(&hspi2, &cmd, 1, 100U);
 HAL_SPI_Transmit(&hspi2, addr, 3, 100U); /* 3 字节地址 0x000000 */
 HAL_SPI_Receive(&hspi2, id, 2, 100U);
 FLASH_CS_HIGH();
}

/* -------------------- 读取 0x4B：64 位唯一 ID -------------------- */
static void Flash_ReadUniqueId(uint8_t *uid)
{
 uint8_t cmd = CMD_READ_UNIQUE_ID;
 uint8_t dummy[4] = {0x00, 0x00, 0x00, 0x00};

 memset(uid, 0xFF, 8U);

 FLASH_CS_LOW();
 HAL_SPI_Transmit(&hspi2, &cmd, 1, 100U);
 HAL_SPI_Transmit(&hspi2, dummy, 4, 100U); /* 4 个 dummy 字节 */
 HAL_SPI_Receive(&hspi2, uid, 8, 100U); /* 8 字节唯一 ID */
 FLASH_CS_HIGH();
}

/* -------------------- 读取状态寄存器 -------------------- */
static uint8_t Flash_ReadStatus(uint8_t cmd)
{
 uint8_t value = 0xFF;

 FLASH_CS_LOW();
 HAL_SPI_Transmit(&hspi2, &cmd, 1, 100U);
 HAL_SPI_Receive(&hspi2, &value, 1, 100U);
 FLASH_CS_HIGH();

 return value;
}

/* -------------------- 厂商名称翻译 -------------------- */
static const char *Flash_VendorName(uint8_t manuId)
{
 switch (manuId)
 {
 case 0xEF: return "Winbond 华邦";
 case 0xC8: return "GigaDevice 兆易创新";
 case 0xC2: return "Macronix 旺宏";
 case 0xBF: return "SST / Microchip";
 case 0x01: return "Spansion / Cypress / Infineon";
 case 0x1C: return "EON 宜扬";
 case 0x1F: return "Atmel / Adesto";
 case 0x20: return "Micron / ST / Numonyx";
 case 0x9D: return "ISSI 芯成";
 case 0x5E: return "Zbit 恒烁";
 case 0x0B: return "XTX 芯天下";
 case 0x0E: return "XMC 武汉新芯";
 case 0x68: return "Boya 博雅";
 case 0x85: return "Puya 普冉";
 case 0xA1: return "Fudan Micro 复旦微";
 case 0x00:
 case 0xFF: return "读取失败（无响应 / 未接线）";
 default: return "未收录的厂商";
 }
}

/* -------------------- 存储类型翻译 -------------------- */
static const char *Flash_MemoryTypeName(uint8_t typeCode)
{
 switch (typeCode)
 {
 case 0x40: return "SPI NOR Flash（标准串行 NOR）";
 case 0x60: return "SPI NOR Flash（带 QE 位，QSPI 兼容）";
 case 0x20: return "SPI NOR Flash（老型号）";
 case 0x30: return "SPI NOR Flash（老型号）";
 case 0x50: return "SPI NAND Flash";
 case 0x00:
 case 0xFF: return "读取失败";
 default: return "其他 / 未收录类型";
 }
}

/* -------------------- 依据厂商 + 容量代码推测型号名 -------------------- */
static void Flash_ModelName(uint8_t manuId, uint8_t capCode, char *out, size_t outSize)
{
 uint32_t capBytes;
 unsigned long mbit;

 if (outSize == 0U)
 {
 return;
 }

 if ((capCode < 0x10U) || (capCode > 0x1FU))
 {
 snprintf(out, outSize, "未知（容量代码越界，可能未连接芯片）");
 return;
 }

 capBytes = (uint32_t)(1UL << capCode); /* 容量 = 2^code 字节 */
 mbit = (unsigned long)(capBytes / 131072UL); /* 字节 → 兆位 */

 switch (manuId)
 {
 case 0xEF: snprintf(out, outSize, "W25Q%lu 系列", mbit); break;
 case 0xC8: snprintf(out, outSize, "GD25Q%lu 系列", mbit); break;
 case 0xC2: snprintf(out, outSize, "MX25L%lu 系列", mbit); break;
 case 0xBF: snprintf(out, outSize, "SST25VF 系列（%lu Mbit）", mbit); break;
 case 0x01: snprintf(out, outSize, "S25FL 系列（%lu Mbit）", mbit); break;
 case 0x1C: snprintf(out, outSize, "EN25Q%lu 系列", mbit); break;
 case 0x9D: snprintf(out, outSize, "IS25LQ 系列（%lu Mbit）", mbit); break;
 case 0x5E: snprintf(out, outSize, "ZB25VQ%lu 系列", mbit); break;
 case 0x0B: snprintf(out, outSize, "XT25Q%lu 系列", mbit); break;
 case 0x0E: snprintf(out, outSize, "XM25Q%lu 系列", mbit); break;
 case 0x85: snprintf(out, outSize, "P25Q%lu 系列", mbit); break;
 case 0x20: snprintf(out, outSize, "M25P%lu 系列", mbit); break;
 default: snprintf(out, outSize, "未收录厂商（%lu Mbit）", mbit); break;
 }
}

/* -------------------- 读取并打印全部型号信息 -------------------- */
static void Flash_PrintAllInfo(void)
{
 uint8_t jedec[3];
 uint8_t manuDev[2];
 uint8_t uid[8];
 uint8_t sr1;
 uint8_t sr2;
 uint8_t deviceId;
 uint32_t capBytes = 0U;
 uint32_t capKB = 0U;
 char model[48];

 /* ---------- 1. 0xAB：先唤醒芯片并取设备 ID ---------- */
 deviceId = Flash_ReadDeviceIdAb();

 /* ---------- 2. 0x9F：JEDEC ID（最权威的型号信息） ---------- */
 Flash_ReadJedecId(jedec);

 UART1_Printf("[1] JEDEC ID（命令 0x9F）\r\n");
 UART1_Printf(" 原始数据 : %02X %02X %02X\r\n", jedec[0], jedec[1], jedec[2]);
 UART1_Printf(" 制造商 ID : 0x%02X -> %s\r\n", jedec[0], Flash_VendorName(jedec[0]));
 UART1_Printf(" 存储类型 : 0x%02X -> %s\r\n", jedec[1], Flash_MemoryTypeName(jedec[1]));
 UART1_Printf(" 容量代码 : 0x%02X\r\n", jedec[2]);

 if ((jedec[2] >= 0x10U) && (jedec[2] <= 0x1FU))
 {
 capBytes = (uint32_t)(1UL << jedec[2]);
 capKB = capBytes / 1024UL;
 UART1_Printf(" 存储容量 : %lu 字节 = %lu KB = %lu MB（%lu Mbit）\r\n",
 (unsigned long)capBytes,
 (unsigned long)capKB,
 (unsigned long)(capBytes / 1048576UL),
 (unsigned long)(capBytes / 131072UL));
 UART1_Printf(" 可擦除页 : %lu 个（按 4KB 扇区计算）\r\n",
 (unsigned long)(capBytes / 4096UL));
 }
 else
 {
 UART1_Printf(" 存储容量 : 无法解析（容量代码异常，芯片可能未正确连接）\r\n");
 }

 Flash_ModelName(jedec[0], jedec[2], model, sizeof(model));
 UART1_Printf(" 推测型号 : %s\r\n", model);
 UART1_Printf("\r\n");

 /* ---------- 3. 0x90：制造商 / 设备 ID ---------- */
 Flash_ReadManuDeviceId(manuDev);
 UART1_Printf("[2] 制造商 / 设备 ID（命令 0x90，地址 0x000000）\r\n");
 UART1_Printf(" 原始数据 : %02X %02X\r\n", manuDev[0], manuDev[1]);
 UART1_Printf(" 制造商 ID : 0x%02X -> %s\r\n", manuDev[0], Flash_VendorName(manuDev[0]));
 UART1_Printf(" 设备 ID : 0x%02X\r\n", manuDev[1]);
 UART1_Printf("\r\n");

 /* ---------- 4. 0xAB：设备 ID ---------- */
 UART1_Printf("[3] 设备 ID（命令 0xAB，同时释放深度掉电）\r\n");
 UART1_Printf(" 设备 ID : 0x%02X\r\n", deviceId);
 UART1_Printf("\r\n");

 /* ---------- 5. 0x05 / 0x35：状态寄存器 ---------- */
 sr1 = Flash_ReadStatus(CMD_READ_STATUS1);
 sr2 = Flash_ReadStatus(CMD_READ_STATUS2);

 UART1_Printf("[4] 状态寄存器\r\n");
 UART1_Printf(" SR1 = 0x%02X (BUSY=%u WEL=%u BP2..0=%u%u%u SRWD=%u)\r\n",
 sr1,
 (unsigned)((sr1 >> 0) & 0x01U),
 (unsigned)((sr1 >> 1) & 0x01U),
 (unsigned)((sr1 >> 5) & 0x01U),
 (unsigned)((sr1 >> 4) & 0x01U),
 (unsigned)((sr1 >> 3) & 0x01U),
 (unsigned)((sr1 >> 7) & 0x01U));
 UART1_Printf(" SR2 = 0x%02X (QE=%u SRP1=%u SRP0=%u)\r\n",
 sr2,
 (unsigned)((sr2 >> 1) & 0x01U),
 (unsigned)((sr2 >> 0) & 0x01U),
 (unsigned)((sr2 >> 7) & 0x01U));
 UART1_Printf("\r\n");

 /* ---------- 6. 0x4B：64 位唯一 ID ---------- */
 Flash_ReadUniqueId(uid);

 UART1_Printf("[5] 64 位唯一 ID（命令 0x4B，部分型号不支持）\r\n");
 UART1_Printf(" %02X %02X %02X %02X %02X %02X %02X %02X\r\n",
 uid[0], uid[1], uid[2], uid[3],
 uid[4], uid[5], uid[6], uid[7]);

 {
 uint8_t allFF = 1U;
 uint8_t all00 = 1U;
 uint8_t i;

 for (i = 0U; i < 8U; i++)
 {
 if (uid[i] != 0xFFU) { allFF = 0U; }
 if (uid[i] != 0x00U) { all00 = 0U; }
 }

 if ((allFF != 0U) || (all00 != 0U))
 {
 UART1_Printf(" 说明 : 该芯片不支持 0x4B 命令（或读取异常）\r\n");
 }
 }
 UART1_Printf("\r\n");

 /* ---------- 7. 总体判定 ---------- */
 if ((jedec[0] == 0x00U) || (jedec[0] == 0xFFU))
 {
 UART1_Printf(">>> 结论：未检测到有效的外部 Flash 应答。\r\n");
 UART1_Printf(" 请检查 CS=PB12 / SCK=PB13 / MISO=PB14 / MOSI=PB15 接线、\r\n");
 UART1_Printf(" 芯片供电（3.3V）与地线是否可靠连接。\r\n");
 }
 else
 {
 UART1_Printf(">>> 结论：外部 Flash 通信正常，识别到 %s 芯片，%s。\r\n",
 Flash_VendorName(jedec[0]), model);
 }
} 
 第一段是宏与全局声明。六条命令码集中在文件开头，改命令只改一处；两个句柄分别交给 USART1 与 SPI2，Flash_VendorName、Flash_ModelName 等翻译函数的原型列在前面，便于后面按声明找实现。 
 第二段是主程序。HAL_Init 建立 1 ms 时基；两个初始化分别判错，串口失败直接空转，SPI 失败先打印提示再空转。接着打印七行头信息，把调试串口、SPI 总线、片选引脚、时钟速率都写在屏幕上，然后调用 Flash_PrintAllInfo 一次，while(1) 里不再做任何动作——"上电后发送一次"这句要求就落实在这个空循环上。 
 第三段是两个 MspInit 回调。HAL_UART_MspInit 把 PA9 配为复用推挽、PA10 配为浮空输入；HAL_SPI_MspInit 把 PB13/PB15 配为复用推挽、PB14 配为浮空输入、PB12 配为普通推挽并初始拉高。引脚配置放在回调而不是主函数里，是 HAL 初始化外设时的固定回调路径；14.2.1 强调过复用推挽不能写成普通输出，这里两者分得很清楚。 
 第四段是五条读命令函数。每条都遵循"拉低 CS → 发命令 → 发地址或哑元 → 收数据 → 拉高 CS"的骨架：0xAB 收四个字节取第四个作设备 ID，随后延时 1 ms 等芯片完全退出掉电；0x9F 收三个字节；0x90 先送三个 0 再收两个字节；0x4B 送四个哑元再收八个字节；0x05、0x35 各收一个字节。发送与接收分成 HAL_SPI_Transmit 和 HAL_SPI_Receive 两次调用，对应 14.1.2 讲过的事实——发字节时也在收字节，只是那一轮收到的值不用。0x4B 读完后还要检查八个字节是否全 FF 或全 00，是则在屏幕上注明该型号不支持这条命令。 
 第五段是翻译与总体判定。Flash_VendorName 覆盖十六家厂商，未知值统一返回"未收录的厂商"，不把 0x00、0xFF 当有效厂商；Flash_ModelName 用 1 左移容量代码算出字节数，再折算成 Mbit 拼进型号名。打印末尾按 JEDEC 厂商码判定：读到 0x00 或 0xFF 就提示检查接线与供电，否则打印识别结论。这两条分支把"读不到"与"读到了但型号不认识"分开，排错时先分清属于哪一类。 

#### 14.5.2.5 串口输出怎么读 
 助手给了一张排错表，把现象、原因、处理三列对应起来。读输出时先按这张表定位，再回代码找对应分支。 
 
 串口完全没字，先查 PA9/PA10 是否接反——MCU 的 PA9 接模块的 RX、PA10 接模块的 TX；全是乱码，先查波特率是否设成 115200；制造商 ID 读到 FF，查 MISO 是否通、CS 是否通、芯片是否供电；读到 00，查 PB14 是否被拉死或短路；程序判定未检测到有效应答时，会自动打印接线与供电提示，不必自己猜。 
 
 实际串口输出里，JEDEC 的原始数据是 EF 40 17，翻译结果是 Winbond 华邦、标准串行 NOR、8 MB、W25Q64 系列；0x90 读到 EF 17，0xAB 读到 17，状态寄存器 SR1、SR2 均为 0x00，最后打印通信正常的结论。 
 这里有一处要特别留意：助手文字里写的"EF 40 17、W25Q64"是举例，实际值取决于板子上的 Flash 型号。截图里另一处输出按同一组原始数据给出 16 MB、W25Q128，两处对不上。按代码的算法，0x17 是 2 的 23 次方、即 8 MB，要得到 16 MB 容量代码必须是 0x18；W25Q128 的 JEDEC 第三字节正是 0x18。所以举例文字没有随实际芯片同步改，读者应以板子打印出的"原始数据"为准自己推算：EF 40 18 对应 16 MB、W25Q128，EF 40 17 对应 8 MB、W25Q64，不要照抄示例里的数值。这个差异恰好印证了 14.1.4 的结论：Flash 回送的只是几个数字字节，容量与型号文字都是程序按规则算出来的。 

### 14.5.3 AI Coding 实战教程：从提示词到工程验证 
 这次对话给出的程序可以直接用，但读者的下一个需求不会正好是"把全部信息打一遍"。把上面的做法提炼为五个步骤，即可独立完成一个新的 SPI 需求。这里以"只打印 JEDEC ID 与容量，不打印 UID 与状态寄存器，并在结论行同时显示 0x90 与 0xAB 两个设备 ID，两个一致才判定通信正常"为练习目标——删命令考察读者能否分清哪段代码对应哪条命令，交叉核对考察读者能否把两次读回的字节放在一起判断。 

#### ● 步骤一：把需求写成可验证的规格 
 向 AI 描述需求时，应把"要实现什么"与"怎样算做对了"分开写清。一条合格的提示词至少包含六项：芯片型号、SPI 实例与四根引脚、串口引脚与波特率、模式与分频、要执行的命令序列、可观察的验收现象。本节省掉了频率与命令码却不影响结果，是因为提示词同时要求"返回全部型号信息"，答案里必然把这些补上；若只要一次特定读取，这几项就得自己写清。 
 规格示例：APM32F103ZET6，硬件 SPI2，PB12 片选、PB13/SCK、PB14/MISO、PB15/MOSI；USART1 PA9/PA10、115200 8-N-1；模式 0、PCLK1 八分频、8 位、MSB 先行、软件 NSS；只发 0x9F、0x90、0xAB 三条命令，0x90 和 0xAB 读回的设备 ID 一致才打印通信正常；屏幕上应看到 JEDEC 原始数据、容量、两个设备 ID 与一行结论。 

#### ● 步骤二：提交提示词并要求逐行注释 
 把下列提示词复制到天问 Block 的 AI 输入框。其中"逐行注释""不使用未经解释的术语""不编造工程中不存在的函数"三项约束，是把生成结果当作学习材料而非一次性代码的前提；本节里助手主动去读硬件 SPI 与串口两份文档，正是这类约束在起作用。 
 请你为 APM32F103ZET6 编写一段程序，用硬件 SPI2 读取外部 SPI Flash 的型号信息： 
 PB12 作片选（普通 GPIO，低电平选中），PB13 为 SCK、PB14 为 MISO、PB15 为 MOSI； 
 USART1 PA9/PA10、115200 8-N-1 打印结果，模式 0、PCLK1 八分频、MSB 先行； 
 只发 0x9F、0x90、0xAB 三条命令：0x90 跟三个 0x00 地址字节，0xAB 跟三个哑元字节； 
 打印 JEDEC 原始数据、按容量代码算出容量、两个设备 ID，两者一致才打印通信正常； 
 请逐行添加注释，说明每次拉低和拉高片选之间收发的是什么； 
 不要使用未经解释的术语，也不要编造工程中不存在的函数。 

#### ● 步骤三：追问并对照手册核验 
 生成代码后不必立即下载。初学者一时看不出整段代码哪里不对，但能逐项核对几个具体数值，因此把核验固定为三个问题：参数填得对不对、字节序对不对、依据在哪里。先按"参数—字节序—依据"三层过一遍，再决定是否需要追问。 
 核对参数：hspi2 的 Instance 是否为 SPI2；Mode 是否为主机、Direction 是否为双线、DataSize 是否为 8 位；CPOL/CPHA 是否对应模式 0；BaudRatePrescaler 是否为 8；NSS 是否为软件控制；CS 是否由 GPIO 拉低拉高，初始是否拉高。 
 核对字节序：0x9F 命令后收三个字节；0x90 命令后先送三个地址字节再收两个字节；0xAB 命令后收四个字节、取第四个作设备 ID；0x4B 命令后送四个哑元再收八个字节。题目已删去 0x05、0x35、0x4B，若代码里仍出现这三条命令，说明助手没有按新需求删改。 
 核对依据：模式 0 与分频见 14.2.1；0x90 的六字节收发顺序见 14.1.4；全双工下发送与接收同时进行、读字节必须送哑元见 14.1.2；片选由 GPIO 控制、复用推挽不能写成普通输出见 14.2.1。代码里若出现工程头文件找不到的函数或宏，应要求 AI 按实际头文件重写。 
 常用的追问模板如下，一次只问一件事，可按需单独提交： 
 请把 Flash_ReadManuDeviceId 展开成寄存器操作，标明每次读写 SPI_DR 前后片选的状态。 
 0x9F 读到 EF 40 18 时，容量是怎样算成 16 MB 的？为什么不是用 0x18 直接乘某个系数？ 
 若两个设备 ID 不一致，程序应打印哪一条提示？请只改结论部分，不要动读命令的函数。 

#### ● 步骤四：编译下载与现象验证 
 把核验后的代码粘入编程窗口，编译并下载；下载失败先查链路与串口占用，不要改代码。按复位键后看屏幕：JEDEC 原始数据、算出的容量、两个设备 ID 与结论依次出现；两个设备 ID 一致时结论为通信正常，不一致时应按新需求打印提示。 
 验收时把三个数一起记下：JEDEC 原始数据的三个字节、按容量代码算出的容量、两个设备 ID。若 JEDEC 厂商码是 0x00 或 0xFF，说明 Flash 根本没有应答，先查四根线与供电；若厂商码正常而容量算错，查容量代码的移位是否被写错；若两个设备 ID 不同，先确认 0x90 的地址字节是否送足、0xAB 后是否等了芯片退出掉电。 

#### ● 步骤五：与天问库、库函数、寄存器对照 
 同一个功能在三种写法里的步骤一一对应，差别只在于由谁完成位级时序与查表： 
 天问 Block：拖「初始化硬件 SPI」积木设模式 0、分频与引脚，拖「拉低／拉高 CS」积木包住收发，再拖「读写 1 个字节」积木依次发命令、地址与哑元，最后用串口打印积木输出。命令顺序与字节顺序由读者自己安排。 
 库函数：HAL_SPI_Init 配置模式与分频，HAL_GPIO_WritePin 控制 PB12，HAL_SPI_Transmit 与 HAL_SPI_Receive 收发字节，HAL_UART_Transmit 打印。本节程序走的正是这条路，把每次片选内的收发封装成 Flash_ReadJedecId 这类函数。 
 寄存器：SPI_CR1 中置 CPOL、CPHA、BR[2:0]、LSB_FIRST 与 SSM，SPI_DR 写入命令或读取返回字节，CS 由 GPIOB 的 BSRR 拉低拉高。状态寄存器的 TXE、RXNE 决定何时读写 SPI_DR——这些位被 HAL 函数藏了起来，读库函数源码时可以看到它们。 
 结论：积木与库函数把位级时序封装成积木或函数，寄存器层只剩若干位的赋值，而"先发哪条命令、回送的字节怎样解释"始终由人决定。先读懂库函数的流程，再看积木就能知道它替自己做了什么；反过来，用积木快速验证接线、再让 AI 展开成源码逐行阅读，是初学阶段较快的路径。 
 说明：本节的提示词可直接复制到天问 Block 的 AI 输入框使用，替换实例、引脚、命令与波特率即可迁移到其他组合。AI 生成的代码须以工程实际头文件与《APM32F103xCxDxE 用户手册》为准核验，不应直接照搬未经核对的参数；Flash 回送的原始数据字节、程序翻译出的型号文字、板上实际焊接的芯片三者应分别记录、分别检查——示例里的型号不能代替实测读数。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第13章 I2C总线 
 下一篇 第15章 文件系统
