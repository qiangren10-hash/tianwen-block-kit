# ASRPRO (asr_pro) 块速查

> edittype="asr_pro"；配套: asr_pro 用 myasr_*/asr_id 家族

| 块 | 参数/字段 | 说明 |
|---|---|---|
| `ASR_send_id` | 发送ID为 识别成功消息 |  `twen_asr.js` | |
| `adc_read` | 读入ADC值 | 读取ADC值。ADC分辨率为12位，返回值范围为0~4095. `twen_asr.js` | 📊4+ |
| `asr_add_id` | 添加语音   播放ID为；值输入:NAME,id |  `twen_asr.js` | 📊120+ |
| `asr_baoboid` | 添加播报语音 设置ID为；值输入:play,id |  `twen_asr.js` | |
| `asr_cjson_delete` | 值输入:obj |  `corpus-observed (github-hd-c` | 📊2+ |
| `asr_cjson_get` | 值输入:obj,behavior,new_obj |  `corpus-observed (github-hd-c` | 📊4+ |
| `asr_cjson_getobjectitem_data` | 值输入:obj,behavior,TEXT |  `corpus-observed (github-hd-c` | 📊8+ |
| `asr_cjson_getobjectitem_obj` | 值输入:obj,new_obj,TEXT |  `corpus-observed (github-hd-c` | 📊6+ |
| `asr_cjson_init` | — |  `corpus-observed (github-hd-c` | 📊2+ |
| `asr_cjson_parse_result` | 值输入:obj |  `corpus-observed (github-hd-c` | 📊2+ |
| `asr_cjson_parse` | 值输入:str,obj |  `corpus-observed (github-hd-c` | 📊2+ |
| `asr_dhtxx_init` | 值输入:type,PIN |  `corpus-observed (github-hd-c` | 📊7+ |
| `asr_dhtxx_readhumidity` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊8+ |
| `asr_dhtxx_readtemperature` | 值输入:Scale,PIN |  `corpus-observed (github-hd-c` | 📊10+ |
| `asr_dnn` | 值输入:dnn |  `corpus-observed (github-hd-c` | 📊3+ |
| `asr_easystart_pin_setup` | 引脚初始化 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平 引脚 电平；值输入:PIN0,STATE0,PIN1,STATE1,PIN2,STATE2,PIN3,STATE3,PIN4,STATE4,PIN5,STATE5,PIN6,STATE6,PIN7,STATE7 |  `asr_pro.js` | |
| `asr_easystart_setup` | 上电初始状态 语音播报人 语音合成音量 语速 上电播报语音 退出播报语音 设置播报音量为 唤醒 设置唤醒退出时间 秒 引脚为 引脚为 引脚为；值输入:VOICE_SET,vol,speed,WELCOME,SLEEP,play_vol,mode,second,PIN0,STATE0,PIN1,STATE1,PIN2,STATE2,PIN3,STATE3,PIN4,STATE4,PIN5,STATE5,PIN6,STATE6,PIN7,STATE7,PIN8,STATE8,PIN9,STATE9,baud,baud1,TX_1,RX_1,baud2,TX_2,RX_2 | 可设置语音播放人音色，通过下拉菜单可选择18种不同的音色，包含14种中文，4种英文。 音量可从下拉菜单选择2-20范围内 `asr_pro.js` | 📊13+ |
| `asr_event_analog_read` | 引脚 模拟量值；值输入:logic,Boolean | 判断对应引脚的电平，也可以通过逻辑模块来同时判断多个引脚的状态。 `asr_event.js` | |
| `asr_event_analog_write` | 引脚 PWM 频率 占空比（1~999） | 引脚输出PWM，一般应用建议设置在2M以下，2M以上需要修改底层驱动，不然会不准。 占空比范围为1到999。要注意芯片总 `asr_event.js` | |
| `asr_event_digital_read` | 引脚 电平为；值输入:Boolean | 判断对应引脚的电平。 `asr_event.js` | |
| `asr_event_digital_write` | 设置引脚 电平 | 设置对应引脚的电平状态，包含高、低两种状态。共支持28个引脚。 `asr_event.js` | 📊16+ |
| `asr_event_hz_duty_table` | 值输入:baud,Number |  `asr_event.js` | |
| `asr_event_hz_table` | 值输入:hz,Number |  `asr_event.js` | |
| `asr_event_pins_digital` | 值输入:PIN,Number |  `asr_pro.js` | |
| `asr_event_pins_pwm` | 值输入:PIN,Number |  `asr_pro.js` | |
| `asr_event_pins_value` | 值输入:PIN,Number |  `asr_event.js` | |
| `asr_event_play_audio` | 播放语音；值输入:audio | 使用的时候要在唤醒状态才会执行，也可以在前面添加唤醒模块来实现自动唤醒播报。 `asr_jiaxing.js` | 📊358+ |
| `asr_event_play_num` | 以 播报数字；值输入:mode | 支持号码和数字两种模式，支持2位小数，支持最大整数为9千亿，支持负数。 号码模式一般为个位数的播放，如数字“0-9”；  `asr_jiaxing.js` | 📊73+ |
| `asr_event_serial_begin` | 波特率 TX RX 超时时间(ms)；值输入:serial_select,TX,RX | 设置对应串口的波特率，其中超时时间为用来判断数据是否接收完毕，默认10ms。 `asr_pro.js` | |
| `asr_event_serial_print` | 值输入:serial_select,mode,wordwrap,NAME |  `corpus-observed (github-hd-c` | 📊242+ |
| `asr_event_servo_write` | 设置舵机 角度为（0~180°） | 设置舵机转动角度，使用的时候需要注意舵机的供电问题，舵机电源需要单独供电。 `asr_event.js` | |
| `asr_event_set_pulse` | 设置引脚 秒 个；值输入:state | 设置引脚输出高脉冲或者低脉冲，填写脉冲间隔时间。 `asr_event.js` | 📊4+ |
| `asr_event_set_rgb` | 设置板载灯；值输入:state | ASRPRO板载一颗LED灯，连接在PA4引脚，图形块支持灯的亮灭。 如需要更多效果，可以自己通过设置PWM模块或者设置 `asr_pro.js` | |
| `asr_event_setup_wakeup` | 唤醒；值输入:mode |  `asr_jiaxing.js` | 📊28+ |
| `asr_id` | 添加识别词 类型   回复语音   识别标识ID为；值输入:ASR,leibie,huifu,id | 可添加命令词或唤醒词，设置回复语音和标识ID。 ID号需要自己设置，设置范围为0-499，500开始的ID为系统自动生成 `twen_asr.js` | 📊921+ |
| `asr_jiaxing_analog_read` | 引脚 模拟量值；值输入:logic,Boolean | 判断对应引脚的电平，也可以通过逻辑模块来同时判断多个引脚的状态。 `asr_jiaxing.js` | |
| `asr_jiaxing_analog_write` | 引脚 PWM 频率 占空比% | 引脚输出PWM，一般应用建议设置在2M以下，2M以上需要修改底层驱动，不然会不准。 占空比范围为1%到99%。要注意芯片 `asr_jiaxing.js` | |
| `asr_jiaxing_baudrate_table` | 值输入:baud,Number |  `asr_jiaxing.js` | |
| `asr_jiaxing_digital_read` | 引脚 电平为；值输入:Boolean | 判断对应引脚的电平。 `asr_jiaxing.js` | |
| `asr_jiaxing_digital_write` | 设置引脚 电平 | 设置对应引脚的电平状态，包含高、低两种状态。共支持28个引脚。 `asr_jiaxing.js` | |
| `asr_jiaxing_exit` | 退出语音；值输入:NAME | 退出语音是芯片进入待机模式时播放的一段声音。 `asr_jiaxing.js` | |
| `asr_jiaxing_hz_duty_table` | 值输入:baud,Number |  `asr_jiaxing.js` | |
| `asr_jiaxing_hz_table` | 值输入:hz,Number |  `asr_jiaxing.js` | |
| `asr_jiaxing_pins_digital_table` | 值输入:PIN,Number |  `asr_jiaxing.js` | |
| `asr_jiaxing_playmp3` | 触发内置报警声 |  `asr_jiaxing.js` | |
| `asr_jiaxing_recognition` | 当识别到  时执行 同时回复；值输入:leibie,ASR,huifu | 唤醒词或命令词设置建议使用3-5个不同字，ABCD格式的，识别效果最优，AABB、ABAB格式的唤醒词也容易产生误识别。 `asr_jiaxing.js` | |
| `asr_jiaxing_serial_begin` | 波特率 超时时间(ms)；值输入:serial_select | 设置对应串口的波特率，其中超时时间为用来判断数据是否接收完毕，默认10ms。 `asr_jiaxing.js` | |
| `asr_jiaxing_serial_read` | 当 接收到的值为 时；值输入:serial_select | 串口接收程序会自动比对接收到的字符，如果一致，则自动触发执行框里面的程序模块。 ASR芯片支持三路串口，Serial为串 `asr_jiaxing.js` | |
| `asr_jiaxing_servo_write` | 设置舵机 角度为（0~180°） | 设置舵机转动角度，使用的时候需要注意舵机的供电问题，舵机电源需要单独供电。 `asr_jiaxing.js` | |
| `asr_jiaxing_set_rgb` | 设置板载RGB；值输入:alrm,state | ASR-ONE板载一颗共阴RGB灯，对应的引脚分别为P14(B)、P15(R)、P16(G)。 图形块支持红灯、绿灯、蓝 `asr_jiaxing.js` | |
| `asr_jiaxing_setup` | 播报音设置 音量 语速；值输入:NAME,vol,speed | 语音模块的播报音支持18种人声，包含14种中文，4种英文，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软件 `asr_jiaxing.js` | |
| `asr_jiaxing_welcom` | 添加欢迎词；值输入:NAME | 欢迎词是芯片上电后自动播放的一段声音。 `asr_jiaxing.js` | |
| `asr_jiaxing_while_cond` | 当 时 | 程序填空处的值，条件成立时会自动触发执行框里面的程序模块。 `asr_jiaxing.js` | |
| `asr_lu_mp3_file_song` | MP3 <uart> 选择 文件 [file] 歌曲 [song]；值输入:uart,file,song | 选择文件N歌曲M并播放：N=0为根目录，M=目录内第M个文件（序号由TF卡拖拽顺序决定） | |
| `asr_lu_mp3_init` | MP3初始化 <uart>；值输入:uart | MP3初始化（串口begin，自动包含asr_lu_mp3.h与全局对象声明） | |
| `asr_lu_mp3_reset` | MP3 <uart> 复位；值输入:uart | MP3复位 | |
| `asr_lu_mp3_set_mode` | MP3 <uart> 设置播放模式 <mode>；值输入:uart,mode | 设置播放模式：指定播放0x00/单曲播放0x01/单曲循环0x02/全文件循环0x03/指定文件循环0x04/全文件随机 | |
| `asr_lu_mp3_set_vol` | MP3 <uart> 设置音量 [vol] (0~100)；值输入:uart,vol | 设置MP3音量0~100，默认30 | |
| `asr_lu_mp3_set` | MP3 <uart> <set>；值输入:uart,set | 播放控制：播放/继续start 暂停pause 停止stop 上一曲previous 下一曲next 音量加volume | |
| `asr_selflearning_value` | 值输入:PIN,Number |  `asr_pro.js` | |
| `asr_selflearning` | 自学习语音设置 点击【√】获取更多资料和解决方案→ ID[10300] 学习-唤醒词 回复语 ID[10302] 学习-命令词 回复语 学习；值输入:HELP,asr_0_1,asr_0_2,asr_1_1,asr_1_2,asr_1_3,asr_1_4,asr_2_1,asr_2_2,asr_2_3,asr_2_4,asr_3_1,asr_3_2,asr_3_3,asr_3_4,asr_4_1,asr_4_2,asr_4_3,asr_4_4,asr_5_1,asr_5_2,asr_5_3,asr_5_4,asr_6_1,asr_6_2,asr_6_3,asr_6_4,asr_7_1,asr_7_2,asr_7_3,asr_7_4,asr_8_1,asr_8_2,asr_8_3,asr_8_4,asr_9_1,asr_9_2,asr_9_3,asr_9_4,asr_10_1,asr_10_2,asr_10_3,asr_10_4 | 自学习语音设置可以通过自学习功能设置自定义唤醒词和命令词，不需要再次编译下载程序。 自学习的ID从10300开始到103 `asr_pro.js` | 📊1+ |
| `asr_sleep` | 添加退出语音；值输入:NAME | 退出语音是芯片进入待机模式时播放的一段声音。 `twen_asr.js` | 📊96+ |
| `asr_snid` | 语音识别ID | 可调用语音识别的ID。 `twen_asr.js` | 📊257+ |
| `asr_speak_ShrimpBrotherVoice` | 播报音设置(虾哥语音) 合成语音音量 语速；值输入:VOICE_SET_SHRIMPBROTHERVOICE,vol,speed | 语音模块的播报音支持39种人声，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软件会播放试听语音，方便你选择 `twen_asr.js` | 📊5+ |
| `asr_speak_baidu` | 播报音设置(百度TTS) 合成语音音量 语速；值输入:VOICE_SET_BAIDU,vol,speed | 语音模块的播报音(百度TTS)支持10种人声，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软件会播放试听语 `twen_asr.js` | 📊6+ |
| `asr_speak` | 播报音设置 合成语音音量 语速；值输入:VOICE_SET,vol,speed | 语音模块的播报音支持39种人声，包含26种中文，13种英文，音量和语速都支持10级可调范围。 当你选择不同的播报音时，软 `twen_asr.js` | 📊96+ |
| `asr_tm1650_begin` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊7+ |
| `asr_tm1650_clear` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊4+ |
| `asr_tm1650_display_num` | 值输入:PIN,state,NUM |  `corpus-observed (github-hd-c` | 📊10+ |
| `asr_tm1650_display_time` | 值输入:PIN,NUM |  `corpus-observed (github-hd-c` | 📊3+ |
| `asr_vol` | 值输入:PIN,Number |  `asr_pro.js` | |
| `asr_volume_settings` | 内置音量控制设置   中文   英文 ID[10250] 命令词 回复语 ID[10251] 命令词 回复语 ID[10252] 命令词 回；值输入:CHINESE_STATE,ENGLISH_STATE,vol_max,vol_max_rsp,vol_med,vol_med_rsp,vol_min,vol_min_rsp | 启用内置音量控制命令。 `asr_pro.js` | 📊5+ |
| `asr_welcom` | 添加欢迎词；值输入:NAME | 欢迎词是芯片上电后自动播放的一段声音。 `twen_asr.js` | 📊102+ |
| `asr_ws2812_pixel_init` | 值输入:NUM,PIN |  `corpus-observed (github-hd-c` | 📊6+ |
| `asr_ws2812_pixel_set_all_color2` | 值输入:NUM,PIN |  `corpus-observed (github-hd-c` | 📊4+ |
| `asr_ws2812_pixel_set_all_color` | 值输入:color,NUM,PIN |  `corpus-observed (github-hd-c` | 📊15+ |
| `asr_ws2812_pixel_show` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊19+ |
| `asrpro_io_adio` | 设置引脚 为；值输入:IO_NAME,MODE | 设置引脚为数字或是模拟引脚，通过下拉菜单调整。PA0、PA1默认为晶振引脚，输入模式， PC1、PC2、PC3、PC4默 `asr_pro.js` | |
| `asrpro_io_direction` | 设置引脚 为；值输入:NAME | 设置引脚的模式，输入和输出，通过下拉菜单可改变引脚。 `asr_pro.js` | |
| `asrpro_io_driver_strength` | 设置引脚 驱动；值输入:NAME | 设置引脚驱动，有5、10、15、20ma输出四个规格。 `asr_pro.js` | |
| `asrpro_io_open_drain` | 设置引脚 为；值输入:NAME | 开漏模式既可读外部状态也可对外输出（高电平或低电平）。 `asr_pro.js` | |
| `asrpro_io_pull` | 设置引脚 为；值输入:NAME | 设置引脚为上拉、下拉、上下拉无效。 `asr_pro.js` | 📊11+ |
| `baud` | 值输入:baud,Number |  `softserial.js` | |
| `bits` | 值输入:PIN |  `pins.js` | |
| `block_with_define` | 值输入:NAME |  `corpus-observed (github-hd-c` | 📊16+ |
| `block_with_textarea` | 值输入:input |  `corpus-observed (github-hd-c` | 📊454+ |
| `bluerf_1527_send` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊6+ |
| `bluerf_init` | 值输入:Timer,Protocol,PIN |  `corpus-observed (github-hd-c` | 📊3+ |
| `clear_irq` | 清除中断引脚 | 清除中断引脚。 `twen_asr.js` | 📊3+ |
| `controls_nop` | 空指令 | 执行一个指令需要的时间，由系统频率确定，用在需要精确时间的场合里，。 `twen_asr.js` | |
| `controls_repeat1` | 语句:DO |  `oshwhub-2026-12 (no official` | 📊1x |
| `controls_repeat_forever` | — |  `twen_asr.js` | 📊96+ |
| `create_array2_with_text` | { }；值输入:TYPE,list_name,TEXT |  `twen_asr.js` | |
| `create_queue` | 新建队列消息 单消息长度   队列最多消息数；值输入:name,len,num | 新建队列消息，可修改消息名、消息长度单位为字节、最多消息数。 `twen_asr.js` | 📊8+ |
| `critical` | 临界保护 | 让操作系统的任务调度时不会打断，不会打断里面程序的执行。 `twen_asr.js` | 📊9+ |
| `delay_us` | 延时 %1 微秒；值输入:ioinput | 图形化模块提供了常用几种微秒级的延时函数，微秒级的延迟不是十分精确，使用的时候要注意。 延时1/5/10/50/100微 `twen_asr.js` | |
| `ds3231_clear_interrupt` | — |  `corpus-observed (github-hd-c` | 📊5+ |
| `ds3231_date` | 值输入:NUM,TEXT |  `corpus-observed (github-hd-c` | 📊2+ |
| `ds3231_enable_interrupts_mode1` | 值输入:state |  `corpus-observed (github-hd-c` | 📊2+ |
| `ds3231_enable_interrupts_mode2` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊1+ |
| `ds3231_get` | 值输入:state,NUM |  `corpus-observed (github-hd-c` | 📊18+ |
| `ds3231_read_rtc` | — |  `corpus-observed (github-hd-c` | 📊3+ |
| `ds3231_softiic_begin` | 值输入:PIN,NUM |  `corpus-observed (github-hd-c` | 📊3+ |
| `ds3231_time` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊2+ |
| `ds3231_write_rtc` | 值输入:TEXT |  `corpus-observed (github-hd-c` | 📊2+ |
| `enter_wakeup` | 马上唤醒 秒后退出 | 马上唤醒设置好时间退出。 `twen_asr.js` | 📊56+ |
| `espble_adv_start` | 值输入:port |  `corpus-observed (github-hd-c` | 📊2+ |
| `espble_begin` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_check` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_checkmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_gatts_notify` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_gatts_start` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_getcharid` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_getmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_getserverid` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_getstate` | 值输入:stus |  `corpus-observed (github-hd-c` | 📊2+ |
| `espble_set_adv_data` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_set_name` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊1+ |
| `espble_setmode` | 值输入:port,mode |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_begin` | 值输入:port |  `corpus-observed (github-hd-c` | 📊6+ |
| `espwifi_check` | 值输入:port |  `corpus-observed (github-hd-c` | 📊6+ |
| `espwifi_checkmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊2+ |
| `espwifi_connectap` | 值输入:TEXT,port |  `corpus-observed (github-hd-c` | 📊6+ |
| `espwifi_connectserver` | 值输入:TEXT,port,enumE |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_getmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊2+ |
| `espwifi_getstate` | 值输入:stus |  `corpus-observed (github-hd-c` | 📊2+ |
| `espwifi_http_get` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊3+ |
| `espwifi_http_post` | 值输入:TEXT,port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttclient` | 值输入:TEXT,port,NUM |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttconnect` | 值输入:port,TEXT,NUM |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttpublish` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttsubscribe` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_restore` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_sendmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_setmode` | 值输入:port,mode |  `corpus-observed (github-hd-c` | 📊6+ |
| `exit_wakeup_deal` | 马上退出 | 马上退出。不能用在中断里。 `twen_asr.js` | 📊5+ |
| `get_array2_value` | 值输入:NUM,list_name |  `oshwhub-2026-12 (no official` | 📊6x |
| `get_wakeup_state` | 获取休眠状态 |  `twen_asr.js` | 📊3+ |
| `gpio_digitalr` | 读取引脚 | 读引脚的电平状态，引脚电平如果为高电平，返回1；低电平，返回0。 `twen_asr.js` | 📊23+ |
| `gpio_digitalw` | 写引脚 为 | 写引脚的电平状态，1 为高电平；0 为低电平。 `twen_asr.js` | 📊278+ |
| `gpio_funmode_setup` | 设置引脚 功能为；值输入:PIN,fun | 设置引脚的功能，通过下拉菜单可选择功能。 `asr_pro.js` | 📊121+ |
| `gpio_funmode` | 设置引脚 复用功能为；值输入:fun | 设置引脚的复用功能，通过下拉菜单可选择功能。 `twen_asr.js` | 📊22+ |
| `gpio_irq` | 引脚 设置为 中断；值输入:NAME | 当引脚设置为某个触发中断事件，共有高电平、低电平、上升沿、下降沿、双边沿触发五个条件。 `twen_asr.js` | 📊3+ |
| `gpio_pinmode` | 设置引脚 模式；值输入:mode | 设置引脚的模式，输入和输出，通过下拉菜单可改变引脚。 `twen_asr.js` | |
| `haodabit_DELAY1` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊135+ |
| `haodabit_millis` | 计时器(毫秒) | 计时器 `twen_asr.js` | 📊4+ |
| `haodabit_setwifi` | 物联网-设置Wi-Fi名称 %1 Wi-Fi密码 %2；值输入:SSID,password | 物联网连接Wi-Fi `iot.js` | |
| `haodabit_wifi_available` | 物联网-检测到消息 | 设备从物联网检测到消息 `iot.js` | |
| `haodabit_wifi_publish_name` | 物联网-发送变量 %2 = %3 到MAC地址 %1；值输入:mac,string,num | 物联网发送变量到mac地址对应设备 `iot.js` | |
| `haodabit_wifi_publish_number` | 物联网-发送数值 %2 到MAC地址 %1；值输入:mac,string | 物联网发送数字到mac地址对应设备 `iot.js` | |
| `haodabit_wifi_publish` | 物联网-发送字符串 %2 到MAC地址 %1；值输入:mac,string | 物联网发送字符串到mac地址对应设备 `iot.js` | |
| `haodabit_wifi_read_name` | 物联网-从消息 %2 中读取变量 %1 的值；值输入:string,STR | 从消息中读取变量的值 `iot.js` | |
| `haodabit_wifi_read_number` | 物联网-从消息 %1 中读取数值；值输入:string | 从消息中截取数字 `iot.js` | |
| `haodabit_wifi_read` | 物联网-读取%1；值输入:state | 设备从物联网读取需求信息 `iot.js` | |
| `haodabit_wifi_reads` | 物联网-读取消息 | 设备从物联网读取消息 `iot.js` | |
| `haodabit_wifi_upload_name` | 物联网-上传变量 %1 = %2；值输入:string,num | 物联网发送变量到网站 `iot.js` | |
| `haodabit_wifi_upload_number` | 物联网-上传数值 %1；值输入:string | 物联网发送数字到网站 `iot.js` | |
| `haodabit_wifi_upload` | 物联网-上传字符串 %1；值输入:string | 物联网上传消息到网站 `iot.js` | |
| `hardware_init` | 系统应用初始化 |  `twen_asr.js` | 📊105+ |
| `hex_values` | 值输入:PIN |  `pins.js` | |
| `ir_learn_air_callback` | 值输入:state |  `corpus-observed (github-hd-c` | 📊7+ |
| `ir_learn_air` | 值输入:commnd,reply,exit_reply |  `corpus-observed (github-hd-c` | 📊4+ |
| `ir_learn_deal_asr_msg` | — |  `corpus-observed (github-hd-c` | 📊4+ |
| `ir_learn_driver_asr_new` | 值输入:open,huifu |  `corpus-observed (github-hd-c` | 📊91+ |
| `ir_learn_driver_dev_new` | 值输入:id,commnd,play_end |  `corpus-observed (github-hd-c` | 📊11+ |
| `ir_learn_driver_key_new` | 值输入:play |  `corpus-observed (github-hd-c` | 📊91+ |
| `ir_learn_init_new` | 值输入:PIN,timer |  `corpus-observed (github-hd-c` | 📊4+ |
| `ir_learn_ir_callback` | 值输入:state |  `corpus-observed (github-hd-c` | 📊7+ |
| `ir_mibox_begin` | 值输入:channel |  `corpus-observed (github-hd-c` | 📊1+ |
| `ir_mibox_send_repeat` | 值输入:data_code,NUM |  `corpus-observed (github-hd-c` | 📊2+ |
| `irq_send` | 中断内  向消息 发送  & 是否唤醒任务；值输入:Msg,TIM | 中断内部发送消息。 `twen_asr.js` | 📊5+ |
| `irsendrev_available` | — |  `corpus-observed (github-hd-c` | 📊1+ |
| `irsendrev_recv_addr` | — |  `corpus-observed (github-hd-c` | 📊1+ |
| `irsendrev_recv_begin` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊1+ |
| `irsendrev_recv_callback` | — |  `corpus-observed (github-hd-c` | 📊1+ |
| `irsendrev_recv` | — |  `corpus-observed (github-hd-c` | 📊1+ |
| `irsendrev_send_begin` | 值输入:channel |  `corpus-observed (github-hd-c` | 📊1+ |
| `irsendrev_send_nec` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊5+ |
| `light_onoff` | %1；值输入:PIN | OLED设置线。 `pins.js` | |
| `lists_array2_setup` | [ ][ ]；值输入:TYPE,list_name |  `twen_asr.js` | |
| `lists_create_num` | [ ]；值输入:TYPE,VAR,SIZE |  `twen_asr.js` | 📊15+ |
| `lists_create_with_item` | — |  `twen_asr.js` | |
| `lists_create_with_text` | [ ] { }；值输入:TYPE,VAR,SIZE,TEXT |  `twen_asr.js` | 📊10+ |
| `lists_create_with` | []；值输入:TYPE,VAR |  `twen_asr.js` | |
| `math_bit` | 值输入:OP,NUM |  `oshwhub-2026-12 (no official` | 📊29x |
| `math_map` | 值输入:num |  `oshwhub-2026-12 (no official` | 📊1x |
| `mbmasterinit1` | 值输入:UART,eparity,level,NUM,PIN |  `corpus-observed (github-hd-c` | 📊1+ |
| `mbmasterinit` | 值输入:UART,eparity,NUM |  `corpus-observed (github-hd-c` | 📊2+ |
| `mbmasterreqreadwriteholdingregister_s` | 值输入:NUM,UART,buf |  `corpus-observed (github-hd-c` | 📊1+ |
| `mbmasterreqwritecoil_s` | 值输入:NUM,UART,buf |  `corpus-observed (github-hd-c` | 📊4+ |
| `mbmasterreqwritecoil` | 值输入:NUM,UART,coildata |  `corpus-observed (github-hd-c` | 📊16+ |
| `mbslaveinit` | 值输入:NUM,UART,eparity |  `corpus-observed (github-hd-c` | 📊1+ |
| `mbslavepoll` | 值输入:UART |  `corpus-observed (github-hd-c` | 📊1+ |
| `mbslavesetholdreg` | 值输入:NUM,UART |  `corpus-observed (github-hd-c` | 📊2+ |
| `myasr_recognition` | 当识别到  时执行 同时回复；值输入:leibie,ASR,huifu | 唤醒词或命令词设置建议使用3-5个不同字，ABCD格式的，识别效果最优，AABB、ABAB格式的唤醒词也容易产生误识别。 `asr_event.js` | 📊8+ |
| `myasr_serial_readstring_hex_get_byte` | 返回一帧16进制数据第 个字节的值 |  `asr_event.js` | |
| `myasr_serial_readstring` | 当 接收到一帧数据为 时；值输入:serial_select | 串口接收程序会自动比对接收到的字符，如果一致，则自动触发执行框里面的程序模块。 ASR芯片支持三路串口，Serial为串 `asr_event.js` | |
| `myasr_while_cond` | 当 时 | 程序填空处的值，条件成立时会自动触发执行框里面的程序模块。 `asr_event.js` | |
| `myasr_while_snid` | 当识别到ID为 时执行 | 识别到ID后就会执行相应的程序。 可以自行拖入数字块自定义ID，数字块在数学与逻辑中。 `asr_pro.js` | |
| `nvdata_init` | — |  `corpus-observed (github-hd-c` | 📊1+ |
| `nvdata_read` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊2+ |
| `nvdata_write` | — |  `corpus-observed (github-hd-c` | 📊3+ |
| `onebutton_interrupt` | 值输入:PIN,mode；语句:DO |  `oshwhub-2026-12 (no official` | 📊3x |
| `pin_irq_read` | 读取引脚 是否有中断；值输入:Number | 判断引脚是否有中断。 `twen_asr.js` | 📊1+ |
| `pins_adc` | 值输入:PIN |  `pins.js` | |
| `pins_all` | 值输入:PIN |  `pins.js` | |
| `pins_digital` | 值输入:PIN |  `pins.js` | |
| `pins_interrupt` | 值输入:PIN |  `pins.js` | |
| `pins_pwm` | 值输入:PIN |  `pins.js` | |
| `pins_value` | 值输入:PIN |  `pins.js` | |
| `play_audio` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊27+ |
| `play_cmid` | 播放语音 ID |  `twen_asr.js` | 📊20+ |
| `ports` | 值输入:PIN |  `pins.js` | |
| `pwm_duty` | 调整占空比为 最大占空比；值输入:PWM | 调节占空比和最大占空比 `twen_asr.js` | 📊28+ |
| `pwm_init` | 初始化 频率 最大占空比 占空比初值；值输入:PWM_NAME | 设置 PWM 引脚、频率、占空比、占空比初值 `twen_asr.js` | 📊7+ |
| `rcswitch_available` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊1+ |
| `rcswitch_init` | 值输入:Protocol,PIN |  `corpus-observed (github-hd-c` | 📊1+ |
| `rcswitch_resetavailable` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊1+ |
| `rcswitch_value` | 值输入:PIN |  `corpus-observed (github-hd-c` | 📊1+ |
| `rec_messga` | 接收消息 存入 & 等待时间；值输入:NAME,ticks | 在消息队列接收的数据存入到指针中，并可设置等待时间。 `twen_asr.js` | 📊10+ |
| `s_reg_holding_nregs` | 值输入:holdnum |  `corpus-observed (github-hd-c` | 📊1+ |
| `s_reg_holding_start` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊1+ |
| `send_messga` | 向消息 发送 & 等待时间；值输入:NAME,ticks | 向消息队列发送指针，指针类型可以时变量、数组、结构，等待时间即为发送消息到队列的时间。 `twen_asr.js` | 📊5+ |
| `serial_available` | 有数据可读吗？；值输入:serial_select | 串口有数据可读 获取串口上可读取的数据的字节数该数据是指已经到达并存储在接收缓存（共有64 字节）中，如果没有数据返回- `serial.js` | 📊38+ |
| `serial_begin` | 波特率；值输入:serial_select | 初始化串口速率，注意：SerialUSB初始化时将暂停程序，连接成功后程序继续执行。 `serial.js` | 📊80+ |
| `serial_event` | 串口中断 执行；值输入:serial_select |  `serial.js` | |
| `serial_flush` | 清空缓存区数据；值输入:serial_select | flush 函数可让开发板在所有待发数据发送完毕前，保持等待状态。 注意：很多人误认为 flush 函数具有清除开发板接 `serial.js` | 📊14+ |
| `serial_parseInt_Float` | 值输入:serial_select,STAT,Number | read() 函数可用于从设备接收到数据中读取一个字节的数据。一般和 write 配套使用。 设备接收到数据时，返回值为 `serial.js` | 📊5+ |
| `serial_print_hex` | 打印16进制数/自动换行；值输入:serial_select | 串口打印 16 进制数(换行) `serial.js` | |
| `serial_print` | 打印；值输入:String,serial_select | 串口打印 `serial.js` | 📊88+ |
| `serial_println` | 打印（自动换行）；值输入:String,serial_select | 和串口打印一样功能，多了换行。 `serial.js` | 📊199+ |
| `serial_readstr_until` | 读取字符串直到；值输入:serial_select | readStringUntil 函数可用于从设备接收到的数据中读取信息。读取到的数据信息将以字符串形式返回。该函数在满足 `serial.js` | 📊16+ |
| `serial_readstr` | 读取字符串；值输入:serial_select | 串口读取字符串数据 SerialUSB.readString() `serial.js` | 📊20+ |
| `serial_setTimeout` | 设置超时时间(ms)；值输入:serial_select | 串口设置超时时间，在读取字符串数据时使用。 `serial.js` | 📊3+ |
| `serial_softserial` | 初始化 RX# TX#；值输入:serial_select |  `serial.js` | |
| `serial_write` | 原始输出；值输入:String,serial_select | 串口原始输出 `serial.js` | 📊66+ |
| `servo_write` | 值输入:PIN,NUM |  `corpus-observed (github-hd-c` | 📊9+ |
| `set_state_enter_wakeup` | 设置唤醒退出时间 秒 | 设置唤醒退出时间，通过修改参数调整大小。 `twen_asr.js` | 📊52+ |
| `setup` | 上电初始化 |  `asr_pro.js` | 📊108+ |
| `softserial_available` | 软串口 有数据可读吗？ |  `softserial.js` | |
| `softserial_begin` | 软串口 波特率 | 初始化串口速率，注意：SerialUSB初始化时将暂停程序，连接成功后程序继续执行。 `softserial.js` | |
| `softserial_event` | 软串口 串口中断 执行 |  `softserial.js` | |
| `softserial_flush` | 软串口 清空缓存区数据 |  `softserial.js` | |
| `softserial_parseInt_Float` | 软串口；值输入:STAT,Number |  `softserial.js` | |
| `softserial_print_hex` | 软串口 打印16进制数/自动换行 |  `softserial.js` | |
| `softserial_print` | 软串口 打印；值输入:String |  `softserial.js` | |
| `softserial_println` | 软串口 打印（自动换行）；值输入:String |  `softserial.js` | |
| `softserial_readstr_until` | 软串口 读取字符串直到 |  `softserial.js` | |
| `softserial_readstr` | 软串口 读取字符串 |  `softserial.js` | |
| `softserial_setTimeout` | 软串口 设置超时时间(ms) | 串口设置超时时间，在读取字符串数据时使用。 `softserial.js` | |
| `softserial_softserial` | 软串口 初始化 RX# TX# |  `softserial.js` | |
| `softserial_write` | 软串口 原始输出；值输入:String |  `softserial.js` | |
| `softtimer_start` | 启动软件定时器 | 启动软件定时器。 `twen_asr.js` | 📊25+ |
| `softtimer_stop` | 停止软件定时器 | 停止软件定时器。 `twen_asr.js` | 📊24+ |
| `softtimer` | 软件定时器 每隔 ms 每隔 ms；值输入:ms,run,ms,run | 软件定时器每隔一段时间运行触发事件，可设置单次运行和重复运行。 `twen_asr.js` | 📊20+ |
| `ssd1306_clear` | 值输入:color |  `corpus-observed (github-hd-c` | 📊60+ |
| `ssd1306_display` | — |  `corpus-observed (github-hd-c` | 📊63+ |
| `ssd1306_drawcircle` | 值输入:NUM,circle_type,color |  `corpus-observed (github-hd-c` | 📊70+ |
| `ssd1306_drawrect` | 值输入:NUM,rect_type,color |  `corpus-observed (github-hd-c` | 📊2+ |
| `ssd1306_init_hardiic` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊2+ |
| `ssd1306_init` | 值输入:NUM,PIN |  `corpus-observed (github-hd-c` | 📊6+ |
| `ssd1306_print` | 值输入:print_type,TEXT |  `corpus-observed (github-hd-c` | 📊5+ |
| `ssd1306_roundrect` | 值输入:NUM,roundrect_type,color |  `corpus-observed (github-hd-c` | 📊12+ |
| `ssd1306_setcursor` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊38+ |
| `ssd1306_settextsize` | 值输入:size |  `corpus-observed (github-hd-c` | 📊2+ |
| `ssd1306_showfont` | 值输入:size,TEXT |  `corpus-observed (github-hd-c` | 📊33+ |
| `st7735_clear` | 值输入:st7735_color_type |  `corpus-observed (github-hd-c` | 📊48+ |
| `st7735_drawrect` | 值输入:NUM,rect_type,st7735_color_type |  `corpus-observed (github-hd-c` | 📊1+ |
| `st7735_print` | 值输入:print_type,TEXT |  `corpus-observed (github-hd-c` | 📊18+ |
| `st7735_rgb_gbr_order` | 值输入:bool |  `corpus-observed (github-hd-c` | 📊3+ |
| `st7735_roundrect` | 值输入:NUM,roundrect_type,st7735_color_type |  `corpus-observed (github-hd-c` | 📊1+ |
| `st7735_set_direction` | 值输入:dir |  `corpus-observed (github-hd-c` | 📊3+ |
| `st7735_setcursor` | 值输入:NUM |  `corpus-observed (github-hd-c` | 📊136+ |
| `st7735_settextcolor` | 值输入:st7735_color_type |  `corpus-observed (github-hd-c` | 📊3+ |
| `st7735_settextsize` | 值输入:size |  `corpus-observed (github-hd-c` | 📊7+ |
| `st7735_showfont` | 值输入:size,TEXT |  `corpus-observed (github-hd-c` | 📊124+ |
| `st7735_soft_init` | 值输入:PIN,reso |  `corpus-observed (github-hd-c` | 📊3+ |
| `st7735_triangle` | 值输入:NUM,triangle_type,st7735_color_type |  `corpus-observed (github-hd-c` | 📊1+ |
| `sys_sleep_hook` | 当退出时 |  `asr_pro.js` | 📊8+ |
| `text_join` | 值输入:String |  `twen_asr.js` | 📊27+ |
| `thread_app` | 新建线程   优先级 占用内存；值输入:app_name,uxPriority,mem | 使用多线程可以让多个任务在操作系统的调度下分时并行执行。 可以在模块内修改线程名、优先级、占用内存，优先级数字约大级别越 `twen_asr.js` | 📊95+ |
| `tim_attachinterrupt` | 定时器 设置每隔 执行；值输入:tim_select,UNIT | 定时器设置和回调函数，每隔一段时间执行。 `twen_asr.js` | 📊1+ |
| `tim_detachinterrupt` | TIM定时器 复位；值输入:tim_select |  `twen_asr.js` | |
| `tim_disable` | 定时器 关闭；值输入:tim_select | 关闭对应的定时器。 `twen_asr.js` | |
| `tim_duty_updata` | 定时器 更新定时时间；值输入:tim_select,UNIT | 更新定时器时间。 `twen_asr.js` | |
| `tim_enable` | 定时器 启动；值输入:tim_select | 启用对应的定时器。 `twen_asr.js` | 📊1+ |
| `timer_values` | 值输入:PIN,Number |  `pins.js` | |
| `type_convert` | 值输入:OP |  `corpus-observed (github-hd-c` | 📊17+ |
| `variables_declare` | 声明 %1 为 %2 并赋值为 %3；值输入:VAR,ioinput,VALUE |  `twen_asr.js` | 📊186+ |
| `vol_set` | 设置播报音量为 | 通过参数修改可调节音量大小。 `twen_asr.js` | 📊122+ |
