# 第19章 CAN总线 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=apm32f103%2F05-APM32F103%E7%BC%96%E7%A8%8B%E6%89%8B%E5%86%8C%2F21-%E7%AC%AC19%E7%AB%A0-CAN%E6%80%BB%E7%BA%BF

文档 

# 第19章 CAN总线

 更新于 2026-12-14 · 文档路径 apm32f103/05-APM32F103编程手册/21-第19章-CAN总线

## 多节点通信与消息收发 

## 本章导学 
      串口通信通常先确定通信双方，再约定收发参数。这在只有两块板的时候没有任何问题。可一旦设备里有三块、五块、十几块板子都要互相交换数据，串口就不够用了——每一对节点都要拉一组独立的 TX/RX，三块板是三组线，五块板是十组线。线一多，重量、成本、接插件数量，以及"到底哪根松了"的排查难度，一起失控。 
 CAN 就是为这件事发明的。它只用一对双绞线，就让几十个节点互相收发，而且做到了一件串口做不到的事：几个节点同时开口时，由硬件自动裁决谁先说，输的那一方还不丢数据。这也是它成为汽车、电机驱动、电池管理等领域标准总线的原因。 
 这一章先建立概念：节点由哪两部分组成、两根线上的电平怎么表示 0 和 1、一帧数据长什么样、多个节点同时发送时怎么比出胜负。概念清楚之后，再讲 APM32F103 上这套 CAN 控制器怎么初始化、怎么把一帧发出去、怎么把数据收进来。后面是图形化积木搭出的双节点通信范例，以及直接写 C 时那几个驱动函数的用法。 
 学完这一章，你应当能够：说清 CAN 控制器、外部收发器、CAN_H/CAN_L 各负责什么；画出标准数据帧的七个段，说清 ID、DLC、数据区各自管什么；按"初始化 → 发送 → 接收"的顺序，独立完成两块板之间的通信实验；遇到"配好了却不通信"，能按顺序查到是接线、终端电阻、跳线还是位速率的问题。 
 阅读和动手之前，先核对三件事——这三件事错了，后面所有配置都是白费：节点是否真的通过收发器接到了 CAN_H/CAN_L，而不是把控制器引脚直接接上总线；总线两端是否各有一只 120Ω 终端电阻，中间节点有没有重复接入；所有参与通信的节点是否采用了完全相同的位速率。 

## 19.1 CAN总线概述 

### 19.1.1 CAN解决什么问题 
      CAN 的全称是 Controller Area Network，控制器局域网，1986 年由德国博世公司为汽车开发，后来通过 ISO 11898 标准化。 
 它要解决的第一个问题很朴素：线太多。汽车里有发动机控制、刹车、气囊、车窗、空调等几十个电子控制单元，如果每两个之间拉一组线，线束会重到装不进车里。博世的想法是让大家共用一条线：谁有话说就往线上喊，所有人一起听。 
 于是有了第一个设计决定： 所有节点并联在同一对线上，共享一条总线。 总线不是"点对点管道"，而是一间会议室。任何一帧发出来，所有节点在物理上都能收到。 
 共享又带来第二个问题：两个人同时开口怎么办。串口和 RS485 遇到这种情况就是撞车，电信号叠在一起，数据全废。CAN 不这么干，它让两个同时开口的节点边发边比编号，谁赢了谁把话说完，输的那个立刻闭嘴、转为接收。这是第二个设计决定： 非破坏性仲裁 。输的一方数据并没有发出去，所以不算损坏，等总线空了自动重发。 
 仲裁需要一把尺子，于是有了第三个设计决定： 每帧开头带一个标识符（ID），ID 数值越小、优先级越高。 由此得到一个初学者最容易误解的结论——ID 不是地址。它不表示"发给三号节点"，而是表示"这是第几类消息、有多急"。谁关心这类消息，谁就收；所以往总线上加一个新节点，不需要改发送方的任何代码。 
 三句话连起来，就是 CAN 的定义： 
 CAN 是一条差分双绞线上的广播总线，每帧带一个表示"消息类别 + 优先级"的 ID，多个节点同时发送时靠 ID 逐位比较、非破坏性地决定谁先说。 

#### CAN总线特点 
 实时性： CAN总线具有优越的实时性能，适用于需要及时传输数据的应用，如汽车控制系统、 工业自动化等。仲裁机制和帧优先级的设计保证了低延迟和可预测性。 
 多主机系统： CAN支持多主机系统，多个节点可以同时发送和接收数据。 这种分布式控制结构使得系统更加灵活，适用于复杂的嵌入式网络。 CAN总线上的节点既可以发送数据又可以接收数据，没有主从之分。但是在同一个时刻，只能由一个节点发送数据，其他节点只能接收数据。 
 差分信号传输： CAN使用差分信号传输，通过两个线路（CAN_H和CAN_L）之间的电压差来传递信息。这种差分传输方式提供了 良好的抗干扰性能，使 得CAN总线适用于工业环境等有电磁干扰的场合。 
 仲裁机制： CAN总线采用非破坏性仲裁机制，通过比较消息标识符的优先级来决定哪个节点有权继续发送数据。这种机制确保了总线上数据传输的有序性，避免了冲突。 
 广播通信： CAN 总线采用广播通信方式，即发送的数据帧可以被总线上的所有节点接收。这种特性有助于信息的共享和同步，同时减少了系统的复杂性。 
 低成本： CAN总线的硬件成本相对较低，适用于大规模 的系统集成。由于C AN控制器在硬件上实现了仲裁机制，无需额外的主机处理器，减小了成本和复杂性。 
 灵活性： CAN协议灵活适应不同的应用场景，支持不 同的波特率和通信 速率。这使得CAN总线可以被广泛用于各 种嵌入式系统 ，从低速的传感器网络到高速的汽车控制系统。 
 错误检测和处理： CAN总线具有强大的错误检测和处理机制。通过CRC检查和其他错误检测手段，CAN能够识别和处理传输过程中可能发生的错误，提高了通信的可靠性。 
 多种帧类型： CAN总线上的节点没有地址的概念。CAN总线上的数据是以帧为单位传输的，帧又分为数据帧 、遥控帧等多种帧 类型，帧包含需要传输的数据或控制信息。 
 线与逻辑： CAN总线具有“线与”的特性，也就是当由两个节点同时向总线发送信号时，一个是发送显性电平（逻辑0），另一个发送隐性电平（逻辑1），则总线呈现为显性电平。这个特性被用于总线总裁，也就是哪个节点优先占用总线进行发送操作。 
 特定标识符 ：每一个帧有一个标识符（Identifier，一下简称ID）。ID不是地址，它表示传输数据的类型，也可以 用于总线仲裁时确定优 先级。例如，在汽车的CAN总线上，假设 用于碰撞检测的 节点输出数据帧ID为01，车内温度检测节点发送数据帧的ID为05等。 
 滤波特性： 每个CAN节点都接收数据，但是可以对接收的帧根据ID进行过滤。只有节点需要的数据才会被接收并进一步处理，不需要的数据会被自动舍弃。例如，假设安全气囊控制器只接受碰撞检测节点发出的ID为01的帧，这种ID的过滤时有硬件完成的，以便安全气囊控制器在发送碰撞时能及时响应。 
 半双工： CAN 总线通信时半双工的，即总线不能同时发送和接收。在多个节点竞争总线进行发送时，通过ID的优先级进行仲裁，竞争胜出的节点继续发送，竞争失败的节点立刻转入接收状态。 
 无时钟信号： CAN总线没有用于同步的时钟信号，所以需要规定CAN总线通信的波特率，所以节点都是用同样的波特率进行通信。 
 它和 RS485 差在哪。 这两个最容易混：都是差分、都用双绞线、都能挂多机，看着几乎一样。区别在层次——RS485 只规定了电压怎么表示 0 和 1， 没有规定谁先发 ；多机同时发就冲突损坏，只能软件丢掉重传。CAN 把"谁先发"也管了，还额外带来了帧内 ID、硬件过滤和五重错误检测。 
 所以选型可以记一句话：只要"能传过去"就行，用 RS485 更便宜；要求"急的消息先走""加节点不改线""坏一个不影响全体"，才值得上 CAN。 

### 19.1.2 节点、收发器与差分线 
      每个 CAN 节点包含控制器和收发器。APM32F103 内部的 CAN 控制器负责组织帧、发送请求、接收过滤和错误处理；外部 CAN 收发器把控制器的 CAN_TX/CAN_RX 逻辑信号变成总线上的 CANH/CANL 差分信号，再把总线信号转换回来。控制器引脚不能直接替代收发器接到 CANH/CANL。 
 
 图19-1 CAN 控制器、收发器与两线总线 
 图19-1 从上到下分为两层：上层是每个节点内部的控制器与收发器，下层是所有节点共用的 CANH 和 CANL。节点 A 发出的逻辑数据先经过本节点收发器，变成总线上的差分状态；节点 B、C 的收发器感知该状态，再把它送给各自的控制器。 
 终端电阻： 双绞线有大约 120Ω 的特性阻抗。信号跑到线的末端如果没有东西吸收，会反射回来和后续信号叠加，波形变形，采样点上可能读到错的电平。解决办法是在总线的两个物理端点各接一只 120Ω 电阻，两只并联等于 60Ω，正好和线匹配。 
 接线时，应将 CANH 对 CANH、CANL 对 CANL，并按收发器和系统电气要求建立合适的地参考。图示为典型两端终端的高速 CAN 总线结构；实际模块若已带终端电阻，应先核对开关或焊盘状态，避免重复接入。 
 
 CAN 类似 RS485 也是通过差分信号传输数据。 根据 CAN 总线上两根线的电位差来判断总线电平。总线电平分为显性电平和隐性电平，二者必居其一。 
 CAN 用两根线的 电压差 表示逻辑值，而不是各自对地的电压： 
 显性 （Dominant）：CAN_H 约 3.5V、CAN_L 约 1.5V，压差约 2V，代表逻辑 0； 
 隐性 （Recessive）：两根线都约 2.5V，压差约 0V，代表逻辑 1。 
 这是属于物理层特征， ISO11898物理层特性如图19-2所示 
 
 图 19-2 ISO11898 物理层特性 
 这里有一条规则，它是整个 CAN 的地基： 
 显性优先。 只要有一个节点把总线拉成显性，总线就是显性；只有所有节点都输出隐性，总线才是隐性。 

 可以理解成一根线上串了几个开关，任一开关合上（拉低），线就是低电平。记住这条，后面"仲裁为什么 ID 小的赢"就自然明白了。 

### 19.1.3 一帧消息由什么组成 
     经典 CAN 数据帧把"这是什么消息"和"消息携带什么内容"分开。标准帧使用 11 位 ID，扩展帧使用 29 位 ID；数据区长度由 DLC 指示，经典 CAN 一帧最多携带 8 字节。若要传较长内容，应用层需要把它拆成多帧并约定重组方式。 
 CAN 协议里有数据帧、遥控帧、错误帧、过载帧、间隔帧五种帧。初学只需要盯住数据帧，其余四种是配角。 
 另外，数据帧和遥控帧有标准格式和扩展格式两种格式。标准格式有 11 个位的标识符（ID），扩展格式有 29 个位的 ID。各种帧的用途如表 19-2 所示： 
 帧类型 
 帧用途 
 
 数据帧 
 用于发送单元向接收单元传送数据的帧 
 
 遥控帧 
 用于接收单元向具有相同 ID 的发送单元请求数据的帧 
 
 错误帧 
 用于当检测出错误时向其它单元通知错误的帧 
 
 过载帧 
 用于接收单元通知其尚未做好接收准备的帧 
 
 间隔帧 
 用于将数据帧及遥控帧与前面的帧分离开来的帧 
 
 表 19-1 CAN 协议各种帧及其用途 
 由于篇幅所限，我们这里仅对数据帧进行详细介绍，数据帧一般由 7 个段构成，即：帧起始。表示数据帧开始的段。仲裁段。表示该帧优先级的段。控制段。表示数据的字节数及保留位的段。数据段。数据的内容，一帧可发送 0~8 个字节的数据。 CRC 段。检查帧的传输错误的段。 ACK 段。表示确认正常接收的段。帧结束。表示数据帧结束的段。 
 
 一帧标准数据帧由七个段组成，如图 19-3 所示；各段的位宽和内容见表19-2。 
 
 图19-3 经典 CAN 数据帧的主要字段 
     沿图19-3 从左向右看，起始位宣布一帧开始，标识符进入仲裁，DLC 说明数据区长度，数据区放实际字节。随后 CRC 用于检验传输内容，ACK 由接收节点给出确认，结束字段关闭该帧。图把字段按作用分组，未按实际位宽比例绘制。 
 表19-2 经典 CAN 数据帧的结构 
 段 
 位宽 
 里面装什么 
 
 帧起始 SOF 
 1 
 显性位 
 
 仲裁段 
 12 
 ID（11 位）+ RTR（1 位） 
 
 控制段 
 6 
 IDE（1 位）+ r0（1 位）+ DLC（4 位） 
 
 数据段 
 0~64 
 0~8 个数据字节 
 
 CRC 段 
 16 
 CRC 序列（15 位）+ 界定符（1 位） 
 
 ACK 段 
 2 
 ACK 槽（1 位）+ 界定符（1 位） 
 
 帧结束 EOF 
 7 
 连续 7 个隐性位 
 
 帧起始。 为什么规定成显性？因为总线空闲时是隐性，突然出现一个显性就是一个明确的跳变，所有节点都能检测到，并借这个跳变完成"硬同步"——把各自的时钟对齐到这一位的起点。所以它既是"我要开始说话了"的宣告，也是一次对时。 
 仲裁段。 这一段里装的是 ID 和 RTR。ID 说的是"这是哪类消息、有多急"，不是"发给谁"，所以往总线上加一个节点，不需要改发送方的代码。IDE 位决定 ID 是 11 位还是 29 位（0 标准、1 扩展）。RTR 位区分数据帧和遥控帧：遥控帧的意思是"请把这个 ID 的数据发给我"，帧里不带数据，实现上容易出错，实际项目基本不用。 
 控制段。 除了 DLC，还有一个容易忽略的保留位 r0——发送时必须发显性，接收方则宽容地接收任意电平。DLC 的易错点是它只表示长度、不表示类型：收到 9~15 时按 8 处理，不算错误，所以别拿 DLC 去编码任何含义。 
 数据段。 一帧最多 8 个字节，字节内高位在前。至于每个字节代表什么，CAN 协议一个字都没规定，完全由通信双方约定——这就是后面 19.2.2 要讲的通信约定。 
 CRC 段。 校验范围覆盖帧起始、仲裁段、控制段、数据段，也就是这一帧的全部内容。接收方用同样的算法重算一遍，不一致就报 CRC 错误、丢弃这一帧，并让发送方重发。 
 ACK 段。 这一段的设计很有意思。发送方发的是隐性，意思是"有人收到吗"；而 所有 正确收到这一帧的节点，会在同一位时间里一起把它拉成 显性 。发送方读回显性，就知道至少有一个听众收到了。 
 所以 ACK 不是"某个节点负责回答"，而是 大家一起举手 。这也解释了一个常见困惑：只接一块板、没有第二个节点时，发送方永远读不到显性，就会一直报应答错误——不是程序坏了，是 没人听 。 
 帧结束。 7 个连续隐性位，给了接收方一个明确的"结束"信号，不会把数据里恰好出现的 7 个 1 当成帧尾——位填充保证了这一点。后面还跟着 3 个隐性位的 帧间隔 ，留给各节点处理这一帧、准备接收下一帧的时间。 
 一个"数位数对不上"的坑。 CAN 规定，从帧起始到 CRC 段之间，如果出现连续 5 个相同电平，硬件会自动插入一个相反的位，接收方再自动去掉，目的是制造跳变、让各节点对齐时钟，这叫 位填充 。所以示波器上看到的位数通常比按字段算出来的多几位，多出来的不是数据。 

 标准帧、扩展帧、远程帧怎么选。 11 位 ID 能提供 2048 个类别，设备内部网络够用了；29 位扩展帧多见于 J1939、CANopen 这类上层协议，帧更长、占总线时间更多。建议能只用标准帧就别用扩展帧。远程帧需要对方主动响应，实现上容易出错，现代工程里基本不用，主流做法是让数据的拥有者周期性主动广播。 

### 19.1.4 仲裁、确认与接收过滤 

#### 仲裁 
 仲裁的规则只有三条： 
 每个节点在发每一位的同时，都在读回总线的实际电平； 
 如果自己发的是隐性（1），读回却是显性（0），说明别人正在发显性——自己输了，立刻停止发送、转为接收； 
 输了不丢数据，总线空了自动重发；赢的那个甚至不知道刚才有人让过路。 
 举个例子。节点 A 要发 ID = 0x120（11 位是 00 1 00100000 ），节点 B 要发 ID = 0x0F0（ 00 0 11110000 ）。前两位两人都发 0，总线是 0，谁也发现不了对方；到第 3 位，A 发 1、B 发 0，总线被 B 拉成 0，A 读回发现"我发的是 1，怎么读到 0"，于是知道自己输了，立刻退出。之后 B 独占总线把整帧发完。 
 0x0F0（240）比 0x120（288）小，所以 B 赢——这就是"ID 数值越小优先级越高"的来历：谁的 ID 先出现 0，谁就赢；而"先出现 0"就等于"数值更小"。 
 0 是"强势"的，1 是"放手"的。 只要有一个节点拉低（显性），总线就是 0；只有所有节点都放手（隐性），总线才是 1。这条规则就是后面仲裁的全部物理基础。 

 图19-4 CAN总线仲裁过程 
 图19-4中，单元 1 和单元 2 同时开始向总线发送数据，开始部分他们的数据格式是一样的，故无法区分优先级，直到 T 时刻，单元 1 输出隐性电平，而单元 2 输出显性电平，此时单元 1仲裁失利，立刻转入接收状态工作，不再与单元 2 竞争，而单元 2 则顺利获得总线使用权，继续发送自己的数据。这就实现了仲裁，让连续发送显性电平多的单元获得总线使用权。 
 所以"非破坏性"的含义是：不冲突、不等待、不重传、不浪费带宽。这和以太网"撞了就丢、随机等一会儿再发"是两回事。实际影响是，高优先级消息的延迟可以算出来，这对电机控制、安全信号非常关键。 
 反过来，这也是 分配 ID 的唯一依据 ：急停、故障这类不能等的消息用小的 ID（比如 0x080），温度和心跳这类周期数据用大的 ID（比如 0x220、0x700）。 

#### 确认： 
 确认这一层只回答"帧到了没有"。 19.1.3 (ACK)讲过机制：发送方发隐性，所有正确收到这一帧的节点一起把它拉成显性，发送方读回显性，就知道至少有一个节点收到了完整无错的帧。围绕这次"举手"，有三件事值得记住。 
 它不代表对方已经处理。 ACK 只是链路层的"我收到了一帧"，对方的程序有没有看懂、有没有执行，它一概不管。如果需要"我确实处理了"这种确认，要让对端另外回一帧，也就是应用层应答。 
 过滤不影响 ACK。 只要帧本身没错、节点又处于正常模式，硬件就照常举手——哪怕这帧的 ID 你的过滤器根本不收、CPU 完全不知道它来过。所以总线上跑着别人的消息时，你的节点也在替它们举手。这一点反直觉，但很重要： 过滤只决定"给不给 CPU"，不决定"给不给 ACK" 。 
 没被确认的帧会自动重发，于是可能重复到达。 重发的帧 ID、长度、数据都和原来一样，接收方分不清是新数据还是重复帧——这是通信约定里要放一个递增序号的另一个理由：除了发现丢帧，还能去掉重复帧。 
 
#### 接收过滤 
 过滤器为什么需要。 总线是广播的，一帧发出来所有节点都能看见，但一个节点通常只关心其中几类。如果每一帧都让 CPU 中断一次，总线一忙，光处理中断就忙不过来。所以控制器里有一组硬件过滤器：帧到达时先拿 ID 比对，匹配的才存进接收缓冲区并通知 CPU，不匹配的直接丢掉。 
 过滤器有两种模式： 
 标识符列表模式 给出几个精确 ID，必须完全一样才通过； 
 屏蔽位模式 给出"ID + 掩码"，掩码为 1 的位必须匹配，为 0 的位不管。比如只收 0x120，就用掩码 0x7FF、ID 0x120；想收 0x120~0x12F 共 16 个，用掩码 0x7F0、ID 0x120；调试时想全收，掩码和 ID 都填 0。 
 本工程的驱动初始化时配的是全接收，所以"只处理某个 ID"是在接收代码里判断的。教学上这样直观，但实际项目里，能用硬件过滤就别用软件判断。 
 接收 FIFO。 控制器里有两组接收 FIFO，每组 3 级。每收到一帧匹配的报文就占用一级，这个动作叫"挂号"。挂起数可以通过寄存器读出来，范围 0~3；第 4 帧到来时如果前 3 帧还没被读走，就发生溢出，新帧丢失。 

 图19-4 CAN报文的接收流程 
 这张图给出一条必须遵守的纪律： 你必须在溢出之前把帧读走。 
 反过来说， FIFO 只有 3 级，它不是队列，是缓冲区。 如果接收处理比报文到达慢，溢出是必然的、丢帧也是必然的，这不是偶发 bug，而是容量不足。对策只有三条：提高处理速度、降低对方发送频率、或者改用更高优先级中断。 

### 19.1.5 出错与故障界定 
 出错了怎么办。 CAN 有五道检测：位错误、填充错误、CRC 错误、格式错误、应答错误。发现错误的节点立刻发一个错误帧（故意发出 6 个连续显性位，破坏位填充规则），打断当前帧，让全网知道这帧作废，然后发送方重发。 
 每个节点还维护两个计数器：发送错误计数 TEC 和接收错误计数 REC。发送出错 TEC 加 8、成功减 1。TEC 或 REC 超过 127 进入 错误被动 态，还能通信但说话的分量变弱；TEC 超过 255 就 总线关闭 ，节点自动脱离总线。这就是"一个坏节点不会拖垮整条总线"的机制。 
 对你的实际意义是：如果板子跑几分钟就彻底不通信了，八成是接线或终端电阻有问题，让它不断出错，最后把自己关了。 根因在硬件，不在 CAN 库，可以打印寄存器值看看 。 

## 19.2 APM32F103的CAN收发路径 

### 19.2.1 初始化与工作模式 
     本工程的 CAN1 驱动固定使用 PA11 作为 CAN_RX、PA12 作为 CAN_TX，由外部收发器连接 CANH/CANL； 这两根引脚也与 USB 信号引脚共用 。使用 CAN 前，先核对板上收发器的接线，再配置位速率和工作模式。图形块"初始化 CAN 通信"把波特率和工作模式列为可选项：例如 125K 表示每秒 125000 位，一个名义位时间为 8 μs；它不是每秒 125000 字节。总线中要交换消息的节点应配置相同位速率。 
   控制器里有几个格子。 念几个数字，调程序时都会用到。 
 3 个发送邮箱 ：要发的帧先排队放这里，三个都满了再发就会返回"无空闲邮箱"。 
 2 个接收 FIFO，各 3 级 ：见 19.1.4 的纪律。 
 14 组过滤器 ：配置哪些 ID 能进来。 
 位时序寄存器 ：配 Tq、分段和采样点。 
 位速率是怎么来的。 填一个"500K"看起来很简单，其实控制器内部把一位的时间切成四段，每段由若干个最小时间单位 Tq 组成：同步段 SS（让所有节点对齐"这一位开始了"）、传播段 PTS（等信号传到总线对面）、相位缓冲段 1 和 2（补偿各节点时钟的快慢差异）。 
 
 图 19-6 位时间四段与采样点 
 采样点 就是控制器去读总线电平的那一瞬间，位置在"同步段 + 传播段 + 相位段 1"结束处，通常要求落在整位的 75%~87.5% 。为什么要靠后？因为一位刚开始时电平正在跳变、还不稳定，信号还要时间传到最远的节点；采样点太靠前，就会正好采在波形的边沿上。 
 举个具体例子。本工程 PCLK1 是 36MHz，要 500kbit/s，原来用的参数是： 
 CAN_Init(1, 8, 9, 4, CAN_MODE_NORMAL); 
 一位分成 1 + 9 + 8 = 18 个 Tq，分频 4，算下来 36MHz ÷ (18×4) = 500kbit/s，没错。 但采样点只有 (1+9)/18 = 55.6%，偏低。 两块板、十几厘米杜邦线时完全没问题，线一拉长、节点一多，就开始随机丢帧——这就是"台面上好好的，装到机器上就时通时不通"的典型原因。 
 改成这样会稳得多： 
 CAN_Init(1, 3, 14, 4, CAN_MODE_NORMAL); /* 1+14+3 = 18，仍是 500kbit/s */ 
 采样点变成 (1+14)/18 = 83.3% ，落在推荐区间里。 
 拿不准的时候，先别追求高速率：用 125kbit/s 或 250kbit/s 先跑通，通了再往上加。两个节点的晶振误差加起来最好在 1% 以内。 
 
 四种工作模式。 
 正常模式 ：发到总线、从总线收，真正的多节点通信，本章范例用它。 
 环回模式 ：自己发、自己收，信号不出总线。手头只有一块板时先用它验证程序。 
 静默模式 ：只听不发，用来监听总线做诊断，不影响总线。 
 静默回环 ：自己发自己收，同时也不影响总线，纯软件验证用。 
 调试顺序应该是这样：先烧 环回模式 ，如果自己发的帧自己收不到，说明是软件问题（初始化顺序、过滤器、回调注册），先把软件调通；再烧 正常模式 ，接第二块板。如果环回能收到、正常收不到，那就是硬件问题（接线、终端电阻、跳线、位速率），不用再怀疑代码。 

### 19.2.2 发送、接收与帧字段 
     发送时，程序给出帧 ID、数据来源数组和要发送的字节数。控制器把消息放入发送邮箱，随后按总线仲裁结果发送。图形块中的"长度"对应数据区字节数；在经典 CAN 中范围为 0～8，数组里应准备与长度相对应的有效字节。 
 
 图19-3 从发送数组到接收帧字段的路径 
     图19-3 左侧先把 ID、长度和数组组合成待发送帧，经过发送邮箱进入总线。另一节点接收后，帧先通过过滤器，再进入接收 FIFO；当接收事件触发时，程序可读取最近收到的帧编号、数据长度和各数据字节。本工程驱动初始化时配置全接收过滤器，因而指定 ID 的选择由接收处理继续完成。图中的"最近收到"指接收路径已保存的那一帧，读取单个数据字节时应按该帧长度确定位置。 
     把这条路径与图形块对应起来：先用初始化积木建立通信条件；需要主动发消息时用发送积木；需要处理外来消息时，在"收到数据时自动执行"的事件块内读取 ID、长度与数据。若要只处理某一 ID，可结合"CAN 接收 ID … 的数据"积木组织相应的数据处理。 

## 19.3 图形化设计与范例 

### 19.3.1 CAN图形化指令 
     表19-2 按七张独立积木图逐项解释图形化指令的输入、输出和使用位置。完整案例使用 500 Kbit/s 正常模式，采用中断接收与彩屏显示；具体连接和数值在 19.3.2 节按红圈顺序说明。 
 表19-2 CAN常用图形化指令 
 图形积木 
 说明 

 按选定的位速率和模式初始化 CAN。图中为 125 Kbit/s、正常模式；发送和接收前先执行。 

 用指定标识符发送 buf 中的有效数据；长度填写 0～8 字节。 

 接收指定标识符的 CAN 帧，并把数据字节写入 buf 数组。 

 收到 CAN 数据时执行块内语句，可在这里读取标识符、长度和数据并处理消息。 

 取得最近收到的 CAN 帧标识符，用于区分消息类别。 

 取得最近收到的 CAN 帧数据长度，按返回的 0～8 字节处理数据。 

 取得最近收到的 CAN 帧中指定位置的数据字节。图中读取第 1 个字节。 

### 19.3.2 范例：双节点CAN通信与彩屏状态 
     打开范例代码"14-CAN通信.hd"。同一程序可用于 A、B 两块节点，按 KEY1 切换本机角色；两端使用相反的发送和接收 ID。完整积木图按初始化、按键与收发、状态与屏幕输出分成三段，三段保留相同宽度和缩放比例，红圈①～⑩贴在相应积木外侧。 
 
 图19-4 变量、彩屏和CAN接收初始化 
      初始化阶段： 
     ① 建立 txCount、rxCount、sequence、role、keyLatch、txId、rxId、lastPeerMs 与 peerByte，另建 8 字节 txBuffer。txCount 统计本机发起的发送次数，rxCount 统计满足接收条件的帧数；sequence 是本机每轮递增的一个数据字节。role 初始为 0，发送 ID 为 257、期望接收 ID 为 258。
     ② 将 KEY1 所在的 PE2 配为上拉输入。ILI9341 彩屏按 240×320 竖屏、白色背景和 16 号字初始化，显示"CAN KEY1 role select"与"KEY1: switch A / B"，给出当前实验主题和按键用法。
     ③ 以 500 Kbit/s、正常模式初始化 CAN 通信。正常模式让 CAN 控制器经外部收发器参与两节点总线收发；两块板使用相同波特率。
     ④ 启用"收到数据时自动执行"并注册 CAN 接收回调，随后在屏幕状态行先以红色显示"Peer OFFLINE"。回调在收到一帧时更新最近收到的帧号、数据长度和数据字节，主循环再按这些字段处理显示。 
 
 图19-5 KEY1角色切换与周期收发 
      重复执行阶段： 
     ⑤ 主循环检测 PE2 的低电平按下，并用 keyLatch 保证一次按下只切换一次。经过 20 毫秒延时和再次读取后，role 在 0、1 之间翻转；role 为 0 时 txId=257、rxId=258，role 为 1 时两者交换。松开按键后 keyLatch 清零，等待下一次切换。
     ⑥ 将 sequence 放入 txBuffer 的第 0 项，按当前 txId 发送长度为 1 字节的 CAN 数据帧。随后 txCount 和 sequence 各加 1；彩屏的 TX attempts 与序号字节分别展示发送轮次和本次数据内容。
     ⑦ 接收支路同时检查"最近收到的 CAN 数据长度大于 0"和"最近收到的 CAN 帧编号等于 rxId"。这样仅在有数据且 ID 与本节点期望值一致时，把这帧视为对端消息。
     ⑧ 进入匹配分支后，rxCount 加 1，将 lastPeerMs 记为当前毫秒数，并从最近收到的数据中取第 1 个字节保存到 peerByte。程序把接收长度清零，屏幕状态行改成绿色"Peer ONLINE"；这组字段共同表示刚收到一帧来自对端的数据。 
 
 图19-6 在线判定、计数和双节点ID显示 
     ⑨ 当当前毫秒数减去 lastPeerMs 大于 2000，状态行显示红色"Peer OFFLINE"。对端帧再次到达并符合接收条件时，上一段逻辑会更新 lastPeerMs，状态又显示"Peer ONLINE"。
     ⑩ 彩屏持续刷新 TX attempts、RX、Peer byte、TX 和 RX 五类信息：发送次数、接收次数、最近一个数据字节，以及本节点正在使用的发送与期望接收 ID。A、B 两端的 TX/RX ID 互换，便于对照两块板的通信方向；循环末尾延时 100 毫秒继续处理。 
 接线提示：两块板子的CAN端口CAN_H对CAN_H， L对L。 
 
 要使用板子上自带的排针将引脚短接，否则通信会失败。 
      
 下载验证：将同一范例分别下载到两块连接 CAN 收发器和彩屏的开发板，使用 KEY1 将两端设为相反角色。屏幕显示各自的 TX/RX ID、发送与接收计数、对端字节和在线状态；对端数据到来时，"Peer ONLINE"与接收字段随之更新。 
 效果(未通信成功显示Peer OFFLINE)，按下KEY1切换发送id，注意两个设备的TX、RX不能相同，否则也会失败，显示离线。 

## 19.4 CAN驱动函数 
 本节 7 块积木分成「初始化、发送、轮询接收、中断接收加取值」四组：初始化 1 块，发送 1 块，轮询接收 1 块，中断接收 1 块并配 3 块读取最近一帧的积木。全部接口集中在 lib/APM32F1xx_CAN.h：初始化落到 CAN_InitBaudrate / CAN_Init，发送落到 CAN_SendStd → CAN_SendMsg → CAN_TxMsg，轮询接收落到 CAN_ReceiveMsg → CAN_RxMsg，中断接收落到 CAN_AttachInterrupt与USB_LP_CAN1_RX0_IRQHandler 
 【调用链速览】 
 7 块积木按用途分四组：初始化 1 块、发送 1 块、轮询接收 1 块、中断接收 1 块 + 读取最近一帧 3 块 
 初始化生成 APM32F103xx_init(); 与 CAN_InitBaudrate(125000U, CAN_MODE_NORMAL);，落到 lib/APM32F1xx_CAN.h:473 → CAN_Init:413，最终写 CAN1 的 MCR / BTR / FMR / FA1R 
 发送生成 CAN_SendStd();，落到 :551 → CAN_SendMsg:508 → CAN_TxMsg:250，装 TIR / TDTR / TDLR / TDHR 后置 TXRQ 
 轮询接收生成 CAN_ReceiveMsg();，落到 :611 → CAN_RxMsg:359，读 RIR / RDTR / RDLR / RDHR 并释放 FIFO 
 中断接收生成回调与 CAN_AttachInterrupt();，落到 :640，打开 CAN1->IER.FMPIE0 与第 20 号中断向量 
 【积木功能简述】 
 这一类 CAN 积木在程序里的作用，是把“总线上怎么发一帧、怎么收一帧”这件事从主流程里封装起来，让程序只需要表达“发什么、收什么、收到后做什么”。它先在被固定的 PA11/PA12 两根引脚上把 CAN 通信配置起来，波特率和工作模式一次性确定；此后发送只需给出编号、数据来源和长度，由外设自己完成组帧、仲裁和重发；接收则可以选两种方式：要么由主程序按编号去取某一帧，适合“我要的时候才读”；要么把“收到就执行”挂上去，让数据一到就触发处理，适合随时可能来数据、又不想让主流程一直等着的情况。为了让“收到就执行”那段逻辑能用上刚收到的内容，还配了几个读取最近一帧信息的积木，取帧编号、长度和任一字节，相当于把收到的这一帧摊开供程序判断。概括地说，它把总线通信拆成“配置一次、按需发、随时收、收后处理”四件事，让程序关注“数据代表什么”，而不必关心帧怎么在线上跑。 

### 1 初始化 CAN 通信，波特率 125K，工作模式 正常 
 【调用链速览】 
 积木「初始化 CAN 通信，波特率 125K 工作模式 正常」→ 生成 APM32F103xx_init(); 与 CAN_InitBaudrate(125000U, CAN_MODE_NORMAL); 
 CAN_InitBaudrate（lib/APM32F1xx_CAN.h:473）按 PCLK1 = 36 MHz 反算分频：36e6 ÷ (18 × 125000) = 16，转调 CAN_Init(1, 8, 9, 16, CAN_MODE_NORMAL) 
 CAN_Init（:413）置 RCC->APB1ENR.CAN1EN，再配 PA12 复用推挽、PA11 浮空输入 
 置 MCR.INRQ 等 MSR.INAK，随后写 MCR = INRQ | NART，BTR 拼出 0x0078000F，清 INRQ 退出初始化 
 CAN_ConfigFilterAll 把 0 号过滤器配成 32 位屏蔽、FR1 = FR2 = 0，接收任意 ID 
 【积木】 
 把 CAN1 从复位状态配成 125 kbps、正常模式的主机节点，并把 PA11 / PA12 交给片上外设。 
 
 【图形块生成的源码】 
 APM32F103xx_init();
CAN_InitBaudrate(125000U, CAN_MODE_NORMAL); 
 【函数说明】 
 按目标波特率反算位时序参数，再把 CAN1 配到指定工作模式，最后放开过滤器。成功返回 CAN_OK；波特率不能被 18 个 tq 整除时返回 CAN_ERR_BAUDRATE，不做任何重试或替代分频。 
 baudrate：目标波特率，积木填 125000（125 kbps），必须是 18 × baudrate 能整除 PCLK1 的值 
 mode：CAN_MODE_NORMAL = 0、CAN_MODE_LOOPBACK = 1、CAN_MODE_SILENT = 2、CAN_MODE_SILENT_LOOPBACK = 3 
 返回值：CAN_OK = 0 成功；CAN_ERR_PARAM = -2（baudrate 为 0）；CAN_ERR_BAUDRATE = -5（除不尽或分频超 1024） 
 【天问库源码】lib/APM32F1xx_CAN.h 
 /**
 * @brief CAN1 按波特率快捷初始化 (自动计算分频参数)
 * @param baudrate : 目标波特率 (如 500000, 250000, 125000, 100000)
 * @param mode : 工作模式
 * @note 采用 tsjw=1, tbs1=9, tbs2=8 (位时间 18 tq) 的配置
 * brp = PCLK1 / (18 * baudrate), 要求能整除, 否则返回 CAN_ERR_BAUDRATE
 * 常用波特率 (PCLK1=36MHz):
 * 500K -> brp=4, 250K -> brp=8, 125K -> brp=16, 100K -> brp=20
 */
CAN_Status CAN_InitBaudrate(uint32_t baudrate, CAN_Mode mode)
{
 uint32_t pclk1;
 uint32_t brp;
 const uint32_t total_tq = 18U; /* 1 + tbs1(9) + tbs2(8) */

 if (baudrate == 0U)
 {
 return CAN_ERR_PARAM;
 }

 pclk1 = CAN_GetPclk1();
 brp = pclk1 / (total_tq * baudrate);

 if (brp == 0U || brp > 1024U)
 {
 return CAN_ERR_BAUDRATE;
 }
 if (pclk1 % (total_tq * baudrate) != 0U)
 {
 return CAN_ERR_BAUDRATE; /* 无法精确分频 */
 }

 return CAN_Init(1U, 8U, 9U, (uint16_t)brp, mode);
}

/**
 * @brief CAN1 初始化 (完整位时序参数)
 * @param tsjw : 重新同步跳跃时间单元 1~4
 * @param tbs2 : 时间段2 时间单元 1~8
 * @param tbs1 : 时间段1 时间单元 1~16
 * @param brp : 波特率分频器 1~1024
 * @param mode : 工作模式
 * @note 位时间 = (1 + tbs1 + tbs2) 个 tq, 每个 tq = brp / PCLK1
 * 波特率 = PCLK1 / ((1 + tbs1 + tbs2) * brp)
 * 示例 (PCLK1=36MHz): CAN_Init(1, 8, 9, 4, CAN_MODE_NORMAL) -> 500Kbps
 * 36M / ((1+9+8) * 4) = 36M / 72 = 500K
 * @retval CAN_OK 成功; 其他 失败
 */
CAN_Status CAN_Init(uint8_t tsjw, uint8_t tbs2, uint8_t tbs1, uint16_t brp, CAN_Mode mode)
{
 if (tsjw == 0U || tbs2 == 0U || tbs1 == 0U || brp == 0U)
 {
 return CAN_ERR_PARAM;
 }

 /* 寄存器为"值-1"编码, 越界保护 */
 if (tsjw > 4U || tbs2 > 8U || tbs1 > 16U || brp > 1024U)
 {
 return CAN_ERR_PARAM;
 }

 tsjw -= 1U;
 tbs2 -= 1U;
 tbs1 -= 1U;
 brp -= 1U;

 CAN_EnableClock();
 CAN_ConfigPins();

 /* 进入初始化模式 (CAN_EnterInitMode 会先清除 SLEEP 位退出睡眠模式) */
 if (CAN_EnterInitMode() != CAN_OK)
 {
 return CAN_ERR_TIMEOUT;
 }

 /* MCR 配置: 禁止自动重传 (NART=1), 其余使用常用默认值 */
 CAN1->MCR = CAN_MCR_INRQ; /* 清除其余位, 仅保留 INRQ */
 CAN1->MCR |= CAN_MCR_NART; /* NART=1: 禁止自动重传 */

 /* BTR 配置: 模式 + 位时序 */
 CAN1->BTR = 0U;
 CAN_ConfigMode(mode);
 CAN1->BTR |= (uint32_t)tsjw << 24; /* SJW[1:0] */
 CAN1->BTR |= (uint32_t)tbs2 << 20; /* TS2[2:0] */
 CAN1->BTR |= (uint32_t)tbs1 << 16; /* TS1[3:0] */
 CAN1->BTR |= (uint32_t)brp << 0; /* BRP[9:0] */

 /* 退出初始化模式 */
 if (CAN_ExitInitMode() != CAN_OK)
 {
 return CAN_ERR_TIMEOUT;
 }

 /* 配置过滤器: 接收所有 ID */
 CAN_ConfigFilterAll();

 return CAN_OK;
}

/**
 * @brief 获取 CAN1 所在 APB1 总线的时钟 (PCLK1)
 * @note CAN 时钟 = PCLK1 (注意: 与定时器不同, APB1 预分频>1 时 CAN 不加倍)
 */
static uint32_t CAN_GetPclk1(void)
{
 uint32_t hclk = SystemCoreClock;
 uint32_t pclk1 = hclk;

 switch (RCC->CFGR & RCC_CFGR_PPRE1)
 {
 case RCC_CFGR_PPRE1_DIV2: pclk1 = hclk / 2U; break;
 case RCC_CFGR_PPRE1_DIV4: pclk1 = hclk / 4U; break;
 case RCC_CFGR_PPRE1_DIV8: pclk1 = hclk / 8U; break;
 case RCC_CFGR_PPRE1_DIV16: pclk1 = hclk / 16U; break;
 default: break;
 }

 return pclk1;
}

/**
 * @brief 使能 CAN1 及其 GPIO 时钟
 */
static void CAN_EnableClock(void)
{
 RCC->APB1ENR |= RCC_APB1ENR_CAN1EN; /* CAN1 时钟 (APB1) */
 RCC->APB2ENR |= RCC_APB2ENR_IOPAEN; /* GPIOA 时钟 (PA11/PA12) */
}

/**
 * @brief 配置 CAN1 引脚 (PA12=TX 复用推挽, PA11=RX 浮空输入)
 */
static void CAN_ConfigPins(void)
{
 pinMode(CAN_TX_GPIO_PIN, GPIO_Mode_AF_PP); /* TX: 复用推挽 */
 pinMode(CAN_RX_GPIO_PIN, GPIO_Mode_IN_FLOATING); /* RX: 浮空输入 */
}

/**
 * @brief 进入 CAN1 初始化模式
 * @retval CAN_OK / CAN_ERR_TIMEOUT
 */
static CAN_Status CAN_EnterInitMode(void)
{
 uint16_t i = 0;

 CAN1->MCR &= ~CAN_MCR_SLEEP; /* 清除睡眠请求 */
 CAN1->MCR |= CAN_MCR_INRQ; /* 请求进入初始化模式 */

 while ((CAN1->MSR & CAN_MSR_INAK) == 0U)
 {
 if (++i > 100U)
 {
 return CAN_ERR_TIMEOUT;
 }
 }

 return CAN_OK;
}

/**
 * @brief 退出 CAN1 初始化模式 (进入正常工作模式)
 * @retval CAN_OK / CAN_ERR_TIMEOUT
 */
static CAN_Status CAN_ExitInitMode(void)
{
 uint16_t i = 0;

 CAN1->MCR &= ~CAN_MCR_INRQ; /* 请求退出初始化模式 */

 while ((CAN1->MSR & CAN_MSR_INAK) != 0U)
 {
 if (++i > 0xFFF0U)
 {
 return CAN_ERR_TIMEOUT;
 }
 }

 return CAN_OK;
}

/**
 * @brief 配置 CAN1 工作模式位 (写入 BTR)
 */
static void CAN_ConfigMode(CAN_Mode mode)
{
 CAN1->BTR &= ~CAN_BTR_LBKM;
 CAN1->BTR &= ~CAN_BTR_SILM;

 if (mode == CAN_MODE_LOOPBACK)
 {
 CAN1->BTR |= CAN_BTR_LBKM;
 }
 else if (mode == CAN_MODE_SILENT)
 {
 CAN1->BTR |= CAN_BTR_SILM;
 }
 else if (mode == CAN_MODE_SILENT_LOOPBACK)
 {
 CAN1->BTR |= CAN_BTR_LBKM | CAN_BTR_SILM;
 }
 /* CAN_MODE_NORMAL: 两位均清零, 已在上面完成 */
}

/**
 * @brief 配置过滤器0: 32位标识符屏蔽模式, ID=0 / MASK=0 (接收所有 ID), 关联到 FIFO0
 * @note 默认配置, 让 CAN1 能收到任意 ID 的报文
 */
static void CAN_ConfigFilterAll(void)
{
 CAN1->FMR |= CAN_FMR_FINIT; /* 过滤器组进入初始化模式 */
 CAN1->FA1R &= ~(1U << 0); /* 禁用过滤器0 */
 CAN1->FS1R |= (1U << 0); /* 过滤器0: 32位 */
 CAN1->FM1R &= ~(1U << 0); /* 过滤器0: 标识符屏蔽模式 */
 CAN1->FFA1R &= ~(1U << 0); /* 过滤器0: 关联 FIFO0 */
 CAN1->sFilterRegister[0].FR1 = 0x00000000U; /* ID */
 CAN1->sFilterRegister[0].FR2 = 0x00000000U; /* MASK (0 = 不屏蔽, 全部通过) */
 CAN1->FA1R |= (1U << 0); /* 启用过滤器0 */
 CAN1->FMR &= ~CAN_FMR_FINIT; /* 退出过滤器初始化模式 */
} 
 【代码怎么走通】 
 ① 图形块先插一行 APM32F103xx_init()：开 GPIOA / GPIOB / GPIOC 与 AFIO 时钟，装 SysTick 1 ms 中断，再 __enable_irq()。它不改系统时钟 —— SystemInit 已把 HSE × 9 配到 72 MHz。 
 ② CAN_InitBaudrate 先挡 baudrate == 0，再用 CAN_GetPclk1() 按 RCC->CFGR 的 PPRE1 反推 PCLK1；本工程 APB1 不分频，得到 36 MHz。 
 ③ brp = 36e6 ÷ (18 × 125000) = 16。先查 brp 为 0 或超 1024，再查 36e6 % 2.25e6 是否为 0，两项都过才调 CAN_Init(1, 8, 9, 16, mode)。 
 ④ CAN_Init 把 tsjw / tbs2 / tbs1 / brp 各减 1 —— 寄存器是「值 − 1」编码；随后 CAN_EnableClock() 置 APB1ENR.CAN1EN 与 APB2ENR.IOPAEN。 
 ⑤ CAN_ConfigPins() 用 pinMode 把 PA12 写成复用推挽、PA11 写成浮空输入，对应 CRH 的 0x0B 与 0x04。 
 ⑥ CAN_EnterInitMode 清 SLEEP、置 INRQ，等 MSR.INAK 置位，最多 100 次；接着 CAN1->MCR 整寄存器赋成 INRQ（TTCM / ABOM / AWUM / RFLM / TXFP 全被清），再置 NART。 
 ⑦ BTR 清 0 后按 SJW<<24 | TS2<<20 | TS1<<16 | BRP 拼：SJW = 0、TS2 = 7、TS1 = 8、BRP = 15，合计 0x0078000F；位时间 = (1 + 9 + 8) × 16 ÷ 36 MHz = 8 µs，即 125 kbps。 
 ⑧ 清 INRQ 等 INAK 归零（最多 0xFFF0 次），最后 CAN_ConfigFilterAll 进过滤器初始化、把 0 号过滤器设成 32 位屏蔽模式、FR1 = FR2 = 0、挂 FIFO0 并使能。 
 【注意点】 
 125K 只是积木下拉里的一个值。36 MHz 下能整除的只有 1 M / 500 K / 250 K / 125 K / 100 K（brp 依次 2 / 4 / 8 / 16 / 20）；写 800 K 会直接返回 −5，而图形块把返回值丢了，表现为「初始化没生效、总线上一点动静都没有」。 
 这套库固定 NART = 1（禁止自动重传），且 MCR 是整寄存器赋值：TTCM / ABOM / AWUM / RFLM / TXFP 全为 0，总线错误不会自动恢复，FIFO 满时旧帧会被覆盖。 
 APM32F103xx_init 不配时钟，只开 GPIO 时钟和 SysTick。若工程里没有 SystemInit 把时钟配到 72 MHz，PCLK1 就不是 36 MHz，125K 也会跟着偏。 
 PA11 / PA12 与 USB 的 D− / D+ 共用。本库没做重映射（AFIO->MAPR 的 CAN_REMAP），要换到 PB8 / PB9 或 PD0 / PD1 必须自己加重映射，但库里的宏仍是 PA11 / PA12，会配错引脚。 
 CAN 必须外接收发器（TJA1050、SN65HVD230 等）：PA12 接 TXD、PA11 接 RXD。没有收发器时只有回环模式能自测，正常模式发不出任何波形。 
 第一行 APM32F103xx_init() 不是 CAN 库的函数，是框架启动函数；工程里若已调过它，手写时不要重复调，否则 SysTick 会被重装。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 RCC->APB2ENR.IOPAEN (b2) 
 1 
 开 GPIOA 时钟，PA11 / PA12 才配得动 
 
 RCC->APB2ENR.AFIOEN (b0) 
 1 
 开 AFIO 时钟（APM32F103xx_init 里置） 
 
 RCC->APB1ENR.CAN1EN (b25) 
 1 
 开 CAN1 时钟，挂在 APB1 
 
 GPIOA->CRH [15:12] 
 0x04 
 PA11 = 浮空输入（CAN_RX） 
 
 GPIOA->CRH [19:16] 
 0x0B 
 PA12 = 复用推挽 50 MHz（CAN_TX） 
 
 CAN1->MCR.INRQ (b0) 
 1 → 0 
 请求进入 / 退出初始化模式 
 
 CAN1->MCR.NART (b4) 
 1 
 禁止自动重传 
 
 CAN1->MSR.INAK (b0) 
 1 → 0 
 硬件确认已进入 / 已退出初始化 
 
 CAN1->BTR 
 0x0078000F 
 SJW = 1 tq、TS2 = 8 tq、TS1 = 9 tq、BRP = 16 
 
 CAN1->FMR.FINIT (b0) 
 1 → 0 
 过滤器进入 / 退出配置模式 
 
 CAN1->FS1R (b0) 
 1 
 0 号过滤器按 32 位工作 
 
 CAN1->FM1R (b0) 
 0 
 屏蔽模式（ID + MASK） 
 
 CAN1->FFA1R (b0) 
 0 
 0 号过滤器关联 FIFO0 
 
 CAN1->FA1R (b0) 
 1 
 使能 0 号过滤器 
 
 CAN1->sFilterRegister[0].FR1 / FR2 
 0 / 0 
 ID = 0、MASK = 0，全部通过 
 
 【换成 HAL 库怎么写】HAL 侧拆成 Init + ConfigFilter + Start 三步 
 CAN_HandleTypeDef hcan1;

static void can1_init(void)
{
 hcan1.Instance = CAN1;
 hcan1.Init.Prescaler = 16; /* 36MHz/(18*16) = 125K */
 hcan1.Init.Mode = CAN_MODE_NORMAL;
 hcan1.Init.SyncJumpWidth = CAN_SJW_1TQ;
 hcan1.Init.TimeSeg1 = CAN_BS1_9TQ;
 hcan1.Init.TimeSeg2 = CAN_BS2_8TQ;
 hcan1.Init.TimeTriggeredMode = DISABLE;
 hcan1.Init.AutoBusOff = DISABLE;
 hcan1.Init.AutoWakeUp = DISABLE;
 hcan1.Init.AutoRetransmission = DISABLE; /* DISABLE = 置 NART，与库一致 */
 hcan1.Init.ReceiveFifoLocked = DISABLE;
 hcan1.Init.TransmitFifoPriority = DISABLE;

 if (HAL_CAN_Init(&hcan1) != HAL_OK) { Error_Handler(); }

 CAN_FilterTypeDef f = {0};
 f.FilterBank = 0;
 f.FilterMode = CAN_FILTERMODE_IDMASK;
 f.FilterScale = CAN_FILTERSCALE_32BIT;
 f.FilterIdHigh = 0;
 f.FilterIdLow = 0;
 f.FilterMaskIdHigh = 0;
 f.FilterMaskIdLow = 0;
 f.FilterFIFOAssignment = CAN_FILTER_FIFO0;
 f.FilterActivation = CAN_FILTER_ENABLE;
 HAL_CAN_ConfigFilter(&hcan1, &f);

 HAL_CAN_Start(&hcan1); /* 清 INRQ，真正上线 */
}

void HAL_CAN_MspInit(CAN_HandleTypeDef *hcan)
{
 GPIO_InitTypeDef gpio = {0};
 if (hcan->Instance != CAN1) { return; }

 __HAL_RCC_CAN1_CLK_ENABLE();
 __HAL_RCC_GPIOA_CLK_ENABLE();

 gpio.Pin = GPIO_PIN_12; /* CAN_TX */
 gpio.Mode = GPIO_MODE_AF_PP;
 gpio.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &gpio);

 gpio.Pin = GPIO_PIN_11; /* CAN_RX */
 gpio.Mode = GPIO_MODE_INPUT;
 gpio.Pull = GPIO_NOPULL;
 gpio.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &gpio);
} 
 HAL_CAN_Init 只「进入」初始化模式，必须再调 HAL_CAN_Start 清 INRQ 才上线，这一点与 CAN_Init 自己退出不同。Prescaler 直接填 16（函数内部减 1），TimeSeg1 / TimeSeg2 填 CAN_BS1_9TQ / CAN_BS2_8TQ 宏而不是数字 9 / 8；AutoRetransmission 语义是反的，DISABLE 才等于本库的 NART = 1。 

### 2 CAN 发送数据，ID 0，数据来自数组 buf，长度 8 字节 
 【调用链速览】 
 积木「CAN 发送数据，ID 0 数据来自数组 buf 长度 8 字节」→ 生成 CAN_SendStd((uint32_t)(0), (uint8_t)(8), buf); 
 CAN_SendStd（lib/APM32F1xx_CAN.h:551）直接转 CAN_SendMsg(id, CAN_ID_STD, CAN_FRAME_DATA, len, data) 
 CAN_SendMsg（:508）挡 len > 8 与 data 为空，调 CAN_TxMsg 挑一个空闲邮箱 
 CAN_TxMsg（:250）写 TIR 的 STID / IDE / RTR、TDTR 的 DLC、TDLR / TDHR 的 8 个数据字节，最后置 TXRQ 
 CAN_SendMsg 用 CAN_TxStatus（:317）轮询 TSR 的 RQCP / TXOK / TME，读到 0x07 返回 CAN_OK 
 【积木】 
 把 buf 里的 8 个字节装进一个空闲发送邮箱，请求硬件按 125 kbps 发到总线上，并等这一帧发完再返回。 
 
 【图形块生成的源码】 
 CAN_SendStd((uint32_t)(0), (uint8_t)(8), buf); 
 【函数说明】 
 发送一帧标准数据帧：ID 固定 0、长度 8、数据取自 buf。阻塞到发送完成或轮询超时才返回，期间占满 CPU，不会让出给主循环。 
 id：标准标识符 0～0x7FF，积木填 0 
 len：数据长度 0～8，超过 8 直接返回 CAN_ERR_PARAM 
 data：数据缓冲，函数内部固定读 8 字节，所以 buf 至少要 8 字节 
 返回值：CAN_OK = 0；CAN_ERR_PARAM = -2；CAN_ERR_MAILBOX = -4（三个邮箱全忙）；CAN_ERR = -1（发送失败）；CAN_ERR_TIMEOUT = -3（轮询走完仍未完成） 
 【天问库源码】lib/APM32F1xx_CAN.h 
 /**
 * @brief 快捷发送: 标准数据帧
 * @param id : 标准标识符 (11位, 0~0x7FF)
 * @param len : 数据长度 0~8
 * @param data: 数据缓冲
 */
CAN_Status CAN_SendStd(uint32_t id, uint8_t len, uint8_t *data)
{
 return CAN_SendMsg(id, CAN_ID_STD, CAN_FRAME_DATA, len, data);
}

/**
 * @brief 发送一帧 CAN 报文 (通用)
 * @param id : 标识符 (标准11位 / 扩展29位, 由 ide 决定)
 * @param ide : CAN_ID_STD / CAN_ID_EXT
 * @param rtr : CAN_FRAME_DATA / CAN_FRAME_REMOTE
 * @param len : 数据长度 0~8 (远程帧建议为 0)
 * @param data : 数据缓冲 (至少 len 字节, 不足8字节时高位被忽略)
 * @retval CAN_OK 成功; CAN_ERR_MAILBOX 无空闲邮箱; CAN_ERR 发送失败
 */
CAN_Status CAN_SendMsg(uint32_t id, CAN_IDType ide, CAN_FrameType rtr,
 uint8_t len, uint8_t *data)
{
 uint8_t mbox;
 uint16_t t = 0;
 uint8_t sta;

 if (len > 8U || data == NULL)
 {
 return CAN_ERR_PARAM;
 }

 mbox = CAN_TxMsg(id, (uint8_t)ide, (uint8_t)rtr, len, data);
 if (mbox > 2U)
 {
 return CAN_ERR_MAILBOX;
 }

 /* 轮询发送完成 (NART=1 时发送失败也会很快结束) */
 while (t < 0xFFFU)
 {
 sta = CAN_TxStatus(mbox);
 if (sta == 0x07U) /* 发送成功: RQCP=1, TXOK=1, TME=1 */
 {
 return CAN_OK;
 }
 if ((sta & 0x01U) != 0U && (sta & 0x02U) == 0U)
 {
 /* RQCP=1 但 TXOK=0: 发送失败 */
 return CAN_ERR;
 }
 t++;
 }

 return CAN_ERR_TIMEOUT;
}

/**
 * @brief 装载一个发送邮箱并发送请求 (底层发送)
 * @param id : 标识符 (标准11位 / 扩展29位)
 * @param ide : 0 标准帧; 1 扩展帧
 * @param rtr : 0 数据帧; 1 远程帧
 * @param len : 数据长度 (0~8)
 * @param data : 数据指针 (len < 8 时不足部分被忽略)
 * @retval 0~2 : 已分配的邮箱号; 0xFF: 无空闲邮箱
 */
static uint8_t CAN_TxMsg(uint32_t id, uint8_t ide, uint8_t rtr, uint8_t len, uint8_t *data)
{
 uint8_t mbox;

 if (data == NULL)
 {
 return 0xFF;
 }

 /* 选择空闲邮箱: TME0=bit26, TME1=bit27, TME2=bit28 */
 if ((CAN1->TSR & CAN_TSR_TME0) != 0U)
 {
 mbox = 0;
 }
 else if ((CAN1->TSR & CAN_TSR_TME1) != 0U)
 {
 mbox = 1;
 }
 else if ((CAN1->TSR & CAN_TSR_TME2) != 0U)
 {
 mbox = 2;
 }
 else
 {
 return 0xFF; /* 三个邮箱全忙 */
 }

 CAN1->sTxMailBox[mbox].TIR = 0U; /* 清除邮箱寄存器 */

 if (ide == 0U) /* 标准帧: STID[31:21] */
 {
 id &= 0x7FFU;
 id <<= 21;
 }
 else /* 扩展帧: EXID[31:3] */
 {
 id &= 0x1FFFFFFFU;
 id <<= 3;
 }

 CAN1->sTxMailBox[mbox].TIR |= id;
 CAN1->sTxMailBox[mbox].TIR |= (uint32_t)ide << 2; /* IDE bit2 */
 CAN1->sTxMailBox[mbox].TIR |= (uint32_t)rtr << 1; /* RTR bit1 */

 len &= 0x0FU;
 CAN1->sTxMailBox[mbox].TDTR &= ~(0x0FU << 0);
 CAN1->sTxMailBox[mbox].TDTR |= len; /* DLC[3:0] */

 /* 装载数据 (小端序: data[0] 最低字节) */
 CAN1->sTxMailBox[mbox].TDLR = (((uint32_t)data[3] << 24) |
 ((uint32_t)data[2] << 16) |
 ((uint32_t)data[1] << 8) |
 ((uint32_t)data[0]));
 CAN1->sTxMailBox[mbox].TDHR = (((uint32_t)data[7] << 24) |
 ((uint32_t)data[6] << 16) |
 ((uint32_t)data[5] << 8) |
 ((uint32_t)data[4]));

 CAN1->sTxMailBox[mbox].TIR |= (1U << 0); /* TXRQ: 请求发送 */
 return mbox;
}

/**
 * @brief 查询发送邮箱状态
 * @param mbox : 邮箱号 0~2
 * @retval 0x00: 发送中; 0x05: 发送失败; 0x07: 发送成功
 */
static uint8_t CAN_TxStatus(uint8_t mbox)
{
 uint8_t sta = 0;

 /* 目标: RQCPx -> sta bit0, TXOKx -> sta bit1, TMEx -> sta bit2, 成功 = 0x07 */
 switch (mbox)
 {
 case 0:
 sta |= CAN1->TSR & CAN_TSR_RQCP0; /* RQCP0: bit0 -> bit0 */
 sta |= CAN1->TSR & CAN_TSR_TXOK0; /* TXOK0: bit1 -> bit1 */
 sta |= (CAN1->TSR & CAN_TSR_TME0) >> 24; /* TME0: bit26 -> bit2 */
 break;

 case 1:
 sta |= (CAN1->TSR & CAN_TSR_RQCP1) >> 8; /* RQCP1: bit8 -> bit0 */
 sta |= (CAN1->TSR & CAN_TSR_TXOK1) >> 8; /* TXOK1: bit9 -> bit1 */
 sta |= (CAN1->TSR & CAN_TSR_TME1) >> 25; /* TME1: bit27 -> bit2 */
 break;

 case 2:
 sta |= (CAN1->TSR & CAN_TSR_RQCP2) >> 16; /* RQCP2: bit16 -> bit0 */
 sta |= (CAN1->TSR & CAN_TSR_TXOK2) >> 16; /* TXOK2: bit17 -> bit1 */
 sta |= (CAN1->TSR & CAN_TSR_TME2) >> 26; /* TME2: bit28 -> bit2 */
 break;

 default:
 sta = 0x05; /* 邮箱号非法, 视为失败 */
 break;
 }

 return sta;
} 
 【代码怎么走通】 
 ① CAN_SendStd 只做一次转发，把 ide = CAN_ID_STD（0）、rtr = CAN_FRAME_DATA（0）写死，所以积木里看不到帧类型选项。 
 ② CAN_SendMsg 先挡 len > 8 与 data == NULL，都返回 CAN_ERR_PARAM；再调 CAN_TxMsg 选邮箱。 
 ③ CAN_TxMsg 依次看 TSR 的 TME0 / TME1 / TME2，三个都忙返回 0xFF，CAN_SendMsg 把它转成 CAN_ERR_MAILBOX（−4）。 
 ④ 选中邮箱后先把 TIR 整寄存器清 0（连 TXRQ 一起清），再写 id << 21 进 STID[31:21]、IDE 写 bit2、RTR 写 bit1。 
 ⑤ TDTR 的 DLC[3:0] 写 len；TDLR 装 data[0..3]、TDHR 装 data[4..7]，按小端拼装。 
 ⑥ 最后 TIR |= TXRQ（bit0），硬件开始仲裁与发送，函数把邮箱号 0～2 返回给 CAN_SendMsg。 
 ⑦ CAN_SendMsg 用 t < 0xFFF 轮询 CAN_TxStatus：读到 0x07（RQCP = 1、TXOK = 1、TME = 1）返回 CAN_OK；RQCP = 1 但 TXOK = 0 立即返回 CAN_ERR；4095 次走完仍未完成返回 CAN_ERR_TIMEOUT。 
 【注意点】 
 积木参数顺序是「ID → 数组 → 长度」，生成代码是「id → 长度 → 数组」，手写时按代码顺序，别照积木排。 
 返回值被图形块丢掉了：邮箱全忙（−4）、无 ACK（−1）、超时（−3）三种失败在主流程里都看不见。 
 0xFFF 是空转次数不是毫秒。125K 下 8 字节标准帧约 0.9 ms，已经接近轮询上限；总线有仲裁或错误时容易返回 −3，而帧可能已经发出去了，不能把 −3 当成「没发」。 
 NART = 1：第一次发送若没有节点应答，TXOK = 0，函数立刻返回 −1，硬件不会重试。 
 data 必须至少 8 字节：函数无条件读 data[0..7] 拼 TDLR / TDHR，传 2 字节数组会越界读。 
 三个邮箱共用，连发三帧后第四帧若前一帧还没发完就返回 −4；主循环里连发要留间隔或查空闲邮箱。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 CAN1->TSR.TME0 / TME1 / TME2 (b26/27/28) 
 1 
 对应邮箱为空，可装新帧 
 
 CAN1->sTxMailBox[n].TIR.STID[31:21] 
 id << 21 
 标准标识符 
 
 CAN1->sTxMailBox[n].TIR.IDE (b2) 
 0 
 标准帧 
 
 CAN1->sTxMailBox[n].TIR.RTR (b1) 
 0 
 数据帧 
 
 CAN1->sTxMailBox[n].TIR.TXRQ (b0) 
 1 
 请求发送 
 
 CAN1->sTxMailBox[n].TDTR.DLC[3:0] 
 8 
 数据长度 
 
 CAN1->sTxMailBox[n].TDLR 
 data[3:0] 
 前 4 个字节 
 
 CAN1->sTxMailBox[n].TDHR 
 data[7:4] 
 后 4 个字节 
 
 CAN1->TSR.RQCPn / TXOKn / TMEn 
 1 / 1 / 1 
 发送完成三件套，合计 0x07 
 
 【换成 HAL 库怎么写】HAL_CAN_AddTxMessage 只装邮箱，不等发完 
 uint8_t can_send(uint32_t id, uint8_t *buf, uint8_t len)
{
 CAN_TxHeaderTypeDef tx = {0};
 uint32_t mailbox;

 tx.StdId = id;
 tx.ExtId = 0;
 tx.IDE = CAN_ID_STD;
 tx.RTR = CAN_RTR_DATA;
 tx.DLC = len;
 tx.TransmitGlobalTime = DISABLE;

 if (HAL_CAN_AddTxMessage(&hcan1, &tx, buf, &mailbox) != HAL_OK)
 {
 return 1; /* 三个邮箱全忙 */
 }

 /* HAL 是异步提交，要等这一帧真正发完得自己查 */
 while (HAL_CAN_IsTxMessagePending(&hcan1, mailbox)) { }

 return 0;
} 
 HAL_CAN_AddTxMessage 装邮箱、置 TXRQ 就返回，不等发送完成；本库的 CAN_SendMsg 自带轮询。要等价行为必须用 HAL_CAN_IsTxMessagePending（或 GetTxMailboxesFreeLevel）自己等，并且要加超时，否则总线断开时会死等。另外 aData 同样固定读 8 字节，与 DLC 无关。 

### 3 CAN 接收 ID 0 的数据，存入数组 buf 
 【调用链速览】 
 积木「CAN 接收 ID 0 的数据，存入数组 buf」→ 生成 CAN_ReceiveMsg((uint32_t)(0), buf); 
 CAN_ReceiveMsg（lib/APM32F1xx_CAN.h:611）先查 CAN_PendingMsg(CAN_FIFO0)，即 RF0R 的 FMP0 
 FIFO0 有报文才调 CAN_RxMsg（:359），读 RIR / RDTR / RDLR / RDHR 解出 id、ide、rtr、len、data 
 CAN_RxMsg 末尾置 RF0R.RFOM0 释放输出邮箱，FIFO 才能收下一帧 
 回到 CAN_ReceiveMsg 比对 id、ide == 0、rtr == 0，不符就把 len 清 0 返回 
 【积木】 
 从 FIFO0 取一帧，只有 ID 等于 0 的标准数据帧才把数据留下，其余读完即丢。 
 
 【图形块生成的源码】 
 CAN_ReceiveMsg((uint32_t)(0), buf); 
 【函数说明】 
 轮询式接收：先看 FIFO0 有没有报文，有就取一帧并按 ID / 帧型过滤。返回实际数据长度，0 表示这一轮没拿到可用帧。 
 id：期望的标准标识符，积木填 0 
 buf：输出缓冲，至少 8 字节 
 返回值：1～8 = 实际长度；0 = FIFO 空 / ID 不符 / 非标准帧 / 非数据帧 
 【天问库源码】lib/APM32F1xx_CAN.h 
 /**
 * @brief 轮询接收指定 ID 的标准数据帧 (兼容原 can_receive_msg 接口)
 * @param id : 期望的标准 ID
 * @param buf : 数据缓冲 (至少 8 字节)
 * @retval 0 : 无数据或 ID/帧类型不匹配
 * @retval 1~8 : 实际接收到的数据长度
 */
uint8_t CAN_ReceiveMsg(uint32_t id, uint8_t *buf)
{
 uint32_t rid = 0;
 uint8_t ide, rtr, len = 0;

 if (buf == NULL)
 {
 return 0;
 }
 if (CAN_PendingMsg(CAN_FIFO0) == 0U)
 {
 return 0; /* FIFO0 无报文 */
 }

 CAN_RxMsg(0U, &rid, &ide, &rtr, &len, buf);

 if (rid != id || ide != 0U || rtr != 0U) /* ID不符 / 非标准帧 / 非数据帧 */
 {
 len = 0;
 }

 return len;
}

/**
 * @brief 从指定 FIFO 读取一帧报文 (底层接收, 会释放该 FIFO 的输出邮箱)
 * @param fifox : 0 / 1
 * @param id : 输出标识符
 * @param ide : 输出 0标准 / 1扩展
 * @param rtr : 输出 0数据 / 1远程
 * @param len : 输出数据长度
 * @param data : 输出数据缓冲 (至少 8 字节)
 */
static void CAN_RxMsg(uint8_t fifox, uint32_t *id, uint8_t *ide, uint8_t *rtr,
 uint8_t *len, uint8_t *data)
{
 *ide = (uint8_t)((CAN1->sFIFOMailBox[fifox].RIR & 0x04U) >> 2); /* IDE bit2 */

 if (*ide == 0U)
 {
 *id = CAN1->sFIFOMailBox[fifox].RIR >> 21; /* 标准帧 STID */
 }
 else
 {
 *id = CAN1->sFIFOMailBox[fifox].RIR >> 3; /* 扩展帧 EXID */
 }

 *rtr = (uint8_t)((CAN1->sFIFOMailBox[fifox].RIR & 0x02U) >> 1); /* RTR bit1 */
 *len = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDTR & 0x0FU); /* DLC */

 data[0] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDLR >> 0) & 0xFFU;
 data[1] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDLR >> 8) & 0xFFU;
 data[2] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDLR >> 16) & 0xFFU;
 data[3] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDLR >> 24) & 0xFFU;
 data[4] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDHR >> 0) & 0xFFU;
 data[5] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDHR >> 8) & 0xFFU;
 data[6] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDHR >> 16) & 0xFFU;
 data[7] = (uint8_t)(CAN1->sFIFOMailBox[fifox].RDHR >> 24) & 0xFFU;

 /* 释放 FIFO 输出邮箱, 让出空间接收下一帧 */
 if (fifox == 0U)
 {
 CAN1->RF0R |= CAN_RF0R_RFOM0;
 }
 else
 {
 CAN1->RF1R |= CAN_RF1R_RFOM1;
 }
}

/**
 * @brief 查询 FIFO 中待接收报文数
 * @param fifox : CAN_FIFO0 / CAN_FIFO1
 * @retval 0~3
 */
uint8_t CAN_PendingMsg(CAN_FIFONum fifox)
{
 if (fifox == CAN_FIFO0)
 {
 return (uint8_t)(CAN1->RF0R & 0x03U);
 }
 else
 {
 return (uint8_t)(CAN1->RF1R & 0x03U);
 }
} 
 【代码怎么走通】 
 ① buf == NULL 直接返回 0；CAN_PendingMsg(CAN_FIFO0) 读 RF0R 低两位 FMP0，为 0 表示没有报文，返回 0。 
 ② CAN_RxMsg 先读 RIR 的 IDE（bit2）判断标准帧还是扩展帧，再分别右移 21 或 3 取 ID；RTR 取 bit1，DLC 取 RDTR[3:0]。 
 ③ 8 个数据字节从 RDLR / RDHR 按字节拆出，data[0] 是第一个字节。 
 ④ 读完立刻置 RFOM0 释放邮箱；不释放的话 FMP0 不减，下一帧进不来。 
 ⑤ 回到 CAN_ReceiveMsg：rid 不等于参数 id，或 ide != 0，或 rtr != 0，就把 len 清 0。 
 ⑥ 返回 len：匹配给 1～8，不匹配给 0。不匹配的帧已经被读走并释放，等于丢弃。 
 【注意点】 
 返回值 0 有四种含义（FIFO 空、ID 不符、扩展帧、远程帧），函数不区分；调试时先确认过滤器是不是全通过，否则分不清是没收到还是被过滤。 
 过滤器 FR1 = FR2 = 0 是「全通过」，别的 ID 也会进 FIFO，被这里读出来再丢掉 —— 高负载总线上会白占 CPU 和 FIFO 深度。 
 一次只取一帧，FIFO 深度 3；主循环慢于报文速率时会丢帧，因为 RFLM = 0 时 FIFO 满就覆盖旧帧。 
 buf 必须 ≥ 8 字节：CAN_RxMsg 无条件写 data[0..7]，与 DLC 无关。 
 不要与块 4 的中断接收同时用：两边都读 FIFO0，谁先读谁拿走，另一路会丢帧。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 CAN1->RF0R.FMP0[1:0] (b1:0) 
 0～3 
 FIFO0 待处理报文数 
 
 CAN1->RF0R.FULL0 (b3) 
 1 
 FIFO0 已满（3 帧） 
 
 CAN1->RF0R.FOVR0 (b4) 
 1 
 FIFO0 溢出，旧帧被覆盖 
 
 CAN1->RF0R.RFOM0 (b5) 
 1 
 释放输出邮箱，FMP0 减一 
 
 CAN1->sFIFOMailBox[0].RIR.STID[31:21] 
 id 
 标准标识符 
 
 CAN1->sFIFOMailBox[0].RIR.IDE (b2) / RTR (b1) 
 0 / 0 
 标准数据帧 
 
 CAN1->sFIFOMailBox[0].RDTR.DLC[3:0] 
 0～8 
 数据长度 
 
 CAN1->sFIFOMailBox[0].RDLR / RDHR 
 data[3:0] / data[7:4] 
 数据字节 
 
 【换成 HAL 库怎么写】HAL 用 GetRxFifoFillLevel + GetRxMessage 两步 
 uint8_t can_receive(uint32_t id, uint8_t *buf)
{
 CAN_RxHeaderTypeDef rx;

 if (HAL_CAN_GetRxFifoFillLevel(&hcan1, CAN_RX_FIFO0) == 0)
 {
 return 0;
 }
 if (HAL_CAN_GetRxMessage(&hcan1, CAN_RX_FIFO0, &rx, buf) != HAL_OK)
 {
 return 0;
 }
 if (rx.IDE != CAN_ID_STD || rx.RTR != CAN_RTR_DATA || rx.StdId != id)
 {
 return 0; /* 帧已取走并释放，等于丢弃 */
 }
 return (uint8_t)rx.DLC;
} 
 HAL 的 GetRxMessage 一次取一帧并自动释放 FIFO，语义与 CAN_RxMsg 相同；ID 比对仍要自己写，HAL 只按过滤器收。 

### 4 CAN 收到数据时 自动执行 
 【调用链速览】 
 积木「CAN 收到数据时 自动执行」→ 生成 3 个全局变量、APM32_CAN_RxCallback 与 CAN_AttachInterrupt(APM32_CAN_RxCallback); 
 CAN_AttachInterrupt（lib/APM32F1xx_CAN.h:640）存下回调指针，再置 CAN1->IER.FMPIE0（bit0） 
 接着 NVIC_SetPriority(USB_LP_CAN1_RX0_IRQn, 1) 与 NVIC_EnableIRQ，打开第 20 号中断 
 收到帧时硬件进 USB_LP_CAN1_RX0_IRQHandler（:670），先看 RF0R 的 FMP0 是否为 0 
 有报文就 CAN_RxMsg 取一帧，再把 id / ide / rtr / len / rxbuf 交给 can_rx0_callback 
 【积木】 
 把「收到一帧」变成自动动作：挂一个回调，中断里把 ID、长度和数据抄进三个全局变量。 
 
 【图形块生成的源码】 
 volatile uint32_t can_rx_id = 0;
volatile uint8_t can_rx_len = 0;
volatile uint8_t can_rx_data[8] = {0};

void APM32_CAN_RxCallback(uint32_t id, uint8_t ide, uint8_t rtr, uint8_t len, uint8_t *data) {
 can_rx_id = id;
 can_rx_len = len;
 for (uint8_t i = 0; i < len && i < 8; i++) can_rx_data[i] = data[i];
}
CAN_AttachInterrupt(APM32_CAN_RxCallback); 
 【函数说明】 
 注册 FIFO0 接收回调并打开对应中断。此后每收到一帧，回调在中断上下文被调用一次，参数是这一帧的 ID、帧型、长度和数据指针。 
 callback：回调函数，原型 void (*)(uint32_t id, uint8_t ide, uint8_t rtr, uint8_t len, uint8_t *data) 
 返回值：无；callback 传 NULL 时直接返回，不开中断 
 回调里的 data 指向 ISR 栈上的 rxbuf[8]，只在回调执行期间有效，要留存必须自己拷贝 
 【天问库源码】lib/APM32F1xx_CAN.h 
 volatile static CAN_RxCallback can_rx0_callback = NULL;

/**
 * @brief 注册 RX0 接收回调并使能 FIFO0 接收中断
 * @param callback : 回调函数, 在中断中调用 (函数内禁止阻塞操作)
 * @note 使用 USB_LP_CAN1_RX0_IRQn (20), 与 USB 低优先级中断共享
 */
void CAN_AttachInterrupt(CAN_RxCallback callback)
{
 if (callback == NULL)
 {
 return;
 }

 can_rx0_callback = callback;
 CAN1->IER |= CAN_IER_FMPIE0; /* FIFO0 消息挂起中断 */
 NVIC_SetPriority(USB_LP_CAN1_RX0_IRQn, 1);
 NVIC_EnableIRQ(USB_LP_CAN1_RX0_IRQn);
}

/**
 * @brief CAN1 RX0 接收中断服务函数 (与 USB 低优先级中断共享)
 */
void USB_LP_CAN1_RX0_IRQHandler(void)
{
 uint8_t rxbuf[8];
 uint32_t id;
 uint8_t ide, rtr, len;

 if ((CAN1->RF0R & CAN_RF0R_FMP0) != 0U) /* FIFO0 有报文挂起 */
 {
 CAN_RxMsg(0U, &id, &ide, &rtr, &len, rxbuf);
 if (can_rx0_callback != NULL)
 {
 can_rx0_callback(id, ide, rtr, len, rxbuf);
 }
 }
} 
 【代码怎么走通】 
 ① CAN_AttachInterrupt 先判 callback == NULL，是就返回，不报错也不开中断。 
 ② 把指针存进 can_rx0_callback，再置 IER.FMPIE0（bit0），允许 FIFO0 消息挂起中断。 
 ③ NVIC_SetPriority(USB_LP_CAN1_RX0_IRQn, 1) 写 NVIC->IP[20]，NVIC_EnableIRQ 置 NVIC->ISER[0] 的 bit20。 
 ④ 中断进来先看 RF0R.FMP0 是否非 0；为 0 说明是别的原因进来的，直接退出。 
 ⑤ 有报文就 CAN_RxMsg(0, ...) 取一帧（内部会释放 FIFO），再把 5 个参数交给回调。 
 ⑥ 回调把 id 存进 can_rx_id、len 存进 can_rx_len，再按 min(len, 8) 把数据拷进 can_rx_data。 
 【注意点】 
 回调在中断里跑，不能 delay、不能打印、不能长循环。生成代码只做两次赋值和最多 8 次拷贝，这个量级合适；自己要往里加判断要控制耗时。 
 与 USB 共用中断向量：本库直接定义了 USB_LP_CAN1_RX0_IRQHandler，工程里若另有 USB 库的同名处理函数会链接冲突，只能二选一，或在同一个 handler 里分发。 
 can_rx0_callback 是头文件里的 static 变量，CAN_AttachInterrupt 等函数也是头文件里的非 static 定义：只能在一个 .cpp 里 include；多个 .cpp 包含会出现重复定义，回调里读到的指针也可能不是同一个。 
 三个全局变量是 volatile 但没有临界区保护：主循环读 can_rx_len 与读 can_rx_data 之间可能被新帧打断，长度和数据会错配。要成组使用，读之前 __disable_irq()，读完再开。 
 只挂 FIFO0，扩展帧和远程帧也会触发回调；回调参数里有 ide / rtr，但生成的回调没保存这两个，事后无法区分帧型。 
 重复调用只会覆盖回调指针，中断不会重复使能，没有副作用；不注销就一直收（注销用 CAN_DetachInterrupt）。 
 DLC 编码 9～15 在经典 CAN 里表示 8 字节，CAN_RxMsg 直接取 RDTR[3:0]，所以回调收到的 len 可能是 9～15；生成的 for 循环用 i < len && i < 8 兜住了数组，但 can_rx_len 会原样存下 9～15。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 CAN1->IER.FMPIE0 (b0) 
 1 
 FIFO0 消息挂起中断使能 
 
 CAN1->RF0R.FMP0[1:0] (b1:0) 
 1～3 
 触发中断的条件 
 
 NVIC->ISER[0] bit20 
 1 
 使能 USB_LP_CAN1_RX0_IRQn（20） 
 
 NVIC->IP[20] 
 0x10 
 抢占优先级 1（4 位优先级，左移 4 位） 
 
 CAN1->sFIFOMailBox[0].RIR / RDTR / RDLR / RDHR 
 — 
 中断里取帧的源 
 
 CAN1->RF0R.RFOM0 (b5) 
 1 
 释放邮箱，FMP0 减一 
 
 【换成 HAL 库怎么写】HAL 的分发在 HAL_CAN_IRQHandler 里，用户只重写回调 
 /* MspInit 里加 NVIC，块 1 的 MspInit 末尾补这三行 */
HAL_NVIC_SetPriority(USB_LP_CAN1_RX0_IRQn, 1, 0);
HAL_NVIC_EnableIRQ(USB_LP_CAN1_RX0_IRQn);

/* 启动之后打开 FIFO0 挂起中断，等价于 CAN1->IER |= FMPIE0 */
HAL_CAN_ActivateNotification(&hcan1, CAN_IT_RX_FIFO0_MSG_PENDING);

/* 中断入口交给 HAL 分发 */
void USB_LP_CAN1_RX0_IRQHandler(void)
{
 HAL_CAN_IRQHandler(&hcan1);
}

/* 真正的取帧动作在回调里，HAL 不会替你读 FIFO */
void HAL_CAN_RxFifo0MsgPendingCallback(CAN_HandleTypeDef *hcan)
{
 CAN_RxHeaderTypeDef rx;
 uint8_t data[8];

 if (HAL_CAN_GetRxMessage(hcan, CAN_RX_FIFO0, &rx, data) != HAL_OK)
 {
 return;
 }

 can_rx_id = rx.StdId;
 can_rx_len = (uint8_t)rx.DLC;
 for (uint8_t i = 0; i < rx.DLC && i < 8; i++)
 {
 can_rx_data[i] = data[i];
 }
} 
 HAL 把「判断中断源 + 释放 FIFO」放进 HAL_CAN_IRQHandler，回调里必须自己调 GetRxMessage 取帧；不取的话 FMP0 不减，中断会一直重进。本库的 ISR 已经替你取了帧再回调，这是两套实现最大的差别。 

### 5 最近收到的 CAN 帧编号 
 【调用链速览】 
 积木「最近收到的 CAN 帧编号」→ 生成 can_rx_id，只读全局变量，不调任何库函数 
 变量的赋值发生在块 4 的回调里：can_rx_id = id; 
 中断里写、主循环里读，类型是 volatile uint32_t 
 【积木】 
 读出最近一帧的标识符，也就是块 4 中断里保存下来的那个 32 位数值。 
 
 【图形块生成的源码】 
 can_rx_id 
 【函数说明】 
 没有函数调用，只有一次变量读取：返回块 4 回调保存的 ID。从未收到过帧时返回初值 0。 
 无参数。 
 返回值：uint32_t，最近一帧的标识符；初值 0。 
 【天问库源码】图形块生成的变量与回调（lib/APM32F1xx_CAN.h 里没有对应函数） 
 /* 图形块生成的变量定义（块 4 同组） */
volatile uint32_t can_rx_id = 0;

/* 赋值发生在块 4 的 APM32_CAN_RxCallback 里 */
can_rx_id = id;

/* 本积木读的就是它 */
can_rx_id 
 【代码怎么走通】 
 ① 回调参数 id 由 ISR 从 RIR 解出：标准帧取 STID[31:21]，扩展帧取 EXID[31:3]。 
 ② ISR 把 id 传进 APM32_CAN_RxCallback，回调第一句就是 can_rx_id = id。 
 ③ 积木读 can_rx_id，取到的就是这一次写入的值，类型 uint32_t。 
 【注意点】 
 volatile 只保证每次都从内存读，不保证「读完不会被新帧改」：ID 与数据要配对，应在同一段临界区里读，否则可能拿到新帧 ID 配旧帧数据。 
 分不清标准帧和扩展帧：回调收到的 ide 没有保存，0 既可能是标准帧 ID 0，也可能是从未收到过帧。 
 只在收到帧时更新，不会自动清零；要判断「有没有新帧」得自己加序号或标志。 
 变量的写入发生在中断里，主循环只读；如果主循环里也写（比如手动清零），要关中断保护。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 无寄存器访问 
 — 
 只读 RAM 变量 
 
 值的来源：CAN1->sFIFOMailBox[0].RIR 
 — 
 块 4 的 ISR 从这里解出 id 再写入变量 
 
 【换成 HAL 库怎么写】HAL 侧同样是一个变量，在回调里存 rx.StdId 
 /* 块 4 的 HAL 回调里已经存过，这里只是取值 */
can_rx_id = rx.StdId; /* 标准帧 */
/* 扩展帧用 rx.ExtId，两者靠 rx.IDE 区分 */ 
 HAL 不提供「最近一帧」这类缓存，只有 RxHeader；要留存必须自己定义变量，与天问库做法一致。 

### 6 最近收到的 CAN 数据长度 
 【调用链速览】 
 积木「最近收到的 CAN 数据长度」→ 生成 can_rx_len，只读全局变量 
 变量的赋值在块 4 的回调里：can_rx_len = len; 
 len 由 ISR 从 RDTR 的 DLC[3:0] 取出，0～15，经典 CAN 里 9～15 表示 8 字节 
 【积木】 
 读出最近一帧的数据字节数，供主循环决定后续处理几个字节。 
 
 【图形块生成的源码】 
 can_rx_len 
 【函数说明】 
 没有函数调用，只读块 4 回调保存的长度值。返回的是 DLC 原始编码，不是「实际拷进数组的字节数」。 
 无参数。 
 返回值：uint8_t，最近一帧的 DLC，0～15；从未收到帧时为 0。 
 【天问库源码】图形块生成的变量与回调（lib/APM32F1xx_CAN.h 里没有对应函数） 
 /* 图形块生成的变量定义（块 4 同组） */
volatile uint8_t can_rx_len = 0;

/* 赋值发生在块 4 的 APM32_CAN_RxCallback 里 */
can_rx_len = len;

/* 本积木读的就是它 */
can_rx_len 
 【代码怎么走通】 
 ① CAN_RxMsg 用 RDTR & 0x0F 取 DLC，赋给局部 len。 
 ② ISR 把 len 传进回调，回调第二句 can_rx_len = len。 
 ③ 积木读 can_rx_len；生成的回调只拷 min(len, 8) 个字节，但长度原样保存。 
 【注意点】 
 DLC 可以是 9～15：经典 CAN 里这几个编码按 8 字节处理，但 can_rx_len 会存下 9～15，用它做循环上限会读数组越界，必须先 min(len, 8)。 
 数据数组固定 8 字节，len < 8 时后面的字节保留上一帧的旧值，不能靠长度以外的方式判断有效数据。 
 与 ID 一样没有临界区：先读长度再读数据，中间可能被新帧改掉。 
 远程帧的 DLC 表示请求长度而不是实际数据，但本库的回调不保存 rtr，事后分不清。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 无寄存器访问 
 — 
 只读 RAM 变量 
 
 值的来源：CAN1->sFIFOMailBox[0].RDTR.DLC[3:0] 
 0～15 
 块 4 的 ISR 从这里取长度 
 
 【换成 HAL 库怎么写】HAL 侧取 rx.DLC，注意它也是原始编码 
 /* 块 4 的 HAL 回调里已经存过，这里只是取值 */
can_rx_len = (uint8_t)rx.DLC; /* 0~15，9~15 按 8 字节处理 */ 
 HAL 的 CAN_RxHeaderTypeDef.DLC 同样是 RDTR[3:0] 原值，不做 9～15 的归并，判断时要自己限制到 8。 

### 7 最近收到的 CAN 数据第 1 个字节 
 【调用链速览】 
 积木「最近收到的 CAN 数据第 1 个字节」→ 生成 can_rx_data[(uint8_t)((1) - 1)] 
 数组在块 4 里定义：volatile uint8_t can_rx_data[8]，回调按 min(len, 8) 逐个拷贝 
 积木只做下标访问，序号从 1 开始，1 对应下标 0 
 【积木】 
 读出最近一帧里 指定 序号的数据字节，序号从 1 开始计数。 
 
 【图形块生成的源码】 
 can_rx_data[(uint8_t)((1) - 1)] 
 【函数说明】 
 没有函数调用：把积木 里 的序号减 1 当作数组下标，直接读 can_rx_data。越界与否完全取决于积木填的序号，代码里没有任何范围检查。 
 序号：积木里填 1～8，1 表示第一个字节（下标 0）；填 0 会算出 255。 
 返回值：uint8_t，对应字节；该帧长度不足时读到的是上一帧残留值。 
 【天问库源码】图形块生成的变量与回调（lib/APM32F1xx_CAN.h 里没有对应函数） 
 /* 图形块生成的数组定义（块 4 同组） */
volatile uint8_t can_rx_data[8] = {0};

/* 赋值发生在块 4 的 APM32_CAN_RxCallback 里 */
for (uint8_t i = 0; i < len && i < 8; i++) can_rx_data[i] = data[i];

/* 本积木：序号 1 → 下标 0 */
can_rx_data[(uint8_t)((1) - 1)] 
 【代码怎么走通】 
 ① 回调把 ISR 栈上的 rxbuf 逐个拷进 can_rx_data，最多 8 个。 
 ② 积木把填的序号减 1 得到下标：填 1 得 0、填 8 得 7。 
 ③ 直接返回该下标的字节，不检查序号范围，也不检查这一帧长度够不够。 
 【注意点】 
 序号从 1 开始且不减范围：填 0 时 (uint8_t)(0 - 1) = 255，越界读到数组外的 RAM；填大于 8 同样越界，读到的内容不可预期。 
 can_rx_data 是 8 字节定长，帧长小于序号时读到的是上一帧留下的旧值，不是 0。 
 中断可能正在写数组：读一个字节本身是原子的，但要「ID + 长度 + 多个字节」成套使用，仍要在临界区里读。 
 想一次取完 8 字节，用块 3 的 CAN_ReceiveMsg 或自己在回调里再拷一份，不要连调 8 次这个积木。 
 【寄存器落点】这一段源码最终拨动的开关 
 寄存器 / 位 
 值 
 作用 
 
 无寄存器访问 
 — 
 只读 RAM 数组 
 
 值来自：CAN1->sFIFOMailBox[0].RDLR / RDHR 
 — 
 块 4 的 ISR 拆字节后拷入数组 
 
 【换成 HAL 库怎么写】HAL 侧就是数组下标，序号减一自己保证范围 
 /* 块 4 的 HAL 回调里已经拷过，这里按下标取 */
uint8_t b = can_rx_data[n - 1]; /* n = 1~8，调用前先判 n 范围 */ 
 HAL 与天问库都没有带范围检查的取字节接口；数组是用户自己定义的，越界同样不会报错。 

## 19.5 AI Coding生成C++代码 
      由于我们手上只有一块开发板，所以只好让ai设置成环回模式，如果你有其他板子，你可以尝试按键切换发送id，体验多设备广播和通信，发现can总线的优点。 
 
 提示词有错别字容易被误解，AI纠正了过来，并提供了快速切换模式的宏定义。 
 
 串口打印的信息格式 
 
 下载测试： 

#### 生成代码及注释（点击左边箭头展开或收起） 
 //====================== 宏定义 ======================//
/*
 * CAN 回环自测仪
 * 1 = 回环模式：TX 在芯片内部直接短接到 RX，不驱动外部引脚
 * -> 不需要收发器，也不需要总线上的第二个节点
 * 0 = 正常模式：需要 TJA1050/SN65HVD230 收发器 + 至少一个能回 ACK 的节点
 */
#define CAN_USE_LOOPBACK 1

#define CAN_SEND_COUNT 100U /* 每轮发送帧数 */
#define CAN_TX_FREE_WAIT_MS 50U /* 等发送邮箱空闲的最长时间 */
#define CAN_RX_WAIT_MS 500U /* 等接收完成的窗口 */
#define CAN_ROUND_INTERVAL_MS 2000U /* 两轮测试的间隔 */

/* 位时间：36MHz / (9 x (1 + 6 + 1)) = 500kbps，采样点 87.5% */
#define CAN_BIT_PRESCALER 9U
#define CAN_BIT_BS1 6U
#define CAN_BIT_BS2 1U

//====================== 头文件 ======================//
#include <APM32F103xx.h>
#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <stdarg.h>

//====================== 全局变量 ====================//
UART_HandleTypeDef huart1;
CAN_HandleTypeDef hcan;

/* 接收侧统计：全部由中断回调维护 */
static volatile uint32_t g_rxCount; /* 本轮收到的帧数 */
static volatile uint32_t g_rxBadCount; /* 内容与规则不符的帧数 */
static volatile uint32_t g_rxFirstId; /* 本轮第一帧的 ID */
static volatile uint8_t g_rxFirstDlc; /* 本轮第一帧的 DLC */
static volatile uint8_t g_rxFirstData[8]; /* 本轮第一帧的数据 */
static volatile uint8_t g_rxHaveFirst; /* 是否已抓到第一帧 */

/* 发送侧统计 */
static uint32_t g_txSent; /* 成功写入邮箱的帧数 */
static uint32_t g_txMailboxTimeout; /* 等不到空邮箱的次数 */

/* 总线错误统计（SCE 中断维护） */
static volatile uint32_t g_errEvents;
static volatile uint32_t g_errCode;

/* 跨轮累计统计 */
static uint32_t g_roundTotal; /* 已跑轮次 */
static uint32_t g_roundPass; /* 通过轮次 */
static uint32_t g_frameSentTotal; /* 累计发送帧数 */
static uint32_t g_frameLostTotal; /* 累计缺失帧数 */
static uint32_t g_frameBadTotal; /* 累计内容错误帧数 */

//====================== 函数声明 ====================//
static int UART1_Printf(const char *format, ...);
static void PrintFrame(const char *tag, uint32_t id, uint8_t dlc, const volatile uint8_t *data);
static void UART1_Init(void);
static void CAN1_Init(void);
static void CAN_DrainRx(void);
static uint32_t CAN_WaitMailboxFree(uint32_t timeoutMs);
static uint32_t CAN_SendTestRound(uint32_t count);
static void CAN_RunOneRound(void);

//====================== 主程序 ======================//
int main(void)
{
 HAL_Init(); /* 纯 HAL 模式：建立 1ms 时基，不调用 APM32F103xx_init() */

 UART1_Init();
 CAN1_Init();

 UART1_Printf("\r\n===== CAN 回环自测仪 =====\r\n");
 #if CAN_USE_LOOPBACK
 UART1_Printf("模式 : LOOPBACK（内部自发自收，不驱动总线）\r\n");
 UART1_Printf("提示 : 收发器接不接都不影响本测试结果\r\n");
 #else
 UART1_Printf("模式 : NORMAL（需要收发器 + 第二个 ACK 节点）\r\n");
 #endif
 UART1_Printf("波特率 : 500 kbps (PSC=%u, BS1=%u, BS2=%u)\r\n",
 (unsigned)CAN_BIT_PRESCALER, (unsigned)CAN_BIT_BS1, (unsigned)CAN_BIT_BS2);
 UART1_Printf("过滤器 : Bank0 / 掩码模式 / 32位 / 全通 -> FIFO0\r\n");
 UART1_Printf("每轮发送: %u 帧，间隔 %u ms\r\n\r\n",
 (unsigned)CAN_SEND_COUNT, (unsigned)CAN_ROUND_INTERVAL_MS);

 while (1)
 {
 CAN_RunOneRound();
 HAL_Delay(CAN_ROUND_INTERVAL_MS);
 }

 return 0;
}

//====================== 函数实现 ====================//

/* ---------- 物理层：USART1 打印 ---------- */
extern "C" void HAL_UART_MspInit(UART_HandleTypeDef *huart)
{
 if (huart->Instance == USART1)
 {
 GPIO_InitTypeDef g = {0};

 __HAL_RCC_USART1_CLK_ENABLE(); /* USART1 在 APB2, 72MHz */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 /* TX=PA9 复用推挽 */
 g.Pin = GPIO_PIN_9;
 g.Mode = GPIO_MODE_AF_PP;
 g.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &g);

 /* RX=PA10 浮空输入（本程序只用发送，RX 仍按规范配置） */
 g.Pin = GPIO_PIN_10;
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

/* 应用内格式化打印：绕过 syscalls.c 的占位 _write() */
static int UART1_Printf(const char *format, ...)
{
 char buffer[256];
 va_list args;

 va_start(args, format);
 int length = vsnprintf(buffer, sizeof(buffer), format, args);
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

/* ---------- 链路层：CAN1 ---------- */
extern "C" void HAL_CAN_MspInit(CAN_HandleTypeDef *hcan_ptr)
{
 if (hcan_ptr->Instance == CAN1)
 {
 GPIO_InitTypeDef g = {0};

 __HAL_RCC_CAN1_CLK_ENABLE(); /* CAN1 在 APB1, 36MHz */
 __HAL_RCC_GPIOA_CLK_ENABLE();

 /* CAN_TX=PA12 复用推挽 */
 g.Pin = GPIO_PIN_12;
 g.Mode = GPIO_MODE_AF_PP;
 g.Speed = GPIO_SPEED_FREQ_HIGH;
 HAL_GPIO_Init(GPIOA, &g);

 /* CAN_RX=PA11 上拉输入 */
 g.Pin = GPIO_PIN_11;
 g.Mode = GPIO_MODE_INPUT;
 g.Pull = GPIO_PULLUP;
 HAL_GPIO_Init(GPIOA, &g);
 }
}

static void CAN1_Init(void)
{
 CAN_FilterTypeDef filter = {0};

 hcan.Instance = CAN1;
 hcan.Init.Prescaler = CAN_BIT_PRESCALER;
#if CAN_USE_LOOPBACK
 hcan.Init.Mode = CAN_MODE_LOOPBACK;
#else
 hcan.Init.Mode = CAN_MODE_NORMAL;
#endif
 hcan.Init.SyncJumpWidth = CAN_SJW_1TQ;
 hcan.Init.TimeSeg1 = CAN_BS1_6TQ;
 hcan.Init.TimeSeg2 = CAN_BS2_1TQ;
 hcan.Init.TimeTriggeredMode = DISABLE;
 hcan.Init.AutoBusOff = ENABLE; /* Bus-Off 后自动恢复 */
 hcan.Init.AutoWakeUp = DISABLE;
 hcan.Init.AutoRetransmission = ENABLE;
 hcan.Init.ReceiveFifoLocked = DISABLE;
 hcan.Init.TransmitFifoPriority = DISABLE;
 HAL_CAN_Init(&hcan);

 /* 过滤器全通：Mask=0 表示任何 ID 都放行 —— 不配过滤器就一帧也收不到 */
 filter.FilterBank = 0;
 filter.FilterMode = CAN_FILTERMODE_IDMASK;
 filter.FilterScale = CAN_FILTERSCALE_32BIT;
 filter.FilterIdHigh = 0x0000;
 filter.FilterIdLow = 0x0000;
 filter.FilterMaskIdHigh = 0x0000;
 filter.FilterMaskIdLow = 0x0000;
 filter.FilterFIFOAssignment = CAN_FILTER_FIFO0;
 filter.FilterActivation = CAN_FILTER_ENABLE;
 filter.SlaveStartFilterBank = 14;
 HAL_CAN_ConfigFilter(&hcan, &filter);

 HAL_CAN_Start(&hcan); /* 顺序不能变：Init -> ConfigFilter -> Start */

 /* 接收中断：FIFO0 有待读消息时进中断 */
 HAL_NVIC_SetPriority(USB_LP_CAN1_RX0_IRQn, 1, 0);
 HAL_NVIC_EnableIRQ(USB_LP_CAN1_RX0_IRQn);

 /* 错误中断：回环模式下正常情况下应该一次都不触发 */
 HAL_NVIC_SetPriority(CAN1_SCE_IRQn, 1, 0);
 HAL_NVIC_EnableIRQ(CAN1_SCE_IRQn);

 HAL_CAN_ActivateNotification(&hcan, CAN_IT_RX_FIFO0_MSG_PENDING |
 CAN_IT_ERROR | CAN_IT_BUSOFF);
}

extern "C" void USB_LP_CAN1_RX0_IRQHandler(void)
{
 HAL_CAN_IRQHandler(&hcan);
}

extern "C" void CAN1_SCE_IRQHandler(void)
{
 HAL_CAN_IRQHandler(&hcan);
}

/*
 * 接收回调（中断上下文）：只做“读出 + 比对 + 计数”，不做打印和延时。
 * 必须在这里 GetRxMessage，否则 FIFO 三条就溢出。
 */
extern "C" void HAL_CAN_RxFifo0MsgPendingCallback(CAN_HandleTypeDef *hcan_ptr)
{
 CAN_RxHeaderTypeDef rxHeader;
 uint8_t data[8] = {0, 0, 0, 0, 0, 0, 0, 0};
 uint8_t bad = 0;
 uint32_t seq;

 if (hcan_ptr->Instance != CAN1)
 {
 return;
 }

 if (HAL_CAN_GetRxMessage(hcan_ptr, CAN_RX_FIFO0, &rxHeader, data) != HAL_OK)
 {
 return;
 }

 /*
 * 自洽校验：发送规则是
 * StdId = 0x100 + (seq & 0x07)
 * DLC = (seq % 8) + 1
 * data[i] = (uint8_t)(seq + i)
 * 只要 data[0]（序号）完好，就能反推出整帧“本来该是什么样”。
 */
 seq = data[0];

 if (rxHeader.IDE != CAN_ID_STD)
 {
 bad = 1;
 }
 else if (rxHeader.StdId != (0x100U + (seq & 0x07U)))
 {
 bad = 1;
 }
 else if (rxHeader.RTR != CAN_RTR_DATA)
 {
 bad = 1;
 }
 else if (rxHeader.DLC != ((seq % 8U) + 1U))
 {
 bad = 1;
 }
 else
 {
 for (uint32_t i = 1; i < rxHeader.DLC; i++)
 {
 if (data[i] != (uint8_t)(seq + i))
 {
 bad = 1;
 break;
 }
 }
 }

 if (bad != 0U)
 {
 g_rxBadCount++;
 }

 if (g_rxHaveFirst == 0U)
 {
 g_rxHaveFirst = 1U;
 g_rxFirstId = rxHeader.StdId;
 g_rxFirstDlc = (uint8_t)rxHeader.DLC;
 for (uint32_t i = 0; i < 8U; i++)
 {
 g_rxFirstData[i] = data[i];
 }
 }

 g_rxCount++;
}

extern "C" void HAL_CAN_ErrorCallback(CAN_HandleTypeDef *hcan_ptr)
{
 if (hcan_ptr->Instance == CAN1)
 {
 g_errCode = HAL_CAN_GetError(hcan_ptr);
 g_errEvents++;
 HAL_CAN_ResetError(hcan_ptr);
 }
}

/* 清空 FIFO，避免上一轮的残留帧影响本轮统计 */
static void CAN_DrainRx(void)
{
 CAN_RxHeaderTypeDef rxHeader;
 uint8_t data[8];

 while (HAL_CAN_GetRxFifoFillLevel(&hcan, CAN_RX_FIFO0) > 0U)
 {
 if (HAL_CAN_GetRxMessage(&hcan, CAN_RX_FIFO0, &rxHeader, data) != HAL_OK)
 {
 break;
 }
 }
}

/* 等一个空邮箱；超时返回 1 表示失败 */
static uint32_t CAN_WaitMailboxFree(uint32_t timeoutMs)
{
 uint32_t start = HAL_GetTick();

 while (HAL_CAN_GetTxMailboxesFreeLevel(&hcan) == 0U)
 {
 if ((HAL_GetTick() - start) >= timeoutMs)
 {
 return 1U;
 }
 }
 return 0U;
}

/* 按约定规则连续发送 count 帧，返回成功写入邮箱的帧数 */
static uint32_t CAN_SendTestRound(uint32_t count)
{
 uint32_t sent = 0;

 for (uint32_t seq = 0; seq < count; seq++)
 {
 CAN_TxHeaderTypeDef txHeader = {0};
 uint8_t data[8];
 uint32_t mailbox;

 if (CAN_WaitMailboxFree(CAN_TX_FREE_WAIT_MS) != 0U)
 {
 g_txMailboxTimeout++;
 break; /* 三个邮箱都被占死，本轮到此为止 */
 }

 txHeader.StdId = 0x100U + (seq & 0x07U);
 txHeader.IDE = CAN_ID_STD;
 txHeader.RTR = CAN_RTR_DATA;
 txHeader.DLC = (seq % 8U) + 1U;
 txHeader.TransmitGlobalTime = DISABLE;

 for (uint32_t i = 0; i < 8U; i++)
 {
 data[i] = (uint8_t)(seq + i);
 }

 if (HAL_CAN_AddTxMessage(&hcan, &txHeader, data, &mailbox) == HAL_OK)
 {
 sent++;
 }
 }

 return sent;
}

/* 字节数组转可打印 HEX，DLC 为 0 时显示 "--" */
static void PrintFrame(const char *tag, uint32_t id, uint8_t dlc, const volatile uint8_t *data)
{
 static const char hexChar[] = "0123456789ABCDEF";
 char hex[26];
 uint32_t pos = 0;
 uint32_t show = (dlc > 8U) ? 8U : dlc;

 for (uint32_t i = 0; i < show; i++)
 {
 hex[pos++] = hexChar[(data[i] >> 4) & 0x0FU];
 hex[pos++] = hexChar[data[i] & 0x0FU];
 hex[pos++] = ' ';
 }
 if (pos == 0U)
 {
 hex[pos++] = '-';
 hex[pos++] = '-';
 hex[pos++] = ' ';
 }
 hex[pos] = '\0';

 UART1_Printf("%s ID=0x%03X DLC=%u DATA=%s\r\n",
 tag, (unsigned)id, (unsigned)dlc, hex);
}

/* 跑一轮：发送 -> 等待收回 -> 出报告 */
static void CAN_RunOneRound(void)
{
 uint32_t startTick;
 uint32_t lost;
 uint32_t canError;

 /* 1) 重置统计：先关中断，清 FIFO，再清零，最后开中断 */
 HAL_CAN_DeactivateNotification(&hcan, CAN_IT_RX_FIFO0_MSG_PENDING);
 CAN_DrainRx();

 g_rxCount = 0;
 g_rxBadCount = 0;
 g_rxHaveFirst = 0;
 g_txSent = 0;
 g_errEvents = 0;
 g_errCode = 0;

 HAL_CAN_ActivateNotification(&hcan, CAN_IT_RX_FIFO0_MSG_PENDING);

 /* 2) 发送 */
 g_txSent = CAN_SendTestRound(CAN_SEND_COUNT);

 /* 3) 等待收回（500kbps 下 100 帧远小于 500ms） */
 startTick = HAL_GetTick();
 while ((g_rxCount < g_txSent) && ((HAL_GetTick() - startTick) < CAN_RX_WAIT_MS))
 {
 }

 /* 4) 报告 */
 lost = (g_txSent > g_rxCount) ? (g_txSent - g_rxCount) : 0U;

 g_roundTotal++;
 g_frameSentTotal += g_txSent;
 g_frameLostTotal += lost;
 g_frameBadTotal += g_rxBadCount;

 UART1_Printf("---- 第 %u 轮 ----\r\n", (unsigned)g_roundTotal);
 UART1_Printf("发送成功 : %u 帧\r\n", (unsigned)g_txSent);
 UART1_Printf("接收回来 : %u 帧\r\n", (unsigned)g_rxCount);
 UART1_Printf("缺失 : %u 帧\r\n", (unsigned)lost);
 UART1_Printf("内容错误 : %u 帧\r\n", (unsigned)g_rxBadCount);
 UART1_Printf("邮箱超时 : %u 次\r\n", (unsigned)g_txMailboxTimeout);
 UART1_Printf("总线错误 : %u 次", (unsigned)g_errEvents);
 if (g_errEvents != 0U)
 {
 UART1_Printf(" (错误码 0x%08X)", (unsigned)g_errCode);
 }
 UART1_Printf("\r\n");

 if (g_rxHaveFirst != 0U)
 {
 PrintFrame("首帧回读", g_rxFirstId, g_rxFirstDlc, g_rxFirstData);
 }

 canError = HAL_CAN_GetError(&hcan);
 UART1_Printf("CAN状态 : 0x%02X, 残留错误 0x%08X, 空闲邮箱 %u 个\r\n",
 (unsigned)HAL_CAN_GetState(&hcan),
 (unsigned)canError,
 (unsigned)HAL_CAN_GetTxMailboxesFreeLevel(&hcan));

 if ((g_txSent == CAN_SEND_COUNT) && (g_rxCount == g_txSent) &&
 (g_rxBadCount == 0U) && (g_errEvents == 0U))
 {
 g_roundPass++;
 UART1_Printf("结果 : PASS\r\n");
 }
 else
 {
 UART1_Printf("结果 : FAIL\r\n");
 }

 UART1_Printf("累计 : %u 轮 / 通过 %u 轮, 共发 %u 帧 / 丢 %u / 错 %u\r\n\r\n",
 (unsigned)g_roundTotal, (unsigned)g_roundPass,
 (unsigned)g_frameSentTotal,
 (unsigned)g_frameLostTotal, (unsigned)g_frameBadTotal);
} 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 第18章 外部SRAM 
 下一篇 第20章 DHT11传感器
