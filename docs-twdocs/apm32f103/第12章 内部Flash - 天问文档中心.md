# 第12章 内部Flash - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F14-%E7%AC%AC12%E7%AB%A0-%E5%86%85%E9%83%A8Flash

文档 

# 第12章 内部Flash

 更新于 2026-12-11 · 文档路径 apm32f103/05-APM32F103编程手册/14-第12章-内部Flash

## 片内非易失存储 

## 本章导学 
     Flash 不只存放程序，也能保存断电后仍要使用的标定值与配置。它读起来像普通地址，却不能像 RAM 那样随手改一个字节：擦除按整页进行，写入还要避开正在运行的程序。弄清这一点，才不会把一次参数更新变成程序损坏。 
     本章按四步学习。12.1 先比较 RAM 与 Flash，认识页、擦除态和数据页；12.4 逐张看单值、数组与字符串、页更新三个图形化范例，红圈编号与步骤对应；12.4 回到 INTERNAL_FLASH 库函数，辨认地址、类型、元素个数和返回值。第15章再介绍容量较小的备份寄存器。 
      学完本章，你应当能够： 
     • 计算给定容量芯片的 Flash 地址范围和页边界，说明为什么数据页必须从链接布局中保留；
     • 区分擦除、写入、读回，说明覆盖一个数值为何可能牵涉整页；
     • 对照案例图检查擦除地址与写入地址是否同页，并辨认数组元素数与字节数；
     • 设计一次写入、重新上电只读的保持性验证，避免把重写结果误当成掉电保存。 
      学习建议： 先认识 Flash 的页边界与数据类型，再沿三个范例的"擦除—写入—读回"顺序记录地址和输出。范例1 展示多种单值类型，范例2 展示数组与字符，范例3 展示更新和再次擦除。 

## 12.1 Flash概述 

### 12.1.1 什么是Flash 
 
 Flash（闪存）是一种 断电后数据不丢失、可用电信号反复擦写、但必须按"块"整体擦除 的非易失性半导体存储器。 按结构和接口分，有 NOR 与 NAND 两大阵营 ： 
 NOR Flash ：存储单元类似"或非门"阵列，可以按字节/字随机读取，CPU 能直接在里面取指执行（XIP，Execute In Place）。容量通常不大、单位成本高，但读得快、接口简单。它又分两种： 并行 NOR （地址线和数据线分开，单片机片内 Flash 属于这一类）和 SPI NOR （只靠几根串行线通信，W25Q 这类外部 SPI Flash 属于这一类）。 
 NAND Flash ：存储单元串联排列，只能按"页"读取、按"块"擦除，不能随机按字节访问，因此代码不能直接在里面跑。但容量大、单位成本低，适合做数据存储。裸 NAND（Raw NAND）需要主控做 ECC 校验和坏块管理；把主控和 NAND 封在一起的，就是我们常见的 eMMC、U 盘和 SSD。 

### 12.1.2 Flash与RAM的区别 
 表10-1 Flash与RAM对比 
 特性 
 RAM（SRAM） 
 Flash 
 
 掉电后数据 
 丢失 
 保留 
 
 读写方式 
 按地址读写，适合频繁更新 
 可按地址读；写入前须考虑擦除态，擦除按页进行 
 
 写入速度 
 通常比 Flash 擦写快 
 擦除和编程耗时较长，依器件与操作而定 
 
 寿命 
 不受 Flash 页擦写次数约束 
 页擦写次数有限，以具体型号数据手册为准 
 
 用途 
 变量、栈、堆 
 程序代码、常量、用户数据 
 
     Flash 的基本动作有三种：读，按地址取出已有数据；编程，把擦除态的位从 1 编程为 0；擦除，将整页恢复为 0xFF。要把某一位由 0 改回 1，需要先擦除它所在的页，因此修改一个字节也可能影响同页其他数据。实践中应先划出专用数据页，擦写后再读回核对。 
     RAM 适合频繁变动的临时变量，掉电后内容消失；Flash 适合存放程序和少量需持久化的数据，但擦写次数有限。表10-1 列出了使用时最需要区分的项目。 
 
 图10-1 Flash 编程与擦除对存储位的不同作用 
     图10-1 用一个字节说明两种动作。擦除后各位为 1，示意为 1111 1111；编程可让选定的位从 1 变成 0，得到 1010 1010。若现在想得到 1110 1010，左起第二位必须由 0 回到 1；这一步不能靠普通编程完成，需要先擦除所在的整页，再写入新内容。 
     页擦除会擦出整页全部的字节，其影响远大于图中的一个字节。即使只想修改一个参数，擦除也会把同页的其他参数一并恢复到擦除态。因此"更新一个值"通常需要先读取旧页、在 RAM 中改好目标字节、擦除原页，再把应保留的数据写回。若在擦除与写回之间掉电，旧数据就可能丢失。 
     读 Flash 与擦写的代价不同：已有内容可以按地址读取，擦除与编程则需要遵守器件的时序和寿命限制。图10-1 说明的是物理规则；具体库函数是否自动执行读改写、是否检查错误状态，需要再看所用实现，不能仅凭函数名推断。 

## 12.2 APM32F103的Flash组织 
 
     以本开发板使用的 APM32F103ZET6 为例，512 KB 主 Flash 位于 0x08000000～0x0807FFFF，每页 2 KB，共 256 页。案例选用的 0x0807F000～0x0807F7FF 是倒数第二页，0x0807F800～0x0807FFFF 才是最后一页。图中的"地址"是页内位置，不是独立的存储容器：对 0x0807F060 执行页擦除，同样会清除 0x0807F000 处的数据。 
 
     数据页必须在链接配置中明确保留，不能仅因它靠近 Flash 末尾就认为安全；程序、常量或升级固件仍可能占用它。先检查编译后的映像与链接布局，再进行任何擦写。 
 表10-2 各容量型号Flash地址范围 
 型号 
 容量 
 地址范围 
 页擦除大小 
 页数 
 
 APM32F103x8 
 64KB 
 0x08000000 ~ 0x0800FFFF 
 1 KB/页 
 64 页 
 
 APM32F103x8 
 128KB 
 0x08000000 ~ 0x0801FFFF 
 1 KB/页 
 128 页 
 
 APM32F103xC 
 256KB 
 0x08000000 ~ 0x0803FFFF 
 2 KB/页 
 128 页 
 
 APM32F103xE 
 512KB 
 0x08000000 ~ 0x0807FFFF（本开发板） 
 2 KB/页 
 256 页 
 
     本章所用 lib/APM32F1xx_flash.h 以 512 KB 容量和 2 KB 页为参数，对应 APM32F103ZET6。Flash 地址与页号的换算以芯片的实际页大小为基础；本章范例均按 2 KB 页介绍擦除和数据布局。 
     记住"先定页，再定页内地址"：同页的多个值可以分开放置，但一次擦除会把它们全部清掉。下面三个范例先演示不同类型的读写，再演示同页更新。 
 
 图10-2 512 KB 芯片末端两页的地址范围与擦除边界 
     图10-2 把本开发板 512 KB、每页 2 KB 的末端地址展开。0x0807F000～0x0807F7FF 是倒数第二页，下一页从 0x0807F800 才开始。0x0807F000、0x0807F040 和 0x0807F060 虽然是不同地址，却都属于同一个擦除单元；擦除该页时三处内容都会改变。 
     判断两个地址是否同页，可以用"相对 Flash 起点的偏移÷页大小"取整数商。本例中三处地址除以 2048 后得到相同的页号，故它们只能一起擦除；跨过 0x0807F800，页号才加一。这个计算要使用当前芯片实际页大小，不能把所有 APM32F103 型号都按 2 KB 计算。 
     为数据安排地址时，先在链接文件中留出完整页，再在页内给每项数据分配互不重叠的字节区间，并记下数据类型和长度。起始地址接近页尾时，还要核对整组数据是否越过边界。页边界确定后，读、写、擦三个操作的作用范围才容易分清。 

## 12.4 图形化设计与范例 

### 12.4.1 Flash图形化指令 
 表10-3 Flash常用图形化指令 
 图形积木 
 说明 

 按选定类型向指定 Flash 地址写入一个数值 

 按选定类型从指定地址读出一个数值 

 按类型、起始地址和元素个数写入数组 

 按类型、起始地址和元素个数读入数组 

 擦除指定地址所在的整页 

 擦除指定页并读取库函数返回状态 
 
     三个范例的红圈与正文步骤逐一对应：第一例读写五种类型的单值数据，第二例保存字符和浮点数组，第三例观察页擦除前后及覆盖写入后的读数。阅读时沿着各例的擦除、写入、读回顺序跟踪数据变化。 

### 12.4.2 范例1：Flash读写单个数值 
     打开范例代码"09-Flash/01-flash读写单个数值.hd"，图形代码如下图所示： 

      初始化阶段： 
     ① 初始化 UART1，波特率为 115200，用于打印读写结果。
     ② 图中的"擦除并返回状态"积木以 0x08003A00 为参数执行，并把返回状态交给下一步判断。随后程序在 0x0807F000 附近的五个地址依次写入不同类型的数据。
     ③ 判断擦除积木的返回状态：返回 0 时打印失败提示并停留在延时循环；进入后续流程时继续执行各类型数据的写入和读回。
     ④ 图中依次向 0x0807F060、0x0807F040、0x0807F020、0x0807F010、0x0807F000 写入 3.14、123456789、12345、200、65，分别按浮点、32 位、16 位、无符号 8 位和 8 位类型存放。图中只标出首条写入积木，后续四行同属此步骤。
     ⑤ 从五个写入地址按对应类型读回数据，并通过 UART1 逐项打印。红圈⑤标在第一条读取积木，其下四条读取积木同属此步骤。 
     下载验证：程序先执行擦除及状态判断，再依次写入浮点数、32 位整数、16 位整数和两个 8 位数值；随后从各自地址读回并由串口输出，形成五组写入与读取对应结果。 

### 12.4.3 范例2：Flash读写数组与字符串 
     打开范例代码"09-Flash/02-flash读写数组与字符串.hd"，图形代码如下图所示： 

      初始化阶段： 
     ① 初始化 UART1，波特率 115200。
     ② 对 0x0807F000 所在页执行擦除，并根据图中的返回状态判断进入后续写入流程。
     ③ 建立 arr[4]={1.5,2.5,3.5,4.5}、readArr[4] 和两个 11 字符数组。图中 text 恰好放下"hello flash"的 11 个可见字符，没有结尾的 NUL；readText 也只有 11 格。
     ④ 将 arr 的 4 个 float 写入 0x0807F040 起始区域，共 16 字节。
     ⑤ 将 text 的 11 个字符写到 0x0807F000～0x0807F00A。它与从 0x0807F040 开始的 16 字节浮点数组不重叠，但二者属于同一页，后续页擦除会一起清除。
     ⑥ 从 0x0807F040 读出 4 个 float，写入 readArr。
     ⑦ 从 0x0807F000 读出 11 个字节，写入 readText。
     ⑧ 按固定的 11 次和 4 次循环，分别逐字符打印 readText 中的内容、逐项打印 readArr 中的浮点值，显示前面写入并读回的两组数据。 
     下载验证：确认 0x0807F000 所在页已为用户数据保留，再下载；串口应逐字符输出"hello flash"，并逐项输出 1.50、2.50、3.50、4.50。读取 11 个字符时不依赖 NUL 结束符。 

### 12.4.4 范例3：Flash页擦除与数据更新 
     打开范例代码"09-Flash/03-flash页擦除与数据更新.hd"，图形代码如下图所示： 
 
      初始化阶段： 
     ① 初始化 UART1，波特率 115200。
     ② 擦除 0x0807F000 所在的 2 KB 页，为后续写入数值准备空白区域。
     ③ 向 0x0807F000 写入 32 位整数 111。
     ④ 读取同一地址，打印第一次写入后的值。
     ⑤ 在同一地址写入 222。库函数先读取目标页，按页级读改写流程更新该位置，再把页内容写回 Flash；因此后续读回显示的是更新后的数值。
     ⑥ 再次读回并打印，验证更新后的值。
     ⑦ 再次显式擦除 0x0807F000 所在的整页，清除前面在该页写入的数值。
     ⑧ 读取同一地址的无符号 32 位值；擦除成功时应为 0xFFFFFFFF，即十进制 4294967295。 
     下载验证：程序三次读回并打印 111、222、4294967295；最后一个数对应页擦除后的 0xFFFFFFFF，直观展示首次写入、覆盖更新和再次擦除的结果。 
     寿命与保存方式：每次页擦除都会计入该页的擦写次数，具体耐久指标以器件数据手册为准。范例3 通过再次擦除展示页内容的变化；实际项目可根据更新频率选择 RAM 缓存、批量保存或多页轮换。 

# 12.4 内部Flash库函数（解剖式样张） 
      本章图形积木最终围绕 APM32F103ZET6 的片内 Flash 工作。下面把六块积木按调用顺序拆开：按类型写入单值、按类型读出单值、按类型写入数组、按类型读入数组、擦除指定地址所在页、擦除页并读取返回状态。六块积木实际只有五个库函数——第 5、6 块调用的是同一个 erase_page() ，只是取值方式不同。六块积木共用 INTERNAL_FLASH 类，生成器在用到第一块 Flash 积木时写入 #include "APM32F1xx_flash.h" 和全局对象 INTERNAL_FLASH flash; ，各积木生成的代码都以 flash. 开头。图形块取自本章表10-3，生成源码取自本章 12.4.2～12.4.4 三个范例，函数实现取自天问 Block APM32F103 库 lib/APM32F1xx_flash.h 。 
 表10-3 共 6 个积木，全部是 Flash 读写类，本节逐条解剖，不跳块。 
 说明 　本节【换成 HAL 库怎么写】只给等效调用逻辑，不含时钟树、Flash 等待周期与数据页在链接脚本中的保留配置，不能直接复制编译。 
 先看编译期常量。以下宏不生成函数调用，也不编号成块： FLASH_PAGE_SIZE (2048U) 与 FLASH_PAGE_NUM (256U) 把 512 KB Flash 划成 256 个 2 KB 页； FLASH_START_ADDR (0x08000000)、 FLASH_END_ADDR (0x0807FFFF) 是地址边界； FLASH_ADDR_END_PROTECTED (0x08000800) 是软件保护下限，正好紧接第一页末尾（第一页是 0x08000000～0x080007FF，放中断向量表），0x08000800 已经是第二页的首地址，这条线护住的就是存中断向量表的那一页； FLASH_KEY1 / FLASH_KEY2 是解锁密钥； FLASH_FLAG_BSY / PGERR / WRPRTERR / EOP 和 FLASH_CR_PG / PER / MER / STRT / LOCK 是状态位与控制位。头文件开头注明：写和擦除操作必须打开 HSI。 

#### 一、单值写入与读取 
 （对应表10-3 的“写入数值”“读出数值”两块） 
 【调用链速览】图形块 → 生成的 C++ → INTERNAL_FLASH::writeXXX / readXXX → lib/APM32F1xx_flash.h → FLASH->KEYR / SR / CR 与 Flash 地址空间。写入这一组最后都落到“整页备份、半字编程”，读取这一组只从地址取字节、不拨控制寄存器。 

##### 1、按类型写入一个数值（writeXXX） 
 【积木】 
 
 【图形块生成的源码】 
 flash.writeUChar(0x0807F000U, 51); // 无符号8位整数
flash.writeUShort(0x0807F000U, 12345); // 无符号16位整数
flash.writeUInt(0x0807F000U, 123456789); // 无符号32位整数
flash.writeULong64(0x0807F000U, 1234567890123ULL); // 无符号64位整数
flash.writeChar(0x0807F000U, 65); // 8位整数
flash.writeShort(0x0807F000U, -1234); // 16位整数
flash.writeInt(0x0807F000U, 111); // 32位整数
flash.writeLong64(0x0807F000U, -1111111111LL); // 64位整数
flash.writeFloat(0x0807F000U, 3.14f); // 单精度浮点数
flash.writeDouble(0x0807F000U, 3.1415926); // 双精度浮点数 
 十行都写 0x0807F000 是为了对照十种类型重载的调用形态。实际每个量要分配独立地址——范例1 就是这么排的，在 0x0807F000 附近用了几个不同地址；而且 write() 每次都会整页读改写，同页反复写十次是白烧十次擦写寿命，不要照抄这个地址布局。 
 【函数说明】 
 需要掉电后仍保留一个数值时调用。函数先按 sizeof(类型) 把值拆成字节，再走整页读改写流程。返回 1 只说明地址没有落在保护区，并不代表编程成功；同一地址可反复写入新值，因为底层会先检查目标区间是否全为 0xFF，不是就先擦页。范例1 用这一组在 0x0807F000 附近写入五种不同类型，串口逐项打印读回结果。 
 • data_addr ：目标绝对地址，位于预留的数据页中，且不能低于 FLASH_ADDR_END_PROTECTED 。 
 • Data ：要保存的值，类型由函数名决定，取值范围为该类型全域。 
 • 返回值 ： uint8_t ，1 表示地址通过本函数的保护检查、写入流程已经执行；0 表示目标地址位于软件保护区。返回值是写入接口的状态，不是写入的 Data；需要使用数据时调用 readXXX 读取。 
 【天问库源码】 lib/APM32F1xx_flash.h （十个单值重载连着贴） 
 uint8_t INTERNAL_FLASH::writeUChar(uint32_t data_addr, uint8_t Data)
{
 uint8_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint8_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeUShort(uint32_t data_addr, uint16_t Data)
{
 uint16_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint16_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeUInt(uint32_t data_addr, uint32_t Data)
{
 uint32_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint32_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeULong64(uint32_t data_addr, uint64_t Data)
{
 uint64_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint64_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeChar(uint32_t data_addr, char Data)
{
 char temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(char));
 return 1;
}

uint8_t INTERNAL_FLASH::writeShort(uint32_t data_addr, int16_t Data)
{
 int16_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(int16_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeInt(uint32_t data_addr, int32_t Data)
{
 int32_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(int32_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeLong64(uint32_t data_addr, int64_t Data)
{
 int64_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(int64_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeFloat(uint32_t data_addr, float Data)
{
 float temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(float));
 return 1;
}

uint8_t INTERNAL_FLASH::writeDouble(uint32_t data_addr, double Data)
{
 double temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(double));
 return 1;
} 
 十个单值重载都汇到同一个 write() ，整页读改写和半字编程写在下面两段里。 
 void INTERNAL_FLASH::write(uint32_t data_addr, uint8_t *buf, uint16_t length)
{
 uint32_t secpos;
 uint16_t secoff;
 uint16_t secremain;
 uint16_t i;
 uint8_t flash_buf[FLASH_PAGE_SIZE];

 data_addr = data_addr - FLASH_START_ADDR;
 secpos = data_addr / FLASH_PAGE_SIZE;
 secoff = data_addr % FLASH_PAGE_SIZE;
 secremain = FLASH_PAGE_SIZE - secoff;

 if(length <= secremain) {
 secremain = length;
 }

 while(1) {
 read(FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE, flash_buf, FLASH_PAGE_SIZE);

 for(i = 0; i < secremain; i++) {
 if(flash_buf[secoff + i] != 0xFF) {
 erase_page(FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE);
 break;
 }
 }

 for(i = 0; i < secremain; i++) {
 flash_buf[secoff + i] = buf[i];
 }

 write_one_page(FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE, flash_buf);

 if(length == secremain) {
 break;
 } else {
 secpos++;
 secoff = 0;
 buf += secremain;
 data_addr += secremain;
 length -= secremain;
 if(length > FLASH_PAGE_SIZE) {
 secremain = FLASH_PAGE_SIZE;
 } else {
 secremain = length;
 }
 }
 }
}

void INTERNAL_FLASH::write_one_page(uint32_t data_addr, uint8_t *dat)
{
 uint16_t i;
 uint16_t half_word;

 /* 解锁 Flash */
 if((FLASH->CR & FLASH_CR_LOCK) != 0x00U) {
 FLASH->KEYR = FLASH_KEY1;
 FLASH->KEYR = FLASH_KEY2;
 }

 /* 等待忙标志清除 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除状态标志 */
 FLASH->SR = (FLASH_FLAG_PGERR | FLASH_FLAG_WRPRTERR | FLASH_FLAG_EOP);

 /* 设置编程模式 */
 FLASH->CR |= FLASH_CR_PG;

 /* 半字编程 (APM32F103 必须半字编程) */
 for(i = 0; i < FLASH_PAGE_SIZE / 2; i++) {
 half_word = (uint16_t)(dat[2*i] | (dat[2*i+1] << 8));
 *(__IO uint16_t*)(data_addr + 2*i) = half_word;

 /* 等待操作完成 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);
 }

 /* 清除 EOP 标志 */
 FLASH->SR = FLASH_FLAG_EOP;

 /* 清除编程标志 */
 FLASH->CR &= ~FLASH_CR_PG;

 /* 锁定 Flash */
 FLASH->CR |= FLASH_CR_LOCK;
} 
 【代码怎么走通】 
 ① 十个 writeXXX 单值重载结构一样：先把 Data 装进单元素数组 temp[1] ，检查 data_addr 不低于 FLASH_ADDR_END_PROTECTED ，然后调 write(data_addr, (uint8_t *)temp, sizeof(T)) ，最后返回 1。 sizeof(T) 决定实际写入字节数：UChar/Char 是 1，UShort/Short 是 2，UInt/Int/Float 是 4，ULong64/Long64/Double 是 8。 
 ② write() 把绝对地址减去 FLASH_START_ADDR ，算出页号 secpos 和页内偏移 secoff ；先把整页 2048 字节读进 RAM 里的 flash_buf ，逐字节检查目标区间是否已是 0xFF；只要有一字节不是 0xFF，就调 erase_page() 擦掉该页，再把新数据覆盖到 flash_buf 的对应位置，最后调 write_one_page() 整页写回。跨页时页号加一、偏移清零，继续下一段。 
 ③ write_one_page() 解锁 Flash，清状态标志，置 CR.PG ，把 2048 字节按两个一组拼成半字，逐半字写入目标地址并在每个半字后等 SR.BSY ；写完清 EOP 、清 PG 、上锁。APM32F103 只能半字编程，所以即使只改一个字节也要整页写回。 
 【注意点】 
 — 返回值 1 只表示地址通过保护检查，不表示整页写回成功： write() 丢弃了 erase_page() 的返回值， write_one_page() 也不检查 PGERR / WRPRTERR 。要观察擦除结果用第 6 块的返回状态版本。 
 — 单值重载只查下限、不查上限， data_addr 接近 0x0807FFFF 时可能写越界；数组重载额外检查 data_addr + count * sizeof(T) > FLASH_END_ADDR （UChar/Char 元素为 1 字节，等价于直接加 count）。 
 — 写操作是整页读改写，同页其他数据要先备份；写入期间掉电会留下半页数据。改一个字节的代价是整页擦除加 1024 次半字编程（ write_one_page() 里 FLASH_PAGE_SIZE / 2 次循环），耗时是几十毫秒量级（擦一页约 20 ms，加 1024 次半字编程，具体以手册的 tERASE/tPROG 为准）；所以参数不能按几十毫秒的节奏反复存。 
 十行都写 0x0807F000 是为了对照十种类型重载的调用形态。实际每个量要分配独立地址——范例1 就是这么排的，在 0x0807F000 附近用了几个不同地址；而且 write() 每次都会整页读改写，同页反复写十次是白烧十次擦写寿命，不要照抄这个地址布局。 
 【参数与返回值】 
 • data_addr ：目标绝对地址，位于预留的数据页中，且不能低于 FLASH_ADDR_END_PROTECTED 。 
 • Data ：要保存的值，类型由函数名决定，取值范围为该类型全域。 
 • 返回值 ： uint8_t ，1 表示地址通过本函数的保护检查、写入流程已经执行；0 表示目标地址位于软件保护区。返回值是写入接口的状态，不是写入的 Data；需要使用数据时调用 readXXX 读取。 
 【函数说明】 
 需要掉电后仍保留一个数值时调用。函数先按 sizeof(类型) 把值拆成字节，再走整页读改写流程。返回 1 只说明地址没有落在保护区，并不代表编程成功；同一地址可反复写入新值，因为底层会先检查目标区间是否全为 0xFF，不是就先擦页。范例1 用这一组在 0x0807F000 附近写入五种不同类型，串口逐项打印读回结果。 
 【天问库源码】 lib/APM32F1xx_flash.h （十个单值重载连着贴） 
 uint8_t INTERNAL_FLASH::writeUChar(uint32_t data_addr, uint8_t Data)
{
 uint8_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint8_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeUShort(uint32_t data_addr, uint16_t Data)
{
 uint16_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint16_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeUInt(uint32_t data_addr, uint32_t Data)
{
 uint32_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint32_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeULong64(uint32_t data_addr, uint64_t Data)
{
 uint64_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(uint64_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeChar(uint32_t data_addr, char Data)
{
 char temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(char));
 return 1;
}

uint8_t INTERNAL_FLASH::writeShort(uint32_t data_addr, int16_t Data)
{
 int16_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(int16_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeInt(uint32_t data_addr, int32_t Data)
{
 int32_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(int32_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeLong64(uint32_t data_addr, int64_t Data)
{
 int64_t temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(int64_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeFloat(uint32_t data_addr, float Data)
{
 float temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(float));
 return 1;
}

uint8_t INTERNAL_FLASH::writeDouble(uint32_t data_addr, double Data)
{
 double temp[1] = {Data};
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 write(data_addr, (uint8_t *)temp, sizeof(double));
 return 1;
} 
 十个单值重载都汇到同一个 write() ，整页读改写和半字编程写在下面两段里。 
 void INTERNAL_FLASH::write(uint32_t data_addr, uint8_t *buf, uint16_t length)
{
 uint32_t secpos;
 uint16_t secoff;
 uint16_t secremain;
 uint16_t i;
 uint8_t flash_buf[FLASH_PAGE_SIZE];

 data_addr = data_addr - FLASH_START_ADDR;
 secpos = data_addr / FLASH_PAGE_SIZE;
 secoff = data_addr % FLASH_PAGE_SIZE;
 secremain = FLASH_PAGE_SIZE - secoff;

 if(length <= secremain) {
 secremain = length;
 }

 while(1) {
 read(FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE, flash_buf, FLASH_PAGE_SIZE);

 for(i = 0; i < secremain; i++) {
 if(flash_buf[secoff + i] != 0xFF) {
 erase_page(FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE);
 break;
 }
 }

 for(i = 0; i < secremain; i++) {
 flash_buf[secoff + i] = buf[i];
 }

 write_one_page(FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE, flash_buf);

 if(length == secremain) {
 break;
 } else {
 secpos++;
 secoff = 0;
 buf += secremain;
 data_addr += secremain;
 length -= secremain;
 if(length > FLASH_PAGE_SIZE) {
 secremain = FLASH_PAGE_SIZE;
 } else {
 secremain = length;
 }
 }
 }
}

void INTERNAL_FLASH::write_one_page(uint32_t data_addr, uint8_t *dat)
{
 uint16_t i;
 uint16_t half_word;

 /* 解锁 Flash */
 if((FLASH->CR & FLASH_CR_LOCK) != 0x00U) {
 FLASH->KEYR = FLASH_KEY1;
 FLASH->KEYR = FLASH_KEY2;
 }

 /* 等待忙标志清除 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除状态标志 */
 FLASH->SR = (FLASH_FLAG_PGERR | FLASH_FLAG_WRPRTERR | FLASH_FLAG_EOP);

 /* 设置编程模式 */
 FLASH->CR |= FLASH_CR_PG;

 /* 半字编程 (APM32F103 必须半字编程) */
 for(i = 0; i < FLASH_PAGE_SIZE / 2; i++) {
 half_word = (uint16_t)(dat[2*i] | (dat[2*i+1] << 8));
 *(__IO uint16_t*)(data_addr + 2*i) = half_word;

 /* 等待操作完成 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);
 }

 /* 清除 EOP 标志 */
 FLASH->SR = FLASH_FLAG_EOP;

 /* 清除编程标志 */
 FLASH->CR &= ~FLASH_CR_PG;

 /* 锁定 Flash */
 FLASH->CR |= FLASH_CR_LOCK;
} 
 【代码怎么走通】 
 ① 十个 writeXXX 单值重载结构一样：先把 Data 装进单元素数组 temp[1] ，检查 data_addr 不低于 FLASH_ADDR_END_PROTECTED ，然后调 write(data_addr, (uint8_t *)temp, sizeof(T)) ，最后返回 1。 sizeof(T) 决定实际写入字节数：UChar/Char 是 1，UShort/Short 是 2，UInt/Int/Float 是 4，ULong64/Long64/Double 是 8。 
 ② write() 把绝对地址减去 FLASH_START_ADDR ，算出页号 secpos 和页内偏移 secoff ；先把整页 2048 字节读进 RAM 里的 flash_buf ，逐字节检查目标区间是否已是 0xFF；只要有一字节不是 0xFF，就调 erase_page() 擦掉该页，再把新数据覆盖到 flash_buf 的对应位置，最后调 write_one_page() 整页写回。跨页时页号加一、偏移清零，继续下一段。 
 ③ write_one_page() 解锁 Flash，清状态标志，置 CR.PG ，把 2048 字节按两个一组拼成半字，逐半字写入目标地址并在每个半字后等 SR.BSY ；写完清 EOP 、清 PG 、上锁。APM32F103 只能半字编程，所以即使只改一个字节也要整页写回。 
 【注意点】 
 — 返回值 1 只表示地址通过保护检查，不表示整页写回成功： write() 丢弃了 erase_page() 的返回值， write_one_page() 也不检查 PGERR / WRPRTERR 。要观察擦除结果用第 6 块的返回状态版本。 
 — 单值重载只查下限、不查上限， data_addr 接近 0x0807FFFF 时可能写越界；数组重载额外检查 data_addr + count * sizeof(T) > FLASH_END_ADDR （UChar/Char 元素为 1 字节，等价于直接加 count）。 
 — 写操作是整页读改写，同页其他数据要先备份；写入期间掉电会留下半页数据。改一个字节的代价是整页擦除加 1024 次半字编程（ write_one_page() 里 FLASH_PAGE_SIZE / 2 次循环），耗时是几十毫秒量级（擦一页约 20 ms，加 1024 次半字编程，具体以手册的 tERASE/tPROG 为准）；所以参数不能按几十毫秒的节奏反复存。 
 — 头文件注明写和擦除必须打开 HSI；时钟源不对时编程会失败。本工程 72 MHz 来自 8 MHz HSE 经 PLL×9——APM32F103 的 PLL 输入只有 HSI/2 和 HSE 两路，倍频上限 ×16，HSI/2 最多只能到 64 MHz，到不了 72 MHz，所以系统时钟来自 HSE。切到 HSE 后 HSI 是否还开着取决于初始化代码，不能默认它常开；擦写前要先置 RCC->CR.HSION 并等 HSIRDY 置位，头文件那句“必须打开 HSI”对本工程是硬要求（若所用库的初始化里已经把 HSI 打开并保持常开，以实际工程为准）。 
 — temp[1] 和 flash_buf[2048] 都是栈上的局部数组，在 RAM 里，不是寄存器。这里有个真实风险： flash_buf 一项就吃掉 2 KB 栈，而本章工程 _min_Stack_Size 只有 1 KB，连 256 字节的打印缓冲都要挪进 static 区；不先调大栈就把 write() 压下去，第一次写入就可能 HardFault。要用这一组，先确认启动文件里的栈够，或把缓冲改成静态分配。 
 【寄存器与内存落点】 write() / write_one_page() 实际拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 FLASH->KEYR 
 FLASH_KEY1 / FLASH_KEY2 
 依次写两个密钥解锁，仅当 CR.LOCK 为 1 时执行 
 
 FLASH->SR 
 PGERR / WRPRTERR / EOP 位写 1 
 操作前清状态标志 
 
 FLASH->CR.PG 
 1 
 进入半字编程模式 
 
 (__IO uint16_t*)(addr+2*i) 
 拼成的半字 
 逐半字写入 Flash 地址 
 
 FLASH->SR.BSY 
 等到 0 
 每个半字后等编程结束 
 
 FLASH->SR.EOP 
 写 1 清 
 清除操作完成标志 
 
 FLASH->CR.PG 
 0 
 关闭编程模式 
 
 FLASH->CR.LOCK 
 1 
 写完重新上锁 
 
 temp[1] / flash_buf[2048] 
 Data / 整页副本 
 RAM 局部数组，不是寄存器 
 
 【换成 HAL 库怎么写】 HAL_FLASH_Program 逐半字编程 
 HAL_FLASH_Unlock();
HAL_FLASH_Program(FLASH_TYPEPROGRAM_HALFWORD, 0x0807F000U, (uint64_t)0x0033U);
HAL_FLASH_Lock(); 
 HAL_FLASH_Program （apm32f1xx_hal_flash.c）按 TypeProgram 决定循环次数：HALFWORD 一次、WORD 两次、DOUBLEWORD 四次，内部调 FLASH_Program_HalfWord() 置 CR.PG 并写半字，每次等 BSY、清 PG。先擦除目标页（见第 5 块 HAL_FLASHEx_Erase ）， HAL_FLASH_Program 只能把 1 写成 0，目标不是擦除态就写不进去。HAL 没有“按类型”的十种重载，8 位值要自己拼成半字；整页读改写也没有现成函数，要保留同页其他数据，得照 write() 自己把页读进 RAM、判断 0xFF、必要时擦除再逐半字写回。 

##### 2、按类型读出一个数值（readXXX） 
 【积木】 
 
 【图形块生成的源码】 
 flash.readUChar(0x0807F000U) // 无符号8位整数
flash.readUShort(0x0807F000U) // 无符号16位整数
flash.readUInt(0x0807F000U) // 无符号32位整数
flash.readULong64(0x0807F000U) // 无符号64位整数
flash.readChar(0x0807F000U) // 8位整数
flash.readShort(0x0807F000U) // 16位整数
flash.readInt(0x0807F000U) // 32位整数
flash.readLong64(0x0807F000U) // 64位整数
flash.readFloat(0x0807F000U) // 单精度浮点数
flash.readDouble(0x0807F000U) // 双精度浮点数 
 【函数说明】 
 需要把保存在 Flash 里的参数恢复到变量时调用。函数名决定返回类型，读出时按同一类型解释字节。读取只做地址取值，不涉及擦写时序，也不检查地址范围。范例1 在五个写入地址按对应类型读回，再由 UART1（115200）逐项打印，形成五组写入与读取对应结果。 
 • data_addr ：要读取的绝对 Flash 地址，通常与此前写入时相同。 
 • 返回值 ：返回该地址按选定类型解释的数据。它不是成功/失败状态码；例如擦除态 0xFF 会被解释为 255、-1 或很大的浮点数，取决于所选类型。 
 【天问库源码】 lib/APM32F1xx_flash.h （十个单值重载连着贴） 
 int8_t INTERNAL_FLASH::readChar(uint32_t data_addr) { int8_t value = 0; return readALL(data_addr, value); }
uint8_t INTERNAL_FLASH::readUChar(uint32_t data_addr) { uint8_t value = 0; return readALL(data_addr, value); }
int16_t INTERNAL_FLASH::readShort(uint32_t data_addr) { int16_t value = 0; return readALL(data_addr, value); }
uint16_t INTERNAL_FLASH::readUShort(uint32_t data_addr) { uint16_t value = 0; return readALL(data_addr, value); }
int32_t INTERNAL_FLASH::readInt(uint32_t data_addr) { int32_t value = 0; return readALL(data_addr, value); }
uint32_t INTERNAL_FLASH::readUInt(uint32_t data_addr) { uint32_t value = 0; return readALL(data_addr, value); }
int64_t INTERNAL_FLASH::readLong64(uint32_t data_addr) { int64_t value = 0; return readALL(data_addr, value); }
uint64_t INTERNAL_FLASH::readULong64(uint32_t data_addr) { uint64_t value = 0; return readALL(data_addr, value); }
float INTERNAL_FLASH::readFloat(uint32_t data_addr) { float value = 0; return readALL(data_addr, value); }
double INTERNAL_FLASH::readDouble(uint32_t data_addr) { double value = 0; return readALL(data_addr, value); } 
 底层读取函数单独贴出： 
 template <class T> T INTERNAL_FLASH::readALL(uint32_t address, T &value)
{
 read(address, (uint8_t *)&value, sizeof(T));
 return value;
}

void INTERNAL_FLASH::read(uint32_t data_addr, uint8_t *buf, uint32_t length)
{
 for(uint32_t i = 0; i < length; i++) {
 buf[i] = *(__IO uint8_t*)(data_addr + i);
 }
} 
 【代码怎么走通】 
 ① 十个 readXXX 单值函数都是一行：在栈上建一个 T 类型局部变量 value = 0 ，调模板 readALL(data_addr, value) ，再把结果返回。函数名决定返回类型，与变量类型一致。 
 ② readALL() 用 read(address, (uint8_t *)&value, sizeof(T)) 把 sizeof(T) 个字节读进 value 的地址，然后返回 value 。 sizeof(T) 决定读几个字节：UChar/Char 是 1，UShort/Short 是 2，UInt/Int/Float 是 4，ULong64/Long64/Double 是 8。 
 ③ read() 用 for 循环从 data_addr + i 逐个取 (__IO uint8_t*) 的值放进 buf[i] ，全程不写任何寄存器。 
 【注意点】 
 — 读函数不检查地址范围，低于保护下限或超出 0x0807FFFF 都会照读；地址无效时读到什么由硬件决定。 
 — 返回的是按类型解释的值，不是状态码；擦除态 0xFF 会被解释为 255、-1 或很大的浮点数，取决于所选类型。 
 — 写入和读出要用同一类型，否则字节解释错位。 
 — read() 也被写入路径调用，用来做整页备份；它只读字节，不碰 Flash 控制寄存器。 
 — value 、 buf 指向的接收变量都在 RAM 里，不是寄存器。 
 【寄存器与内存落点】 读操作不拨控制寄存器 
 寄存器 / 位 
 值 
 作用 
 
 Flash 地址空间 
 (__IO uint8_t*)(addr+i) 
 直接从 Flash 地址取字节，不写寄存器 
 
 value（栈上局部变量） 
 由类型决定 
 RAM 变量，不是寄存器 
 
 buf 
 &value 
 指向 RAM 里的局部变量 
 
 【换成 HAL 库怎么写】 HAL 没有读函数，直接按地址取 
 uint8_t v = *(__IO uint8_t *)0x0807F000U;
uint32_t w = *(__IO uint32_t *)0x0807F004U; 
 HAL 库只提供擦除和编程 API，没有 read 函数。Flash 在读周期里和普通内存一样，直接解引用地址即可；天问库的 readXXX 只是把这一步按类型包装了一层。 

#### 二、数组写入与读取 
 （对应表10-3 的“写入数组”“读入数组”两块） 
 【调用链速览】图形块 → 生成的 C++ → INTERNAL_FLASH::writeXXX(数组) / readXXX(数组) → lib/APM32F1xx_flash.h → FLASH->KEYR / SR / CR 与 Flash 地址空间。数组积木只是把 count 乘上元素宽度后交给同一个 write() / read() ，落点与单值完全相同。 

##### 3、按类型写入数组（writeXXX 数组重载） 
 【积木】 
 
 【图形块生成的源码】 
 flash.writeUChar(0x0807F000U, values, 4); // 无符号8位整数
flash.writeUShort(0x0807F000U, values, 4); // 无符号16位整数
flash.writeUInt(0x0807F000U, values, 4); // 无符号32位整数
flash.writeULong64(0x0807F000U, values, 4); // 无符号64位整数
flash.writeChar(0x0807F000U, values, 4); // 8位整数
flash.writeShort(0x0807F000U, values, 4); // 16位整数
flash.writeInt(0x0807F000U, values, 4); // 32位整数
flash.writeLong64(0x0807F000U, values, 4); // 64位整数
flash.writeFloat(0x0807F000U, values, 4); // 单精度浮点数
flash.writeDouble(0x0807F000U, values, 4); // 双精度浮点数 
 上面十行是十种重载的调用形态对照， values 只是形参示意，一个变量不可能同时是 uint8_t * 、 float * 、 double * ，实际按类型各声明一个数组。范例2 用的是 float arr[4] 和 char text[11] ，可以对上。 
 【函数说明】 
 需要一次保存成组数据时调用。count 是元素数不是字节数，底层乘 sizeof(T) 换算。数组重载比单值重载多查一项上限，起始地址加总字节数超过 0x0807FFFF 就直接返回 0，不写入。范例2 把 arr[4] 的四个 float 写到 0x0807F040 起始的 16 字节，又把 text 的 11 个字符写到 0x0807F000～0x0807F00A，两段同页但不重叠。 
 • data_addr ：数组写入起始绝对地址，应在预留数据区内。 
 • Data ：源数组首地址；若保存字符串，是否包含末尾零字符由 count 决定。 
 • count ：要写入的元素个数；UChar 的每个元素为 1 字节，其他类型重载按各自元素大小换算。 
 • 返回值 ：返回 1 表示起始地址和长度通过本函数的范围检查并执行写入流程；返回 0 表示地址进入软件保护区或请求范围超过本函数允许的 Flash 末端。返回值不是已写入的字节数。 
 【天问库源码】 lib/APM32F1xx_flash.h （十个数组重载连着贴） 
 uint8_t INTERNAL_FLASH::writeUChar(uint32_t data_addr, uint8_t *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count);
 return 1;
}

uint8_t INTERNAL_FLASH::writeUShort(uint32_t data_addr, uint16_t *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(uint16_t) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(uint16_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeUInt(uint32_t data_addr, uint32_t *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(uint32_t) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(uint32_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeULong64(uint32_t data_addr, uint64_t *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(uint64_t) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(uint64_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeChar(uint32_t data_addr, char *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count);
 return 1;
}

uint8_t INTERNAL_FLASH::writeShort(uint32_t data_addr, int16_t *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(int16_t) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(int16_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeInt(uint32_t data_addr, int32_t *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(int32_t) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(int32_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeLong64(uint32_t data_addr, int64_t *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(int64_t) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(int64_t));
 return 1;
}

uint8_t INTERNAL_FLASH::writeFloat(uint32_t data_addr, float *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(float) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(float));
 return 1;
}

uint8_t INTERNAL_FLASH::writeDouble(uint32_t data_addr, double *Data, uint32_t count)
{
 if(data_addr < FLASH_ADDR_END_PROTECTED) return 0;
 if(data_addr + count * sizeof(double) > FLASH_END_ADDR) return 0;
 write(data_addr, (uint8_t *)Data, count * sizeof(double));
 return 1;
} 
 底层 write() / write_one_page() 与第 1 块相同，在这里不再重复。数组写只是把 count 乘上 sizeof(T) 后交给同一个 write() 。 
 【代码怎么走通】 
 ① 十个数组写重载先检查起始地址不低于保护下限，再检查 data_addr + count * sizeof(T) 不超过 FLASH_END_ADDR ，然后调 write(data_addr, (uint8_t *)Data, count * sizeof(T)) ，返回 1。count 是元素数，乘上 sizeof(T) 才是字节数。 
 ② write() 的流程与第 1 块一样：算页号和偏移，整页读进 flash_buf ，目标区间有非 0xFF 字节就擦页，覆盖数据，再 write_one_page() 整页写回；超页则页号加一继续。 
 ③ write_one_page() 按半字写入、每半字后等 BSY，写完清标志上锁。数组越长，跨页次数越多，每次跨页都可能触发一次整页擦除。 
 【注意点】 
 — count 是元素个数：UChar 数组写 4 个是 4 字节，Float 数组写 4 个是 16 字节。 
 — 数组重载检查上限 data_addr + count * sizeof(T) > FLASH_END_ADDR ，单值重载没有这个检查。这里的判断偏保守：写 count 字节的末地址是 A + count * sizeof(T) - 1 ，库按 > 比，等于把"末字节正好落在 0x0807FFFF"也算越界，最后一个字节写不进去；写满整个 Flash 的边界时要按这个保守口径留出 1 字节。 
 — 可用范围是 0x08000800 到 0x0807FFFF，但程序本身占用前部页；要先把数据页留出来，别和代码重叠。 
 — 跨页写入时每页都可能整页擦除，同页其他数据先备份。 
 — flash_buf 在 RAM 里，不是寄存器。 
 【寄存器与内存落点】 这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 writeXXX(数组) 范围检查 
 count * sizeof(T) 
 软件检查，不拨寄存器 
 
 FLASH->KEYR 
 FLASH_KEY1 / FLASH_KEY2 
 依次写两个密钥解锁 
 
 FLASH->SR 
 PGERR / WRPRTERR / EOP 位写 1 
 操作前清状态标志 
 
 FLASH->CR.PG 
 1 
 进入半字编程模式 
 
 (__IO uint16_t*)(addr+2*i) 
 拼成的半字 
 逐半字写入 Flash 地址 
 
 FLASH->SR.BSY 
 等到 0 
 每个半字后等编程结束 
 
 FLASH->SR.EOP 
 写 1 清 
 清除操作完成标志 
 
 FLASH->CR.PG 
 0 
 关闭编程模式 
 
 FLASH->CR.LOCK 
 1 
 写完重新上锁 
 
 flash_buf[2048] 
 整页副本 
 RAM 局部数组，不是寄存器 
 
 【换成 HAL 库怎么写】 HAL 逐半字写数组 
 uint8_t data[4] = {1, 2, 3, 4};
HAL_FLASH_Unlock();
for (uint32_t i = 0; i < 2U; i++) {
 HAL_FLASH_Program(FLASH_TYPEPROGRAM_HALFWORD, 0x0807F000U + 2U * i,
 (uint64_t)(uint16_t)(data[2*i] | (data[2*i+1] << 8)));
}
HAL_FLASH_Lock(); 

##### 4、按类型读入数组（readXXX 数组重载） 
 【积木】 
 
 【图形块生成的源码】 
 flash.readUChar(0x0807F000U, values, 4); // 无符号8位整数
flash.readUShort(0x0807F000U, values, 4); // 无符号16位整数
flash.readUInt(0x0807F000U, values, 4); // 无符号32位整数
flash.readULong64(0x0807F000U, values, 4); // 无符号64位整数
flash.readChar(0x0807F000U, values, 4); // 8位整数
flash.readShort(0x0807F000U, values, 4); // 16位整数
flash.readInt(0x0807F000U, values, 4); // 32位整数
flash.readLong64(0x0807F000U, values, 4); // 64位整数
flash.readFloat(0x0807F000U, values, 4); // 单精度浮点数
flash.readDouble(0x0807F000U, values, 4); // 双精度浮点数 
 同样， values 只是形参示意，十行按类型各声明一个接收数组；范例2 的 readArr[4] （float）和 readText[11] （char）就是现成例子。 
 【函数说明】 
 需要一次恢复成组数据时调用。函数返回 void，数据落在传入的数组里，count 要和写入时一致，否则读多读少。范例2 从 0x0807F040 读出四个 float 写入 readArr，从 0x0807F000 读出 11 个字节写入 readText，再按固定次数逐项打印；读字符不依赖结尾零字符。 
 • data_addr ：读取起始绝对地址，应与保存该数组的地址一致。 
 • Data ：接收数组首地址，容量至少 count 个对应类型元素。 
 • count ：读取的元素个数；UChar 每项 1 字节，其他类型按各自大小换算。 
 • 返回值 ：void，读取结果直接写入 Data 指向的数组。 
 【天问库源码】 lib/APM32F1xx_flash.h （十个数组重载连着贴） 
 void INTERNAL_FLASH::readChar(uint32_t data_addr, char *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count); }
void INTERNAL_FLASH::readUChar(uint32_t data_addr, uint8_t *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count); }
void INTERNAL_FLASH::readShort(uint32_t data_addr, int16_t *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(int16_t)); }
void INTERNAL_FLASH::readUShort(uint32_t data_addr, uint16_t *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(uint16_t)); }
void INTERNAL_FLASH::readInt(uint32_t data_addr, int32_t *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(int32_t)); }
void INTERNAL_FLASH::readUInt(uint32_t data_addr, uint32_t *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(uint32_t)); }
void INTERNAL_FLASH::readLong64(uint32_t data_addr, int64_t *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(int64_t)); }
void INTERNAL_FLASH::readULong64(uint32_t data_addr, uint64_t *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(uint64_t)); }
void INTERNAL_FLASH::readFloat(uint32_t data_addr, float *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(float)); }
void INTERNAL_FLASH::readDouble(uint32_t data_addr, double *Data, uint32_t count) { read(data_addr, (uint8_t *)Data, count * sizeof(double)); } 
 共用的底层 read() 与第 2 块相同： 

#### 三、页擦除 
 （对应表10-3 的“擦除页”“擦除页并返回状态”两块） 
 【调用链速览】图形块 → 生成的 C++ → INTERNAL_FLASH::erase_page() → lib/APM32F1xx_flash.h → FLASH->CR.PER / FLASH->AR / FLASH->CR.STRT 。两块积木调用同一个擦除函数，一块直接调用，一块把返回值交给条件判断。 

##### 5、擦除指定地址所在的整页（erase_page） 
 【积木】 
 
 【图形块生成的源码】 
 flash.erase_page(0x0807F000U); 
 【函数说明】 
 需要清空一个数据页时调用。参数指向页内任意地址即可，函数自己按 (Page_Address - FLASH_START_ADDR) / FLASH_PAGE_SIZE 算出页号，把整页擦成 0xFF。擦除按整页进行，参数落在页内任何位置都擦同一页。返回 1 只说明地址通过保护检查并启动了擦除，不等于硬件确认成功。 
 • Page_Address ：目标 Flash 页内的绝对地址，应位于已预留的数据页，不能低于 FLASH_ADDR_END_PROTECTED 。 
 • 返回值 ： uint8_t ，返回 1 表示地址通过保护检查且页擦除流程已执行；返回 0 表示地址低于软件保护下限。 
 【天问库源码】 lib/APM32F1xx_flash.h 
 uint8_t INTERNAL_FLASH::erase_page(uint32_t Page_Address)
{
 uint32_t data_addr = Page_Address - FLASH_START_ADDR;
 uint32_t secpos = data_addr / FLASH_PAGE_SIZE;

 if(Page_Address < FLASH_ADDR_END_PROTECTED) return 0;

 /* 解锁 Flash */
 if((FLASH->CR & FLASH_CR_LOCK) != 0x00U) {
 FLASH->KEYR = FLASH_KEY1;
 FLASH->KEYR = FLASH_KEY2;
 }

 /* 等待忙标志清除 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除状态标志 */
 FLASH->SR = (FLASH_FLAG_PGERR | FLASH_FLAG_WRPRTERR | FLASH_FLAG_EOP);

 /* 启动页擦除 */
 FLASH->CR |= FLASH_CR_PER;
 FLASH->AR = (FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE);
 FLASH->CR |= FLASH_CR_STRT;

 /* 等待操作完成 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除 EOP 标志 */
 FLASH->SR = FLASH_FLAG_EOP;

 /* 清除页擦除标志 */
 FLASH->CR &= ~FLASH_CR_PER;

 /* 锁定 Flash */
 FLASH->CR |= FLASH_CR_LOCK;

 return 1;
} 
 库里还有 FLASH_erase_page_all() 全片擦除，图形化指令表里没有对应积木，只能手写调用，源码附在下面供参考；它会连程序本身一起清掉，慎用。 
 uint8_t INTERNAL_FLASH::FLASH_erase_page_all(void)
{
 /* 解锁 Flash */
 if((FLASH->CR & FLASH_CR_LOCK) != 0x00U) {
 FLASH->KEYR = FLASH_KEY1;
 FLASH->KEYR = FLASH_KEY2;
 }

 /* 等待忙标志清除 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除状态标志 */
 FLASH->SR = (FLASH_FLAG_PGERR | FLASH_FLAG_WRPRTERR | FLASH_FLAG_EOP);

 /* 启动全片擦除 */
 FLASH->CR |= FLASH_CR_MER;
 FLASH->CR |= FLASH_CR_STRT;

 /* 等待操作完成 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除 EOP 标志 */
 FLASH->SR = FLASH_FLAG_EOP;

 /* 锁定 Flash */
 FLASH->CR |= FLASH_CR_LOCK;

 return 1;
} 
 【代码怎么走通】 
 ① erase_page() 先算页号 secpos = (Page_Address - FLASH_START_ADDR) / FLASH_PAGE_SIZE ，并检查 Page_Address 不低于 FLASH_ADDR_END_PROTECTED ；低于就返回 0，什么都不做。 
 ② 解锁 Flash： CR.LOCK 为 1 时依次写 KEYR 两个密钥；等 SR.BSY 清；写 SR 清 PGERR 、 WRPRTERR 、 EOP 。 
 ③ 置 CR.PER ，把页对齐地址写进 FLASH->AR ，置 CR.STRT 启动擦除；等 SR.BSY 清；写 SR 清 EOP ；清 CR.PER ；置 CR.LOCK 上锁，返回 1。 
 ④ 参数可以是页内任意地址，函数自己按 2 KB 边界对齐；同页所有数据一起清成 0xFF。 
 【注意点】 
 — 返回 1 只表示地址通过保护检查并启动了擦除流程；函数没有检查 SR 里的 PGERR / WRPRTERR ，也没有超时退出， BSY 一直不清就会死等。 
 — 低于 0x08000800 的地址返回 0，不擦除。 
 — 擦除按整页进行，参数落在页内任何位置都擦同一页。 
 — 擦一页期间（几十毫秒量级，具体以 tERASE 为准）CPU 从 Flash 取指会被挂起，中断响应跟着推迟，串口按字节收的数据可能丢，擦写期间别指望实时收发。 
 — 擦除期间掉电会留下半擦状态；关键数据要备份。 
 — FLASH_erase_page_all() 连程序一起擦，图形化里没有对应积木，别误用。注意它退出时没有清 FLASH_CR_MER ，和上面 erase_page() 擦完清 CR.PER 的写法不对称：MER 会一直留着，下次解锁后任何置 STRT 的操作都可能再触发一次全片擦除，这段源码要连这个缺陷一起读。 
 【寄存器与内存落点】 erase_page() 实际拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 FLASH->KEYR 
 FLASH_KEY1 / FLASH_KEY2 
 依次写两个密钥解锁 
 
 FLASH->SR 
 PGERR / WRPRTERR / EOP 位写 1 
 操作前清状态标志 
 
 FLASH->CR.PER 
 1 
 进入页擦除模式 
 
 FLASH->AR 
 页对齐地址 
 指定要擦除的页 
 
 FLASH->CR.STRT 
 1 
 启动擦除 
 
 FLASH->SR.BSY 
 等到 0 
 等擦除完成 
 
 FLASH->SR.EOP 
 写 1 清 
 清除操作完成标志 
 
 FLASH->CR.PER 
 0 
 退出页擦除模式 
 
 FLASH->CR.LOCK 
 1 
 擦完重新上锁 
 
 【换成 HAL 库怎么写】 用 HAL_FLASHEx_Erase 擦一页 
 HAL_FLASH_Unlock();
FLASH_EraseInitTypeDef erase = {0};
erase.TypeErase = FLASH_TYPEERASE_PAGES;
erase.Banks = FLASH_BANK_1;
erase.PageAddress = 0x0807F000U;
erase.NbPages = 1;
uint32_t PageError = 0;
HAL_FLASHEx_Erase(&erase, &PageError);
HAL_FLASH_Lock(); 
 HAL_FLASHEx_Erase （apm32f1xx_hal_flash_ex.c）对每页调 FLASH_PageErase() ，后者置 CR.PER 、写 AR 、置 CR.STRT ，和上面的寄存器序列一一对应；HAL 额外等 BSY 带超时，并返回 HAL_StatusTypeDef 与出错页地址。 

##### 6、擦除指定页并读取返回状态（erase_page 返回值） 
 【积木】 
 
 【图形块生成的源码】 
 flash.erase_page(0x0807F000U) // 值积木，生成表达式，无分号
if (flash.erase_page(0x0807F000U) == 0U) { } // 放进判断：0 表示地址受保护 
 【函数说明】 
 开始一次页更新前先擦页，并用返回值判断地址是否合法。判断写法是 flash.erase_page(addr) == 0 或 != 0 ；返回 0 的唯一原因是地址低于 0x08000800。范例1 和范例2 都用这块积木的返回值决定是继续写入还是停在错误提示。 
 • Page_Address ：目标 Flash 页内的绝对地址，应位于已预留的数据页，不能低于 FLASH_ADDR_END_PROTECTED 。 
 • 返回值 ： uint8_t ，返回 1 表示地址通过保护检查且页擦除流程已执行；返回 0 表示地址低于软件保护下限。 
 【天问库源码】 lib/APM32F1xx_flash.h （与第 5 块同一个函数） 
 uint8_t INTERNAL_FLASH::erase_page(uint32_t Page_Address)
{
 uint32_t data_addr = Page_Address - FLASH_START_ADDR;
 uint32_t secpos = data_addr / FLASH_PAGE_SIZE;

 if(Page_Address < FLASH_ADDR_END_PROTECTED) return 0;

 /* 解锁 Flash */
 if((FLASH->CR & FLASH_CR_LOCK) != 0x00U) {
 FLASH->KEYR = FLASH_KEY1;
 FLASH->KEYR = FLASH_KEY2;
 }

 /* 等待忙标志清除 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除状态标志 */
 FLASH->SR = (FLASH_FLAG_PGERR | FLASH_FLAG_WRPRTERR | FLASH_FLAG_EOP);

 /* 启动页擦除 */
 FLASH->CR |= FLASH_CR_PER;
 FLASH->AR = (FLASH_START_ADDR + secpos * FLASH_PAGE_SIZE);
 FLASH->CR |= FLASH_CR_STRT;

 /* 等待操作完成 */
 while((FLASH->SR & FLASH_FLAG_BSY) != 0x00U);

 /* 清除 EOP 标志 */
 FLASH->SR = FLASH_FLAG_EOP;

 /* 清除页擦除标志 */
 FLASH->CR &= ~FLASH_CR_PER;

 /* 锁定 Flash */
 FLASH->CR |= FLASH_CR_LOCK;

 return 1;
} 
 【代码怎么走通】 
 ① 这块和第 5 块调用的是同一个 erase_page() ，没有第二个函数；区别只在积木是值积木，把返回值交给条件判断。 
 ② 返回 0 的唯一情况是 Page_Address < FLASH_ADDR_END_PROTECTED ，也就是地址低于 0x08000800。 
 ③ 返回 1 表示通过保护检查并启动了擦除流程；和第 5 块一样，函数不检查 SR 错误标志，所以 1 不等于“擦除真的成功”。 
 【注意点】 
 — 判断写法是 flash.erase_page(addr) == 0 或 != 0 ；即使返回 1，也要靠读回 0xFF 或 HAL 的返回状态确认擦除结果。 
 — 擦除后按 32 位无符号读回是 4294967295，对应 0xFFFFFFFF。 
 — 返回值是 RAM 里的临时值，不是寄存器。 
 — 同页其他数据会一起被清掉，擦除前先备份。 
 【寄存器与内存落点】 擦除流程拨动的开关（与第 5 块相同） 
 寄存器 / 位 
 值 
 作用 
 
 FLASH->KEYR 
 FLASH_KEY1 / FLASH_KEY2 
 依次写两个密钥解锁 
 
 FLASH->SR 
 PGERR / WRPRTERR / EOP 位写 1 
 操作前清状态标志 
 
 FLASH->CR.PER 
 1 
 进入页擦除模式 
 
 FLASH->AR 
 页对齐地址 
 指定要擦除的页 
 
 FLASH->CR.STRT 
 1 
 启动擦除 
 
 FLASH->SR.BSY 
 等到 0 
 等擦除完成 
 
 FLASH->SR.EOP 
 写 1 清 
 清除操作完成标志 
 
 FLASH->CR.PER 
 0 
 退出页擦除模式 
 
 FLASH->CR.LOCK 
 1 
 擦完重新上锁 
 
 返回值 status 
 0 或 1 
 软件状态值，在 RAM 里，不是寄存器 
 
 【换成 HAL 库怎么写】 HAL 返回状态与出错页地址 
 HAL_FLASH_Unlock();
FLASH_EraseInitTypeDef erase = {0};
erase.TypeErase = FLASH_TYPEERASE_PAGES;
erase.Banks = FLASH_BANK_1;
erase.PageAddress = 0x0807F000U;
erase.NbPages = 1;
uint32_t PageError = 0xFFFFFFFFU;
HAL_StatusTypeDef st = HAL_FLASHEx_Erase(&erase, &PageError);
HAL_FLASH_Lock();
if (st != HAL_OK) { /* PageError 指出错页地址 */ } 
 HAL 用 HAL_StatusTypeDef 返回成败， PageError 指出错页；比天问库的 0/1 信息更完整。天问库的 0 只对应“地址受保护”，HAL 的 HAL_ERROR 还可能是超时或编程错误。 

#### 四、串起来：一次完整调用与常见故障 
 把六块积木按范例3 的顺序串成一段完整流程，就是一个能跑的读写骨架。初始化只做一次：UART1 设 115200 打印结果，Flash 数据页在链接脚本里先留出来。范例3 的顺序最完整——擦页、写入、读回、覆盖更新、再次擦除、读回确认。 
 /* 初始化阶段：UART1 115200；数据页 0x0807F000 所在 2 KB 页已预留 */
Serial1.begin(115200);

/* 擦页并读返回状态 */
if (flash.erase_page(0x0807F000U) == 0U) {
 Serial1.println("erase blocked");
 while (1) { delay(100); } /* 地址受保护，停住 */
}

/* 单值写入与读回 */
flash.writeInt(0x0807F000U, 111);
Serial1.println(flash.readInt(0x0807F000U)); /* 111 */

/* 覆盖更新：底层读改写，同地址再写一次 */
flash.writeInt(0x0807F000U, 222);
Serial1.println(flash.readInt(0x0807F000U)); /* 222 */

/* 再次擦除并读回擦除态 */
flash.erase_page(0x0807F000U);
Serial1.println(flash.readUInt(0x0807F000U)); /* 4294967295 = 0xFFFFFFFF */

/* 数组写入与读回（范例2 的数据布局） */
float arr[4] = {1.5f, 2.5f, 3.5f, 4.5f};
float readArr[4];
flash.writeFloat(0x0807F040U, arr, 4); /* 16 字节 */
flash.readFloat(0x0807F040U, readArr, 4);
for (uint8_t i = 0; i < 4; i++) {
 Serial1.println(readArr[i], 2); /* 1.50 / 2.50 / 3.50 / 4.50 */
} 
 writeInt() 对同一地址写两次，第二次仍能写进去，靠的是 write() 先读整页、发现目标区间不是 0xFF 就擦页再写；这一步是库内部做的，调用方看不到。最后一次 erase_page() 把整页恢复成 0xFFFFFFFF，按 readUInt() 读回就是 4294967295。数组那段把 4 个 float 写到 0x0807F040，和 0x0807F000 起步的字符数据同页但不重叠，下次擦页会一起清掉。 
 跑不通按现象查：写入后读回还是旧值，先看目标地址是否落在 0x08000800 以下被保护；读回是乱码或类型对不上，查写入和读取是否用了同一类型、count 是否一致；写入直接跑飞，查写/擦期间 HSI 是否打开、数据页是否和程序映像重叠；返回 1 但数据不对，别信这个返回值——它只查了地址下限，要用读回 0xFF 或 HAL 的 HAL_StatusTypeDef 确认擦写结果；写一半掉电会留下半页数据，关键参数要在 RAM 里留备份再批量写。 

## 12.5 AI Coding生成C++代码 

### 12.5.1 前言 
 前面几节按图形化范例走通了 Flash 的读写：拖一块写入积木、填一个地址和一个值，页边界、擦除态与读回都由积木内部处理，读者看到的是"填参数"而不是"配置过程"。12.4 节把库函数摊开，认出了地址、类型、元素个数和返回值，但整页搬移仍藏在 writeUChar 这类方法里。AI 编程助手提供了另一条路径：用自然语言描述需求，读生成的源码与注释，再对照工程头文件和本章概念核验关键地址与时序，就能在不逐位写寄存器的情况下完成一次完整的擦写。本节按实际对话顺序记录两个场景：场景一只读——让芯片把自己的 Flash 容量、页参数、器件标识、96 位唯一 ID、访问控制状态、使用情况、向量表与选项字节从串口打印出来，等于把 12.1、12.4 里的名词变成屏幕上可核对的数字；场景二要写——在最后一页 0x0807F800 存下"魔术字 + 计数值"，每次上电加一并打印，验证的是 12.1.2 反复强调的整页擦除与掉电保持。对话中的提问、助手写码前的检索、编译通过后用官方宏替换魔法数的自查、下载失败时先查链路的判断，以及实测输出里与下载器不一致的器件 ID，都原样保留。12.5.4 节再把这套做法提炼为五个步骤，供读者迁移到新的数据页与步长。 

### 12.5.2 场景一：读出芯片内部 FLASH 信息并串口打印 

#### 12.5.2.1 提示词与生成过程 
 提交的提示词只有一句话： 
 写一个APM32F103的程序，读出芯片内部FLASH的信息，串口一发送出来 
 它没有说容量多大、页大小多少、波特率用多少，也没有列出要读哪些项目。这不是遗漏：512 KB、2 KB/页、256 页这些参数在 12.1.2 已经给过，库函数里的地址与类型在 12.4 已经读过，正好可以从生成结果里再认一遍；把参数全部写死看似严谨，实际会把最该学习的那一步替读者做掉。这句话里真正起约束作用的是"芯片内部"和"串口一"——前者把范围限定在片内 Flash 而不是外部 SPI Flash，后者决定了助手会按 PA9/PA10 与 115200 去配置，不需要读者再补一句。 
 第一屏是提问本身和助手写码前的检索。它先列出工程里可用的硬件模块技能，读入 apm32f103-flash 与 apm32f103-uart 两份文档；随后用 grep 找 FLASH_SIZE_DATA_REGISTER、UID_BASE、DEVICE_ID 这些宏，再找 FLASH_PAGE_SIZE、FLASH_BANK1_KIND、OB_RDP_LEVEL。这条路径读者并不陌生——12.4 节核对库函数原型时做的正是同一件事，只是助手快得多。 
 
 中间几屏继续核对工程：列目录、找 APM32F103xx.h 的实际位置、读 apm32f1xx_hal_flash_ex.h 的前一段；再用 findstr 在工程头文件里搜 "flash"，比较 main.cpp 与 _main.cpp，逐个确认 FLASH_LATENCY、SysTick_Handler、OB_WRP_PAGES 这些符号在哪里定义；最后查了工程的 memory 与 modules 目录，看栈和堆的预留大小。 

 检索结束时助手给了一句小结：已阅读 FLASH 与 UART 模块技能文档，并核对了工程内的 HAL 头文件（页大小、WRPR 极性、OB 解析接口等）；当前编辑器代码可以编译，在此基础上补齐器件识别与选项字节原始值读取，并降低栈占用。这句话把接下来要改的三件事说清了——补什么、为什么补、顺带解决什么问题；对照 12.4.1 的五步流程看，"核对容量与页大小"是第一步，"确认数据区不被占用"则由后面的页扫描结果间接回答。 
 
 编译通过后又有一处值得留下的自查。助手先说"编译已通过。现在做几处细化：使用官方宏替代魔法数"，把 115200、5000 这类散落的常数提成 DEBUG_UART_BAUDRATE、INFO_REFRESH_MS，把打印缓冲区改成静态区，再用 findstr 逐个确认 FLASH_POSITION_IWDG_SW 这些宏确实在工程头文件里，才重新编译。为什么非改不可？工程 _min_Stack_Size 只有 1 KB，而打印缓冲区有 256 字节；放在函数里就是四分之一栈被一个数组吃掉，深层调用时容易溢出。改成 static 之后少了可重入性，但本程序只有一个打印函数在串行调用，没有并发，代价可以接受。这个"先编译通过、再回头修正"的动作，正是 12.4.1 强调的"不能仅凭函数名和运行结果推断"的具体落实。 

 最后两屏是助手给出的程序功能表与实际运行参考。功能表把要打印的项目按"读什么、怎么读"列成两栏：容量读出厂信息块 0x1FFFF7E0（单位 KB）；起始与结束地址、页大小、总页数由容量和 FLASH_PAGE_SIZE 推算；器件 ID 与版本读 DBGMCU 的 IDCODE；96 位唯一 ID 从 0x1FFFF7E8 起；ACR 给等待周期与预取缓冲状态；CR/SR 给 LOCK 与 BSY/PGERR/WRPRTERR/EOP；使用情况靠全片逐页扫描得到；中断向量表就是 Flash 起始的四个字；选项字节交给 HAL_FLASHEx_OBGetConfig() 解析。这张表比代码更适合先看——逐项对完，再去源码里找对应行，就不会被一长串 UART1_Printf 淹没。 
 
 生成过程到此结束，程序编译、下载都成功。下一屏是下载后的实际输出，放在源码前面：先知道这段程序最终要在串口上呈现哪些数字，再回头找每个数字从哪里算出来，读码会快得多。 

#### 12.5.2.2 完整源码与分段解读 
 程序全文如下。宏把地址、周期和缓冲长度都提到文件开头，换型号或改刷新频率时只改这几行；这与 12.4 节"先定页、再定地址"的顺序一致。 
 //====================== 宏定义 ======================//

/* ---- Flash 存储区硬件参数（APM32F103xE，512KB 高密度，2KB/页） ---- */
/* FLASH_BASE 与 FLASH_PAGE_SIZE 由 HAL 头文件提供，直接复用避免重复定义 */
#define FLASH_START_ADDR (FLASH_BASE) /* 程序存储区起始 0x08000000 */

/* ---- 芯片出厂信息区（系统存储器信息块） ---- */
#define FLASH_SIZE_REG_ADDR (0x1FFFF7E0UL) /* Flash 容量寄存器，单位 KB */
#define FLASH_UID_ADDR (0x1FFFF7E8UL) /* 96 位唯一 ID 起始地址 */

/* ---- 串口调试参数 ---- */
#define DEBUG_UART_BAUDRATE (115200U)
#define INFO_REFRESH_MS (5000U) /* 信息刷新周期 */
#define INFO_REPEAT_COUNT (1U) /* 打印次数：0 = 每 5 秒无限刷新 */
#define PRINT_BUFFER_SIZE (256U) /* 格式化缓冲区（放静态区） */

//====================== 头文件 ======================//

#include <APM32F103xx.h>
#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <stdarg.h>

//====================== 全局变量 ====================//

/**
 * @brief Flash 使用情况统计结果
 */
typedef struct
{
 uint32_t lastUsedAddr; /* 最后一个非空（非 0xFFFFFFFF）字地址，0 表示全空 */
 uint32_t usedBytes; /* 从起始地址算起的占用字节数 */
 uint32_t usedPages; /* 至少含 1 个非空字的页数 */
 uint32_t blankPages; /* 整页全为 0xFF（已擦除）的页数 */
} Flash_UsageTypeDef;

UART_HandleTypeDef huart1;

//====================== 函数声明 ====================//

static HAL_StatusTypeDef UART1_Init(void);
static int UART1_Printf(const char *format, ...);

static uint32_t Flash_GetSizeKB(void);
static void Flash_ScanUsage(uint32_t totalBytes, uint32_t pageSize,
 Flash_UsageTypeDef *pUsage);
static void Flash_PrintDeviceId(void);
static void Flash_PrintWrp(uint32_t wrprRaw, uint32_t totalPages);
static void Flash_PrintUserConfig(uint8_t userByte);
static void Flash_PrintInfo(void);

//====================== 主程序 ======================//

int main(void)
{
 /* 纯 HAL 模式：只用 HAL_Init() 建立 1ms 时基，不调用 APM32F103xx_init() */
 HAL_Init();

 if (UART1_Init() != HAL_OK)
 {
 while (1)
 {
 }
 }

 UART1_Printf("\r\n\r\n");
 UART1_Printf("#############################################\r\n");
 UART1_Printf("# APM32F103 内部 FLASH 信息读取程序 #\r\n");
 UART1_Printf("# 串口: USART1 PA9(TX)/PA10(RX) %u 8N1 #\r\n", DEBUG_UART_BAUDRATE);
 UART1_Printf("#############################################\r\n");

 /* 默认打印一次即可；把 INFO_REPEAT_COUNT 改为 0 可改为周期刷新 */
 uint32_t printed = 0U;

 while ((INFO_REPEAT_COUNT == 0U) || (printed < INFO_REPEAT_COUNT))
 {
 Flash_PrintInfo();
 printed++;

 if ((INFO_REPEAT_COUNT == 0U) || (printed < INFO_REPEAT_COUNT))
 {
 HAL_Delay(INFO_REFRESH_MS);
 }
 }

 while (1)
 {
 }

 return 0;
}

//====================== 函数实现 ====================//

/**
 * @brief USART1 底层初始化（TX=PA9 复用推挽，RX=PA10 浮空输入）
 */
extern "C" void HAL_UART_MspInit(UART_HandleTypeDef *huart)
{
 if (huart->Instance == USART1)
 {
 __HAL_RCC_USART1_CLK_ENABLE(); /* USART1 挂 APB2，72MHz */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 GPIO_InitTypeDef gpio = {0};

 /* TX = PA9：复用推挽输出 */
 gpio.Pin = GPIO_PIN_9;
 gpio.Mode = GPIO_MODE_AF_PP;
 gpio.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &gpio);

 /* RX = PA10：浮空输入 */
 gpio.Pin = GPIO_PIN_10;
 gpio.Mode = GPIO_MODE_INPUT;
 gpio.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOA, &gpio);
 }
}

/**
 * @brief USART1 参数配置：115200 / 8N1 / 无流控
 */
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

/**
 * @brief 串口格式化打印（不依赖 syscalls.c 中的 _write 重定向）
 */
static int UART1_Printf(const char *format, ...)
{
 /* 放在静态区，避免每次调用占用 256 字节栈空间 */
 static char buffer[PRINT_BUFFER_SIZE];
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

/**
 * @brief 读取 Flash 容量寄存器（单位 KB，APM32F103xE 应为 512）
 */
static uint32_t Flash_GetSizeKB(void)
{
 return (uint32_t)(*(volatile uint16_t *)FLASH_SIZE_REG_ADDR);
}

/**
 * @brief 扫描 Flash 使用情况
 *
 * @note 擦除后的 Flash 全为 0xFFFFFFFF。按页统计可避开“旧固件残留”造成的误判：
 * 例如只烧写过前 9KB，后面的残余数据会让“最后非空地址”偏大，
 * 但“完全空闲页数”能真实反映还剩多少干净页可用来存参数。
 *
 * @param totalBytes 需要扫描的总字节数
 * @param pageSize 页大小（字节）
 * @param pUsage 输出统计结果
 */
static void Flash_ScanUsage(uint32_t totalBytes, uint32_t pageSize,
 Flash_UsageTypeDef *pUsage)
{
 uint32_t totalPages = totalBytes / pageSize;

 pUsage->lastUsedAddr = 0U;
 pUsage->usedBytes = 0U;
 pUsage->usedPages = 0U;
 pUsage->blankPages = 0U;

 for (uint32_t page = 0U; page < totalPages; page++)
 {
 uint32_t pageBase = FLASH_START_ADDR + page * pageSize;
 uint32_t pageIsBlank = 1U; /* 先假设整页为空，发现非空字即置 0 */

 for (uint32_t offset = 0U; offset < pageSize; offset += 4U)
 {
 /* Flash 为内存映射，直接按指针读取，无需解锁 */
 if (*(volatile uint32_t *)(pageBase + offset) != 0xFFFFFFFFUL)
 {
 pageIsBlank = 0U;
 pUsage->lastUsedAddr = pageBase + offset;
 }
 }

 if (pageIsBlank != 0U)
 {
 pUsage->blankPages++;
 }
 else
 {
 pUsage->usedPages++;
 }
 }

 if (pUsage->lastUsedAddr != 0U)
 {
 pUsage->usedBytes = (pUsage->lastUsedAddr - FLASH_START_ADDR) + 4U;
 }
}

/**
 * @brief 读取并打印器件标识（DBGMCU IDCODE：DEV_ID + REV_ID）
 *
 * @note DBGMCU 位于 0xE0042000，IDCODE 只读，不需解锁。
 * DEV_ID 低 12 位标识产品型号（高密度 F103xE 通常为 0x414），
 * REV_ID 高 16 位标识芯片版本。
 */
static void Flash_PrintDeviceId(void)
{
 uint32_t idcode = DBGMCU->IDCODE;
 uint32_t devId = (idcode & DBGMCU_IDCODE_DEV_ID_Msk) >> DBGMCU_IDCODE_DEV_ID_Pos;
 uint32_t revId = (idcode & DBGMCU_IDCODE_REV_ID_Msk) >> DBGMCU_IDCODE_REV_ID_Pos;

 UART1_Printf(" 器件IDCODE : 0x%08X\r\n", (unsigned int)idcode);
 UART1_Printf(" DEV_ID : 0x%03X\r\n", (unsigned int)devId);
 UART1_Printf(" REV_ID : 0x%04X\r\n", (unsigned int)revId);
}

/**
 * @brief 打印写保护页范围（高密度：每位保护 2 页，末位覆盖第 62 页到末尾）
 *
 * @note 极性说明：FLASH->WRPR 寄存器为“低电平有效”——位为 0 表示该组页被写保护，
 * 位为 1 表示未保护，因此寄存器复位值 0xFFFFFFFF 代表“全部可擦写”。
 * 注意 OB 配置结构体中的 WRPPage 字段直接来自 FLASH->WRPR（同为低有效），
 * 本函数统一按寄存器原始值解释。
 *
 * @param wrprRaw FLASH->WRPR 寄存器原始值
 * @param totalPages 芯片总页数
 */
static void Flash_PrintWrp(uint32_t wrprRaw, uint32_t totalPages)
{
 if (wrprRaw == 0xFFFFFFFFUL)
 {
 UART1_Printf(" 写保护 : 无（全部 %u 页均可擦写）\r\n",
 (unsigned int)totalPages);
 return;
 }

 if (wrprRaw == 0x00000000UL)
 {
 UART1_Printf(" 写保护 : 全部 %u 页均被保护\r\n",
 (unsigned int)totalPages);
 return;
 }

 UART1_Printf(" 写保护页范围 : ");
 for (uint32_t bit = 0U; bit < 32U; bit++)
 {
 /* 位为 0 表示该组页被写保护 */
 if ((wrprRaw & (1UL << bit)) == 0U)
 {
 uint32_t firstPage = bit * 2U;
 uint32_t lastPage = (bit == 31U) ? (totalPages - 1U) : (firstPage + 1U);

 UART1_Printf("P%u~P%u ", (unsigned int)firstPage, (unsigned int)lastPage);
 }
 }
 UART1_Printf("\r\n");
}

/**
 * @brief 解析选项字节中的 USER 字节（位定义参考 F1 系列）
 * bit0 WDG_SW: 1=软件启动 IWDG，0=硬件启动
 * bit1 nRST_STOP: 1=进入 STOP 不复位，0=产生复位
 * bit2 nRST_STDBY: 1=进入 STANDBY 不复位，0=产生复位
 */
static void Flash_PrintUserConfig(uint8_t userByte)
{
 UART1_Printf(" IWDG 启动方式 : %s\r\n",
 ((userByte & 0x01U) != 0U) ? "软件启动(IWDG_SW)" : "硬件启动(IWDG_HW)");
 UART1_Printf(" 进入 STOP 模式 : %s\r\n",
 ((userByte & 0x02U) != 0U) ? "不复位(nRST_STOP=1)" : "产生复位(nRST_STOP=0)");
 UART1_Printf(" 进入 STANDBY 模式: %s\r\n",
 ((userByte & 0x04U) != 0U) ? "不复位(nRST_STDBY=1)" : "产生复位(nRST_STDBY=0)");
}

/**
 * @brief 读取并打印芯片内部 FLASH 的全部关键信息
 */
static void Flash_PrintInfo(void)
{
 /* ---------- 1. 容量与页参数 ---------- */
 uint32_t totalKB = Flash_GetSizeKB();
 uint32_t totalBytes = totalKB * 1024UL;
 uint32_t totalPages = totalBytes / FLASH_PAGE_SIZE;
 uint32_t flashEnd = FLASH_START_ADDR + totalBytes - 1UL;

 UART1_Printf("\r\n===== APM32F103 内部 FLASH 信息 =====\r\n");

 UART1_Printf(" 容量寄存器(0x1FFFF7E0) = 0x%04X -> %u KB\r\n",
 (unsigned int)totalKB, (unsigned int)totalKB);
 UART1_Printf(" 起始地址 : 0x%08X\r\n", (unsigned int)FLASH_START_ADDR);
 UART1_Printf(" 结束地址 : 0x%08X\r\n", (unsigned int)flashEnd);
 UART1_Printf(" 页大小 : %u 字节\r\n", (unsigned int)FLASH_PAGE_SIZE);
 UART1_Printf(" 总页数 : %u 页\r\n", (unsigned int)totalPages);

 /* 器件标识：DEV_ID / REV_ID */
 Flash_PrintDeviceId();

 /* ---------- 2. 访问控制：等待周期与预取 ---------- */
 uint32_t acr = FLASH->ACR;
 uint32_t latency = __HAL_FLASH_GET_LATENCY();
 uint32_t prefetch = ((acr & FLASH_ACR_PRFTBE) != 0U) ? 1U : 0U;

 UART1_Printf(" FLASH_ACR : 0x%08X\r\n", (unsigned int)acr);
 UART1_Printf(" 等待周期 : %u WS %s\r\n",
 (unsigned int)latency,
 (latency == 2U) ? "(72MHz 正确配置)" : "(注意：72MHz 应配置 2 WS)");
 UART1_Printf(" 预取缓冲 : %s\r\n", (prefetch != 0U) ? "已使能" : "未使能");

 /* 控制寄存器与状态寄存器：LOCK 位反映当前是否已解锁，SR 反映最近操作结果 */
 uint32_t cr = FLASH->CR;
 uint32_t sr = FLASH->SR;

 UART1_Printf(" FLASH_CR : 0x%08X 锁定状态: %s\r\n",
 (unsigned int)cr,
 ((cr & FLASH_CR_LOCK) != 0U) ? "已锁定(不可擦写)" : "已解锁");
 UART1_Printf(" FLASH_SR : 0x%08X BUSY=%u PGERR=%u WRPRTERR=%u EOP=%u\r\n",
 (unsigned int)sr,
 (unsigned int)((sr & FLASH_SR_BSY) != 0U),
 (unsigned int)((sr & FLASH_SR_PGERR) != 0U),
 (unsigned int)((sr & FLASH_SR_WRPRTERR) != 0U),
 (unsigned int)((sr & FLASH_SR_EOP) != 0U));

 /* ---------- 3. 96 位唯一 ID ---------- */
 uint32_t uid0 = *(volatile uint32_t *)(FLASH_UID_ADDR + 0UL);
 uint32_t uid1 = *(volatile uint32_t *)(FLASH_UID_ADDR + 4UL);
 uint32_t uid2 = *(volatile uint32_t *)(FLASH_UID_ADDR + 8UL);

 UART1_Printf(" 96 位唯一 ID: %08X-%08X-%08X\r\n",
 (unsigned int)uid0, (unsigned int)uid1, (unsigned int)uid2);

 /* ---------- 4. 使用情况统计 ---------- */
 Flash_UsageTypeDef usage = {0};
 Flash_ScanUsage(totalBytes, FLASH_PAGE_SIZE, &usage);

 uint32_t usedKB = (usage.usedBytes + 1023UL) / 1024UL;
 uint32_t usedPct = (totalBytes != 0U) ? (usage.usedBytes * 100UL / totalBytes) : 0UL;

 UART1_Printf(" 最后非空地址: 0x%08X\r\n", (unsigned int)usage.lastUsedAddr);
 UART1_Printf(" 已占用空间 : %u 字节 (%u KB)，占比 %u%%\r\n",
 (unsigned int)usage.usedBytes, (unsigned int)usedKB, (unsigned int)usedPct);
 UART1_Printf(" 含数据页数 : %u 页\r\n", (unsigned int)usage.usedPages);
 UART1_Printf(" 全空页数 : %u 页 (%u KB) <- 可用于存参数\r\n",
 (unsigned int)usage.blankPages,
 (unsigned int)(usage.blankPages * FLASH_PAGE_SIZE / 1024UL));

 /* ---------- 5. 中断向量表（Flash 起始 4 个字） ---------- */
 uint32_t vecSP = *(volatile uint32_t *)(FLASH_START_ADDR + 0UL);
 uint32_t vecReset = *(volatile uint32_t *)(FLASH_START_ADDR + 4UL);
 uint32_t vecNMI = *(volatile uint32_t *)(FLASH_START_ADDR + 8UL);
 uint32_t vecHardF = *(volatile uint32_t *)(FLASH_START_ADDR + 12UL);

 UART1_Printf(" 向量表[0] 初始SP = 0x%08X\r\n", (unsigned int)vecSP);
 UART1_Printf(" 向量表[1] Reset向量 = 0x%08X\r\n", (unsigned int)vecReset);
 UART1_Printf(" 向量表[2] NMI向量 = 0x%08X\r\n", (unsigned int)vecNMI);
 UART1_Printf(" 向量表[3] HardFault = 0x%08X\r\n", (unsigned int)vecHardF);

 /* ---------- 6. 选项字节（读保护 / 用户配置 / 写保护） ---------- */
 FLASH_OBProgramInitTypeDef ob = {0};
 HAL_FLASHEx_OBGetConfig(&ob); /* 只读操作，无需解锁 */

 UART1_Printf(" --- 选项字节 ---\r\n");

 /* RDP：HAL 已解析为 OB_RDP_LEVEL_0 / OB_RDP_LEVEL_1 */
 UART1_Printf(" 读保护 RDP : 0x%02X -> %s\r\n",
 (unsigned int)ob.RDPLevel,
 (ob.RDPLevel == OB_RDP_LEVEL_0)
 ? "Level 0（无读保护，调试器可读取 Flash）"
 : "Level 1（已读保护，调试器无法读取 Flash）");

 /* USER：HAL 已把 IWDG/STOP/STDBY 三位右移到 bit0 起始 */
 UART1_Printf(" 用户配置USER: 0x%02X\r\n", (unsigned int)ob.USERConfig);
 Flash_PrintUserConfig((uint8_t)ob.USERConfig);

 /* DATA0 / DATA1：HAL 提供读接口，无需解锁 */
 uint8_t data0 = (uint8_t)HAL_FLASHEx_OBGetUserData(OB_DATA_ADDRESS_DATA0);
 uint8_t data1 = (uint8_t)HAL_FLASHEx_OBGetUserData(OB_DATA_ADDRESS_DATA1);
 UART1_Printf(" DATA0/DATA1 : 0x%02X / 0x%02X\r\n",
 (unsigned int)data0, (unsigned int)data1);

 /* WRP：WRPR 寄存器低电平有效，位为 0 表示该组页被写保护 */
 UART1_Printf(" 写保护 WRPR : 0x%08X\r\n", (unsigned int)ob.WRPPage);
 Flash_PrintWrp(ob.WRPPage, totalPages);

 UART1_Printf(" 寄存器 OBR : 0x%08X\r\n", (unsigned int)FLASH->OBR);

 /* ---------- 7. 辅助提示 ---------- */
 UART1_Printf(" 提示: Flash 只能 1->0 写入，改写前必须先按 %u 字节页擦除\r\n",
 (unsigned int)FLASH_PAGE_SIZE);
 UART1_Printf("=====================================\r\n");
} 
 第一段是宏与数据结构。FLASH_START_ADDR 直接取 HAL 提供的 FLASH_BASE，容量寄存器地址 0x1FFFF7E0 和 UID 地址 0x1FFFF7E8 则写死——HAL 没有为这两项提供宏，而它们由芯片出厂时固化，不随工程变化。Flash_UsageTypeDef 把一次扫描要给出的四个数（最后非空地址、占用字节、含数据页数、全空页数）打成一组，避免函数用一堆输出参数返回。INFO_REPEAT_COUNT 是 1 表示默认只打印一遍，改成 0 才进入每 5 秒一次的循环刷新——把"一次性观察"设为默认，是为了不让串口助手被重复输出淹没。 
 第二段是串口底层与打印函数。UART1_Printf 用 vsnprintf 格式化后直接交给 HAL_UART_Transmit，不依赖 syscalls.c 里的 _write 重定向。这样做的好处是工程不必为了 printf 去改链接配置；代价是缓冲区大小写死在 PRINT_BUFFER_SIZE，格式串超长时会被截断到 255 字节。缓冲区声明为 static，原因前面说过：栈只有 1 KB。HAL_UART_MspInit 里 TX 配复用推挽、RX 配浮空输入，与 12.4 节库函数使用的串口引脚一致。 
 第三段是容量与页参数。Flash_GetSizeKB 把 0x1FFFF7E0 当 16 位指针读，得到的是 KB 数（本例 512）；结束地址由容量算出 0x0807FFFF，总页数由容量除以 FLASH_PAGE_SIZE 得 256。这里没有把 512 或 256 写死，换一片 256 KB 的芯片，同一段代码会给出新的边界——12.1.2 的表 10-2 列出的各型号范围，正是这段代码运行时在替读者做的事情。 
 第四段是器件标识与访问控制。DBGMCU->IDCODE 的 DEV_ID 与 REV_ID 分别标识型号和版本，这一项是只读的，不需要解锁。FLASH->ACR 里的等待周期由 __HAL_FLASH_GET_LATENCY() 取出，代码在不是 2 WS 时附一句"72MHz 应配置 2 WS"的提示：72 MHz 下 Flash 取指必须插入两个等待周期，否则 CPU 读到的指令会出错——12.1.2 讲"读 Flash 也有时序代价"时只给了结论，这里给出了可核对的寄存器位。FLASH->CR 的 LOCK 位说明当前是否允许擦写，FLASH->SR 的四个标志位说明最近一次操作的结果；程序只读不写，所以 LOCK=1、SR=0 是正常的，不是故障。 
 第五段是使用情况扫描。Flash_ScanUsage 按页逐字检查，发现非 0xFFFFFFFF 的字就更新"最后非空地址"，整页全 0xFF 才计入 blankPages。为什么要两个指标？只烧写过前 9 KB 的芯片，后面的旧固件残留会让"最后非空地址"偏大，单看它就会高估占用；blankPages 才真实反映还剩多少干净页可用来存参数。扫描得到"已占用 89 KB、占 17%、全空 211 页"，与 12.1.2 强调的"数据页必须在链接配置中明确保留"正好对上：那 211 页里有大量可供选作数据页的空间，但选哪一页仍要先查链接布局，不能只看它空着。 
 第六段是向量表、选项字节与收尾提示。Flash 起始的四个字依次是初始 SP、Reset、NMI、HardFault 向量，把它们打印出来可以一眼确认芯片是否从预期地址启动。选项字节用 HAL_FLASHEx_OBGetConfig() 读，RDPLevel、USERConfig、DATA0/DATA1 都由 HAL 解析好，WRPPage 则是 FLASH->WRPR 的原始值。这里有一处容易按直觉看错：WRPR 是低电平有效，位为 0 表示该组页被写保护，所以 0xFFFFFFFF 表示全部可擦写，而不是全部被保护。最后一句"Flash 只能 1→0 写入，改写前必须先按 2048 字节页擦除"把 12.1.2 图 10-1 的物理规则又写了一遍。 

#### 12.5.2.3 串口输出怎么读 
 
 串口助手选 COM6、115200 8N1，复位后先看到标题框，随后是一组参数行。容量寄存器显示 0x0200，也就是 512 KB；起始 0x08000000、结束 0x0807FFFF、总页数 256，与表 10-2 对高密度器件的描述完全一致。等待周期一行显示 2 WS 并标注"72MHz 正确配置"，预取缓冲已使能；FLASH_CR 为 0、状态为已锁定，FLASH_SR 的 BSY、PGERR、WRPRTERR、EOP 全为 0——这些都是只读程序的正常状态，CR 未被解锁正说明没有擦写动作。 
 再往下是两组容易看错的数。一是器件 IDCODE：截图里读到的是 0x00000000，DEV_ID 与 REV_ID 也都是 0，而助手给出的实际运行参考中，下载器识别到的 Device ID 是 0x0414（High-density）。同一个芯片两处读数不同，不能据一处断定另一处写错——下载器通过调试口读取，程序直接读 DBGMCU 寄存器，调试时钟是否使能、访问时机是否合适都会影响结果；真要核对型号，以调试器识别值与容量寄存器两条独立证据为准。二是 96 位唯一 ID，显示为 00220013-4C00003-56314D43，三个字连起来才是完整编号，单独拿一段去和别人比较没有意义。 
 使用情况一行给出"已占用 90516 字节（89 KB，占比 17%）"，含数据页数 45、全空页数 211。这两个数字不必与下载器显示的固件大小严格相等：固件大小算的是映像长度，这里算的是从起始地址到最后一个非空字的跨度，两者口径不同。向量表四个字分别是 0x20004FF8（初始 SP，指向 64 KB RAM 顶部）、0x08000109（Reset）、0x080001D7（NMI）、0x08000247（HardFault），都落在 program 区，符合从 Flash 启动的布局。 
 选项字节部分显示读保护 Level 0（调试器可读取 Flash），用户配置字节 0xA5 被解析成 IWDG 软件启动、进入 STOP 与 STANDBY 均不复位，DATA0/DATA1 都是 0xFF，写保护寄存器 0xFFFFFFFF 即 256 页全部可写。若这些值与预期不符，先查是不是上一次实验改过选项字节——它掉电后仍保留，不会因为重新下载程序而复位。最后一行提示"只能 1→0 写入"，正是下一场景整页擦除的铺垫。 

### 12.5.3 场景二：最后一页的掉电计数 

#### 12.5.3.1 提示词与生成过程 
 第二个场景换了一个问法： 
 写一个APM32F103的程序，在内部FLASH最后一页写数据，初始值是零，每次上电后初始化时加1，串口1发送数据 
 这句话把四件关键事一次说清：存在最后一页、初值为零、在初始化时加一（不是在循环里反复加）、从串口发送。没说的是页大小、魔术字和校验方式，这些留给助手决定是对的；但"最后一页"必须写清，否则助手可能选用 12.4 节范例里的 0x0807F000——那是倒数第二页，两页只差 0x800 字节，写错页不会报错，只会与程序区或别人的数据悄悄冲突。 
 截图里助手先扫描工程里可用的模块技能，读入 flash 与 uart 两份文档，然后给出方案：纯 HAL 方式，在最后一页 0x0807F800（第 255 页）存"魔术字 + 计数值"，上电读值、加一、擦除写回、串口打印。写码后编译成功（text 7380 字节），接着执行 flash.bat 下载，两次都提示串口 ISP 握手超时。助手没有改代码，而是指出"下载环节串口 ISP 握手超时未成功，需要你检查硬件侧，代码本身没问题"。这个判断值得留下：编译通过而下载失败，问题在链路而不是源码，应先确认串口助手是否占用 COM 口、BOOT 模式是否正确、接线是否松动、供电是否稳定，改代码只会把问题掩盖起来。 

### 12.5.3 场景二：最后一页的掉电计数 

#### 12.5.3.1 提示词与生成过程 
 第二个场景换了一个问法： 
 写一个APM32F103的程序，在内部FLASH最后一页写数据，初始值是零，每次上电后初始化时加1，串口1发送数据 
 这句话把四件关键事一次说清：存在最后一页、初值为零、在初始化时加一（不是在循环里反复加）、从串口发送。没说的是页大小、魔术字和校验方式，这些留给助手决定是对的；但"最后一页"必须写清，否则助手可能选用 12.4 节范例里的 0x0807F000——那是倒数第二页，两页只差 0x800 字节，写错页不会报错，只会与程序区或别人的数据悄悄冲突。 
 截图里助手先扫描工程里可用的模块技能，读入 flash 与 uart 两份文档，然后给出方案：纯 HAL 方式，在最后一页 0x0807F800（第 255 页）存"魔术字 + 计数值"，上电读值、加一、擦除写回、串口打印。写码后编译成功（text 7380 字节），接着执行 flash.bat 下载，两次都提示串口 ISP 握手超时。助手没有改代码，而是指出"下载环节串口 ISP 握手超时未成功，需要你检查硬件侧，代码本身没问题"。这个判断值得留下：编译通过而下载失败，问题在链路而不是源码，应先确认串口助手是否占用 COM 口、BOOT 模式是否正确、接线是否松动、供电是否稳定，改代码只会把问题掩盖起来。 

#### 12.5.3.2 关键设计逐项看 
 助手随后给出程序说明、存储布局表和上电流程，可以当检查清单用，逐项追问"为什么是这样"： 
 
 助手接着把容易出错的几处单列出来：为什么用魔术字而不是只看一个值、为什么擦写只做在初始化段、为什么打印要自建而不重定向 printf、以及 C++ 工程里 extern "C" 不能漏。这几条是逐项解读之外的补充，先看一眼再往下读代码更省事。 
 
 第一项，数据页选 0x0807F800。0x08000000 + 255 × 0x800 = 0x0807F800，正是 512 KB 芯片的第 255 页、即最后一页；12.1.2 的图 10-2 特别区分过 0x0807F000（倒数第二页）与 0x0807F800（最后一页），区段只差一个页号，但擦除范围完全不同。这里不用倒数第二页，是因为 12.4 节的图形化范例已把它作为默认数据页；换页之前仍要确认链接配置没有占用最后一页，这一步不能省。 
 第二项，用两个 32 位字而不是一个。Flash 擦除后读回 0xFFFFFFFF，如果只存一个计数值，"从未写过"和"真的写入了 0xFFFFFFFF"就无法区分；先写魔术字 0x5AA55A5A 作为有效性标志，读取时先看它是否匹配、再看数值是否等于 0xFFFFFFFF，两个条件都满足才算有效。用 0xFFFFFFFF 作无效标志还有一层好处：它是擦除态，第一次写入前不必额外擦除就能判断。 
 第三项，每次上电都擦整页再写。2 KB 是这块芯片的最小擦除单元，哪怕只改 4 个字节也得擦掉整页；页擦除约需几十毫秒，期间不能从 Flash 正常取指执行，所以擦写代码写在 main 的初始化段、只跑一次，主循环里只有 HAL_Delay。若把擦写放进循环或中断，程序会在擦除期间停摆，串口输出和按键响应都会失常。 
 第四项，解锁、擦除、写入、重新锁定四步不能缺。任何一步失败都要先 HAL_FLASH_Lock() 再返回，否则 Flash 一直处于解锁状态，后续代码可能误写。HAL_FLASHEx_Erase 的 pageError 参数能指出擦除失败的页地址，写入后用 HAL_FLASH_GetError() 取出具体错误码，这两个值在排错时比 HAL_Status 本身更有用。 
 第五项，回读校验。HAL_FLASH_Program 返回 HAL_OK 只表示编程流程执行完毕，不等于数据正确落在 Flash 里；程序写完再调用一次 FlashData_Read，与 g_bootCount 比较，一致才打印"写入并回读校验成功"。本章导学把"写入后读回"与"重新上电后仍读到"分成两件事，这里做的是第一件，第二件要靠连续复位与断电再上电来验证。 

#### 12.5.3.3 完整源码与解读 
 程序全文如下。截图里那组连续三次的输出（12→13、13→14、14→15）已经说明它跑通了：每复位一次，上一轮的"本次计数值"就变成这一轮的"上次计数值"，且恰好加一。带着这个现象读源码，容易分清哪一行负责读旧值、哪一行负责写新值。 

 //====================== 宏定义 ======================//
/* APM32F103xE：512KB Flash，2KB/页，共 256 页（第 0~255 页）
 * 最后一页起始地址 = 0x08000000 + 255 * 0x800 = 0x0807F800
 */
#define FLASH_DATA_PAGE_ADDR (0x0807F800UL) /* 最后一页起始地址 */
#define FLASH_DATA_MAGIC (0x5AA5A55AUL) /* 数据有效标志魔术字 */

#define UART1_BAUDRATE (115200UL)

//====================== 头文件 ======================//
#include <APM32F103xx.h>
#include <stdint.h>
#include <stdarg.h>
#include <stdio.h>
#include <string.h>

//====================== 全局变量 ====================//
UART_HandleTypeDef huart1;

static uint32_t g_bootCount = 0; /* 本次上电的计数值 */

//====================== 函数声明 ====================//
static void UART1_Init(void);
static int UART1_Printf(const char *format, ...);
static uint32_t FlashData_Read(void);
static HAL_StatusTypeDef FlashData_Write(uint32_t value);

//====================== 主程序 ======================//
int main(void)
{
 HAL_StatusTypeDef ret;
 uint32_t readBack;
 uint32_t oldValue;

 /* 1. HAL 时基初始化（SysTick 1ms，由 wiring.c 的 SysTick_Handler 喂 uwTick） */
 HAL_Init();

 /* 2. 串口1 初始化：PA9=TX, PA10=RX, 115200 8N1 */
 UART1_Init();

 UART1_Printf("\r\n===== APM32F103 FLASH 掉电计数实验 =====\r\n");
 UART1_Printf("数据存储页 : 0x%08lX (最后一页, 2KB)\r\n", (unsigned long)FLASH_DATA_PAGE_ADDR);

 /* 3. 读出上次保存在 Flash 中的计数值（空白页/魔术字不符时按 0 处理） */
 oldValue = FlashData_Read();
 UART1_Printf("上次计数值 : %lu\r\n", (unsigned long)oldValue);

 /* 4. 初始化时加 1 */
 g_bootCount = oldValue + 1;

 /* 5. 擦除最后一页并写回新值 */
 ret = FlashData_Write(g_bootCount);

 if (ret != HAL_OK)
 {
 UART1_Printf("Flash 写入失败! HAL_Status=%d, FLASH_Error=0x%08lX\r\n",
 (int)ret, (unsigned long)HAL_FLASH_GetError());
 }
 else
 {
 /* 6. 回读校验 */
 readBack = FlashData_Read();
 if (readBack == g_bootCount)
 {
 UART1_Printf("本次计数值 : %lu (写入并回读校验成功)\r\n",
 (unsigned long)g_bootCount);
 }
 else
 {
 UART1_Printf("回读校验失败! 期望=%lu, 实际=%lu\r\n",
 (unsigned long)g_bootCount, (unsigned long)readBack);
 }
 }

 UART1_Printf("提示: 每次按复位键 / 重新上电，计数 +1，掉电不丢失。\r\n");
 UART1_Printf("=======================================\r\n");

 while (1)
 {
 HAL_Delay(1000U);
 }

 return 0;
}

//====================== 函数实现 ====================//
/* USART1 底层初始化：时钟与引脚 */
extern "C" void HAL_UART_MspInit(UART_HandleTypeDef *huart)
{
 GPIO_InitTypeDef gpio = {0};

 if (huart->Instance != USART1)
 {
 return;
 }

 __HAL_RCC_USART1_CLK_ENABLE(); /* USART1 在 APB2, 72MHz */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 /* TX = PA9 复用推挽输出 */
 gpio.Pin = GPIO_PIN_9;
 gpio.Mode = GPIO_MODE_AF_PP;
 gpio.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &gpio);

 /* RX = PA10 浮空输入 */
 gpio.Pin = GPIO_PIN_10;
 gpio.Mode = GPIO_MODE_INPUT;
 gpio.Pull = GPIO_NOPULL;
 HAL_GPIO_Init(GPIOA, &gpio);
}

static void UART1_Init(void)
{
 huart1.Instance = USART1;
 huart1.Init.BaudRate = UART1_BAUDRATE;
 huart1.Init.WordLength = UART_WORDLENGTH_8B;
 huart1.Init.StopBits = UART_STOPBITS_1;
 huart1.Init.Parity = UART_PARITY_NONE;
 huart1.Init.Mode = UART_MODE_TX_RX;
 huart1.Init.HwFlowCtl = UART_HWCONTROL_NONE;
 huart1.Init.OverSampling = UART_OVERSAMPLING_16;
 HAL_UART_Init(&huart1);
}

/* 应用内格式化打印（不依赖 syscalls.c 的 _write 重定向） */
static int UART1_Printf(const char *format, ...)
{
 char buffer[160];
 va_list args;
 int length;
 size_t sendLength;

 va_start(args, format);
 length = vsnprintf(buffer, sizeof(buffer), format, args);
 va_end(args);

 if (length < 0)
 {
 return -1;
 }

 sendLength = (size_t)length;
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

/* 从 Flash 最后一页读取计数值；未初始化时返回 0 */
static uint32_t FlashData_Read(void)
{
 uint32_t magic;
 uint32_t value;

 magic = *(volatile uint32_t *)(FLASH_DATA_PAGE_ADDR);
 value = *(volatile uint32_t *)(FLASH_DATA_PAGE_ADDR + 4U);

 /* 空白页擦除后为 0xFF；魔术字不符说明从未写过 */
 if ((magic != FLASH_DATA_MAGIC) || (value == 0xFFFFFFFFUL))
 {
 return 0;
 }

 return value;
}

/* 擦除最后一页并写入"魔术字 + 计数值"（字编程，4 字节对齐） */
static HAL_StatusTypeDef FlashData_Write(uint32_t value)
{
 FLASH_EraseInitTypeDef erase = {0};
 uint32_t pageError = 0xFFFFFFFFUL;
 HAL_StatusTypeDef status;

 /* 1. 解锁 Flash */
 HAL_FLASH_Unlock();

 /* 2. 擦除最后一页（2KB，整页擦除） */
 erase.TypeErase = FLASH_TYPEERASE_PAGES;
 erase.Banks = FLASH_BANK_1;
 erase.PageAddress = FLASH_DATA_PAGE_ADDR;
 erase.NbPages = 1;

 status = HAL_FLASHEx_Erase(&erase, &pageError);
 if (status != HAL_OK)
 {
 HAL_FLASH_Lock();
 return status;
 }

 /* 3. 写入魔术字 */
 status = HAL_FLASH_Program(FLASH_TYPEPROGRAM_WORD,
 FLASH_DATA_PAGE_ADDR, FLASH_DATA_MAGIC);
 if (status == HAL_OK)
 {
 /* 4. 写入计数值（紧随其后，4 字节对齐） */
 status = HAL_FLASH_Program(FLASH_TYPEPROGRAM_WORD,
 FLASH_DATA_PAGE_ADDR + 4U, (uint64_t)value);
 }

 /* 5. 重新锁定 Flash */
 HAL_FLASH_Lock();

 return status;
} 
 第一段是宏与全局。FLASH_DATA_PAGE_ADDR 写成 0x0807F800 而不是算出来的表达式，是为了让地址一眼可见；改动时若换到别的页，必须同步核对注释里的页号。FLASH_DATA_MAGIC 取 0x5AA55A5A，位模式交替，不容易与擦除态或常见的旧数据巧合相同。g_bootCount 放在静态区，保存本次上电的计数值。 
 第二段是主程序。流程严格按"读旧值 → 加一 → 擦写 → 回读"排：oldValue = FlashData_Read() 先取上次的值，打印出来；g_bootCount = oldValue + 1 只在初始化时执行一次；FlashData_Write 返回非 HAL_OK 时打印 HAL_Status 与 FLASH_Error，成功才做回读比较。注意"上次计数值 : 0"既可能是第一次运行，也可能是魔术字不匹配后的默认处理，单看这一行不能判断程序是否正常工作，要看下一行的写入与回读结果。 
 第三段是串口部分。UART1_Printf 同样用 vsnprintf + HAL_UART_Transmit，绕开 _write 重定向；缓冲区 160 字节、且是局部数组，与场景一的 256 字节静态缓冲不同。两处写法不一样不是谁对谁错：本场景最长的一行输出只有几十字节，160 字节的局部数组不会压垮栈；场景一要打印的选项字节说明更长，才改用静态区。读懂这个差别，比记住某一种写法更有用。 
 第四段是读取侧。FlashData_Read 把页起始处两个 32 位字分别当魔术字和数值读出来，magic 不等于 FLASH_DATA_MAGIC 或 value 等于 0xFFFFFFFF 时都返回 0。读取不需要解锁——Flash 是内存映射的，直接按地址取指取数即可，这一点场景一已经验证过。 
 第五段是写入侧。FlashData_Write 先 HAL_FLASH_Unlock()，再填 FLASH_EraseInitTypeDef：TypeErase 为页擦除、Banks 为 BANK_1、PageAddress 指向数据页、NbPages 为 1；HAL_FLASHEx_Erase 成功后用 HAL_FLASH_Program 按字编程，先写魔术字，再写计数值。两次编程的地址是 0x0807F800 与 0x0807F804，都是 4 字节对齐——字编程要求地址对齐，写成 +1 或 +2 会失败。最后 HAL_FLASH_Lock() 无论成功失败都要执行；代码里擦除失败的分支先 Lock 再 return，正是这条规则的落实。 

#### 12.5.3.4 串口输出怎么读 
 
 编译通过（text 7380 字节、data 432 B），下载环节首次握手超时，排查硬件链路后重试成功。串口助手设 COM6、115200 8N1，复位后先打印标题与数据页地址，随后是"上次计数值"与"本次计数值"两行。 
 下载环节最终成功：芯片识别为高密度器件、512 KB Flash、扇区 2 KB，与数据页 0x0807F800 的假设吻合；助手随后给出三步验证方法，并提示串口助手会占用 COM6、以及擦写整页带来的一小段启动延迟。 
 
 截图里连续三次的输出依次是 12→13、13→14、14→15。每一组的"上次"都等于上一组的"本次"，说明 Flash 保存成功；每一组的"本次"都比"上次"大 1，说明加一动作只在初始化时执行一次；每组都带"写入并回读校验成功"，说明回读比较通过。要验证真正的掉电保持，应在看到 15 之后断电、等待几秒再上电，确认"上次计数值"仍为 15，而不是只看同一轮里的回读结果——这是 本章导学反复强调的验证方法。 
 数据不对时按助手给的定位表倒查：若"上次计数值"永远是 0，先查魔术字是否被别的程序擦掉，再查数据页是否被链接配置占用；若打印 Flash 写入失败，用 HAL_FLASH_GetError() 的返回值判断是写保护还是地址越界；若回读值与写入值不符，先确认是否中途断电；若串口没有输出，先确认 COM 口是否被串口助手占用、TX/RX 是否接反，而不是先改 Flash 代码。 

### 12.5.4 AI Coding 实战教程：从提示词到工程验证 
 两个场景给出的程序可以直接用，但读者的下一个需求不会正好是"读全部信息"和"每次加一"。把上面的做法提炼为五个步骤，即可独立完成一个新的 Flash 需求。这里以"在最后一页存两个 32 位字，初值 100，每次上电加 5；串口打印上次值、本次值与回读结果"为练习目标——换步长考察的是写入值是否跟着改，换初值考察的是魔术字与默认值是否分得清。 

#### ● 步骤一：把需求写成可验证的规格 
 向 AI 描述需求时，应把"要实现什么"与"怎样算做对了"分开写清。一条合格的提示词至少包含五项：芯片型号与容量、数据页地址与页大小、存储布局与初值、触发加一的时机、可观察的验收现象。缺任何一项，生成结果都只能依赖猜测。场景二省掉了页大小与魔术字却不影响结果，是因为它同时明确了"最后一页"和"初始零"，助手可以从工程头文件里补出页大小，并自行决定用魔术字区分有效性；若只想要一段可改可查的代码，这两项就得自己写清。 
 规格示例：APM32F103ZET6（512 KB、2 KB/页）；数据页 0x0807F800（第 255 页），页内 0x0807F800 存魔术字、0x0807F804 存计数值；计数值初值 100，每次上电初始化时加 5；串口 1 用 PA9/PA10、115200 8N1，打印上次值、本次值、回读结果；验收为连续复位三次依次看到 105、110、115，断电再上电后"上次值"仍为 115。 

#### ● 步骤二：提交提示词并要求逐行注释 
 把下列提示词复制到天问 Block 的 AI 输入框。其中"逐行注释""不使用未经解释的术语""不编造工程中不存在的函数"三项约束，是把生成结果当作学习材料而非一次性代码的前提；场景一里助手主动去核对 FLASH_LATENCY 与 OB_WRP_PAGES 的定义，正是这类约束在起作用。 
 请你为 APM32F103ZET6 编写一段纯 HAL 程序，在内部 Flash 最后一页 0x0807F800 存两个 32 位字：0x0807F800 放魔术字 0x5AA55A5A，0x0807F804 放计数值。 
 计数值初值 100，每次上电初始化时加 5，只在初始化时加一次，不要放进主循环。 
 写入前整页擦除，写完回读校验；串口 1（PA9/PA10，115200 8N1）打印上次值、本次值与回读结果。 
 请逐行添加注释，说明解锁、擦除、编程、锁定各步做了什么； 
 不要使用未经解释的术语，也不要编造工程中不存在的函数。 

#### ● 步骤三：追问并对照手册核验 
 生成代码后不必立即下载。初学者一时看不出整段代码哪里不对，但能逐项核对几个具体数值，因此把核验固定为三个问题：参数填得对不对、换算算得对不对、依据在哪里。先按"参数—换算—依据"三层过一遍，再决定是否需要追问。 
 核对参数：数据页地址是否为 0x0807F800，页号 255 是否与 2 KB 页大小匹配；魔术字是否写在页起始、数值是否写在 +4 处；初值与步长是否为 100 与 5；加一动作是否只在初始化段；擦除类型是否为页擦除、NbPages 是否为 1；失败分支是否都调用了 HAL_FLASH_Lock()。 
 核对换算：0x08000000 + 255 × 0x800 = 0x0807F800；页末地址为 0x0807FFFF，两个 32 位字远在页内，不会越界。若 AI 把地址写成 0x0807F000，那是第 254 页，正好是 12.4 节范例使用的倒数第二页——换页前必须确认它没有被程序占用。若把数值写在 +2 处，字编程会因地址未对齐而失败。 
 核对依据：地址范围与页大小出自 12.1.2 的表 10-2；"擦除按整页、编程按 1→0"出自 12.1.2 的图 10-1；数据页必须在链接配置中保留出自 12.4.1 的第一步；INTERNAL_FLASH 库函数会把整页搬到 2 KB RAM 缓冲区再写回，而本程序直接用 HAL 按字编程，两者的差别见 12.4.2 的说明。代码里若出现工程头文件找不到的宏或函数，应要求 AI 按实际头文件重写，不要自行猜一个名字。 
 常用的追问模板如下，一次只问一件事，可按需单独提交： 
 请把 FlashData_Write 还原成寄存器操作，标注解锁、擦除、字编程、锁定各写了哪些寄存器的哪些位。 
 如果计数值要存到第 254 页而不是最后一页，地址应改成多少？链接配置需要同步改什么？ 
 如果把初值改成 0xFFFFFFFF，现有的魔术字判断还有效吗？为什么？ 

#### ● 步骤四：编译下载与现象验证 
 把核验后的代码粘入编程窗口，编译并下载。下载前先关掉串口助手，避免 COM 口被占用导致 ISP 握手超时——场景二里两次失败都发生在下载环节，代码本身没有错。下载后连续复位三次，看"上次值"是否依次为 100、105、110，"本次值"是否为 105、110、115；再断电等待几秒上电，确认"上次值"为 115。只在同一轮运行里看到回读成功，不算完成掉电保持验证。 
 验收时还要留意两类异常：若每次上电都从 100 开始，说明魔术字或计数值没有真正写进去，先查 HAL_FLASH_GetError() 与数据页是否被占用；若数值跳变或不加 5，先确认加一语句是否写在主循环之外、步长是否改成了 5。 

#### ● 步骤五：与天问库、图形化流程对照 
 同一个功能在三种写法里的步骤一一对应，差别只在于由谁完成擦除与页内搬移： 
 天问 Block：拖出 Flash 写入与读取积木，填绝对地址与数据类型；积木内部按页读取、修改、擦除、写回，调用者看不到解锁与锁定的过程。写入前仍需在数据页内安排互不重叠的地址，并确认该页已在链接配置中保留。 
 库函数：INTERNAL_FLASH flash; 之后 writeInt(0x0807F804U, value) 写入、readInt(0x0807F804U) 读回、erase_page(0x0807F800U) 整页擦除。writeInt 会把整页搬到 2 KB RAM 缓冲区再编程，返回值 1 只表示地址通过保护检查并执行了写入流程，不是写入成功的数据；数据是否正确必须读回验证。 
 HAL 与寄存器：HAL_FLASH_Unlock() 写 FLASH_KEYR 解锁；HAL_FLASHEx_Erase() 设置 FLASH_CR 的 PER 位与页地址并等待 BSY 清零；HAL_FLASH_Program() 按字写入，地址必须 4 字节对齐；HAL_FLASH_Lock() 重新上锁。标志位 BSY、PGERR、WRPRTERR、EOP 可以从 FLASH_SR 直接读出——场景一的串口输出打印的正是这四个位。 
 结论：积木与库函数把整页搬移封装成一个调用，HAL 写法则把解锁、擦除、编程、回读逐项摊开，便于核对每一步的状态。先读懂库函数的流程，再看积木就能知道它替自己做了什么；反过来，用积木快速验证功能、再让 AI 展开成源码逐行阅读，是初学阶段较快的路径。 
 说明：本节的提示词可直接复制到天问 Block 的 AI 输入框使用，替换数据页、初值与步长即可迁移到其他组合，但改页之后必须重新核对链接布局与页号。AI 生成的代码须以工程实际头文件与《APM32F103xCxDxE 用户手册》为准核验，不应直接照搬未经核对的地址；写入前先看场景一打印出的全空页数与写保护状态，确认目标页可擦写；写入后要做两次验证——同一次运行里的回读，以及重新上电后的保持，缺一不可。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第11章 外部中断 
 下一篇 第13章 I2C总线
