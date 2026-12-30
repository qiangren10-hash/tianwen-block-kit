# STC32G 块速查

> edittype 多为 stc32g 系

| 块 | 参数/字段 | 说明 |
|---|---|---|
| `HAL_ADC_GetValue` | ADC 通道；值输入:ADC,Boolean | 读取AD值 `interrupt.js` | |
| `LedArray1` | 点阵显示图案 %1；值输入:img | 设置点阵显示自带图案 `stc32g.js` | |
| `LedArray` | 点阵显示图案；值输入:a00,a10,a20,a30,a40,a50,a60,a70,a01,a11,a21,a31,a41,a51,a61,a71,a02,a12,a22,a32,a42,a52,a62,a72,a03,a13,a23,a33,a43,a53,a63,a73,a04,a14,a24,a34,a44,a54,a64,a74,a05,a15,a25,a35,a45,a55,a65,a75,a06,a16,a26,a36,a46,a56,a66,a76,a07,a17,a27,a37,a47,a57,a67,a77 | 设置点阵显示图案 `stc32g.js` | |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比；值输入:ADC,speed,pull,pull | 定时器配置 `interrupt.js` | |
| `RTC_date` | 值输入:String | 日期 `stc32g.js` | |
| `RTC_get` | RTC读取时间 %1；值输入:state | RTC 读取时间选取，可选择年、月、日、周、时、分、秒。 `stc32g.js` | |
| `RTC_set` | RTC设置时间 %1 为 %2；值输入:state,num | RTC设置时间 `stc32g.js` | |
| `RTC_time` | 值输入:String | 时间 `stc32g.js` | |
| `TIM_config` | TIM定时器设置 每隔 执行函数；值输入:UNIT,VAR | 定时器配置 `interrupt.js` | |
| `adc_init` | ADC初始化 设置引脚 时钟 分频 输出值位数；值输入:ADC_SYSclk_DIV,ADC_BIT | ADC初始化有三个参数，ADC引脚（STC8G1K08要用扩展库），分频就是ADC时钟快慢， 输出8bit-12bit不 `stc32g.js` | |
| `adc_read` | 读入ADC值 | 如果 10 位 AD，采样值范围为 0-1023；12 位 AD，采样值范围为 0-4095； `stc32g.js` | 📊4+ |
| `baud` | 值输入:baud,Number |  `stc32g.js` | |
| `bits` | 值输入:PIN |  `pins.js` | |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 设置PWM的分辨率，和PWM频率也有关，默认1000 `stc32g.js` | |
| `c51_ReadPin` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回 1；低电平，返回 0。 `interrupt.js` | |
| `c51_ReadPort` | 读取端口 | 读端口的电平状态，返回一个字节，用一个字节的 8 个位，对应端口的 8 个引脚。引脚电平如果为高电平，返回 1；低电平， `interrupt.js` | |
| `c51_TogglePin` | GPIO反转端口电平 | 反转端口电平 `interrupt.js` | |
| `c51_WritePin` | 写引脚 电平 | 写引脚的电平状态，1 为高电平；0 为低电平。 `interrupt.js` | |
| `c51_WritePort` | 写端口 值为 | 写端口的电平状态，用一个字节的 8 个位，对应端口的 8 个引脚。1 为高电平；0 为低电平。 `interrupt.js` | |
| `c51_clock_init` | 初始化设置系统频率为 MHz；值输入:MHz_select | 设置频率为延时函数的基准频率，不改变时钟工作频率，一般24Mhz `stc32g.js` | |
| `c51_delay` | 初始化设置系统频率为 MHz；值输入:MHz_select | 设置软件延时外部晶振频率  (这里需注意 C51 系列单片机没有内置晶振，所以需要外接晶振。在使用定时器、延时等 功能的 `interrupt.js` | |
| `c51_get_interrupt` | 读；值输入:interrupt_select | 读对应中断状态 `stc32g.js` | |
| `c51_interrupt` | 设置中断；值输入:interrupt_select,state | 设置对应中断状态 `stc32g.js` | |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组；值输入:mode,NAME,cache | 外部中断0~4，默认执行函数是EX_0；有多个中断时，根据需要修改。 `stc32g.js` | |
| `c51_intinterrupt` | 设置外部中断 %1 %2 触发；值输入:int,state |  `stc32g.js` | |
| `c51_set_interrupt` | 设置；值输入:interrupt_select1,state | 设置中断标志 `interrupt.js` | |
| `c51_tim_clear_ie` | 清除外部中断 请求标志；值输入:tim_select | 清除外部中断请求标志 `stc32g.js` | |
| `c51_tim_clear_tf` | 清除定时器 溢出标志；值输入:tim_select | 清除定时器溢出标志 设置 TFn 寄存器数值为 0。 `interrupt.js` | |
| `c51_tim_get_ie` | 读外部中断 请求标志；值输入:tim_select | 读外部中断请求标志 `stc32g.js` | |
| `c51_tim_get_tf` | 读定时器 溢出标志；值输入:tim_select | 读定时器溢出标志 读取 TFn 寄存器数值。 `interrupt.js` | |
| `c51_tim_get_tlth` | 读定时器；值输入:tim_select,tlth_select | 读定时器计数寄存器 TLn/THn 数值 `interrupt.js` | |
| `c51_tim_get_tmodtcon` | 读；值输入:tmodtcon_select | 读定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 `interrupt.js` | |
| `c51_tim_set_interrupt` | 设置定时器 中断；值输入:tim_select,state | 设置定时器的中断开关 `interrupt.js` | |
| `c51_tim_set_tlth` | 设置定时器   值为；值输入:tim_select,tlth_select | 设置定时器计数寄存器 TLn/THn 数值 `interrupt.js` | |
| `c51_tim_set_tmodtcon` | 设置 值为；值输入:tmodtcon_select | 设置定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 `interrupt.js` | |
| `c51_tim_start` | 启动定时器；值输入:tim_select | 启动定时器。 设置 TRn 寄存器为 1。 `interrupt.js` | |
| `c51_tim_stop` | 停止定时器；值输入:tim_select | 停止定时器。 设置 TRn 寄存器为 0。 `interrupt.js` | |
| `c51_tim` | 定时器 定时长度（微秒）；值输入:tim_select | 定时器初始化设置。 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12 `interrupt.js` | |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组；值输入:mode,NAME,cache | 设置定时器的中断函数 定时器用的中断号为 1，寄存器组默认使用 1。 定时器中断执行函数默认是T_TRQ0，有多个定时器 `stc32g.js` | |
| `c51_uart_get_sconpconsbuf` | 读；值输入:sconpconsbuf_select | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 `interrupt.js` | |
| `c51_uart_get_sconsbuf` | 读；值输入:uart_select,sconsbuf_select | SCON:串行控制寄存器 SBUF:串行数据缓冲器 `stc32g.js` | |
| `c51_uart_get_tiriren` | 读；值输入:uart_select,tiriren_select | 读串口的 TI/RI/REN 寄存器 `stc32g.js` | |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组；值输入:uart_select,NAME,cache | 串口接收中断函数。 串口 1 中断号为 4； 串口 2 中断号为 8； 串口 3 中断号为 17； 串口 4 中断号为  `stc32g.js` | |
| `c51_uart_set_interrupt` | 串口中断设置；值输入:uart_select,state | 设置串口中断，同时打开总中断 `stc32g.js` | |
| `c51_uart_set_sconpconsbuf` | 设置 值为；值输入:sconpconsbuf_select | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 `interrupt.js` | |
| `c51_uart_set_sconsbuf` | 设置 值为；值输入:uart_select,sconsbuf_select | SCON:串行控制寄存器 SBUF:串行数据缓冲器 `stc32g.js` | |
| `c51_uart_set_tiriren` | 设置 值为；值输入:uart_select,tiriren_select | 写串口的 TI/RI/REN 寄存器值 `stc32g.js` | |
| `c51_uart` | 串口初始化 波特率；值输入:Content | 串口引脚和波特率设置。  系统频率根具外接晶振大小决定。 `interrupt.js` | |
| `can2_init` | CAN2初始化 引脚 波特率；值输入:uart_init_select,can_baud_select | 初始化CAN `stc32g.js` | |
| `can_activate` | 选择；值输入:can_select | CAN总线选择 `stc32g.js` | |
| `can_init` | CAN初始化 引脚 波特率；值输入:uart_init_select,can_baud_select | 初始化CAN `stc32g.js` | |
| `can_interrupt_function` | 中断 执行函数；值输入:can_select,NAME | 设置CAN的中断函数 `stc32g.js` | |
| `can_interrupt_statecheck` | CAN模块中断检测到；值输入:state | 设置CAN中断 `stc32g.js` | |
| `can_interrupt` | 中断设置；值输入:can_select,state | 设置CAN中断 `stc32g.js` | |
| `can_readmsg_ex` | CAN接收扩展帧 缓存；值输入:pdat | ID最大为28位，缓存最大长度为8 `stc32g.js` | |
| `can_readmsg` | CAN接收标准帧 缓存；值输入:pdat | ID最大为11位，缓存最大长度为8 `stc32g.js` | |
| `can_rec` | — | 内部定时器中断 `interrupt.js` | |
| `can_send` | CAN发送 数据 数据长度；值输入:ADC,speed | 内部定时器中断 `interrupt.js` | |
| `can_sendmsg_ex` | CAN发送扩展帧 ID 缓存 长度；值输入:pdat | ID最大为28位，缓存最大长度为8 `stc32g.js` | |
| `can_sendmsg` | CAN发送标准帧 ID 缓存 长度；值输入:pdat | ID最大为11位，缓存最大长度为8 `stc32g.js` | |
| `controls_nop` | 空指令 | 添加空指令。 `stc32g.js` | |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行；值输入:mode | 设置指定管脚的中断 `interrupt.js` | |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 `interrupt.js` | |
| `controls_tim_start` | TIM定时器设置 每隔 微秒 再次启动 | TIM开始计时 `interrupt.js` | |
| `controls_tim_stop` | TIM定时器 停止 | TIM停止计时 `interrupt.js` | |
| `controls_tim` | TIM定时器设置 每隔 执行函数；值输入:UNIT,VAR | 内部定时器中断 `interrupt.js` | |
| `delay_us` | 延时 %1 微秒；值输入:ioinput | 延时一段时间，频率为24M。 `stc32g.js` | |
| `dht11_init` | DHT11初始化在 %1；值输入:ioinput | 初始化 DHT11 的控制引脚 `stc32g.js` | |
| `dht11_read` | 读DHT11 %1；值输入:state | 读DHT11温湿度 `stc32g.js` | |
| `disk_initialize` | SD卡初始化 CS片选引脚 %1；值输入:CS | SD卡初始化 `stc32g.js` | |
| `disk_readp` | SD卡读数据扇区 %1 偏移 %2 字节长度 %3 到 %4；值输入:sector,offset,count,buff | 从 SD 卡中的第几个扇区，偏移量是多少，读取多少个字节到指定数组中。 `stc32g.js` | |
| `disk_writep` | SD卡写数据扇区 %1 字节长度 %2 从 %3；值输入:sector,count,buff | SD卡从指定数组中，写入字节长度，到第几个扇区。 `stc32g.js` | |
| `ds18b20_init` | DS18B20初始化在 %1；值输入:ioinput | 初始化 18B20 的控制引脚 `stc32g.js` | |
| `ds18b20_read_temperature` | 读DS18B20温度 | 读DS18B20温度 `stc32g.js` | |
| `eeprom_read_one` | EEPROM读 地址；值输入:type | EEPROM任意地址读出各类型数据 `stc32g.js` | |
| `eeprom_read` | EEPROM读 %1 地址 %2 长度 %3 到 %4；值输入:type,EE_address,length,VAR | EEPROM在指定地址开始读取指定长度的数据 `stc32g.js` | |
| `eeprom_sector_erase` | EEPROM擦除指定地址所在扇区 地址 %1；值输入:EE_address | EEPROM擦除指定扇区，扇区中任意一个字节地址都是扇区地址。 `stc32g.js` | |
| `eeprom_write_one` | EEPROM写 值 到地址；值输入:type | EEPROM按地址写各类型数据 `stc32g.js` | |
| `eeprom_write` | EEPROM写 %1 地址 %2 长度 %3 从 %4；值输入:type,EE_address,length,VAR | EEPROM在指定地址开始写入指定长度的数据 `stc32g.js` | |
| `gpio_pin_config` | 设置引脚 模式；值输入:mode | 操作引脚前先要配置引脚模式，参照下拉菜单有四种模式 `stc32g.js` | |
| `gpio_pin_current` | 设置引脚；值输入:current | 通过设置寄存器PXDR来设置IO口驱动电流 `stc32g.js` | |
| `gpio_pin_input_enable` | 设置引脚 数字输入；值输入:enabled | 模拟输入或低功耗输入可关闭数字输入。 `stc32g.js` | |
| `gpio_pin_interrupt_config` | 设置引脚 中断；值输入:mode | 操作引脚前先要配置引脚中断，参照下拉菜单有四种模式 `stc32g.js` | |
| `gpio_pin_interrupt_set` | 设置引脚 中断；值输入:state | 引脚中断使能寄存器 `stc32g.js` | |
| `gpio_pin_pull` | 设置引脚；值输入:pull | 设置寄存器PXPU来使能或者禁止内部的上拉电阻 `stc32g.js` | |
| `gpio_pin_schmitt` | 设置引脚 施密特输入；值输入:enabled | 配置引脚输入施密特触发器。 `stc32g.js` | |
| `gpio_pin_speed` | 设置引脚 输出边沿；值输入:speed | 慢速边沿可减小过冲和电磁辐射。 `stc32g.js` | |
| `gpio_port_config` | 设置端口 模式；值输入:mode | 操作端口前先要配置端口模式，参照下拉菜单有四种模式 `stc32g.js` | |
| `gpio_port_interrupt_config` | 设置端口 中断；值输入:mode | 操作端口前先要配置端口中断，参照下拉菜单有四种模式 `stc32g.js` | |
| `gpio_port_interrupt_set` | 设置端口 中断；值输入:state | 端口中断使能寄存器 `stc32g.js` | |
| `haodabit_setwifi` | 配置下载器连接Wi-Fi名称 %1 Wi-Fi密码 %2；值输入:SSID,password | 配置WIFI下载器网络，使用参照WIFI下载器说明。 `stc32g.js` | |
| `haodabit_touchstate` | 读触摸口 %1；值输入:ioinput | 管脚数字输入高低电平 `interrupt.js` | |
| `hardiic_init` | 硬件I2C初始化 | 硬件I2C初始化 `stc32g.js` | |
| `hardiic_read_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4；值输入:device_addr,reg_addr,number,VAR | 硬件I2C读取n个字节数据 `stc32g.js` | |
| `hardiic_write_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4；值输入:device_addr,reg_addr,number,VAR | 硬件I2C写入n个字节数据 `stc32g.js` | |
| `hardspi_init` | 硬件SPI初始化通信速率(0~3) %1；值输入:speed | 硬件SPI初始化 `stc32g.js` | |
| `hardspi_read_byte` | 硬件SPI读取1个字节数据 | 硬件SPI读取1个字节数据 `stc32g.js` | |
| `hardspi_wr_data` | 硬件SPI写入1个字节 %1 并且返回1个读取的字节；值输入:data | 硬件SPI写入1个字节并且返回1个读取的字节 `stc32g.js` | |
| `hardspi_write_byte` | 硬件SPI写1个字节数据 %1；值输入:out | 硬件SPI写1个字节数据 `stc32g.js` | |
| `hc595_disable` | HC595禁止点阵和数码管输出 | 595 禁止点阵和数码管输出 `stc32g.js` | |
| `hc595_enable` | HC595启用；值输入:state | 595 启用数码管/点阵 `stc32g.js` | |
| `hc595_init` | HC595初始化SI RCK SCK | 595 SI 引脚初始化，RCK 引脚初始化，SCK 引脚初始化。 `stc32g.js` | |
| `hc595_select_com` | HC595输出位选择COM | 595 输出位选择 COM 口 `stc32g.js` | |
| `hex_values` | 值输入:PIN |  `pins.js` | |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间；值输入:ADC,speed,speed,speed | 内部定时器中断 `interrupt.js` | |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间；值输入:ADC,speed,speed,speed,speed | 内部定时器中断 `interrupt.js` | |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间；值输入:ADC,speed,speed,speed | 内部定时器中断 `interrupt.js` | |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间；值输入:ADC,speed,speed,speed,speed | 内部定时器中断 `interrupt.js` | |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数；值输入:ADC,speed,pull,VAR | 内部定时器中断 `interrupt.js` | |
| `interrupt_function_projection` | 执行函数 寄存器组；值输入:mode,NAME,cache | 设置指定定时器的中断 `stc32g.js` | |
| `interrupt_function` | 执行函数 寄存器组；值输入:mode,NAME,cache | 设置指定定时器的中断 `stc32g.js` | |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级；值输入:ADC,speed,speed,speed | 内部定时器中断 `interrupt.js` | |
| `ir_rec_callback` | 红外接收回调函数 | 红外接收回调函数 `stc32g.js` | |
| `ir_rx_available` | 是否接收到红外信号 | 是否接收到红外信号 `stc32g.js` | |
| `ir_rx_init` | 红外接收初始化 引脚 | 红外接收初始化 `stc32g.js` | |
| `ir_rx_ircode` | 红外接收到的键码 | 红外接收到的键码 `stc32g.js` | |
| `ir_rx_usercode` | 红外接收到的用户码 | 红外接收到的用户码 `stc32g.js` | |
| `ir_send_nec` | 红外发射NEC码 引脚 用户码 键码 | 红外发送 NEC 协议的数据，其中用户码和键码对应如下 NEC 协议的 Address 和 Command。 `stc32g.js` | |
| `isp_en` | 进入ISP | 设置寄存器IAP_CONTR,立即进入ISP模式 `stc32g.js` | |
| `keypad_get_value` | 矩阵键盘获取按键值 | 返回: -1:无按键按下；0~15:0-9,+,-,x,/,*,#. `stc32g.js` | |
| `keypad_init` | 矩阵键盘初始化 | 矩阵键盘初始化 `stc32g.js` | |
| `keypad_scan_callback` | 矩阵键盘扫描回调函数 | 矩阵键盘扫描回调函数 `stc32g.js` | |
| `lcd12864_clear_drawing` | LCD12864清屏 | LCD12864把所有显存数据清零，需要LCD12864更新显示才能把屏幕真正清除。 `stc32g.js` | |
| `lcd12864_clear` | LCD12864清屏 | LCD12864 清除整个屏幕（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 `stc32g.js` | |
| `lcd12864_clr_pixel_drawing` | LCD12864清除点坐标X %1 Y %2；值输入:x,y | 在指定位置清除一个点 `stc32g.js` | |
| `lcd12864_display_drawing` | LCD12864更新显示 | LCD12864更新显示，把显存数据写入屏幕。LCD12864显示内容必须要这条语句才能显示有效。 `stc32g.js` | |
| `lcd12864_fill_drawing` | LCD12864填充坐标X %1 Y %2 到 X %3 Y %4 %5；值输入:x0,y0,x1,y1,pixel | LCD12864填充 `stc32g.js` | |
| `lcd12864_init_drawing` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5；值输入:RS,RW,E,RST,Data | LCD12864（软件字库）初始化，使用这条指令只能用（更多）里的 图形块，1K以上的RAM才支持，必须用LCD1286 `stc32g.js` | |
| `lcd12864_init` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5；值输入:RS,RW,E,RST,Data | 初始化 LCD12864 的控制引脚（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 `stc32g.js` | |
| `lcd12864_set_pixel_drawing` | LCD12864显示点坐标X %1 Y %2；值输入:x,y | 在指定位置显示一个点 `stc32g.js` | |
| `lcd12864_show_bmp` | LCD12864显示图片 %1；值输入:string | LCD12864显示图片 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 `stc32g.js` | |
| `lcd12864_show_char_drawing` | LCD12864显示字符 %3 坐标X %1 Y %2 字体大小 %4 %5；值输入:x,y,char,size,pixel | LCD12864显示字符在（x,y） `stc32g.js` | |
| `lcd12864_show_char` | LCD12864内置字库显示字符 %3 在第 %1 行第 %2 列；值输入:x,y,char | LCD12864 显示单个字符在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 `stc32g.js` | |
| `lcd12864_show_circle_drawing` | LCD12864画圆 %5 坐标X %1 Y %2 半径 %3 %4；值输入:x,y,r,pixel,state | LCD12864画圆 `stc32g.js` | |
| `lcd12864_show_float_drawing` | LCD12864显示小数 %3 精度（1~4） %4 坐标X %1 Y %2 字体大小 %5 %6；值输入:x,y,num,precision,size,pixel | LCD12864显示小数在（x,y） `stc32g.js` | |
| `lcd12864_show_float` | LCD12864内置字库显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列；值输入:x,y,num,precision | LCD12864 显示小数在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 `stc32g.js` | |
| `lcd12864_show_font` | LCD12864显示汉字 %1 坐标X %2 Y %3 字体大小 %4 %5；值输入:string,x,y,size,pixel | LCD12864显示汉字在（x,y） `stc32g.js` | |
| `lcd12864_show_line_drawing` | LCD12864画线坐标X %1 Y %2 到 X %3 Y %4 %5；值输入:x0,y0,x1,y1,pixel | LCD12864画线 `stc32g.js` | |
| `lcd12864_show_num_drawing` | LCD12864显示数字 %3 坐标X %1 Y %2 字体大小 %4 %5；值输入:x,y,num,size,pixel | LCD12864显示数字在（x,y） `stc32g.js` | |
| `lcd12864_show_num` | LCD12864内置字库显示数字 %3 在第 %1 行第 %2 列；值输入:x,y,num | LCD12864 显示数字在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 `stc32g.js` | |
| `lcd12864_show_rectangle_drawing` | LCD12864绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5；值输入:x0,y0,x1,y1,pixel,state | LCD12864绘制矩形 `stc32g.js` | |
| `lcd12864_show_string_drawing` | LCD12864显示字符串 %3 坐标X %1 Y %2 字体大小 %4 %5；值输入:x,y,string,size,pixel | LCD12864显示字符串在（x,y） `stc32g.js` | |
| `lcd12864_show_string` | LCD12864内置字库显示字符串 %3 在第 %1 行第 %2 列；值输入:x,y,string | LCD12864 显示字符串在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 `stc32g.js` | |
| `lcd12864_show_triangel_drawing` | LCD12864绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7；值输入:x0,y0,x1,y1,x2,y2,pixel,state | LCD12864绘制三角形 `stc32g.js` | |
| `lcd1602_clear` | LCD1602清屏 | LCD1602 清屏 `stc32g.js` | |
| `lcd1602_init` | LCD1602初始化RS %1 RW %2 E %3 Data %4；值输入:RS,RW,E,Data | 初始化 LCD1602 的控制引脚 `stc32g.js` | |
| `lcd1602_show_char` | LCD1602显示字符 %3 在第 %1 行第 %2 列；值输入:y,x,char | LCD1602 显示单个字符在第几行第几列 `stc32g.js` | |
| `lcd1602_show_float` | LCD1602显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列；值输入:y,x,num,precision | LCD1602 显示小数在第几行第几列 `stc32g.js` | |
| `lcd1602_show_num` | LCD1602显示数字 %3 在第 %1 行第 %2 列；值输入:y,x,num | LCD1602 显示数字在第几行第几列 `stc32g.js` | |
| `lcd1602_show_string` | LCD1602显示字符串 %3 在第 %1 行第 %2 列；值输入:y,x,string | LCD1602 显示字符串在第几行第几列 `stc32g.js` | |
| `led8_disable` | 关闭8个LED流水灯电源 | 关闭8个LED流水灯电源 `stc32g.js` | |
| `led8_enable` | 打开8个LED流水灯电源 | 根据硬件原理图可知，R5 电阻下拉，流水灯电源默认为打开状态。 `stc32g.js` | |
| `light_onoff` | %1；值输入:PIN | OLED设置线。 `pins.js` | |
| `matrix_clear` | 点阵清屏 | 点阵清屏 `stc32g.js` | |
| `matrix_clr_pixel` | 点阵清除点在第 %1 行第 %2 列；值输入:y,x | 设置点阵在第几行，第几列清除点。 `stc32g.js` | |
| `matrix_display_float` | 点阵显示小数 %1 精度（1~4） %2；值输入:num,precision | 点阵显示小数 `stc32g.js` | |
| `matrix_display_num` | 点阵显示数字 %1；值输入:num | 点阵显示数字 `stc32g.js` | |
| `matrix_display_string` | 点阵显示字符串 %1；值输入:string | 点阵显示字符串 `stc32g.js` | |
| `matrix_init` | 点阵初始化在 %1；值输入:PORT | 板载点阵初始化在 P6 端口 `stc32g.js` | |
| `matrix_scan_callback` | 点阵扫描回调函数 | 点阵扫描回调函数 `stc32g.js` | |
| `matrix_set_pixel` | 点阵显示点在第 %1 行第 %2 列；值输入:y,x | 设置点阵在第几行，第几列显示点。 `stc32g.js` | |
| `matrix_update_buf` | 点阵更新显示缓存；值输入:VAR |  `stc32g.js` | |
| `nix_display_clear_bit` | 数码管清除第 %1 位；值输入:num | 数码管清除指定位 `stc32g.js` | |
| `nix_display_clear` | 数码管清屏 | 数码管清屏 `stc32g.js` | |
| `nix_display_float` | 数码管显示浮点数 %1 精度（1~4） %2；值输入:num,precision | 数码管显示浮点数 `stc32g.js` | |
| `nix_display_num` | 数码管显示整数 %1；值输入:num | 数码管显示整数 `stc32g.js` | |
| `nix_display_time2` | 数码管显示 %1 时 %2 分 %3 秒；值输入:h,m,s | 数码管显示时间 `stc32g.js` | |
| `nix_display_time` | 数码管显示 %1 时 %2 分 位置 %3；值输入:h,m,dir | 数码管显示时间，显示的位置 `stc32g.js` | |
| `nix_display_update_buf` | 数码管更新显示缓存；值输入:VAR | 显示缓存数据范围：0-17对应0-F,-,NONE `stc32g.js` | |
| `nix_init` | 数码管初始化在 %1 左侧冒号 %2 右侧冒号 %3；值输入:PORT,LEFT_COLON_PIN,RIGHT_COLON_PIN | 初始化数码管和左右冒号相对应端口 `stc32g.js` | |
| `nix_point_bit` | 数码管设置第 %1 位小数点 %2；值输入:num,state | 数码管设置指定位小数点状态 `stc32g.js` | |
| `nix_scan_callback` | 数码管扫描回调函数 | 数码管扫描回调函数 `stc32g.js` | |
| `ntc_init` | NTC初始化在 %1；值输入:ioinput | 初始化 NTC 的控制引脚 `stc32g.js` | |
| `ntc_read_temp` | NTC热敏电阻读温度 | 读取 NTC 温度 `stc32g.js` | |
| `number_to_text` | 值输入:String |  `stc32g.js` | |
| `oled_clear` | OLED清屏 | OLED清屏 `stc32g.js` | |
| `oled_clr_pixel` | OLED清除点坐标X %1 Y %2；值输入:x,y | OLED 在坐标 (X,Y) 清除像素点 `stc32g.js` | |
| `oled_display_off` | OLED关闭显示 | OLED关闭显示 `stc32g.js` | |
| `oled_display_on` | OLED打开显示 | OLED打开显示 `stc32g.js` | |
| `oled_display` | OLED更新显示 | OLED更新显示，把显存数据写入屏幕。OLED显示内容必须要这条语句才能显示有效。 `stc32g.js` | |
| `oled_fill` | OLED填充坐标X %1 Y %2 到 X %3 Y %4 %5；值输入:x0,y0,x1,y1,pixel | OLED 在一个范围内显示图片 `stc32g.js` | |
| `oled_init` | OLED初始化 | OLED初始化 `stc32g.js` | |
| `oled_set_pixel` | OLED显示点坐标X %1 Y %2；值输入:x,y | OLED 在坐标 (X,Y) 显示一个像素点 `stc32g.js` | |
| `oled_show_bmp` | OLED显示图片 %5 坐标 X %1 Y %2 到 X %3 Y %4；值输入:x0,y0,x1,y1,VAR | OLED显示图片在（x1,y1）到（x2,y2） `stc32g.js` | |
| `oled_show_char` | OLED显示字符 %3 坐标X %1 Y %2；值输入:x,y,char | OLED 在坐标 (X,Y) 显示一个字符 `stc32g.js` | |
| `oled_show_circle` | OLED画圆 %5 坐标X %1 Y %2 半径 %3 %4；值输入:x,y,r,pixel,state | OLED画圆 `stc32g.js` | |
| `oled_show_float` | OLED显示小数 %3 精度 %4 坐标X %1 Y %2；值输入:x,y,num,precision | OLED 在坐标 (X,Y) 显示一个小数 `stc32g.js` | |
| `oled_show_font` | OLED显示汉字 %1 坐标X %2 Y %3 字体大小 %4；值输入:string,x,y,size | OLED 在坐标 (X,Y) 显示一个指定字体大小的汉字 `stc32g.js` | |
| `oled_show_line` | OLED画线坐标X %1 Y %2 到 X %3 Y %4 %5；值输入:x0,y0,x1,y1,pixel | OLED画线 `stc32g.js` | |
| `oled_show_num` | OLED显示数字 %3 坐标X %1 Y %2；值输入:x,y,num | OLED 在坐标 (X,Y) 显示一个数值 `stc32g.js` | |
| `oled_show_rectangle` | OLED绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5；值输入:x0,y0,x1,y1,pixel,state | OLED绘制矩形 `stc32g.js` | |
| `oled_show_string` | OLED显示字符串 %3 坐标X %1 Y %2；值输入:x,y,string | OLED 在坐标 (X,Y) 显示一个字符串 `stc32g.js` | |
| `oled_show_triangel` | OLED绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7；值输入:x0,y0,x1,y1,x2,y2,pixel,state | OLED绘制三角形 `stc32g.js` | |
| `pcf8563_init` | RTC初始化 | RTC初始化 `stc32g.js` | |
| `pcf8563_read_rtc` | RTC读取数据 | RTC读取数据 `stc32g.js` | |
| `pcf8563_write_rtc` | RTC设置时间 日期 时间 | RTC 设置时间和日期 `stc32g.js` | |
| `pf_FRESULT` | %1；值输入:num | 文件系统 返回值选取 `stc32g.js` | |
| `pf_br` | 获取实际读取/写入数据长度 | 获取实际读取/写入数据长度 `stc32g.js` | |
| `pf_fileinfo_fname` | 获取文件名 | 获取文件名 `stc32g.js` | |
| `pf_lseek` | 设置读取文件指针偏移量 %1；值输入:ofs | 设置读取文件指针偏移量 `stc32g.js` | |
| `pf_mount` | 文件系统挂载物理设备 %1；值输入:state | 文件系统挂载物理设备选择 `stc32g.js` | |
| `pf_open` | 打开文件 %1；值输入:path | 打开文件 `stc32g.js` | |
| `pf_opendir` | 打开目录 %1；值输入:path | 打开目录 `stc32g.js` | |
| `pf_read` | 读文件数据地址 %1 长度 %2；值输入:buff,btr | 读文件数据长度到指定数组 `stc32g.js` | |
| `pf_readdir` | 读取目录文件信息 | 读取目录文件信息 `stc32g.js` | |
| `pf_res` | 文件操作返回状态 | 文件操作返回状态 `stc32g.js` | |
| `pf_write` | 写文件数据地址 %1 长度 %2；值输入:buff,btw | 从指定数组写文件数据长度 `stc32g.js` | |
| `pins_adc` | 值输入:PIN |  `pins.js` | |
| `pins_all` | 值输入:PIN |  `pins.js` | |
| `pins_digital` | 值输入:PIN |  `pins.js` | |
| `pins_interrupt` | 值输入:PIN |  `pins.js` | |
| `pins_pwm` | 值输入:PIN |  `pins.js` | |
| `pins_value` | 值输入:PIN |  `pins.js` | |
| `ports` | 值输入:PIN |  `pins.js` | |
| `printf1` | 值输入:VAR | 串口格式化打印输出。 如果要输出多个参数，可以点击蓝色齿轮，然后把左边的项目拖到列表里，就能多一个输入框， 自己再拖入一 `interrupt.js` | |
| `printf_create_with_container` | — |  `interrupt.js` | |
| `printf_create_with_item1` | 值输入:TYPEVAR |  `interrupt.js` | |
| `printf_create_with_item2` | — |  `interrupt.js` | |
| `printf_create_with_item` | — |  `interrupt.js` | |
| `printf_small` | 值输入:VAR | 串口格式化打印输出 `stc32g.js` | |
| `printf` | 值输入:VAR |  `interrupt.js` | |
| `procedures_callback` | 值输入:NAME |  `interrupt.js` | |
| `procedures_defcallback` | UART初始化 系统频率 MHz；值输入:NAME,PARAMS,MHz_select |  `interrupt.js` | |
| `pwm_duty` | PWM调整 设置引脚 占空比 | 调整PWM占空比 `stc32g.js` | 📊28+ |
| `pwm_freq` | PWM调整 设置引脚 频率 占空比 | 调整PWM频率和占空比 `stc32g.js` | |
| `pwm_init` | PWM初始化 设置引脚 频率 占空比 | 初始化设置PWM频率和占空比，要注意P和N互补输出通道只能单独使能，如要同时输出，只能为互补输出，其中占空比和最大占空比 `stc32g.js` | 📊7+ |
| `qma7981_enable_irq` | QMA7981启用 %1 中断；值输入:state | QMA7981启用运动检测算法中断 `stc32g.js` | |
| `qma7981_get_acc` | QMA7981读 %1 轴加速度；值输入:state | QMA7981读三轴加速度值 `stc32g.js` | |
| `qma7981_init` | QMA7981初始化 | QMA7981初始化 `stc32g.js` | |
| `qma7981_irq_hdlr` | QMA7981读中断 | QMA7981读中断 `stc32g.js` | |
| `qma7981_irq` | %1 中断；值输入:state | QMA7981中断类型返回值 `stc32g.js` | |
| `qma7981_read_acc` | QMA7981刷新数据 | QMA7981刷新数据 `stc32g.js` | |
| `qma7981_read_stepcounter` | QMA7981获取步数 | QMA7981获取步数 `stc32g.js` | |
| `rgb_init` | 初始化RGB引脚 共 个 | 初始化 RGB 的控制引脚和总共 RGB 灯数量 `stc32g.js` | |
| `rgb_showcolor` | 第 %1 个RGB写入 (0~255) R %2 G %3 B %4；值输入:rgbList,r,g,b | 设置第几个灯显示指定 RGB 颜色值 `stc32g.js` | |
| `rgb_showimage` | 第 %1 个RGB写入 %2 亮度（0-255） %3；值输入:rgbList,00,rgblight | 设置第几个灯显示下拉框内常用颜色和亮度 `stc32g.js` | |
| `rtc_date_get` | 获取日期rtc 日期 日期格式；值输入:ADC,speed,speed,Boolean | 读取AD值 `interrupt.js` | |
| `rtc_date_set` | 设置日期rtc 日期 日期格式；值输入:ADC,speed,speed | 内部定时器中断 `interrupt.js` | |
| `rtc_time_get` | 获取时间rtc 时间 时间格式；值输入:ADC,speed,speed,Boolean | 读取AD值 `interrupt.js` | |
| `rtc_time_set` | 设置时间rtc 时间 时间格式；值输入:ADC,speed,speed | 内部定时器中断 `interrupt.js` | |
| `serial_config` | 串口配置 波特率 中断接收回调；值输入:ADC,speed,speed | 内部定时器中断 `interrupt.js` | |
| `serial_rec_func` | 串口配置 波特率 中断接收回调；值输入:ADC,speed,speed | 内部定时器中断 `interrupt.js` | |
| `serial_send` | 串口发送 数据地址；值输入:ADC,speed | 内部定时器中断 `interrupt.js` | |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2；值输入:SCL,SDA | 软件I2C初始化 `stc32g.js` | |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4；值输入:device_addr,reg_addr,number,VAR | 软件I2C读取n个字节数据 `stc32g.js` | |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4；值输入:device_addr,reg_addr,number,VAR | 软件I2C写入n个字节数据 `stc32g.js` | |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3；值输入:SCK,MISO,MOSI | 软件SPI初始化 `stc32g.js` | |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 `stc32g.js` | |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1；值输入:out | 软件SPI写1个字节数据 `stc32g.js` | |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位；值输入:ADC,speed,speed,speed,speed | 内部定时器中断 `interrupt.js` | |
| `spi_rec` | SPI接收 字长；值输入:ADC | 内部定时器中断 `interrupt.js` | |
| `spi_send` | SPI发送 数据；值输入:ADC | 内部定时器中断 `interrupt.js` | |
| `spi_sendrec` | SPI发送接收数据；值输入:ADC | 内部定时器中断 `interrupt.js` | |
| `stc32g_set_irc` | 设置工作主频    PLL  1~256 分频；值输入:hz,pll,DIV |  `stc32g.js` | |
| `stc8_tim` | 定时器 初始化 定时长度（微秒）；值输入:tim_select | 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是655 `stc32g.js` | |
| `structs_declare` | 声明 %1 为 %2 %3；值输入:VAR,ioinput,area | 声明结构体 `stc32g.js` | |
| `structs_get` | %1；值输入:VAR | 获取结构体 `stc32g.js` | |
| `structs_set` | 设置 %1 值为 %2；值输入:VAR,VALUE | 设置结构体 `stc32g.js` | |
| `text_join` | 连接文本%1 %2；值输入:ADD0,ADD1 |  `stc32g.js` | 📊27+ |
| `tft_lcd_clear` | TFT彩屏清屏并设置背景颜色 %1；值输入:color | TFT 彩屏清屏并设置背景颜色 `stc32g.js` | |
| `tft_lcd_colors` | %1；值输入:color | 颜色 `stc32g.js` | |
| `tft_lcd_direction` | TFT彩屏显示方向↺ %1；值输入:direction | TFT彩屏显示方向 `stc32g.js` | |
| `tft_lcd_draw_circle` | TFT彩屏画圆 %5 坐标X %1 Y %2 半径 %3 颜色 %4；值输入:x,y,r,color,state | TFT彩屏画圆 `stc32g.js` | |
| `tft_lcd_draw_line` | TFT彩屏画线坐标X %1 Y %2 到 X %3 Y %4 颜色 %5；值输入:x0,y0,x1,y1,color | TFT彩屏画线 `stc32g.js` | |
| `tft_lcd_draw_point` | TFT彩屏画点X %1 Y %2；值输入:x,y | TFT彩屏画点 `stc32g.js` | |
| `tft_lcd_draw_rectangle` | TFT彩屏绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 颜色 %5；值输入:x0,y0,x1,y1,color,state | TFT彩屏绘制矩形 `stc32g.js` | |
| `tft_lcd_draw_triangel` | TFT彩屏绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 颜色 %7；值输入:x0,y0,x1,y1,x2,y2,color,state | TFT彩屏绘制三角形 `stc32g.js` | |
| `tft_lcd_fill` | TFT彩屏填充坐标X %1 Y %2 到 X %3 Y %4 颜色 %5；值输入:x0,y0,x1,y1,color | TFT彩屏填充 `stc32g.js` | |
| `tft_lcd_init` | TFT彩屏初始化DATAPORTH %1 RESET %3 CS %4 RS %5 WR %6 RD %7；值输入:DATAPORTH,DATAPORTL,RESET,CS,RS,WR,RD | TFT彩屏各引脚初始化 `stc32g.js` | |
| `tft_lcd_point_color` | TFT彩屏设置画笔颜色 %1；值输入:color | TFT彩屏设置画笔颜色 `stc32g.js` | |
| `tft_lcd_read_id` | TFT彩屏读取ID号 | TFT彩屏读取ID号 `stc32g.js` | |
| `tft_lcd_read_point` | TFT彩屏读点X %1 Y %2；值输入:x,y | TFT彩屏读点 `stc32g.js` | |
| `tft_lcd_set_cursor` | TFT彩屏设置光标位置X %1 Y %2；值输入:x,y | TFT彩屏设置光标位置 `stc32g.js` | |
| `tft_lcd_set_windows` | TFT彩屏设置显示窗口坐标X %1 Y %2 到 X %3 Y %4；值输入:x0,y0,x1,y1 | TFT彩屏设置显示窗口 `stc32g.js` | |
| `tft_lcd_show_char` | TFT彩屏显示字符 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7；值输入:x,y,char,fc,bc,size,mode | 彩屏显示字符，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 `stc32g.js` | |
| `tft_lcd_show_float` | TFT彩屏显示小数 %3 精度（1~4） %8 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7；值输入:x,y,num,fc,bc,size,mode,precision | 彩屏显示小数，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 `stc32g.js` | |
| `tft_lcd_show_font` | TFT彩屏显示汉字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7；值输入:x,y,hz,fc,bc,size,mode | 彩屏显示汉字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 `stc32g.js` | |
| `tft_lcd_show_num` | TFT彩屏显示数字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7；值输入:x,y,num,fc,bc,size,mode | 彩屏显示数字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 `stc32g.js` | |
| `tft_lcd_show_string` | TFT彩屏显示字符串 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7；值输入:x,y,string,fc,bc,size,mode | 彩屏显示字符串，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 `stc32g.js` | |
| `timer_count_clean` | 计数器清除；值输入:TIM_MODE | 清除计数值 `stc32g.js` | |
| `timer_count_init` | 计数器初始化；值输入:TIM_MODE | 计数器初始化 `stc32g.js` | |
| `timer_count_read` | 计数器读取；值输入:TIM_MODE | 计数器读取 `stc32g.js` | |
| `timer_us` | 计数器模式 us；值输入:TIM_MODE | 计数器模式 `stc32g.js` | |
| `timer_values` | 值输入:PIN,Number |  `pins.js` | |
| `touch_adjust` | 彩屏触摸校准 | 彩屏触摸校准 `stc32g.js` | |
| `touch_get_point` | 彩屏触摸刷新数据 | 彩屏触摸刷新坐标和压力值 `stc32g.js` | |
| `touch_init` | 彩屏触摸初始化程序 %1；值输入:state | 彩屏触摸初始化程序，选择是否需要校准。 `stc32g.js` | |
| `touch_read_pressure` | 彩屏触摸读取压力值 | 彩屏触摸读取压力值 `stc32g.js` | |
| `touch_read_raw` | 彩屏触摸读取 %1 的AD值；值输入:state | 彩屏触摸读取X/Y的AD值 `stc32g.js` | |
| `touch_read` | 彩屏触摸读取 %1 的坐标；值输入:state | 彩屏触摸读取X/Y坐标 `stc32g.js` | |
| `twen_board_init` | 天问51开发板初始化 | HC595禁止输出，熄灭RGB，天问51的mini、nano、core、zero等不需要 `stc32g.js` | |
| `uart_clear_flag` | 清除；值输入:uart_select,rxtx_select | 清除串口接收/发送中断请求标志位 `stc32g.js` | |
| `uart_get_flag` | 读；值输入:uart_select,rxtx_select | 读串口接收/发送中断请求标志位 `stc32g.js` | |
| `uart_init` | 波特率；值输入:uart_init_select | 设置串口波特率，下拉框里没有需要的波特率，可以自己添加数字模块后修改 `stc32g.js` | |
| `uart_putbuff` | 发送数组 长度；值输入:uart_select,CONTENT | 串口发送指定长度的数组数据 `stc32g.js` | |
| `uart_putchar` | 发送字符；值输入:uart_select | 串口单个字符输出 `stc32g.js` | |
| `uart_putstr` | 发送字符串；值输入:uart_select | 串口字符串输出 `stc32g.js` | |
| `uart_read` | 获取串口接收缓存数据；值输入:uart_select,String |  `stc32g.js` | |
| `uart_send` | 串口发送 | 获取串口发送数据。 `interrupt.js` | |
| `w25qxx_erase_chip` | Flash全片擦除，需等待很长时间 | Flash全片擦除，需等待很长时间 `stc32g.js` | |
| `w25qxx_erase_sector` | Flash擦除指定扇区 %1；值输入:Dst_Addr | Flash擦除指定扇区 `stc32g.js` | |
| `w25qxx_init` | Flash初始化 CS片选引脚 %1；值输入:CS | Flash初始化 `stc32g.js` | |
| `w25qxx_model` | %1；值输入:model | W25QXX芯片型号，配合读取芯片 ID 模块一起使用。 `stc32g.js` | |
| `w25qxx_power_down` | Flash进入掉电模式 | Flash进入掉电模式 `stc32g.js` | |
| `w25qxx_read_id` | Flash读取芯片ID | Flash读取芯片ID `stc32g.js` | |
| `w25qxx_read` | Flash在地址 %1 开始读取长度 %2 的数据到 %3；值输入:ReadAddr,NumByteToRead,VAR | Flash在指定地址开始读取指定长度的数据 `stc32g.js` | |
| `w25qxx_wake_up` | Flash唤醒 | Flash唤醒 `stc32g.js` | |
| `w25qxx_write` | Flash在地址 %1 开始写入长度 %2 的数据从 %3；值输入:WriteAddr,NumByteToWrite,VAR | Flash在指定地址开始写入指定长度的数据 `stc32g.js` | |
| `watchdog_func` | 独立看门狗 时间 执行函数；值输入:ADC,speed,VAR | 内部定时器中断 `interrupt.js` | |
| `watchdog` | 独立看门狗 时间；值输入:ADC,speed | 内部定时器中断 `interrupt.js` | |
