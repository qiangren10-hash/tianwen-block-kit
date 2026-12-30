# 10 天问Block 自带图形块完整注释手册

本手册由天问Block 安装目录（`C:\twenblock\app\dist\<主板>\haodabit_blocks\blocks\*.js`）的块定义源码自动提取，
包含每个内置图形块的 **type（.hd 里的标识符）**、块上显示文字、**官方 tooltip 注释**、参数字段和 helpUrl。
这是『所有自带块』的权威注释来源——AI 生成 .hd 工程、讲解积木、选择块时以此为准，不要臆造块类型。

> 说明：
> - `type` 就是 .hd XML 里 `<block type="...">` 的值。
> - `参数` 是字段/输入名，对应 .hd 里的 `<field name="...">` 或 `<value name="...">`。
> - `tooltip` 是软件里右键积木『帮助』显示的官方中文说明。
> - 原始机器可读数据在 `_blocks_raw.json`，可用脚本查询。

## ASRPRO 语音芯片（asrpro）— 156 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `ASR_send_id` | 发送ID为 识别成功消息 |  |  |
| `adc_read` | 读入ADC值 | 读取ADC值。ADC分辨率为12位，返回值范围为0~4095. |  |
| `asr_add_id` | 添加语音   播放ID为 |  | NAME, id |
| `asr_baoboid` | 添加播报语音 设置ID为 |  | play, id |
| `asr_easystart_pin_setup` | 引脚初始化 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平 |  | PIN0, STATE0, PIN1, STATE1, PIN2, STATE2, PIN3, STATE3, PIN4, STATE4, PIN5, STATE5, PIN6, STATE6, PIN7, STATE7 |
| `asr_easystart_setup` | 上电初始状态 语音播报人 语音合成音量 语速 上电播报语音 退出播报语音 设置播报音量为 唤醒 设置唤醒退出时间 秒 引 | 可设置语音播放人音色，通过下拉菜单可选择18种不同的音色，包含14种中文，4种英文。 音量可从下拉菜单选择2-20范围内的音量大小，语音播放的快慢也可通过下拉菜单调整。 可设置PA0-PC4 10个引脚的状态，分别为输入、输出低电平、输出高电平。 可以设置3个串口波特率，需要注意对应的引脚。 上电播报语音为上电时ASRPRO自动播放的语音，可在输入框内自由修改文字内容，输入内容 要保持全是中文或全 | VOICE_SET, vol, speed, WELCOME, SLEEP, play_vol, mode, second, PIN0, STATE0, PIN1, STATE1, PIN2, STATE2, PIN3, STATE3, PIN4, STATE4, PIN5, STATE5, PIN6, STATE6, PIN7, STATE7, PIN8, STATE8, PIN9, STATE9, baud, baud1, TX_1, RX_1, baud2, TX_2, RX_2 |
| `asr_event_analog_read` | 引脚 模拟量值 | 判断对应引脚的电平，也可以通过逻辑模块来同时判断多个引脚的状态。 | logic, Boolean |
| `asr_event_analog_write` | 引脚 PWM 频率 占空比（1~999） | 引脚输出PWM，一般应用建议设置在2M以下，2M以上需要修改底层驱动，不然会不准。 占空比范围为1到999。要注意芯片总共有6路PWM通道，可以分配到不同引脚。 |  |
| `asr_event_digital_read` | 引脚 电平为 | 判断对应引脚的电平。 | Boolean |
| `asr_event_digital_write` | 设置引脚 电平 | 设置对应引脚的电平状态，包含高、低两种状态。共支持28个引脚。 |  |
| `asr_event_hz_duty_table` |  |  | baud, Number |
| `asr_event_hz_table` |  |  | hz, Number |
| `asr_event_pins_digital` |  |  | PIN, Number |
| `asr_event_pins_pwm` |  |  | PIN, Number |
| `asr_event_pins_value` |  |  | PIN, Number |
| `asr_event_play_audio` | 播放语音 | 使用的时候要在唤醒状态才会执行，也可以在前面添加唤醒模块来实现自动唤醒播报。 | audio |
| `asr_event_play_num` | 以 播报数字 | 支持号码和数字两种模式，支持2位小数，支持最大整数为9千亿，支持负数。 号码模式一般为个位数的播放，如数字“0-9”； 数值模式则为有计数单位的数值，比如100播放为一百。 | mode |
| `asr_event_serial_begin` | 波特率 TX RX 超时时间(ms) | 设置对应串口的波特率，其中超时时间为用来判断数据是否接收完毕，默认10ms。 | serial_select, TX, RX |
| `asr_event_servo_write` | 设置舵机 角度为（0~180°） | 设置舵机转动角度，使用的时候需要注意舵机的供电问题，舵机电源需要单独供电。 |  |
| `asr_event_set_pulse` | 设置引脚 秒 个 | 设置引脚输出高脉冲或者低脉冲，填写脉冲间隔时间。 | state |
| `asr_event_set_rgb` | 设置板载灯 | ASRPRO板载一颗LED灯，连接在PA4引脚，图形块支持灯的亮灭。 如需要更多效果，可以自己通过设置PWM模块或者设置引脚电平模块来单独控制PA4引脚。 | state |
| `asr_event_setup_wakeup` | 唤醒 |  | mode |
| `asr_id` | 添加识别词 类型   回复语音   识别标识ID为 | 可添加命令词或唤醒词，设置回复语音和标识ID。 ID号需要自己设置，设置范围为0-499，500开始的ID为系统自动生成使用，一般用户不要去设置。 | ASR, leibie, huifu, id |
| `asr_jiaxing_analog_read` | 引脚 模拟量值 | 判断对应引脚的电平，也可以通过逻辑模块来同时判断多个引脚的状态。 | logic, Boolean |
| `asr_jiaxing_analog_write` | 引脚 PWM 频率 占空比% | 引脚输出PWM，一般应用建议设置在2M以下，2M以上需要修改底层驱动，不然会不准。 占空比范围为1%到99%。要注意芯片总共有6路PWM通道，可以分配到不同引脚。 |  |
| `asr_jiaxing_baudrate_table` |  |  | baud, Number |
| `asr_jiaxing_digital_read` | 引脚 电平为 | 判断对应引脚的电平。 | Boolean |
| `asr_jiaxing_digital_write` | 设置引脚 电平 | 设置对应引脚的电平状态，包含高、低两种状态。共支持28个引脚。 |  |
| `asr_jiaxing_exit` | 退出语音 | 退出语音是芯片进入待机模式时播放的一段声音。 | NAME |
| `asr_jiaxing_hz_duty_table` |  |  | baud, Number |
| `asr_jiaxing_hz_table` |  |  | hz, Number |
| `asr_jiaxing_pins_digital_table` |  |  | PIN, Number |
| `asr_jiaxing_playmp3` | 触发内置报警声 |  |  |
| `asr_jiaxing_recognition` | 当识别到  时执行 同时回复 | 唤醒词或命令词设置建议使用3-5个不同字，ABCD格式的，识别效果最优，AABB、ABAB格式的唤醒词也容易产生误识别。 回复词可以为空，空就是没有回复语音。 事件框里可以放执行模块。 | leibie, ASR, huifu |
| `asr_jiaxing_serial_begin` | 波特率 超时时间(ms) | 设置对应串口的波特率，其中超时时间为用来判断数据是否接收完毕，默认10ms。 | serial_select |
| `asr_jiaxing_serial_read` | 当 接收到的值为 时 | 串口接收程序会自动比对接收到的字符，如果一致，则自动触发执行框里面的程序模块。 ASR芯片支持三路串口，Serial为串口0，引脚为PB5(TX)、PB6(RX)； Serial1为串口1，引脚为PA2(TX)、PA3(RX)； Serial2为串口2,引脚为PA5(TX)、PA6(RX)。 串口0为程序下载接口，默认已经连接到USB口，一般用作调试和烧写程序使用。 串口参数默认为：波特率9600 | serial_select |
| `asr_jiaxing_servo_write` | 设置舵机 角度为（0~180°） | 设置舵机转动角度，使用的时候需要注意舵机的供电问题，舵机电源需要单独供电。 |  |
| `asr_jiaxing_set_rgb` | 设置板载RGB | ASR-ONE板载一颗共阴RGB灯，对应的引脚分别为P14(B)、P15(R)、P16(G)。 图形块支持红灯、绿灯、蓝灯、白灯共4种灯的亮灭。 如需要更多效果，可以自己通过设置PWM模块或者设置引脚电平模块来单独控制RGB引脚。 | alrm, state |
| `asr_jiaxing_setup` | 播报音设置 音量 语速 | 语音模块的播报音支持18种人声，包含14种中文，4种英文，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软件会播放试听语音，方便你选择。 | NAME, vol, speed |
| `asr_jiaxing_welcom` | 添加欢迎词 | 欢迎词是芯片上电后自动播放的一段声音。 | NAME |
| `asr_jiaxing_while_cond` | 当 时 | 程序填空处的值，条件成立时会自动触发执行框里面的程序模块。 |  |
| `asr_selflearning` | 自学习语音设置 点击【√】获取更多资料和解决方案→ ID[10300] 学习-唤醒词 回复语 ID[10302] 学习- | 自学习语音设置可以通过自学习功能设置自定义唤醒词和命令词，不需要再次编译下载程序。 自学习的ID从10300开始到10311，总共可以自定义1个唤醒词，10个命令词。 获取更多资料或解决方案请右键帮助。 | HELP, asr_0_1, asr_0_2, asr_1_1, asr_1_2, asr_1_3, asr_1_4, asr_2_1, asr_2_2, asr_2_3, asr_2_4, asr_3_1, asr_3_2, asr_3_3, asr_3_4, asr_4_1, asr_4_2, asr_4_3, asr_4_4, asr_5_1, asr_5_2, asr_5_3, asr_5_4, asr_6_1, asr_6_2, asr_6_3, asr_6_4, asr_7_1, asr_7_2, asr_7_3, asr_7_4, asr_8_1, asr_8_2, asr_8_3, asr_8_4, asr_9_1, asr_9_2, asr_9_3, asr_9_4, asr_10_1, asr_10_2, asr_10_3, asr_10_4 |
| `asr_selflearning_value` |  |  | PIN, Number |
| `asr_sleep` | 添加退出语音 | 退出语音是芯片进入待机模式时播放的一段声音。 | NAME |
| `asr_snid` | 语音识别ID | 可调用语音识别的ID。 |  |
| `asr_speak` | 播报音设置 合成语音音量 语速 | 语音模块的播报音支持39种人声，包含26种中文，13种英文，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软件会播放试听语音，方便你选择。 | VOICE_SET, vol, speed |
| `asr_speak_ShrimpBrotherVoice` | 播报音设置(虾哥语音) 合成语音音量 语速 | 语音模块的播报音支持39种人声，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软件会播放试听语音，方便你选择。 | VOICE_SET_SHRIMPBROTHERVOICE, vol, speed |
| `asr_speak_baidu` | 播报音设置(百度TTS) 合成语音音量 语速 | 语音模块的播报音(百度TTS)支持10种人声，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软件会播放试听语音，方便你选择。 | VOICE_SET_BAIDU, vol, speed |
| `asr_vol` |  |  | PIN, Number |
| `asr_volume_settings` | 内置音量控制设置   中文   英文 ID[10250] 命令词 回复语 ID[10251] 命令词 回复语 ID[10 | 启用内置音量控制命令。 | CHINESE_STATE, ENGLISH_STATE, vol_max, vol_max_rsp, vol_med, vol_med_rsp, vol_min, vol_min_rsp |
| `asr_welcom` | 添加欢迎词 | 欢迎词是芯片上电后自动播放的一段声音。 | NAME |
| `asrpro_io_adio` | 设置引脚 为 | 设置引脚为数字或是模拟引脚，通过下拉菜单调整。PA0、PA1默认为晶振引脚，输入模式， PC1、PC2、PC3、PC4默认为ADC引脚，输入模式，这些引脚要作为数字引脚功能使用，就需要设置为数字引脚模式。 | IO_NAME, MODE |
| `asrpro_io_direction` | 设置引脚 为 | 设置引脚的模式，输入和输出，通过下拉菜单可改变引脚。 | NAME |
| `asrpro_io_driver_strength` | 设置引脚 驱动 | 设置引脚驱动，有5、10、15、20ma输出四个规格。 | NAME |
| `asrpro_io_open_drain` | 设置引脚 为 | 开漏模式既可读外部状态也可对外输出（高电平或低电平）。 | NAME |
| `asrpro_io_pull` | 设置引脚 为 | 设置引脚为上拉、下拉、上下拉无效。 | NAME |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `clear_irq` | 清除中断引脚 | 清除中断引脚。 |  |
| `controls_nop` | 空指令 | 执行一个指令需要的时间，由系统频率确定，用在需要精确时间的场合里，。 |  |
| `controls_repeat_forever` |  |  |  |
| `create_array2_with_text` | { } |  | TYPE, list_name, TEXT |
| `create_queue` | 新建队列消息 单消息长度   队列最多消息数 | 新建队列消息，可修改消息名、消息长度单位为字节、最多消息数。 | name, len, num |
| `critical` | 临界保护 | 让操作系统的任务调度时不会打断，不会打断里面程序的执行。 |  |
| `delay_us` | 延时 %1 微秒 | 图形化模块提供了常用几种微秒级的延时函数，微秒级的延迟不是十分精确，使用的时候要注意。 延时1/5/10/50/100微秒。 | ioinput |
| `enter_wakeup` | 马上唤醒 秒后退出 | 马上唤醒设置好时间退出。 |  |
| `exit_wakeup_deal` | 马上退出 | 马上退出。不能用在中断里。 |  |
| `get_wakeup_state` | 获取休眠状态 |  |  |
| `gpio_digitalr` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回1；低电平，返回0。 |  |
| `gpio_digitalw` | 写引脚 为 | 写引脚的电平状态，1 为高电平；0 为低电平。 |  |
| `gpio_funmode` | 设置引脚 复用功能为 | 设置引脚的复用功能，通过下拉菜单可选择功能。 | fun |
| `gpio_funmode_setup` | 设置引脚 功能为 | 设置引脚的功能，通过下拉菜单可选择功能。 | PIN, fun |
| `gpio_irq` | 引脚 设置为 中断 | 当引脚设置为某个触发中断事件，共有高电平、低电平、上升沿、下降沿、双边沿触发五个条件。 | NAME |
| `gpio_pinmode` | 设置引脚 模式 | 设置引脚的模式，输入和输出，通过下拉菜单可改变引脚。 | mode |
| `haodabit_millis` | 计时器(毫秒) | 计时器 |  |
| `haodabit_setwifi` | 物联网-设置Wi-Fi名称 %1 Wi-Fi密码 %2 | 物联网连接Wi-Fi | SSID, password |
| `haodabit_wifi_available` | 物联网-检测到消息 | 设备从物联网检测到消息 |  |
| `haodabit_wifi_publish` | 物联网-发送字符串 %2 到MAC地址 %1 | 物联网发送字符串到mac地址对应设备 | mac, string |
| `haodabit_wifi_publish_name` | 物联网-发送变量 %2 = %3 到MAC地址 %1 | 物联网发送变量到mac地址对应设备 | mac, string, num |
| `haodabit_wifi_publish_number` | 物联网-发送数值 %2 到MAC地址 %1 | 物联网发送数字到mac地址对应设备 | mac, string |
| `haodabit_wifi_read` | 物联网-读取%1 | 设备从物联网读取需求信息 | state |
| `haodabit_wifi_read_name` | 物联网-从消息 %2 中读取变量 %1 的值 | 从消息中读取变量的值 | string, STR |
| `haodabit_wifi_read_number` | 物联网-从消息 %1 中读取数值 | 从消息中截取数字 | string |
| `haodabit_wifi_reads` | 物联网-读取消息 | 设备从物联网读取消息 |  |
| `haodabit_wifi_upload` | 物联网-上传字符串 %1 | 物联网上传消息到网站 | string |
| `haodabit_wifi_upload_name` | 物联网-上传变量 %1 = %2 | 物联网发送变量到网站 | string, num |
| `haodabit_wifi_upload_number` | 物联网-上传数值 %1 | 物联网发送数字到网站 | string |
| `hardware_init` | 系统应用初始化 |  |  |
| `hex_values` |  |  | PIN |
| `irq_send` | 中断内  向消息 发送  & 是否唤醒任务 | 中断内部发送消息。 | Msg, TIM |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `lists_array2_setup` | [ ][ ] |  | TYPE, list_name |
| `lists_create_num` | [ ] |  | TYPE, VAR, SIZE |
| `lists_create_with` | [] |  | TYPE, VAR |
| `lists_create_with_item` |  |  |  |
| `lists_create_with_text` | [ ] { } |  | TYPE, VAR, SIZE, TEXT |
| `myasr_recognition` | 当识别到  时执行 同时回复 | 唤醒词或命令词设置建议使用3-5个不同字，ABCD格式的，识别效果最优，AABB、ABAB格式的唤醒词也容易产生误识别。 回复词可以为空，空就是没有回复语音。 事件框里可以放执行模块。 | leibie, ASR, huifu |
| `myasr_serial_readstring` | 当 接收到一帧数据为 时 | 串口接收程序会自动比对接收到的字符，如果一致，则自动触发执行框里面的程序模块。 ASR芯片支持三路串口，Serial为串口0，引脚为PB5(TX)、PB6(RX)； Serial1为串口1，引脚为PA2(TX)、PA3(RX)； Serial2为串口2,引脚为PA5(TX)、PA6(RX)。 串口0为程序下载接口，默认已经连接到USB口，一般用作调试和烧写程序使用。 串口参数默认为：波特率9600 | serial_select |
| `myasr_serial_readstring_hex_get_byte` | 返回一帧16进制数据第 个字节的值 |  |  |
| `myasr_while_cond` | 当 时 | 程序填空处的值，条件成立时会自动触发执行框里面的程序模块。 |  |
| `myasr_while_snid` | 当识别到ID为 时执行 | 识别到ID后就会执行相应的程序。 可以自行拖入数字块自定义ID，数字块在数学与逻辑中。 |  |
| `pin_irq_read` | 读取引脚 是否有中断 | 判断引脚是否有中断。 | Number |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `play_cmid` | 播放语音 ID |  |  |
| `ports` |  |  | PIN |
| `pwm_duty` | 调整占空比为 最大占空比 | 调节占空比和最大占空比 | PWM |
| `pwm_init` | 初始化 频率 最大占空比 占空比初值 | 设置 PWM 引脚、频率、占空比、占空比初值 | PWM_NAME |
| `rec_messga` | 接收消息 存入 & 等待时间 | 在消息队列接收的数据存入到指针中，并可设置等待时间。 | NAME, ticks |
| `send_messga` | 向消息 发送 & 等待时间 | 向消息队列发送指针，指针类型可以时变量、数组、结构，等待时间即为发送消息到队列的时间。 | NAME, ticks |
| `serial_available` | 有数据可读吗？ | 串口有数据可读 获取串口上可读取的数据的字节数该数据是指已经到达并存储在接收缓存（共有64 字节）中，如果没有数据返回-1。available()继承自 Stream 实用类。 语法：SerialUSB.available() | serial_select |
| `serial_begin` | 波特率 | 初始化串口速率，注意：SerialUSB初始化时将暂停程序，连接成功后程序继续执行。 | serial_select |
| `serial_event` | 串口中断 执行 |  | serial_select |
| `serial_flush` | 清空缓存区数据 | flush 函数可让开发板在所有待发数据发送完毕前，保持等待状态。 注意：很多人误认为 flush 函数具有清除开发板接收缓存区的功能。事实上此函数是没有此 功能的。翻译名称为“清空缓存”，不是把缓存里的数据删除，而是等待缓存里的数据发送完毕。 本函数属于 Stream 类。该函数可被 Stream 类的子类所使用，如（Serial, WiFiClient, File 等）。 为了更好的理解 fl | serial_select |
| `serial_parseInt_Float` |  | read() 函数可用于从设备接收到数据中读取一个字节的数据。一般和 write 配套使用。 设备接收到数据时，返回值为接收到的数据流中的 1 个字符。 peek()函数可用于从设备接收到的数据中读取一个字节的数据。但是与read   函数不同的是，使用 peek()函数读取数据后，被读取的数据不会从数据流中 消除。这就导致每一次调用 peek 函数，只能读取数据流中的第一个字符。 然而每一次调用 | serial_select, STAT, Number |
| `serial_print` | 打印 | 串口打印 | String, serial_select |
| `serial_print_hex` | 打印16进制数/自动换行 | 串口打印 16 进制数(换行) | serial_select |
| `serial_println` | 打印（自动换行） | 和串口打印一样功能，多了换行。 | String, serial_select |
| `serial_readstr` | 读取字符串 | 串口读取字符串数据 SerialUSB.readString() | serial_select |
| `serial_readstr_until` | 读取字符串直到 | readStringUntil 函数可用于从设备接收到的数据中读取信息。读取到的数据信息将以字符串形式返回。该函数在满足以下任一条件后都会停止函数执行并返回。  – 读取到指定终止字符  – 达到设定时间（可使用 setTimeout 函数来设置）  当函数读取到终止字符后，会立即停止函数执行。此时函数所返回的字符串为”终止字符” 前的所有字符信息。 | serial_select |
| `serial_setTimeout` | 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 | serial_select |
| `serial_softserial` | 初始化 RX# TX# |  | serial_select |
| `serial_write` | 原始输出 | 串口原始输出 | String, serial_select |
| `set_state_enter_wakeup` | 设置唤醒退出时间 秒 | 设置唤醒退出时间，通过修改参数调整大小。 |  |
| `setup` | 上电初始化 |  |  |
| `softserial_available` | 软串口 有数据可读吗？ |  |  |
| `softserial_begin` | 软串口 波特率 | 初始化串口速率，注意：SerialUSB初始化时将暂停程序，连接成功后程序继续执行。 |  |
| `softserial_event` | 软串口 串口中断 执行 |  |  |
| `softserial_flush` | 软串口 清空缓存区数据 |  |  |
| `softserial_parseInt_Float` | 软串口 |  | STAT, Number |
| `softserial_print` | 软串口 打印 |  | String |
| `softserial_print_hex` | 软串口 打印16进制数/自动换行 |  |  |
| `softserial_println` | 软串口 打印（自动换行） |  | String |
| `softserial_readstr` | 软串口 读取字符串 |  |  |
| `softserial_readstr_until` | 软串口 读取字符串直到 |  |  |
| `softserial_setTimeout` | 软串口 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 |  |
| `softserial_softserial` | 软串口 初始化 RX# TX# |  |  |
| `softserial_write` | 软串口 原始输出 |  | String |
| `softtimer` | 软件定时器 每隔 ms 每隔 ms | 软件定时器每隔一段时间运行触发事件，可设置单次运行和重复运行。 | ms, run, ms, run |
| `softtimer_start` | 启动软件定时器 | 启动软件定时器。 |  |
| `softtimer_stop` | 停止软件定时器 | 停止软件定时器。 |  |
| `sys_sleep_hook` | 当退出时 |  |  |
| `text_join` |  |  | String |
| `thread_app` | 新建线程   优先级 占用内存 | 使用多线程可以让多个任务在操作系统的调度下分时并行执行。 可以在模块内修改线程名、优先级、占用内存，优先级数字约大级别越高， 占用内存最高512，需要根据程序整体合理分配。 建议先设置最大，再慢慢减小，查看运行情况是否正常来确定最终大小。 | app_name, uxPriority, mem |
| `tim_attachinterrupt` | 定时器 设置每隔 执行 | 定时器设置和回调函数，每隔一段时间执行。 | tim_select, UNIT |
| `tim_detachinterrupt` | TIM定时器 复位 |  | tim_select |
| `tim_disable` | 定时器 关闭 | 关闭对应的定时器。 | tim_select |
| `tim_duty_updata` | 定时器 更新定时时间 | 更新定时器时间。 | tim_select, UNIT |
| `tim_enable` | 定时器 启动 | 启用对应的定时器。 | tim_select |
| `timer_values` |  |  | PIN, Number |
| `variables_declare` | 声明 %1 为 %2 并赋值为 %3 |  | VAR, ioinput, VALUE |
| `vol_set` | 设置播报音量为 | 通过参数修改可调节音量大小。 |  |

## STC8 系列（天问51）（stc8）— 293 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `LedArray` | 点阵显示图案 | 设置点阵显示图案 | a00, a10, a20, a30, a40, a50, a60, a70, a01, a11, a21, a31, a41, a51, a61, a71, a02, a12, a22, a32, a42, a52, a62, a72, a03, a13, a23, a33, a43, a53, a63, a73, a04, a14, a24, a34, a44, a54, a64, a74, a05, a15, a25, a35, a45, a55, a65, a75, a06, a16, a26, a36, a46, a56, a66, a76, a07, a17, a27, a37, a47, a57, a67, a77 |
| `LedArray1` | 点阵显示图案 %1 | 设置点阵显示自带图案 | img |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `RTC_date` |  | 日期 | String |
| `RTC_get` | RTC读取时间 %1 | RTC 读取时间选取，可选择年、月、日、周、时、分、秒。 | state |
| `RTC_set` | RTC设置时间 %1 为 %2 | RTC设置时间 | state, num |
| `RTC_time` |  | 时间 | String |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 时钟 分频 输出值位数 | ADC初始化有三个参数，ADC引脚（STC8G1K08要用扩展库），分频就是ADC时钟快慢， 输出8bit-12bit不是对应真实转换位数是对转换结果的移位，12bit不左移，11bit左移一位，10bit左移二位，依此类推。 最大转换位数以芯片手册为准。 | ADC_SYSclk_DIV, ADC_BIT |
| `adc_read` | 读入ADC值 | 如果 10 位 AD，采样值范围为 0-1023；12 位 AD，采样值范围为 0-4095； |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 设置PWM的分辨率，和PWM频率也有关，默认1000 |  |
| `c51_ReadPin` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_ReadPort` | 读取端口 | 读端口的电平状态，返回一个字节，用一个字节的 8 个位，对应端口的 8 个引脚。引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `c51_WritePin` | 写引脚 电平 | 写引脚的电平状态，1 为高电平；0 为低电平。 |  |
| `c51_WritePort` | 写端口 值为 | 写端口的电平状态，用一个字节的 8 个位，对应端口的 8 个引脚。1 为高电平；0 为低电平。 |  |
| `c51_clock_init` | 初始化设置系统频率为 MHz | 设置频率为延时函数的基准频率，不改变时钟工作频率，一般24Mhz | MHz_select |
| `c51_delay` | 初始化设置系统频率为 MHz | 设置软件延时外部晶振频率  (这里需注意 C51 系列单片机没有内置晶振，所以需要外接晶振。在使用定时器、延时等 功能的时候，先要根据实际外接的晶振频率来设置晶振频率大小，否则将无法使用。) | MHz_select |
| `c51_get_interrupt` | 读 | 读对应中断状态 | interrupt_select |
| `c51_interrupt` | 设置中断 | 设置对应中断状态 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 %1 %2 触发 |  | int, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 外部中断0~4，默认执行函数是EX_0；有多个中断时，根据需要修改。 | mode, NAME, cache |
| `c51_set_interrupt` | 设置 | 设置中断标志 | interrupt_select1, state |
| `c51_tim` | 定时器 定时长度（微秒） | 定时器初始化设置。 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `c51_tim_clear_ie` | 清除外部中断 请求标志 | 清除外部中断请求标志 | tim_select |
| `c51_tim_clear_tf` | 清除定时器 溢出标志 | 清除定时器溢出标志 设置 TFn 寄存器数值为 0。 | tim_select |
| `c51_tim_get_ie` | 读外部中断 请求标志 | 读外部中断请求标志 | tim_select |
| `c51_tim_get_tf` | 读定时器 溢出标志 | 读定时器溢出标志 读取 TFn 寄存器数值。 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器的中断开关 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 启动定时器。 设置 TRn 寄存器为 1。 | tim_select |
| `c51_tim_stop` | 停止定时器 | 停止定时器。 设置 TRn 寄存器为 0。 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 定时器用的中断号为 1，寄存器组默认使用 1。 定时器中断执行函数默认是T_TRQ0，有多个定时器中断函数时，要自己修改成不同名字。 | mode, NAME, cache |
| `c51_uart` | 串口初始化 波特率 | 串口引脚和波特率设置。  系统频率根具外接晶振大小决定。 | Content |
| `c51_uart_get_sconpconsbuf` | 读 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_get_sconsbuf` | 读 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读串口的 TI/RI/REN 寄存器 | uart_select, tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口接收中断函数。 串口 1 中断号为 4； 串口 2 中断号为 8； 串口 3 中断号为 17； 串口 4 中断号为 18； | uart_select, NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 设置串口中断，同时打开总中断 | uart_select, state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_set_sconsbuf` | 设置 值为 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 写串口的 TI/RI/REN 寄存器值 | uart_select, tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `controls_tim` | TIM定时器设置 每隔 执行函数 | 内部定时器中断 | UNIT, VAR |
| `controls_tim_start` | TIM定时器设置 每隔 微秒 再次启动 | TIM开始计时 |  |
| `controls_tim_stop` | TIM定时器 停止 | TIM停止计时 |  |
| `delay_us` | 延时 %1 微秒 | 延时一段时间，频率为24M。 | ioinput |
| `dht11_init` | DHT11初始化在 %1 | 初始化 DHT11 的控制引脚 | ioinput |
| `dht11_read` | 读DHT11 %1 | 读DHT11温湿度 | state |
| `disk_initialize` | SD卡初始化 CS片选引脚 %1 | SD卡初始化 | CS |
| `disk_readp` | SD卡读数据扇区 %1 偏移 %2 字节长度 %3 到 %4 | 从 SD 卡中的第几个扇区，偏移量是多少，读取多少个字节到指定数组中。 | sector, offset, count, buff |
| `disk_writep` | SD卡写数据扇区 %1 字节长度 %2 从 %3 | SD卡从指定数组中，写入字节长度，到第几个扇区。 | sector, count, buff |
| `ds18b20_init` | DS18B20初始化在 %1 | 初始化 18B20 的控制引脚 | ioinput |
| `ds18b20_read_temperature` | 读DS18B20温度 | 读DS18B20温度 |  |
| `eeprom_read` | EEPROM读 %1 地址 %2 长度 %3 到 %4 | EEPROM在指定地址开始读取指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_read_one` | EEPROM读 地址 | EEPROM任意地址读出各类型数据 | type |
| `eeprom_sector_erase` | EEPROM擦除指定地址所在扇区 地址 %1 | EEPROM擦除指定扇区，扇区中任意一个字节地址都是扇区地址。 | EE_address |
| `eeprom_write` | EEPROM写 %1 地址 %2 长度 %3 从 %4 | EEPROM在指定地址开始写入指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_write_one` | EEPROM写 值 到地址 | EEPROM按地址写各类型数据 | type |
| `gpio_pin_config` | 设置引脚 模式 | 操作引脚前先要配置引脚模式，参照下拉菜单有四种模式 | mode |
| `gpio_pin_current` | 设置引脚 | 通过设置寄存器PXDR来设置IO口驱动电流 | current |
| `gpio_pin_pull` | 设置引脚 | 设置寄存器PXPU来使能或者禁止内部的上拉电阻 | pull |
| `gpio_port_config` | 设置端口 模式 | 操作端口前先要配置端口模式，参照下拉菜单有四种模式 | mode |
| `haodabit_setwifi` | 配置下载器连接Wi-Fi名称 %1 Wi-Fi密码 %2 | 配置WIFI下载器网络，使用参照WIFI下载器说明。 | SSID, password |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardiic_init` | 硬件I2C初始化 | 硬件I2C初始化 |  |
| `hardiic_read_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 硬件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardiic_write_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 硬件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardspi_init` | 硬件SPI初始化通信速率(0~3) %1 | 硬件SPI初始化 | speed |
| `hardspi_read_byte` | 硬件SPI读取1个字节数据 | 硬件SPI读取1个字节数据 |  |
| `hardspi_wr_data` | 硬件SPI写入1个字节 %1 并且返回1个读取的字节 | 硬件SPI写入1个字节并且返回1个读取的字节 | data |
| `hardspi_write_byte` | 硬件SPI写1个字节数据 %1 | 硬件SPI写1个字节数据 | out |
| `hc595_disable` | HC595禁止点阵和数码管输出 | 595 禁止点阵和数码管输出 |  |
| `hc595_enable` | HC595启用 | 595 启用数码管/点阵 | state |
| `hc595_init` | HC595初始化SI RCK SCK | 595 SI 引脚初始化，RCK 引脚初始化，SCK 引脚初始化。 |  |
| `hc595_select_com` | HC595输出位选择COM | 595 输出位选择 COM 口 |  |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 对应的中断函数 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `ir_rec_callback` | 红外接收回调函数 | 红外接收回调函数 |  |
| `ir_rx_available` | 是否接收到红外信号 | 是否接收到红外信号 |  |
| `ir_rx_init` | 红外接收初始化 引脚 | 红外接收初始化 |  |
| `ir_rx_ircode` | 红外接收到的键码 | 红外接收到的键码 |  |
| `ir_rx_usercode` | 红外接收到的用户码 | 红外接收到的用户码 |  |
| `ir_send_nec` | 红外发射NEC码 引脚 用户码 键码 | 红外发送 NEC 协议的数据，其中用户码和键码对应如下 NEC 协议的 Address 和 Command。 |  |
| `isp_en` | 进入ISP | 设置寄存器IAP_CONTR,立即进入ISP模式 |  |
| `keypad_get_value` | 矩阵键盘获取按键值 | 返回: -1:无按键按下；0~15:0-9,+,-,x,/,*,#. |  |
| `keypad_init` | 矩阵键盘初始化 | 矩阵键盘初始化 |  |
| `keypad_scan_callback` | 矩阵键盘扫描回调函数 | 矩阵键盘扫描回调函数 |  |
| `lcd12864_clear` | LCD12864清屏 | LCD12864 清除整个屏幕（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 |  |
| `lcd12864_clear_drawing` | LCD12864清屏 | LCD12864把所有显存数据清零，需要LCD12864更新显示才能把屏幕真正清除。 |  |
| `lcd12864_clr_pixel_drawing` | LCD12864清除点坐标X %1 Y %2 | 在指定位置清除一个点 | x, y |
| `lcd12864_display_drawing` | LCD12864更新显示 | LCD12864更新显示，把显存数据写入屏幕。LCD12864显示内容必须要这条语句才能显示有效。 |  |
| `lcd12864_fill_drawing` | LCD12864填充坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864填充 | x0, y0, x1, y1, pixel |
| `lcd12864_init` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | 初始化 LCD12864 的控制引脚（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | RS, RW, E, RST, Data |
| `lcd12864_init_drawing` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | LCD12864（软件字库）初始化，使用这条指令只能用（更多）里的 图形块，1K以上的RAM才支持，必须用LCD12864更新显示，显示 内容才能显示出来。 | RS, RW, E, RST, Data |
| `lcd12864_set_pixel_drawing` | LCD12864显示点坐标X %1 Y %2 | 在指定位置显示一个点 | x, y |
| `lcd12864_show_bmp` | LCD12864显示图片 %1 | LCD12864显示图片 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | string |
| `lcd12864_show_char` | LCD12864内置字库显示字符 %3 在第 %1 行第 %2 列 | LCD12864 显示单个字符在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, char |
| `lcd12864_show_char_drawing` | LCD12864显示字符 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符在（x,y） | x, y, char, size, pixel |
| `lcd12864_show_circle_drawing` | LCD12864画圆 %5 坐标X %1 Y %2 半径 %3 %4 | LCD12864画圆 | x, y, r, pixel, state |
| `lcd12864_show_float` | LCD12864内置字库显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD12864 显示小数在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num, precision |
| `lcd12864_show_float_drawing` | LCD12864显示小数 %3 精度（1~4） %4 坐标X %1 Y %2 字体大小 %5 %6 | LCD12864显示小数在（x,y） | x, y, num, precision, size, pixel |
| `lcd12864_show_font` | LCD12864显示汉字 %1 坐标X %2 Y %3 字体大小 %4 %5 | LCD12864显示汉字在（x,y） | string, x, y, size, pixel |
| `lcd12864_show_line_drawing` | LCD12864画线坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864画线 | x0, y0, x1, y1, pixel |
| `lcd12864_show_num` | LCD12864内置字库显示数字 %3 在第 %1 行第 %2 列 | LCD12864 显示数字在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num |
| `lcd12864_show_num_drawing` | LCD12864显示数字 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示数字在（x,y） | x, y, num, size, pixel |
| `lcd12864_show_rectangle_drawing` | LCD12864绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864绘制矩形 | x0, y0, x1, y1, pixel, state |
| `lcd12864_show_string` | LCD12864内置字库显示字符串 %3 在第 %1 行第 %2 列 | LCD12864 显示字符串在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, string |
| `lcd12864_show_string_drawing` | LCD12864显示字符串 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符串在（x,y） | x, y, string, size, pixel |
| `lcd12864_show_triangel_drawing` | LCD12864绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | LCD12864绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `lcd1602_clear` | LCD1602清屏 | LCD1602 清屏 |  |
| `lcd1602_init` | LCD1602初始化RS %1 RW %2 E %3 Data %4 | 初始化 LCD1602 的控制引脚 | RS, RW, E, Data |
| `lcd1602_show_char` | LCD1602显示字符 %3 在第 %1 行第 %2 列 | LCD1602 显示单个字符在第几行第几列 | y, x, char |
| `lcd1602_show_float` | LCD1602显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD1602 显示小数在第几行第几列 | y, x, num, precision |
| `lcd1602_show_num` | LCD1602显示数字 %3 在第 %1 行第 %2 列 | LCD1602 显示数字在第几行第几列 | y, x, num |
| `lcd1602_show_string` | LCD1602显示字符串 %3 在第 %1 行第 %2 列 | LCD1602 显示字符串在第几行第几列 | y, x, string |
| `led8_disable` | 关闭8个LED流水灯电源 | 关闭8个LED流水灯电源 |  |
| `led8_enable` | 打开8个LED流水灯电源 | 根据硬件原理图可知，R5 电阻下拉，流水灯电源默认为打开状态。 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `matrix_clear` | 点阵清屏 | 点阵清屏 |  |
| `matrix_clr_pixel` | 点阵清除点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列清除点。 | y, x |
| `matrix_display_float` | 点阵显示小数 %1 精度（1~4） %2 | 点阵显示小数 | num, precision |
| `matrix_display_num` | 点阵显示数字 %1 | 点阵显示数字 | num |
| `matrix_display_string` | 点阵显示字符串 %1 | 点阵显示字符串 | string |
| `matrix_init` | 点阵初始化在 %1 | 板载点阵初始化在 P6 端口 | PORT |
| `matrix_scan_callback` | 点阵扫描回调函数 | 点阵扫描回调函数 |  |
| `matrix_set_pixel` | 点阵显示点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列显示点。 | y, x |
| `matrix_update_buf` | 点阵更新显示缓存 |  | VAR |
| `nix_display_clear` | 数码管清屏 | 数码管清屏 |  |
| `nix_display_clear_bit` | 数码管清除第 %1 位 | 数码管清除指定位 | num |
| `nix_display_float` | 数码管显示浮点数 %1 精度（1~4） %2 | 数码管显示浮点数 | num, precision |
| `nix_display_num` | 数码管显示整数 %1 | 数码管显示整数 | num |
| `nix_display_time` | 数码管显示 %1 时 %2 分 位置 %3 | 数码管显示时间，显示的位置 | h, m, dir |
| `nix_display_time2` | 数码管显示 %1 时 %2 分 %3 秒 | 数码管显示时间 | h, m, s |
| `nix_display_update_buf` | 数码管更新显示缓存 | 显示缓存数据范围：0-17对应0-F,-,NONE | VAR |
| `nix_init` | 数码管初始化在 %1 左侧冒号 %2 右侧冒号 %3 | 初始化数码管和左右冒号相对应端口 | PORT, LEFT_COLON_PIN, RIGHT_COLON_PIN |
| `nix_point_bit` | 数码管设置第 %1 位小数点 %2 | 数码管设置指定位小数点状态 | num, state |
| `nix_scan_callback` | 数码管扫描回调函数 | 数码管扫描回调函数 |  |
| `ntc_init` | NTC初始化在 %1 | 初始化 NTC 的控制引脚 | ioinput |
| `ntc_read_temp` | NTC热敏电阻读温度 | 读取 NTC 温度 |  |
| `number_to_text` |  |  | String |
| `oled_clear` | OLED清屏 | OLED清屏 |  |
| `oled_clr_pixel` | OLED清除点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 清除像素点 | x, y |
| `oled_display` | OLED更新显示 | OLED更新显示，把显存数据写入屏幕。OLED显示内容必须要这条语句才能显示有效。 |  |
| `oled_display_off` | OLED关闭显示 | OLED关闭显示 |  |
| `oled_display_on` | OLED打开显示 | OLED打开显示 |  |
| `oled_fill` | OLED填充坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED 在一个范围内显示图片 | x0, y0, x1, y1, pixel |
| `oled_init` | OLED初始化 | OLED初始化 |  |
| `oled_set_pixel` | OLED显示点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个像素点 | x, y |
| `oled_show_bmp` | OLED显示图片 %5 坐标 X %1 Y %2 到 X %3 Y %4 | OLED显示图片在（x1,y1）到（x2,y2） | x0, y0, x1, y1, VAR |
| `oled_show_char` | OLED显示字符 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符 | x, y, char |
| `oled_show_circle` | OLED画圆 %5 坐标X %1 Y %2 半径 %3 %4 | OLED画圆 | x, y, r, pixel, state |
| `oled_show_float` | OLED显示小数 %3 精度 %4 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个小数 | x, y, num, precision |
| `oled_show_font` | OLED显示汉字 %1 坐标X %2 Y %3 字体大小 %4 | OLED 在坐标 (X,Y) 显示一个指定字体大小的汉字 | string, x, y, size |
| `oled_show_line` | OLED画线坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED画线 | x0, y0, x1, y1, pixel |
| `oled_show_num` | OLED显示数字 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个数值 | x, y, num |
| `oled_show_rectangle` | OLED绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED绘制矩形 | x0, y0, x1, y1, pixel, state |
| `oled_show_string` | OLED显示字符串 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符串 | x, y, string |
| `oled_show_triangel` | OLED绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | OLED绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `pcf8563_init` | RTC初始化 | RTC初始化 |  |
| `pcf8563_read_rtc` | RTC读取数据 | RTC读取数据 |  |
| `pcf8563_write_rtc` | RTC设置时间 日期 时间 | RTC 设置时间和日期 |  |
| `pf_FRESULT` | %1 | 文件系统 返回值选取 | num |
| `pf_br` | 获取实际读取/写入数据长度 | 获取实际读取/写入数据长度 |  |
| `pf_fileinfo_fname` | 获取文件名 | 获取文件名 |  |
| `pf_lseek` | 设置读取文件指针偏移量 %1 | 设置读取文件指针偏移量 | ofs |
| `pf_mount` | 文件系统挂载物理设备 %1 | 文件系统挂载物理设备选择 | state |
| `pf_open` | 打开文件 %1 | 打开文件 | path |
| `pf_opendir` | 打开目录 %1 | 打开目录 | path |
| `pf_read` | 读文件数据地址 %1 长度 %2 | 读文件数据长度到指定数组 | buff, btr |
| `pf_readdir` | 读取目录文件信息 | 读取目录文件信息 |  |
| `pf_res` | 文件操作返回状态 | 文件操作返回状态 |  |
| `pf_write` | 写文件数据地址 %1 长度 %2 | 从指定数组写文件数据长度 | buff, btw |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf1` |  | 串口格式化打印输出。 如果要输出多个参数，可以点击蓝色齿轮，然后把左边的项目拖到列表里，就能多一个输入框， 自己再拖入一个数字模块。 | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `printf_create_with_item1` |  |  | TYPEVAR |
| `printf_create_with_item2` |  |  |  |
| `printf_small` |  | 串口格式化打印输出 | VAR |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_duty` | PWM调整 设置引脚 占空比 | 调整PWM占空比 |  |
| `pwm_freq` | PWM调整 设置引脚 频率 占空比 | 调整PWM频率和占空比 |  |
| `pwm_init` | PWM初始化 设置引脚 频率 占空比 | 初始化设置PWM频率和占空比，要注意P和N互补输出通道只能单独使能，如要同时输出，只能为互补输出，其中占空比和最大占空比值有关，即10/1000 |  |
| `qma7981_enable_irq` | QMA7981启用 %1 中断 | QMA7981启用运动检测算法中断 | state |
| `qma7981_get_acc` | QMA7981读 %1 轴加速度 | QMA7981读三轴加速度值 | state |
| `qma7981_init` | QMA7981初始化 | QMA7981初始化 |  |
| `qma7981_irq` | %1 中断 | QMA7981中断类型返回值 | state |
| `qma7981_irq_hdlr` | QMA7981读中断 | QMA7981读中断 |  |
| `qma7981_read_acc` | QMA7981刷新数据 | QMA7981刷新数据 |  |
| `qma7981_read_stepcounter` | QMA7981获取步数 | QMA7981获取步数 |  |
| `rgb_init` | 初始化RGB引脚 共 个 | 初始化 RGB 的控制引脚和总共 RGB 灯数量 |  |
| `rgb_showcolor` | 第 %1 个RGB写入 (0~255) R %2 G %3 B %4 | 设置第几个灯显示指定 RGB 颜色值 | rgbList, r, g, b |
| `rgb_showimage` | 第 %1 个RGB写入 %2 亮度（0-255） %3 | 设置第几个灯显示下拉框内常用颜色和亮度 | rgbList, 00, rgblight |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `stc8_tim` | 定时器 初始化 定时长度（微秒） | 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `structs_declare` | 声明 %1 为 %2 %3 | 声明结构体 | VAR, ioinput, area |
| `structs_get` | %1 | 获取结构体 | VAR |
| `structs_set` | 设置 %1 值为 %2 | 设置结构体 | VAR, VALUE |
| `sysclock_set` | 设置系统时钟为 时钟 分频系数（0~255） | 设置工作时钟的分频系数 | sysclock |
| `text_join` | 连接文本%1 %2 |  | ADD0, ADD1 |
| `tft_lcd_clear` | TFT彩屏清屏并设置背景颜色 %1 | TFT 彩屏清屏并设置背景颜色 | color |
| `tft_lcd_colors` | %1 | 颜色 | color |
| `tft_lcd_direction` | TFT彩屏显示方向↺ %1 | TFT彩屏显示方向 | direction |
| `tft_lcd_draw_circle` | TFT彩屏画圆 %5 坐标X %1 Y %2 半径 %3 颜色 %4 | TFT彩屏画圆 | x, y, r, color, state |
| `tft_lcd_draw_line` | TFT彩屏画线坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏画线 | x0, y0, x1, y1, color |
| `tft_lcd_draw_point` | TFT彩屏画点X %1 Y %2 | TFT彩屏画点 | x, y |
| `tft_lcd_draw_rectangle` | TFT彩屏绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏绘制矩形 | x0, y0, x1, y1, color, state |
| `tft_lcd_draw_triangel` | TFT彩屏绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 颜色 %7 | TFT彩屏绘制三角形 | x0, y0, x1, y1, x2, y2, color, state |
| `tft_lcd_fill` | TFT彩屏填充坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏填充 | x0, y0, x1, y1, color |
| `tft_lcd_init` | TFT彩屏初始化DATAPORTH %1 RESET %3 CS %4 RS %5 WR %6 RD %7 | TFT彩屏各引脚初始化 | DATAPORTH, DATAPORTL, RESET, CS, RS, WR, RD |
| `tft_lcd_point_color` | TFT彩屏设置画笔颜色 %1 | TFT彩屏设置画笔颜色 | color |
| `tft_lcd_read_id` | TFT彩屏读取ID号 | TFT彩屏读取ID号 |  |
| `tft_lcd_read_point` | TFT彩屏读点X %1 Y %2 | TFT彩屏读点 | x, y |
| `tft_lcd_set_cursor` | TFT彩屏设置光标位置X %1 Y %2 | TFT彩屏设置光标位置 | x, y |
| `tft_lcd_set_windows` | TFT彩屏设置显示窗口坐标X %1 Y %2 到 X %3 Y %4 | TFT彩屏设置显示窗口 | x0, y0, x1, y1 |
| `tft_lcd_show_char` | TFT彩屏显示字符 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, char, fc, bc, size, mode |
| `tft_lcd_show_float` | TFT彩屏显示小数 %3 精度（1~4） %8 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6  | 彩屏显示小数，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode, precision |
| `tft_lcd_show_font` | TFT彩屏显示汉字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示汉字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, hz, fc, bc, size, mode |
| `tft_lcd_show_num` | TFT彩屏显示数字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示数字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode |
| `tft_lcd_show_string` | TFT彩屏显示字符串 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符串，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, string, fc, bc, size, mode |
| `timer_count_clean` | 计数器清除 | 清除计数值 | TIM_MODE |
| `timer_count_init` | 计数器初始化 | 计数器初始化 | TIM_MODE |
| `timer_count_read` | 计数器读取 | 计数器读取 | TIM_MODE |
| `timer_us` | 计数器模式 us | 计数器模式 | TIM_MODE |
| `timer_values` |  |  | PIN, Number |
| `touch_adjust` | 彩屏触摸校准 | 彩屏触摸校准 |  |
| `touch_get_point` | 彩屏触摸刷新数据 | 彩屏触摸刷新坐标和压力值 |  |
| `touch_init` | 彩屏触摸初始化程序 %1 | 彩屏触摸初始化程序，选择是否需要校准。 | state |
| `touch_read` | 彩屏触摸读取 %1 的坐标 | 彩屏触摸读取X/Y坐标 | state |
| `touch_read_pressure` | 彩屏触摸读取压力值 | 彩屏触摸读取压力值 |  |
| `touch_read_raw` | 彩屏触摸读取 %1 的AD值 | 彩屏触摸读取X/Y的AD值 | state |
| `twen_board_init` | 天问51开发板初始化 | HC595禁止输出，熄灭RGB，天问51的mini、nano、core、zero等不需要 |  |
| `uart_clear_flag` | 清除 | 清除串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_get_flag` | 读 | 读串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_init` | 波特率 | 设置串口波特率，下拉框里没有需要的波特率，可以自己添加数字模块后修改 | uart_init_select |
| `uart_putbuff` | 发送数组 长度 | 串口发送指定长度的数组数据 | uart_select, CONTENT |
| `uart_putchar` | 发送字符 | 串口单个字符输出 | uart_select |
| `uart_putstr` | 发送字符串 | 串口字符串输出 | uart_select |
| `uart_read` | 获取串口接收缓存数据 |  | uart_select, String |
| `uart_send` | 串口发送 | 获取串口发送数据。 |  |
| `w25qxx_erase_chip` | Flash全片擦除，需等待很长时间 | Flash全片擦除，需等待很长时间 |  |
| `w25qxx_erase_sector` | Flash擦除指定扇区 %1 | Flash擦除指定扇区 | Dst_Addr |
| `w25qxx_init` | Flash初始化 CS片选引脚 %1 | Flash初始化 | CS |
| `w25qxx_model` | %1 | W25QXX芯片型号，配合读取芯片 ID 模块一起使用。 | model |
| `w25qxx_power_down` | Flash进入掉电模式 | Flash进入掉电模式 |  |
| `w25qxx_read` | Flash在地址 %1 开始读取长度 %2 的数据到 %3 | Flash在指定地址开始读取指定长度的数据 | ReadAddr, NumByteToRead, VAR |
| `w25qxx_read_id` | Flash读取芯片ID | Flash读取芯片ID |  |
| `w25qxx_wake_up` | Flash唤醒 | Flash唤醒 |  |
| `w25qxx_write` | Flash在地址 %1 开始写入长度 %2 的数据从 %3 | Flash在指定地址开始写入指定长度的数据 | WriteAddr, NumByteToWrite, VAR |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## STC15 系列（stc15）— 247 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `LedArray` | 点阵显示图案 | 设置点阵显示图案 | a00, a10, a20, a30, a40, a50, a60, a70, a01, a11, a21, a31, a41, a51, a61, a71, a02, a12, a22, a32, a42, a52, a62, a72, a03, a13, a23, a33, a43, a53, a63, a73, a04, a14, a24, a34, a44, a54, a64, a74, a05, a15, a25, a35, a45, a55, a65, a75, a06, a16, a26, a36, a46, a56, a66, a76, a07, a17, a27, a37, a47, a57, a67, a77 |
| `LedArray1` | 点阵显示图案 %1 | 设置点阵显示自带图案 | img |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `STC15_tim` | 定时器 初始化 定时长度（微秒） | 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 时钟 分频 输出值位数 | ADC初始化有三个参数，ADC引脚（STC15G1K08要用扩展库），分频就是ADC时钟快慢， 输出8bit-12bit不是对应真实转换位数是对转换结果的移位，12bit不左移，11bit左移一位，10bit左移二位，依此类推。 最大转换位数以芯片手册为准。 | ADC_SYSclk_DIV, ADC_BIT |
| `adc_read` | 读入ADC值 | 如果 10 位 AD，采样值范围为 0-1023；12 位 AD，采样值范围为 0-4095； |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_ReadPin` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_ReadPort` | 读取端口 | 读端口的电平状态，返回一个字节，用一个字节的 8 个位，对应端口的 8 个引脚。引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `c51_WritePin` | 写引脚 电平 | 写引脚的电平状态，1 为高电平；0 为低电平。 |  |
| `c51_WritePort` | 写端口 值为 | 写端口的电平状态，用一个字节的 8 个位，对应端口的 8 个引脚。1 为高电平；0 为低电平。 |  |
| `c51_clock_init` | 初始化设置系统频率为 MHz | 设置频率为延时函数的基准频率，不改变时钟工作频率，一般24Mhz | MHz_select |
| `c51_delay` | 初始化设置系统频率为 MHz | 设置软件延时外部晶振频率  (这里需注意 C51 系列单片机没有内置晶振，所以需要外接晶振。在使用定时器、延时等 功能的时候，先要根据实际外接的晶振频率来设置晶振频率大小，否则将无法使用。) | MHz_select |
| `c51_get_interrupt` | 读 | 读对应中断状态 | interrupt_select |
| `c51_interrupt` | 设置中断 | 设置对应中断状态 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 %1 %2 触发 |  | int, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 外部中断0~4，默认执行函数是EX_0；有多个中断时，根据需要修改。 | mode, NAME, cache |
| `c51_set_interrupt` | 设置 | 设置中断标志 | interrupt_select1, state |
| `c51_tim` | 定时器 定时长度（微秒） | 定时器初始化设置。 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `c51_tim_clear_ie` | 清除外部中断 请求标志 | 清除外部中断请求标志 | tim_select |
| `c51_tim_clear_tf` | 清除定时器 溢出标志 | 清除定时器溢出标志 设置 TFn 寄存器数值为 0。 | tim_select |
| `c51_tim_get_ie` | 读外部中断 请求标志 | 读外部中断请求标志 | tim_select |
| `c51_tim_get_tf` | 读定时器 溢出标志 | 读定时器溢出标志 读取 TFn 寄存器数值。 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器的中断开关 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 启动定时器。 设置 TRn 寄存器为 1。 | tim_select |
| `c51_tim_stop` | 停止定时器 | 停止定时器。 设置 TRn 寄存器为 0。 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 定时器用的中断号为 1，寄存器组默认使用 1。 定时器中断执行函数默认是T_TRQ0，有多个定时器中断函数时，要自己修改成不同名字。 | mode, NAME, cache |
| `c51_uart` | 串口初始化 波特率 | 串口引脚和波特率设置。  系统频率根具外接晶振大小决定。 | Content |
| `c51_uart_get_sconpconsbuf` | 读 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_get_sconsbuf` | 读 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读串口的 TI/RI/REN 寄存器 | uart_select, tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口接收中断函数。 串口 1 中断号为 4； 串口 2 中断号为 8； 串口 3 中断号为 17； 串口 4 中断号为 18； | uart_select, NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 设置串口中断，同时打开总中断 | uart_select, state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_set_sconsbuf` | 设置 值为 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 写串口的 TI/RI/REN 寄存器值 | uart_select, tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `controls_tim` | TIM定时器设置 每隔 执行函数 | 内部定时器中断 | UNIT, VAR |
| `controls_tim_start` | TIM定时器设置 每隔 微秒 再次启动 | TIM开始计时 |  |
| `controls_tim_stop` | TIM定时器 停止 | TIM停止计时 |  |
| `delay_us` | 延时 %1 微秒 | 延时一段时间，频率为24M。 | ioinput |
| `dht11_init` | DHT11初始化在 %1 | 初始化 DHT11 的控制引脚 | ioinput |
| `dht11_read` | 读DHT11 %1 | 读DHT11温湿度 | state |
| `ds18b20_init` | DS18B20初始化在 %1 | 初始化 18B20 的控制引脚 | ioinput |
| `ds18b20_read_temperature` | 读DS18B20温度 | 读DS18B20温度 |  |
| `eeprom_read` | EEPROM读 %1 地址 %2 长度 %3 到 %4 | EEPROM在指定地址开始读取指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_read_one` | EEPROM读 地址 | EEPROM任意地址读出各类型数据 | type |
| `eeprom_sector_erase` | EEPROM擦除指定地址所在扇区 地址 %1 | EEPROM擦除指定扇区，扇区中任意一个字节地址都是扇区地址。 | EE_address |
| `eeprom_write` | EEPROM写 %1 地址 %2 长度 %3 从 %4 | EEPROM在指定地址开始写入指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_write_one` | EEPROM写 值 到地址 | EEPROM按地址写各类型数据 | type |
| `gpio_pin_config` | 设置引脚 模式 | 操作引脚前先要配置引脚模式，参照下拉菜单有四种模式 | mode |
| `gpio_pin_current` | 设置引脚 | 通过设置寄存器PXDR来设置IO口驱动电流 | current |
| `gpio_pin_pull` | 设置引脚 | 设置寄存器PXPU来使能或者禁止内部的上拉电阻 | pull |
| `gpio_port_config` | 设置端口 模式 | 操作端口前先要配置端口模式，参照下拉菜单有四种模式 | mode |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardiic_init` | 硬件I2C初始化 | 硬件I2C初始化 |  |
| `hardiic_read_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 硬件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardiic_write_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 硬件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardspi_init` | 硬件SPI初始化通信速率(0~3) %1 | 硬件SPI初始化 | speed |
| `hardspi_read_byte` | 硬件SPI读取1个字节数据 | 硬件SPI读取1个字节数据 |  |
| `hardspi_wr_data` | 硬件SPI写入1个字节 %1 并且返回1个读取的字节 | 硬件SPI写入1个字节并且返回1个读取的字节 | data |
| `hardspi_write_byte` | 硬件SPI写1个字节数据 %1 | 硬件SPI写1个字节数据 | out |
| `hc595_enable` | HC595使能输出 |  |  |
| `hc595_init` | HC595初始化SI RCK SCK | 595 SI 引脚初始化，RCK 引脚初始化，SCK 引脚初始化。 |  |
| `hc595_send_byte` | HC595发送一个字节数据 | 发送一个字节 |  |
| `hc595_send_multi_byte` | HC595发送 缓存 长度 | 发送数组BUF的n字节 | ddata |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `ir_rec_callback` | 红外接收回调函数 | 红外接收回调函数 |  |
| `ir_rx_available` | 是否接收到红外信号 | 是否接收到红外信号 |  |
| `ir_rx_init` | 红外接收初始化 引脚 | 红外接收初始化 |  |
| `ir_rx_ircode` | 红外接收到的键码 | 红外接收到的键码 |  |
| `ir_rx_usercode` | 红外接收到的用户码 | 红外接收到的用户码 |  |
| `ir_send_nec` | 红外发射NEC码 引脚 用户码 键码 | 红外发送 NEC 协议的数据，其中用户码和键码对应如下 NEC 协议的 Address 和 Command。 |  |
| `isp_en` | 进入ISP | 设置寄存器IAP_CONTR,立即进入ISP模式 |  |
| `keypad_get_value` | 矩阵键盘获取按键值 | 返回: -1:无按键按下；0~15:0-9,+,-,x,/,*,#. |  |
| `keypad_init` | 矩阵键盘初始化 | 矩阵键盘初始化 |  |
| `keypad_scan_callback` | 矩阵键盘扫描回调函数 | 矩阵键盘扫描回调函数 |  |
| `lcd12864_clear` | LCD12864清屏 | LCD12864 清除整个屏幕（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 |  |
| `lcd12864_clear_drawing` | LCD12864清屏 | LCD12864把所有显存数据清零，需要LCD12864更新显示才能把屏幕真正清除。 |  |
| `lcd12864_clr_pixel_drawing` | LCD12864清除点坐标X %1 Y %2 | 在指定位置清除一个点 | x, y |
| `lcd12864_display_drawing` | LCD12864更新显示 | LCD12864更新显示，把显存数据写入屏幕。LCD12864显示内容必须要这条语句才能显示有效。 |  |
| `lcd12864_fill_drawing` | LCD12864填充坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864填充 | x0, y0, x1, y1, pixel |
| `lcd12864_init` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | 初始化 LCD12864 的控制引脚（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | RS, RW, E, RST, Data |
| `lcd12864_init_drawing` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | LCD12864（软件字库）初始化，使用这条指令只能用（更多）里的 图形块，1K以上的RAM才支持，必须用LCD12864更新显示，显示 内容才能显示出来。 | RS, RW, E, RST, Data |
| `lcd12864_set_pixel_drawing` | LCD12864显示点坐标X %1 Y %2 | 在指定位置显示一个点 | x, y |
| `lcd12864_show_bmp` | LCD12864显示图片 %1 | LCD12864显示图片 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | string |
| `lcd12864_show_char` | LCD12864内置字库显示字符 %3 在第 %1 行第 %2 列 | LCD12864 显示单个字符在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, char |
| `lcd12864_show_char_drawing` | LCD12864显示字符 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符在（x,y） | x, y, char, size, pixel |
| `lcd12864_show_circle_drawing` | LCD12864画圆 %5 坐标X %1 Y %2 半径 %3 %4 | LCD12864画圆 | x, y, r, pixel, state |
| `lcd12864_show_float` | LCD12864内置字库显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD12864 显示小数在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num, precision |
| `lcd12864_show_float_drawing` | LCD12864显示小数 %3 精度（1~4） %4 坐标X %1 Y %2 字体大小 %5 %6 | LCD12864显示小数在（x,y） | x, y, num, precision, size, pixel |
| `lcd12864_show_font` | LCD12864显示汉字 %1 坐标X %2 Y %3 字体大小 %4 %5 | LCD12864显示汉字在（x,y） | string, x, y, size, pixel |
| `lcd12864_show_line_drawing` | LCD12864画线坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864画线 | x0, y0, x1, y1, pixel |
| `lcd12864_show_num` | LCD12864内置字库显示数字 %3 在第 %1 行第 %2 列 | LCD12864 显示数字在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num |
| `lcd12864_show_num_drawing` | LCD12864显示数字 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示数字在（x,y） | x, y, num, size, pixel |
| `lcd12864_show_rectangle_drawing` | LCD12864绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864绘制矩形 | x0, y0, x1, y1, pixel, state |
| `lcd12864_show_string` | LCD12864内置字库显示字符串 %3 在第 %1 行第 %2 列 | LCD12864 显示字符串在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, string |
| `lcd12864_show_string_drawing` | LCD12864显示字符串 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符串在（x,y） | x, y, string, size, pixel |
| `lcd12864_show_triangel_drawing` | LCD12864绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | LCD12864绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `lcd1602_clear` | LCD1602清屏 | LCD1602 清屏 |  |
| `lcd1602_init` | LCD1602初始化RS %1 RW %2 E %3 Data %4 | 初始化 LCD1602 的控制引脚 | RS, RW, E, Data |
| `lcd1602_show_char` | LCD1602显示字符 %3 在第 %1 行第 %2 列 | LCD1602 显示单个字符在第几行第几列 | y, x, char |
| `lcd1602_show_float` | LCD1602显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD1602 显示小数在第几行第几列 | y, x, num, precision |
| `lcd1602_show_num` | LCD1602显示数字 %3 在第 %1 行第 %2 列 | LCD1602 显示数字在第几行第几列 | y, x, num |
| `lcd1602_show_string` | LCD1602显示字符串 %3 在第 %1 行第 %2 列 | LCD1602 显示字符串在第几行第几列 | y, x, string |
| `led8_disable` | 关闭8个LED流水灯电源 | 关闭8个LED流水灯电源 |  |
| `led8_enable` | 打开8个LED流水灯电源 | 根据硬件原理图可知，R5 电阻下拉，流水灯电源默认为打开状态。 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `matrix_clear` | 点阵清屏 | 点阵清屏 |  |
| `matrix_clr_pixel` | 点阵清除点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列清除点。 | y, x |
| `matrix_display_float` | 点阵显示小数 %1 精度（1~4） %2 | 点阵显示小数 | num, precision |
| `matrix_display_num` | 点阵显示数字 %1 | 点阵显示数字 | num |
| `matrix_display_string` | 点阵显示字符串 %1 | 点阵显示字符串 | string |
| `matrix_init` | 点阵初始化在 %1 | 板载点阵初始化在 P6 端口 | PORT |
| `matrix_scan_callback` | 点阵扫描回调函数 | 点阵扫描回调函数 |  |
| `matrix_set_pixel` | 点阵显示点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列显示点。 | y, x |
| `matrix_update_buf` | 点阵更新显示缓存 |  | VAR |
| `nix_display_clear` | 数码管清屏 | 数码管清屏 |  |
| `nix_display_clear_bit` | 数码管清除第 %1 位 | 数码管清除指定位 | num |
| `nix_display_float` | 数码管显示浮点数 %1 精度（1~4） %2 | 数码管显示浮点数 | num, precision |
| `nix_display_num` | 数码管显示整数 %1 | 数码管显示整数 | num |
| `nix_display_time` | 数码管显示 %1 时 %2 分 位置 %3 | 数码管显示时间，显示的位置 | h, m, dir |
| `nix_display_time2` | 数码管显示 %1 时 %2 分 %3 秒 | 数码管显示时间 | h, m, s |
| `nix_display_update_buf` | 数码管更新显示缓存 | 显示缓存数据范围：0-17对应0-F,-,NONE | VAR |
| `nix_init` | 数码管初始化在 %1 左侧冒号 %2 右侧冒号 %3 | 初始化数码管和左右冒号相对应端口 | PORT, LEFT_COLON_PIN, RIGHT_COLON_PIN |
| `nix_point_bit` | 数码管设置第 %1 位小数点 %2 | 数码管设置指定位小数点状态 | num, state |
| `nix_scan_callback` | 数码管扫描回调函数 | 数码管扫描回调函数 |  |
| `ntc_init` | NTC初始化在 %1 | 初始化 NTC 的控制引脚 | ioinput |
| `ntc_read_temp` | NTC热敏电阻读温度 | 读取 NTC 温度 |  |
| `number_to_text` |  |  | String |
| `oled_clear` | OLED清屏 | OLED清屏 |  |
| `oled_clr_pixel` | OLED清除点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 清除像素点 | x, y |
| `oled_display` | OLED更新显示 | OLED更新显示，把显存数据写入屏幕。OLED显示内容必须要这条语句才能显示有效。 |  |
| `oled_display_off` | OLED关闭显示 | OLED关闭显示 |  |
| `oled_display_on` | OLED打开显示 | OLED打开显示 |  |
| `oled_fill` | OLED填充坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED 在一个范围内显示图片 | x0, y0, x1, y1, pixel |
| `oled_init` | OLED初始化SCL %1 SDA %2 | OLED初始化 | SCL, SDA |
| `oled_set_pixel` | OLED显示点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个像素点 | x, y |
| `oled_show_bmp` | OLED显示图片 %5 坐标 X %1 Y %2 到 X %3 Y %4 | OLED显示图片在（x1,y1）到（x2,y2） | x0, y0, x1, y1, VAR |
| `oled_show_char` | OLED显示字符 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符 | x, y, char |
| `oled_show_circle` | OLED画圆 %5 坐标X %1 Y %2 半径 %3 %4 | OLED画圆 | x, y, r, pixel, state |
| `oled_show_float` | OLED显示小数 %3 精度 %4 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个小数 | x, y, num, precision |
| `oled_show_font` | OLED显示汉字 %1 坐标X %2 Y %3 字体大小 %4 | OLED 在坐标 (X,Y) 显示一个指定字体大小的汉字 | string, x, y, size |
| `oled_show_line` | OLED画线坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED画线 | x0, y0, x1, y1, pixel |
| `oled_show_num` | OLED显示数字 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个数值 | x, y, num |
| `oled_show_rectangle` | OLED绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED绘制矩形 | x0, y0, x1, y1, pixel, state |
| `oled_show_string` | OLED显示字符串 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符串 | x, y, string |
| `oled_show_triangel` | OLED绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | OLED绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `pca_counter_init` | PCA公用计数器初始化 时钟 引脚 中断 优先级 | PCA（可编程计数器阵列）模块，可用于软件定时器、外部脉冲捕捉、高速脉冲输出、PWM 输出四种功能，时钟源可选为系统时钟的分频或者定时器0的溢出脉冲或者外部输入脉冲， 输出到指定的引脚阵列，没法单独输出到一个引脚，如某个引脚不需要输出，需要设置 为输入或者开漏模式，使用时需要注意。 | Clock, IoUse, Interrupt_Mode, Polity |
| `pca_init` | 通道初始化 模式 中断模式 占空比 | 通道和引脚阵列一一对应，详见芯片手册。 PWM频率由时钟源确定，只有选择定时器0的溢出脉冲时，才能输出可调频率的PWM。 | PCA, Mode, Interrupt_Mode |
| `pca_updatepwm` | 更新占空比 | 输出PWM低电平的时间，最大为255 | PCA |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf1` |  | 串口格式化打印输出。 如果要输出多个参数，可以点击蓝色齿轮，然后把左边的项目拖到列表里，就能多一个输入框， 自己再拖入一个数字模块。 | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `printf_create_with_item1` |  |  | TYPEVAR |
| `printf_create_with_item2` |  |  |  |
| `printf_small` |  | 串口格式化打印输出 | VAR |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `rgb_init` | 初始化RGB引脚 共 个 | 初始化 RGB 的控制引脚和总共 RGB 灯数量 |  |
| `rgb_showcolor` | 第 %1 个RGB写入 (0~255) R %2 G %3 B %4 | 设置第几个灯显示指定 RGB 颜色值 | rgbList, r, g, b |
| `rgb_showimage` | 第 %1 个RGB写入 %2 亮度（0-255） %3 | 设置第几个灯显示下拉框内常用颜色和亮度 | rgbList, 00, rgblight |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `structs_declare` | 声明 %1 为 %2 %3 | 声明结构体 | VAR, ioinput, area |
| `structs_get` | %1 | 获取结构体 | VAR |
| `structs_set` | 设置 %1 值为 %2 | 设置结构体 | VAR, VALUE |
| `sysclock_set` | 设置系统时钟为 时钟 分频系数（0~255） | 设置工作时钟的分频系数 | sysclock |
| `text_join` | 连接文本%1 %2 |  | ADD0, ADD1 |
| `tft_lcd_clear` | TFT彩屏清屏并设置背景颜色 %1 | TFT 彩屏清屏并设置背景颜色 | color |
| `tft_lcd_colors` | %1 | 颜色 | color |
| `tft_lcd_direction` | TFT彩屏显示方向↺ %1 | TFT彩屏显示方向 | direction |
| `tft_lcd_draw_circle` | TFT彩屏画圆 %5 坐标X %1 Y %2 半径 %3 颜色 %4 | TFT彩屏画圆 | x, y, r, color, state |
| `tft_lcd_draw_line` | TFT彩屏画线坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏画线 | x0, y0, x1, y1, color |
| `tft_lcd_draw_point` | TFT彩屏画点X %1 Y %2 | TFT彩屏画点 | x, y |
| `tft_lcd_draw_rectangle` | TFT彩屏绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏绘制矩形 | x0, y0, x1, y1, color, state |
| `tft_lcd_draw_triangel` | TFT彩屏绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 颜色 %7 | TFT彩屏绘制三角形 | x0, y0, x1, y1, x2, y2, color, state |
| `tft_lcd_fill` | TFT彩屏填充坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏填充 | x0, y0, x1, y1, color |
| `tft_lcd_init` | TFT彩屏初始化DATAPORTH %1 RESET %3 CS %4 RS %5 WR %6 RD %7 | TFT彩屏各引脚初始化 | DATAPORTH, DATAPORTL, RESET, CS, RS, WR, RD |
| `tft_lcd_point_color` | TFT彩屏设置画笔颜色 %1 | TFT彩屏设置画笔颜色 | color |
| `tft_lcd_read_id` | TFT彩屏读取ID号 | TFT彩屏读取ID号 |  |
| `tft_lcd_read_point` | TFT彩屏读点X %1 Y %2 | TFT彩屏读点 | x, y |
| `tft_lcd_set_cursor` | TFT彩屏设置光标位置X %1 Y %2 | TFT彩屏设置光标位置 | x, y |
| `tft_lcd_set_windows` | TFT彩屏设置显示窗口坐标X %1 Y %2 到 X %3 Y %4 | TFT彩屏设置显示窗口 | x0, y0, x1, y1 |
| `tft_lcd_show_char` | TFT彩屏显示字符 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, char, fc, bc, size, mode |
| `tft_lcd_show_float` | TFT彩屏显示小数 %3 精度（1~4） %8 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6  | 彩屏显示小数，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode, precision |
| `tft_lcd_show_font` | TFT彩屏显示汉字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示汉字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, hz, fc, bc, size, mode |
| `tft_lcd_show_num` | TFT彩屏显示数字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示数字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode |
| `tft_lcd_show_string` | TFT彩屏显示字符串 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符串，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, string, fc, bc, size, mode |
| `timer_count_clean` | 计数器清除 | 清除计数值 | TIM_MODE |
| `timer_count_init` | 计数器初始化 | 计数器初始化 | TIM_MODE |
| `timer_count_read` | 计数器读取 | 计数器读取 | TIM_MODE |
| `timer_us` | 计数器模式 us | 计数器模式 | TIM_MODE |
| `timer_values` |  |  | PIN, Number |
| `uart_clear_flag` | 清除 | 清除串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_get_flag` | 读 | 读串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_init` | 波特率 | 设置串口波特率，下拉框里没有需要的波特率，可以自己添加数字模块后修改 | uart_init_select, tim_select |
| `uart_putbuff` | 发送数组 长度 | 串口发送指定长度的数组数据 | uart_select, CONTENT |
| `uart_putchar` | 发送字符 | 串口单个字符输出 | uart_select |
| `uart_putstr` | 发送字符串 | 串口字符串输出 | uart_select |
| `uart_read` | 获取串口接收缓存数据 |  | uart_select, String |
| `uart_send` | 串口发送 | 获取串口发送数据。 |  |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## STC12 系列（stc12）— 247 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `LedArray` | 点阵显示图案 | 设置点阵显示图案 | a00, a10, a20, a30, a40, a50, a60, a70, a01, a11, a21, a31, a41, a51, a61, a71, a02, a12, a22, a32, a42, a52, a62, a72, a03, a13, a23, a33, a43, a53, a63, a73, a04, a14, a24, a34, a44, a54, a64, a74, a05, a15, a25, a35, a45, a55, a65, a75, a06, a16, a26, a36, a46, a56, a66, a76, a07, a17, a27, a37, a47, a57, a67, a77 |
| `LedArray1` | 点阵显示图案 %1 | 设置点阵显示自带图案 | img |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 时钟 分频 输出值位数 | ADC初始化有三个参数，ADC引脚（STC8G1K08要用扩展库），分频就是ADC时钟快慢， 输出8bit-12bit不是对应真实转换位数是对转换结果的移位，12bit不左移，11bit左移一位，10bit左移二位，依此类推。 最大转换位数以芯片手册为准。 | ADC_SYSclk_DIV, ADC_BIT |
| `adc_read` | 读入ADC值 | 如果 10 位 AD，采样值范围为 0-1023；12 位 AD，采样值范围为 0-4095； |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_ReadPin` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_ReadPort` | 读取端口 | 读端口的电平状态，返回一个字节，用一个字节的 8 个位，对应端口的 8 个引脚。引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `c51_WritePin` | 写引脚 电平 | 写引脚的电平状态，1 为高电平；0 为低电平。 |  |
| `c51_WritePort` | 写端口 值为 | 写端口的电平状态，用一个字节的 8 个位，对应端口的 8 个引脚。1 为高电平；0 为低电平。 |  |
| `c51_clock_init` | 初始化设置系统频率为 MHz | 设置频率为延时函数的基准频率，不改变时钟工作频率，一般24Mhz | MHz_select |
| `c51_delay` | 初始化设置系统频率为 MHz | 设置软件延时外部晶振频率  (这里需注意 C51 系列单片机没有内置晶振，所以需要外接晶振。在使用定时器、延时等 功能的时候，先要根据实际外接的晶振频率来设置晶振频率大小，否则将无法使用。) | MHz_select |
| `c51_get_interrupt` | 读 | 读对应中断状态 | interrupt_select |
| `c51_interrupt` | 设置中断 | 设置对应中断状态 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 %1 %2 触发 |  | int, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 外部中断0~4，默认执行函数是EX_0；有多个中断时，根据需要修改。 | mode, NAME, cache |
| `c51_set_interrupt` | 设置 | 设置中断标志 | interrupt_select1, state |
| `c51_tim` | 定时器 定时长度（微秒） | 定时器初始化设置。 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `c51_tim_clear_ie` | 清除外部中断 请求标志 | 清除外部中断请求标志 | tim_select |
| `c51_tim_clear_tf` | 清除定时器 溢出标志 | 清除定时器溢出标志 设置 TFn 寄存器数值为 0。 | tim_select |
| `c51_tim_get_ie` | 读外部中断 请求标志 | 读外部中断请求标志 | tim_select |
| `c51_tim_get_tf` | 读定时器 溢出标志 | 读定时器溢出标志 读取 TFn 寄存器数值。 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器的中断开关 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 启动定时器。 设置 TRn 寄存器为 1。 | tim_select |
| `c51_tim_stop` | 停止定时器 | 停止定时器。 设置 TRn 寄存器为 0。 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 定时器用的中断号为 1，寄存器组默认使用 1。 定时器中断执行函数默认是T_TRQ0，有多个定时器中断函数时，要自己修改成不同名字。 | mode, NAME, cache |
| `c51_uart` | 串口初始化 波特率 | 串口引脚和波特率设置。  系统频率根具外接晶振大小决定。 | Content |
| `c51_uart_get_sconpconsbuf` | 读 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_get_sconsbuf` | 读 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读串口的 TI/RI/REN 寄存器 | uart_select, tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口接收中断函数。 串口 1 中断号为 4； 串口 2 中断号为 8； 串口 3 中断号为 17； 串口 4 中断号为 18； | uart_select, NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 设置串口中断，同时打开总中断 | uart_select, state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_set_sconsbuf` | 设置 值为 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 写串口的 TI/RI/REN 寄存器值 | uart_select, tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `controls_tim` | TIM定时器设置 每隔 执行函数 | 内部定时器中断 | UNIT, VAR |
| `controls_tim_start` | TIM定时器设置 每隔 微秒 再次启动 | TIM开始计时 |  |
| `controls_tim_stop` | TIM定时器 停止 | TIM停止计时 |  |
| `delay_us` | 延时 %1 微秒 | 延时一段时间，频率为24M。 | ioinput |
| `dht11_init` | DHT11初始化在 %1 | 初始化 DHT11 的控制引脚 | ioinput |
| `dht11_read` | 读DHT11 %1 | 读DHT11温湿度 | state |
| `ds18b20_init` | DS18B20初始化在 %1 | 初始化 18B20 的控制引脚 | ioinput |
| `ds18b20_read_temperature` | 读DS18B20温度 | 读DS18B20温度 |  |
| `eeprom_read` | EEPROM读 %1 地址 %2 长度 %3 到 %4 | EEPROM在指定地址开始读取指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_read_one` | EEPROM读 地址 | EEPROM任意地址读出各类型数据 | type |
| `eeprom_sector_erase` | EEPROM擦除指定地址所在扇区 地址 %1 | EEPROM擦除指定扇区，扇区中任意一个字节地址都是扇区地址。 | EE_address |
| `eeprom_write` | EEPROM写 %1 地址 %2 长度 %3 从 %4 | EEPROM在指定地址开始写入指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_write_one` | EEPROM写 值 到地址 | EEPROM按地址写各类型数据 | type |
| `gpio_pin_config` | 设置引脚 模式 | 操作引脚前先要配置引脚模式，参照下拉菜单有四种模式 | mode |
| `gpio_pin_current` | 设置引脚 | 通过设置寄存器PXDR来设置IO口驱动电流 | current |
| `gpio_pin_pull` | 设置引脚 | 设置寄存器PXPU来使能或者禁止内部的上拉电阻 | pull |
| `gpio_port_config` | 设置端口 模式 | 操作端口前先要配置端口模式，参照下拉菜单有四种模式 | mode |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardiic_init` | 硬件I2C初始化 | 硬件I2C初始化 |  |
| `hardiic_read_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 硬件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardiic_write_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 硬件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardspi_init` | 硬件SPI初始化通信速率(0~3) %1 | 硬件SPI初始化 | speed |
| `hardspi_read_byte` | 硬件SPI读取1个字节数据 | 硬件SPI读取1个字节数据 |  |
| `hardspi_wr_data` | 硬件SPI写入1个字节 %1 并且返回1个读取的字节 | 硬件SPI写入1个字节并且返回1个读取的字节 | data |
| `hardspi_write_byte` | 硬件SPI写1个字节数据 %1 | 硬件SPI写1个字节数据 | out |
| `hc595_enable` | HC595使能输出 |  |  |
| `hc595_init` | HC595初始化SI RCK SCK | 595 SI 引脚初始化，RCK 引脚初始化，SCK 引脚初始化。 |  |
| `hc595_send_byte` | HC595发送一个字节数据 | 发送一个字节 |  |
| `hc595_send_multi_byte` | HC595发送 缓存 长度 | 发送数组BUF的n字节 | ddata |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `ir_rec_callback` | 红外接收回调函数 | 红外接收回调函数 |  |
| `ir_rx_available` | 是否接收到红外信号 | 是否接收到红外信号 |  |
| `ir_rx_init` | 红外接收初始化 引脚 | 红外接收初始化 |  |
| `ir_rx_ircode` | 红外接收到的键码 | 红外接收到的键码 |  |
| `ir_rx_usercode` | 红外接收到的用户码 | 红外接收到的用户码 |  |
| `ir_send_nec` | 红外发射NEC码 引脚 用户码 键码 | 红外发送 NEC 协议的数据，其中用户码和键码对应如下 NEC 协议的 Address 和 Command。 |  |
| `isp_en` | 进入ISP | 设置寄存器IAP_CONTR,立即进入ISP模式 |  |
| `keypad_get_value` | 矩阵键盘获取按键值 | 返回: -1:无按键按下；0~15:0-9,+,-,x,/,*,#. |  |
| `keypad_init` | 矩阵键盘初始化 | 矩阵键盘初始化 |  |
| `keypad_scan_callback` | 矩阵键盘扫描回调函数 | 矩阵键盘扫描回调函数 |  |
| `lcd12864_clear` | LCD12864清屏 | LCD12864 清除整个屏幕（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 |  |
| `lcd12864_clear_drawing` | LCD12864清屏 | LCD12864把所有显存数据清零，需要LCD12864更新显示才能把屏幕真正清除。 |  |
| `lcd12864_clr_pixel_drawing` | LCD12864清除点坐标X %1 Y %2 | 在指定位置清除一个点 | x, y |
| `lcd12864_display_drawing` | LCD12864更新显示 | LCD12864更新显示，把显存数据写入屏幕。LCD12864显示内容必须要这条语句才能显示有效。 |  |
| `lcd12864_fill_drawing` | LCD12864填充坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864填充 | x0, y0, x1, y1, pixel |
| `lcd12864_init` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | 初始化 LCD12864 的控制引脚（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | RS, RW, E, RST, Data |
| `lcd12864_init_drawing` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | LCD12864（软件字库）初始化，使用这条指令只能用（更多）里的 图形块，1K以上的RAM才支持，必须用LCD12864更新显示，显示 内容才能显示出来。 | RS, RW, E, RST, Data |
| `lcd12864_set_pixel_drawing` | LCD12864显示点坐标X %1 Y %2 | 在指定位置显示一个点 | x, y |
| `lcd12864_show_bmp` | LCD12864显示图片 %1 | LCD12864显示图片 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | string |
| `lcd12864_show_char` | LCD12864内置字库显示字符 %3 在第 %1 行第 %2 列 | LCD12864 显示单个字符在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, char |
| `lcd12864_show_char_drawing` | LCD12864显示字符 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符在（x,y） | x, y, char, size, pixel |
| `lcd12864_show_circle_drawing` | LCD12864画圆 %5 坐标X %1 Y %2 半径 %3 %4 | LCD12864画圆 | x, y, r, pixel, state |
| `lcd12864_show_float` | LCD12864内置字库显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD12864 显示小数在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num, precision |
| `lcd12864_show_float_drawing` | LCD12864显示小数 %3 精度（1~4） %4 坐标X %1 Y %2 字体大小 %5 %6 | LCD12864显示小数在（x,y） | x, y, num, precision, size, pixel |
| `lcd12864_show_font` | LCD12864显示汉字 %1 坐标X %2 Y %3 字体大小 %4 %5 | LCD12864显示汉字在（x,y） | string, x, y, size, pixel |
| `lcd12864_show_line_drawing` | LCD12864画线坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864画线 | x0, y0, x1, y1, pixel |
| `lcd12864_show_num` | LCD12864内置字库显示数字 %3 在第 %1 行第 %2 列 | LCD12864 显示数字在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num |
| `lcd12864_show_num_drawing` | LCD12864显示数字 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示数字在（x,y） | x, y, num, size, pixel |
| `lcd12864_show_rectangle_drawing` | LCD12864绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864绘制矩形 | x0, y0, x1, y1, pixel, state |
| `lcd12864_show_string` | LCD12864内置字库显示字符串 %3 在第 %1 行第 %2 列 | LCD12864 显示字符串在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, string |
| `lcd12864_show_string_drawing` | LCD12864显示字符串 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符串在（x,y） | x, y, string, size, pixel |
| `lcd12864_show_triangel_drawing` | LCD12864绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | LCD12864绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `lcd1602_clear` | LCD1602清屏 | LCD1602 清屏 |  |
| `lcd1602_init` | LCD1602初始化RS %1 RW %2 E %3 Data %4 | 初始化 LCD1602 的控制引脚 | RS, RW, E, Data |
| `lcd1602_show_char` | LCD1602显示字符 %3 在第 %1 行第 %2 列 | LCD1602 显示单个字符在第几行第几列 | y, x, char |
| `lcd1602_show_float` | LCD1602显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD1602 显示小数在第几行第几列 | y, x, num, precision |
| `lcd1602_show_num` | LCD1602显示数字 %3 在第 %1 行第 %2 列 | LCD1602 显示数字在第几行第几列 | y, x, num |
| `lcd1602_show_string` | LCD1602显示字符串 %3 在第 %1 行第 %2 列 | LCD1602 显示字符串在第几行第几列 | y, x, string |
| `led8_disable` | 关闭8个LED流水灯电源 | 关闭8个LED流水灯电源 |  |
| `led8_enable` | 打开8个LED流水灯电源 | 根据硬件原理图可知，R5 电阻下拉，流水灯电源默认为打开状态。 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `matrix_clear` | 点阵清屏 | 点阵清屏 |  |
| `matrix_clr_pixel` | 点阵清除点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列清除点。 | y, x |
| `matrix_display_float` | 点阵显示小数 %1 精度（1~4） %2 | 点阵显示小数 | num, precision |
| `matrix_display_num` | 点阵显示数字 %1 | 点阵显示数字 | num |
| `matrix_display_string` | 点阵显示字符串 %1 | 点阵显示字符串 | string |
| `matrix_init` | 点阵初始化在 %1 | 板载点阵初始化在 P6 端口 | PORT |
| `matrix_scan_callback` | 点阵扫描回调函数 | 点阵扫描回调函数 |  |
| `matrix_set_pixel` | 点阵显示点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列显示点。 | y, x |
| `matrix_update_buf` | 点阵更新显示缓存 |  | VAR |
| `nix_display_clear` | 数码管清屏 | 数码管清屏 |  |
| `nix_display_clear_bit` | 数码管清除第 %1 位 | 数码管清除指定位 | num |
| `nix_display_float` | 数码管显示浮点数 %1 精度（1~4） %2 | 数码管显示浮点数 | num, precision |
| `nix_display_num` | 数码管显示整数 %1 | 数码管显示整数 | num |
| `nix_display_time` | 数码管显示 %1 时 %2 分 位置 %3 | 数码管显示时间，显示的位置 | h, m, dir |
| `nix_display_time2` | 数码管显示 %1 时 %2 分 %3 秒 | 数码管显示时间 | h, m, s |
| `nix_display_update_buf` | 数码管更新显示缓存 | 显示缓存数据范围：0-17对应0-F,-,NONE | VAR |
| `nix_init` | 数码管初始化在 %1 左侧冒号 %2 右侧冒号 %3 | 初始化数码管和左右冒号相对应端口 | PORT, LEFT_COLON_PIN, RIGHT_COLON_PIN |
| `nix_point_bit` | 数码管设置第 %1 位小数点 %2 | 数码管设置指定位小数点状态 | num, state |
| `nix_scan_callback` | 数码管扫描回调函数 | 数码管扫描回调函数 |  |
| `ntc_init` | NTC初始化在 %1 | 初始化 NTC 的控制引脚 | ioinput |
| `ntc_read_temp` | NTC热敏电阻读温度 | 读取 NTC 温度 |  |
| `number_to_text` |  |  | String |
| `oled_clear` | OLED清屏 | OLED清屏 |  |
| `oled_clr_pixel` | OLED清除点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 清除像素点 | x, y |
| `oled_display` | OLED更新显示 | OLED更新显示，把显存数据写入屏幕。OLED显示内容必须要这条语句才能显示有效。 |  |
| `oled_display_off` | OLED关闭显示 | OLED关闭显示 |  |
| `oled_display_on` | OLED打开显示 | OLED打开显示 |  |
| `oled_fill` | OLED填充坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED 在一个范围内显示图片 | x0, y0, x1, y1, pixel |
| `oled_init` | OLED初始化SCL %1 SDA %2 | OLED初始化 | SCL, SDA |
| `oled_set_pixel` | OLED显示点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个像素点 | x, y |
| `oled_show_bmp` | OLED显示图片 %5 坐标 X %1 Y %2 到 X %3 Y %4 | OLED显示图片在（x1,y1）到（x2,y2） | x0, y0, x1, y1, VAR |
| `oled_show_char` | OLED显示字符 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符 | x, y, char |
| `oled_show_circle` | OLED画圆 %5 坐标X %1 Y %2 半径 %3 %4 | OLED画圆 | x, y, r, pixel, state |
| `oled_show_float` | OLED显示小数 %3 精度 %4 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个小数 | x, y, num, precision |
| `oled_show_font` | OLED显示汉字 %1 坐标X %2 Y %3 字体大小 %4 | OLED 在坐标 (X,Y) 显示一个指定字体大小的汉字 | string, x, y, size |
| `oled_show_line` | OLED画线坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED画线 | x0, y0, x1, y1, pixel |
| `oled_show_num` | OLED显示数字 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个数值 | x, y, num |
| `oled_show_rectangle` | OLED绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED绘制矩形 | x0, y0, x1, y1, pixel, state |
| `oled_show_string` | OLED显示字符串 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符串 | x, y, string |
| `oled_show_triangel` | OLED绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | OLED绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `pca_counter_init` | PCA公用计数器初始化 时钟 引脚 中断 优先级 | PCA（可编程计数器阵列）模块，可用于软件定时器、外部脉冲捕捉、高速脉冲输出、PWM 输出四种功能，时钟源可选为系统时钟的分频或者定时器0的溢出脉冲或者外部输入脉冲， 输出到指定的引脚阵列，没法单独输出到一个引脚，如某个引脚不需要输出，需要设置 为输入或者开漏模式，使用时需要注意。 | Clock, IoUse, Interrupt_Mode, Polity |
| `pca_init` | 通道初始化 模式 中断模式 占空比 | 通道和引脚阵列一一对应，详见芯片手册。 PWM频率由时钟源确定，只有选择定时器0的溢出脉冲时，才能输出可调频率的PWM。 | PCA, Mode, Interrupt_Mode |
| `pca_updatepwm` | 更新占空比 | 输出PWM低电平的时间，最大为255 | PCA |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf1` |  | 串口格式化打印输出。 如果要输出多个参数，可以点击蓝色齿轮，然后把左边的项目拖到列表里，就能多一个输入框， 自己再拖入一个数字模块。 | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `printf_create_with_item1` |  |  | TYPEVAR |
| `printf_create_with_item2` |  |  |  |
| `printf_small` |  | 串口格式化打印输出 | VAR |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `rgb_init` | 初始化RGB引脚 共 个 | 初始化 RGB 的控制引脚和总共 RGB 灯数量 |  |
| `rgb_showcolor` | 第 %1 个RGB写入 (0~255) R %2 G %3 B %4 | 设置第几个灯显示指定 RGB 颜色值 | rgbList, r, g, b |
| `rgb_showimage` | 第 %1 个RGB写入 %2 亮度（0-255） %3 | 设置第几个灯显示下拉框内常用颜色和亮度 | rgbList, 00, rgblight |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `stc12_tim` | 定时器 初始化 定时长度（微秒） | 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `structs_declare` | 声明 %1 为 %2 %3 | 声明结构体 | VAR, ioinput, area |
| `structs_get` | %1 | 获取结构体 | VAR |
| `structs_set` | 设置 %1 值为 %2 | 设置结构体 | VAR, VALUE |
| `sysclock_set` | 设置系统时钟为 时钟 分频系数（0~255） | 设置工作时钟的分频系数 | sysclock |
| `text_join` | 连接文本%1 %2 |  | ADD0, ADD1 |
| `tft_lcd_clear` | TFT彩屏清屏并设置背景颜色 %1 | TFT 彩屏清屏并设置背景颜色 | color |
| `tft_lcd_colors` | %1 | 颜色 | color |
| `tft_lcd_direction` | TFT彩屏显示方向↺ %1 | TFT彩屏显示方向 | direction |
| `tft_lcd_draw_circle` | TFT彩屏画圆 %5 坐标X %1 Y %2 半径 %3 颜色 %4 | TFT彩屏画圆 | x, y, r, color, state |
| `tft_lcd_draw_line` | TFT彩屏画线坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏画线 | x0, y0, x1, y1, color |
| `tft_lcd_draw_point` | TFT彩屏画点X %1 Y %2 | TFT彩屏画点 | x, y |
| `tft_lcd_draw_rectangle` | TFT彩屏绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏绘制矩形 | x0, y0, x1, y1, color, state |
| `tft_lcd_draw_triangel` | TFT彩屏绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 颜色 %7 | TFT彩屏绘制三角形 | x0, y0, x1, y1, x2, y2, color, state |
| `tft_lcd_fill` | TFT彩屏填充坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏填充 | x0, y0, x1, y1, color |
| `tft_lcd_init` | TFT彩屏初始化DATAPORTH %1 RESET %3 CS %4 RS %5 WR %6 RD %7 | TFT彩屏各引脚初始化 | DATAPORTH, DATAPORTL, RESET, CS, RS, WR, RD |
| `tft_lcd_point_color` | TFT彩屏设置画笔颜色 %1 | TFT彩屏设置画笔颜色 | color |
| `tft_lcd_read_id` | TFT彩屏读取ID号 | TFT彩屏读取ID号 |  |
| `tft_lcd_read_point` | TFT彩屏读点X %1 Y %2 | TFT彩屏读点 | x, y |
| `tft_lcd_set_cursor` | TFT彩屏设置光标位置X %1 Y %2 | TFT彩屏设置光标位置 | x, y |
| `tft_lcd_set_windows` | TFT彩屏设置显示窗口坐标X %1 Y %2 到 X %3 Y %4 | TFT彩屏设置显示窗口 | x0, y0, x1, y1 |
| `tft_lcd_show_char` | TFT彩屏显示字符 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, char, fc, bc, size, mode |
| `tft_lcd_show_float` | TFT彩屏显示小数 %3 精度（1~4） %8 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6  | 彩屏显示小数，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode, precision |
| `tft_lcd_show_font` | TFT彩屏显示汉字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示汉字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, hz, fc, bc, size, mode |
| `tft_lcd_show_num` | TFT彩屏显示数字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示数字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode |
| `tft_lcd_show_string` | TFT彩屏显示字符串 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符串，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, string, fc, bc, size, mode |
| `timer_count_clean` | 计数器清除 | 清除计数值 | TIM_MODE |
| `timer_count_init` | 计数器初始化 | 计数器初始化 | TIM_MODE |
| `timer_count_read` | 计数器读取 | 计数器读取 | TIM_MODE |
| `timer_us` | 计数器模式 us | 计数器模式 | TIM_MODE |
| `timer_values` |  |  | PIN, Number |
| `uart_clear_flag` | 清除 | 清除串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_get_flag` | 读 | 读串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_init` | 波特率 | 设置串口波特率，下拉框里没有需要的波特率，可以自己添加数字模块后修改 | uart_init_select, tim_select |
| `uart_putbuff` | 发送数组 长度 | 串口发送指定长度的数组数据 | uart_select, CONTENT |
| `uart_putchar` | 发送字符 | 串口单个字符输出 | uart_select |
| `uart_putstr` | 发送字符串 | 串口字符串输出 | uart_select |
| `uart_read` | 获取串口接收缓存数据 |  | uart_select, String |
| `uart_send` | 串口发送 | 获取串口发送数据。 |  |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## STC32G 系列（stc32g）— 310 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `LedArray` | 点阵显示图案 | 设置点阵显示图案 | a00, a10, a20, a30, a40, a50, a60, a70, a01, a11, a21, a31, a41, a51, a61, a71, a02, a12, a22, a32, a42, a52, a62, a72, a03, a13, a23, a33, a43, a53, a63, a73, a04, a14, a24, a34, a44, a54, a64, a74, a05, a15, a25, a35, a45, a55, a65, a75, a06, a16, a26, a36, a46, a56, a66, a76, a07, a17, a27, a37, a47, a57, a67, a77 |
| `LedArray1` | 点阵显示图案 %1 | 设置点阵显示自带图案 | img |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `RTC_date` |  | 日期 | String |
| `RTC_get` | RTC读取时间 %1 | RTC 读取时间选取，可选择年、月、日、周、时、分、秒。 | state |
| `RTC_set` | RTC设置时间 %1 为 %2 | RTC设置时间 | state, num |
| `RTC_time` |  | 时间 | String |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 时钟 分频 输出值位数 | ADC初始化有三个参数，ADC引脚（STC8G1K08要用扩展库），分频就是ADC时钟快慢， 输出8bit-12bit不是对应真实转换位数是对转换结果的移位，12bit不左移，11bit左移一位，10bit左移二位，依此类推。 最大转换位数以芯片手册为准。 | ADC_SYSclk_DIV, ADC_BIT |
| `adc_read` | 读入ADC值 | 如果 10 位 AD，采样值范围为 0-1023；12 位 AD，采样值范围为 0-4095； |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 设置PWM的分辨率，和PWM频率也有关，默认1000 |  |
| `c51_ReadPin` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_ReadPort` | 读取端口 | 读端口的电平状态，返回一个字节，用一个字节的 8 个位，对应端口的 8 个引脚。引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `c51_WritePin` | 写引脚 电平 | 写引脚的电平状态，1 为高电平；0 为低电平。 |  |
| `c51_WritePort` | 写端口 值为 | 写端口的电平状态，用一个字节的 8 个位，对应端口的 8 个引脚。1 为高电平；0 为低电平。 |  |
| `c51_clock_init` | 初始化设置系统频率为 MHz | 设置频率为延时函数的基准频率，不改变时钟工作频率，一般24Mhz | MHz_select |
| `c51_delay` | 初始化设置系统频率为 MHz | 设置软件延时外部晶振频率  (这里需注意 C51 系列单片机没有内置晶振，所以需要外接晶振。在使用定时器、延时等 功能的时候，先要根据实际外接的晶振频率来设置晶振频率大小，否则将无法使用。) | MHz_select |
| `c51_get_interrupt` | 读 | 读对应中断状态 | interrupt_select |
| `c51_interrupt` | 设置中断 | 设置对应中断状态 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 %1 %2 触发 |  | int, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 外部中断0~4，默认执行函数是EX_0；有多个中断时，根据需要修改。 | mode, NAME, cache |
| `c51_set_interrupt` | 设置 | 设置中断标志 | interrupt_select1, state |
| `c51_tim` | 定时器 定时长度（微秒） | 定时器初始化设置。 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `c51_tim_clear_ie` | 清除外部中断 请求标志 | 清除外部中断请求标志 | tim_select |
| `c51_tim_clear_tf` | 清除定时器 溢出标志 | 清除定时器溢出标志 设置 TFn 寄存器数值为 0。 | tim_select |
| `c51_tim_get_ie` | 读外部中断 请求标志 | 读外部中断请求标志 | tim_select |
| `c51_tim_get_tf` | 读定时器 溢出标志 | 读定时器溢出标志 读取 TFn 寄存器数值。 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器的中断开关 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 启动定时器。 设置 TRn 寄存器为 1。 | tim_select |
| `c51_tim_stop` | 停止定时器 | 停止定时器。 设置 TRn 寄存器为 0。 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 定时器用的中断号为 1，寄存器组默认使用 1。 定时器中断执行函数默认是T_TRQ0，有多个定时器中断函数时，要自己修改成不同名字。 | mode, NAME, cache |
| `c51_uart` | 串口初始化 波特率 | 串口引脚和波特率设置。  系统频率根具外接晶振大小决定。 | Content |
| `c51_uart_get_sconpconsbuf` | 读 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_get_sconsbuf` | 读 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读串口的 TI/RI/REN 寄存器 | uart_select, tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口接收中断函数。 串口 1 中断号为 4； 串口 2 中断号为 8； 串口 3 中断号为 17； 串口 4 中断号为 18； | uart_select, NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 设置串口中断，同时打开总中断 | uart_select, state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_set_sconsbuf` | 设置 值为 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 写串口的 TI/RI/REN 寄存器值 | uart_select, tiriren_select |
| `can2_init` | CAN2初始化 引脚 波特率 | 初始化CAN | uart_init_select, can_baud_select |
| `can_activate` | 选择 | CAN总线选择 | can_select |
| `can_init` | CAN初始化 引脚 波特率 | 初始化CAN | uart_init_select, can_baud_select |
| `can_interrupt` | 中断设置 | 设置CAN中断 | can_select, state |
| `can_interrupt_function` | 中断 执行函数 | 设置CAN的中断函数 | can_select, NAME |
| `can_interrupt_statecheck` | CAN模块中断检测到 | 设置CAN中断 | state |
| `can_readmsg` | CAN接收标准帧 缓存 | ID最大为11位，缓存最大长度为8 | pdat |
| `can_readmsg_ex` | CAN接收扩展帧 缓存 | ID最大为28位，缓存最大长度为8 | pdat |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `can_sendmsg` | CAN发送标准帧 ID 缓存 长度 | ID最大为11位，缓存最大长度为8 | pdat |
| `can_sendmsg_ex` | CAN发送扩展帧 ID 缓存 长度 | ID最大为28位，缓存最大长度为8 | pdat |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `controls_tim` | TIM定时器设置 每隔 执行函数 | 内部定时器中断 | UNIT, VAR |
| `controls_tim_start` | TIM定时器设置 每隔 微秒 再次启动 | TIM开始计时 |  |
| `controls_tim_stop` | TIM定时器 停止 | TIM停止计时 |  |
| `delay_us` | 延时 %1 微秒 | 延时一段时间，频率为24M。 | ioinput |
| `dht11_init` | DHT11初始化在 %1 | 初始化 DHT11 的控制引脚 | ioinput |
| `dht11_read` | 读DHT11 %1 | 读DHT11温湿度 | state |
| `disk_initialize` | SD卡初始化 CS片选引脚 %1 | SD卡初始化 | CS |
| `disk_readp` | SD卡读数据扇区 %1 偏移 %2 字节长度 %3 到 %4 | 从 SD 卡中的第几个扇区，偏移量是多少，读取多少个字节到指定数组中。 | sector, offset, count, buff |
| `disk_writep` | SD卡写数据扇区 %1 字节长度 %2 从 %3 | SD卡从指定数组中，写入字节长度，到第几个扇区。 | sector, count, buff |
| `ds18b20_init` | DS18B20初始化在 %1 | 初始化 18B20 的控制引脚 | ioinput |
| `ds18b20_read_temperature` | 读DS18B20温度 | 读DS18B20温度 |  |
| `eeprom_read` | EEPROM读 %1 地址 %2 长度 %3 到 %4 | EEPROM在指定地址开始读取指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_read_one` | EEPROM读 地址 | EEPROM任意地址读出各类型数据 | type |
| `eeprom_sector_erase` | EEPROM擦除指定地址所在扇区 地址 %1 | EEPROM擦除指定扇区，扇区中任意一个字节地址都是扇区地址。 | EE_address |
| `eeprom_write` | EEPROM写 %1 地址 %2 长度 %3 从 %4 | EEPROM在指定地址开始写入指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_write_one` | EEPROM写 值 到地址 | EEPROM按地址写各类型数据 | type |
| `gpio_pin_config` | 设置引脚 模式 | 操作引脚前先要配置引脚模式，参照下拉菜单有四种模式 | mode |
| `gpio_pin_current` | 设置引脚 | 通过设置寄存器PXDR来设置IO口驱动电流 | current |
| `gpio_pin_input_enable` | 设置引脚 数字输入 | 模拟输入或低功耗输入可关闭数字输入。 | enabled |
| `gpio_pin_interrupt_config` | 设置引脚 中断 | 操作引脚前先要配置引脚中断，参照下拉菜单有四种模式 | mode |
| `gpio_pin_interrupt_set` | 设置引脚 中断 | 引脚中断使能寄存器 | state |
| `gpio_pin_pull` | 设置引脚 | 设置寄存器PXPU来使能或者禁止内部的上拉电阻 | pull |
| `gpio_pin_schmitt` | 设置引脚 施密特输入 | 配置引脚输入施密特触发器。 | enabled |
| `gpio_pin_speed` | 设置引脚 输出边沿 | 慢速边沿可减小过冲和电磁辐射。 | speed |
| `gpio_port_config` | 设置端口 模式 | 操作端口前先要配置端口模式，参照下拉菜单有四种模式 | mode |
| `gpio_port_interrupt_config` | 设置端口 中断 | 操作端口前先要配置端口中断，参照下拉菜单有四种模式 | mode |
| `gpio_port_interrupt_set` | 设置端口 中断 | 端口中断使能寄存器 | state |
| `haodabit_setwifi` | 配置下载器连接Wi-Fi名称 %1 Wi-Fi密码 %2 | 配置WIFI下载器网络，使用参照WIFI下载器说明。 | SSID, password |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardiic_init` | 硬件I2C初始化 | 硬件I2C初始化 |  |
| `hardiic_read_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 硬件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardiic_write_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 硬件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardspi_init` | 硬件SPI初始化通信速率(0~3) %1 | 硬件SPI初始化 | speed |
| `hardspi_read_byte` | 硬件SPI读取1个字节数据 | 硬件SPI读取1个字节数据 |  |
| `hardspi_wr_data` | 硬件SPI写入1个字节 %1 并且返回1个读取的字节 | 硬件SPI写入1个字节并且返回1个读取的字节 | data |
| `hardspi_write_byte` | 硬件SPI写1个字节数据 %1 | 硬件SPI写1个字节数据 | out |
| `hc595_disable` | HC595禁止点阵和数码管输出 | 595 禁止点阵和数码管输出 |  |
| `hc595_enable` | HC595启用 | 595 启用数码管/点阵 | state |
| `hc595_init` | HC595初始化SI RCK SCK | 595 SI 引脚初始化，RCK 引脚初始化，SCK 引脚初始化。 |  |
| `hc595_select_com` | HC595输出位选择COM | 595 输出位选择 COM 口 |  |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_function_projection` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `ir_rec_callback` | 红外接收回调函数 | 红外接收回调函数 |  |
| `ir_rx_available` | 是否接收到红外信号 | 是否接收到红外信号 |  |
| `ir_rx_init` | 红外接收初始化 引脚 | 红外接收初始化 |  |
| `ir_rx_ircode` | 红外接收到的键码 | 红外接收到的键码 |  |
| `ir_rx_usercode` | 红外接收到的用户码 | 红外接收到的用户码 |  |
| `ir_send_nec` | 红外发射NEC码 引脚 用户码 键码 | 红外发送 NEC 协议的数据，其中用户码和键码对应如下 NEC 协议的 Address 和 Command。 |  |
| `isp_en` | 进入ISP | 设置寄存器IAP_CONTR,立即进入ISP模式 |  |
| `keypad_get_value` | 矩阵键盘获取按键值 | 返回: -1:无按键按下；0~15:0-9,+,-,x,/,*,#. |  |
| `keypad_init` | 矩阵键盘初始化 | 矩阵键盘初始化 |  |
| `keypad_scan_callback` | 矩阵键盘扫描回调函数 | 矩阵键盘扫描回调函数 |  |
| `lcd12864_clear` | LCD12864清屏 | LCD12864 清除整个屏幕（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 |  |
| `lcd12864_clear_drawing` | LCD12864清屏 | LCD12864把所有显存数据清零，需要LCD12864更新显示才能把屏幕真正清除。 |  |
| `lcd12864_clr_pixel_drawing` | LCD12864清除点坐标X %1 Y %2 | 在指定位置清除一个点 | x, y |
| `lcd12864_display_drawing` | LCD12864更新显示 | LCD12864更新显示，把显存数据写入屏幕。LCD12864显示内容必须要这条语句才能显示有效。 |  |
| `lcd12864_fill_drawing` | LCD12864填充坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864填充 | x0, y0, x1, y1, pixel |
| `lcd12864_init` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | 初始化 LCD12864 的控制引脚（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | RS, RW, E, RST, Data |
| `lcd12864_init_drawing` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | LCD12864（软件字库）初始化，使用这条指令只能用（更多）里的 图形块，1K以上的RAM才支持，必须用LCD12864更新显示，显示 内容才能显示出来。 | RS, RW, E, RST, Data |
| `lcd12864_set_pixel_drawing` | LCD12864显示点坐标X %1 Y %2 | 在指定位置显示一个点 | x, y |
| `lcd12864_show_bmp` | LCD12864显示图片 %1 | LCD12864显示图片 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | string |
| `lcd12864_show_char` | LCD12864内置字库显示字符 %3 在第 %1 行第 %2 列 | LCD12864 显示单个字符在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, char |
| `lcd12864_show_char_drawing` | LCD12864显示字符 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符在（x,y） | x, y, char, size, pixel |
| `lcd12864_show_circle_drawing` | LCD12864画圆 %5 坐标X %1 Y %2 半径 %3 %4 | LCD12864画圆 | x, y, r, pixel, state |
| `lcd12864_show_float` | LCD12864内置字库显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD12864 显示小数在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num, precision |
| `lcd12864_show_float_drawing` | LCD12864显示小数 %3 精度（1~4） %4 坐标X %1 Y %2 字体大小 %5 %6 | LCD12864显示小数在（x,y） | x, y, num, precision, size, pixel |
| `lcd12864_show_font` | LCD12864显示汉字 %1 坐标X %2 Y %3 字体大小 %4 %5 | LCD12864显示汉字在（x,y） | string, x, y, size, pixel |
| `lcd12864_show_line_drawing` | LCD12864画线坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864画线 | x0, y0, x1, y1, pixel |
| `lcd12864_show_num` | LCD12864内置字库显示数字 %3 在第 %1 行第 %2 列 | LCD12864 显示数字在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num |
| `lcd12864_show_num_drawing` | LCD12864显示数字 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示数字在（x,y） | x, y, num, size, pixel |
| `lcd12864_show_rectangle_drawing` | LCD12864绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864绘制矩形 | x0, y0, x1, y1, pixel, state |
| `lcd12864_show_string` | LCD12864内置字库显示字符串 %3 在第 %1 行第 %2 列 | LCD12864 显示字符串在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, string |
| `lcd12864_show_string_drawing` | LCD12864显示字符串 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符串在（x,y） | x, y, string, size, pixel |
| `lcd12864_show_triangel_drawing` | LCD12864绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | LCD12864绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `lcd1602_clear` | LCD1602清屏 | LCD1602 清屏 |  |
| `lcd1602_init` | LCD1602初始化RS %1 RW %2 E %3 Data %4 | 初始化 LCD1602 的控制引脚 | RS, RW, E, Data |
| `lcd1602_show_char` | LCD1602显示字符 %3 在第 %1 行第 %2 列 | LCD1602 显示单个字符在第几行第几列 | y, x, char |
| `lcd1602_show_float` | LCD1602显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD1602 显示小数在第几行第几列 | y, x, num, precision |
| `lcd1602_show_num` | LCD1602显示数字 %3 在第 %1 行第 %2 列 | LCD1602 显示数字在第几行第几列 | y, x, num |
| `lcd1602_show_string` | LCD1602显示字符串 %3 在第 %1 行第 %2 列 | LCD1602 显示字符串在第几行第几列 | y, x, string |
| `led8_disable` | 关闭8个LED流水灯电源 | 关闭8个LED流水灯电源 |  |
| `led8_enable` | 打开8个LED流水灯电源 | 根据硬件原理图可知，R5 电阻下拉，流水灯电源默认为打开状态。 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `matrix_clear` | 点阵清屏 | 点阵清屏 |  |
| `matrix_clr_pixel` | 点阵清除点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列清除点。 | y, x |
| `matrix_display_float` | 点阵显示小数 %1 精度（1~4） %2 | 点阵显示小数 | num, precision |
| `matrix_display_num` | 点阵显示数字 %1 | 点阵显示数字 | num |
| `matrix_display_string` | 点阵显示字符串 %1 | 点阵显示字符串 | string |
| `matrix_init` | 点阵初始化在 %1 | 板载点阵初始化在 P6 端口 | PORT |
| `matrix_scan_callback` | 点阵扫描回调函数 | 点阵扫描回调函数 |  |
| `matrix_set_pixel` | 点阵显示点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列显示点。 | y, x |
| `matrix_update_buf` | 点阵更新显示缓存 |  | VAR |
| `nix_display_clear` | 数码管清屏 | 数码管清屏 |  |
| `nix_display_clear_bit` | 数码管清除第 %1 位 | 数码管清除指定位 | num |
| `nix_display_float` | 数码管显示浮点数 %1 精度（1~4） %2 | 数码管显示浮点数 | num, precision |
| `nix_display_num` | 数码管显示整数 %1 | 数码管显示整数 | num |
| `nix_display_time` | 数码管显示 %1 时 %2 分 位置 %3 | 数码管显示时间，显示的位置 | h, m, dir |
| `nix_display_time2` | 数码管显示 %1 时 %2 分 %3 秒 | 数码管显示时间 | h, m, s |
| `nix_display_update_buf` | 数码管更新显示缓存 | 显示缓存数据范围：0-17对应0-F,-,NONE | VAR |
| `nix_init` | 数码管初始化在 %1 左侧冒号 %2 右侧冒号 %3 | 初始化数码管和左右冒号相对应端口 | PORT, LEFT_COLON_PIN, RIGHT_COLON_PIN |
| `nix_point_bit` | 数码管设置第 %1 位小数点 %2 | 数码管设置指定位小数点状态 | num, state |
| `nix_scan_callback` | 数码管扫描回调函数 | 数码管扫描回调函数 |  |
| `ntc_init` | NTC初始化在 %1 | 初始化 NTC 的控制引脚 | ioinput |
| `ntc_read_temp` | NTC热敏电阻读温度 | 读取 NTC 温度 |  |
| `number_to_text` |  |  | String |
| `oled_clear` | OLED清屏 | OLED清屏 |  |
| `oled_clr_pixel` | OLED清除点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 清除像素点 | x, y |
| `oled_display` | OLED更新显示 | OLED更新显示，把显存数据写入屏幕。OLED显示内容必须要这条语句才能显示有效。 |  |
| `oled_display_off` | OLED关闭显示 | OLED关闭显示 |  |
| `oled_display_on` | OLED打开显示 | OLED打开显示 |  |
| `oled_fill` | OLED填充坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED 在一个范围内显示图片 | x0, y0, x1, y1, pixel |
| `oled_init` | OLED初始化 | OLED初始化 |  |
| `oled_set_pixel` | OLED显示点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个像素点 | x, y |
| `oled_show_bmp` | OLED显示图片 %5 坐标 X %1 Y %2 到 X %3 Y %4 | OLED显示图片在（x1,y1）到（x2,y2） | x0, y0, x1, y1, VAR |
| `oled_show_char` | OLED显示字符 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符 | x, y, char |
| `oled_show_circle` | OLED画圆 %5 坐标X %1 Y %2 半径 %3 %4 | OLED画圆 | x, y, r, pixel, state |
| `oled_show_float` | OLED显示小数 %3 精度 %4 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个小数 | x, y, num, precision |
| `oled_show_font` | OLED显示汉字 %1 坐标X %2 Y %3 字体大小 %4 | OLED 在坐标 (X,Y) 显示一个指定字体大小的汉字 | string, x, y, size |
| `oled_show_line` | OLED画线坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED画线 | x0, y0, x1, y1, pixel |
| `oled_show_num` | OLED显示数字 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个数值 | x, y, num |
| `oled_show_rectangle` | OLED绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED绘制矩形 | x0, y0, x1, y1, pixel, state |
| `oled_show_string` | OLED显示字符串 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符串 | x, y, string |
| `oled_show_triangel` | OLED绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | OLED绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `pcf8563_init` | RTC初始化 | RTC初始化 |  |
| `pcf8563_read_rtc` | RTC读取数据 | RTC读取数据 |  |
| `pcf8563_write_rtc` | RTC设置时间 日期 时间 | RTC 设置时间和日期 |  |
| `pf_FRESULT` | %1 | 文件系统 返回值选取 | num |
| `pf_br` | 获取实际读取/写入数据长度 | 获取实际读取/写入数据长度 |  |
| `pf_fileinfo_fname` | 获取文件名 | 获取文件名 |  |
| `pf_lseek` | 设置读取文件指针偏移量 %1 | 设置读取文件指针偏移量 | ofs |
| `pf_mount` | 文件系统挂载物理设备 %1 | 文件系统挂载物理设备选择 | state |
| `pf_open` | 打开文件 %1 | 打开文件 | path |
| `pf_opendir` | 打开目录 %1 | 打开目录 | path |
| `pf_read` | 读文件数据地址 %1 长度 %2 | 读文件数据长度到指定数组 | buff, btr |
| `pf_readdir` | 读取目录文件信息 | 读取目录文件信息 |  |
| `pf_res` | 文件操作返回状态 | 文件操作返回状态 |  |
| `pf_write` | 写文件数据地址 %1 长度 %2 | 从指定数组写文件数据长度 | buff, btw |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf1` |  | 串口格式化打印输出。 如果要输出多个参数，可以点击蓝色齿轮，然后把左边的项目拖到列表里，就能多一个输入框， 自己再拖入一个数字模块。 | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `printf_create_with_item1` |  |  | TYPEVAR |
| `printf_create_with_item2` |  |  |  |
| `printf_small` |  | 串口格式化打印输出 | VAR |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_duty` | PWM调整 设置引脚 占空比 | 调整PWM占空比 |  |
| `pwm_freq` | PWM调整 设置引脚 频率 占空比 | 调整PWM频率和占空比 |  |
| `pwm_init` | PWM初始化 设置引脚 频率 占空比 | 初始化设置PWM频率和占空比，要注意P和N互补输出通道只能单独使能，如要同时输出，只能为互补输出，其中占空比和最大占空比值有关，即10/1000 |  |
| `qma7981_enable_irq` | QMA7981启用 %1 中断 | QMA7981启用运动检测算法中断 | state |
| `qma7981_get_acc` | QMA7981读 %1 轴加速度 | QMA7981读三轴加速度值 | state |
| `qma7981_init` | QMA7981初始化 | QMA7981初始化 |  |
| `qma7981_irq` | %1 中断 | QMA7981中断类型返回值 | state |
| `qma7981_irq_hdlr` | QMA7981读中断 | QMA7981读中断 |  |
| `qma7981_read_acc` | QMA7981刷新数据 | QMA7981刷新数据 |  |
| `qma7981_read_stepcounter` | QMA7981获取步数 | QMA7981获取步数 |  |
| `rgb_init` | 初始化RGB引脚 共 个 | 初始化 RGB 的控制引脚和总共 RGB 灯数量 |  |
| `rgb_showcolor` | 第 %1 个RGB写入 (0~255) R %2 G %3 B %4 | 设置第几个灯显示指定 RGB 颜色值 | rgbList, r, g, b |
| `rgb_showimage` | 第 %1 个RGB写入 %2 亮度（0-255） %3 | 设置第几个灯显示下拉框内常用颜色和亮度 | rgbList, 00, rgblight |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `stc32g_set_irc` | 设置工作主频    PLL  1~256 分频 |  | hz, pll, DIV |
| `stc8_tim` | 定时器 初始化 定时长度（微秒） | 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `structs_declare` | 声明 %1 为 %2 %3 | 声明结构体 | VAR, ioinput, area |
| `structs_get` | %1 | 获取结构体 | VAR |
| `structs_set` | 设置 %1 值为 %2 | 设置结构体 | VAR, VALUE |
| `text_join` | 连接文本%1 %2 |  | ADD0, ADD1 |
| `tft_lcd_clear` | TFT彩屏清屏并设置背景颜色 %1 | TFT 彩屏清屏并设置背景颜色 | color |
| `tft_lcd_colors` | %1 | 颜色 | color |
| `tft_lcd_direction` | TFT彩屏显示方向↺ %1 | TFT彩屏显示方向 | direction |
| `tft_lcd_draw_circle` | TFT彩屏画圆 %5 坐标X %1 Y %2 半径 %3 颜色 %4 | TFT彩屏画圆 | x, y, r, color, state |
| `tft_lcd_draw_line` | TFT彩屏画线坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏画线 | x0, y0, x1, y1, color |
| `tft_lcd_draw_point` | TFT彩屏画点X %1 Y %2 | TFT彩屏画点 | x, y |
| `tft_lcd_draw_rectangle` | TFT彩屏绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏绘制矩形 | x0, y0, x1, y1, color, state |
| `tft_lcd_draw_triangel` | TFT彩屏绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 颜色 %7 | TFT彩屏绘制三角形 | x0, y0, x1, y1, x2, y2, color, state |
| `tft_lcd_fill` | TFT彩屏填充坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏填充 | x0, y0, x1, y1, color |
| `tft_lcd_init` | TFT彩屏初始化DATAPORTH %1 RESET %3 CS %4 RS %5 WR %6 RD %7 | TFT彩屏各引脚初始化 | DATAPORTH, DATAPORTL, RESET, CS, RS, WR, RD |
| `tft_lcd_point_color` | TFT彩屏设置画笔颜色 %1 | TFT彩屏设置画笔颜色 | color |
| `tft_lcd_read_id` | TFT彩屏读取ID号 | TFT彩屏读取ID号 |  |
| `tft_lcd_read_point` | TFT彩屏读点X %1 Y %2 | TFT彩屏读点 | x, y |
| `tft_lcd_set_cursor` | TFT彩屏设置光标位置X %1 Y %2 | TFT彩屏设置光标位置 | x, y |
| `tft_lcd_set_windows` | TFT彩屏设置显示窗口坐标X %1 Y %2 到 X %3 Y %4 | TFT彩屏设置显示窗口 | x0, y0, x1, y1 |
| `tft_lcd_show_char` | TFT彩屏显示字符 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, char, fc, bc, size, mode |
| `tft_lcd_show_float` | TFT彩屏显示小数 %3 精度（1~4） %8 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6  | 彩屏显示小数，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode, precision |
| `tft_lcd_show_font` | TFT彩屏显示汉字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示汉字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, hz, fc, bc, size, mode |
| `tft_lcd_show_num` | TFT彩屏显示数字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示数字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode |
| `tft_lcd_show_string` | TFT彩屏显示字符串 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符串，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, string, fc, bc, size, mode |
| `timer_count_clean` | 计数器清除 | 清除计数值 | TIM_MODE |
| `timer_count_init` | 计数器初始化 | 计数器初始化 | TIM_MODE |
| `timer_count_read` | 计数器读取 | 计数器读取 | TIM_MODE |
| `timer_us` | 计数器模式 us | 计数器模式 | TIM_MODE |
| `timer_values` |  |  | PIN, Number |
| `touch_adjust` | 彩屏触摸校准 | 彩屏触摸校准 |  |
| `touch_get_point` | 彩屏触摸刷新数据 | 彩屏触摸刷新坐标和压力值 |  |
| `touch_init` | 彩屏触摸初始化程序 %1 | 彩屏触摸初始化程序，选择是否需要校准。 | state |
| `touch_read` | 彩屏触摸读取 %1 的坐标 | 彩屏触摸读取X/Y坐标 | state |
| `touch_read_pressure` | 彩屏触摸读取压力值 | 彩屏触摸读取压力值 |  |
| `touch_read_raw` | 彩屏触摸读取 %1 的AD值 | 彩屏触摸读取X/Y的AD值 | state |
| `twen_board_init` | 天问51开发板初始化 | HC595禁止输出，熄灭RGB，天问51的mini、nano、core、zero等不需要 |  |
| `uart_clear_flag` | 清除 | 清除串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_get_flag` | 读 | 读串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_init` | 波特率 | 设置串口波特率，下拉框里没有需要的波特率，可以自己添加数字模块后修改 | uart_init_select |
| `uart_putbuff` | 发送数组 长度 | 串口发送指定长度的数组数据 | uart_select, CONTENT |
| `uart_putchar` | 发送字符 | 串口单个字符输出 | uart_select |
| `uart_putstr` | 发送字符串 | 串口字符串输出 | uart_select |
| `uart_read` | 获取串口接收缓存数据 |  | uart_select, String |
| `uart_send` | 串口发送 | 获取串口发送数据。 |  |
| `w25qxx_erase_chip` | Flash全片擦除，需等待很长时间 | Flash全片擦除，需等待很长时间 |  |
| `w25qxx_erase_sector` | Flash擦除指定扇区 %1 | Flash擦除指定扇区 | Dst_Addr |
| `w25qxx_init` | Flash初始化 CS片选引脚 %1 | Flash初始化 | CS |
| `w25qxx_model` | %1 | W25QXX芯片型号，配合读取芯片 ID 模块一起使用。 | model |
| `w25qxx_power_down` | Flash进入掉电模式 | Flash进入掉电模式 |  |
| `w25qxx_read` | Flash在地址 %1 开始读取长度 %2 的数据到 %3 | Flash在指定地址开始读取指定长度的数据 | ReadAddr, NumByteToRead, VAR |
| `w25qxx_read_id` | Flash读取芯片ID | Flash读取芯片ID |  |
| `w25qxx_wake_up` | Flash唤醒 | Flash唤醒 |  |
| `w25qxx_write` | Flash在地址 %1 开始写入长度 %2 的数据从 %3 | Flash在指定地址开始写入指定长度的数据 | WriteAddr, NumByteToWrite, VAR |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## STC32G 144K（stc32g144k）— 387 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_channel_mask` | ADC DMA通道掩码 |  | CHANNEL, Number |
| `adc_clear_flag` | 清除转换完成标志 |  | UNIT |
| `adc_configure` | 完整配置ADC 时钟分频 对齐 平均 建立时钟 采样时钟 保持时钟 配置变量 | 基于ADC_Config配置对齐、硬件平均和采样时序，并保存ADC_Result。 | CHANNEL, DIV, ALIGN, AVERAGE, SETUP, SAMPLE, HOLD, CONFIG |
| `adc_conversion_callback` | ADC转换完成回调 参数 unit、value 执行 | 回调在ADC中断中执行，代码必须短小且不能阻塞。 | NAME |
| `adc_differential_enable` | ADC1-ADC2硬件差分 |  | ENABLE |
| `adc_differential_result` | ADC1-ADC2有符号差分结果 |  | Number |
| `adc_dma_buffer` | 声明ADC DMA缓冲区 字节 | 声明位于xdata BANK0的全局缓冲区。 | NAME, SIZE |
| `adc_dma_callback` | ADC DMA完成回调 参数 unit 执行 | 回调在DMA中断中执行，代码必须短小且不能阻塞。 | NAME |
| `adc_dma_clear_flag` | 清除ADC DMA完成标志 |  | UNIT |
| `adc_dma_init` | 初始化ADC DMA 配置 缓冲区 通道掩码 每通道采样 扫描次数 转换间隔SYSCLK 缓冲区字节数 总线优先级 中断 |  | UNIT, CONFIG, BUFFER, SAMPLES, BUS_PRIORITY, INT_ENABLE, INT_PRIORITY, RESULT |
| `adc_dma_record_value` | ADC DMA记录 每通道采样 记录地址 采样序号 |  | PART, SAMPLES, Number |
| `adc_dma_scan_bytes` | ADC DMA一帧字节数 通道掩码 每通道采样 |  | SAMPLES, Number |
| `adc_dma_start` | 启动ADC DMA 结果 |  | UNIT, RESULT |
| `adc_dma_stop` | 停止ADC DMA |  | UNIT |
| `adc_dual_sync_config` | 双ADC同步配置 触发源 边沿 |  | ADC1, ADC2, SOURCE, EDGE |
| `adc_dual_sync_enable` | 双ADC同步 |  | ENABLE |
| `adc_external_trigger_config` | 配置ADC外部触发 |  | UNIT, PIN, EDGE |
| `adc_init` | 初始化ADC 时钟 分频 输出值位数 | 初始化所选ADC模块，配置ADC时钟和分辨率，选择外部通道时自动配置高阻模拟输入。 输出8bit最大值255，9bit最大值511，10bit最大值1023，12bit最大值4095 | ADC_CHANNEL, ADC_SYSclk_DIV, ADC_BIT |
| `adc_interleaved_config` | 双ADC 180°交替采样 边沿 |  | TIMER, EDGE |
| `adc_interrupt_config` | ADC转换中断 优先级 |  | UNIT, ENABLE, PRIORITY |
| `adc_power` | ADC电源 | 重新上电后驱动会执行稳定等待。 | UNIT, ENABLE |
| `adc_read` | 读取 的ADC值 | 启动一次ADC转换并返回原始数字量。12位范围0-4095，10位范围0-1023 | ADC_CHANNEL |
| `adc_read_blocking` | 阻塞读取 保存到 结果 超时轮询次数 | 启动转换并等待完成；超时是轮询次数，0xffffffffUL表示无限等待。 | UNIT, VALUE, RESULT |
| `adc_result` | ADC结果 | 用于判断返回 ADC_Result 的操作是否成功。 | RESULT, Number |
| `adc_start` | 启动一次转换 |  | UNIT |
| `adc_trigger_config` | 配置ADC硬件触发 |  | UNIT, SOURCE, EDGE |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 设置PWM的分辨率，和PWM频率也有关，默认1000 |  |
| `c51_ReadPin` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_ReadPort` | 读取端口 | 读端口的电平状态，返回一个字节，用一个字节的 8 个位，对应端口的 8 个引脚。引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `c51_WritePin` | 写引脚 电平 | 写引脚的电平状态，1 为高电平；0 为低电平。 |  |
| `c51_WritePort` | 写端口 值为 | 写端口的电平状态，用一个字节的 8 个位，对应端口的 8 个引脚。1 为高电平；0 为低电平。 |  |
| `c51_clock_init` | 初始化设置系统频率为 MHz | 设置频率为延时函数的基准频率，不改变时钟工作频率，一般24Mhz | MHz_select |
| `c51_delay` | 初始化设置系统频率为 MHz | 设置软件延时外部晶振频率  (这里需注意 C51 系列单片机没有内置晶振，所以需要外接晶振。在使用定时器、延时等 功能的时候，先要根据实际外接的晶振频率来设置晶振频率大小，否则将无法使用。) | MHz_select |
| `c51_get_interrupt` | 读 | 读取对应中断使能位，返回0或1。 | interrupt_select |
| `c51_interrupt` | 设置中断 | 设置对应中断使能位。使用XFR寄存器时自动保持EAXFR=1；总中断EA需单独设置。 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 %1 %2 触发 %3 | INT0/INT1支持双边沿或下降沿触发；INT2/INT3/INT4只支持下降沿中断。启用时同时打开总中断EA。 | int, state, enable |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 外部中断0~4，默认执行函数是EX_0；有多个中断时，根据需要修改。 | mode, NAME, cache |
| `c51_set_interrupt` | 设置 | 设置中断标志 | interrupt_select1, state |
| `c51_tim` | 定时器 定时长度（微秒） | 定时器初始化设置。 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `c51_tim_clear_ie` | 清除外部中断 请求标志 | 清除外部中断请求标志 | tim_select |
| `c51_tim_clear_tf` | 清除定时器 溢出标志 | 调用 TIM.h 的 timer_clear_flag()。 | tim_select |
| `c51_tim_get_ie` | 读外部中断 请求标志 | 读外部中断请求标志 | tim_select |
| `c51_tim_get_tf` | 读取定时器 溢出标志 | 调用 TIM.h 的 timer_get_flag()，返回0或1。 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_set_interrupt` | 定时器 中断源 | 只控制所选定时器的中断源，不修改总中断EA。 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 调用 TIM.h 的 timer_start()，从当前计数值继续运行。 | tim_select |
| `c51_tim_stop` | 停止定时器 | 调用 TIM.h 的 timer_stop()，保留当前计数值和溢出标志。 | tim_select |
| `c51_time_interrupt_function` | 独立定时器中断 函数 寄存器组 | 生成 T0/T1/T2/T3/T4/T11 的中断函数，并在执行用户代码前清除对应溢出标志。 | mode, NAME, cache |
| `c51_uart` | 串口初始化 波特率 | 串口引脚和波特率设置。  系统频率根具外接晶振大小决定。 | Content |
| `c51_uart_get_sconpconsbuf` | 读 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_get_sconsbuf` | 读 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读串口的 TI/RI/REN 寄存器 | uart_select, tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口接收中断函数。 串口 1 中断号为 4； 串口 2 中断号为 8； 串口 3 中断号为 17； 串口 4 中断号为 18； | uart_select, NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 设置串口中断，同时打开总中断 | uart_select, state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_set_sconsbuf` | 设置 值为 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 写串口的 TI/RI/REN 寄存器值 | uart_select, tiriren_select |
| `canfd_error_mask` | CAN-FD错误 |  | MASK, Number |
| `canfd_filter_disable_all` | 关闭全部验收过滤器 | 调用期间总线暂停；完成后恢复原来的内外回环模式。 | CHANNEL, Number |
| `canfd_filter_set` | 设置过滤器 索引0~15 ID 掩码（1忽略） |  | CHANNEL, FORMAT, ENABLE, Number |
| `canfd_frame_config` | 配置帧 ID 长度 BRS RTR | FD帧自动关闭RTR；Classic帧自动关闭BRS。 | FRAME, FORMAT, TYPE, BRS, RTR |
| `canfd_frame_declare` | 声明CAN-FD帧 |  | FRAME |
| `canfd_frame_field` | 帧 |  | FRAME, FIELD, Number |
| `canfd_frame_get_byte` | 读取帧 数据下标 |  | FRAME, Number |
| `canfd_frame_set_byte` | 帧 数据下标 写入字节 |  | FRAME |
| `canfd_init` | 初始化CAN/CAN-FD 仲裁位率 数据位率（Classic-only填0） 模式 FD格式 FIFO满 保存错误帧  | 按当前sys_clk自动计算CAN1/CAN2仲裁域和数据域位时序。 | ROUTE, MODE, ISO, KEEP, STORE_ERRORS, TDC, RESULT |
| `canfd_interrupt_install` | 安装 CAN-FD中断保存器 寄存器组 | ISR自动保存并清除硬件中断/错误标志，主循环用读取积木原子取走。 | CHANNEL, BANK |
| `canfd_interrupt_mask` | CAN-FD中断 |  | MASK, Number |
| `canfd_interrupt_take` | 读取并清除 |  | CHANNEL, KIND, Number |
| `canfd_result` | CAN-FD结果 | 选择can_fd.h返回值，用于逻辑比较。 | RESULT, Number |
| `canfd_status_field` | 状态 |  | STATUS, FIELD, Number |
| `canfd_status_read` | 读取 状态到 |  | CHANNEL, STATUS |
| `comparator_clear_flag` | 清除 中断标志 | 清除比较器中断标志。 | COMPARATOR |
| `comparator_deinit` | 关闭 | 关闭比较器。 | COMPARATOR |
| `comparator_enable` | 设置 | 开启或关闭比较器。 | COMPARATOR, EN |
| `comparator_get_flag` | 已触发中断 | 比较器中断标志置位时返回真。 | COMPARATOR, Boolean |
| `comparator_get_result` | 正输入高于负输入 | 比较器正输入高于负输入时返回真。 | COMPARATOR, Boolean |
| `comparator_init` | 初始化比较器 正输入 负输入 迟滞 | 初始化比较器输入和迟滞。正负输入菜单会随比较器编号联动显示实际外部引脚和内部信号；默认不开启中断及外部输出。 | COMPARATOR, POS, NEG, HYST |
| `comparator_init_closed_loop` | 将 结果输出到 反相 | 把比较结果直接输出到指定引脚(闭环)。需先初始化对应比较器结构体。 | COMPARATOR, OUTPUT, INV |
| `comparator_init_dac_threshold` | 使用 检测 是否高于 阈值，迟滞 中断 | 使用DAC1O/DAC2O作为可调阈值比较，DAC需先初始化并设置电压。 | COMPARATOR, POS, DAC, HYST, EDGE |
| `comparator_init_pulse_capture` | 使用 捕捉 脉冲，阈值 优先级 快速模式 | 配置双边沿中断脉冲捕捉。 | COMPARATOR, POS, NEG, PRIORITY, FAST |
| `comparator_init_reference_threshold` | 使用 检测 是否高于内部1.19V，迟滞 中断 | 快速配置外部信号与内部1.19V基准比较。 | COMPARATOR, POS, HYST, EDGE |
| `comparator_set_filter` | 设置 模拟滤波 数字滤波周期 | 设置比较器模拟滤波与数字滤波周期(0~63)。 | COMPARATOR, ANA, DIGF |
| `comparator_set_interrupt` | 设置 中断为 优先级 | 设置比较器中断边沿与优先级(0~3)。 | COMPARATOR, EDGE, PRIORITY |
| `comparator_set_output` | 设置 输出到 反相 | 设置比较器结果输出到指定引脚(开启/关闭、反相)。 | COMPARATOR, EN, OUTPUT, INV |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `controls_tim` | TIM定时器设置 每隔 执行函数 | 内部定时器中断 | UNIT, VAR |
| `controls_tim_start` | TIM定时器设置 每隔 微秒 再次启动 | TIM开始计时 |  |
| `controls_tim_stop` | TIM定时器 停止 | TIM停止计时 |  |
| `dac_clear_flag` | 清除 转换完成标志 | 清除DAC转换完成标志。 | DAC |
| `dac_deinit` | 关闭 | 关闭DAC及对应DMA通道。 | DAC |
| `dac_dma_clear_flag` | 清除 DMA完成标志 | 清除DAC DMA完成标志。 | DAC |
| `dac_dma_config` | 配置 DMA，缓冲区 样本数 间隔 触发源 中断 优先级 | 配置DAC DMA波形输出，缓冲区须位于xdata。 | DAC, TRIG, IEN, PRI |
| `dac_dma_encode_sample` | 将12位样本 编码为DAC DMA格式 | 将12位样本编码为DAC DMA格式。 |  |
| `dac_dma_get_done_samples` | DMA已完成样本数 | 返回DAC DMA已完成样本数。 | DAC |
| `dac_dma_is_done` | DMA已完成 | DAC DMA完成返回真。 | DAC, Boolean |
| `dac_dma_prepare_buffer` | 将缓冲区 的 个样本转换为DMA格式 | 将缓冲区的样本数转换为DMA格式。 |  |
| `dac_dma_start` | 启动 DMA | 启动DAC DMA。 | DAC |
| `dac_dma_start_sync` | 同步启动 DAC1和DAC2 DMA | 同步启动 DAC1和DAC2 DMA。 |  |
| `dac_dma_stop` | 停止 DMA | 停止DAC DMA。 | DAC |
| `dac_get_flag` | 转换完成 | DAC转换完成标志置位时返回真。 | DAC, Boolean |
| `dac_init` | 初始化DAC 触发源 时钟分频 中断 优先级 | 初始化指定DAC，手动指定时钟分频0~1023。 | DAC, TRIG, IEN, PRI |
| `dac_init_auto` | 初始化DAC自动分频 触发源 中断 优先级 | 按系统时钟自动计算DAC分频(120000000UL)。 | DAC, TRIG, IEN, PRI |
| `dac_is_busy` | 正在转换 | DAC忙时返回真。 | DAC, Boolean |
| `dac_set_trigger` | 设置 触发源为 | 修改DAC触发源。 | DAC, TRIG |
| `dac_trigger` | 软件触发 转换 | 软件触发模式下启动一次转换。 | DAC |
| `dac_write` | 设置 输出码值 | 写入12位DAC码值(0~4095)，软件触发模式同时触发转换。 | DAC |
| `dac_write_voltage` | 设置 输出电压 mV 满量程电压 mV | 把毫伏值换算成12位DAC码值并写入。 | DAC |
| `delay_us` | 延时 %1 微秒 | 延时一段时间，频率为24M。 | ioinput |
| `eeprom_read` | EEPROM读 %1 地址 %2 长度 %3 到 %4 | EEPROM在指定地址开始读取指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_read_one` | EEPROM读 地址 | EEPROM任意地址读出各类型数据 | type |
| `eeprom_sector_erase` | EEPROM擦除指定地址所在扇区 地址 %1 | EEPROM擦除指定扇区，扇区中任意一个字节地址都是扇区地址。 | EE_address |
| `eeprom_write` | EEPROM写 %1 地址 %2 长度 %3 从 %4 | EEPROM在指定地址开始写入指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_write_one` | EEPROM写 值 到地址 | EEPROM按地址写各类型数据 | type |
| `gpio_pin_config` | 设置引脚 模式 输出初始电平 | 操作引脚前先要配置引脚模式，参照下拉菜单有四种模式 | mode, initial |
| `gpio_pin_current` | 设置引脚 | 通过设置寄存器PXDR来设置IO口驱动电流 | current |
| `gpio_pin_input_enable` | 设置引脚 数字输入 | 模拟输入或低功耗输入可关闭数字输入。 | enabled |
| `gpio_pin_interrupt_clear` | 清除引脚 中断标志 | 清除指定GPIO引脚的中断标志 |  |
| `gpio_pin_interrupt_config` | 设置引脚 中断 | 配置单个GPIO引脚的中断触发方式 | mode |
| `gpio_pin_interrupt_flag` | 读取引脚 中断标志 | 判断指定GPIO引脚是否产生了中断 |  |
| `gpio_pin_interrupt_set` | 设置引脚 中断 | 引脚中断使能寄存器 | state |
| `gpio_pin_mode_protect` | 设置引脚 模式配置 | 仅控制外设是否可自动改写 M0/M1，不负责关闭外设路由。 | owner |
| `gpio_pin_pull` | 设置引脚 | 设置寄存器PXPU来使能或者禁止内部的上拉电阻 | pull |
| `gpio_pin_schmitt` | 设置引脚 施密特输入 | 配置引脚输入施密特触发器。 | enabled |
| `gpio_pin_speed` | 设置引脚 输出边沿 | 慢速边沿可减小过冲和电磁辐射。 | speed |
| `gpio_pins` |  |  | PIN |
| `gpio_port_config` | 设置端口 模式 输出初始电平 | 操作端口前先要配置端口模式，参照下拉菜单有四种模式 | mode, initial |
| `gpio_port_interrupt_clear` | 清除端口 中断标志 掩码 | 按照掩码清除GPIO端口中断标志；P5仅低5位有效 |  |
| `gpio_port_interrupt_config` | 设置端口 中断 | 统一配置一个GPIO端口内所有有效引脚的中断触发方式 | mode |
| `gpio_port_interrupt_flags` | 读取端口 中断标志 | 读取GPIO端口的全部中断标志位 | Number |
| `gpio_port_interrupt_set` | 设置端口 中断 | 端口中断使能寄存器 | state |
| `gpio_ports` |  |  | PIN |
| `haodabit_setwifi` | 配置下载器连接Wi-Fi名称 %1 Wi-Fi密码 %2 | 配置WIFI下载器网络，使用参照WIFI下载器说明。 | SSID, password |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardiic_actual_hz` | 实际总线频率(Hz) |  | INSTANCE, Number |
| `hardiic_auto_send` | 主机自动发送 | 仅供自定义原始传输引擎使用；调用普通阻塞接口前必须关闭。 | INSTANCE, ENABLE |
| `hardiic_bus_recover` | 恢复I2C总线 | 输出最多9个SCL脉冲并发送STOP；调用后控制器保持关闭，必须重新初始化。 | ROUTE, Number |
| `hardiic_deinit` | 关闭 |  | INSTANCE |
| `hardiic_direction` | I2C方向 |  | DIRECTION, Number |
| `hardiic_event_mask` | 硬件I2C事件 |  | EVENT, Number |
| `hardiic_init` | 初始化硬件I2C主机 最高总线频率(Hz) 结果写入 | 使用实际sys_clk初始化I2C1或I2C2主机；SCL/SDA必须有外部上拉。 | ROUTE, RESULT |
| `hardiic_is_busy` | 总线正在忙 |  | INSTANCE |
| `hardiic_master_probe` | 探测7位地址 |  | INSTANCE, Number |
| `hardiic_master_write_read` | 主机写后重复START读取 7位地址 发送缓冲区 发送长度 接收缓冲区 接收长度 |  | INSTANCE, Number |
| `hardiic_read_byte` | 原始接收字节写入 接收后发送 |  | INSTANCE, RXVAR, ACK, Number |
| `hardiic_read_nbyte` | 已废弃：旧硬件I2C读取，请改用主机寄存器读取 |  |  |
| `hardiic_result` | 硬件I2C结果 | 选择 hardiic_adv.h 返回值，用于逻辑比较。 | RESULT, Number |
| `hardiic_send_byte` | 原始发送字节 |  | INSTANCE, Number |
| `hardiic_set_timeout` | 轮询超时循环数 |  | INSTANCE |
| `hardiic_slave_get_rx` | 从机读取邮箱写入 | 有新字节返回1并清除邮箱，否则返回0；高速连续接收可能覆盖旧值。 | INSTANCE, RXVAR |
| `hardiic_slave_init` | 初始化硬件I2C从机 7位地址 默认发送字节 地址匹配 结果写入 | 生成所选I2C中断入口并开启EA；接收数据通过从机邮箱积木读取。 | ROUTE, MATCH_ALL, RESULT |
| `hardiic_slave_set_callbacks` | 设置从机回调 接收 发送 事件 |  | INSTANCE, receive, transmit, event |
| `hardiic_slave_set_tx` | 从机预装发送字节 |  | INSTANCE |
| `hardiic_slave_timeout` | 从机超时计数 时钟源 超时中断 |  | INSTANCE, CLOCK, IRQ, Number |
| `hardiic_slave_timeout_disable` | 关闭从机超时 |  | INSTANCE |
| `hardiic_start_address` | START并发送7位地址 方向 |  | INSTANCE, DIRECTION, Number |
| `hardiic_write_nbyte` | 已废弃：旧硬件I2C写入，请改用主机寄存器写入 |  |  |
| `hardspi_abort_async` | 中止普通异步传输 |  | INSTANCE, Number |
| `hardspi_actual_hz` | 实际SCLK(Hz) | 返回按当前HSIOCLK计算的实际SPI时钟。 | INSTANCE, Number |
| `hardspi_async_start` | 启动中断异步传输 优先级 发送缓冲区 接收缓冲区 长度 结果写入 | 自动生成普通SPI ISR、启用实例中断和EA，再启动异步传输。缓冲区在完成前必须有效。 | INSTANCE, PRIORITY, RESULT |
| `hardspi_deinit` | 关闭 | 停止SPI和DMA并释放驱动状态。 | INSTANCE |
| `hardspi_dma_abort` | 中止SPI DMA |  | INSTANCE, Number |
| `hardspi_dma_buffer` | 声明SPI DMA缓冲区 大小 | 生成持久的xdata BANK0字节数组。 | NAME, SIZE |
| `hardspi_dma_ss_timing` | DMA硬件SS时序 建立 保持 释放 |  | INSTANCE, Number |
| `hardspi_dma_start` | 启动SPI DMA 自动硬件SS 完成中断 发送xdata缓冲区 接收xdata缓冲区 长度 中断优先级 总线优先级 结 | 缓冲区至少一个非空。中断开启时自动生成对应DMA ISR并开启EA。 | INSTANCE, AUTO_SS, IRQ, IRQ_PRIORITY, BUS_PRIORITY, RESULT |
| `hardspi_dma_transfer` | 阻塞SPI DMA 自动硬件SS 发送xdata缓冲区 接收xdata缓冲区 长度 |  | INSTANCE, AUTO_SS, Number |
| `hardspi_dma_wait` | 等待SPI DMA完成 |  | INSTANCE, Number |
| `hardspi_event_mask` |  |  | EVENT, Number |
| `hardspi_get_events` | 读取并清除事件 |  | INSTANCE, Number |
| `hardspi_init` | 初始化硬件SPI 角色 模式 位序 SS 交换MOSI/MISO MOSI空闲 主机最高SCLK(Hz) 结果写入 | 基于HSIOCLK初始化SPI1~SPI3。主机通常忽略硬件SS并使用GPIO片选；从机模式0/2会强制使用硬件SS。 | ROUTE, ROLE, MODE, ORDER, IGNORE_SS, SWAP, MOSI_IDLE, RESULT |
| `hardspi_interrupt_enable` | 普通SPI中断 优先级 | 启用时自动生成所选SPI的ISR并开启EA。 | INSTANCE, ENABLE, PRIORITY |
| `hardspi_is_busy` | 正在传输 |  | INSTANCE |
| `hardspi_read_buffer` | 轮询接收数组 缓冲区 长度 填充字节 |  | INSTANCE, Number |
| `hardspi_result` | 硬件SPI结果 | 选择 hardspi_adv.h 返回值，用于比较初始化、轮询、中断、从机或DMA操作结果。 | RESULT, Number |
| `hardspi_set_timeout` | 轮询超时循环数 | 设置轮询和DMA等待的循环上限，不是微秒。 | INSTANCE |
| `hardspi_slave_get` | 从机中断邮箱取字节写入 | 有新字节返回1并清除邮箱；需先启用普通SPI中断。 | INSTANCE, RXVAR |
| `hardspi_slave_set_callbacks` | 设置从机回调 接收 发送 事件 |  | INSTANCE, receive, transmit, event |
| `hardspi_slave_set_tx` | 从机预装发送字节 |  | INSTANCE, Number |
| `hardspi_slave_timeout` | 从机接收超时 中断 优先级 计数 |  | INSTANCE, CLOCK, IRQ, PRIORITY, Number |
| `hardspi_slave_timeout_disable` | 关闭从机接收超时 |  | INSTANCE |
| `hardspi_slave_wait` | 从机轮询等待字节写入 | 不开SPI中断时阻塞等待一个外部时钟字节，返回HARDSPI错误码。 | INSTANCE, RXVAR, Number |
| `hardspi_transfer16` | 轮询交换16位 接收写入 |  | INSTANCE, HIGH_FIRST, RXVAR, Number |
| `hardspi_transfer_buffer` | 轮询全双工数组 发送缓冲区 接收缓冲区 长度 空发送字节 |  | INSTANCE, Number |
| `hardspi_transfer_byte` | 轮询交换字节 接收写入 | 全双工交换一个字节，接收值写入变量，返回HARDSPI错误码。 | INSTANCE, RXVAR, Number |
| `hardspi_write_buffer` | 轮询发送数组 缓冲区 长度 |  | INSTANCE, Number |
| `hardspi_write_byte` | 轮询发送字节 | 阻塞发送一个字节并返回HARDSPI错误码。 | INSTANCE, Number |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iis_clock_init` | 初始化I2S音频时钟 HPLL2 492MHz | 启动HPLL2为I2S提供音频时钟，放在初始化I2S之前。 |  |
| `iis_deinit` | 关闭 | 关闭指定I2S控制器及其中断和DMA请求。 | IIS |
| `iis_disable_interrupt` | 关闭 的 中断 | 关闭指定I2S中断类型。 | IIS, IT |
| `iis_enable_dma` | 设置 DMA请求：发送 接收 | 只控制I2S是否产生DMA请求。 | IIS, TX, RX |
| `iis_enable_interrupt` | 开启 的 中断 | 开启指定I2S中断类型。 | IIS, IT |
| `iis_error` | 是否出错 | 发生帧错误、上溢或下溢时返回真。 | IIS, Boolean |
| `iis_get_channel` | 当前声道 | 返回当前声道，0=左声道，1=右声道。 | IIS |
| `iis_get_error` | 原始错误值 | 返回I2S错误寄存器原始值。 | IIS |
| `iis_get_status` | 原始状态值 | 返回I2S状态寄存器值。 | IIS |
| `iis_init_checked` | 初始化I2S 模式 引脚 MCLK/BCLK/LRCK/DATA 音频格式 数据 槽宽 BCLK极性 输入源 PCM同步 | 分组配置I2S控制器、模式、引脚、音频格式、协议细节与时钟。所选I2S实例只使用对应的引脚行。放在音频时钟积木之后。 | MODE, PIN, STD, DATA, CHLEN, CPOL, IN, PCM, FRF, MCLKEN |
| `iis_read16` | 从 读取16位样本 | 从指定I2S读取一个16位样本。 | IIS |
| `iis_read16_timeout` | 从 读取16位样本到 超时轮询次数 | 带超时读取16位样本到变量。 | IIS |
| `iis_write16` | 通过 发送16位样本 | 向指定I2S发送一个16位样本。 | IIS |
| `iis_write16_timeout` | 通过 发送16位样本 超时轮询次数 | 带超时发送16位样本。 | IIS |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_function_projection` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `ir_rec_callback` | 红外接收回调函数 | 红外接收回调函数 |  |
| `ir_rx_available` | 是否接收到红外信号 | 是否接收到红外信号 |  |
| `ir_rx_init` | 红外接收初始化 引脚 | 红外接收初始化 |  |
| `ir_rx_ircode` | 红外接收到的键码 | 红外接收到的键码 |  |
| `ir_rx_usercode` | 红外接收到的用户码 | 红外接收到的用户码 |  |
| `ir_send_nec` | 红外发射NEC码 引脚 用户码 键码 | 红外发送 NEC 协议的数据，其中用户码和键码对应如下 NEC 协议的 Address 和 Command。 |  |
| `isp_en` | 进入ISP | 设置寄存器IAP_CONTR,立即进入ISP模式 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `number_to_text` |  |  | String |
| `opa_pga_enable_output` | 设置 外部模拟输出 | 开启或关闭OPA外部模拟输出。 | OPA, EN |
| `opa_pga_get_adc_channel` | 输出对应的ADC1通道 | 返回OPA对应的ADC1通道(OPA1~4返回11~14)。 | OPA |
| `opa_pga_init` | 初始化 为 正输入 负输入 增益 输出 | 配置一路OPA/PGA的模式、输入、增益和输出。外部输出默认开启，增强驱动默认关闭；引脚选项随OPA编号联动。 | OPA, MODE, POS, NEG, GAIN, OUT |
| `opa_pga_init_dac_buffer` | 将 通过 缓冲输出到 | 快速配置DAC到OPA的1倍电压跟随输出。OPA与输出引脚随DAC动态联动：DAC1配OPA1，DAC2配OPA3/OPA4。 | DAC, OPA, OUT |
| `opa_pga_power_down` | 设置 掉电 | 开启(进入)/关闭(退出)OPA掉电。 | OPA, EN |
| `opa_pga_set_bias_boost` | 设置 增强驱动 | 开启时提高速度和驱动能力，同时增加功耗。 | OPA, EN |
| `opa_pga_set_gain` | 设置 增益为 倍 | 修改当前PGA模式的增益。 | OPA, GAIN |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `power_enter_idle` | 进入IDLE（外设继续运行，等待中断） | 进入前必须配置并使能有效中断；掉电唤醒定时器不能唤醒IDLE。 |  |
| `power_enter_stop` | 进入STOP（主时钟和普通外设暂停） | 进入前必须配置有效STOP唤醒源并完成外设安全停机。 |  |
| `power_external_reset` | P5.4外部低电平复位 | 开启后P5.4不能再作GPIO或其他外设引脚。 | ENABLE |
| `power_init` | 初始化电源管理（使用sys_clk） | 系统时钟初始化后调用；每次改变SYSCLK后重新调用。 |  |
| `power_lvd_config` | 低压检测门槛 低压自动复位 |  | LEVEL, RESET |
| `power_peripheral_reset` | 复位外设 | 外设复位后必须重新初始化对应驱动和缓冲状态。 | PERIPHERAL |
| `power_reset_flags_clear` | 清除复位原因标志 |  |  |
| `power_reset_flags_get` | 读取复位原因标志 |  |  |
| `power_reset_mask` | 复位原因 |  | MASK |
| `power_software_reset` | 软件复位并进入 | 危险操作：调用前保存数据并让输出进入安全状态；正常情况下不会返回。 | TARGET |
| `power_status_flag` |  |  | FLAG, Boolean |
| `power_status_flag_clear` | 清除 |  | FLAG |
| `power_wakeup_disable` | 关闭掉电唤醒定时器 |  |  |
| `power_wakeup_factory_hz` | 掉电唤醒时钟 |  | MODE |
| `power_wakeup_raw_get` | 掉电唤醒定时器当前原始计数 |  |  |
| `power_wakeup_set_counts` | 按计数启动STOP唤醒定时器 | 有效范围2~32767；仅能唤醒STOP，不能唤醒IDLE。 | Boolean |
| `power_wakeup_set_ms` | 按毫秒启动STOP唤醒定时器 低速IRC频率 | 返回实际计数；频率填0使用默认32768Hz。仅用于STOP。 |  |
| `power_wdt_action` |  |  | ACTION |
| `power_wdt_flag` | 看门狗标志 |  | Boolean |
| `power_wdt_start` | 启动看门狗，分频 IDLE期间计数 |  | DIVIDER, IDLE |
| `power_wdt_timeout_cycles` | 看门狗超时周期数，分频 |  | DIVIDER |
| `printf` |  |  | VAR |
| `printf1` |  | 串口格式化打印输出。 如果要输出多个参数，可以点击蓝色齿轮，然后把左边的项目拖到列表里，就能多一个输入框， 自己再拖入一个数字模块。 | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `printf_create_with_item1` |  |  | TYPEVAR |
| `printf_create_with_item2` |  |  |  |
| `printf_small` |  | 串口格式化打印输出 | VAR |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_adv_asymmetric_init` | 初始化 非对称PWM 向上比较 向下比较 极性 预装载 | 初始化非对称PWM比较值。 | CH, POL, PRE |
| `pwm_adv_asymmetric_set` | 设置 非对称比较 向上 向下 | 运行中修改非对称PWM比较值。 | CH |
| `pwm_adv_break_config` | 配置 刹车和死区 刹车 高有效 自动输出 运行关闭 空闲关闭 锁定 死区 | 配置互补PWM的刹车输入、死区、自动输出和锁定。 | MOD, EN, AH, AUTO, OSR, OSI, LOCK |
| `pwm_adv_capture_init` | 初始化 输入捕获 来源 边沿 分频 滤波 中断 | 初始化PWM输入捕获。 | CH, SRC, FE, CP, FILT, IEN |
| `pwm_adv_capture_value` | 捕获值 | 返回PWM捕获值。 | CH |
| `pwm_adv_clear_flags` | 清除 的 标志 | 清除指定PWM事件标志。 | MOD, EVENT |
| `pwm_adv_dma_config` | 配置 DMA 事件 目标寄存器 突发组数 每组字节 间隔 总线优先级 中断优先级 中断 | 配置PWM DMA。仅PWMA/PWMC/PWME支持。 | MOD, EVENT, BASE, BURST, BYTES, IV, BUSPRI, PRI, IEN |
| `pwm_adv_dma_done_bytes` | DMA已完成字节数 | 返回PWM DMA已完成字节数。 | MOD |
| `pwm_adv_dma_has_error` | DMA发生错误 | PWM DMA发生错误返回真。 | MOD, Boolean |
| `pwm_adv_dma_is_done` | DMA已完成 | PWM DMA完成返回真。 | MOD, Boolean |
| `pwm_adv_dma_start` | 启动 DMA，缓冲区 字节数 | 启动PWM DMA，缓冲区须位于xdata。 | MOD |
| `pwm_adv_dma_stop` | 停止 DMA | 停止PWM DMA。 | MOD |
| `pwm_adv_encoder_init` | 初始化编码器，A相 B相 模式 周期 滤波 | 使用同一PWM模块的CH1和CH2读取正交编码器。 | CHA, CHB, ENC, FILT |
| `pwm_adv_flags` | 事件标志 | 返回PWM事件标志寄存器值。 | MOD |
| `pwm_adv_generate_event` | 使 产生 | 产生指定PWM事件。 | MOD, EVENT |
| `pwm_adv_get_counter` | 当前计数值 | 返回PWM当前计数值。 | MOD |
| `pwm_adv_hspwm_disable` | 关闭 HSPWM，超时 | 关闭HSPWM。 | MOD |
| `pwm_adv_hspwm_enable` | 开启 HSPWM 时钟分频 中断 | 让PWM使用HPLL高速时钟和异步寄存器访问。 | MOD, IEN |
| `pwm_adv_hspwm_is_enabled` | HSPWM已开启 | HSPWM已开启返回真。 | MOD, Boolean |
| `pwm_adv_hspwm_main_output` | 设置 HSPWM主输出 超时 | 设置HSPWM主输出。 | MOD, EN |
| `pwm_adv_hspwm_read` | 读取 HSPWM寄存器 地址 到变量 超时 | 读取HSPWM寄存器到变量（专家模式）。 | MOD |
| `pwm_adv_hspwm_read16` | 读取 HSPWM 16位寄存器 高字节地址 到变量 超时 | 读取HSPWM 16位寄存器到变量（专家模式）。 | MOD |
| `pwm_adv_hspwm_start` | 启动 HSPWM，超时 | 启动HSPWM。 | MOD |
| `pwm_adv_hspwm_stop` | 停止 HSPWM，超时 | 停止HSPWM。 | MOD |
| `pwm_adv_hspwm_write` | 写 HSPWM寄存器 地址 为 超时 | 写HSPWM寄存器（专家模式）。 | MOD |
| `pwm_adv_hspwm_write16` | 写 HSPWM 16位寄存器 高字节地址 为 超时 | 写HSPWM 16位寄存器（专家模式）。 | MOD |
| `pwm_adv_interrupt_disable` | 关闭 的 中断 | 关闭指定PWM事件中断。 | MOD, EVENT |
| `pwm_adv_interrupt_enable` | 开启 的 中断 | 开启指定PWM事件中断。 | MOD, EVENT |
| `pwm_adv_is_running` | 正在运行 | PWM模块正在运行返回真。 | MOD, Boolean |
| `pwm_adv_main_output` | 设置 主输出 | 开启或关闭PWM主输出。 | MOD, EN |
| `pwm_adv_master_trigger_config` | 设置 主触发输出为 | 配置PWM主触发输出。 | MOD, TRGO |
| `pwm_adv_output_enable` | 设置 输出 | 开启或关闭指定通道输出。 | CH, EN |
| `pwm_adv_output_init` | 初始化 输出 模式 比较值 极性 预装载 快速 ETR清除 | 配置指定通道的输出模式、占空比较值和极性。 | CH, MODE, POL, PRE, FAST, ETR |
| `pwm_adv_phase_50pct_init` | 初始化 50%相移PWM 周期 相位 度 极性 预装载 | 使用中心对齐和非对称模式产生50%硬件相移PWM。 | CH, PHASE, POL, PRE |
| `pwm_adv_set_counter` | 设置 计数值为 | 设置PWM计数器值。 | MOD |
| `pwm_adv_slave_config` | 设置 从机模式为 触发源 主从同步 | 配置PWM从机模式、触发源和主从同步。 | MOD, SLAVE, MS |
| `pwm_adv_start` | 启动 | 启动PWM模块。 | MOD |
| `pwm_adv_stop` | 停止 | 停止PWM模块。 | MOD |
| `pwm_adv_timebase_init` | 初始化 时基 预分频 周期 重复 计数模式 自动重装预装载 单脉冲 禁止更新 仅溢出更新 | 配置PWM计数器、周期和计数模式。 | MOD, EDGE, ARP, OP, UD, URO |
| `pwm_duty` | PWM调整 占空比 | 调整PWM占空比(0~1000) | PWMCH |
| `pwm_freq` | PWM调整 频率 占空比 | 调整PWM频率和占空比(频率1~65535Hz) | PWMCH |
| `pwm_init` | PWM初始化 频率 占空比 | 初始化设置PWM频率和占空比，占空比0~1000，同一模块通道共享频率时基。 | PWMCH |
| `pwm_set_gpio` | 将 配置为PWM输出引脚 | 只把所选引脚配置为推挽输出，不设置频率占空比。 | PWMCH |
| `rtc_alarm_field` | RTC闹钟 |  | ALARM, FIELD |
| `rtc_calculate_weekday` | 计算星期  年 月 日 | 返回1=星期一…7=星期日；非法日期返回0。 |  |
| `rtc_clock_source` | RTC当前时钟源 |  |  |
| `rtc_control` | RTC计数 | 停止计数不会关闭32kHz振荡器。 | ACTION |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_datetime_field` | RTC时间 |  | TIME, FIELD |
| `rtc_get_alarm` | 读取RTC闹钟到 |  | ALARM |
| `rtc_get_time` | 读取RTC日期时间到 | 读取一致的时间快照；RTC_UNSTABLE时可稍后重试。 | TIME |
| `rtc_init` | 初始化RTC 轮询超时 | 启动独立32kHz时钟和RTC计数；超时是轮询次数，不是毫秒。 | SOURCE |
| `rtc_interrupt_clear_flags` | 清除RTC中断标志 |  |  |
| `rtc_interrupt_config` | RTC中断 | 只配置RTC中断使能位，不会自动设置总中断EA。 | ACTION |
| `rtc_interrupt_current_flags` | RTC中断函数本次请求标志 | 仅在“RTC共享中断函数”的执行区域内使用。 |  |
| `rtc_interrupt_function` | RTC共享中断函数 寄存器组 清除本次全部标志后执行 | 生成唯一RTC_VECTOR入口，安全读取并清除共享RTC标志。ISR内只做短小、非阻塞操作。 | NAME, CACHE |
| `rtc_interrupt_get_enabled` | RTC已使能中断掩码 |  |  |
| `rtc_interrupt_get_flags` | RTC中断请求标志 |  |  |
| `rtc_interrupt_mask` | RTC中断 | 多个中断可用数学与逻辑中的按位或组合。 | MASK |
| `rtc_interrupt_priority` | 设置RTC中断优先级 |  | PRIORITY |
| `rtc_is_running` | RTC正在运行 |  | Boolean |
| `rtc_result` | RTC结果 | 用于判断RTC函数返回结果。 | RESULT |
| `rtc_set_alarm` | 设置RTC每日闹钟 时 分 秒 1/128秒 | 只设置闹钟值，不会清标志、使能中断或打开EA。 | ALARM |
| `rtc_set_time` | 设置RTC日期时间，变量 年 月 日 时 分 秒 1/128秒 | 年份使用2000~2099完整年份；星期由硬件计算，设置后可读回确认。 | TIME |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `softiic_init` | 软件I2C初始化 SCL SDA | 阻塞式软件I2C主机；自动按sys_clk设置延时。SCL/SDA必须有上拉。 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C 8位写地址 %1 寄存器地址 %2 读取 %3 个字节到 %4 | 软件I2C读取n个字节数据；设备地址使用7位地址左移一位后的8位写地址 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C 8位写地址 %1 寄存器地址 %2 写入 %3 个字节从 %4 | 软件I2C写入n个字节数据；设备地址使用7位地址左移一位后的8位写地址 | device_addr, reg_addr, number, VAR |
| `softspi_init` | 软件SPI初始化（模式0，MSB优先） SCK MISO MOSI | 阻塞式软件SPI主机。SCK/MOSI自动配置推挽输出，MISO自动配置高阻输入；片选由GPIO管理。 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_wr_data` | 软件SPI交换字节 %1 | 软件SPI全双工交换1个字节并返回接收值 | data |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `stc32g_set_irc` | 设置工作主频    PLL  1~256 分频 |  | hz, pll, DIV |
| `stc8_tim` | 初始化周期定时器 周期 | 调用 TIM.h，根据 sys_clk 自动选择1T/12T和预分频。初始化成功后立即启动并使能该定时器中断源，不修改总中断EA。 | tim_select, unit |
| `text_join` | 连接文本%1 %2 |  | ADD0, ADD1 |
| `tim_shared_interrupt_function` | 共享定时器中断 函数 寄存器组 前一路标志置位时执行 后一路标志置位时执行 | 共享向量只生成一个ISR，分别检查并清除两路定时器标志后执行对应代码。 | pair, NAME, cache |
| `timer_count_clean` | 计数器清除 | 短暂停止、清零计数和标志，然后重新启动外部计数。 | TIM_MODE |
| `timer_count_init` | 计数器初始化 | 选择外部计数引脚，清零16位计数值并立即开始计数。 | TIM_MODE |
| `timer_count_read` | 计数器读取 | 读取所选外部计数器的16位当前值。 | TIM_MODE |
| `timer_us` | 初始化周期定时器 us | 调用 TIM.h 的 timer_us()，按 sys_clk 自动选择1T/12T和预分频，并立即启动定时器。 | TIM_MODE |
| `timer_values` |  |  | PIN, Number |
| `twen_board_init` | 天问51开发板初始化 | HC595禁止输出，熄灭RGB，天问51的mini、nano、core、zero等不需要 |  |
| `uart_clear_flag` | 清除 | 清除串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_dma_buffer` | 声明UART DMA缓冲区 大小 | 在全局声明xdata BANK0字节缓冲区；变量由Blockly变量列表统一管理。 | NAME, SIZE |
| `uart_dma_has_error` | DMA 错误 | 查询DMA覆盖或丢失错误；UART2~8发送覆盖位由硬件定义为无效。 | uart_select, DIRECTION, CLEAR |
| `uart_dma_is_done` | DMA 已完成 | 查询DMA完成标志，不阻塞。 | uart_select, DIRECTION |
| `uart_dma_start` | 异步DMA 缓冲区 长度 | 启动DMA并返回是否成功。缓冲区必须位于xdata BANK0，完成前不得由CPU访问。 | uart_select, DIRECTION |
| `uart_dma_stop` | 停止DMA | 停止DMA并清除状态。停止DMA接收后不会自动恢复接收中断。 | uart_select, DIRECTION |
| `uart_dma_transfer` | 阻塞DMA 缓冲区 长度 | 启动并等待DMA完成，返回是否成功。没有超时；对端可能失联时应使用异步DMA。 | uart_select, DIRECTION |
| `uart_dma_transferred` | DMA 已传输字节数 | 返回DMA当前进度；完成时返回原请求长度。 | uart_select, DIRECTION, Number |
| `uart_dma_wait` | 等待DMA 完成 | 阻塞等待已启动DMA完成并返回是否成功；接口没有超时。 | uart_select, DIRECTION |
| `uart_get_flag` | 读 | 读串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_init` | 初始化串口 波特率定时器 波特率 | 基于UART.h初始化UART1~UART8，固定为收发方向和轮询接收。RX/TX必须使用同一复用组。 | uart_init_select, TIMER |
| `uart_putbuff` | 发送数组 长度 | 串口发送指定长度的数组数据 | uart_select, CONTENT |
| `uart_putchar` | 发送字符 | 串口单个字符输出 | uart_select |
| `uart_putstr` | 发送字符串 | 串口字符串输出 | uart_select |
| `uart_querychar` | 收到字节写入 执行 | 非阻塞查询一个接收字节；仅在收到数据时执行内部积木。 | uart_select, VAR |
| `uart_read` | 阻塞读取一个字节 | 等待并读取一个字节；中断缓冲启用时从环形缓冲读取，否则轮询硬件接收标志。 | uart_select, Number |
| `uart_rx_available` | 接收缓冲字节数 | 返回中断环形缓冲区中可读取的字节数。 | uart_select, Number |
| `uart_rx_flush` | 清空接收缓冲 | 丢弃全部待读字节并清除溢出状态。 | uart_select |
| `uart_rx_interrupt_enable` | 接收中断环形缓冲 | 启用时自动生成UART.h默认ISR；关闭不会关闭全局中断EA。 | uart_select, ENABLE |
| `uart_rx_overflowed` | 接收缓冲溢出 | 缓冲区满时新字节会被丢弃并置溢出标志。 | uart_select, CLEAR |
| `uart_send` | 串口发送 | 获取串口发送数据。 |  |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## 经典 8051（c51）— 293 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `LedArray` | 点阵显示图案 | 设置点阵显示图案 | a00, a10, a20, a30, a40, a50, a60, a70, a01, a11, a21, a31, a41, a51, a61, a71, a02, a12, a22, a32, a42, a52, a62, a72, a03, a13, a23, a33, a43, a53, a63, a73, a04, a14, a24, a34, a44, a54, a64, a74, a05, a15, a25, a35, a45, a55, a65, a75, a06, a16, a26, a36, a46, a56, a66, a76, a07, a17, a27, a37, a47, a57, a67, a77 |
| `LedArray1` | 点阵显示图案 %1 | 设置点阵显示自带图案 | img |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `RTC_date` |  | 日期 | String |
| `RTC_get` | RTC读取时间 %1 | RTC 读取时间选取，可选择年、月、日、周、时、分、秒。 | state |
| `RTC_set` | RTC设置时间 %1 为 %2 | RTC设置时间 | state, num |
| `RTC_time` |  | 时间 | String |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 时钟 分频 输出值位数 | ADC初始化有三个参数，ADC引脚（STC8G1K08要用扩展库），分频就是ADC时钟快慢， 输出8bit-12bit不是对应真实转换位数是对转换结果的移位，12bit不左移，11bit左移一位，10bit左移二位，依此类推。 最大转换位数以芯片手册为准。 | ADC_SYSclk_DIV, ADC_BIT |
| `adc_read` | 读入ADC值 | 如果 10 位 AD，采样值范围为 0-1023；12 位 AD，采样值范围为 0-4095； |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 设置PWM的分辨率，和PWM频率也有关，默认1000 |  |
| `c51_ReadPin` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_ReadPort` | 读取端口 | 读端口的电平状态，返回一个字节，用一个字节的 8 个位，对应端口的 8 个引脚。引脚电平如果为高电平，返回 1；低电平，返回 0。 |  |
| `c51_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `c51_WritePin` | 写引脚 电平 | 写引脚的电平状态，1 为高电平；0 为低电平。 |  |
| `c51_WritePort` | 写端口 值为 | 写端口的电平状态，用一个字节的 8 个位，对应端口的 8 个引脚。1 为高电平；0 为低电平。 |  |
| `c51_clock_init` | 初始化设置系统频率为 MHz | 设置频率为延时函数的基准频率，不改变时钟工作频率，一般24Mhz | MHz_select |
| `c51_delay` | 初始化设置系统频率为 MHz | 设置软件延时外部晶振频率  (这里需注意 C51 系列单片机没有内置晶振，所以需要外接晶振。在使用定时器、延时等 功能的时候，先要根据实际外接的晶振频率来设置晶振频率大小，否则将无法使用。) | MHz_select |
| `c51_get_interrupt` | 读 | 读对应中断状态 | interrupt_select |
| `c51_interrupt` | 设置中断 | 设置对应中断状态 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 %1 %2 触发 |  | int, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 外部中断0~4，默认执行函数是EX_0；有多个中断时，根据需要修改。 | mode, NAME, cache |
| `c51_set_interrupt` | 设置 | 设置中断标志 | interrupt_select1, state |
| `c51_tim` | 定时器 定时长度（微秒） | 定时器初始化设置。 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `c51_tim_clear_ie` | 清除外部中断 请求标志 | 清除外部中断请求标志 | tim_select |
| `c51_tim_clear_tf` | 清除定时器 溢出标志 | 清除定时器溢出标志 设置 TFn 寄存器数值为 0。 | tim_select |
| `c51_tim_get_ie` | 读外部中断 请求标志 | 读外部中断请求标志 | tim_select |
| `c51_tim_get_tf` | 读定时器 溢出标志 | 读定时器溢出标志 读取 TFn 寄存器数值。 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器的中断开关 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器计数寄存器 TLn/THn 数值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置定时器模式寄存器 TMOD/控制寄存器 TCON 数值。 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 启动定时器。 设置 TRn 寄存器为 1。 | tim_select |
| `c51_tim_stop` | 停止定时器 | 停止定时器。 设置 TRn 寄存器为 0。 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 定时器用的中断号为 1，寄存器组默认使用 1。 定时器中断执行函数默认是T_TRQ0，有多个定时器中断函数时，要自己修改成不同名字。 | mode, NAME, cache |
| `c51_uart` | 串口初始化 波特率 | 串口引脚和波特率设置。  系统频率根具外接晶振大小决定。 | Content |
| `c51_uart_get_sconpconsbuf` | 读 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_get_sconsbuf` | 读 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读串口的 TI/RI/REN 寄存器 | uart_select, tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口接收中断函数。 串口 1 中断号为 4； 串口 2 中断号为 8； 串口 3 中断号为 17； 串口 4 中断号为 18； | uart_select, NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 设置串口中断，同时打开总中断 | uart_select, state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | SCON:串行控制寄存器 PCON:电源管理寄存器 SBUF:串行数据缓冲器 | sconpconsbuf_select |
| `c51_uart_set_sconsbuf` | 设置 值为 | SCON:串行控制寄存器 SBUF:串行数据缓冲器 | uart_select, sconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 写串口的 TI/RI/REN 寄存器值 | uart_select, tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `controls_tim` | TIM定时器设置 每隔 执行函数 | 内部定时器中断 | UNIT, VAR |
| `controls_tim_start` | TIM定时器设置 每隔 微秒 再次启动 | TIM开始计时 |  |
| `controls_tim_stop` | TIM定时器 停止 | TIM停止计时 |  |
| `delay_us` | 延时 %1 微秒 | 延时一段时间，频率为24M。 | ioinput |
| `dht11_init` | DHT11初始化在 %1 | 初始化 DHT11 的控制引脚 | ioinput |
| `dht11_read` | 读DHT11 %1 | 读DHT11温湿度 | state |
| `disk_initialize` | SD卡初始化 CS片选引脚 %1 | SD卡初始化 | CS |
| `disk_readp` | SD卡读数据扇区 %1 偏移 %2 字节长度 %3 到 %4 | 从 SD 卡中的第几个扇区，偏移量是多少，读取多少个字节到指定数组中。 | sector, offset, count, buff |
| `disk_writep` | SD卡写数据扇区 %1 字节长度 %2 从 %3 | SD卡从指定数组中，写入字节长度，到第几个扇区。 | sector, count, buff |
| `ds18b20_init` | DS18B20初始化在 %1 | 初始化 18B20 的控制引脚 | ioinput |
| `ds18b20_read_temperature` | 读DS18B20温度 | 读DS18B20温度 |  |
| `eeprom_read` | EEPROM读 %1 地址 %2 长度 %3 到 %4 | EEPROM在指定地址开始读取指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_read_one` | EEPROM读 地址 | EEPROM任意地址读出各类型数据 | type |
| `eeprom_sector_erase` | EEPROM擦除指定地址所在扇区 地址 %1 | EEPROM擦除指定扇区，扇区中任意一个字节地址都是扇区地址。 | EE_address |
| `eeprom_write` | EEPROM写 %1 地址 %2 长度 %3 从 %4 | EEPROM在指定地址开始写入指定长度的数据 | type, EE_address, length, VAR |
| `eeprom_write_one` | EEPROM写 值 到地址 | EEPROM按地址写各类型数据 | type |
| `gpio_pin_config` | 设置引脚 模式 | 操作引脚前先要配置引脚模式，参照下拉菜单有四种模式 | mode |
| `gpio_pin_current` | 设置引脚 | 通过设置寄存器PXDR来设置IO口驱动电流 | current |
| `gpio_pin_pull` | 设置引脚 | 设置寄存器PXPU来使能或者禁止内部的上拉电阻 | pull |
| `gpio_port_config` | 设置端口 模式 | 操作端口前先要配置端口模式，参照下拉菜单有四种模式 | mode |
| `haodabit_setwifi` | 配置下载器连接Wi-Fi名称 %1 Wi-Fi密码 %2 | 配置WIFI下载器网络，使用参照WIFI下载器说明。 | SSID, password |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardiic_init` | 硬件I2C初始化 | 硬件I2C初始化 |  |
| `hardiic_read_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 硬件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardiic_write_nbyte` | 硬件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 硬件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `hardspi_init` | 硬件SPI初始化通信速率(0~3) %1 | 硬件SPI初始化 | speed |
| `hardspi_read_byte` | 硬件SPI读取1个字节数据 | 硬件SPI读取1个字节数据 |  |
| `hardspi_wr_data` | 硬件SPI写入1个字节 %1 并且返回1个读取的字节 | 硬件SPI写入1个字节并且返回1个读取的字节 | data |
| `hardspi_write_byte` | 硬件SPI写1个字节数据 %1 | 硬件SPI写1个字节数据 | out |
| `hc595_disable` | HC595禁止点阵和数码管输出 | 595 禁止点阵和数码管输出 |  |
| `hc595_enable` | HC595启用 | 595 启用数码管/点阵 | state |
| `hc595_init` | HC595初始化SI RCK SCK | 595 SI 引脚初始化，RCK 引脚初始化，SCK 引脚初始化。 |  |
| `hc595_select_com` | HC595输出位选择COM | 595 输出位选择 COM 口 |  |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 对应的中断函数 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `ir_rec_callback` | 红外接收回调函数 | 红外接收回调函数 |  |
| `ir_rx_available` | 是否接收到红外信号 | 是否接收到红外信号 |  |
| `ir_rx_init` | 红外接收初始化 引脚 | 红外接收初始化 |  |
| `ir_rx_ircode` | 红外接收到的键码 | 红外接收到的键码 |  |
| `ir_rx_usercode` | 红外接收到的用户码 | 红外接收到的用户码 |  |
| `ir_send_nec` | 红外发射NEC码 引脚 用户码 键码 | 红外发送 NEC 协议的数据，其中用户码和键码对应如下 NEC 协议的 Address 和 Command。 |  |
| `isp_en` | 进入ISP | 设置寄存器IAP_CONTR,立即进入ISP模式 |  |
| `keypad_get_value` | 矩阵键盘获取按键值 | 返回: -1:无按键按下；0~15:0-9,+,-,x,/,*,#. |  |
| `keypad_init` | 矩阵键盘初始化 | 矩阵键盘初始化 |  |
| `keypad_scan_callback` | 矩阵键盘扫描回调函数 | 矩阵键盘扫描回调函数 |  |
| `lcd12864_clear` | LCD12864清屏 | LCD12864 清除整个屏幕（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 |  |
| `lcd12864_clear_drawing` | LCD12864清屏 | LCD12864把所有显存数据清零，需要LCD12864更新显示才能把屏幕真正清除。 |  |
| `lcd12864_clr_pixel_drawing` | LCD12864清除点坐标X %1 Y %2 | 在指定位置清除一个点 | x, y |
| `lcd12864_display_drawing` | LCD12864更新显示 | LCD12864更新显示，把显存数据写入屏幕。LCD12864显示内容必须要这条语句才能显示有效。 |  |
| `lcd12864_fill_drawing` | LCD12864填充坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864填充 | x0, y0, x1, y1, pixel |
| `lcd12864_init` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | 初始化 LCD12864 的控制引脚（内置字库） 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | RS, RW, E, RST, Data |
| `lcd12864_init_drawing` | LCD12864初始化RS %1 RW %2 E %3 RST %4 Data %5 | LCD12864（软件字库）初始化，使用这条指令只能用（更多）里的 图形块，1K以上的RAM才支持，必须用LCD12864更新显示，显示 内容才能显示出来。 | RS, RW, E, RST, Data |
| `lcd12864_set_pixel_drawing` | LCD12864显示点坐标X %1 Y %2 | 在指定位置显示一个点 | x, y |
| `lcd12864_show_bmp` | LCD12864显示图片 %1 | LCD12864显示图片 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | string |
| `lcd12864_show_char` | LCD12864内置字库显示字符 %3 在第 %1 行第 %2 列 | LCD12864 显示单个字符在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, char |
| `lcd12864_show_char_drawing` | LCD12864显示字符 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符在（x,y） | x, y, char, size, pixel |
| `lcd12864_show_circle_drawing` | LCD12864画圆 %5 坐标X %1 Y %2 半径 %3 %4 | LCD12864画圆 | x, y, r, pixel, state |
| `lcd12864_show_float` | LCD12864内置字库显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD12864 显示小数在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num, precision |
| `lcd12864_show_float_drawing` | LCD12864显示小数 %3 精度（1~4） %4 坐标X %1 Y %2 字体大小 %5 %6 | LCD12864显示小数在（x,y） | x, y, num, precision, size, pixel |
| `lcd12864_show_font` | LCD12864显示汉字 %1 坐标X %2 Y %3 字体大小 %4 %5 | LCD12864显示汉字在（x,y） | string, x, y, size, pixel |
| `lcd12864_show_line_drawing` | LCD12864画线坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864画线 | x0, y0, x1, y1, pixel |
| `lcd12864_show_num` | LCD12864内置字库显示数字 %3 在第 %1 行第 %2 列 | LCD12864 显示数字在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, num |
| `lcd12864_show_num_drawing` | LCD12864显示数字 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示数字在（x,y） | x, y, num, size, pixel |
| `lcd12864_show_rectangle_drawing` | LCD12864绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | LCD12864绘制矩形 | x0, y0, x1, y1, pixel, state |
| `lcd12864_show_string` | LCD12864内置字库显示字符串 %3 在第 %1 行第 %2 列 | LCD12864 显示字符串在第几行第几列 使用了（内置字库）的初始化，就不能使用（更多）里的图形块。 | x, y, string |
| `lcd12864_show_string_drawing` | LCD12864显示字符串 %3 坐标X %1 Y %2 字体大小 %4 %5 | LCD12864显示字符串在（x,y） | x, y, string, size, pixel |
| `lcd12864_show_triangel_drawing` | LCD12864绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | LCD12864绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `lcd1602_clear` | LCD1602清屏 | LCD1602 清屏 |  |
| `lcd1602_init` | LCD1602初始化RS %1 RW %2 E %3 Data %4 | 初始化 LCD1602 的控制引脚 | RS, RW, E, Data |
| `lcd1602_show_char` | LCD1602显示字符 %3 在第 %1 行第 %2 列 | LCD1602 显示单个字符在第几行第几列 | y, x, char |
| `lcd1602_show_float` | LCD1602显示小数 %3 精度（1~4） %4 在第 %1 行第 %2 列 | LCD1602 显示小数在第几行第几列 | y, x, num, precision |
| `lcd1602_show_num` | LCD1602显示数字 %3 在第 %1 行第 %2 列 | LCD1602 显示数字在第几行第几列 | y, x, num |
| `lcd1602_show_string` | LCD1602显示字符串 %3 在第 %1 行第 %2 列 | LCD1602 显示字符串在第几行第几列 | y, x, string |
| `led8_disable` | 关闭8个LED流水灯电源 | 关闭8个LED流水灯电源 |  |
| `led8_enable` | 打开8个LED流水灯电源 | 根据硬件原理图可知，R5 电阻下拉，流水灯电源默认为打开状态。 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `matrix_clear` | 点阵清屏 | 点阵清屏 |  |
| `matrix_clr_pixel` | 点阵清除点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列清除点。 | y, x |
| `matrix_display_float` | 点阵显示小数 %1 精度（1~4） %2 | 点阵显示小数 | num, precision |
| `matrix_display_num` | 点阵显示数字 %1 | 点阵显示数字 | num |
| `matrix_display_string` | 点阵显示字符串 %1 | 点阵显示字符串 | string |
| `matrix_init` | 点阵初始化在 %1 | 板载点阵初始化在 P6 端口 | PORT |
| `matrix_scan_callback` | 点阵扫描回调函数 | 点阵扫描回调函数 |  |
| `matrix_set_pixel` | 点阵显示点在第 %1 行第 %2 列 | 设置点阵在第几行，第几列显示点。 | y, x |
| `matrix_update_buf` | 点阵更新显示缓存 |  | VAR |
| `nix_display_clear` | 数码管清屏 | 数码管清屏 |  |
| `nix_display_clear_bit` | 数码管清除第 %1 位 | 数码管清除指定位 | num |
| `nix_display_float` | 数码管显示浮点数 %1 精度（1~4） %2 | 数码管显示浮点数 | num, precision |
| `nix_display_num` | 数码管显示整数 %1 | 数码管显示整数 | num |
| `nix_display_time` | 数码管显示 %1 时 %2 分 位置 %3 | 数码管显示时间，显示的位置 | h, m, dir |
| `nix_display_time2` | 数码管显示 %1 时 %2 分 %3 秒 | 数码管显示时间 | h, m, s |
| `nix_display_update_buf` | 数码管更新显示缓存 | 显示缓存数据范围：0-17对应0-F,-,NONE | VAR |
| `nix_init` | 数码管初始化在 %1 左侧冒号 %2 右侧冒号 %3 | 初始化数码管和左右冒号相对应端口 | PORT, LEFT_COLON_PIN, RIGHT_COLON_PIN |
| `nix_point_bit` | 数码管设置第 %1 位小数点 %2 | 数码管设置指定位小数点状态 | num, state |
| `nix_scan_callback` | 数码管扫描回调函数 | 数码管扫描回调函数 |  |
| `ntc_init` | NTC初始化在 %1 | 初始化 NTC 的控制引脚 | ioinput |
| `ntc_read_temp` | NTC热敏电阻读温度 | 读取 NTC 温度 |  |
| `number_to_text` |  |  | String |
| `oled_clear` | OLED清屏 | OLED清屏 |  |
| `oled_clr_pixel` | OLED清除点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 清除像素点 | x, y |
| `oled_display` | OLED更新显示 | OLED更新显示，把显存数据写入屏幕。OLED显示内容必须要这条语句才能显示有效。 |  |
| `oled_display_off` | OLED关闭显示 | OLED关闭显示 |  |
| `oled_display_on` | OLED打开显示 | OLED打开显示 |  |
| `oled_fill` | OLED填充坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED 在一个范围内显示图片 | x0, y0, x1, y1, pixel |
| `oled_init` | OLED初始化 | OLED初始化 |  |
| `oled_set_pixel` | OLED显示点坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个像素点 | x, y |
| `oled_show_bmp` | OLED显示图片 %5 坐标 X %1 Y %2 到 X %3 Y %4 | OLED显示图片在（x1,y1）到（x2,y2） | x0, y0, x1, y1, VAR |
| `oled_show_char` | OLED显示字符 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符 | x, y, char |
| `oled_show_circle` | OLED画圆 %5 坐标X %1 Y %2 半径 %3 %4 | OLED画圆 | x, y, r, pixel, state |
| `oled_show_float` | OLED显示小数 %3 精度 %4 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个小数 | x, y, num, precision |
| `oled_show_font` | OLED显示汉字 %1 坐标X %2 Y %3 字体大小 %4 | OLED 在坐标 (X,Y) 显示一个指定字体大小的汉字 | string, x, y, size |
| `oled_show_line` | OLED画线坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED画线 | x0, y0, x1, y1, pixel |
| `oled_show_num` | OLED显示数字 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个数值 | x, y, num |
| `oled_show_rectangle` | OLED绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 %5 | OLED绘制矩形 | x0, y0, x1, y1, pixel, state |
| `oled_show_string` | OLED显示字符串 %3 坐标X %1 Y %2 | OLED 在坐标 (X,Y) 显示一个字符串 | x, y, string |
| `oled_show_triangel` | OLED绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 %7 | OLED绘制三角形 | x0, y0, x1, y1, x2, y2, pixel, state |
| `pcf8563_init` | RTC初始化 | RTC初始化 |  |
| `pcf8563_read_rtc` | RTC读取数据 | RTC读取数据 |  |
| `pcf8563_write_rtc` | RTC设置时间 日期 时间 | RTC 设置时间和日期 |  |
| `pf_FRESULT` | %1 | 文件系统 返回值选取 | num |
| `pf_br` | 获取实际读取/写入数据长度 | 获取实际读取/写入数据长度 |  |
| `pf_fileinfo_fname` | 获取文件名 | 获取文件名 |  |
| `pf_lseek` | 设置读取文件指针偏移量 %1 | 设置读取文件指针偏移量 | ofs |
| `pf_mount` | 文件系统挂载物理设备 %1 | 文件系统挂载物理设备选择 | state |
| `pf_open` | 打开文件 %1 | 打开文件 | path |
| `pf_opendir` | 打开目录 %1 | 打开目录 | path |
| `pf_read` | 读文件数据地址 %1 长度 %2 | 读文件数据长度到指定数组 | buff, btr |
| `pf_readdir` | 读取目录文件信息 | 读取目录文件信息 |  |
| `pf_res` | 文件操作返回状态 | 文件操作返回状态 |  |
| `pf_write` | 写文件数据地址 %1 长度 %2 | 从指定数组写文件数据长度 | buff, btw |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf1` |  | 串口格式化打印输出。 如果要输出多个参数，可以点击蓝色齿轮，然后把左边的项目拖到列表里，就能多一个输入框， 自己再拖入一个数字模块。 | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `printf_create_with_item1` |  |  | TYPEVAR |
| `printf_create_with_item2` |  |  |  |
| `printf_small` |  | 串口格式化打印输出 | VAR |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_duty` | PWM调整 设置引脚 占空比 | 调整PWM占空比 |  |
| `pwm_freq` | PWM调整 设置引脚 频率 占空比 | 调整PWM频率和占空比 |  |
| `pwm_init` | PWM初始化 设置引脚 频率 占空比 | 初始化设置PWM频率和占空比，要注意P和N互补输出通道只能单独使能，如要同时输出，只能为互补输出，其中占空比和最大占空比值有关，即10/1000 |  |
| `qma7981_enable_irq` | QMA7981启用 %1 中断 | QMA7981启用运动检测算法中断 | state |
| `qma7981_get_acc` | QMA7981读 %1 轴加速度 | QMA7981读三轴加速度值 | state |
| `qma7981_init` | QMA7981初始化 | QMA7981初始化 |  |
| `qma7981_irq` | %1 中断 | QMA7981中断类型返回值 | state |
| `qma7981_irq_hdlr` | QMA7981读中断 | QMA7981读中断 |  |
| `qma7981_read_acc` | QMA7981刷新数据 | QMA7981刷新数据 |  |
| `qma7981_read_stepcounter` | QMA7981获取步数 | QMA7981获取步数 |  |
| `rgb_init` | 初始化RGB引脚 共 个 | 初始化 RGB 的控制引脚和总共 RGB 灯数量 |  |
| `rgb_showcolor` | 第 %1 个RGB写入 (0~255) R %2 G %3 B %4 | 设置第几个灯显示指定 RGB 颜色值 | rgbList, r, g, b |
| `rgb_showimage` | 第 %1 个RGB写入 %2 亮度（0-255） %3 | 设置第几个灯显示下拉框内常用颜色和亮度 | rgbList, 00, rgblight |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `stc8_tim` | 定时器 初始化 定时长度（微秒） | 图形化模块默认为模式 0（16 位自动重装载模式） 定时器时钟12T模式，最大值为65536，如12M晶振最大就是65536微秒。 | tim_select |
| `structs_declare` | 声明 %1 为 %2 %3 | 声明结构体 | VAR, ioinput, area |
| `structs_get` | %1 | 获取结构体 | VAR |
| `structs_set` | 设置 %1 值为 %2 | 设置结构体 | VAR, VALUE |
| `sysclock_set` | 设置系统时钟为 时钟 分频系数（0~255） | 设置工作时钟的分频系数 | sysclock |
| `text_join` | 连接文本%1 %2 |  | ADD0, ADD1 |
| `tft_lcd_clear` | TFT彩屏清屏并设置背景颜色 %1 | TFT 彩屏清屏并设置背景颜色 | color |
| `tft_lcd_colors` | %1 | 颜色 | color |
| `tft_lcd_direction` | TFT彩屏显示方向↺ %1 | TFT彩屏显示方向 | direction |
| `tft_lcd_draw_circle` | TFT彩屏画圆 %5 坐标X %1 Y %2 半径 %3 颜色 %4 | TFT彩屏画圆 | x, y, r, color, state |
| `tft_lcd_draw_line` | TFT彩屏画线坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏画线 | x0, y0, x1, y1, color |
| `tft_lcd_draw_point` | TFT彩屏画点X %1 Y %2 | TFT彩屏画点 | x, y |
| `tft_lcd_draw_rectangle` | TFT彩屏绘制矩形 %6 坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏绘制矩形 | x0, y0, x1, y1, color, state |
| `tft_lcd_draw_triangel` | TFT彩屏绘制三角形 %8 坐标X %1 Y %2 到 X %3 Y %4 到 X %5 Y %6 颜色 %7 | TFT彩屏绘制三角形 | x0, y0, x1, y1, x2, y2, color, state |
| `tft_lcd_fill` | TFT彩屏填充坐标X %1 Y %2 到 X %3 Y %4 颜色 %5 | TFT彩屏填充 | x0, y0, x1, y1, color |
| `tft_lcd_init` | TFT彩屏初始化DATAPORTH %1 RESET %3 CS %4 RS %5 WR %6 RD %7 | TFT彩屏各引脚初始化 | DATAPORTH, DATAPORTL, RESET, CS, RS, WR, RD |
| `tft_lcd_point_color` | TFT彩屏设置画笔颜色 %1 | TFT彩屏设置画笔颜色 | color |
| `tft_lcd_read_id` | TFT彩屏读取ID号 | TFT彩屏读取ID号 |  |
| `tft_lcd_read_point` | TFT彩屏读点X %1 Y %2 | TFT彩屏读点 | x, y |
| `tft_lcd_set_cursor` | TFT彩屏设置光标位置X %1 Y %2 | TFT彩屏设置光标位置 | x, y |
| `tft_lcd_set_windows` | TFT彩屏设置显示窗口坐标X %1 Y %2 到 X %3 Y %4 | TFT彩屏设置显示窗口 | x0, y0, x1, y1 |
| `tft_lcd_show_char` | TFT彩屏显示字符 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, char, fc, bc, size, mode |
| `tft_lcd_show_float` | TFT彩屏显示小数 %3 精度（1~4） %8 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6  | 彩屏显示小数，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode, precision |
| `tft_lcd_show_font` | TFT彩屏显示汉字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示汉字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, hz, fc, bc, size, mode |
| `tft_lcd_show_num` | TFT彩屏显示数字 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示数字，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, num, fc, bc, size, mode |
| `tft_lcd_show_string` | TFT彩屏显示字符串 %3 坐标X %1 Y %2 字体颜色 %4 背景颜色 %5 字体大小 %6 %7 | 彩屏显示字符串，坐标、字体颜色、背景颜色、字体大小、有无叠加设置 | x, y, string, fc, bc, size, mode |
| `timer_count_clean` | 计数器清除 | 清除计数值 | TIM_MODE |
| `timer_count_init` | 计数器初始化 | 计数器初始化 | TIM_MODE |
| `timer_count_read` | 计数器读取 | 计数器读取 | TIM_MODE |
| `timer_us` | 计数器模式 us | 计数器模式 | TIM_MODE |
| `timer_values` |  |  | PIN, Number |
| `touch_adjust` | 彩屏触摸校准 | 彩屏触摸校准 |  |
| `touch_get_point` | 彩屏触摸刷新数据 | 彩屏触摸刷新坐标和压力值 |  |
| `touch_init` | 彩屏触摸初始化程序 %1 | 彩屏触摸初始化程序，选择是否需要校准。 | state |
| `touch_read` | 彩屏触摸读取 %1 的坐标 | 彩屏触摸读取X/Y坐标 | state |
| `touch_read_pressure` | 彩屏触摸读取压力值 | 彩屏触摸读取压力值 |  |
| `touch_read_raw` | 彩屏触摸读取 %1 的AD值 | 彩屏触摸读取X/Y的AD值 | state |
| `twen_board_init` | 天问51开发板初始化 | HC595禁止输出，熄灭RGB，天问51的mini、nano、core、zero等不需要 |  |
| `uart_clear_flag` | 清除 | 清除串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_get_flag` | 读 | 读串口接收/发送中断请求标志位 | uart_select, rxtx_select |
| `uart_init` | 波特率 | 设置串口波特率，下拉框里没有需要的波特率，可以自己添加数字模块后修改 | uart_init_select |
| `uart_putbuff` | 发送数组 长度 | 串口发送指定长度的数组数据 | uart_select, CONTENT |
| `uart_putchar` | 发送字符 | 串口单个字符输出 | uart_select |
| `uart_putstr` | 发送字符串 | 串口字符串输出 | uart_select |
| `uart_read` | 获取串口接收缓存数据 |  | uart_select, String |
| `uart_send` | 串口发送 | 获取串口发送数据。 |  |
| `w25qxx_erase_chip` | Flash全片擦除，需等待很长时间 | Flash全片擦除，需等待很长时间 |  |
| `w25qxx_erase_sector` | Flash擦除指定扇区 %1 | Flash擦除指定扇区 | Dst_Addr |
| `w25qxx_init` | Flash初始化 CS片选引脚 %1 | Flash初始化 | CS |
| `w25qxx_model` | %1 | W25QXX芯片型号，配合读取芯片 ID 模块一起使用。 | model |
| `w25qxx_power_down` | Flash进入掉电模式 | Flash进入掉电模式 |  |
| `w25qxx_read` | Flash在地址 %1 开始读取长度 %2 的数据到 %3 | Flash在指定地址开始读取指定长度的数据 | ReadAddr, NumByteToRead, VAR |
| `w25qxx_read_id` | Flash读取芯片ID | Flash读取芯片ID |  |
| `w25qxx_wake_up` | Flash唤醒 | Flash唤醒 |  |
| `w25qxx_write` | Flash在地址 %1 开始写入长度 %2 的数据从 %3 | Flash在指定地址开始写入指定长度的数据 | WriteAddr, NumByteToWrite, VAR |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## CH32V003 RISC-V（ch32v003）— 160 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 | ADC 初始化设置引脚。 |  |
| `adc_read` | 读入ADC值 | 读ADC值 |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 初始化设置PWM最大占空比值 如果不设置默认为 100，占空比会根据这个值来计算的。 |  |
| `c51_ReadPort` | 读取端口 | 读取端口电平 |  |
| `c51_WritePort` | 设置端口 值为 | 设置端口写入 |  |
| `c51_delay` | 软件延时 设置系统频率为 MHz | 软件延时初始化 | MHz_select |
| `c51_get_interrupt` | 读 | 读中断标志 | interrupt_select1 |
| `c51_int_clear` | 清除外部中断 标志位 | 清除定时器溢出标志 | int_select |
| `c51_int_start` | 启动外部中断 | 启动外部中断 | int_select |
| `c51_int_stop` | 停止外部中断 | 停止外部中断 | int_select |
| `c51_interrupt` | 设置中断 | 设置所有中断 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 | 设置外部中断 | int_select, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 设置外部中断 | mode, NAME, cache |
| `c51_intinterrupt_priority` | 中断优先级配置 中断源 信号 抢占优先级 相应优先级 | 设置外部中断 | int_select |
| `c51_tim` | 定时器 初始化 系统频率 MHz 定时长度（微秒） | 定时器初始化 | tim_select, MHz_select |
| `c51_tim_clear` | 清除定时器 溢出标志 | 清除定时器溢出标志 | tim_select |
| `c51_tim_get` | 读定时器 溢出标志 | 读定时器溢出标志 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读TMOD/TCON值 | tmodtcon_select |
| `c51_tim_input_catch` | 输入捕获配置 PWM初始化 设置引脚 触发模式 | 初始化PWM | tim_select |
| `c51_tim_pwm_write` | 设置定时器 PWM初始化 设置引脚 频率 占空比 | 初始化PWM | tim_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器中断 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置TMOD/TCON值 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 定时器初始化 | tim_select |
| `c51_tim_stop` | 停止定时器 | 定时器初始化 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 | mode, NAME, cache |
| `c51_uart` | 串口初始化 系统频率 MHz 波特率 | UART初始化 | MHz_select, Content |
| `c51_uart_get_sconpconsbuf` | 读 | 读SCON/PCON/SBUF | sconpconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读TI/RI/REN | tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口中断函数 | NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 串口中断设置有效或无效 | state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | 设置SCON/PCON/SBUF值 | sconpconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 设置TI/RI/REN值 | tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `create_array2_with_text` | { } |  | area, TYPE, list_name, TEXT |
| `flash_erase_page` | 内部Flash擦除 地址 | FLASH 擦除指定地址 |  |
| `flash_erasepageall` | 内部Flash全部擦除 | FLASH 全部擦除 |  |
| `flash_read` | 内部Flash读取 地址 | FLASH 读数据 支持多种数据格式的读取，注意地址范围，不要和 bootloader 冲突。 | type |
| `flash_read_buf` | 内部Flash读 从地址 长度 到 | 数据Flash按地址读各类型数据，共有空间32K | type, data |
| `flash_write` | 内部Flash写 地址 长度 从 | FLASH 写数据 支持多种数据格式的写入，注意地址范围，不要和 bootloader 冲突。 | type, data |
| `flash_write_one` | 内部Flash写 值 到地址 | 数据Flash按地址写各类型数据，可写空间32K | type |
| `gpio_config` | GPIO配置端口 模式 | 配置端口模式 | mode |
| `gpio_port_config` | GPIO配置引脚 模式 | 配置引脚模式 | mode |
| `gpio_remap` | 引脚重映射 引脚功能 %1 %2 |  | int, state |
| `haodabit_DELAY` | 延时 %1 %2 | 延时一段时间。 | ioinput, state |
| `haodabit_millis` | 计时器( %1) | 计时器 | ioinput |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardspi_begin` | 硬件SPI 初始化 SCK MOSI MISO | 硬件SPI初始化 | SCK, MOSI, MISO |
| `hardspi_end` | 硬件SPI 禁止SPI总线 | 硬件SPI禁止SPI总线 |  |
| `hardspi_read_data` | 硬件SPI 读取1个字节数据 | 硬件SPI读取1个字节数据 | Number |
| `hardspi_setmode` | 硬件SPI设置通信模式 时钟极性   时钟相位 | 硬件SPI设置通信模式 | CPOL, CPHA |
| `hardspi_setspeed` | 硬件SPI 设置通信速率 | 硬件SPI设置通信速率 | speed |
| `hardspi_wr_data` | 硬件SPI 读写1个字节数据 | 硬件SPI读写1个字节数据 |  |
| `hardspi_write_data` | 硬件SPI 写1个字节数据 | 硬件SPI写1个字节数据 |  |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `khardiic_begin` | 硬件I2C SCL   SDA 初始化 波特率 | 硬件I2C初始化 | SCL, SDA, baud |
| `khardiic_read` | 硬件I2C 读取1个字节数据 | 硬件I2C读取1个字节数据 | last |
| `khardiic_restart` | 硬件I2C 地址为 发送重复起始信号 | 硬件I2C发送重复起始信号 |  |
| `khardiic_start` | 硬件I2C 地址为 发送起始信号 | 硬件I2C发送起始信号 |  |
| `khardiic_stop` | 硬件I2C 发送停止信号 | 硬件I2C发送停止信号 |  |
| `khardiic_write` | 硬件I2C 发送1个字节数据 | 硬件I2C发送1个字节数据 |  |
| `ksoftiic_begin` | 软件I2C SDA SCL 初始化 | 软件I2C初始化 |  |
| `ksoftiic_read` | 软件I2C SDA SCL 读取1个字节数据 | 软件I2C读取1个字节数据 | last |
| `ksoftiic_restart` | 软件I2C SDA SCL 地址为 发送重复起始信号 | 软件I2C发送重复起始信号 |  |
| `ksoftiic_start` | 软件I2C SDA SCL 地址为 发送起始信号 | 软件I2C发送起始信号 |  |
| `ksoftiic_stop` | 软件I2C SDA SCL 发送停止信号 | 软件I2C发送停止信号 |  |
| `ksoftiic_write` | 软件I2C SDA SCL 发送1个字节数据 | 软件I2C发送1个字节数据 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `lists_array2_setup` | [ ][ ] |  | area, TYPE, list_name |
| `lists_create_num` | [ ] |  | area, TYPE, VAR, SIZE |
| `lists_create_with` | [] |  | area, TYPE, VAR |
| `lists_create_with_item` |  |  |  |
| `lists_create_with_text` | [ ] { } |  | area, TYPE, VAR, SIZE, TEXT |
| `pin_attachinterrupt` | 中断 管脚# 模式 执行 | .中断管脚设置，触发模式设置，回调函数 | interrupt_type |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_duty` | PWM 引脚 调整占空比 | 单独调节占空比 | channel |
| `pwm_freq` | PWM 引脚 调整频率 占空比 | 单独调节 PWM 因为占空比和频率关联，所以调节过频率后，要同时设置占空比。 | channel |
| `pwm_init` | PWM初始化 引脚 频率 占空比 | 设置 PWM 引脚、频率、占空比 这里需要注意占空比如果设置为 50，前面的最大占空比值为 100，则 PWM 波的占空比 为 50%，如果前面的最大占空比值为 1000，则 PWM 波的占空比为 5% | channel |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_available` | 有数据可读吗？ | 串口有数据可读 获取串口上可读取的数据的字节数该数据是指已经到达并存储在接收缓存（共有64 字节）中，如果没有数据返回-1。available()继承自 Stream 实用类。 语法：SerialUSB.available() | serial_select |
| `serial_begin` | 波特率 | 初始化串口速率，注意：SerialUSB初始化时将暂停程序，连接成功后程序继续执行。 | serial_select |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_event` | 串口中断 执行 |  | serial_select |
| `serial_flush` | 清空缓存区数据 | flush 函数可让开发板在所有待发数据发送完毕前，保持等待状态。 注意：很多人误认为 flush 函数具有清除开发板接收缓存区的功能。事实上此函数是没有此 功能的。翻译名称为“清空缓存”，不是把缓存里的数据删除，而是等待缓存里的数据发送完毕。 本函数属于 Stream 类。该函数可被 Stream 类的子类所使用，如（Serial, WiFiClient, File 等）。 为了更好的理解 fl | serial_select |
| `serial_parseInt_Float` |  | read() 函数可用于从设备接收到数据中读取一个字节的数据。一般和 write 配套使用。 设备接收到数据时，返回值为接收到的数据流中的 1 个字符。 peek()函数可用于从设备接收到的数据中读取一个字节的数据。但是与read   函数不同的是，使用 peek()函数读取数据后，被读取的数据不会从数据流中 消除。这就导致每一次调用 peek 函数，只能读取数据流中的第一个字符。 然而每一次调用 | serial_select, STAT, Number |
| `serial_print` | 打印 | 串口打印 | String, serial_select |
| `serial_print_hex` | 打印16进制数/自动换行 | 串口打印 16 进制数(换行) | serial_select |
| `serial_println` | 打印（自动换行） | 和串口打印一样功能，多了换行。 | String, serial_select |
| `serial_readstr` | 读取字符串 | 串口读取字符串数据 SerialUSB.readString() | serial_select |
| `serial_readstr_until` | 读取字符串直到 | readStringUntil 函数可用于从设备接收到的数据中读取信息。读取到的数据信息将以字符串形式返回。该函数在满足以下任一条件后都会停止函数执行并返回。  – 读取到指定终止字符  – 达到设定时间（可使用 setTimeout 函数来设置）  当函数读取到终止字符后，会立即停止函数执行。此时函数所返回的字符串为”终止字符” 前的所有字符信息。 | serial_select |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `serial_setTimeout` | 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 | serial_select |
| `serial_softserial` | 初始化 RX# TX# |  | serial_select |
| `serial_write` | 原始输出 | 串口原始输出 | String, serial_select |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_begin` | 软件SPI SCK MOSI MISO 初始化 | 软件SPI初始化 |  |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_read_data` | 软件SPI SCK MOSI MISO 读取1个字节数据 | 软件SPI读取1个字节数据 | Number |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `softspi_write_data` | 软件SPI SCK MOSI MISO 写1个字节数据 | 软件SPI写1个字节数据 |  |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `text_join` |  |  | String |
| `tim_attachinterrupt` | 定时器 设置每隔 执行 | 定时器设置和回调函数 定时器 2，3，4 最大定时时间为 6553 毫秒。 使用本语句，初始化完成后，默认自动启动定时器。 | tim_select, UNIT |
| `tim_detachinterrupt` | TIM定时器 复位 |  | tim_select |
| `tim_disable` | 定时器 关闭 | 关闭定时器 | tim_select |
| `tim_duty_updata` | 定时器 更新定时时间 | 更新定时时间 | tim_select, UNIT |
| `tim_enable` | 定时器 启动 | 启动定时器 | tim_select |
| `tim_init` | 定时器初始化 定时信号 定时长度 | 定时器初始化 |  |
| `tim_set_arr` | 设置定时器 计数器自动重装值 | 设置定时器中断 | tim_select |
| `tim_set_psc` | 设置定时器 预分频器设置 | 设置定时器中断 | tim_select |
| `timer_values` |  |  | PIN, Number |
| `twen32_ReadPin` | 读取引脚 | 读取引脚电平 |  |
| `twen32_ReadPort` | 读取端口 | 读取端口 |  |
| `twen32_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `twen32_WritePin` | 设置引脚 电平 | 设置引脚电平 |  |
| `twen32_WritePort` | 设置端口 为 | 设置端口 |  |
| `uart_read` | 串口接收数据 |  | String |
| `uart_send` | 串口发送 |  |  |
| `variables_declare` | 声明 %1 为 %4 %2 并赋值为 %3 |  | VAR, ioinput, VALUE, area |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## CH32V103 RISC-V（ch32v103）— 159 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 分辨率 | ADC 初始化设置引脚，分辨率。 | resolution |
| `adc_read` | 读入ADC值 | 读ADC值 |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 初始化设置PWM最大占空比值 如果不设置默认为 100，占空比会根据这个值来计算的。 |  |
| `c51_ReadPort` | 读取端口 | 读取端口电平 |  |
| `c51_WritePort` | 设置端口 值为 | 设置端口写入 |  |
| `c51_delay` | 软件延时 设置系统频率为 MHz | 软件延时初始化 | MHz_select |
| `c51_get_interrupt` | 读 | 读中断标志 | interrupt_select1 |
| `c51_int_clear` | 清除外部中断 标志位 | 清除定时器溢出标志 | int_select |
| `c51_int_start` | 启动外部中断 | 启动外部中断 | int_select |
| `c51_int_stop` | 停止外部中断 | 停止外部中断 | int_select |
| `c51_interrupt` | 设置中断 | 设置所有中断 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 | 设置外部中断 | int_select, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 设置外部中断 | mode, NAME, cache |
| `c51_intinterrupt_priority` | 中断优先级配置 中断源 信号 抢占优先级 相应优先级 | 设置外部中断 | int_select |
| `c51_tim` | 定时器 初始化 系统频率 MHz 定时长度（微秒） | 定时器初始化 | tim_select, MHz_select |
| `c51_tim_clear` | 清除定时器 溢出标志 | 清除定时器溢出标志 | tim_select |
| `c51_tim_get` | 读定时器 溢出标志 | 读定时器溢出标志 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读TMOD/TCON值 | tmodtcon_select |
| `c51_tim_input_catch` | 输入捕获配置 PWM初始化 设置引脚 触发模式 | 初始化PWM | tim_select |
| `c51_tim_pwm_write` | 设置定时器 PWM初始化 设置引脚 频率 占空比 | 初始化PWM | tim_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器中断 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置TMOD/TCON值 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 定时器初始化 | tim_select |
| `c51_tim_stop` | 停止定时器 | 定时器初始化 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 | mode, NAME, cache |
| `c51_uart` | 串口初始化 系统频率 MHz 波特率 | UART初始化 | MHz_select, Content |
| `c51_uart_get_sconpconsbuf` | 读 | 读SCON/PCON/SBUF | sconpconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读TI/RI/REN | tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口中断函数 | NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 串口中断设置有效或无效 | state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | 设置SCON/PCON/SBUF值 | sconpconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 设置TI/RI/REN值 | tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `create_array2_with_text` | { } |  | area, TYPE, list_name, TEXT |
| `flash_erase_page` | 内部Flash擦除第 页 | FLASH 擦除指定页 |  |
| `flash_erasepageall` | 内部Flash全部擦除 | FLASH 全部擦除 |  |
| `flash_read` | 内部Flash读取 地址 | FLASH 读数据 支持多种数据格式的读取，注意地址范围，不要和 bootloader 冲突。 | type |
| `flash_read_buf` | 内部Flash读 从地址 长度 到 | 数据Flash按地址读各类型数据，共有空间32K | type, data |
| `flash_write` | 内部Flash写 地址 长度 从 | FLASH 写数据 支持多种数据格式的写入，注意地址范围，不要和 bootloader 冲突。 | type, data |
| `flash_write_one` | 内部Flash写 值 到地址 | 内部Flash按地址写各类型数据，可写空间32K | type |
| `gpio_config` | GPIO配置端口 模式 | 配置端口模式 | mode |
| `gpio_port_config` | GPIO配置引脚 模式 | 配置引脚模式 | mode |
| `haodabit_DELAY` | 延时 %1 %2 | 延时一段时间。 | ioinput, state |
| `haodabit_millis` | 计时器( %1) | 计时器 | ioinput |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardspi_begin` | 硬件SPI 初始化 SCK MOSI MISO | 硬件SPI初始化 | SCK, MOSI, MISO |
| `hardspi_end` | 硬件SPI 禁止SPI总线 | 硬件SPI禁止SPI总线 |  |
| `hardspi_read_data` | 硬件SPI 读取1个字节数据 | 硬件SPI读取1个字节数据 | Number |
| `hardspi_setmode` | 硬件SPI设置通信模式 时钟极性   时钟相位 | 硬件SPI设置通信模式 | CPOL, CPHA |
| `hardspi_setspeed` | 硬件SPI 设置通信速率 | 硬件SPI设置通信速率 | speed |
| `hardspi_wr_data` | 硬件SPI 读写1个字节数据 | 硬件SPI读写1个字节数据 |  |
| `hardspi_write_data` | 硬件SPI 写1个字节数据 | 硬件SPI写1个字节数据 |  |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `khardiic_begin` | 硬件I2C SCL   SDA 初始化 波特率 | 硬件I2C初始化 | SCL, SDA, baud |
| `khardiic_read` | 硬件I2C 读取1个字节数据 | 硬件I2C读取1个字节数据 | last |
| `khardiic_restart` | 硬件I2C 地址为 发送重复起始信号 | 硬件I2C发送重复起始信号 |  |
| `khardiic_start` | 硬件I2C 地址为 发送起始信号 | 硬件I2C发送起始信号 |  |
| `khardiic_stop` | 硬件I2C 发送停止信号 | 硬件I2C发送停止信号 |  |
| `khardiic_write` | 硬件I2C 发送1个字节数据 | 硬件I2C发送1个字节数据 |  |
| `ksoftiic_begin` | 软件I2C SDA SCL 初始化 | 软件I2C初始化 |  |
| `ksoftiic_read` | 软件I2C SDA SCL 读取1个字节数据 | 软件I2C读取1个字节数据 | last |
| `ksoftiic_restart` | 软件I2C SDA SCL 地址为 发送重复起始信号 | 软件I2C发送重复起始信号 |  |
| `ksoftiic_start` | 软件I2C SDA SCL 地址为 发送起始信号 | 软件I2C发送起始信号 |  |
| `ksoftiic_stop` | 软件I2C SDA SCL 发送停止信号 | 软件I2C发送停止信号 |  |
| `ksoftiic_write` | 软件I2C SDA SCL 发送1个字节数据 | 软件I2C发送1个字节数据 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `lists_array2_setup` | [ ][ ] |  | area, TYPE, list_name |
| `lists_create_num` | [ ] |  | area, TYPE, VAR, SIZE |
| `lists_create_with` | [] |  | area, TYPE, VAR |
| `lists_create_with_item` |  |  |  |
| `lists_create_with_text` | [ ] { } |  | area, TYPE, VAR, SIZE, TEXT |
| `pin_attachinterrupt` | 中断 管脚# 模式 执行 | .中断管脚设置，触发模式设置，回调函数 | interrupt_type |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_duty` | PWM 引脚 调整占空比 | 单独调节占空比 | channel |
| `pwm_freq` | PWM 引脚 调整频率 占空比 | 单独调节 PWM 因为占空比和频率关联，所以调节过频率后，要同时设置占空比。 | channel |
| `pwm_init` | PWM初始化 引脚 频率 占空比 | 设置 PWM 引脚、频率、占空比 这里需要注意占空比如果设置为 50，前面的最大占空比值为 100，则 PWM 波的占空比 为 50%，如果前面的最大占空比值为 1000，则 PWM 波的占空比为 5% | channel |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_available` | 有数据可读吗？ | 串口有数据可读 获取串口上可读取的数据的字节数该数据是指已经到达并存储在接收缓存（共有64 字节）中，如果没有数据返回-1。available()继承自 Stream 实用类。 语法：SerialUSB.available() | serial_select |
| `serial_begin` | 波特率 | 初始化串口速率，注意：SerialUSB初始化时将暂停程序，连接成功后程序继续执行。 | serial_select |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_event` | 串口中断 执行 |  | serial_select |
| `serial_flush` | 清空缓存区数据 | flush 函数可让开发板在所有待发数据发送完毕前，保持等待状态。 注意：很多人误认为 flush 函数具有清除开发板接收缓存区的功能。事实上此函数是没有此 功能的。翻译名称为“清空缓存”，不是把缓存里的数据删除，而是等待缓存里的数据发送完毕。 本函数属于 Stream 类。该函数可被 Stream 类的子类所使用，如（Serial, WiFiClient, File 等）。 为了更好的理解 fl | serial_select |
| `serial_parseInt_Float` |  | read() 函数可用于从设备接收到数据中读取一个字节的数据。一般和 write 配套使用。 设备接收到数据时，返回值为接收到的数据流中的 1 个字符。 peek()函数可用于从设备接收到的数据中读取一个字节的数据。但是与read   函数不同的是，使用 peek()函数读取数据后，被读取的数据不会从数据流中 消除。这就导致每一次调用 peek 函数，只能读取数据流中的第一个字符。 然而每一次调用 | serial_select, STAT, Number |
| `serial_print` | 打印 | 串口打印 | String, serial_select |
| `serial_print_hex` | 打印16进制数/自动换行 | 串口打印 16 进制数(换行) | serial_select |
| `serial_println` | 打印（自动换行） | 和串口打印一样功能，多了换行。 | String, serial_select |
| `serial_readstr` | 读取字符串 | 串口读取字符串数据 SerialUSB.readString() | serial_select |
| `serial_readstr_until` | 读取字符串直到 | readStringUntil 函数可用于从设备接收到的数据中读取信息。读取到的数据信息将以字符串形式返回。该函数在满足以下任一条件后都会停止函数执行并返回。  – 读取到指定终止字符  – 达到设定时间（可使用 setTimeout 函数来设置）  当函数读取到终止字符后，会立即停止函数执行。此时函数所返回的字符串为”终止字符” 前的所有字符信息。 | serial_select |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `serial_setTimeout` | 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 | serial_select |
| `serial_softserial` | 初始化 RX# TX# |  | serial_select |
| `serial_write` | 原始输出 | 串口原始输出 | String, serial_select |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_begin` | 软件SPI SCK MOSI MISO 初始化 | 软件SPI初始化 |  |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_read_data` | 软件SPI SCK MOSI MISO 读取1个字节数据 | 软件SPI读取1个字节数据 | Number |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `softspi_write_data` | 软件SPI SCK MOSI MISO 写1个字节数据 | 软件SPI写1个字节数据 |  |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `text_join` |  |  | String |
| `tim_attachinterrupt` | 定时器 设置每隔 执行 | 定时器设置和回调函数 定时器 2，3，4 最大定时时间为 6553 毫秒。 使用本语句，初始化完成后，默认自动启动定时器。 | tim_select, UNIT |
| `tim_detachinterrupt` | TIM定时器 复位 |  | tim_select |
| `tim_disable` | 定时器 关闭 | 关闭定时器 | tim_select |
| `tim_duty_updata` | 定时器 更新定时时间 | 更新定时时间 | tim_select, UNIT |
| `tim_enable` | 定时器 启动 | 启动定时器 | tim_select |
| `tim_init` | 定时器初始化 定时信号 定时长度 | 定时器初始化 |  |
| `tim_set_arr` | 设置定时器 计数器自动重装值 | 设置定时器中断 | tim_select |
| `tim_set_psc` | 设置定时器 预分频器设置 | 设置定时器中断 | tim_select |
| `timer_values` |  |  | PIN, Number |
| `twen32_ReadPin` | 读取引脚 | 读取引脚电平 |  |
| `twen32_ReadPort` | 读取端口 | 读取端口 |  |
| `twen32_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `twen32_WritePin` | 设置引脚 电平 | 设置引脚电平 |  |
| `twen32_WritePort` | 设置端口 为 | 设置端口 |  |
| `uart_read` | 串口接收数据 |  | String |
| `uart_send` | 串口发送 |  |  |
| `variables_declare` | 声明 %1 为 %4 %2 并赋值为 %3 |  | VAR, ioinput, VALUE, area |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## APM32F103 ARM（apm32f103）— 274 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_dma_buffer_value` | 读取ADC DMA数组 第 个采样值 | 读取16位DMA采样数组中的指定元素。索引必须小于启动DMA时设置的数组采样数量。 | data, Number |
| `adc_dma_callback` | 定义ADC DMA中断回调 函数 执行 | 定义ADC循环DMA中断回调函数。DMA每搬完半缓冲区触发一次半传输事件，搬完整个缓冲区再触发一次完成事件。函数体里可用【DMA事件是...吗】积木判断当前是半传输还是完成。回调函数内禁止串口打印等阻塞操作，只做轻量处理。 | INSTANCE |
| `adc_dma_event_is` | ADC DMA事件是 吗？ | 仅在ADC DMA中断回调函数内使用。半传输对应数组前半部分，完成对应后半部分，可用于分块处理采样数据。 | EVENT, Boolean |
| `adc_dma_remaining` | 读取 硬件通道 DMA本轮剩余采样数 | 读取本轮循环中DMA缓冲区还剩多少个16位采样位置。进入下一轮循环后会恢复为数组采样数量。 | INSTANCE, CHANNEL, Number |
| `adc_dma_running` | 读取 硬件通道 循环DMA是否正在采样 | 所选ADC实例的循环DMA已经成功启动且尚未停止时返回真。 | INSTANCE, CHANNEL, Boolean |
| `adc_dma_start` | 初始化并启动 循环DMA采样，硬件通道 采样周期 保存到16位数组 数组采样数量 | 完成ADC初始化并启动循环DMA采样。数组必须是uint16_t类型并一直有效；采样数量必须大于等于2且为偶数。ADC1使用DMA1_CH1，ADC3使用DMA2_CH5。 | INSTANCE, CHANNEL, sample, data |
| `adc_dma_stop` | 停止 循环DMA采样，硬件通道 | 停止所选ADC实例的循环DMA采样并释放对应DMA通道。同一ADC实例选择任意有效硬件通道都能停止该实例。 | INSTANCE, CHANNEL |
| `adc_dma_write_index` | 读取 硬件通道 DMA当前写入位置 | 读取DMA下一次将在采样数组中写入的位置，范围为0到数组采样数量减1。 | INSTANCE, CHANNEL, Number |
| `adc_init` | 初始化 硬件通道 采样周期 | 按 ADC 实例选择芯片硬件支持的引脚/通道并完成初始化；APM32F103 ADC 固定为 12 位 | INSTANCE, CHANNEL, sample |
| `adc_read` | 读取 硬件通道 | 读取指定 ADC 实例及其硬件有效通道的 12 位转换结果 | INSTANCE, CHANNEL, Number |
| `apm32_can_init` | 初始化 CAN 通信，波特率 工作模式 | 启动 CAN 总线通信。CAN 使用固定引脚 PA11(RX) 和 PA12(TX)，无需选择引脚；只需选择波特率和两台设备都一致的工作模式（一般用“正常”）。 | BAUD, MODE |
| `apm32_can_on_receive` | CAN 收到数据时 自动执行 | 只要 CAN 收到任意数据，就会立刻执行里面的程序。适合做实时接收：配合“最近收到的CAN帧编号/长度/第几个字节”使用。 |  |
| `apm32_can_receive` | CAN 接收 ID 的数据，存入数组 | 检查是否有指定 ID 的 CAN 数据到达，有则把收到的数据存入数组。一般放在循环里反复执行，用来接收对方发来的数据。 | DATA |
| `apm32_can_rx_data` | 最近收到的 CAN 数据第 个字节 | 读取最近一次收到的 CAN 数据中，第几个字节的值。第 1 个字节就是对方发来的第一个数据。 | Number |
| `apm32_can_rx_id` | 最近收到的 CAN 帧编号 | 读取最近一次收到的那一帧 CAN 数据的编号(ID)。 | Number |
| `apm32_can_rx_len` | 最近收到的 CAN 数据长度 | 读取最近一次收到的 CAN 数据有几个字节。 | Number |
| `apm32_can_send` | CAN 发送数据，ID 数据来自数组 长度 字节 | 发送一帧标准 CAN 数据。ID 范围 0~2047(0x7FF)；数据来自你准备好的字节数组，长度 1~8。两端设备需设置相同的波特率才能通信。 | DATA |
| `apm32_pwr_attach_pvd` | 电压越限或恢复时 执行 | 当电压越限或恢复时，执行一次内部程序。可在里面用“电压是否低于阈值”判断具体是哪种情况。 |  |
| `apm32_pwr_attach_wakeup` | 按下唤醒按键（PA0）时 执行 | 当按下唤醒按键时，执行一次内部程序。 |  |
| `apm32_pwr_clear_standby_flag` | 清除待机唤醒标志 | 清除待机唤醒标志。否则下次判断“是否由待机模式唤醒”会一直是真的。 |  |
| `apm32_pwr_clock_restore` | 恢复系统时钟(72MHz) | 把系统时钟重新配置为72MHz。从停止模式唤醒后，主时钟(HSE/PLL)已被关闭、时钟回到8MHz，必须调用它恢复72MHz，否则串口/定时器时序会乱。 |  |
| `apm32_pwr_enter_sleep` | 进入睡眠模式 | 让主板进入睡眠模式省电。任意中断（如按键、定时器）都能把它唤醒，唤醒后程序会继续往下运行。适合短时间待机。 |  |
| `apm32_pwr_enter_standby` | 进入待机模式 | 进入最省电的待机模式。唤醒后程序会从头重新启动（像刚上电一样），之前的数据会丢失。只能通过唤醒按键（PA0）或RTC闹钟唤醒。 |  |
| `apm32_pwr_enter_stop` | 进入停止模式 | 进入更省电的停止模式。只能通过唤醒按键（PA0）、RTC闹钟等唤醒。注意：唤醒后系统时钟会变成8MHz，需要重新设置成72MHz。 |  |
| `apm32_pwr_pvd_get` | 电压是否低于阈值 | 判断当前电压是否低于电压监测的阈值。返回真或假。 | Boolean |
| `apm32_pwr_pvd_init` | 开启电压监测，阈值设为 | 开启电源电压监测。当电压低于或恢复到所选阈值时，会触发“电压越限或恢复时”块里的程序。 | LEVEL |
| `apm32_pwr_wakeup_key_init` | 初始化唤醒按键（PA0） | 把PA0引脚设置为唤醒按键。睡眠/停止模式下，按下PA0即可唤醒主板。 |  |
| `apm32_pwr_was_in_standby` | 是否由待机模式唤醒 | 判断程序是不是刚从待机模式唤醒。常在开机时判断，配合“清除待机唤醒标志”使用。 | Boolean |
| `apm32_rtc_attach_alarm` | 闹钟到时 执行 | 当到达所设置的闹钟时间时，执行一次内部程序。 |  |
| `apm32_rtc_attach_second` | 每秒钟 自动执行 | 每过一秒自动执行一次内部程序。适合刷新时钟显示。 |  |
| `apm32_rtc_get_field` | 读取当前时间的 | 读取当前时间的某一个部分，例如选“时”会得到现在几点。星期返回值：0=周日，1~6=周一~周六；年返回四位年份，例如2025。 | FIELD, Number |
| `apm32_rtc_init` | 初始化实时时钟 | 启动实时时钟。驱动会自动优先使用外部32.768KHz晶振(LSE)，晶振不可用时会自动改用内部低速时钟(LSI)。首次上电时间会是默认值，需要再用“设置当前时间”校准一次。 |  |
| `apm32_rtc_is_time_reached` | 当前时间是否已达 年 月 日 时 分 秒 | 判断当前时间是否已经到达（或超过）指定时刻。返回“是/否”，常用来做定时任务、到点判断。 | Boolean |
| `apm32_rtc_read_backup` | 读取备份寄存器 的值 | 读取备份寄存器里保存的数值。备份寄存器在断电后仍能保留内容，适合保存开机次数、设置等需要掉电不丢的数据。寄存器编号0~41。 | Number |
| `apm32_rtc_set_alarm` | 设置闹钟为 年 月 日 时 分 秒 | 设置一次性的闹钟时间。到达该时间后，会触发“闹钟到时”块里的程序。 |  |
| `apm32_rtc_set_time` | 设置当前时间为 年 月 日 时 分 秒 | 把当前时间校准为指定值：年(1970~2105)、月(1~12)、日(1~31)、时(0~23)、分(0~59)、秒(0~59)。设置后时钟从该时刻开始走时。 |  |
| `apm32_rtc_write_backup` | 把 保存到备份寄存器 | 把一个数值保存到备份寄存器里，断电后不丢失。寄存器编号0~41，每个寄存器可保存0~65535。 |  |
| `apm32_sram_begin` | 初始化外部SRAM |  |  |
| `apm32_sram_end` | 关闭外部SRAM接口 |  |  |
| `apm32_sram_initialized` | 外部SRAM初始化成功 |  | Boolean |
| `apm32_sram_last_error` | 外部SRAM最后一次错误码 |  | Number |
| `apm32_sram_read` | 读取外部SRAM 地址 的 |  | WIDTH, Number |
| `apm32_sram_read_buffer` | 从外部SRAM批量读取 地址 保存到字节数组 字节数 |  | data |
| `apm32_sram_size` | 外部SRAM容量（字节） |  | Number |
| `apm32_sram_test` | 测试外部SRAM存储单元 地址 |  |  |
| `apm32_sram_write` | 向外部SRAM 地址 写入 值 |  | WIDTH |
| `apm32_sram_write_buffer` | 向外部SRAM批量写入 地址 数据来自字节数组 字节数 |  | data |
| `apm32_systick` | 系统滴答中断 | 控制SysTick系统滴答中断(1ms)。关闭：进入睡眠模式前用它，防止滴答中断把芯片空转唤醒，保证只有按唤醒按键才醒；开启：睡眠唤醒后必须恢复它，否则delay()和millis()计时会失灵。 | STATE |
| `apm32_wdg_iwdg_feed` | 喂狗（重置独立看门狗计时） | 在程序正常循环里定期调用“喂狗”，告诉看门狗“程序还活着”。如果程序卡死没喂狗，到设定的超时时间单片机就会自动重启。 |  |
| `apm32_wdg_iwdg_start` | 启动独立看门狗，若 毫秒内没喂狗会自动重启 | 看门狗像一个“自动重启闹钟”。启动后，如果程序在设定时间内没有“喂狗”，单片机就会自动重启，防止程序卡死。超时范围1~26214毫秒（约26秒）。 |  |
| `apm32_wdg_wwdg_attach` | 窗口看门狗即将超时 执行 | 当窗口看门狗快要超时时，先执行一次这里面的程序，让你有机会紧急“喂狗”或做安全处理（比如保存数据）。如果这里不喂狗，程序紧接着就会重启。 |  |
| `apm32_wdg_wwdg_feed` | 喂狗（重置窗口看门狗计时） | 定期“喂狗”告诉窗口看门狗程序正常。注意：喂得太早或太晚都会导致重启。 |  |
| `apm32_wdg_wwdg_start` | 启动窗口看门狗 最早可喂（毫秒） 最晚必须喂（毫秒） | 窗口看门狗：喂狗只能在一个「时间段」内进行，早于最早或晚于最晚，芯片都会复位重启。 就像赶高铁：太早还没开始检票、太晚已停止检票，只有在这段时间内进站才安全。 · 最早可喂：窗口起点（毫秒）。早于它喂狗 → 立即复位 · 最晚必须喂：窗口终点（毫秒）。晚于它还没喂 → 复位 · 最早填 0 = 任意时刻都能喂（最宽松，旧行为）。超时范围 1~58ms。 · 日常用法：每隔 [最晚] 毫秒喂一次狗。 |  |
| `baud` |  |  | baud, Number |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 初始化设置PWM最大占空比值 如果不设置默认为 100，占空比会根据这个值来计算的。 |  |
| `c51_ReadPort` | 读取端口 | 读取端口电平 |  |
| `c51_WritePort` | 设置端口 值为 | 设置端口写入 |  |
| `c51_delay` | 软件延时 设置系统频率为 MHz | 软件延时初始化 | MHz_select |
| `c51_get_interrupt` | 读 | 读中断标志 | interrupt_select1 |
| `c51_int_clear` | 清除外部中断 标志位 | 清除定时器溢出标志 | int_select |
| `c51_int_start` | 启动外部中断 | 启动外部中断 | int_select |
| `c51_int_stop` | 停止外部中断 | 停止外部中断 | int_select |
| `c51_interrupt` | 设置中断 | 设置所有中断 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 | 设置外部中断 | int_select, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 设置外部中断 | mode, NAME, cache |
| `c51_intinterrupt_priority` | 中断优先级配置 中断源 信号 抢占优先级 相应优先级 | 设置外部中断 | int_select |
| `c51_tim` | 定时器 初始化 系统频率 MHz 定时长度（微秒） | 定时器初始化 | tim_select, MHz_select |
| `c51_tim_clear` | 清除定时器 溢出标志 | 清除定时器溢出标志 | tim_select |
| `c51_tim_get` | 读定时器 溢出标志 | 读定时器溢出标志 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读TMOD/TCON值 | tmodtcon_select |
| `c51_tim_input_catch` | 输入捕获配置 PWM初始化 设置引脚 触发模式 | 初始化PWM | tim_select |
| `c51_tim_pwm_write` | 设置定时器 PWM初始化 设置引脚 频率 占空比 | 初始化PWM | tim_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器中断 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置TMOD/TCON值 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 定时器初始化 | tim_select |
| `c51_tim_stop` | 停止定时器 | 定时器初始化 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 | mode, NAME, cache |
| `c51_uart` | 串口初始化 系统频率 MHz 波特率 | UART初始化 | MHz_select, Content |
| `c51_uart_get_sconpconsbuf` | 读 | 读SCON/PCON/SBUF | sconpconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读TI/RI/REN | tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口中断函数 | NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 串口中断设置有效或无效 | state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | 设置SCON/PCON/SBUF值 | sconpconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 设置TI/RI/REN值 | tiriren_select |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `create_array2_with_text` | { } |  | area, TYPE, list_name, TEXT |
| `dac_deinit` | DAC 关闭通道 | 关闭指定 DAC 通道；两个通道均关闭后同时关闭 DAC 外设时钟 | CHANNEL |
| `dac_dma_index` | DAC DMA当前输出位置 | 读取DMA下一次将从波形数组取出的元素位置，范围为0到数组元素数减1。 | CHANNEL, Number |
| `dac_dma_remaining` | DAC DMA本轮剩余输出点数 | 读取本轮还没有送入DAC的数据点数量。连续输出进入下一轮时会恢复为数组元素数。 | CHANNEL, Number |
| `dac_dma_running` | DAC DMA波形正在输出 | 所选DAC通道的DMA波形输出仍在运行时返回真。单次输出结束或主动停止后返回假。 | CHANNEL, Boolean |
| `dac_dma_start` | 启动DAC DMA波形输出 数据来自16位数组 数组元素数 每秒输出点数 | 按固定速度把16位数组中的12位DAC码连续输出。PA4/CH1使用TMR6和DMA2_CH3；PA5/CH2使用TMR7和DMA2_CH4。数组在停止或输出完成前必须一直有效。 | CHANNEL, data, CIRCULAR |
| `dac_dma_stop` | 停止DAC DMA波形输出 |  | CHANNEL |
| `dac_init` | DAC 初始化 | 初始化 APM32F103xE 的硬件 DAC 通道；PA4 对应 CH1，PA5 对应 CH2 | CHANNEL |
| `dac_read` | 读取 DAC 输出值 | 读取指定 DAC 通道输出寄存器的当前 12 位值（不是 ADC 采样，也不会设置新的输出值） | CHANNEL, Number |
| `dac_write` | DAC 写入 输出值（0~4095） | 向指定 DAC 通道写入 12 位输出值；0 接近 0V，4095 接近 VDDA | CHANNEL |
| `dac_write_millivolts` | DAC 按毫伏输出 目标电压（mV） VDDA（mV） | 根据给定 VDDA 将目标毫伏值换算为 12 位 DAC 输出码；目标值不能超过 VDDA | CHANNEL |
| `encoder_info` | 读取编码器 | 读取编码器当前位置或计数方向。方向返回0表示正向，1表示反向。 | ROUTE, INFO, Number |
| `encoder_init` | 初始化编码器 最大计数值 | 使用所选A相/B相引脚组合初始化硬件正交编码器，默认采用常用的4倍频计数模式。 | ROUTE |
| `encoder_pulse_clear` | 清零脉冲计数 | 将所选外部脉冲计数器的当前计数值清零，不停止计数。 | ROUTE |
| `encoder_pulse_init` | 初始化外部脉冲计数 最大计数值 | 使用所选定时器输入通道统计外部脉冲边沿；达到最大计数值后从0重新计数。 | ROUTE, EDGE |
| `encoder_pulse_read` | 读取脉冲计数 | 读取所选外部脉冲计数通道当前累计的脉冲数。 | ROUTE, Number |
| `encoder_write` | 设置编码器 位置为 | 设置所选编码器的当前位置，数值不要超过初始化时填写的最大计数值。 | ROUTE |
| `flash_erase_page` | 内部Flash擦除 地址 | FLASH 擦除指定地址 |  |
| `flash_erase_page_status` | 内部Flash擦除(返回状态) 地址 |  |  |
| `flash_erasepageall` | 内部Flash全部擦除 | FLASH 全部擦除 |  |
| `flash_read` | 内部Flash读取 地址 | FLASH 读数据 支持多种数据格式的读取，注意地址范围，不要和 bootloader 冲突。 | type |
| `flash_read_buf` | 内部Flash读 从地址 长度 到 | 数据Flash按地址读各类型数据，共有空间32K | type, data |
| `flash_write` | 内部Flash写 地址 长度 从 | FLASH 写数据 支持多种数据格式的写入，注意地址范围，不要和 bootloader 冲突。 | type, data |
| `flash_write_one` | 内部Flash写 值 到地址 | 数据Flash按地址写各类型数据，可写空间32K | type |
| `gpio_config` | GPIO配置端口 模式 | 配置端口模式 | mode |
| `gpio_funmode` | 引脚重映射 引脚功能 |  | FUNCTION, fun |
| `gpio_port_config` | GPIO配置端口 引脚 模式 | 配置引脚模式 | mode |
| `gpio_remap` | 引脚重映射 引脚功能 %1 %2 |  | int, state |
| `haodabit_DELAY` | 延时 %1 %2 | 延时一段时间。 | ioinput, state |
| `haodabit_millis` | 计时器( %1) | 计时器 | ioinput |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardspi_begin` | 硬件 初始化 | 硬件SPI初始化 | SPIX |
| `hardspi_dma_active` | 硬件 DMA正在传输 | 返回当前SPI DMA是否仍在传输。 | SPIX, Boolean |
| `hardspi_dma_index` | 硬件 DMA已传输字节数 | 读取当前SPI DMA已经完成的字节数。 | SPIX, Number |
| `hardspi_dma_read` | 硬件 DMA接收，保存到字节数组 接收字节数 | 使用下拉框选中的硬件SPI，通过发送填充值产生时钟并用DMA接收；请先初始化同一个SPI型号。接收期间数组必须一直有效。 | SPIX, data, circular |
| `hardspi_dma_remaining` | 硬件 DMA剩余字节数 | 读取当前SPI DMA尚未完成的字节数。 | SPIX, Number |
| `hardspi_dma_result` | 硬件 DMA最后结果码 | 读取最近一次SPI DMA启动或传输结果；0表示成功，负数表示参数、端口或DMA资源错误。 | SPIX, Number |
| `hardspi_dma_status` | 读取硬件SPI DMA | 从列表选择要读取的SPI DMA状态。正在传输返回真或假，其余项目返回数值。 | SPIX, item |
| `hardspi_dma_stop` | 停止硬件SPI DMA传输 | 停止当前SPI DMA传输并释放SPI占用的DMA通道。 | SPIX |
| `hardspi_dma_transfer` | 硬件 DMA全双工，发送数组 接收数组 传输字节数 | 同时启动SPI发送和接收DMA。两个数组在传输结束或停止DMA前必须保持有效，长度不能小于传输字节数。 | SPIX, tx_data, rx_data, circular |
| `hardspi_dma_write` | 硬件 DMA发送，数据来自字节数组 发送字节数 | 使用下拉框选中的硬件SPI启动DMA发送；请先初始化同一个SPI型号。发送期间数组必须一直有效；循环模式需调用对应型号的“停止SPI DMA”结束。SPI1使用DMA1 CH2/CH3，SPI2使用DMA1 CH4/CH5，SPI3使用DMA2 CH1/CH2。 | SPIX, data, circular |
| `hardspi_end` | 硬件 禁止SPI总线 | 硬件SPI禁止SPI总线 | SPIX |
| `hardspi_read_data` | 硬件 读取1个字节数据 | 硬件SPI读取1个字节数据 | SPIX, Number |
| `hardspi_setmode` | 硬件 设置通信模式 时钟极性   时钟相位 | 硬件SPI设置通信模式 | SPIX, CPOL, CPHA |
| `hardspi_setspeed` | 硬件 设置通信速率 | 硬件SPI设置通信速率 | SPIX, speed |
| `hardspi_wr_data` | 硬件 读写1个字节数据 | 硬件SPI读写1个字节数据 | SPIX |
| `hardspi_write_data` | 硬件 写1个字节数据 | 硬件SPI写1个字节数据 | SPIX |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `khardiic_begin` | 硬件 初始化 | 硬件I2C初始化 | ADCX |
| `khardiic_dma_active` | 硬件 DMA正在传输 | 返回当前I2C DMA是否仍在传输。 | I2CX, Boolean |
| `khardiic_dma_index` | 硬件 DMA已传输字节数 | 读取当前I2C DMA已经完成的字节数。 | I2CX, Number |
| `khardiic_dma_read` | 硬件 I2C DMA读取，8位设备地址 保存到字节数组 读取字节数 | 使用下拉框选中的硬件I2C启动DMA读取；请先初始化同一个I2C型号。地址为8位格式；当前DMA读取一次至少读取2字节，读取期间数组必须一直有效。 | I2CX, data, send_stop |
| `khardiic_dma_receiving` | 硬件 DMA当前正在读取 | DMA忙时返回当前方向：真表示读取，假表示写入。 | I2CX, Boolean |
| `khardiic_dma_remaining` | 硬件 DMA剩余字节数 | 读取当前I2C DMA尚未完成的字节数。 | I2CX, Number |
| `khardiic_dma_result` | 硬件 DMA最后结果码 | 读取最近一次I2C DMA结果；0表示成功，负数表示参数、端口、总线或DMA资源错误。 | I2CX, Number |
| `khardiic_dma_status` | 读取硬件I2C DMA | 从列表选择要读取的I2C DMA状态。正在传输和正在读取返回真或假，其余项目返回数值。 | I2CX, item |
| `khardiic_dma_stop` | 停止硬件I2C DMA传输 | 停止当前I2C DMA传输并释放DMA通道。 | I2CX |
| `khardiic_dma_write` | 硬件 I2C DMA写入，8位设备地址 数据来自字节数组 写入字节数 | 使用下拉框选中的硬件I2C启动DMA写入；请先初始化同一个I2C型号。地址使用本驱动现有的8位格式，例如7位地址0x3C填写0x78。传输期间数组必须一直有效。 | I2CX, data, send_stop |
| `khardiic_read` | 硬件 读取1个字节数据 | 硬件I2C读取1个字节数据 | I2CX, last |
| `khardiic_restart` | 硬件 地址为 发送重复起始信号 | 硬件I2C发送重复起始信号 | I2CX |
| `khardiic_start` | 硬件 地址为 发送起始信号 | 硬件I2C发送起始信号 | I2CX |
| `khardiic_stop` | 硬件 发送停止信号 | 硬件I2C发送停止信号 | I2CX |
| `khardiic_write` | 硬件 发送1个字节数据 | 硬件I2C发送1个字节数据 | I2CX |
| `ksoftiic_begin` | 软件I2C SDA   SCL   初始化 | 软件I2C初始化 |  |
| `ksoftiic_read` | 软件I2C SDA   SCL   读取1个字节数据 | 软件I2C读取1个字节数据 | last |
| `ksoftiic_restart` | 软件I2C SDA   SCL   地址为 发送重复起始信号 | 软件I2C发送重复起始信号 |  |
| `ksoftiic_start` | 软件I2C SDA   SCL   地址为 发送起始信号 | 软件I2C发送起始信号 |  |
| `ksoftiic_stop` | 软件I2C SDA   SCL   发送停止信号 | 软件I2C发送停止信号 |  |
| `ksoftiic_write` | 软件I2C SDA   SCL   发送1个字节数据 | 软件I2C发送1个字节数据 |  |
| `lists_array2_setup` | [ ][ ] |  | area, TYPE, list_name |
| `lists_create_num` | [ ] |  | area, TYPE, VAR, SIZE |
| `lists_create_with` | [] |  | area, TYPE, VAR |
| `lists_create_with_item` |  |  |  |
| `lists_create_with_text` | [ ] { } |  | area, TYPE, VAR, SIZE, TEXT |
| `pin_attachinterrupt` | 模式 执行 | 将端口和引脚号组合为中断管脚，例如 PA + 1 生成 PA1；同一 EXTI 引脚号一次只能映射一个端口。 | interrupt_type |
| `pins_number` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_capture_available` | PWM捕获有新数据 通道 | 检查指定通道是否捕获到一组新的完整PWM周期数据；读取PWM捕获周期后清除新数据状态 | channel, Boolean |
| `pwm_capture_duty` | 读取PWM捕获占空比 通道 | 读取最近一次PWM输入捕获的占空比；范围0~PWM_DUTY_MAX，默认0~1000 | channel, Number |
| `pwm_capture_frequency` | 读取PWM捕获频率(Hz) 通道 | 读取最近一次PWM输入捕获计算出的频率，单位Hz | channel, Number |
| `pwm_capture_init` | 周期基准 | 初始化PWM输入捕获；仅支持CH1/CH2，并同时占用同一定时器的CH1和CH2 | EDGE |
| `pwm_capture_read` | 读取PWM捕获周期 通道 | 读取最新完整周期的计数值；默认计数频率下单位为微秒 | channel, Number |
| `pwm_capture_value` | 读取PWM捕获 通道 | 选择读取PWM捕获的新数据状态、周期、频率或占空比；读取周期会清除新数据状态 | VALUE_TYPE, channel |
| `pwm_compare_clear_flag` | 清除PWM输出比较标志 通道 | 清除所选PWM通道的输出比较匹配标志 | channel |
| `pwm_compare_set` | PWM设置输出比较值 通道 比较值(CCR) | 直接设置所选PWM通道的CCR原始比较值；比较值必须在0到ARR+1之间，ARR+1表示100%占空比 | channel |
| `pwm_compare_value` | 读取PWM输出比较 通道 | 读取CCR原始比较值，或者检查定时器是否产生了比较匹配标志 | VALUE_TYPE, channel |
| `pwm_complementary_duty` | 设置互补PWM 占空比为(‰) | 调整所选互补PWM通道的占空比，范围0~1000‰；主输出与互补输出会同步更新。 | OUTPUT |
| `pwm_complementary_init` | 初始化互补PWM 输出引脚组 频率(Hz) 占空比(‰) 死区时间(ns) | 初始化一对主输出和互补输出。占空比范围0~1000‰；死区时间使用纳秒，驱动会按照当前定时器时钟换算为最接近的硬件DTG值。 | OUTPUT |
| `pwm_complementary_protection` | 配置互补PWM保护 死区时间(ns) | 死区和刹车保护作用于所选引脚组所属的整个TIM1或TIM8，而不只是单个通道。TIM1刹车输入为PB12，TIM8刹车输入为PA6。 | OUTPUT, BREAK_ENABLE, BREAK_POLARITY, AUTO_OUTPUT |
| `pwm_dma_convert` | 转换PWM占空比数组 保存到比较值数组 通道 元素数 | 把0~1000范围的PWM占空比数组转换为DMA可直接写入CCR的16位比较值数组。两个数组都必须至少包含指定数量的元素，请先初始化所选PWM通道。 | DUTY_BUFFER, COMPARE_BUFFER, channel |
| `pwm_dma_start` | 启动PWM DMA 通道 比较值来自16位数组 元素数 触发方式 | 启动PWM比较值序列DMA。推荐使用周期更新，所有PWM通道都可使用且每周期更新一次；比较匹配方式只支持具有独立CHx DMA请求的通道。数组在输出完成或停止DMA前必须一直有效。 | channel, COMPARE_BUFFER, TRIGGER, CIRCULAR |
| `pwm_dma_stop` | 停止PWM DMA 通道 | 停止所选PWM通道的DMA序列传输并释放对应DMA通道。PWM定时器和当前输出比较值保持不变。 | channel |
| `pwm_dma_value` | 读取PWM DMA 通道 | 从列表选择要读取的PWM DMA状态。运行状态返回真或假；其余项目返回数值，最后结果码为0表示成功，负数表示参数、映射、资源占用或传输错误。 | VALUE_TYPE, channel |
| `pwm_duty` | 占空比 | 调整所选物理引脚对应 PWM 通道的占空比；该通道应先完成初始化。 |  |
| `pwm_freq` | PWM调整频率 通道 频率(Hz) 占空比 | 直接选择已初始化的 PWM 通道并调整频率；频率变化后同时重新设置占空比。 | channel |
| `pwm_init` | 频率(Hz) 占空比 | 按 APM32F103 硬件映射选择 PWM 输出引脚和定时器通道；默认 PWM_DUTY_MAX 为 1000。 |  |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_available` | 有数据可读吗？ | 判断所选硬件串口是否有接收数据，例如 Serial1.available() | serial_select |
| `serial_begin` | 波特率 | 初始化所选硬件串口（Serial1～Serial5）的波特率 | serial_select |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_dma_rx_active` | 循环DMA接收已经启动 | 串口循环DMA接收已经成功启动且尚未停止时返回真。 | serial_select, Boolean |
| `serial_dma_rx_remaining` | DMA接收本轮剩余字节数 | 读取本轮循环中DMA缓冲区还剩多少字节写满。循环重新开始时数值会恢复为缓冲区长度。 | serial_select, Number |
| `serial_dma_rx_write_index` | DMA接收当前写入位置 | 读取DMA下一次将在接收数组中写入的位置，范围为0到缓冲区长度减1。 | serial_select, Number |
| `serial_dma_start_rx` | 启动循环DMA接收 保存到字节数组 缓冲区字节数 | 启动串口循环DMA接收。数组必须一直有效；缓冲区长度必须大于等于2且为偶数。DMA会写满后从数组开头继续写入。 | serial_select, data |
| `serial_dma_stop_rx` | 停止循环DMA接收 | 停止串口DMA接收，并恢复普通串口中断接收方式。 | serial_select |
| `serial_dma_stop_tx` | 停止DMA发送 | 立即停止当前串口DMA发送。尚未发出的字节将被丢弃。 | serial_select |
| `serial_dma_tx_busy` | DMA发送正在进行 | DMA仍在搬运数据或串口最后一个字节尚未发送完成时返回真。 | serial_select, Boolean |
| `serial_dma_tx_remaining` | DMA发送剩余字节数 | 读取DMA尚未搬运到串口的数据字节数。发送未启动或已经完成时返回0。 | serial_select, Number |
| `serial_dma_wait_tx` | 等待DMA发送完成 超时(毫秒) | 等待DMA数据全部发送出串口。超过指定时间后会停止等待，并终止仍在进行的DMA发送。 | serial_select |
| `serial_dma_write` | DMA发送 数据来自字节数组 发送字节数 | 启动串口DMA发送。发送完成前，字节数组必须一直有效且不能被修改；DMA忙时本次发送不会启动。 | serial_select, data |
| `serial_event` | 串口中断 执行 |  | serial_select |
| `serial_flush` | 清空缓存区数据 | flush 函数可让开发板在所有待发数据发送完毕前，保持等待状态。 注意：很多人误认为 flush 函数具有清除开发板接收缓存区的功能。事实上此函数是没有此 功能的。翻译名称为“清空缓存”，不是把缓存里的数据删除，而是等待缓存里的数据发送完毕。 本函数属于 Stream 类。该函数可被 Stream 类的子类所使用，如（Serial, WiFiClient, File 等）。 为了更好的理解 fl | serial_select |
| `serial_parseInt_Float` |  | read() 函数可用于从设备接收到数据中读取一个字节的数据。一般和 write 配套使用。 设备接收到数据时，返回值为接收到的数据流中的 1 个字符。 peek()函数可用于从设备接收到的数据中读取一个字节的数据。但是与read   函数不同的是，使用 peek()函数读取数据后，被读取的数据不会从数据流中 消除。这就导致每一次调用 peek 函数，只能读取数据流中的第一个字符。 然而每一次调用 | serial_select, STAT, Number |
| `serial_print` | 打印 | 串口打印 | String, serial_select |
| `serial_print_hex` | 打印16进制数/自动换行 | 串口打印 16 进制数(换行) | serial_select |
| `serial_println` | 打印（自动换行） | 和串口打印一样功能，多了换行。 | String, serial_select |
| `serial_readstr` | 读取字符串 | 从所选硬件串口读取字符串，例如 Serial1.readString() | serial_select |
| `serial_readstr_until` | 读取字符串直到 | readStringUntil 函数可用于从设备接收到的数据中读取信息。读取到的数据信息将以字符串形式返回。该函数在满足以下任一条件后都会停止函数执行并返回。  – 读取到指定终止字符  – 达到设定时间（可使用 setTimeout 函数来设置）  当函数读取到终止字符后，会立即停止函数执行。此时函数所返回的字符串为”终止字符” 前的所有字符信息。 | serial_select |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `serial_setTimeout` | 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 | serial_select |
| `serial_softserial` | 初始化 RX# TX# |  | serial_select |
| `serial_write` | 原始输出 | 串口原始输出 | String, serial_select |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_begin` | 软件SPI SCK   MOSI   MISO   初始化 | 软件SPI初始化 |  |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_read_data` | 软件SPI SCK   MOSI   MISO   读取1个字节数据 | 软件SPI读取1个字节数据 | Number |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `softspi_write_data` | 软件SPI SCK   MOSI   MISO   写1个字节数据 | 软件SPI写1个字节数据 |  |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `text_join` |  |  | String |
| `tim_advanced_config` | 配置高级定时器 死区值(0~255) | 仅TIM1/TIM8支持。配置互补输出死区、刹车输入有效电平和自动输出恢复；死区值是DTG寄存器原始值。 | tim_select, BREAK_ENABLE, BREAK_POLARITY, AUTO_OUTPUT |
| `tim_attachinterrupt` | 定时器周期中断 设置每隔 执行 | 配置 TIM1～TIM8 周期中断和回调函数；初始化完成后自动启动定时器。 | tim_select, UNIT |
| `tim_basic_interrupt` | 基础定时器 周期中断 每隔 执行 | 使用不带输入输出通道的TIM6或TIM7产生周期更新中断，适合系统节拍、状态机和定时任务。 | tim_select, UNIT |
| `tim_complementary_pwm_init` | 初始化高级定时器 互补PWM 频率(Hz) 占空比(0~1000) 死区值(0~255) | 仅TIM1/TIM8支持互补PWM。TIM1默认使用PA8~PA10与PB13~PB15；TIM8默认使用PC6~PC8与PA7/PB0/PB1。 | tim_select, CHANNEL |
| `tim_counter_clear` | 清零定时器 当前计数值 | 将所选定时器的CNT计数寄存器清零，不改变周期和运行状态。 | tim_select |
| `tim_counter_info` | 读取定时器 | 读取所选定时器的运行状态。TIM6/TIM7只支持向上计数，因此方向固定返回假；ARR实际周期计数次数为ARR+1，实际分频系数为PSC+1。启用更新中断后ISR会自动清除溢出标志，此时请使用中断回调而不是轮询该标志。 | tim_select, INFO |
| `tim_counter_write` | 设置定时器 当前计数值为 | 直接设置所选定时器的CNT计数寄存器；数值不要超过当前ARR。 | tim_select |
| `tim_detachinterrupt` | 定时器 解除中断并复位 | 停止定时器、解除中断回调并关闭该定时器时钟。 | tim_select |
| `tim_disable` | 定时器 关闭 | 关闭定时器 | tim_select |
| `tim_duty_updata` | 定时器 更新定时时间 | 按所选单位更新定时器周期，底层统一使用微秒。 | tim_select, UNIT |
| `tim_enable` | 定时器 启动 | 启动定时器 | tim_select |
| `tim_encoder_info` | 读取通用定时器 编码器 | 读取编码器位置或方向。方向返回0表示正向计数，1表示反向计数。 | tim_select, INFO, Number |
| `tim_encoder_init` | 初始化通用定时器 增量编码器 计数最大值 | 编码器占用所选通用定时器的CH1和CH2。默认引脚：TIM2 PA0/PA1，TIM3 PA6/PA7，TIM4 PB6/PB7，TIM5 PA0/PA1。 | tim_select, EDGE |
| `tim_encoder_write` | 设置通用定时器 编码器位置为 | 修改编码器当前位置，数值不要超过初始化时设置的最大值。 | tim_select |
| `tim_external_counter_init` | 初始化通用定时器 外部脉冲计数 计数最大值 | 使用通用定时器TI1或TI2输入统计外部脉冲。默认引脚：TIM2 PA0/PA1，TIM3 PA6/PA7，TIM4 PB6/PB7，TIM5 PA0/PA1。 | tim_select, CHANNEL, EDGE |
| `tim_init` | 定时器初始化 定时信号 定时长度 | 定时器初始化 |  |
| `tim_overflow_clear` | 清除定时器 溢出/更新标志 | 清除所选定时器的UIF标志。软件更新事件也可能设置该标志，因此它不一定只代表自然溢出。 | tim_select |
| `tim_set_arr` | 设置定时器 计数器自动重装值 | 设置定时器中断 | tim_select |
| `tim_set_psc` | 设置定时器 预分频器设置 | 设置定时器中断 | tim_select |
| `twen32_ReadPin` | 读取引脚 端口 引脚 | 读取引脚电平 |  |
| `twen32_ReadPort` | 读取端口 | 读取端口 |  |
| `twen32_TogglePin` | GPIO反转端口电平 端口 引脚 | 反转端口电平 |  |
| `twen32_WritePin` | 设置引脚 端口 引脚 电平 | 设置引脚电平 |  |
| `twen32_WritePort` | 设置端口 为 | 设置端口 |  |
| `uart_read` | 串口接收数据 |  | String |
| `uart_send` | 串口发送 |  |  |
| `variables_declare` | 声明 %1 为 %4 %2 并赋值为 %3 |  | VAR, ioinput, VALUE, area |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## APM32F407 ARM（apm32f407）— 162 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC 初始化 硬件通道 采样周期 | 按 ADC 实例选择芯片硬件支持的引脚/通道并完成初始化；APM32F407 ADC 固定为 12 位 | INSTANCE, CHANNEL, sample |
| `adc_read` | 读取 ADC 硬件通道 | 读取指定 ADC 实例及其硬件有效通道的 12 位转换结果 | INSTANCE, CHANNEL, Number |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 初始化设置PWM最大占空比值 如果不设置默认为 100，占空比会根据这个值来计算的。 |  |
| `c51_ReadPort` | 读取端口 | 读取端口电平 |  |
| `c51_WritePort` | 设置端口 值为 | 设置端口写入 |  |
| `c51_delay` | 软件延时 设置系统频率为 MHz | 软件延时初始化 | MHz_select |
| `c51_get_interrupt` | 读 | 读中断标志 | interrupt_select1 |
| `c51_int_clear` | 清除外部中断 标志位 | 清除定时器溢出标志 | int_select |
| `c51_int_start` | 启动外部中断 | 启动外部中断 | int_select |
| `c51_int_stop` | 停止外部中断 | 停止外部中断 | int_select |
| `c51_interrupt` | 设置中断 | 设置所有中断 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 | 设置外部中断 | int_select, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 设置外部中断 | mode, NAME, cache |
| `c51_intinterrupt_priority` | 中断优先级配置 中断源 信号 抢占优先级 相应优先级 | 设置外部中断 | int_select |
| `c51_tim` | 定时器 初始化 系统频率 MHz 定时长度（微秒） | 定时器初始化 | tim_select, MHz_select |
| `c51_tim_clear` | 清除定时器 溢出标志 | 清除定时器溢出标志 | tim_select |
| `c51_tim_get` | 读定时器 溢出标志 | 读定时器溢出标志 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读TMOD/TCON值 | tmodtcon_select |
| `c51_tim_input_catch` | 输入捕获配置 PWM初始化 设置引脚 触发模式 | 初始化PWM | tim_select |
| `c51_tim_pwm_write` | 设置定时器 PWM初始化 设置引脚 频率 占空比 | 初始化PWM | tim_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器中断 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置TMOD/TCON值 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 定时器初始化 | tim_select |
| `c51_tim_stop` | 停止定时器 | 定时器初始化 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 | mode, NAME, cache |
| `c51_uart` | 串口初始化 系统频率 MHz 波特率 | UART初始化 | MHz_select, Content |
| `c51_uart_get_sconpconsbuf` | 读 | 读SCON/PCON/SBUF | sconpconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读TI/RI/REN | tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口中断函数 | NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 串口中断设置有效或无效 | state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | 设置SCON/PCON/SBUF值 | sconpconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 设置TI/RI/REN值 | tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `create_array2_with_text` | { } |  | area, TYPE, list_name, TEXT |
| `flash_erase_page` | 内部Flash擦除 地址 | FLASH 擦除指定地址 |  |
| `flash_erasepageall` | 内部Flash全部擦除 | FLASH 全部擦除 |  |
| `flash_read` | 内部Flash读取 地址 | FLASH 读数据 支持多种数据格式的读取，注意地址范围，不要和 bootloader 冲突。 | type |
| `flash_read_buf` | 内部Flash读 从地址 长度 到 | 数据Flash按地址读各类型数据，共有空间32K | type, data |
| `flash_write` | 内部Flash写 地址 长度 从 | FLASH 写数据 支持多种数据格式的写入，注意地址范围，不要和 bootloader 冲突。 | type, data |
| `flash_write_one` | 内部Flash写 值 到地址 | 数据Flash按地址写各类型数据，可写空间32K | type |
| `gpio_config` | GPIO配置端口 端口 引脚 模式 | 配置端口模式 | mode |
| `gpio_funmode` | 引脚重映射 端口 引脚 支持功能 重映射项 | 依次选择端口、引脚、该引脚支持的外设信号和对应的第几项重映射功能；一个映射项会配置该外设的整组信号。 | SIGNAL, fun |
| `gpio_port_config` | GPIO配置端口 引脚 模式 | 配置引脚模式 | mode |
| `gpio_remap` | 引脚重映射 引脚功能 %1 %2 |  | int, state |
| `haodabit_DELAY` | 延时 %1 %2 | 延时一段时间。 | ioinput, state |
| `haodabit_millis` | 计时器( %1) | 计时器 | ioinput |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardspi_begin` | 硬件SPI 初始化 | 硬件SPI初始化 | SPIX |
| `hardspi_end` | 硬件SPI 禁止SPI总线 | 硬件SPI禁止SPI总线 |  |
| `hardspi_read_data` | 硬件SPI 读取1个字节数据 | 硬件SPI读取1个字节数据 | Number |
| `hardspi_setmode` | 硬件SPI设置通信模式 时钟极性   时钟相位 | 硬件SPI设置通信模式 | CPOL, CPHA |
| `hardspi_setspeed` | 硬件SPI 设置通信速率 | 硬件SPI设置通信速率 | speed |
| `hardspi_wr_data` | 硬件SPI 读写1个字节数据 | 硬件SPI读写1个字节数据 |  |
| `hardspi_write_data` | 硬件SPI 写1个字节数据 | 硬件SPI写1个字节数据 |  |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `khardiic_begin` | 硬件I2C 初始化 | 硬件I2C初始化 | ADCX |
| `khardiic_read` | 硬件I2C 读取1个字节数据 | 硬件I2C读取1个字节数据 | last |
| `khardiic_restart` | 硬件I2C 地址为 发送重复起始信号 | 硬件I2C发送重复起始信号 |  |
| `khardiic_start` | 硬件I2C 地址为 发送起始信号 | 硬件I2C发送起始信号 |  |
| `khardiic_stop` | 硬件I2C 发送停止信号 | 硬件I2C发送停止信号 |  |
| `khardiic_write` | 硬件I2C 发送1个字节数据 | 硬件I2C发送1个字节数据 |  |
| `ksoftiic_begin` | 软件I2C SDA   SCL   初始化 | 软件I2C初始化 |  |
| `ksoftiic_read` | 软件I2C SDA   SCL   读取1个字节数据 | 软件I2C读取1个字节数据 | last |
| `ksoftiic_restart` | 软件I2C SDA   SCL   地址为 发送重复起始信号 | 软件I2C发送重复起始信号 |  |
| `ksoftiic_start` | 软件I2C SDA   SCL   地址为 发送起始信号 | 软件I2C发送起始信号 |  |
| `ksoftiic_stop` | 软件I2C SDA   SCL   发送停止信号 | 软件I2C发送停止信号 |  |
| `ksoftiic_write` | 软件I2C SDA   SCL   发送1个字节数据 | 软件I2C发送1个字节数据 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `lists_array2_setup` | [ ][ ] |  | area, TYPE, list_name |
| `lists_create_num` | [ ] |  | area, TYPE, VAR, SIZE |
| `lists_create_with` | [] |  | area, TYPE, VAR |
| `lists_create_with_item` |  |  |  |
| `lists_create_with_text` | [ ] { } |  | area, TYPE, VAR, SIZE, TEXT |
| `pin_attachinterrupt` | 模式 执行 | 将端口和引脚号组合为中断管脚，例如 PA + 1 生成 PA1；同一 EXTI 引脚号一次只能映射一个端口。 | interrupt_type |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_number` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_duty` | 占空比 | 调整所选物理引脚对应 PWM 通道的占空比；该通道应先完成初始化。 |  |
| `pwm_freq` | PWM调整频率 通道 频率(Hz) 占空比 | 直接选择已初始化的 PWM 通道并调整频率；频率变化后同时重新设置占空比。 | channel |
| `pwm_init` | 频率(Hz) 占空比 | 按 APM32F407 硬件映射选择 PWM 输出引脚和定时器通道；默认 PWM_DUTY_MAX 为 1000。 |  |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_available` | 有数据可读吗？ | 判断所选硬件串口是否有接收数据，例如 Serial1.available() | serial_select |
| `serial_begin` | 波特率 | 初始化所选硬件串口（Serial1～Serial5）的波特率 | serial_select |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_event` | 串口中断 执行 |  | serial_select |
| `serial_flush` | 清空缓存区数据 | flush 函数可让开发板在所有待发数据发送完毕前，保持等待状态。 注意：很多人误认为 flush 函数具有清除开发板接收缓存区的功能。事实上此函数是没有此 功能的。翻译名称为“清空缓存”，不是把缓存里的数据删除，而是等待缓存里的数据发送完毕。 本函数属于 Stream 类。该函数可被 Stream 类的子类所使用，如（Serial, WiFiClient, File 等）。 为了更好的理解 fl | serial_select |
| `serial_parseInt_Float` |  | read() 函数可用于从设备接收到数据中读取一个字节的数据。一般和 write 配套使用。 设备接收到数据时，返回值为接收到的数据流中的 1 个字符。 peek()函数可用于从设备接收到的数据中读取一个字节的数据。但是与read   函数不同的是，使用 peek()函数读取数据后，被读取的数据不会从数据流中 消除。这就导致每一次调用 peek 函数，只能读取数据流中的第一个字符。 然而每一次调用 | serial_select, STAT, Number |
| `serial_print` | 打印 | 串口打印 | String, serial_select |
| `serial_print_hex` | 打印16进制数/自动换行 | 串口打印 16 进制数(换行) | serial_select |
| `serial_println` | 打印（自动换行） | 和串口打印一样功能，多了换行。 | String, serial_select |
| `serial_readstr` | 读取字符串 | 从所选硬件串口读取字符串，例如 Serial1.readString() | serial_select |
| `serial_readstr_until` | 读取字符串直到 | readStringUntil 函数可用于从设备接收到的数据中读取信息。读取到的数据信息将以字符串形式返回。该函数在满足以下任一条件后都会停止函数执行并返回。  – 读取到指定终止字符  – 达到设定时间（可使用 setTimeout 函数来设置）  当函数读取到终止字符后，会立即停止函数执行。此时函数所返回的字符串为”终止字符” 前的所有字符信息。 | serial_select |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `serial_setTimeout` | 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 | serial_select |
| `serial_softserial` | 初始化 RX# TX# |  | serial_select |
| `serial_write` | 原始输出 | 串口原始输出 | String, serial_select |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_begin` | 软件SPI SCK   MOSI   MISO   初始化 | 软件SPI初始化 |  |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_read_data` | 软件SPI SCK   MOSI   MISO   读取1个字节数据 | 软件SPI读取1个字节数据 | Number |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `softspi_write_data` | 软件SPI SCK   MOSI   MISO   写1个字节数据 | 软件SPI写1个字节数据 |  |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `text_join` |  |  | String |
| `tim_attachinterrupt` | 定时器周期中断 设置每隔 执行 | 配置 TIM1～TIM8 周期中断和回调函数；初始化完成后自动启动定时器。 | tim_select, UNIT |
| `tim_detachinterrupt` | 定时器 解除中断并复位 | 停止定时器、解除中断回调并关闭该定时器时钟。 | tim_select |
| `tim_disable` | 定时器 关闭 | 关闭定时器 | tim_select |
| `tim_duty_updata` | 定时器 更新定时时间 | 按所选单位更新定时器周期，底层统一使用微秒。 | tim_select, UNIT |
| `tim_enable` | 定时器 启动 | 启动定时器 | tim_select |
| `tim_init` | 定时器初始化 定时信号 定时长度 | 定时器初始化 |  |
| `tim_set_arr` | 设置定时器 计数器自动重装值 | 设置定时器中断 | tim_select |
| `tim_set_psc` | 设置定时器 预分频器设置 | 设置定时器中断 | tim_select |
| `timer_values` |  |  | PIN, Number |
| `twen32_ReadPin` | 读取引脚 端口 引脚 | 读取引脚电平 |  |
| `twen32_ReadPort` | 读取端口 | 读取端口 |  |
| `twen32_TogglePin` | GPIO反转端口电平 端口 引脚 | 反转端口电平 |  |
| `twen32_WritePin` | 设置引脚 端口 引脚 电平 | 设置引脚电平 |  |
| `twen32_WritePort` | 设置端口 为 | 设置端口 |  |
| `uart_read` | 串口接收数据 |  | String |
| `uart_send` | 串口发送 |  |  |
| `variables_declare` | 声明 %1 为 %4 %2 并赋值为 %3 |  | VAR, ioinput, VALUE, area |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

## TW32F003（tw32f003）— 183 个块

| type | 块显示文字 | 官方注释（tooltip） | 参数 |
| --- | --- | --- | --- |
| `HAL_ADC_GetValue` | ADC 通道 | 读取AD值 | ADC, Boolean |
| `PWM_output` | PWM输出 定时器 通道 回调函数 占空比 | 定时器配置 | ADC, speed, pull, pull |
| `TIM_config` | TIM定时器设置 每隔 执行函数 | 定时器配置 | UNIT, VAR |
| `adc_init` | ADC初始化 设置引脚 采样周期 分辨率 | ADC 初始化设置引脚。 | sample, resolution |
| `adc_read` | 读入ADC值 | 读ADC值 |  |
| `baud` |  |  | baud, Number |
| `bits` |  |  | PIN |
| `c51_PWM_DUTY_MAX` | 初始化设置PWM最大占空比值 | 初始化设置PWM最大占空比值 如果不设置默认为 100，占空比会根据这个值来计算的。 |  |
| `c51_ReadPort` | 读取端口 | 读取端口电平 |  |
| `c51_WritePort` | 设置端口 值为 | 设置端口写入 |  |
| `c51_delay` | 软件延时 设置系统频率为 MHz | 软件延时初始化 | MHz_select |
| `c51_get_interrupt` | 读 | 读中断标志 | interrupt_select1 |
| `c51_int_clear` | 清除外部中断 标志位 | 清除定时器溢出标志 | int_select |
| `c51_int_start` | 启动外部中断 | 启动外部中断 | int_select |
| `c51_int_stop` | 停止外部中断 | 停止外部中断 | int_select |
| `c51_interrupt` | 设置中断 | 设置所有中断 | interrupt_select, state |
| `c51_intinterrupt` | 设置外部中断 | 设置外部中断 | int_select, state |
| `c51_intinterrupt_function` | 外部中断 执行函数 寄存器组 | 设置外部中断 | mode, NAME, cache |
| `c51_intinterrupt_priority` | 中断优先级配置 中断源 信号 抢占优先级 相应优先级 | 设置外部中断 | int_select |
| `c51_tim` | 定时器 初始化 系统频率 MHz 定时长度（微秒） | 定时器初始化 | tim_select, MHz_select |
| `c51_tim_clear` | 清除定时器 溢出标志 | 清除定时器溢出标志 | tim_select |
| `c51_tim_get` | 读定时器 溢出标志 | 读定时器溢出标志 | tim_select |
| `c51_tim_get_tlth` | 读定时器 | 读定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_get_tmodtcon` | 读 | 读TMOD/TCON值 | tmodtcon_select |
| `c51_tim_input_catch` | 输入捕获配置 PWM初始化 设置引脚 触发模式 | 初始化PWM | tim_select |
| `c51_tim_pwm_write` | 设置定时器 PWM初始化 设置引脚 频率 占空比 | 初始化PWM | tim_select |
| `c51_tim_set_interrupt` | 设置定时器 中断 | 设置定时器中断 | tim_select, state |
| `c51_tim_set_tlth` | 设置定时器   值为 | 设置定时器TL/TH值 | tim_select, tlth_select |
| `c51_tim_set_tmodtcon` | 设置 值为 | 设置TMOD/TCON值 | tmodtcon_select |
| `c51_tim_start` | 启动定时器 | 定时器初始化 | tim_select |
| `c51_tim_stop` | 停止定时器 | 定时器初始化 | tim_select |
| `c51_time_interrupt_function` | 定时/计数器中断 执行函数 寄存器组 | 设置定时器的中断函数 | mode, NAME, cache |
| `c51_uart` | 串口初始化 系统频率 MHz 波特率 | UART初始化 | MHz_select, Content |
| `c51_uart_get_sconpconsbuf` | 读 | 读SCON/PCON/SBUF | sconpconsbuf_select |
| `c51_uart_get_tiriren` | 读 | 读TI/RI/REN | tiriren_select |
| `c51_uart_interrupt_function` | 串口中断执行函数 寄存器组 | 串口中断函数 | NAME, cache |
| `c51_uart_set_interrupt` | 串口中断设置 | 串口中断设置有效或无效 | state |
| `c51_uart_set_sconpconsbuf` | 设置 值为 | 设置SCON/PCON/SBUF值 | sconpconsbuf_select |
| `c51_uart_set_tiriren` | 设置 值为 | 设置TI/RI/REN值 | tiriren_select |
| `can_init` | CAN初始化 通信模式 波特率 | 内部定时器中断 | ADC, speed |
| `can_rec` |  | 内部定时器中断 |  |
| `can_send` | CAN发送 数据 数据长度 | 内部定时器中断 | ADC, speed |
| `controls_nop` | 空指令 | 添加空指令。 |  |
| `controls_pin_attachInterrupt` | 中断 管脚# 模式 执行 | 设置指定管脚的中断 | mode |
| `controls_pin_detachInterrupt` | 取消中断 管脚# | 取消指定管脚的中断 |  |
| `create_array2_with_text` | { } |  | area, TYPE, list_name, TEXT |
| `flash_erase_page` | 内部Flash擦除 地址 | FLASH 擦除指定地址 |  |
| `flash_erasepageall` | 内部Flash全部擦除 | FLASH 全部擦除 |  |
| `flash_read` | 内部Flash读取 地址 | FLASH 读数据 支持多种数据格式的读取，注意地址范围，不要和 bootloader 冲突。 | type |
| `flash_read_buf` | 内部Flash读 从地址 长度 到 | 数据Flash按地址读各类型数据，共有空间32K | type, data |
| `flash_write` | 内部Flash写 地址 长度 从 | FLASH 写数据 支持多种数据格式的写入，注意地址范围，不要和 bootloader 冲突。 | type, data |
| `flash_write_one` | 内部Flash写 值 到地址 | 数据Flash按地址写各类型数据，可写空间32K | type |
| `gpio_config` | GPIO配置端口 模式 | 配置端口模式 | mode |
| `gpio_funmode` | GPIO配置引脚 复用功能为 |  | fun |
| `gpio_port_config` | GPIO配置引脚 模式 | 配置引脚模式 | mode |
| `gpio_remap` | 引脚重映射 引脚功能 %1 %2 |  | int, state |
| `haodabit_DELAY` | 延时 %1 %2 | 延时一段时间。 | ioinput, state |
| `haodabit_millis` | 计时器( %1) | 计时器 | ioinput |
| `haodabit_touchstate` | 读触摸口 %1 | 管脚数字输入高低电平 | ioinput |
| `hardspi_begin` | 硬件SPI 初始化 SCK MOSI MISO | 硬件SPI初始化 | SCK, MOSI, MISO |
| `hardspi_end` | 硬件SPI 禁止SPI总线 | 硬件SPI禁止SPI总线 |  |
| `hardspi_read_data` | 硬件SPI 读取1个字节数据 | 硬件SPI读取1个字节数据 | Number |
| `hardspi_setmode` | 硬件SPI设置通信模式 时钟极性   时钟相位 | 硬件SPI设置通信模式 | CPOL, CPHA |
| `hardspi_setspeed` | 硬件SPI 设置通信速率 | 硬件SPI设置通信速率 | speed |
| `hardspi_wr_data` | 硬件SPI 读写1个字节数据 | 硬件SPI读写1个字节数据 |  |
| `hardspi_write_data` | 硬件SPI 写1个字节数据 | 硬件SPI写1个字节数据 |  |
| `hex_values` |  |  | PIN |
| `iic_rec` | 主机接收 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_rec2` | 从机接收 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `iic_send` | 主机发送 IIC组号 从机地址 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `iic_send2` | 从机发送 IIC组号 数据指针 数据字长 超时时间 | 内部定时器中断 | ADC, speed, speed, speed |
| `input_config` | 输入捕获配置 定时器 通道 边沿触发模式 执行函数 | 内部定时器中断 | ADC, speed, pull, VAR |
| `interrupt_function` | 执行函数 寄存器组 | 设置指定定时器的中断 | mode, NAME, cache |
| `interrupt_priority_config` | 中断优先级配置 中断源 组号 抢占优先级 响应优先级 | 内部定时器中断 | ADC, speed, speed, speed |
| `khardiic_begin` | 硬件I2C SCL   SDA 初始化 波特率 | 硬件I2C初始化 | SCL, SDA, baud |
| `khardiic_read` | 硬件I2C 读取1个字节数据 | 硬件I2C读取1个字节数据 | last |
| `khardiic_restart` | 硬件I2C 地址为 发送重复起始信号 | 硬件I2C发送重复起始信号 |  |
| `khardiic_start` | 硬件I2C 地址为 发送起始信号 | 硬件I2C发送起始信号 |  |
| `khardiic_stop` | 硬件I2C 发送停止信号 | 硬件I2C发送停止信号 |  |
| `khardiic_write` | 硬件I2C 发送1个字节数据 | 硬件I2C发送1个字节数据 |  |
| `ksoftiic_begin` | 软件I2C SDA SCL 初始化 | 软件I2C初始化 |  |
| `ksoftiic_read` | 软件I2C SDA SCL 读取1个字节数据 | 软件I2C读取1个字节数据 | last |
| `ksoftiic_restart` | 软件I2C SDA SCL 地址为 发送重复起始信号 | 软件I2C发送重复起始信号 |  |
| `ksoftiic_start` | 软件I2C SDA SCL 地址为 发送起始信号 | 软件I2C发送起始信号 |  |
| `ksoftiic_stop` | 软件I2C SDA SCL 发送停止信号 | 软件I2C发送停止信号 |  |
| `ksoftiic_write` | 软件I2C SDA SCL 发送1个字节数据 | 软件I2C发送1个字节数据 |  |
| `light_onoff` | %1 | OLED设置线。 | PIN |
| `lists_array2_setup` | [ ][ ] |  | area, TYPE, list_name |
| `lists_create_num` | [ ] |  | area, TYPE, VAR, SIZE |
| `lists_create_with` | [] |  | area, TYPE, VAR |
| `lists_create_with_item` |  |  |  |
| `lists_create_with_text` | [ ] { } |  | area, TYPE, VAR, SIZE, TEXT |
| `pin_attachinterrupt` | 中断 管脚# 模式 执行 | .中断管脚设置，触发模式设置，回调函数 | interrupt_type |
| `pins_adc` |  |  | PIN |
| `pins_all` |  |  | PIN |
| `pins_digital` |  |  | PIN |
| `pins_interrupt` |  |  | PIN |
| `pins_pwm` |  |  | PIN |
| `pins_value` |  |  | PIN |
| `ports` |  |  | PIN |
| `printf` |  |  | VAR |
| `printf_create_with_container` |  |  |  |
| `printf_create_with_item` |  |  |  |
| `procedures_callback` |  |  | NAME |
| `procedures_defcallback` | UART初始化 系统频率 MHz |  | NAME, PARAMS, MHz_select |
| `pwm_duty` | PWM 引脚 调整占空比 | 单独调节占空比 | channel |
| `pwm_freq` | PWM 引脚 调整频率 占空比 | 单独调节 PWM 因为占空比和频率关联，所以调节过频率后，要同时设置占空比。 | channel |
| `pwm_init` | PWM初始化 引脚 频率 占空比 | 设置 PWM 引脚、频率、占空比 这里需要注意占空比如果设置为 50，前面的最大占空比值为 100，则 PWM 波的占空比 为 50%，如果前面的最大占空比值为 1000，则 PWM 波的占空比为 5% | channel |
| `rtc_date_get` | 获取日期rtc 日期 日期格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_date_set` | 设置日期rtc 日期 日期格式 | 内部定时器中断 | ADC, speed, speed |
| `rtc_time_get` | 获取时间rtc 时间 时间格式 | 读取AD值 | ADC, speed, speed, Boolean |
| `rtc_time_set` | 设置时间rtc 时间 时间格式 | 内部定时器中断 | ADC, speed, speed |
| `serial_available` | 有数据可读吗？ | 串口有数据可读 获取串口上可读取的数据的字节数该数据是指已经到达并存储在接收缓存（共有64 字节）中，如果没有数据返回-1。available()继承自 Stream 实用类。 语法：SerialUSB.available() | serial_select |
| `serial_begin` | 波特率 | 初始化串口速率，注意：SerialUSB初始化时将暂停程序，连接成功后程序继续执行。 | serial_select |
| `serial_config` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_event` | 串口中断 执行 |  | serial_select |
| `serial_flush` | 清空缓存区数据 | flush 函数可让开发板在所有待发数据发送完毕前，保持等待状态。 注意：很多人误认为 flush 函数具有清除开发板接收缓存区的功能。事实上此函数是没有此 功能的。翻译名称为“清空缓存”，不是把缓存里的数据删除，而是等待缓存里的数据发送完毕。 本函数属于 Stream 类。该函数可被 Stream 类的子类所使用，如（Serial, WiFiClient, File 等）。 为了更好的理解 fl | serial_select |
| `serial_parseInt_Float` |  | read() 函数可用于从设备接收到数据中读取一个字节的数据。一般和 write 配套使用。 设备接收到数据时，返回值为接收到的数据流中的 1 个字符。 peek()函数可用于从设备接收到的数据中读取一个字节的数据。但是与read   函数不同的是，使用 peek()函数读取数据后，被读取的数据不会从数据流中 消除。这就导致每一次调用 peek 函数，只能读取数据流中的第一个字符。 然而每一次调用 | serial_select, STAT, Number |
| `serial_print` | 打印 | 串口打印 | String, serial_select |
| `serial_print_hex` | 打印16进制数/自动换行 | 串口打印 16 进制数(换行) | serial_select |
| `serial_println` | 打印（自动换行） | 和串口打印一样功能，多了换行。 | String, serial_select |
| `serial_readstr` | 读取字符串 | 串口读取字符串数据 SerialUSB.readString() | serial_select |
| `serial_readstr_until` | 读取字符串直到 | readStringUntil 函数可用于从设备接收到的数据中读取信息。读取到的数据信息将以字符串形式返回。该函数在满足以下任一条件后都会停止函数执行并返回。  – 读取到指定终止字符  – 达到设定时间（可使用 setTimeout 函数来设置）  当函数读取到终止字符后，会立即停止函数执行。此时函数所返回的字符串为”终止字符” 前的所有字符信息。 | serial_select |
| `serial_rec_func` | 串口配置 波特率 中断接收回调 | 内部定时器中断 | ADC, speed, speed |
| `serial_send` | 串口发送 数据地址 | 内部定时器中断 | ADC, speed |
| `serial_setTimeout` | 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 | serial_select |
| `serial_softserial` | 初始化 RX# TX# |  | serial_select |
| `serial_write` | 原始输出 | 串口原始输出 | String, serial_select |
| `softiic_init` | 软件I2C初始化SCL %1 SDA %2 | 软件I2C初始化 | SCL, SDA |
| `softiic_read_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 读取 %3 个字节数据到 %4 | 软件I2C读取n个字节数据 | device_addr, reg_addr, number, VAR |
| `softiic_write_nbyte` | 软件I2C设备地址 %1 寄存器地址 %2 写入 %3 个字节数据从 %4 | 软件I2C写入n个字节数据 | device_addr, reg_addr, number, VAR |
| `softspi_begin` | 软件SPI SCK MOSI MISO 初始化 | 软件SPI初始化 |  |
| `softspi_init` | 软件SPI初始化SCK %1 MISO %2 MOSI %3 | 软件SPI初始化 | SCK, MISO, MOSI |
| `softspi_read_byte` | 软件SPI读取1个字节数据 | 软件SPI读取1个字节数据 |  |
| `softspi_read_data` | 软件SPI SCK MOSI MISO 读取1个字节数据 | 软件SPI读取1个字节数据 | Number |
| `softspi_write_byte` | 软件SPI写1个字节数据 %1 | 软件SPI写1个字节数据 | out |
| `softspi_write_data` | 软件SPI SCK MOSI MISO 写1个字节数据 | 软件SPI写1个字节数据 |  |
| `spi_config` | SPI配置 信号 主从模式 传输速率 时钟极性 时钟相位 | 内部定时器中断 | ADC, speed, speed, speed, speed |
| `spi_rec` | SPI接收 字长 | 内部定时器中断 | ADC |
| `spi_send` | SPI发送 数据 | 内部定时器中断 | ADC |
| `spi_sendrec` | SPI发送接收数据 | 内部定时器中断 | ADC |
| `text_join` |  |  | String |
| `tim_attachinterrupt` | 定时器 设置每隔 执行 | 定时器设置和回调函数 定时器 2，3，4 最大定时时间为 6553 毫秒。 使用本语句，初始化完成后，默认自动启动定时器。 | tim_select, UNIT |
| `tim_detachinterrupt` | TIM定时器 复位 |  | tim_select |
| `tim_disable` | 定时器 关闭 | 关闭定时器 | tim_select |
| `tim_duty_updata` | 定时器 更新定时时间 | 更新定时时间 | tim_select, UNIT |
| `tim_enable` | 定时器 启动 | 启动定时器 | tim_select |
| `tim_init` | 定时器初始化 定时信号 定时长度 | 定时器初始化 |  |
| `tim_set_arr` | 设置定时器 计数器自动重装值 | 设置定时器中断 | tim_select |
| `tim_set_psc` | 设置定时器 预分频器设置 | 设置定时器中断 | tim_select |
| `timer_values` |  |  | PIN, Number |
| `tw32_comp_attach_it` | 比较器 中断时 执行 |  | COMP |
| `tw32_comp_disable_it` | 关闭比较器 中断 | 关闭指定比较器的中断, 不再触发回调。 | COMP |
| `tw32_comp_enable_it` | 开启比较器 中断, 触发边沿 |  | COMP, EDGE |
| `tw32_comp_init_1` | 初始化比较器 COMP1 同相输入(+) 反相输入(-) 输出极性 迟滞 | 配置并启动 COMP1。同相输入可选 PB8/PB2/PA1, 反相输入可选内部基准电压分压/VCC/温度传感器/PB1/PA0。 | INP, INM, POL, HYS |
| `tw32_comp_init_2` | 初始化比较器 COMP2 同相输入(+) 反相输入(-) 输出极性 迟滞 | 配置并启动 COMP2。同相输入可选 PB4/PB6/PA3/PF3, 反相输入可选内部基准电压分压/VCC/温度传感器/PB3/PB7/PA2。注意 COMP2 在 INMSEL 编码上 1/2 与 3/4 与 COMP1 顺序相反。 | INP, INM, POL, HYS |
| `tw32_comp_read` | 读取比较器 输出 | 返回比较器当前输出: 1 表示 同相输入(+) > 反相输入(-)(含极性影响), 0 表示小于。可在主循环中轮询使用。 | COMP, Number |
| `tw32_crc32` | 计算 CRC32 (32位), 数据(uint32数组) 字数 |  | Number |
| `tw32_crc32_accum` | 追加数据计算 CRC32 (32位, 累计), 数据(uint32数组) 字数 |  | Number |
| `tw32_iwdg_feed` | 喂独立看门狗 IWDG (防止复位) | 重置看门狗计时器。要放在主循环里定期调用，调用间隔必须小于初始化时设置的超时时间，否则主板会重启。 |  |
| `tw32_iwdg_init` | 初始化独立看门狗 IWDG，超时时间 毫秒 | 启动独立看门狗。如果程序卡住、超过设定时间没有喂狗，主板会自动重启。超时范围约 1~64000 毫秒（64秒）。看门狗一旦启动只能复位关闭。 | TIMEOUT |
| `tw32_pwr_attach_pvd` | 电压越限时 执行 | 当电压监测触发中断时（触发方向由“配置电压监测中断”块设置），执行一次内部程序。该块为回调容器，不能与其它块上下连接。 |  |
| `tw32_pwr_attach_wakeup` | 唤醒源触发时 执行 | 当唤醒源（如按键）触发时，执行一次内部程序。该块为回调容器，不能与其它块上下连接。 |  |
| `tw32_pwr_lpr` | 低功耗运行模式 | 进入低功耗运行模式可让内核以更低电压运行从而省电；退出后恢复正常。适合需要一直运行但功耗要低一点的场合。 | MODE |
| `tw32_pwr_pvd_get` | 电压是否低于阈值 | 判断当前电压是否低于电压监测的阈值。返回真或假。 | Boolean |
| `tw32_pwr_pvd_init` | 开启电压监测，阈值设为 | 开启电源电压监测。当电压低于或恢复到所选阈值时，会触发“电压越限时”块里的程序。阈值越高表示越容易触发保护。 | LEVEL |
| `tw32_pwr_pvd_it` | 配置电压监测中断，触发方向 | 配置 PVD 中断的触发方向（下降沿=电压跌到阈值以下，上升沿=电压恢复到阈值以上），并使能 PVD 中断。需与“电压越限时执行”块配合使用。 | EDGE |
| `tw32_pwr_sleep` | 进入睡眠模式，唤醒方式 | 让主板进入睡眠模式省电。WFI(等待中断)：任意中断(如按键、定时器)都能唤醒，唤醒后程序继续往下运行；WFE(等待事件)：由外部事件唤醒。适合短时间待机。 | MODE |
| `tw32_pwr_stop` | 进入停机模式 | 进入更省电的停机模式。配置了外部中断的引脚（如按键）可以把它唤醒。注意：唤醒后系统时钟会变回内部 HSI，需要在主循环中重新配置系统时钟。 | STOP |
| `tw32_pwr_wakeup_init` | 初始化唤醒源，引脚 触发方式 | 把一个 GPIO 引脚配置为低功耗唤醒源。睡眠/停机模式下，该引脚产生所选边沿即可唤醒主板。 | PIN, EDGE |
| `tw32_wwdg_attach` | 窗口看门狗 早期唤醒时 执行 | 当窗口看门狗计数器快减到最小值（0x40）时，会触发这个中断。你可以在里面紧急喂狗，或保存数据等安全处理。注意：这个回调里不能做太耗时的操作，否则仍会超时复位。 |  |
| `tw32_wwdg_feed` | 喂窗口看门狗 WWDG (防止复位) | 重置窗口看门狗计时器。必须按正确节奏调用：既不能太早也不能太晚，否则主板会重启。 |  |
| `tw32_wwdg_init` | 初始化窗口看门狗 WWDG，超时时间(最长时间) 毫秒，最早喂狗 毫秒(0=任意时刻) | 窗口看门狗：超时时间(最长时间) 1~87ms，超过不喂狗就复位；最早喂狗 0~86ms 且须小于超时，早于此时喂狗也复位。两者都必须在 [最早喂狗, 最长时间] 区间内喂狗。0=任意时刻可喂。 | TIMEOUT, EARLY |
| `twen32_ReadPin` | 读取引脚 | 读取引脚电平 |  |
| `twen32_ReadPort` | 读取端口 | 读取端口 |  |
| `twen32_TogglePin` | GPIO反转端口电平 | 反转端口电平 |  |
| `twen32_WritePin` | 设置引脚 电平 | 设置引脚电平 |  |
| `twen32_WritePort` | 设置端口 为 | 设置端口 |  |
| `uart_read` | 串口接收数据 |  | String |
| `uart_send` | 串口发送 |  |  |
| `variables_declare` | 声明 %1 为 %4 %2 并赋值为 %3 |  | VAR, ioinput, VALUE, area |
| `watchdog` | 独立看门狗 时间 | 内部定时器中断 | ADC, speed |
| `watchdog_func` | 独立看门狗 时间 执行函数 | 内部定时器中断 | ADC, speed, VAR |

---

共收录 2871 个图形块定义。部分块无 tooltip（源码未写注释），属正常现象。
helpUrl 指向官方在线文档（dolphin666.github.io/docs 等），可在软件里右键积木『帮助』查看详细图文说明。