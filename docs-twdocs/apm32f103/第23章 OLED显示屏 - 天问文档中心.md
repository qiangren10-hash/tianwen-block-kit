# 第23章 OLED显示屏 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F25-%E7%AC%AC23%E7%AB%A0-OLED%E6%98%BE%E7%A4%BA%E5%B1%8F

文档 

# 第23章 OLED显示屏

 更新于 2026-12-14 · 文档路径 apm32f103/05-APM32F103编程手册/25-第23章-OLED显示屏

## SSD1306单色画面与文字显示 

## 本章导学 
     SSD1306 OLED 适合在小型设备上显示状态、数值和简洁图形。本章使用 128×64 单色屏，每个像素只有亮与灭两种状态。它和彩色 TFT 的画面设计方法有相通之处，但 OLED 的关键操作是先在 MCU 的帧缓冲里准备画面，再调用“更新显示”把内容送到屏幕。 
     本章先介绍像素、I2C 写事务、SSD1306 内部的 GDDRAM 和页结构；再说明帧缓冲、坐标、字模和刷新顺序，以及 begin() 里那些初始化命令各自管什么、寻址模式怎样改变列指针的走法、一个汉字会占缓冲的哪几个字节；最后按案例图中的 ①～⑤ 说明英文和不同字号中文如何排布，并把单色屏与第18章的彩屏逐项对照。图形块部分逐项解释 17 个积木，函数部分给出初始化、绘制和刷新的调用顺序。 
     学完后，应能区分软件 I2C 与硬件 I2C，知道 0x3C 与 0x78 的关系，理解清屏、绘点和打印为何先改内存，能按页算出缓冲下标，并能判断画面不更新、只显示一部分、刷新太慢分别该查哪里。遇到画面上下颠倒、只有上半屏有内容、汉字上下错行这几类现象时，也能说清是哪条初始化命令或哪一次位移没算对。 

## 23.1 SSD1306 OLED的显示基础 

### 23.1.1 单色像素与I2C连接 
     本章使用的 128×64 模块通常为 0.96 英寸，由 OLED 玻璃、SSD1306 控制芯片、电荷泵和少量外围元件组成。屏内像素排成 128 列 × 64 行，横向坐标 X 为 0～127，纵向坐标 Y 为 0～63。每个像素只有点亮和熄灭两种状态，没有灰度等级；8192 个像素各占 1 位，整屏正好 1024 字节。OLED 像素自身发光，暗处不依赖液晶背光，控制器只负责把 1 和 0 写到对应的像素。 
     模块对外通常只有四根线：VCC、GND、SCL、SDA，有的模块多一根 RESET。VCC 接 3.3 V，GND 与开发板共地。SCL 是时钟，SDA 是数据，两者都是开漏输出，总线上必须有上拉电阻才能回到高电平。SSD1306 的 I2C 从机地址由 D/C# 引脚决定：接地时为 0x3C，接高时为 0x3D；本章模块使用 0x3C。 
     APM32F103ZET6 的 I2C1 默认引脚是 PB6（SCL）和 PB7（SDA），这两脚在板上还挂着 24C02 EEPROM（7 位地址 0x50），已有 4.7 kΩ 上拉。但本章的 OLED 模块不接这两脚：模块插在板上的 OLED/CAMERA 座，实际用的是 PD3（SCL）和 PG13（SDA），由软件 I2C 翻转 GPIO 产生时序，板上 R57、R58 已把这两线上拉到 3.3 V。PB6/PB7 上的 24C02 只是默认引脚上的另一个从机，与本章 OLED 无关；把两处混在一起接，线上不会有波形，屏幕全黑。下面凡提到 SCL、SDA，均指 PD3、PG13。 
     软件 I2C 与硬件 I2C 的区别只在 "谁产生时序"。软件方式用 GPIO 翻转 PD3/PG13，延时决定时钟高低；硬件方式把波形交给 I2C1 外设，CPU 只读写数据寄存器。两种方式最终都向 0x3C 写同样的命令和数据，上层清屏、打印、刷新的调用不变。硬件 I2C 初始化后没有应答时，先查地址、上拉和引脚复用，再用软件 I2C 做对照，能较快判断问题出在配置还是接线。 
 
 图23-1 APM32F103经I2C1控制SSD1306的显示路径 
     图23-1 把路径压缩成四段：MCU 在帧缓冲中组织 1 KB 单色画面；I2C1 用 SCL/SDA 两根线串行送出；SSD1306 把收到的字节写进自己的 GDDRAM；面板按行扫描，把为 1 的像素点亮。图中没有“颜色”这一路，单色屏的数据只有亮和灭。 
     注意 0x3C 是 7 位地址，不能直接作为第一个字节发送。发送时左移一位，再加读写位：写操作得到 0x78，读操作得到 0x79。本章只写不读，所以总线上看到的是 0x78。 

### 23.1.2 一次I2C写事务：从地址到应答 
     一次写事务从起始位 S 开始。SCL 为高时，SDA 由高变低，总线上的从机都知道一帧开始了。主机接着发送 8 位地址字节：高 7 位是 0x3C，最低位是读写位，写为 0，所以字节是 0x78。第 9 个时钟，主机释放 SDA，地址匹配的 SSD1306 把 SDA 拉低，发出应答 ACK。 
     地址之后是控制字节。SSD1306 用控制字节的 D/C# 位（bit6）区分命令和数据：D/C#=0 表示后面的字节是命令，D/C#=1 表示后面的字节是显示数据；Co 位（bit7）为 0 表示后面可以连续跟多个同类字节。于是命令流的控制字节是 0x00，数据流的控制字节是 0x40。这两个字节不是 OLED 的寄存器地址，而是告诉控制器“下一段按什么解释”。 
     写命令时，主机发 S、0x78、0x00，再发命令字节，例如 0xAE 关显示。写数据时，主机发 S、0x78、0x40，再连续发 D0～D127。每发完一个字节，接收方都要在第 9 个时钟拉低 SDA 应答；主机收到 ACK 后才能继续。最后一个字节应答完，主机发停止位 P：SCL 为高时 SDA 由低变高。 
     SCL 高电平期间 SDA 必须稳定，数据只能在 SCL 低电平期间改变，否则从机会把变化当成起始或停止。APM32F103 的 I2C 支持标准 100 kHz 和快速 400 kHz；本章的 128×64 画面每次要传 1024 字节，速率直接决定刷新时间。 
 
 图23-2 SSD1306的一次I2C写事务 
     图23-2 上半部分是写命令，下半部分是写数据。两行的前三个字节完全一样，从控制字节开始分叉：0x00 后面跟命令，0x40 后面跟显示数据。读图时不要漏掉每个 ACK，它们也是总线上的第 9 个时钟。 
     图中把 ACK 画成独立方格，是为了看清时序；实际的总线不会停下来等说明文字。真正写一页时，主机通常把 0x40 后面的 128 个数据字节连续发完，中间不再插入停止位，这样比每字节开一次事务快得多。 

### 23.1.3 SSD1306的GDDRAM与页结构 
     SSD1306 内部有一块 128×64 位的 GDDRAM，也就是控制器自己的显存。它不按“一行 128 字节”存放，而是把纵向 64 行分成 8 个页，每页 8 行；每页有 128 列，每列 8 个像素共用 1 个字节。字节的 bit0 对应这一页最上面一行，bit7 对应最下面一行。 
     这样一个字节可以控制纵向连续的 8 个像素。比如页 2、列 10 的字节写成 0x10，即二进制 00010000，只有 bit4 为 1，对应 y=20 的那个像素亮，其余 7 个像素保持灭。反过来说，若要把 y=20 的点清掉，就把这一位清零，不能把整个字节写成 0，否则同一列另外 7 行也会被清掉。 
 
 图23-3 SSD1306的1 KB GDDRAM与页内位 
     图23-3 左边把 64 行画成 8 条页带，中间放大页 2 的一列，右边给出坐标换算。黄色格子是 bit4，对应 y=20；这一列 8 个像素共用同一个字节。缓冲下标 266 来自 2×128+10，不是 20×128+10，这一点初学时最容易写错。 
     要把屏幕坐标 (x,y) 换成缓冲下标，先算页号和页内位：page = y / 8，bit = y % 8，index = page * 128 + x。写点就是 buf[index] |= (1 << bit)，灭点就是 buf[index] &= ~(1 << bit)。这个公式是后面画点、画线和字模显示的公共基础。 
     控制器按页寻址时，先发 0xB0+page 设置页，再发列地址的低 4 位和高 4 位，然后连续写 128 个数据字节。页地址范围是 0xB0～0xB7，列地址低字节是 0x00～0x0F、高字节是 0x10～0x1F。列指针到 127 后回到 0，页指针不会自动跳到下一页；所以整屏刷新要由程序逐页设置。有的初始化把内存寻址方式设为水平模式，配合 0x21/0x22 设置列窗口和页窗口，可以一次连续写 1024 字节；本库按页发送，理解页地址和列地址的配合即可。市面上还有 128×32 的 SSD1306 模块，它只有 4 页、缓冲 512 字节；使用这类模块时，把页数、缓冲大小以及 0xA8、0xDA 的参数按 32 行修改，地址与页内位的算法不变。 
     还有一个容易混淆的地方：SSD1306 的 GDDRAM 和 MCU 的 disbuffer 都是 1024 字节，但它们是两块不同的存储。改 disbuffer 不会自动改 GDDRAM，只有 display() 把数据送过去，GDDRAM 才更新。理解这一点，后面看“清屏后屏幕为什么没变”就不会觉得奇怪。 

### 23.1.4 帧缓冲与更新显示 
     图形块里的清屏、打印、画点、画线，首先改的是 MCU 内存中的 disbuffer，不是立刻通过 I2C 写屏。disbuffer 按 128 列 × 8 页组织，共 1024 字节，和 SSD1306 的 GDDRAM 一一对应。这样做的好处是：一整幅画面可以先在内存里改完，再一次性送出，避免边画边闪。 
 
 图23-4 帧缓冲、八个显示页与更新显示操作 
     图23-4 上半部分画的是“改缓冲”和“送屏幕”分开：清屏、打印、画点只改 disbuffer，display() 才按页发 I2C。下半部分把一帧拆成 8 个 128 字节的页，并给出 100 kHz 与 400 kHz 的时间估算。读图时要抓住一点：屏幕显示的是 GDDRAM 的内容，不是 disbuffer 的内容；display() 是两者之间的拷贝动作。 
     清屏的“灭”把 1024 个字节写成 0x00，“亮”写成 0xFF。打印英文、显示汉字、画几何图形，都是在对应字节上置位或清位。此时如果去看屏幕，画面不会变；变的是内存。只有调用“更新显示”，disbuffer 的内容才会经过 I2C 进入 GDDRAM。 
     display() 的工作顺序是：页 0 设页地址和列地址，发 128 字节；页 1 重复；直到页 7。每页的 128 字节正好覆盖 128 列。8 页送完，整屏 1024 字节更新完毕。案例把英文和三行中文全部排进缓冲，最后只调用一次 display()，所以四行内容同时出现。 
     刷新时间可以估算。I2C 每个字节 8 位数据加 1 位应答，共 9 个时钟；1024 字节在 100 kHz 下至少 92 ms，加上地址、控制字节和应答开销，实际约 100 ms；400 kHz 下约 23 ms，实际约 25～30 ms。若在主循环里每 10 ms 调一次 display()，总线根本来不及，画面反而会变慢。画面不变时不要重复刷新；做动画时，如果库支持按页刷新，只送变化的页，本库的 display() 每次送 8 页，就要控制调用频率。 

### 23.1.5 坐标、页内位和字模 
     OLED 的左上角是 (0,0)，X 向右增加到 127，Y 向下增加到 63。set_cursor(x,y) 只记录下一段内容的起点，不直接画像素；真正写缓冲发生在 print、show_chinese、draw_point 等函数里。光标坐标是像素坐标，不是字符行号。 
 字模是一组按行列排好的位图。以 16×16 汉字为例，每个字占 16 列 × 16 行，共 256 个像素，需要 32 字节；按位紧凑存放时，12×12 需要 18 字节，24×24 需要 72 字节。显示时，程序把字模的每一位和屏幕上的目标位对齐，该亮的置 1，该灭的清 0。字模本身不区分颜色，只区分亮灭。 
 
 图23-5 128×64坐标和案例的四行文字位置 
     图23-5 左边是按案例坐标排出的四行文字，右边的四张卡片分别说明 X、Y、光标和行距。图中 y=0、12、24、40 的标记对着每行文字的起点；可以看到 24 号字那一行明显更高，也更接近屏幕底部。坐标和字号不是两个独立参数：光标决定从哪里开始，字号决定占用多少行；换行时要把两者一起算。 
     英文字符的点阵宽度通常小于汉字，同样字号下占的横向空间更少。案例第一行用普通打印输出 Twen，后三行用汉字显示输出“天问五幺”；三行分别用 12、16、24 号字。字号越大，字模占用的行数越多，下一行的 y 也要相应下移。 
     排版时先算总高度：第一行从 y=0 开始，第二行 y=12，第三行 y=24，第四行 y=40。12 号字占 12 行，16 号占 16 行，24 号占 24 行；最后一行从 40 到 63，正好用完 64 行。若再往下加一行，起点至少要到 64，已经超出可见区。同一行内，x 也要给字宽留位置；128 列不一定放得下所有内容，长字符串要提前估算或换行。 

### 23.1.6 文字、字号与排版 
     普通打印和汉字显示是两条不同的取模路径。普通打印按 ASCII 字库取模，适合英文、数字和符号；汉字显示按所选字号从汉字字库中取模。两者都从当前光标开始，把位图逐列或逐行写入 disbuffer。位图落在哪个字节、哪一位，仍然由前面的页号和页内位公式决定。 
     字号改变后，字模的点阵尺寸改变，不是简单把原来的字放大。12 号字和 24 号字的笔画粗细、占位都不同；所以同一字符串在不同字号下的宽度和高度都要重新计算。案例中三行“天问五幺”分别用 12、16、24 号字，就是要展示这种差别。 
     行距由程序控制。库不会自动知道下一行该放在哪里，set_cursor 的 y 要自己加。经验做法是：下一行 y = 本行 y + 字高 + 2～4 像素间隔。64 行屏幕排四行 12 号字并留出行距比较稳妥；24 号字最多两行，字号越大，能排的行数越少。若把 24 号字放在 y=48，字会从 48 画到 71，最后 8 行已经超出屏幕，不会显示。本节案例的四行文字是紧贴排布的，行距为 0，目的是让不同字号的行间边界看得更清楚；做实际界面时建议按上面的公式留出行距，画面会更透气。 
     中文显示还要注意字库是否包含目标汉字。字库没有的字通常显示为空白或方框；这时要换字库、改用图片，或者把文字改成英文和数字。英文和数字用普通打印更省空间，标题可以用大字号，状态值用小字号，画面会更容易读。 
     图23-5 已经把四行文字的起点和字号标在一起。实际写程序时，先确定每行内容，再按字高累加 y；不要用固定的 8 或 16 去套所有字号，也不要把“第几行”直接当成 y 坐标。 

### 23.1.7 一个像素写进屏幕的全过程 
     上电时 GDDRAM 的内容是不确定的，所以初始化后通常先 clear(0)，再 display() 一次，把屏幕清成黑色。begin() 里的 0xAE/0xAF、0x8D/0x14、0xA8/0x3F 等命令就是为 128×64 面板配置扫描和电荷泵；这些命令由库封装，应用层不必逐条写，但要知道它们存在。 
 把前面的内容串起来，画一个点要经过五步。以 draw_point(10,20,1) 为例：第一步，set_cursor 或绘图函数记录坐标 (10,20)；第二步，把 y 拆成页号 2 和页内位 4；第三步，在 disbuffer 中取下标 2×128+10=266，把 bit4 置 1；第四步，display() 设置页 2、列 10，发送该页 128 字节；第五步，SSD1306 把字节写进 GDDRAM，扫描到第 20 行、第 10 列时点亮像素。 
 如果只做到第三步，屏幕不会变化，因为 GDDRAM 还是旧内容；如果只调用 display() 而不改缓冲，发送的是旧画面。绘图函数和 display() 必须成对理解：前者改内存，后者搬数据。 
 清屏、打印、画线、显示图片都遵循同一路径，只是改缓冲的方式不同。清屏把整块缓冲置 0 或 1；打印把字模逐位写入；画线用 Bresenham 之类的算法决定哪些坐标置 1；图片按字节整块拷贝。最终都汇到 display() 的 8 页发送。 
 调试时可以按这个顺序查：坐标有没有超出 0～127、0～63；页号和位有没有算反；display() 有没有调用；I2C 上有没有 0x78 的地址和 ACK。四步中任何一步错了，现象都可能是“屏幕不亮”或“只亮一部分”，不要一上来就怀疑屏幕坏了 
 图23-6 一个像素从函数调用到屏幕点亮 
     图23-6 把五步画成一条链，并在底部给出缓冲字节从 0x00 变成 0x10 的例子。注意 bit4 对应的是 y=20，不是 y=4；页号 2 来自 20/8 的整数部分。这个换算在画点、画线和字模显示中反复出现。 

### 23.1.8 上电初始化：begin()里的命令管什么 
     上电瞬间 SSD1306 的寄存器停在复位值，GDDRAM 里的内容随机，控制器也不知道自己接的是 64 行还是 32 行的面板。所以 begin() 要先发一串命令把控制器设定成“这块屏”，最后再打开显示。23.1.7 提到的 0xAE、0x8D/0x14、0xA8/0x3F 就在这串命令里。应用层不必逐条写，但排障时要知道每条管什么，否则只能整段抄初始化代码，改都不知道从哪一条改起。市面上常见的 0.96 英寸模块大多没有引出 RESET 引脚，上电后的状态完全靠 begin() 里这串命令按顺序拉回正常，因此初始化序列一条都不能漏发。 
     这串命令按作用分成五组，图23-7 把它们并排画在一起。电源与电荷泵组决定屏有没有足够的电压驱动像素，最容易被忽略：0x8D 配 0x14 打开内部电荷泵，漏发时总线波形完全正常、每个字节后面都有 ACK，屏幕却不亮或只有极暗的字迹，很多人因此怀疑屏坏了。扫描与复用组决定控制器扫多少行、扫多快：0xA8 写 0x3F 表示 64 行复用，128×32 的屏要写 0x1F；反过来把 64 行屏写成 0x1F，就只剩上半屏有内容，这正是 23.1.8 里"只显示一半"的常见原因之一。0xDA 配 COM 引脚，64 行屏常用 0x12，32 行屏用 0x02，配错同样是只亮一半。 
     方向与映射组管画面朝向：0xA0 与 0xA1 选择列地址是否反向，0xC0 与 0xC8 选择 COM 扫描方向，0x40～0x7F 设起始行，0xD3 设显示偏移。模块把屏装反、或者换了一块排线定义不同的屏，画面会上下颠倒或左右镜像；这时改这几条命令就行，不要在应用层把 x、y 重新算一遍。显示属性组管“看起来亮不亮”：0x81 是对比度，取值 0～255；0xDB 设 VCOMH 电压倍率，配低了整屏发灰；0xA4 让面板按 GDDRAM 显示，误发 0xA5 会无视缓冲整屏全亮；0xA6 与 0xA7 是正常与反色，做“选中行反白”时临时发 0xA7 就行，不必逐点取反缓冲。开关与寻址组是最后一步：0xAE 关显示、0xAF 开显示，0x20 设寻址模式，0x21 与 0x22 设列窗口和页窗口。 
     顺序也有讲究。配置命令要在 0xAE 之后、0xAF 之前发完，用户在配置期间看不到中间状态；开显示之后再往 GDDRAM 写数据，画面才是一次成型的。表23-1 列出常见命令、作用和配错时的现象。表里的参数是常见模块的常用取值，换模块时要按模块手册核对，不要跨模块照抄；本库 begin() 至少包含 0xAE、0x8D/0x14、0xA8/0x3F、0xAF 这几条，完整序列以库源码为准。 
 表23-1 SSD1306 常用初始化命令 
 命令 
 参数 
 作用 
 配错时的现象 
 
 0xAE 
 无 
 关闭显示，进入睡眠 
 漏发时配置期间的中间状态会被看到 
 
 0xAF 
 无 
 打开显示 
 漏发：数据都写进了 GDDRAM，屏幕仍全黑 
 
 0xA8 
 0x3F 
 多路复用比，0x3F 为 64 行 
 64 行屏写 0x1F 只显示上半屏 
 
 0xD5 
 0x80 
 显示时钟分频与振荡频率 
 配太快屏发暗或闪烁 
 
 0xD3 
 0x00 
 显示偏移设为 0 行 
 画面整体上移或下移，顶部被截 
 
 0x40 
 无 
 显示起始行设为第 0 行 
 画面上下错位 
 
 0x8D 
 0x14 
 打开内部电荷泵 
 漏发：总线正常、有 ACK，屏幕不亮或极暗 
 
 0x20 
 0x02 
 内存寻址模式（页地址） 
 与库的发送方式不匹配时画面错位 
 
 0xA0 / 0xA1 
 无 
 段重映射，列地址是否反向 
 画面左右镜像 
 
 0xC0 / 0xC8 
 无 
 COM 输出扫描方向 
 画面上下颠倒 
 
 0xDA 
 0x12 
 COM 引脚硬件配置，64 行用 0x12 
 32 行屏配 0x12 只显示一半 
 
 0x81 
 0xCF 
 对比度，0～255 
 太亮刺眼或太暗看不清 
 
 0xD9 
 0xF1 
 预充电周期 
 残影、对比度不稳 
 
 0xDB 
 0x40 
 VCOMH 电压倍率 
 整屏发灰、对比度低 
 
 0xA4 / 0xA5 
 无 
 按 GDDRAM 显示 / 整屏全亮 
 误发 0xA5 后缓冲内容全部失效 
 
 0xA6 / 0xA7 
 无 
 正常显示 / 反色显示 
 误发 0xA7 后黑白颠倒 

 图23-7 begin() 里的命令分成五组 
     图23-7 下半条是上电到出画面的时间线。要注意“配置期间屏幕是黑的”是正常现象，不是故障；判断命令有没有发进去，用示波器看 SCL 上有没有一长串波形、SDA 上每个字节后面有没有 ACK，比盯着屏幕等有效得多。 

### 23.1.9 寻址模式：列指针往哪儿走 
     23.1.3 说过，写数据前要先设页地址和列地址。设完之后每写一个字节，控制器内部的列指针自动加 1；但“加到 127 之后怎么办”由 0x20 的寻址模式决定。SSD1306 提供三种：水平地址模式（0x00）、垂直地址模式（0x01）、页地址模式（0x02，复位默认）。三种模式改变的不是数据内容，而是列指针和页指针的走法，图23-8 把三条路径画在一起。 
     页地址模式下，列指针到 127 就停住，不会自己跳到下一页。所以刷一整屏必须由程序发 8 轮“设页、设列、写 128 字节”，本库的 display() 就是这种走法。好处是每页独立，只想刷一页时发 3 条命令加 128 字节即可；代价是整屏刷新要重复 8 次地址设置。 
     水平地址模式下，列指针到 0x21 设的列窗口右边界后自动回到左边界，同时页指针加 1。于是 0x21 设 0～127、0x22 设页 0～7，就可以一次连续写 1024 字节，中间不再发地址命令。整屏刷新省掉 8 组地址开销，是彩屏式“一口气推整帧”的做法。 
     垂直地址模式下，列指针到 127 后回到 0、页指针加 1，也就是先写完一列的 8 页再往右移一列。这种走法适合按列组织的图形，例如逐列推进的波形；按行组织的字模反而要跨页拼字节，本章的库不采用。 
     模式选错的表现很典型：库按页发送、初始化却把模式设成水平，数据会顺着窗口一路写下去，画面错位或整体平移；反过来库按整帧连发、模式却是页地址，写满 128 字节后列指针停在 127，后面的数据全丢，屏幕只有最右一列在变。排障时先确认 0x20 写的是什么，再看 0x21 与 0x22 的窗口范围，这两条命令对不上，缓冲改得再对也没用。 
 
 图23-8 三种内存寻址模式下列指针的走法 
     图23-8 三张子图用的是同一块 8 页显存，差别只在箭头的走法。读图时抓住一点：数据永远从当前地址指针开始连续写，指针怎么走由模式定，程序不能一边按页发数据、一边指望控制器自己翻页。 

### 23.1.10 字模：一个汉字占缓冲的哪些字节 
     23.1.5 给了字模的字节数，这里把“字模的某一个字节落到 disbuffer 的哪一格”说清楚。以 16×16 汉字为例，字模按页式存放：先存字的上 8 行，16 列各 1 字节，共 16 字节；再存下 8 行，又是 16 字节；合计 32 字节。图23-9 左边是“天”字的 16×16 点阵，中间把 32 个字节按上下两段排开，右边是它写进缓冲后的位置。 
 图23-9 一个 16×16 汉字在缓冲里占的字节 
 如果字的起点 y 是 8 的整倍数（0、8、16、24……），上 8 行正好落在 page = y/8 这一页，下 8 行落在下一页，写缓冲就是两次连续的字节拷贝： buf[page * 128 + x + i] = 字模[i]; buf[(page + 1) * 128 + x + i] = 字模[16 + i]; // i 从 0 到 15 案例里 16 号字放在 y=24、24 号字放在 y=40，都属于这一种。 起点 y 不是 8 的整倍数时麻烦一些。12 号字放在 y=12，字占 y=12～23，跨了页 1（y=8～15）和页 2（y=16～23）两个页带，其中页 1 只用到低 4 位。这时每个字模字节都要拆成两半：低 4 位留在页 1 的字节里，高 4 位右移后写进页 2 的字节，即 buf[page*128+x] |= m << (y%8) 与 buf[(page+1)*128+x] |= m >> (8-(y%8))。字高 24 的行从 y=40 开始是 3 个整页带，从 y=36 开始就要跨 4 个页带。 这就是排版时尽量让每行的 y 落在 8 的整倍数上的原因：取模代码简单、执行快，也不会因为移位算错而让字上下错行。案例把 12 号字放在 y=12 是为了让四行看起来均匀，代价就是这一行要走移位拼接的路径。表23-2 给出三种字号的字模字节数、一行能放几个字、一屏能放几行。 
 表23-2 常见字号的字模大小与每屏可排数量 
 字号（点阵） 
 像素数 
 字模字节数 
 一行最多字数 
 一屏最多行数 
 常见用途 
 
 12×12 
 144 
 18 
 10 
 5 
 正文、状态行 
 
 16×16 
 256 
 32 
 8 
 4 
 常用中文标题与正文 
 
 24×24 
 576 
 72 
 5 
 2 
 大标题、大数值 
 
 表里算的是点阵尺寸，不含字间距。实际排版还要给左右留 1～2 像素，否则字会贴在一起；24 号字一行放 5 个，128 列剩下 8 列，正好可以留作左右边距。英文走 ASCII 字库，点阵比汉字窄，同样 128 列能放的字符数更多。同一行里混排中英文时横向推进量不同：英文按 ASCII 字宽推进，汉字按所选字号的字宽推进，两者不能共用一个“每字 8 像素”的假设。 
 最后还要和取模工具约定字模格式。字模不是只有一种排法，生成时要先定三件事：点阵中的 1 表示点亮还是熄灭（阳码还是阴码）、按行还是按列取模、每个字节高位在前还是低位在前。本章的汉字字库按图 23-9 的页式逐列存放，图片数据按“每 8 个横向像素一个字节、高位在前”存放（见 23.3.2 的 show_picture）。用取模软件导出新字或图片时，这三个选项必须和库保持一致，否则轻则画面左右镜像、上下颠倒，重则黑白全反。出现这类现象先核对取模选项，再回头查程序和接线。 

### 23.1.11 单色屏与彩屏的差别，以及使用注意 
 本章的 OLED 和第18章的 TFT 彩屏都要先准备画面、再刷新，思路是一样的，差别在数据量和接口。表23-3 把两边逐项对齐，方便学完一章回看另一章。 
 表23-3 单色 OLED 与彩色 TFT 的对照 
 项目 
 SSD1306 单色 OLED（本章） 
 ILI9341 彩色 TFT（第 18 章） 
 
 发光方式 
 像素自发光，不需要背光 
 液晶不发光，靠背光板 
 
 每像素位数 
 1 位，只有亮和灭 
 16 位 RGB565 
 
 整屏数据量 
 1024 字节 
 153600 字节，约 150 KB 
 
 MCU 侧帧缓冲 
 1 KB，128 KB SRAM 放得下 
 放不下，只能直接写 GRAM 
 
 通信接口 
 I2C，两根信号线 
 8080 并口，16 根数据线加控制线 
 
 控制器显存 
 1 KB GDDRAM 
 约 169 KB GRAM 
 
 整屏刷新耗时 
 100 kHz 下约 100 ms 
 并口整屏约 5～8 ms 
 
 局部刷新 
 按页送，本库每次送 8 页 
 设窗口后只写变化区域 
 
 画面方向 
 0xA1 与 0xC8 改段映射和 COM 方向 
 0x36（MADCTL）改行列映射与镜像 
 
 典型用途 
 状态、数值、简单图形 
 图形界面、图片、触摸交互 
 
 使用注意 
 长期显示静态画面会残影、烧屏 
 无烧屏问题，注意视角与背光 
 
 单色屏最大的限制是只有亮和灭，没有灰度。想表现“进度”只能用填充格子、闪烁或反白；想表现“重点”只能靠字号和位置。好处是数据量小：整屏 1 KB，MCU 里放一份完整帧缓冲毫无压力，可以先画完再一次性送出，不会像彩屏那样因为 SRAM 不够而只能直写显存，还要担心撕裂。 
 使用上要注意 OLED 的寿命。像素自发光靠有机材料，长时间显示同一幅静态画面，常亮的像素比周围衰减得快，换画面后会留下淡淡的残影，也就是俗称的烧屏。开发板上的调试界面常年显示同一行字符，最容易碰到。缓解的办法是降低对比度、让静态元素定期移动或熄灭、不用时发 0xAE 关显示；需要长时间显示固定内容时，把常亮区域压到最小。对比度寄存器调高会明显变亮，但也加速材料衰减，室内长时间显示不必拉满0。 

## 23.2 图形化设计与范例 

### 23.2.1 SSD1306图形化指令 
 下表按初始化、缓冲与文字、几何绘制排列 17 个积木。左列保留积木原图，右列说明输入值和画面效果；积木中的坐标和示例文字可按实际界面调整。 
 表23-4 SSD1306图形化指令 
 图形积木 
 说明 

 用软件 I2C 初始化 SSD1306，填写 SDA、SCL 引脚、屏幕尺寸和设备地址。 

 用所选硬件 I2C 初始化 SSD1306，填写屏幕尺寸与地址。 

 把显示缓冲区清为所选亮灭状态。 

 把当前显示缓冲区发送给 OLED，使文字、图片和图形的改动呈现在屏幕上。 

 设置后续普通打印使用的点亮或熄灭状态。 

 设置后续普通打印的字号。 

 设置普通打印到达屏幕右边界时是否自动换行。 

 把打印光标设到指定 X、Y 坐标；下一次打印从该位置开始。图中为 (0,0)。 

 在当前光标处打印英文字符串，不自动另起一行。 

 在当前光标处绘制指定汉字，并按所选字号显示。 

 从 buf 读取单色图片数据，在指定坐标绘制指定宽、高的图片；随后更新显示。 

 把指定坐标的像素写为 “亮”或“灭”。 

 按起点、终点和亮灭状态绘制线段。 

 用两个对角点确定矩形范围，并选择空心或实心及亮灭状态。 

 用圆心、半径确定圆形，并选择空心或实心及亮灭状态。 

 用三个顶点确定三角形，并选择空心或实心及亮灭状态。 

 用两个对角点和圆角半径确定圆角矩形，并选择空心或实心及亮灭状态。 

### 23.2.2 范例1：OLED英文与多字号中文显示 
 打开范例"16-扩展库范例/04-OLED显示.hd"，图形代码如下图所示： 图23-10 OLED显示范例的图形代码 
 初始化阶段： 
 ① 选择软件 I2C（SCL=PD3、SDA=PG13），把 SSD1306 初始化为 128×64，设备地址设为 0x3C。后续所有清屏、文字和更新操作都使用这块屏幕。 
 ② 将显示缓冲清为"灭"状态，为新画面准备黑色背景。此时先处理缓冲内容，待最后执行更新显示再统一呈现。 
 ③ 把光标设在 (0,0)，不换行打印英文 Twen；随后把光标移到 (0,12)，为下一行中文留出位置。 
 ④ 从 (0,12) 显示 12 号字"天问五幺"，再把光标分别移到 (0,24) 和 (0,40)，用 16 号和 24 号字重复显示。三行文字字号依次变大，展示同一字符串在不同字形尺寸下的效果。 
 ⑤ 调用"SSD1306更新显示"，把此前准备好的英文和中文一次发送到 OLED。画面显示顶部的 Twen 与下面三行不同字号的中文。 
 重复执行阶段： 
 本范例的"重复执行"区域没有积木。画面在初始化阶段绘制并更新后持续显示，不需要在循环中重复传送相同内容。 
 下载验证：将程序下载到连接 SSD1306 OLED 的开发板后，屏幕顶部显示英文 Twen，下方依次显示三行不同字号的"天问五幺"。 

## 23.3 SSD1306库函数 
 本节全部【换成 HAL 库怎么写】仅演示等效逻辑，不包含时钟树配置、GPIO 初始化、I2C 外设 MX 配置，不能直接复制编译，需要适配自身工程。 
 用 C/C++ 写同样的程序，先按软件或硬件 I2C 创建 SSD1306 对象，再调 begin() 设定地址与初始化序列。清屏、设光标、打印、绘图都只改 MCU 内存里的 disbuffer，最后调一次 display() 才把整帧送进 SSD1306 的 GDDRAM。本节按图形积木逐块拆开：每块给出图形块生成的源码、库里的真实实现、代码走法、注意点、寄存器落点，以及换成 HAL 库怎么写。函数签名与时序数值都取自本工程 myLib 目录下的 APM32F1xx_SSD1306.h 与 twen_gfx.h。 

#### 23.3.1 积木与库函数对照 
 表23-5 把 17 个图形积木按初始化、缓冲与文字、几何绘制三组列出，并给出对应的库函数。软件 I2C 与硬件 I2C 是同一个类的两个构造函数，区别只在时序由谁产生；后面清屏、打印、绘图和刷新的调用完全一样。 
 表23-5 SSD1306 图形积木与 C/C++ 函数对照 
 分组 
 图像积木 
 对应C/C++ 
 说明 
 
 初始化 
 软件I2C 初始化 
 SSD1306(w,h,sda,scl); begin(addr) 
 本章范例走这组，SDA=PG13、SCL=PD3 
 
 初始化 
 硬件I2C 初始化 
 SSD1306(w,h); begin(addr) 
 需先定义SSD1306_USE_HARDIIC 与端口宏 
 
 初始化 
 清屏 
 clear(dian) 
 0 全灭、非 0 全亮，只改缓冲 
 
 初始化 
 更新显示 
 display() 
 按页把1 KB 缓冲送到面板 
 
 缓冲与文字 
 设置打印亮灭 
 set_text_color(c,bg) 
 单色屏里c 就是点亮值 
 
 缓冲与文字 
 设置字号 
 set_text_size(s) 
 普通字符的字号，汉字走独立函数 
 
 缓冲与文字 
 设置自动换行 
 set_text_wrap(bool) 
 关闭后超出右边界不折行 
 
 缓冲与文字 
 设置光标 
 set_cursor(x,y) 
 只记坐标，不画像素 
 
 缓冲与文字 
 打印英文 
 print(text) 
 走Print 基类，ASCII 字库 
 
 缓冲与文字 
 显示汉字 
 draw_hanzi_12/16/24/32(len,hz) 
 按字号取模，写入当前光标；len 为汉字数量，hz 为取模生成的字模数组，图形化工具自动生成，不需要手动编写字模 
 
 缓冲与文字 
 显示图片 
 show_picture(x0,y0,w,h,buf) 
 单色位图，每8 像素 1 字节 
 
 几何绘制 
 画点 
 draw_point(x,y,dian) 
 所有几何函数的落点 
 
 几何绘制 
 画线 
 draw_line(x0,y0,x1,y1,color) 
 Bresenham，逐点调 draw_point 
 
 几何绘制 
 画矩形 
 draw_rectangle / fill_rectangle 
 两个对角点，空心或实心 
 
 几何绘制 
 画圆 
 draw_circle / fill_circle 
 圆心加半径 
 
 几何绘制 
 画三角形 
 draw_triangle / fill_triangle 
 三个顶点 
 
 几何绘制 
 画圆角矩形 
 draw_round_rect / fill_round_rect 
 对角点加圆角半径 
 
 本表行序与第23章表23-4 第 1～17 行完全一致，可逐行核对。 
 表里的 17 项与 23.2.1 的表23-4 逐行对应。设置打印亮灭与设置自动换行在图形块里各是一个积木；背景模式（set_bg_mode）没有单独积木，begin() 末尾默认置 1。几何绘制六个函数都在 twen_gfx.h，最终都落到 SSD1306::draw_point()。 

#### 23.3.2 积木解剖：图形块、源码与寄存器 

##### 一、初始化 
 （对应表23-4 第 1～4 行，本组 4 块） 
 【调用链速览】图形块 → 生成的 C++ → SSD1306 构造函数 → begin() 的 writec()/writed() → 软件 I2C 的 GPIO 翻转 → 面板。清屏和绘图只改 disbuffer，display() 才把它按页送出去。这一组是后面所有文字与图形的前置动作。 

###### 1、软件 I2C 初始化 
 【积木】 
 
 【图形块生成的源码】 
 /* 全局变量区 */
SSD1306 oled(128, 64, PG13, PD3);

/* 初始化阶段 */
oled.begin(0x3C); 
 【函数说明】 
 先建 SSD1306 对象把屏幕宽高与 SDA/SCL 引脚号存进成员，再调用 begin() 上电延时 300 ms、把 7 位地址左移一位、初始化软件 I2C 并下发 128×64 的初始化命令序列；所有绘图前先执行一次。构造函数与 begin() 都没有返回值。
 • w、h：屏幕宽高像素，128×64 模块传 128、64；决定帧缓冲尺寸与初始化分支。
 • sda_pin、scl_pin：软件 I2C 引脚号，本章接 PG13、PD3；填 PB6/PB7 时线上没有波形，屏幕全黑。
 • _addr：7 位从机地址，默认 0x3C；begin() 内部左移一位得到总线写地址 0x78，不要直接传 0x78。 
 【天问库源码】 myLib/APM32F1xx_SSD1306.h、lib/APM32F1xx_SOFTIIC.h 
 SSD1306::SSD1306(int16_t w, int16_t h, uint8_t sda_pin,uint8_t scl_pin) : TWEN_GFX(w, h)
{
 _w = w;
 _h = h;
 _sda_pin = sda_pin;
 _scl_pin = scl_pin;
}

void SSD1306::begin(uint8_t _addr)
{
 delay(300);//初始化之前的延时很重要！
 SSD1306ADDR = (_addr<<1);
#ifdef SSD1306_USE_HARDIIC
 hardiic.begin((uint8_t)SSD1306_HARDIIC_PORT);
#else
 softiic.begin(_sda_pin, _scl_pin);
#endif
 if( (_w == 128)&&(_h == 64) )
 {
 writec(0xAE);//--turn off oled panel
 writec(0x00);//---set low column address
 writec(0x10);//---set high column address
 writec(0x40);//--set start line address Set Mapping RAM Display Start Line (0x00~0x3F)
 writec(0x81);//--set contrast control register
 writec(0xCF); // Set SEG Output Current Brightness
 writec(0xa1);//--Set SEG/Column Mapping 0xa0左右反置 0xa1正常
 writec(0xc8);//Set COM/Row Scan Direction 0xc0上下反置 0xc8正常
 writec(0xa6);//--set normal display
 writec(0xa8);//--set multiplex ratio(1 to 64)
 writec(0x3f);//--1/64 duty
 writec(0xd3);//-set display offset Shift Mapping RAM Counter (0x00~0x3F)
 writec(0x00);//-not offset
 writec(0xd5);//--set display clock divide ratio/oscillator frequency
 writec(0x80);//--set divide ratio, Set Clock as 100 Frames/Sec
 writec(0xd9);//--set pre-charge period
 writec(0xf1);//Set Pre-Charge as 15 Clocks & Discharge as 1 Clock
 writec(0xda);//--set com pins hardware configuration
 writec(0x12);
 writec(0xdb);//--set vcomh
 writec(0x40);//Set VCOM Deselect Level
 writec(0x20);//-Set Page Addressing Mode (0x00/0x01/0x02)
 writec(0x00);//
 writec(0x8d);//--set Charge Pump enable/disable
 writec(0x14);//--set(0x10) disable
 writec(0xa4);// Disable Entire Display On (0xa4/0xa5)
 writec(0xa6);// Disable Inverse Display On (0xa6/a7)
 writec(0xaf);//--turn on oled panel
 }else if( (_w == 128)&&(_h == 32) )
 {
 writec(0xAE);//关闭显示
 writec(0x40);//---set low column address
 writec(0xB0);//---set high column address
 writec(0xC8);//-not offset
 writec(0x81);//设置对比度
 writec(0xff);
 writec(0xa1);//段重定向设置
 writec(0xa6);//
 writec(0xa8);//设置驱动路数
 writec(0x1f);
 writec(0xd3);
 writec(0x00);
 writec(0xd5);
 writec(0xf0);
 writec(0xd9);
 writec(0x22);
 writec(0xda);
 writec(0x02);
 writec(0xdb);
 writec(0x49);
 writec(0x8d);
 writec(0x14);
 writec(0xaf);//--turn on oled panel
 }else if( (_w == 72)&&(_h == 40) )
 {
 writec(0xAE); /*display off*/
 writec(0xD5); /*set osc division*/
 writec(0xF0);
 writec(0xA8); /*multiplex ratio*/
 writec(0x27); /*duty = 1/40*/
 writec(0xD3); /*set display offset*/
 writec(0x00);
 writec(0x40); /*Set Display Start Line */
 writec(0x8d); /*set charge pump enable*/
 writec(0x14);
 writec(0x20); /*Set page address mode*/
 writec(0x02);
 writec(0xA1); /*set segment remap*/
 writec(0xC8); /*Com scan direction*/
 writec(0xDA); /*set COM pins*/
 writec(0x12);
 writec(0xAD); /*Internal IREF Setting*/
 writec(0x30);
 writec(0x81); /*contract control*/
 writec(0xfF); /*128*/
 writec(0xD9); /*set pre-charge period*/
 writec(0x22);
 writec(0xdb); /*set vcomh*/
 writec(0x20);
 writec(0xA4); /*Set Entire Display On/Off*/
 writec(0xA6); /*normal / reverse*/
 writec(0x0C); /*set lower column address*/
 writec(0x11); /*set higher column address*/
 }else
 {
 writec(0xAE);//关闭显示
 writec(0x20);//---set low column address
 writec(0x10);//---set high column address
 writec(0xb0);//-not offset
 writec(0xc8);//-not offset

 writec(0x00);//---set low column address
 writec(0x10);//---set high column address
 writec(0x40);//-not offset

 writec(0x81);//设置对比度
 writec(0xff);

 writec(0xa1);//段重定向设置
 writec(0xa6);//

 writec(0xa8);//设置驱动路数
 writec(0x3f);
 writec(0xa4);

 writec(0xd3);
 writec(0x00);

 writec(0xd5);
 writec(0xf0);

 writec(0xd9);
 writec(0x22);

 writec(0xda);
 writec(0x12);

 writec(0xdb);
 writec(0x49);

 writec(0x8d);
 writec(0x14);

 writec(0xaf);
 }
 set_bg_mode(1);
}

/* lib/APM32F1xx_SOFTIIC.h：软件方式的引脚初始化 */

void KSoftIIC::begin(uint8_t sdapin, uint8_t sclpin)
{
 SDA_GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[sdapin];
 SCL_GPIOx = (GPIO_TypeDef*)DIGITAL_PIN_PORT[sclpin];
 sda_position = DIGITAL_PIN_NUM[sdapin];
 scl_position = DIGITAL_PIN_NUM[sclpin];

 /* 使能 SDA/SCL 对应的 GPIOA~GPIOG 时钟 */
 GPIO_EnablePortClock(SDA_GPIOx);
 GPIO_EnablePortClock(SCL_GPIOx);

 /* SDA 引脚配置 - 推挽输出 50MHz */
 uint32_t config_value = 0x03; /* MODE=11(50MHz), CNF=00(推挽输出) */
 uint32_t reg_value;
 if(sda_position < 8) {
 reg_value = SDA_GPIOx->CRL;
 reg_value &= ~(0x0FUL << (sda_position * 4));
 reg_value |= (config_value << (sda_position * 4));
 SDA_GPIOx->CRL = reg_value;
 } else {
 reg_value = SDA_GPIOx->CRH;
 reg_value &= ~(0x0FUL << ((sda_position - 8) * 4));
 reg_value |= (config_value << ((sda_position - 8) * 4));
 SDA_GPIOx->CRH = reg_value;
 }
 SDA_GPIOx->BSRR = (1U << sda_position); /* SDA 拉高 */

 /* SCL 引脚配置 - 推挽输出 50MHz */
 if(scl_position < 8) {
 reg_value = SCL_GPIOx->CRL;
 reg_value &= ~(0x0FUL << (scl_position * 4));
 reg_value |= (config_value << (scl_position * 4));
 SCL_GPIOx->CRL = reg_value;
 } else {
 reg_value = SCL_GPIOx->CRH;
 reg_value &= ~(0x0FUL << ((scl_position - 8) * 4));
 reg_value |= (config_value << ((scl_position - 8) * 4));
 SCL_GPIOx->CRH = reg_value;
 }
 SCL_GPIOx->BSRR = (1U << scl_position); /* SCL 拉高 */
} 
 【代码怎么走通】 
 ① 构造函数只把宽高与两个引脚号存进 _w、_h、_sda_pin、_scl_pin，并调用基类 TWEN_GFX(w,h) 记下画布尺寸；这时一根线都没动，I2C 也没初始化。 
 ② begin() 先 delay(300)。OLED 上电后要等电荷泵和面板稳定，这段延时省掉时常见现象是“有时能亮、有时全黑”。 
 ③ SSD1306ADDR = _addr << 1 把 7 位地址 0x3C 变成 0x78。库在调用 softiic.start() 时再或上 KI2C_WRITE（0），总线上看到的地址字节就是 0x78；读操作会看到 0x79，本章只写不读。 
 ④ softiic.begin() 用 DIGITAL_PIN_PORT 把 PG13、PD3 解出端口，开 GPIOG、GPIOD 时钟，把两根线配成 50 MHz 推挽输出并拉高。注意这里配的是推挽，不是开漏；写字节时的方向切换与 ACK 采样见 23.1.2。 
 ⑤ 接着按 _w、_h 选初始化分支。128×64 走完整序列，0xAE 关显示、0x8D/0x14 开电荷泵、0xA8/0x3F 设 64 行，最后 0xAF 开显示；末尾 set_bg_mode(1) 把文字设成叠加模式。 
 【注意点】 
 1、引脚必须和接线一致。本章模块插在 OLED/CAMERA 座，SDA=PG13、SCL=PD3，板上 R57/R58 已上拉；PB6/PB7 上挂的是 24C02，填成 PB6/PB7 时线上没有波形，屏幕全黑。23.2.2 的范例和本章 main.cpp 都用 PG13/PD3。 
 2、模块背面丝印若标 7 位地址 0x3D，则调用 oled.begin(0x3D)；函数内部自动执行 addr << 1 得到总线写地址 0x7A。不要直接把总线地址 0x7A 传给 begin()；begin() 的入参只接收 7 位从机地址，内部会再左移一位。 
 3、128×32 模块不能照抄 128×64 的序列。库里另有 128×32 分支，把 0xA8 的参数改为 0x1F、0xDA 改为 0x02；只改构造函数里的 h 而漏了这一段，屏幕同样只亮一半。 
 【寄存器落点】这一块拨动 GPIO 方向寄存器与 RCC 时钟 
 位置 
 值 
 作用 
 
 RCC->APB2ENR 
 GPIOG、GPIOD 置 1 
 开SDA/SCL 所在端口时钟 
 
 GPIOG->CRH / GPIOD->CRL 
 CNF=00、MODE=11 
 PG13、PD3 初始化为推挽输出 50 MHz；ACK 读取阶段 SDA 动态切为浮空输入（CNF=01、MODE=00） 
 
 GPIOG->BSRR / GPIOD->BSRR 
 置位 
 总线空闲时把SDA、SCL 拉高 
 
 SSD1306ADDR 
 0x3C << 1 = 0x78 
 I2C 首字节，写操作再加 0 
 
 disbuffer[128][8] 
 未改动 
 此阶段不准备画面 
 
 【换成 HAL 库怎么写】软件方式改引脚宏，硬件方式交给 HAL_I2C 
 /* 软件 I2C 的引脚初始化：start()/stop()/写字节沿用库里的逐位翻转 */
#define OLED_SDA_PIN GPIO_PIN_13
#define OLED_SDA_PORT GPIOG
#define OLED_SCL_PIN GPIO_PIN_3
#define OLED_SCL_PORT GPIOD

static void i2c_pin_init(void)
{
 HAL_GPIO_WritePin(OLED_SDA_PORT, OLED_SDA_PIN, GPIO_PIN_SET);
 HAL_GPIO_WritePin(OLED_SCL_PORT, OLED_SCL_PIN, GPIO_PIN_SET);
} /* 方向切换在 start()/write() 里按位做 */

/* 硬件 I2C：命令和数据都走同一条发送 */
HAL_I2C_Master_Transmit(&hi2c1, 0x78, buf, len, 100); 
 软件 I2C 换到 HAL 后，延时来源从 delayMicroseconds() 变成 HAL 提供的微秒延时，翻转顺序不变；硬件 I2C 则把整段命令交给 HAL_I2C_Master_Transmit，首字节仍是 0x78，控制字节仍是 0x80 或 0x40。 

###### 2、硬件 I2C 初始化 
 【积木】 
 
 【图形块生成的源码】 
 #define SSD1306_USE_HARDIIC
#define SSD1306_HARDIIC_PORT 1

SSD1306 oled(128, 64);
oled.begin(0x3C); 
 【函数说明】 
 在编译期定义 SSD1306_USE_HARDIIC 后，库把软 I2C 换成 KHardIIC，波形由片上外设产生；begin() 仍接收 7 位地址，端口由宏选择，运行时不能切换。两参数构造函数在这条路径上使用，四参数版本的引脚号不起作用。
 • SSD1306_USE_HARDIIC：编译期宏，定义后改用硬件 I2C；修改后必须完整重新编译。
 • SSD1306_HARDIIC_PORT：1 选 I2C1（PB6/PB7），2 选 I2C2（PB10/PB11），0 按旧值当 I2C2 处理。
 • _addr：7 位从机地址，默认 0x3C，内部左移得到总线地址 0x78；本章 OLED 实际走软件 I2C。 
 【天问库源码】myLib/APM32F1xx_SSD1306.h、lib/APM32F1xx_HARDIIC.h 
 SSD1306::SSD1306(int16_t w, int16_t h): TWEN_GFX(w, h)
{
 _w = w;
 _h = h;
}

void SSD1306::begin(uint8_t _addr)
{
 delay(300);//初始化之前的延时很重要！
 SSD1306ADDR = (_addr<<1);
#ifdef SSD1306_USE_HARDIIC
 hardiic.begin((uint8_t)SSD1306_HARDIIC_PORT);
#else
 softiic.begin(_sda_pin, _scl_pin);
#endif
 if( (_w == 128)&&(_h == 64) )
 {
 writec(0xAE);//--turn off oled panel
 writec(0x00);//---set low column address
 writec(0x10);//---set high column address
 writec(0x40);//--set start line address Set Mapping RAM Display Start Line (0x00~0x3F)
 writec(0x81);//--set contrast control register
 writec(0xCF); // Set SEG Output Current Brightness
 writec(0xa1);//--Set SEG/Column Mapping 0xa0左右反置 0xa1正常
 writec(0xc8);//Set COM/Row Scan Direction 0xc0上下反置 0xc8正常
 writec(0xa6);//--set normal display
 writec(0xa8);//--set multiplex ratio(1 to 64)
 writec(0x3f);//--1/64 duty
 writec(0xd3);//-set display offset Shift Mapping RAM Counter (0x00~0x3F)
 writec(0x00);//-not offset
 writec(0xd5);//--set display clock divide ratio/oscillator frequency
 writec(0x80);//--set divide ratio, Set Clock as 100 Frames/Sec
 writec(0xd9);//--set pre-charge period
 writec(0xf1);//Set Pre-Charge as 15 Clocks & Discharge as 1 Clock
 writec(0xda);//--set com pins hardware configuration
 writec(0x12);
 writec(0xdb);//--set vcomh
 writec(0x40);//Set VCOM Deselect Level
 writec(0x20);//-Set Page Addressing Mode (0x00/0x01/0x02)
 writec(0x00);//
 writec(0x8d);//--set Charge Pump enable/disable
 writec(0x14);//--set(0x10) disable
 writec(0xa4);// Disable Entire Display On (0xa4/0xa5)
 writec(0xa6);// Disable Inverse Display On (0xa6/a7)
 writec(0xaf);//--turn on oled panel
 }else if( (_w == 128)&&(_h == 32) )
 {
 writec(0xAE);//关闭显示
 writec(0x40);//---set low column address
 writec(0xB0);//---set high column address
 writec(0xC8);//-not offset
 writec(0x81);//设置对比度
 writec(0xff);
 writec(0xa1);//段重定向设置
 writec(0xa6);//
 writec(0xa8);//设置驱动路数
 writec(0x1f);
 writec(0xd3);
 writec(0x00);
 writec(0xd5);
 writec(0xf0);
 writec(0xd9);
 writec(0x22);
 writec(0xda);
 writec(0x02);
 writec(0xdb);
 writec(0x49);
 writec(0x8d);
 writec(0x14);
 writec(0xaf);//--turn on oled panel
 }else if( (_w == 72)&&(_h == 40) )
 {
 writec(0xAE); /*display off*/
 writec(0xD5); /*set osc division*/
 writec(0xF0);
 writec(0xA8); /*multiplex ratio*/
 writec(0x27); /*duty = 1/40*/
 writec(0xD3); /*set display offset*/
 writec(0x00);
 writec(0x40); /*Set Display Start Line */
 writec(0x8d); /*set charge pump enable*/
 writec(0x14);
 writec(0x20); /*Set page address mode*/
 writec(0x02);
 writec(0xA1); /*set segment remap*/
 writec(0xC8); /*Com scan direction*/
 writec(0xDA); /*set COM pins*/
 writec(0x12);
 writec(0xAD); /*Internal IREF Setting*/
 writec(0x30);
 writec(0x81); /*contract control*/
 writec(0xfF); /*128*/
 writec(0xD9); /*set pre-charge period*/
 writec(0x22);
 writec(0xdb); /*set vcomh*/
 writec(0x20);
 writec(0xA4); /*Set Entire Display On/Off*/
 writec(0xA6); /*normal / reverse*/
 writec(0x0C); /*set lower column address*/
 writec(0x11); /*set higher column address*/
 }else
 {
 writec(0xAE);//关闭显示
 writec(0x20);//---set low column address
 writec(0x10);//---set high column address
 writec(0xb0);//-not offset
 writec(0xc8);//-not offset

 writec(0x00);//---set low column address
 writec(0x10);//---set high column address
 writec(0x40);//-not offset

 writec(0x81);//设置对比度
 writec(0xff);

 writec(0xa1);//段重定向设置
 writec(0xa6);//

 writec(0xa8);//设置驱动路数
 writec(0x3f);
 writec(0xa4);

 writec(0xd3);
 writec(0x00);

 writec(0xd5);
 writec(0xf0);

 writec(0xd9);
 writec(0x22);

 writec(0xda);
 writec(0x12);

 writec(0xdb);
 writec(0x49);

 writec(0x8d);
 writec(0x14);

 writec(0xaf);
 }
 set_bg_mode(1);
}

/* lib/APM32F1xx_HARDIIC.h：硬件方式的端口初始化 */

void KHardIIC::begin(uint8_t i2c_port)
{
 (void)stopDMA();
 _addr_pending = false;
 if (i2c_port == 0U) {
 i2c_port = 2U;
 }
 _i2c_port = i2c_port;
 _i2c = NULL;

 if (_i2c_port != 1U && _i2c_port != 2U) return;
#if !APM32_HAS_I2C2
 if (_i2c_port == 2U) return;
#endif

 _i2c = (_i2c_port == 1U) ? I2C1 :
#if APM32_HAS_I2C2
 I2C2;
#else
 I2C1;
#endif

 /* Bus recovery needs the GPIO port clock before touching GPIOB. */
 RCC->APB2ENR |= RCC_APB2ENR_IOPBEN;

 /* 1. 总线死锁恢复 */
 busRecovery();

 /* 2. 使能时钟 */

 uint32_t config_af_od = 0x0F; /* CNF=11(复用开漏), MODE=11(50MHz) */
 uint32_t reg_val;

 if(_i2c_port == 1) {
 RCC->APB1ENR |= RCC_APB1ENR_I2C1EN;
 /* PB6=SCL, PB7=SDA (CRL) */
 reg_val = GPIOB->CRL;
 reg_val &= ~(0x0FUL << (6 * 4));
 reg_val |= (config_af_od << (6 * 4));
 reg_val &= ~(0x0FUL << (7 * 4));
 reg_val |= (config_af_od << (7 * 4));
 GPIOB->CRL = reg_val;
 } else {
#if APM32_HAS_I2C2
 RCC->APB1ENR |= RCC_APB1ENR_I2C2EN;
 /* PB10=SCL, PB11=SDA (CRH) */
 reg_val = GPIOB->CRH;
 reg_val &= ~(0x0FUL << ((10 - 8) * 4));
 reg_val |= (config_af_od << ((10 - 8) * 4));
 reg_val &= ~(0x0FUL << ((11 - 8) * 4));
 reg_val |= (config_af_od << ((11 - 8) * 4));
 GPIOB->CRH = reg_val;
#else
 return;
#endif
 }

 /* 4. 软件复位I2C外设 */
 _i2c->CR1 |= I2C_CR1_SWRST;
 delayMicroseconds(10);
 _i2c->CR1 &= ~I2C_CR1_SWRST;

 /* 5. 配置I2C时钟参数（APB1=36MHz） */
 _i2c->CR2 = (_i2c->CR2 & ~I2C_CR2_FREQ) | 36;
 _i2c->CCR = 180; /* 100kHz */
 _i2c->TRISE = 37;

 /* 6. 使能I2C外设 + 应答使能 */
 _i2c->CR1 = I2C_CR1_PE | I2C_CR1_ACK;
} 
 【代码怎么走通】 
 ① 定义 SSD1306_USE_HARDIIC 后，头文件把软 I2C 的 include 换成硬 I2C，类里的 KSoftIIC softiic 成员也换成 KHardIIC hardiic。这一步是编译期决定，运行时不能切。 
 ② 改用两参数构造函数。四参数版本虽然还在，但引脚号在硬件方式下不起作用——波形由片上外设产生，固定在其默认引脚上。 
 ③ begin() 把 SSD1306_HARDIIC_PORT 传给 hardiic.begin()。按 KHardIIC 的实现，1 是 I2C1（PB6=SCL、PB7=SDA），2 是 I2C2（PB10/PB11），0 是旧版兼容值并按 I2C2 处理。 
 ④ 端口确定后开 APB1 时钟、软件复位外设，按 APB1=36 MHz 写 CR2 的 FREQ=36、CCR=180、TRISE=37（100 kHz 标准模式），最后置 CR1.PE|ACK。这一组数是按本工程 72 MHz 主频、APB1=36 MHz 算出来的；换主频要重算 FREQ 与 CCR，否则 SCL 会偏离标称值。此后 writec()/writed() 的调用形式与软件方式完全一样。 
 【注意点】 
 1、库硬件 I2C 端口定义：SSD1306_HARDIIC_PORT=1 选择 I2C1（PB6/PB7）；=2 选择 I2C2（PB10/PB11）；0 做兼容处理，等价 I2C2。头文件注释存在笔误，以实际代码为准。SSD1306_HARDIIC_PORT 是编译期宏，修改后必须完整重新编译工程；在运行时给变量赋值不会改变端口选择。 
 2、硬件 I2C1 的 PB6/PB7 上还有 24C02（7 位地址 0x50）。两个从机可以共存于同一总线，靠地址区分；但本章 OLED 实际接在 PG13/PD3，走的是软件 I2C，不要为了用硬件方式就把屏改接到 PB6/PB7。 
 3、没有应答时先看三件事：端口宏对不对、有没有 4.7 kΩ 上拉、地址是不是 0x3C。KHardIIC::start() 收到 NACK 会直接发 STOP 并返回，不重试，表现就是屏幕全黑而程序不报错。 
 【寄存器落点】这一块拨动 I2C 外设寄存器 
 位置 
 值 
 作用 
 
 RCC->APB1ENR I2C1EN 或 I2C2EN 开外设时钟 
 RCC->APB1ENR I2C1EN 或 I2C2EN 开外设时钟 
 RCC->APB1ENR I2C1EN 或 I2C2EN 开外设时钟 
 
 I2Cx->CR1 SWRST 置位再清零 复位外设，清掉上次残留状态 
 I2Cx->CR1 SWRST 置位再清零 复位外设，清掉上次残留状态 
 I2Cx->CR1 SWRST 置位再清零 复位外设，清掉上次残留状态 
 
 I2Cx->CR2 FREQ=36 APB1=36 MHz 
 I2Cx->CR2 FREQ=36 APB1=36 MHz 
 I2Cx->CR2 FREQ=36 APB1=36 MHz 
 
 I2Cx->CCR / TRISE CCR=180；TRISE=37 100 kHz 标准模式 
 I2Cx->CCR / TRISE CCR=180；TRISE=37 100 kHz 标准模式 
 I2Cx->CCR / TRISE CCR=180；TRISE=37 100 kHz 标准模式 
 
 I2Cx->CR1 PE 
 ACK 使能外设与应答 
 I2Cx->CR1 PE 
 
 【换成 HAL 库怎么写】 
 /* CubeMX 配置 I2C1：100 kHz、7-bit addressing、PB6/PB7 */
extern I2C_HandleTypeDef hi2c1;

HAL_StatusTypeDef oled_writec(uint8_t cmd)
{
 uint8_t buf[2] = {0x80, cmd}; /* Co=1，单命令 */
 return HAL_I2C_Master_Transmit(&hi2c1, 0x78, buf, 2, 100);
} 

###### 3、清屏 
 【积木】 
 
 【图形块生成的源码】 
 oled.clear(0); /* 0 = 全灭 */ 
 【函数说明】 
 按 (_h/8) 页 × _w 列把整块帧缓冲写满 0x00 或 0xFF。128×64 时是 8 页 × 128 列，共 1024 字节；函数只改 MCU 内存，不发 I2C，屏幕要等 display() 才变化。无返回值。
 • dian：0 写 0x00（全灭）；非 0 写 0xFF（全亮），传 2、3 也按全亮处理。 
 【天问库源码】myLib/APM32F1xx_SSD1306.h 
 void SSD1306::clear(uint8_t dian)
{
 unsigned char x,y;
 if(dian){
 for(y=0;y<(_h/8);y++)
 {
 for(x=0;x<_w;x++){
 disbuffer[x][y]=0xff;
 }
 }
 }else{
 for(y=0;y<(_h/8);y++)
 {
 for(x=0;x<_w;x++){
 disbuffer[x][y]=0x00;
 }
 }
 }
} 
 【代码怎么走通】 
 ① 双层循环按 (_h/8) 页 × _w 列走一遍。128×64 时是 8 页 × 128 列，正好 1024 字节，与 SSD1306 的 GDDRAM 大小一致。 
 ② disbuffer 的第一维是列、第二维是页，声明为 disbuffer[128][8]。循环写成 x 在外、y 在内，读代码时不要按“先行后列”的直觉去理解。 
 ③ dian 为 0 时整块写 0x00，对应 8 个像素全灭；非 0 时写 0xFF，对应全亮。这里不判 dian 是否等于 1，传 2、3 也会全亮。 
 ④ 函数只改 MCU 内存，一次 I2C 事务都不发。屏幕此时保持上一帧内容，要看到清空效果必须再调 display()。 
 【注意点】 
 1、清屏后屏幕没变，不是函数失效，是漏了 display()。这是初学时最常见的一类现象，23.1.4 已经把 disbuffer 与 GDDRAM 分成两块存储讲过。 
 2、清成全亮会长时间点亮整屏，OLED 有烧屏风险。调试时全亮只作短时自检，画面准备好后尽快 clear(0) 重画。 
 3、局部清除不要用 clear(0) 覆盖整帧，改用 draw_point(x,y,0) 或 show_picture 把那一块按灭重写，再 display()。 
 【寄存器落点】无外设动作，只写 MCU 内存 
 位置 
 值 
 作用 
 
 disbuffer[128][8] 
 0x00 或 0xFF 
 整块帧缓冲置灭或置亮 
 
 I2C 总线 
 无事务 
 清屏阶段不发送 
 
 GDDRAM 
 不变 
 只有display() 才更新 
 
 【换成 HAL 库怎么写】 
 清屏与硬件无关，代码原样保留 HAL 项目里这段循环一个字都不用改。它操作的是应用层的帧缓冲，既不碰外设寄存器，也不依赖 HAL_Delay；换芯片、换 I2C 实现方式都不影响。 

###### 4、更新显示 
 【积木】 
 
 【图形块生成的源码】 
 oled.clear(0);
oled.set_cursor(0, 0);
oled.print("Twen");
oled.display(); /* 画完统一刷新 */ 
 【函数说明】 
 按页把 disbuffer 送到 SSD1306 的 GDDRAM。每页先写页地址 0xB0+y 与列地址 0x00/0x10，再连续写 128 字节；8 页共 1024 字节构成一帧，100 kHz 下一帧至少约 92 ms。 
 • 返回值：uint8_t，源码恒 return true（1）。底层 I2C 的 NACK 不会传回应用层，不能用它判断通信是否成功。 
 【天问库源码】myLib/APM32F1xx_SSD1306.h 
 uint8_t SSD1306::display(void)
{
 uint8_t x,y;

 for(y=0;y<(_h/8);y++)
 {
 writec(0xb0+y);
 writec(0x00);
 writec(0x10);
 for(x=0;x<_w;x++)
 {
 writed(disbuffer[x][y]);
 }
 }

 // writec(0x21);
 // writec(0);
 // writec(_w - 1);
 // writec(0x22);
 // writec(0);
 // writec(_h/8 - 1);
 // softiic.start(SSD1306ADDR|KI2C_WRITE);
 // softiic.write(0x40); //写入数据
 // for(y=0;y<(_h/8);y++)
 // {
 // for(x=0;x<_w;x++){
 // softiic.write(disbuffer[x][y]);
 // }
 // }
 // softiic.stop();
 return true;
} 
 【代码怎么走通】 
 ① 外层 y 是页号，0～7。每页先发三条命令：0xB0+y 设页地址，0x00 设列低 4 位，0x10 设列高 4 位，列指针归零。 
 ② 内层 x 从 0 到 127，把 disbuffer[x][y] 逐字节写出去。每页 128 字节，8 页共 1024 字节，正好等于一帧。 
 ③ writec() 发送的控制字节是 0x80，不是 0x00：Co=1 表示后面只跟一个命令字节。writed() 用 0x40，表示后面跟的是显示数据。这两个字节不是寄存器地址，而是告诉控制器如何解释后续字节。23.1.2 讲的 0x00 是 Co=0、一条命令后连发下一条的用法；本库每发一条命令就重新起停一次，所以统一用 0x80，两者不矛盾。 
 ④ 每字节后面都有从机 ACK；一页数据连续发完再进下一页，所以总线上是 8 段“命令 3 字节 + 数据 128 字节”。最后 return true 恒为 1，库没有失败分支。 
 【注意点】 
 1、头文件里的 128×64 初始化序列写的是 0x20/0x00（水平寻址），而 23.1.8 表23-1 按常见模块写成 0x20/0x02（页寻址）。两者不是同一处：表23-1 列的是通用配置示例，本库 begin() 实际发 0x00。display() 每页都重设 0xB0+y，水平模式和页寻址模式下都能正常出图。若外部改写初始化序列，本库仅支持水平寻址（0x00）或页寻址（0x02）；改为垂直寻址（0x01）后，display() 按页连续写 128 字节的方式将无法正确绘图。排障时先看实际下载的代码里 0x20 后面跟的是 0x00、0x01 还是 0x02。 
 2、1024 字节 × 9 个时钟（8 数据 + 1 应答），100 kHz 下至少约 92 ms，加上地址与控制字节开销约 100 ms；400 kHz 下约 25～30 ms。软件 I2C 时序由 CPU 延时决定，受系统中断影响，实际刷新时间会比理论值更长。主循环里每 10 ms 调一次 display() 只会堆在总线上，画面反而变慢。 
 3、返回值恒为 1，不能用它判断发送是否成功。库没有把 I2C NACK 传回应用层：底层 start()/write() 即使返回失败，writec()/writed() 也不检查，display() 依旧返回 true，软件无法感知屏幕通信失败。要确认通信，用示波器看 SCL 上的连续波形和 SDA 上每字节后的 ACK。 
 【寄存器落点】这一段把 disbuffer 搬进 SSD1306 的 GDDRAM 
 位置 
 值 
 作用 
 
 0xB0 + y 
 页地址0～7 
 逐页选择GDDRAM 页 
 
 0x00 / 0x10 
 列地址低4 位 / 高 4 位 
 列指针归零 
 
 控制字节0x80 / 0x40 
 命令/ 数据 
 区分后续字节的解释方式 
 
 disbuffer[x][y] 
 128 字节 × 8 页 
 帧缓冲搬到控制器显存 
 
 【换成 HAL 库怎么写】把逐字节发送换成 HAL_I2C_Mem_Write 或整块发送 
 /* 页地址方式：每页一次事务 */
static void oled_display_hal(void)
{
 uint8_t data[129];
 for (uint8_t page = 0; page < 8; page++) {
 uint8_t cmd[2] = {0x80, 0xB0 | page};
 HAL_I2C_Master_Transmit(&hi2c1, 0x78, cmd, 2, 100);
 uint8_t c[2] = {0x80, 0x00};
 HAL_I2C_Master_Transmit(&hi2c1, 0x78, c, 2, 100);
 c[1] = 0x10;
 HAL_I2C_Master_Transmit(&hi2c1, 0x78, c, 2, 100);
 data[0] = 0x40;
 memcpy(&data[1], &disbuffer[0][page], 128);
 HAL_I2C_Master_Transmit(&hi2c1, 0x78, data, 129, 100);
 }
} 
 合并成一页一次事务后，I2C 开销比库里的逐字节 writed() 小得多；命令字节 0xB0|page、0x00、0x10 与数据前缀 0x40 都保持一致，面板看到的内容不变。 

##### 二、缓冲与文字 
 （对应表23-4 第 5～10 行，本组 5 块） 
 【调用链速览】图形块 → 生成的 C++ → TWEN_GFX 的 set_* 与 Print::print / draw_hanzi_xx → show_char() → SSD1306::draw_point() → disbuffer。这一组的函数只准备颜色、字号和光标，真正写像素的动作都落在 draw_point()。 

###### 5、设置打印亮灭与背景 
 【积木】 
 
 【图形块生成的源码】 
 oled.set_text_color(1, 0); /* 前景点亮，背景熄灭 */
oled.set_bg_mode(1); /* 叠加模式，只写笔画 */ 
 【函数说明】 
 set_text_color() 与 set_bg_mode() 只给 TWEN_GFX 的成员 textcolor、textbgcolor、_bg_mode 赋值，不碰帧缓冲也不发 I2C。后续 print()、汉字与几何绘制按这些值决定写入内容；两个方法都没有返回值。
 • c、bg：前景与背景写入值。单色屏 c=1 点亮、0 熄灭；叠加模式下背景位不写入。
 • mode：1 为叠加模式，只写字形笔画、保留底下内容；0 则按 textbgcolor 覆盖背景。 
 【天问库源码】myLib/twen_gfx.h 
 void set_text_color(uint16_t c, uint16_t bg) //设置文本字体颜色与自定义背景颜色
 {
 textcolor = c;
 textbgcolor = bg;
 }

 void set_bg_mode(uint8_t mode){_bg_mode = mode;} 
 void set_text_color(uint16_t c, uint16_t bg) //设置文本字体颜色与自定义背景颜色 { textcolor = c; textbgcolor = bg; } void set_bg_mode(uint8_t mode){_bg_mode = mode;} 
 【代码怎么走通】 
 ① 两个函数都只给成员赋值：textcolor、textbgcolor 和 _bg_mode，不碰 disbuffer，也不发 I2C。 
 ② 单色屏里 textcolor 就是“点亮值”：传 1 写 1，传 0 写 0。彩屏里它是 RGB565 颜色，同一套接口在不同屏上含义不同。 
 ③ _bg_mode=1 表示叠加：show_char() 只把字形笔画对应的位写进去，背景位保持原样。本章范例在 begin() 之后立刻设它，正是为了避免文字把先前画的内容整块抹掉。 
 【注意点】 
 1、set_text_color(1,0) 与 set_bg_mode(1) 要成对用。只设颜色不改背景模式，字形周围的背景会按 textbgcolor 覆盖，容易把相邻内容擦掉。 
 2、反白显示不必逐点取反缓冲。临时发一条 0xA7 命令把整屏反色，看完再发 0xA6 还原，比重画一帧快得多。writec() 是库内部私有函数，仅 C/C++ 代码可用，图形化积木无法直接调用；用户工程也不建议直接调用，库版本升级后命令封装和接口可能变化。 
 oled.writec(0xA7); // 开启全局反色
oled.writec(0xA6); // 关闭全局反色 
 【寄存器落点】无，只改 TWEN_GFX 的成员 
 位置 
 值 
 作用 
 
 textcolor 
 1 或 0 
 字形笔画的写入值 
 
 textbgcolor 
 0 
 字形背景值，叠加模式下不用 
 
 _bg_mode 
 1 
 叠加模式，只写笔画 
 
 【换成 HAL 库怎么写】与 HAL 无关，照抄即可 
 这两个方法是纯应用层状态，HAL 项目原样保留。唯一要注意的是初始化顺序：begin() 末尾已经设过 set_bg_mode(1)，应用里再设一次是冗余但无害。 

###### 6、设置字号与自动换行 
 【积木】 
 
 【图形块生成的源码】 
 oled.set_text_size(12);
oled.set_text_wrap(false); /* 超出右边界不折行 */ 
 
 【函数说明】 
 set_text_size() 同时设定字符横向推进量与纵向占用行数，set_text_wrap() 决定打印到右边界后是否折行。两个值只在后续 print() 时生效，对已经写进缓冲的内容没有影响，均无返回值。
 • s：字号（点阵行数）。set_text_size(12) 得 textsize_x=6、textsize_y=12；汉字字号由函数名决定，不受它影响。
 • w：true 表示超出右边界自动换行；false 停在右侧，避免大字号折行覆盖已有内容。 
 【天问库源码】myLib/twen_gfx.h 
 void set_text_size(uint8_t s) //设置文本字体大小
 {
 textsize_x = s/2;
 textsize_y = s;
 }

 void set_text_wrap(bool w) { wrap = w; } 
 void set_text_size(uint8_t s) //设置文本字体大小 { textsize_x = s/2; textsize_y = s; } void set_text_wrap(bool w) { wrap = w; } 
 【代码怎么走通】 
 ① set_text_size(12) 把 textsize_y 设为 12、textsize_x 设为 6。show_char() 按这两个值决定字符占多少行、每次推进多少列。 
 ② set_text_wrap(false) 把 wrap 置 false。打印到 x=127 后不再折回下一行，而是停在最右侧，避免大字号被挤到下一行覆盖已有内容。 
 ③ 这两个值只在后续 print() 时生效，对已经写进缓冲的内容没有影响。改字号前应先把光标移到新位置。 
 【注意点】 
 1、字号只管普通字符。汉字走 draw_hanzi_12/16/24/32，字模尺寸由函数名决定，set_text_size() 对它们无效。 
 2、大字号要预留行高。24 号字占 24 行，放在 y=48 会画到 71，超出 64 行的部分不显示。本章范例把 24 号字放在 y=36，正好落在屏内。 
 【寄存器落点】无，只改 TWEN_GFX 的成员 
 位置 
 值 
 作用 
 
 textsize_x 
 s / 2 
 字符横向推进量 
 
 textsize_y 
 s 
 字符占用的行数 
 
 wrap 
 false 
 关闭自动换行 
 
 【换成 HAL 库怎么写】照抄，HAL 不参与字形排版 
 字号与换行是纯软件状态，HAL 项目不需要任何改动。若改用裸机字库自行绘制，仍然要自己维护这两个量。 

###### 7、设置光标 
 【积木】 
 
 【图形块生成的源码】 
 oled.set_cursor(0, 0); /* 左上角 */ 
 【函数说明】 
 把 x、y 存入 cursor_x/cursor_y 作为下一次打印或汉字的起点，不检查越界、不画任何像素；写完字符后光标按字宽自动推进。get_cursor_x()/get_cursor_y() 可读回当前值。
 • x、y：像素坐标，128×64 屏取 0～127、0～63；函数不检查负数，调用方自行保证。
 • get_cursor_x()、get_cursor_y()：返回 int16_t 的当前光标 x / y；set_cursor() 无返回值。 
 【天问库源码】myLib/twen_gfx.h 
 void set_cursor(int16_t x, int16_t y) //设置文本光标位置
 {
 cursor_x = x;
 cursor_y = y;
 }

 int16_t get_cursor_x(void) const {return cursor_x;} //获取光标的X轴位置

 int16_t get_cursor_y(void) const {return cursor_y;} //获取光标的X轴位置 
 【代码怎么走通】 
 ① 只把 x、y 存进 cursor_x、cursor_y，不检查是否越界，也不画任何像素。 
 ② 后续 print() 和 draw_hanzi_xx() 从这两个成员取起点，写完再按推进量更新它们。要重排某一行，就重新 set_cursor() 一次。 
 ③ 坐标是像素坐标，不是字符行号。128×64 屏的 x 用 0～127、y 用 0～63；get_cursor_x/y() 可以在运行时读回当前值。 
 【注意点】 
 1、光标不自动换行到下一行。连着 print 两段文字时，第二段从第一段结束的位置接着写，除非重新 set_cursor()。本章范例每行汉字前都重设一次光标。 
 2、排版时 y 尽量取 8 的整倍数。字模按页存放，y 落在 8 的倍数上就是整页拷贝；y=12 这类起点要跨页移位拼接，代码路径长且容易上下错行。 
 【寄存器落点】无，只改 TWEN_GFX 的成员 
 【换成 HAL 库怎么写】照抄，HAL 不参与光标管理 
 光标是内存里的两个整数，与通信方式无关。换成 HAL 后 set_cursor() 一行不用改。 

###### 8、打印英文 
 【积木】 
 
 【图形块生成的源码】 
 oled.set_cursor(0, 0);
oled.print("Twen"); 
 【函数说明】 
 print(const char[]) 把字符串逐字节交给 write(uint8_t)，由 TWEN_GFX 按 ASCII 字库取模、经 show_char() 和 draw_point() 写进帧缓冲，不自动刷新屏幕；中文不能走这条路径。
 • text：以 '\0' 结尾的 ASCII 字符串；中文请用 draw_hanzi_12/16/24/32()。
 • 返回值：size_t，实际写出的字节数；TWEN_GFX::write(uint8_t) 每字节固定返回 1，不代表画面已刷新。 
 【天问库源码】lib/Print.cpp、myLib/twen_gfx.h 
 size_t Print::print(const char str[])
{
 return write(str);
}

size_t Print::write(const uint8_t *buffer, size_t size)
{
 size_t n = 0;
 while (size--) {
 n += write(*buffer++);
 }
 return n;
}

/* myLib/twen_gfx.h：TWEN_GFX 重写的 write */

size_t TWEN_GFX::write(uint8_t c)
{
 if(c == '\n'){
 cursor_x = 0; //x坐标清零
 cursor_y += textsize_y; //y坐标增加一个字体长度
 }else if(c != '\r'){
 if (wrap && ((cursor_x + textsize_x) > _width)) //如果字体超过右边边框
 {
 cursor_x = 0; //x坐标清零
 cursor_y += textsize_y; //y坐标增加一个字体高度
 }
 show_char(cursor_x,cursor_y, c, textcolor, textbgcolor, textsize_y);
 cursor_x += textsize_x; //x坐标增加一个字体宽度
 }
 return 1;
} 
 【代码怎么走通】 
 ① print("Twen") 走 Print 基类，把字符串逐字节交给 write(uint8_t)，返回写出的字节数 size_t。 
 ② TWEN_GFX 重写了 write()，按 ASCII 字库和 textsize_x/y 算出每个字符的点阵，再调 show_char() 把字模写进缓冲。 
 ③ show_char() 按 textcolor、textbgcolor 与 _bg_mode 决定每一位写 1 还是写 0；本章设的是前景 1、叠加模式，所以只把笔画位置点亮。 
 ④ 每写完一个字符，cursor_x 按字宽推进；wrap 为 false 时到达右边界就停下。整个过程只改 disbuffer，屏幕要等 display() 才变。 
 【注意点】 
 1、print() 不会自动刷新屏幕。23.3.3 的范例只把三行汉字写进缓冲，最后调一次 display()，三行内容同时出现。 
 2、返回值是写出的字节数，不是“屏幕已更新”的状态。判断画面是否刷新，要看有没有调用 display()。 
 3、ASCII 字库只包含可打印字符。中文不能用 print() 输出，要走 draw_hanzi_xx() 或改用图片。 
 【寄存器落点】最终落到帧缓冲，不直接发 I2C 
 位置 
 值 
 作用 
 
 disbuffer[x][y/8] 
 按字模置位 
 字形笔画写入帧缓冲 
 
 cursor_x 
 按字宽推进 
 下一个字符的起点 
 
 I2C 总线 
 无事务 
 print() 阶段不发送 
 
 【换成 HAL 库怎么写】 打印流程与 HAL 无关 
     print() 到 draw_point() 这条链全在内存里跑，HAL 项目原样保留。若要换成自己的 ASCII 字库，只要重写 write(uint8_t) 里取模与写点的部分。 

###### 9、显示汉字 
 【积木】 
 
 【图形块生成的源码】 
 oled.set_cursor(0, 12);
oled.draw_hanzi_12(4, hz12);
oled.set_cursor(0, 24);
oled.draw_hanzi_16(4, hz16);
oled.set_cursor(0, 40);
oled.draw_hanzi_24(4, hz24); 
 【函数说明】 
 draw_hanzi_12/16/24/32() 从当前光标出发，按对应点阵从 hz 取模逐字节写入帧缓冲，写完按点阵边长推进光标。字模由图形化下载流水线生成，不必手工填；四个函数都无返回值。
 • lenth：要显示的汉字个数；范例传 4，对应“天文五幺”四个字。
 • hz：字模数组指针；12/16/24/32 号每字分别占 24/32/72/128 字节。32 号按列优先解析，取模参数与前三号不同。
 【天问库源码】 myLib/twen_gfx.h 
 void TWEN_GFX::draw_hanzi_12(uint8_t lenth, const uint8_t *hz)
{
 uint8_t zz,i,j;
 int16_t zs;
 if(cursor_x < 0)
 {
 zs = (0-cursor_x) / 12;
 for(zz = zs; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 12) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 12;
 }
 for(i = 0;i < 12;i++)
 {
 for(j = 0;j < 12;j++)
 {
 if((cursor_x + j -12) > _width)return;
 if((cursor_y + i -12) > _height)return;
 if (!((cursor_x + j) < 0)){
 if(!_bg_mode) //无叠加
 {
 if(hz[zz*24 + i * 2 + j/8] & (0x80 >> (j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else{
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if(hz[zz*24 + i * 2 + j/8] & (0x80>>(j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 }
 cursor_x += 12;
 }
 }
 else
 {
 for(zz = 0; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 12) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 12;
 }
 for(i = 0;i < 12;i++)
 {
 for(j = 0;j < 12;j++)
 {
 if((cursor_x + j -12) > _width)return;
 if((cursor_y + i -12) > _height)return;
 if(!_bg_mode) //无叠加
 {
 if(hz[zz*24 + i * 2 + j/8] & (0x80 >> (j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else{
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if(hz[zz*24 + i * 2 + j/8] & (0x80>>(j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 cursor_x+=12;
 }
 }
}

void TWEN_GFX::draw_hanzi_16(uint8_t lenth, const uint8_t *hz)
{
 uint8_t zz,i,j;
 int16_t zs;
 if(cursor_x < 0)
 {
 zs = (0-cursor_x) / 16;
 for(zz = zs; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 16) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 16;
 }
 for(i = 0;i < 16;i++)
 {
 for(j = 0;j < 16;j++)
 {
 if((j + cursor_x - 16) > _width)return;
 if((cursor_y + i -16) > _height)return;
 if (!((cursor_x + j) < 0)){
 if(!_bg_mode) //无叠加
 {
 if(hz[zz*32+i * 2 + j/8] & (0x80 >> (j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else{
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if(hz[zz*32 + i * 2 + j/8] & (0x80>>(j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 }
 cursor_x += 16;
 }
 }
 else
 {
 for(zz = 0; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 16) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 16;
 }
 for(i = 0;i < 16;i++)
 {
 for(j = 0;j < 16;j++)
 {
 if((j + cursor_x -16) > _width)return;
 if((cursor_y + i -16) > _height)return;

 if(!_bg_mode) //无叠加
 {
 if(hz[zz*32+i * 2 + j/8] & (0x80 >> (j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else{
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if(hz[zz*32 + i * 2 + j/8] & (0x80>>(j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 cursor_x += 16;
 }
 }
}

void TWEN_GFX::draw_hanzi_24(uint8_t lenth, const uint8_t *hz)
{
 uint8_t zz,i,j;
 int16_t zs;
 if(cursor_x < 0)
 {
 zs = (0-cursor_x) / 24;
 for(zz = zs; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 24) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 24;
 }
 for(i = 0;i < 24;i++)
 {
 for(j = 0;j < 24;j++)
 {
 if((j + cursor_x -24) > _width)return;
 if((cursor_y + i -24) > _height)return;
 if (!((cursor_x + j) < 0))
 {
 if(!_bg_mode) //无叠加
 {
 if(hz[zz*72+i * 3 + j/8] & (0x80 >> (j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else {
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if(hz[zz*72 + i * 3 + j/8] & (0x80>>(j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 }
 cursor_x+=24;
 }
 }
 else
 {
 for(zz = 0; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 24) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 24;
 }
 for(i = 0;i < 24;i++)
 {
 for(j = 0;j < 24;j++)
 {
 if((j + cursor_x -24) > _width)return;
 if((cursor_y + i -24) > _height)return;

 if(!_bg_mode) //无叠加
 {
 if(hz[zz*72+i * 3 + j/8] & (0x80 >> (j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else{
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if(hz[zz*72 + i * 3 + j/8] & (0x80>>(j % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 cursor_x+=24;
 }
 }
}

void TWEN_GFX::draw_hanzi_32(uint8_t lenth, const uint8_t *hz)
{
 uint8_t zz,i,j;
 int16_t zs;
 if(cursor_x < 0)
 {
 zs = (0-cursor_x) / 32;
 for(zz = zs; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 32) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 32;
 }
 for(i = 0;i < 32;i++)
 {
 for(j = 0;j < 32;j++)
 {
 if((j + cursor_x -34) > _width)return;
 if((cursor_y + i -34) > _height)return;
 if (!((cursor_x + j) < 0)){
 if(!_bg_mode) //无叠加
 {
 if (hz[zz * 128 + j * 4 + i/ 8] & (0x80 >> (i % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else{
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if (hz[zz * 128 + j * 4 + i/ 8] & (0x80 >> (i % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 }
 cursor_x+=32;
 }
 }
 else
 {
 for(zz = 0; zz < lenth; zz++) //要显示的字体循环
 {
 if((wrap) && ((cursor_x + 32) > _width))
 {
 cursor_x = 0; //x坐标清零
 cursor_y += 32;
 }
 for(i = 0;i < 32;i++)
 {
 for(j = 0;j < 32;j++)
 {
 if((j + cursor_x -32) > _width)return;
 if((cursor_y + i -32) > _height)return;

 if(!_bg_mode) //无叠加
 {
 if (hz[zz * 128 + j * 4 + i/ 8] & (0x80 >> (i % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 else{
 draw_point(cursor_x + j,cursor_y + i,textbgcolor);
 }
 }
 else
 {
 if (hz[zz * 128 + j * 4 + i/ 8] & (0x80 >> (i % 8))){
 draw_point(cursor_x + j,cursor_y + i,textcolor);
 }
 }
 }
 }
 cursor_x+=32;
 }
 }
} 
 【代码怎么走通】 
 ① 函数名里的数字是点阵边长，不是字号参数。12 号走 12×12 字库，源码按 zz*24 取模，每个字 24 字节（12 行 × 每行 2 字节）；24 号走 24×24 字库，每个字 72 字节。 
 ② 第一个参数 lenth 是要显示的字数，第二个参数是字模数组指针。本章 main.cpp 里三行汉字都传 4，对应“天文五幺”四个字——数组名里的 cceccec4cee5e7db 正是这四个字的内码。 
 ③ 取当前光标作为起点，按字模逐字节置位或清位，最终落到 SSD1306::draw_point()。字模数组由图形化下载流水线自动生成，不必手工填。 
 ④ 两套坐标是两种来源，不是谁写错。表23-4 积木直接生成的写法是 (0,12)/(0,24)/(0,40)，左对齐、逐行下移；本章 main.cpp 下载后按居中排布改过：12 号每行 4×12=48 像素，x=(128−48)/2=40；16 号 4×16=64，x=32；24 号 4×24=96，x=16；y 依次为 0/16/36，整体上移让三行落在屏内。页数也能对上：12 号 y=12 跨页 1、2 两带；24 号 y=36 的字占 y=36～59，跨页 4、5、6、7 四个页带，见 23.1.10 的跨页移位。 
 【注意点】 
 1、字库里没有的字显示成空白或方框。换字库、改用图片，或把文字改成英文数字，不要指望 draw_hanzi_xx() 自动造字。 
 2、中英文不能共用一个推进量。英文按 ASCII 字宽推进，汉字按所选点阵边长推进；同一行混排时要自己算 x。 
 3、字模格式要和取模工具对齐：阳码还是阴码、按行还是按列、高位在前还是低位在前。三项有一项不符，轻则左右镜像、上下颠倒，重则黑白全反。本章范例使用的 12/16/24 号汉字函数按阳码、横向取模、高位在前解析字模，可直接照此配置取模软件；32 号函数索引方式不同，单独使用时按源码另行核对。实训优先选用 12/16/24 号汉字接口；32 号字模按列优先解析，取模参数特殊，初学者不建议直接使用。 
 【寄存器落点】 写 MCU 帧缓冲，不直接发 I2C 
 位置 
 值 
 作用 
 
 disbuffer[x][y/8] 
 按字模置位 
 汉字点阵写入帧缓冲 
 
 cursor_x 
 按点阵边长推进 
 下一个字的起点 
 
 字模数组 
 24/32/72/128 B/字 
 12 号按每行 2 字节对齐，实际取 24 B 
 
 【换成 HAL 库怎么写】 HAL 不参与取模，流程照抄 
     汉字显示只涉及内存里的点阵拷贝，HAL 项目原样保留。取模仍由图形化流水线生成，或按库约定用取模工具导出。 

#### 三、几何绘制 
 （对应表23-4 第 11～17 行，本组 3 块） 
 【调用链速览】图形块 → 生成的 C++ → TWEN_GFX 的几何函数 → draw_point() → SSD1306::draw_point() → disbuffer[x][y/8] 的按位置位。六个几何积木共用一个落点，画点函数是整组的地基。 

##### 10、画点 
 【积木】 
 
 【图形块生成的源码】 
 oled.draw_point(10, 20, 1); /* 亮点 */ 
 【函数说明】 
 全库写点的唯一入口。先用 y/8 得到页号、y%8 得到页内位，再对 disbuffer[x][y/8] 的目标位按位置 1 或清 0；只改一个字节，不碰 I2C，调用方需自己调 display() 刷新。无返回值。 
 • x、y：像素坐标，128×64 的上界是 127、63；源码只判上界不判负数，负值会形成负下标写越界。 
 • dian：非 0 点亮（按位置 1），0 熄灭（按位清 0）；只动目标位，同列其余 7 行不受影响。
 【天问库源码】 myLib/APM32F1xx_SSD1306.h 
 void SSD1306::draw_point(int16_t x, int16_t y,uint16_t dian)
{
 if ((x > (_w-1)) || (y > (_h-1))) {
 return;
 }
 else
 {
 if (dian) {
 disbuffer[x][y / 8] |= (1 << (y % 8));
 }
 else {
 disbuffer[x][y / 8] &= ~(1 << (y % 8));
 }
 }
} 
 【代码怎么走通】 
 ① 先判越界：x 大于 _w-1 或 y 大于 _h-1 就直接返回。128×64 时上限是 127 和 63。 
 ② y/8 得到页号，y%8 得到页内位。draw_point(10,20,1) 的页号是 2、页内位是 4，对应下标 disbuffer[10][2] 的 bit4。 
 ③ 点亮用按位置 1：disbuffer[x][y/8] |= (1 << (y%8))；熄灭用按位清 0：&= ~(1 << (y%8))。只动目标位，同列其余 7 行不受影响。 
 ④ 这里只改一个字节，不碰 I2C。所有几何函数和 show_picture() 最终都调用它，因此这一处就是整库写点的唯一入口。 
 【注意点】 
 1、判越界只查了上界，没查负数。传 x=-1 或 y=-1 会按有符号数算出负下标，写越界到 disbuffer 前面的内存，可能随机破坏全局变量或栈内容，造成偶现死机，很难调试。调用方要自己保证坐标非负，或从 0 开始循环。 
 2、清一个点不能把整字节写 0。一页 8 行共用一个字节，整字节清零会连带清掉同一列另外 7 个点。 
 3、画完不调 display() 屏幕不变。这一个字节只是进了 disbuffer，还没进 GDDRAM。 
 【寄存器落点】 帧缓冲的一个位 
 位置 
 值 
 作用 
 
 disbuffer[x][y/8] 

 = 或 &= ~ 
 
 页号 
 y / 8 
 0～7 
 
 页内位 
 y % 8 
 bit0 对应页顶行，bit7 对应页底行 
 
 【换成 HAL 库怎么写】 画点与 HAL 无关，照抄保留 
     按位置位是纯内存操作，HAL 项目一字不改。若自己重写底层，注意保留“只动目标位”的写法。 

##### 11、显示图片 
 【积木】 
 
 【图形块生成的源码】 
 oled.show_picture(0, 0, 128, 64, buf);
oled.display(); 
 【函数说明】 
 按“每 8 个横向像素 1 字节、高位先出”的格式从 buf 取模，逐像素调用 draw_point() 写进帧缓冲；右侧与下侧超出屏幕的部分会裁掉，多行时跳过被裁字节以免错行。函数不调 display()，无返回值。 
 • x0、y0：图片左上角像素坐标；uint8_t 类型，只能传 0～255，超出会数值截断。 
 • w、h：图片宽高像素；每行按 (w+7)/8 字节读取，超出屏幕右、下边界的部分自动裁剪。 
 • buf：单色位图数组指针，bit7 先出；取模选低位在前会左右镜像，选阴码会黑白全反。
 【天问库源码】 myLib/APM32F1xx_SSD1306.h 
 void SSD1306::show_picture(uint8_t x0, uint8_t y0, uint8_t w, uint8_t h, uint8_t* buf)
{
 uint16_t m = 0;
 uint8_t j,i,k;
 uint8_t x1;
 uint8_t x2;
 uint8_t temp;

 uint8_t remainder_x;
 uint8_t remainder_y;

 x2 = ((w%8) ? (w/8+1):(w/8));//总用占用字节
 remainder_x = (_w - x0) < w ? (w + x0 - _w ): 0;
 w -= remainder_x;
 remainder_y = (_h - y0) < h ? (h + y0 - _h): 0;
 h -= remainder_y;
 x1 = ((w%8) ? (w/8+1):(w/8));//占用字节

 for(i=0;i<h;i++)
 {
 for(j=0;j<x1;j++)
 {
 temp = buf[m++];
 for(k=0;k<8;k++)
 {
 if(j*8+k == w)
 break;
 if(temp & 0x80)
 {
 draw_point(x0+j*8+k, y0+i, 1);
 }
 else
 {
 draw_point(x0+j*8+k, y0+i, 0);
 }
 temp <<= 1;
 }
 }
 m += (x2 - x1);
 }

} 
 【代码怎么走通】 
 ① 先算图片在缓冲里每行占多少字节：w 不是 8 的倍数时向上取整。128 像素宽就是 16 字节一行。 
 ② 再算右边界和下边界超出多少，把 w、h 裁到屏内。x2 是原图每行占用的字节数，x1 是裁掉右边后实际要读的字节数。每行结束执行 m += (x2 - x1)，跳过右侧被裁掉的字节，因此右边界裁剪不会错行。 
 ③ 双层循环按行取字节，每个字节从 bit7 开始依次判断，temp <<= 1 让高位先出。某一位为 1 就把对应坐标画亮，为 0 就画灭。 
 ④ 每个像素都走 draw_point()，所以最终仍然落在 disbuffer 的按位置位上。函数不调 display()，画面要自己刷新。 
 【注意点】 
 1、数据格式是“每 8 个横向像素 1 字节、高位在前”。取模时若选成低位在前，画面会左右镜像；选成阴码，画面黑白全反。 
 2、使用 y0≠0 的图片粘贴功能，务必确认库为较新版本；旧版库存在 Y 坐标偏移 bug。本章源码已经按 y0+i 计算纵坐标，右侧裁剪也有 m += (x2 - x1) 跳行处理；若自己改写底层，这两处都要保留。另外，show_picture() 的 x0、y0、w、h 均为 uint8_t，入参不可大于 255；超过范围会发生数值截断。 
 【寄存器落点】 逐像素写帧缓冲 
 位置 
 值 
 作用 
 
 buf[m] 
 按bit7→bit0 读 
 单色位图数据，高位在前 
 
 disbuffer[x][y/8] 
 经draw_point 置位 
 每个像素写入缓冲 
 
 x2 / x1 
 原行字节/ 实用字节 
 右侧裁剪统计；源码顺序读buf，未跳行 
 
 【换成 HAL 库怎么写】 取图与写点不变，刷新交给 HAL_I2C 
     show_picture() 到 draw_point() 这条链不依赖通信方式，HAL 项目原样保留。只有最后的 display() 需要按第 4 块改成 HAL_I2C_Master_Transmit。 

##### 12、画线、矩形、圆、三角形与圆角矩形 
 【积木】 

 【图形块生成的源码】 
 oled.draw_line(0, 0, 127, 63, 1);
oled.draw_rectangle(10, 10, 50, 30, 1);
oled.fill_rectangle(60, 10, 100, 30, 1);
oled.draw_circle(64, 32, 20, 1);
oled.fill_circle(20, 48, 8, 1);
oled.draw_triangle(10, 50, 40, 50, 25, 35, 1);
oled.draw_round_rect(5, 5, 60, 25, 6, 1); 
 【函数说明】 
 画线、矩形、圆、三角形与圆角矩形等几何函数都在 TWEN_GFX 基类里，先按各自算法算出要写的坐标，再统一调用 draw_point() 写进帧缓冲；单色屏上 color 就是 1（亮）或 0（灭），不是 RGB565。所有函数只改内存，需要 display() 才能看到结果。
 • x0、y0、x1、y1：起点与终点或矩形两角。draw_line()、draw_rectangle() 用 uint16_t，传负数会绕成接近 65535 的大正数；fill_rectangle() 等新接口用 int16_t，负值会原样传入，越界风险不同。
 • r / radius：圆半径或圆角半径。圆心 (64,32)、半径 20 的右边界是 84，仍在 128×64 屏内；圆心 (120,60) 配半径 20 会越界，超出的点被 draw_point() 丢掉，图形缺一块。
 • color：单色屏写入值，1 点亮、0 熄灭。
 【天问库源码】 myLib/twen_gfx.h 
 void TWEN_GFX::draw_line(uint16_t x0, uint16_t y0, uint16_t x1, uint16_t y1, uint16_t color)
{
 int16_t steep = abs(y1 - y0) > abs(x1 - x0);
 if (steep) {
 _swap_int16_t(x0, y0);
 _swap_int16_t(x1, y1);
 }

 if (x0 > x1) {
 _swap_int16_t(x0, x1);
 _swap_int16_t(y0, y1);
 }

 int16_t dx, dy;
 dx = x1 - x0;
 dy = abs(y1 - y0);

 int16_t err = dx / 2;
 int16_t ystep;

 if (y0 < y1) {
 ystep = 1;
 } else {
 ystep = -1;
 }

 for (; x0 <= x1; x0++) {
 if (steep) {
 draw_point(y0, x0, color);
 } else {
 draw_point(x0, y0, color);
 }
 err -= dy;
 if (err < 0) {
 y0 += ystep;
 err += dx;
 }
 }
}

void TWEN_GFX::draw_rectangle(uint16_t x0, uint16_t y0, uint16_t x1, uint16_t y1, uint16_t color)
{
 draw_line(x0, y0, x1, y0,color);
 draw_line(x0, y0, x0, y1,color);
 draw_line(x0, y1, x1, y1,color);
 draw_line(x1, y0, x1, y1,color);
}

void TWEN_GFX::fill_rectangle(int16_t x0, int16_t y0, int16_t x1, int16_t y1, int16_t color)
{
 for (int16_t i = x0; i < x1; i++) {
 draw_Vline(i, y0, abs(y1 - y0), color); //画垂直线
 }
}

void TWEN_GFX::draw_circle_helper(int16_t x0, int16_t y0, int16_t r,uint8_t cornername, uint16_t color)
{
 int16_t f = 1 - r;
 int16_t ddF_x = 1;
 int16_t ddF_y = -2 * r;
 int16_t x = 0;
 int16_t y = r;

 while (x < y) {
 if (f >= 0) {
 y--;
 ddF_y += 2;
 f += ddF_y;
 }
 x++;
 ddF_x += 2;
 f += ddF_x;
 if (cornername & 0x4) {
 draw_point(x0 + x, y0 + y, color);
 draw_point(x0 + y, y0 + x, color);
 }
 if (cornername & 0x2) {
 draw_point(x0 + x, y0 - y, color);
 draw_point(x0 + y, y0 - x, color);
 }
 if (cornername & 0x8) {
 draw_point(x0 - y, y0 + x, color);
 draw_point(x0 - x, y0 + y, color);
 }
 if (cornername & 0x1) {
 draw_point(x0 - y, y0 - x, color);
 draw_point(x0 - x, y0 - y, color);
 }
 }
}

void TWEN_GFX::draw_circle(int16_t x0, int16_t y0, int16_t r,uint16_t color)
{
 int16_t f = 1 - r;
 int16_t ddF_x = 1;
 int16_t ddF_y = -2 * r;
 int16_t x = 0;
 int16_t y = r;

 draw_point(x0, y0 + r, color);
 draw_point(x0, y0 - r, color);
 draw_point(x0 + r, y0, color);
 draw_point(x0 - r, y0, color);

 while (x < y) {
 if (f >= 0)
 {
 y--;
 ddF_y += 2;
 f += ddF_y;
 }
 x++;
 ddF_x += 2;
 f += ddF_x;

 draw_point(x0 + x, y0 + y, color);
 draw_point(x0 - x, y0 + y, color);
 draw_point(x0 + x, y0 - y, color);
 draw_point(x0 - x, y0 - y, color);
 draw_point(x0 + y, y0 + x, color);
 draw_point(x0 - y, y0 + x, color);
 draw_point(x0 + y, y0 - x, color);
 draw_point(x0 - y, y0 - x, color);
 }
}

void TWEN_GFX::fill_circle_helper(int16_t x0, int16_t y0, int16_t r,uint8_t corners, int16_t delta,uint16_t color)
{
 int16_t f = 1 - r;
 int16_t ddF_x = 1;
 int16_t ddF_y = -2 * r;
 int16_t x = 0;
 int16_t y = r;
 int16_t px = x;
 int16_t py = y;

 delta++; // Avoid some +1's in the loop

 while (x < y) {
 if (f >= 0) {
 y--;
 ddF_y += 2;
 f += ddF_y;
 }
 x++;
 ddF_x += 2;
 f += ddF_x;
 if (x < (y + 1)) {
 if (corners & 1)
 draw_Vline(x0 + x, y0 - y, 2 * y + delta, color);
 if (corners & 2)
 draw_Vline(x0 - x, y0 - y, 2 * y + delta, color);
 }
 if (y != py) {
 if (corners & 1)
 draw_Vline(x0 + py, y0 - px, 2 * px + delta, color);
 if (corners & 2)
 draw_Vline(x0 - py, y0 - px, 2 * px + delta, color);
 py = y;
 }
 px = x;
 }
}

void TWEN_GFX::fill_circle(int16_t x0, int16_t y0, int16_t r,uint16_t color)
{
 draw_Vline(x0, y0 - r, 2 * r + 1, color);
 fill_circle_helper(x0, y0, r, 3, 0, color);
}

void TWEN_GFX::draw_round_rect(int16_t x0, int16_t y0, int16_t x1, int16_t y1,int16_t radius, uint16_t color)
{
 int16_t w = abs(x1-x0);
 int16_t h = abs(y1-y0);
 int16_t max_radius = ((w < h) ? w : h) / 2; // 1/2 minor axis
 if (radius > max_radius)
 radius = max_radius;
 // smarter version
 draw_Hline(x0 + radius, y0, w - 2 * radius, color); // Top
 draw_Hline(x0 + radius, y0 + h - 1, w - 2 * radius, color); // Bottom
 draw_Vline(x0, y0 + radius, h - 2 * radius, color); // Left
 draw_Vline(x0 + w - 1, y0 + radius, h - 2 * radius, color); // Right
 // draw four corners
 draw_circle_helper(x0 + radius, y0 + radius, radius, 1, color);
 draw_circle_helper(x0 + w - radius - 1, y0 + radius, radius, 2, color);
 draw_circle_helper(x0 + w - radius - 1, y0 + h - radius - 1, radius, 4, color);
 draw_circle_helper(x0 + radius, y0 + h - radius - 1, radius, 8, color);
}

void TWEN_GFX::fill_round_rect(int16_t x0, int16_t y0, int16_t x1, int16_t y1,int16_t radius, uint16_t color)
{
 int16_t w = abs(x1-x0);
 int16_t h = abs(y1-y0);
 int16_t max_radius = ((w < h) ? w : h) / 2; // 1/2 minor axis
 if (radius > max_radius)
 radius = max_radius;
 // smarter version
 fill_rectangle(x0 + radius, y0, x1 - radius, y1, color);

 // draw four corners
 fill_circle_helper(x0 + w - radius - 1, y0 + radius, radius, 1, h - 2 * radius - 1, color);
 fill_circle_helper(x0 + radius, y0 + radius, radius, 2, h - 2 * radius - 1, color);
}

void TWEN_GFX::draw_triangle(int16_t x0, int16_t y0, int16_t x1, int16_t y1,int16_t x2, int16_t y2, uint16_t color)
{
 draw_line(x0, y0, x1, y1, color);
 draw_line(x1, y1, x2, y2, color);
 draw_line(x2, y2, x0, y0, color);
} 
 【代码怎么走通】 
 ① 这些函数都在 TWEN_GFX 基类里，参数里的 color 在单色屏上就是 1（亮）或 0（灭），不是 RGB565。 
 ② draw_line() 用 Bresenham 决定该点亮哪些坐标，每算出一个点直接调 draw_point()；draw_Vline()/draw_Hline() 是反过来调用 draw_line() 的便捷封装，fill_rectangle() 再按行调用水平线填充，比逐点调用快。 
 ③ draw_circle()/fill_circle() 用中点画圆法算八对称点，再交给 draw_point()；圆角矩形由 draw_circle_helper() 和四角直线段拼成。 
 ④ 三角形三个顶点按边拆成线段，填充版再按扫描线补内部。所有路径最终都归到 draw_point()，所以只改 disbuffer，要 display() 才可见。 
 【注意点】 
 1、draw_line() 与 draw_rectangle() 的坐标是 uint16_t，负坐标会绕成大正数；fill_rectangle() 等新函数是 int16_t，负值会传进来。同一套绘图接口参数类型不统一，复制粘贴坐标时要注意正负边界风险，不要以为四类函数对负值的表现一致。传入负数给 uint16_t 形参时，负数会先转换成接近 65535 的巨大无符号数；后续若再传给 int16_t 形参的 draw_point()，常见编译环境下会表现为 -1，而 draw_point() 只查上界不查负数，最终可能形成负下标，引发数组越界、内存破坏和偶现死机。 
 2、半径和圆角半径要留边界。圆心 (64,32)、半径 20 时右边界 84、下边界 52，都在屏内；圆心 (120,60) 配半径 20 就越界，超出的点被 draw_point() 丢掉，图形缺一块。 
 3、几何绘制是“改缓冲”，不是“直接画屏”。一次画多条线再 display()，比每画一条就刷新快得多。 
 【寄存器落点】 所有几何函数都落到 disbuffer 
 位置 
 值 
 作用 
 
 draw_line / draw_circle 等 
 算出坐标 
 决定哪些点要写 
 
 draw_point() 
 按位置位 
 唯一写缓冲的入口 
 
 disbuffer[x][y/8] 
 |= 或 &= ~ 
 页内对应位被改写 
 
 【换成 HAL 库怎么写】 几何算法照抄，只有刷新换成 HAL_I2C 
     几何函数全在内存里算点和写位，与 HAL 无关，直接保留。换成 HAL 后仅在 display() 一处改发送方式，本章范例的绘图部分一行都不用动。 

### 23.3.3 一次完整调用的顺序 
     把上面 12 块串起来，本章工程的调用顺序是：先建对象并 begin()，再 clear(0) 加一次 display() 把上电随机内容清掉，然后设前景色、背景模式与换行，逐行 set_cursor() 后打印三行汉字，最后统一 display()。这一步在 23.2.2 的图形范例里对应初始化阶段的①～⑤，重复执行阶段为空。两组坐标写法差别较大，对照如下。 
 写法 
 12 号 (x,y) 
 16 号 (x,y) 
 24 号 (x,y) 
 
 23.2.2 图形块生成 
 (0,12) 
 (0,24) 
 (0,40) 
 
 本章main.cpp 
 (40,0) 
 (32,16) 
 (16,36) 
 
 【完整范例】 取自本章工程 OLED/apm32f103/main.cpp 
 #include "myLib/APM32F1xx_SSD1306.h"

#define OLED_SDA_PIN PG13
#define OLED_SCL_PIN PD3
#define OLED_I2C_ADDR 0x3c

SSD1306 oled(128, 64, (uint8_t)OLED_SDA_PIN, (uint8_t)OLED_SCL_PIN);

int main(void)
{
 APM32F103xx_init(); //工程底层初始化：系统时钟、基础外设初始化，不同工程函数名会变化
 oled.begin(OLED_I2C_ADDR); /* 300 ms 延时 + 128×64 序列 */

 oled.clear(0); /* 只清缓冲 */
 oled.display(); /* 立刻刷新一次，清掉上电随机画面 */

 oled.set_text_color(1, 0);
 oled.set_bg_mode(1);
 oled.set_text_wrap(false);

 oled.set_cursor(40, 0);
 oled.draw_hanzi_12(4, hz12_cceccec4cee5e7db);
 oled.set_cursor(32, 16);
 oled.draw_hanzi_16(4, hz16_cceccec4cee5e7db);
 oled.set_cursor(16, 36);
 oled.draw_hanzi_24(4, hz24_cceccec4cee5e7db);

 oled.display(); /* 画完统一刷新 */
 /* 注意：不要在 while(1) 中无条件反复调用 display()。静态画面只在缓冲变化后刷新即可；
 无条件刷新会增加 I2C 总线负载和功耗，长时间高亮静态内容还会加速 OLED 像素老化。 */
 while (1) { delay(1000); }
 return 0;
} 
     这里的三行字模数组由图形化下载流水线自动生成，签名与 draw_hanzi_12/16/24 的第二个参数匹配。屏幕刷新只在开头与结尾各做一次：第一次清掉上电随机内容，第二次把三行文字一次呈现。之后画面静止，主循环不再重复送同一帧——OLED 整屏刷新在 100 kHz 下要约 100 ms，反复送同样内容没有意义，还会加速像素老化。 

## 23.4 AI Coding生成C++代码 
     前面各节的程序由人逐行写出。本节改用另一种做法：把硬件条件和想要的结果写清楚，让工具生成 C++ 程序，再由人核对并下载验证。这一节仍以开发板上 128×64 的 SSD1306 为例，四针模块接在 OLED/CAMERA 座上，用软件 I2C 驱动，屏幕显示三行不同字号的“天问五幺”，生成后直接部署到板子。 
     换一种写代码的方式，人要做的工作并未减少，只是位置变了。原先花在记命令参数、算页地址和排光标上的时间，现在花在描述硬件和检查结果上。描述含糊，生成的代码就要靠猜；硬件条件给得准确，代码才有依据。下面按“准备—提问—回答反问—验证—现象辨析—小结”的顺序，把一次完整过程拆开说明。 

### 23.4.1 开始之前的确认 
     提问之前先把三件事定下来：主控型号、下载口、接线。这三件事属于硬件事实，工具无从得知，必须由人提供；提供错了，后面的代码一定对不上。 
     第一件是主控型号。本章范例按 APM32F103ZET6 生成代码，工程配置里的芯片型号应与之对应。天问 Block 打开工程时会带入自己的芯片设置，如果当前停在 tw32f003 之类的工程上，先切到 APM32F103 对应的主板再提问。工具界面通常有提示：生成的代码默认为当前选择的芯片服务。芯片没切对，无论提问写得多详细，得到的都是另一套芯片的代码。判断方法很简单：看代码开头的头文件是 APM32F103xx.h 还是 TWEN32F0xx.h。 
     第二件是下载口。开发板下沿并排两个 Micro-USB 口，靠右那个标着 USB-TTL，板内经 CH340K 接到 USART1，并带 BOOT0 与 RESET 的自动下载电路，程序下载和串口监视都走这个口。靠左的 USB-SLAVE 直接接 PA11、PA12，是给芯片做 USB 设备用的，下载器不认它。右上方那个大的 USB Type-A 是 HOST 口，也不要用来下载。用数据线把 USB-TTL 接到电脑，设备管理器里出现 USB-SERIAL CH340（COMx）才算接好。 
     第三件是接线。本章的 OLED 是四针 I2C 模块，正面丝印从左到右为 GND、VCC、SCL、SDA；板上 OLED/CAMERA 座是 2×9 排针，实际用到四孔，接线关系见图23-11（必须用杜邦线，4 针模块插不进 18 针座）。 

 图23-11 四针OLED模块与OLED/CAMERA座的接线 
     各针脚的对应是：模块 GND 接座子标注 GND 的孔，VCC 接 V3.3，SCL 接 PD3，SDA 接 PG13。注意 SCL 与 SDA 在座子上不是相邻的同一列，接线时按图上标的网络名找孔，不要按模块的排列顺序去猜。板上 R57、R58 已经把 PD3、PG13 上拉到 3.3 V，I2C 总线所需的上拉电阻在硬件上已经具备，不必再在模块与板子之间另加电阻。模块背面的丝印如果写的是 0x7A，那是把 7 位地址左移一位后的写法，与本章的 0x3C 是同一个设备，这一点在 23.1.1 已经说明。 
 表23-6 提问前需要确认的硬件事实 
 项目 
 本章取值 
 如何核对 
 
 主控 
 APM32F103ZET6 
 工程芯片型号、代码头文件APM32F103xx.h 
 
 下载口 
 USB-TTL（板下沿靠右） 
 设备管理器出现CH340 串口 
 
 模块类型 
 四针I2C SSD1306 
 丝印GND VCC SCL SDA，不是四线 SPI 
 
 SCL / SDA 
 PD3 / PG13 
 板上OLED/CAMERA 座的 OV_SCL、OV_SDA 
 
 上拉电阻 
 已有，R57、R58 4.7 kΩ 
 板上座子旁的贴片电阻，不必外接 
 
 屏幕参数 
 128×64，地址 0x3C 
 模块背面丝印或说明书 
 
     表23-6 中“模块类型”一项容易被忽略。四针的 OLED 一般走 I2C，六针或七针的才可能是 SPI；把 I2C 模块当成 SPI 回答，工具会生成 CS、DC、RES 一整套引脚的程序，与眼前的四根线对不上。接线时看清丝印即可，不必靠猜。 

### 23.4.2 把需求说完整 
     硬件条件确认以后，才写第一句提问。图23-12 是一次实际使用的提问，它把主控、屏幕、显示内容、字号要求和交付方式写在一段话里。 
 
 图23-12 首次提问原文 
     这段话不长，但包含了五类信息，见表23-7。少任何一类，工具都要替人做决定。例如不写屏幕型号，生成的代码可能按别的驱动 IC 写；不写“不同大小”，得到的是同一字号重复几行；不写“部署到板子”，拿到的就只是一段需要自己下载的代码。 
 表23-7 一次提问应包含的五类信息 
 信息类型 
 本例中的写法 
 省略后的后果 
 
 主控型号 
 APM32F103ZET6 
 生成别的芯片的代码 
 
 屏幕与接口 
 四线OLED，128×64 SSD1306 
 驱动IC 或接口方式靠猜 
 
 显示内容 
 几行“天问五幺” 
 屏上显示默认测试图案 
 
 排版要求 
 不同大小 
 三行同字号，看不出字号差别 
 
 交付方式 
 部署到板子 
 只给代码，还要手动下载 
 
     这里有一点和 23.2.2 的图形范例不同。范例里的文字是“天问五幺”，提问里要显示的是“天问五幺”，两个字串并不一样。字库里收了哪个字，屏上才会出哪个字；提问写错字，工具照写，字库没有的字显示为空白或方框。想让屏上与提问一致，就把要显示的文字逐字写进提问，不要只说“显示几个字”。 

### 23.4.3 回答工具的反问 
     工具读完需求后没有立刻写程序，而是先问了三个问题。这种反问是必要的：它把会影响代码的分歧点挑出来，让人来定。三个反问依次对应引脚、分辨率和设备地址，回答时用选项加少量文字即可。 
 
 图23-13 SDA 与 SCL 引脚的反问 
     第一个问题问 OLED 的 SDA、SCL 接在板子的哪两个引脚上。给出的选项有三项：默认推荐 SDA=PB7、SCL=PB6，标着“软件 I2C”；第二项是自己指定引脚；第三项是模块实际为四线 SPI。默认项不能直接选。PB6、PB7 是器件 I2C1 的默认脚，教材范例和库函数示例都用这一对，但那是在引脚直连的情况下；本章的模块插在 OLED/CAMERA 座上，座子引出的是 PG13 与 PD3，两组引脚并不是一回事。选了默认项，工具会把软件 I2C 的两个 GPIO 定义成 PB7、PB6，程序能编译、能下载，线上却没有波形，屏幕全黑。 
     因此选第二项，并在输入框里填“SDA=PG13，SCL=PD3”，写法与图23-13 一致。这里顺序不能颠倒：SDA 是数据线，对应 PG13；SCL 是时钟线，对应 PD3。填反以后屏幕同样不亮，而错处只在一个参数上，检查代码时很容易漏掉。选第三项也不对，四针模块已经确定是 I2C，工具追问 CS、DC、RES 只会把问题带偏。 
     还有一点要分清。选项里的默认说明写着“任意 GPIO 均可，最稳妥”，这句话针对的是软件 I2C 的实现方式：时序由 GPIO 翻转产生，引脚可以自由指定。它并不表示随便填哪两个脚都能点亮接在座子上的这块屏。真正的依据是硬件走线，也就是板子上把哪两个端口引到了 OLED/CAMERA 座。表23-6 的 SCL/SDA 一行就是这个问题的答案。 
 
 图23-14 屏幕分辨率的反问 
     第二个问题确认屏幕分辨率，选项为 128×64、128×32 和 72×40，第一项标着推荐。本章选 128×64。这三种屏都用 SSD1306 类控制器，但行数不同：64 行分 8 页，32 行只有 4 页，帧缓冲分别是 1024 字节和 512 字节。23.1.4 说过，display() 按页发送，页数写错时只显示上半屏或下半屏有内容。分辨率也不是越大越好，把 32 行屏当成 64 行驱动，多出来的 4 页写进控制器也无处显示。 
     判断手上模块是哪一个，通常看正面玻璃的有效显示区域和背面丝印。0.96 寸模块多为 128×64，0.91 寸多为 128×32。拿不准时按推荐选 128×64，下载后用 23.2.2 的范例核对：四行文字都在屏内，说明页数与缓冲匹配。 
 
 图23-15 I2C 地址的反问 
     第三个问题确认 OLED 的 I2C 地址，选项为 0x3C、0x3D 和“不确定，先按 0x3C 试”，第一项标着推荐。本章选 0x3C。SSD1306 的地址由 D/C# 引脚电平决定，接地为 0x3C，接高为 0x3D；市面上绝大多数模块把它接低，所以 0x3C 是常见取值。模块背面丝印若写着 0x3C 或 0x3D，按丝印填；若写的是 0x78 或 0x7A，那是 8 位写地址，除以 2 换回 7 位后再填。 
     地址与前面说的 8 位写法不是一回事。begin(0x3C) 里的参数是 7 位地址，工具内部左移一位加上读写位，总线上发出的是 0x78，与 23.1.2 的写事务完全一致。把 0x78 直接填进这一问，工具会再左移一次，总线上出现 0xF0，没有任何设备应答，屏幕就不会亮。这也是初学者最容易混淆的一处：看清参数是 7 位还是 8 位，再决定填什么。 
     如果一时查不到丝印，选第三项“不确定，先按 0x3C 试”也可以，工具会按 0x3C 生成程序。验证时屏幕不亮，再把地址改成 0x3D 重新下载一次即可，不必为一时查不到地址停下提问。 

### 23.4.4 下载与验证 
     回答完三个反问，工具生成程序并下载。程序把“天问五幺”按 12、16、24 三种字号依次写入帧缓冲，最后调用一次 display() 送到屏幕，结果见图23-16。 
 
 图23-16 三行不同字号的“天问五幺”显示结果 
     照片上三行“天问五幺”从下往上字号依次增大，最小一行约占 12 行像素，最大一行占 24 行，与 23.1.5 和 23.1.6 给出的字号尺寸相符。三行都在屏内，没有出现只显示上半屏的情况，说明分辨率和页数配置正确；字库里包含这四个字，没有出现空白或方框。 
 　AI Coding思考过程如图所示： 

 图23-17 AI Coding思考过程图 
     下载以后按下面的顺序核对，哪一项不对就停在哪一项，不要一次改多处。 
 表23-8 下载后的检查顺序 
 顺序 
 检查项 
 正常表现 
 不正常时先查 
 
 1 
 屏幕是否有显示 
 三行文字清晰 
 USB-TTL 是否接对、VCC/GND 是否接反 
 
 2 
 引脚是否按指定值 
 代码里SDA=PG13、SCL=PD3 
 反问第一项是否误选默认PB7/PB6 
 
 3 
 分辨率是否为128×64 
 三行文字都完整 
 反问第二项是否选错行数 
 
 4 
 地址是否为0x3C 
 屏幕有内容 
 丝印地址、是否把8 位地址填了进去 
 
 5 
 字号是否不同 
 三行字高依次增大 
 提问是否写了“不同大小” 
 
     表23-8 的第 2、3、4 项都来自反问，说明反问阶段的回答会原样写进代码。生成之后先看这三处宏定义，比下载后再逐项试地址要快。引脚宏定义决定了有没有波形，分辨率决定了每页字节数，地址决定了从机是否应答，三者互相独立，可以分别核对。 
 　完整代码如下： 
 //====================== 宏定义 ======================//

/* OLED 软件 I2C 引脚：SDA = PG13，SCL = PD3（四线模块的 VCC/GND 接 3.3V 与地） */
#define OLED_SDA_PIN PG13
#define OLED_SCL_PIN PD3

/* 模块 I2C 7 位地址：常见为 0x3C，若背面丝印为 0x3D 请改成 0x3d */
#define OLED_I2C_ADDR 0x3c

/* 屏幕分辨率 */
#define OLED_W 128
#define OLED_H 64

/* 三行文字的光标坐标：按各行字高居中排布
 12 号：4 字 × 12 = 48 像素宽，(128-48)/2 = 40
 16 号：4 字 × 16 = 64 像素宽，(128-64)/2 = 32
 24 号：4 字 × 24 = 96 像素宽，(128-96)/2 = 16 */
#define HZ12_X 40
#define HZ12_Y 0

#define HZ16_X 32
#define HZ16_Y 16

#define HZ24_X 16
#define HZ24_Y 36

//====================== 头文件 ======================//

#include <APM32F103xx.h>
#include <stdint.h>
#include "myLib/APM32F1xx_SSD1306.h"

//====================== 全局变量 ====================//

/* 软件 I2C 必须使用四参数构造，把 SDA/SCL 引脚一起传入 */
SSD1306 oled(OLED_W, OLED_H, (uint8_t)OLED_SDA_PIN, (uint8_t)OLED_SCL_PIN);

//====================== 主程序 ======================//

int main(void)
{
 APM32F103xx_init(); /* 时基 + GPIO 时钟，供 delay 与软件 I2C 使用 */

 oled.begin(OLED_I2C_ADDR); /* 内含 300ms 上电延时与 128x64 初始化序列 */

 oled.clear(0); /* 清帧缓冲（全灭），不刷新面板 */
 oled.display(); /* 必须刷新才可见 */

 /* 单色屏：前景 1 = 点亮，背景 0 = 熄灭；叠加模式只写笔画像素 */
 oled.set_text_color(1, 0);
 oled.set_bg_mode(1);
 oled.set_text_wrap(false); /* 关闭自动换行，避免大字号被挤到下一行 */

 /* 第一行：12 点阵 */
 oled.set_cursor(HZ12_X, HZ12_Y);
 oled.draw_hanzi_12("天问五幺"); /* 取模由编译流水线自动完成 */

 /* 第二行：16 点阵 */
 oled.set_cursor(HZ16_X, HZ16_Y);
 oled.draw_hanzi_16("天问五幺");

 /* 第三行：24 点阵 */
 oled.set_cursor(HZ24_X, HZ24_Y);
 oled.draw_hanzi_24("天问五幺");

 oled.display(); /* 画完统一刷新到面板 */

 while (1)
 {
 delay(1000);
 }

 return 0;
}

### 23.4.5 显示横线现象的辨析 
     图23-16 的照片上能看到几条横向的亮暗细线，看起来像字被切掉了几段。实际显示的“天问五幺”几个字是完整的，不是没有显示完全；这些横线是屏幕刷新率与拍照快门不同步，刷新过程被相机记录下来形成的，不是字库缺字，也不是字模跨页算错。 
     原因要从 23.1.4 的刷新方式说起。display() 按页发送，一帧要送 8 页共 1024 字节。100 kHz 下每字节 9 个时钟，整帧约 100 ms，400 kHz 下也要 25～30 ms。刷新由页地址和列地址逐段推进，一页刚写好、下一页还没写完的时候，屏上不同行的亮度处在过渡状态。人眼看着是连续画面，手机摄像头或者相机拍摄时，快门时间远短于一帧刷新时间，就会拍到刷新中途的一瞬，表现为若干条横向条纹。条纹的位置每次拍摄都可能不同，静止观察时并不会一直停在同一行。 
     判断方法是把快门调慢或者连续拍几张比较。如果条纹位置随照片变化、文字笔画本身连续，那就是刷新与拍照不同步；如果某一行始终缺一段、换几张照片都一样，才是字模或缓冲写入的问题，按 23.1.10 中字模跨页的写法核对。也可以暂时不在主循环里反复调用 display()，画面静止后再拍，条纹会明显减少。 
     这一点和 23.1.4 里“刷新很慢，动画一顿一顿”是同一类现象，只是观察方式不同：一个来自反复刷新造成的动画迟滞，一个来自拍照时定格了刷新中的某一帧。两者都不需要改字库，也不需要重新取模。若确实需要消除拍摄时的条纹，可把 I2C 速率提到 400 kHz，缩短单帧刷新时间，同时避免在主循环里无谓地重复刷新。 

### 23.4.6 提问方法小结 
     把上面的过程压缩一下，用工具生成这一段程序可归纳为六个阶段，见表23-9。前四个阶段决定代码能不能用，第五阶段决定问题能不能发现，第六阶段决定下一次能不能更快。 
 表23-9 AI Coding 提问方法小结 
 阶段 
 人要做的事 
 本例对应内容 
 
 准备 
 确认主控、下载口、接线 
 ZET6、USB-TTL、SDA=PG13、SCL=PD3、板载上拉 
 
 提问 
 一次写全主控、屏幕、内容与交付 
 图23-12 的首次提问 
 
 回答反问 
 按硬件事实选，不信默认项 
 指定引脚、128×64、0x3C 
 
 核对代码 
 检查引脚、分辨率、地址三处 
 与表23-7 的第 2～4 项对应 
 
 下载验证 
 按表23-7 顺序逐项看 
 三行文字都完整、字号依次增大 
 
 记录现象 
 把看到的现象写具体再提下一次 
 横线随照片变化、字本身完整 
 
     最后说明两点。第一，工具生成的代码仍然要由人核对，核对的重点是引脚号、分辨率和设备地址，这三处错了，程序能编译但一定跑不对；软件 I2C 的引脚尤其容易沿用库示例的 PB6、PB7，与板子实际走线不符。第二，提问时如实写出自己的判断，包括拿不准的地方；本例把屏幕型号只写成“四线的 OLED”，工具就用一次反问把分辨率和地址都挑出来问了一遍，比自己事后查代码要省时间。遇到像横线这样的现象，先分清是刷新造成还是内容缺失，再决定要不要提下一次修改。 

## 23.5 常见问题排查速查 
     23.5 按现象逐条解释了初次点屏时最容易碰到的问题，适合顺着读。现场排查更常用的做法是先定位、再回看细节：先用万用表和示波器把“有没有”确认下来，再决定改哪一段程序。表23-10 把上电、通信、缓冲、刷新和字模五类现象压到一张表里，每行给出先查什么、怎么处理，以及回看的小节。 
 表23-10 常见问题排查速查表 
 现象 
 先查什么 
 处理方法 
 小节 
 
 屏幕全黑，SCL 上看不到时钟 
 VCC-GND 是否为 3.3 V；SCL/SDA 是否接反 
 查I2C 时钟使能和 GPIO 复用；接线不对就改用软件 I2C，SDA=PG13、SCL=PD3 
 23.1.1、23.4 
 
 地址后没有 ACK，扫描不到 0x3C 
 模块地址、上拉电阻和排线 
 试0x3D；确认板载 R57/R58 已上拉，换一根杜邦线 
 23.4.1、23.4.3 
 
 有 ACK 但屏幕仍全黑 
 初始化命令序列 
 补发0x8D/0x14 打开电荷泵、0xAF 打开显示 
 23.1.8 
 
 只显示上半屏 
 分辨率设置、缓冲长度和页数 
 按128×64 初始化，缓冲 1024 字节，display() 送满 8 页 
 23.1.3、23.4 
 
 花屏，列内容错位 
 寻址模式与列窗口 
 核对0x20 是否为页地址 0x02，再查 0x21/0x22 窗口范围 
 23.1.9 
 
 画面左右镜像或上下颠倒 
 段映射与COM 扫描方向 
 改0xA0/0xA1 或 0xC0/0xC8，不要回头改应用坐标 
 23.1.8、23.4 
 
 中文显示空白或方框 
 字库是否含该字、字号是否有点阵 
 换含该字的字库，或改用图片；缺字不会自动补 
 23.4 
 
 汉字上下错开、只显示半个字 
 该行y 是否为 8 的整倍数 
 检查跨页移位m<<(y%8) 与 m>>(8-(y%8))，或把 y 改为 8 的倍数 
 23.1.10 
 
 文字重叠、最后一行被截 
 set_cursor 的 y 用的是像素行 
 按字号高度累加y，12/16/24 号分别留 12/16/24，再加 2～4 像素间隔 
 23.4 
 
 刷新很慢，动画一顿一顿 
 I2C 速率和 display() 调用次数 
 升到400 kHz，内容不变就不刷新，必要时只刷变化区域 
 23.1.4、23.4 
 
 拍照有横向亮暗条纹 
 刷新与相机快门不同步 
 放慢快门或静止后再拍；文字本身完整，不改字库 
 23.4.5 
 
 硬件 I2C 停在等待 ACK 
 总线是否被拉低、引脚是否复用开漏 
 用SCL 发 9 个时钟释放总线，核对 4.7 kΩ 上拉；必要时换软件 I2C 对照 
 23.4 
 
     用这张表时守住两条。第一，把“有没有”和“对不对”分开：SCL 有没有波形、地址后有没有 ACK、屏幕有没有亮，这三件事用万用表或示波器确认，不要靠反复改程序去试。第二，改一处验证一处：补上 0x8D/0x14 后先看屏幕亮不亮，再调 0xA1/0xC8；一次改多个参数，亮了也不知道是哪一条起作用。 
     还要留意生成代码与实际接线是否一致。四针 OLED 模块接在 OLED/CAMERA 座，SDA=PG13、SCL=PD3，板载 R57/R58 已经上拉，不需要外接电阻；如果代码里还是库示例的 PB6/PB7，先改引脚宏再下载。表23-9 与 23.4 配合使用：表里定方向，23.4 看细节。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第22章 DS18B20传感器 
 下一篇 第24章 RS485与Modbus通信
