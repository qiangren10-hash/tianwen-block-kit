# 42 - ASRPRO 官方库市场全景

> 来源：官方接口 getLibraryList（ASRPRO 适用官方库全量，含共享库）。
> 生成工程引用库时，officialLib 的 id/version 从本表取。块明细见 43 号。

| id | 库名 | 版本 | 块数 | 块 type 清单 |
|---|---|---|---|---|
| 133 | 无线发送-1527 | v0.1.2 | 2 | `rf1527_init`, `rf1527_send` |
| 137 | WS2812 | v0.0.8 | 12 | `asr_ws2812_pixel_clear`, `asr_ws2812_pixel_init`, `asr_ws2812_pixel_set_all_color`, `asr_ws2812_pixel_set_all_color2`, `asr_ws2812_pixel_set_color`, `asr_ws2812_pixel_set_color2`, `asr_ws2812_pixel_set_color2_range`, `asr_ws2812_pixel_set_color_range`, `asr_ws2812_pixel_show`, `asr_ws2812_rainbow`, `asr_ws2812_rainbowcycle`, `asr_ws2812_setbrightness` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int`, `ai_include_sys_int`, `ai_io_int`, `ai_kong`, `ai_quanju_int`, `ai_shuzu_int`, `ai_shuzu_sys`, `ai_static_int` |
| 146 | DHTxx | v0.0.6 | 3 | `asr_dhtxx_init`, `asr_dhtxx_readhumidity`, `asr_dhtxx_readtemperature` |
| 147 | 定时器_ASR | v0.0.3 | 5 | `tim_attachinterrupt`, `tim_detachinterrupt`, `tim_disable`, `tim_duty_updata`, `tim_enable` |
| 154 | 舵机 | v0.0.3 | 1 | `servo_write` |
| 155 | DS18B20 | v0.0.3 | 2 | `asr_ds18b20_init`, `asr_ds18b20_readtemperature` |
| 156 | 无线遥控 | v0.1.4 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_dooya_set`, `bluerf_init`, `bluerf_matchcode` |
| 157 | ASR简易库 | v0.0.7 | 14 | `baudrate`, `hz_select`, `pulse_state`, `simpleasr_exit`, `simpleasr_main_io`, `simpleasr_main_pulse`, `simpleasr_main_pwm`, `simpleasr_main_serial`, `simpleasr_main_softserial`, `simpleasr_pins_digital`, `simpleasr_pins_pwm`, `simpleasr_setup`, `simpleasr_wakeup`, `simpleasr_welcom` |
| 159 | ST7735 | v0.0.10 | 1 | `st7735_soft_init` |
| 212 | DS3231 | v0.0.7 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature`, `ds3231_hardiic_begin`, `ds3231_read_rtc`, `ds3231_set`, `ds3231_softiic_begin`, `ds3231_time`, `ds3231_write_rtc` |
| 242 | ASR_EEPROM | v0.0.6 | 6 | `zly188_eeprom_read_data`, `zly188_eeprom_read_data_buf`, `zly188_eeprom_sector_erase`, `zly188_eeprom_write_data`, `zly188_eeprom_write_data_buf`, `zly_eeprom_init` |
| 255 | SSD1306 | v0.0.8 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_hardiic`, `ssd1306_print`, `ssd1306_roundrect`, `ssd1306_set_text_color`, `ssd1306_setcursor`, `ssd1306_settextsize`, `ssd1306_setwrap`, `ssd1306_showfont`, `ssd1306_showpicture`, `ssd1306_triangle` |
| 280 | TM1650 | v0.0.3 | 6 | `asr_tm1650_begin`, `asr_tm1650_clear`, `asr_tm1650_clear_bit`, `asr_tm1650_display_bit`, `asr_tm1650_display_num`, `asr_tm1650_display_time` |
| 282 | 超声波 | v0.0.6 | 2 | `ultrasonic_getdistance`, `ultrasonic_getdistance_2` |
| 304 | ASR_PRO_IO | v0.0.3 | 7 | `asr_pro_io`, `asrpro_io_adio`, `asrpro_io_direction`, `asrpro_io_driver_strength`, `asrpro_io_open_drain`, `asrpro_io_pull`, `asrpro_io_set` |
| 305 | MP3模块 | v0.0.4 | 9 | `asr_mp3_cmd`, `asr_mp3_cmd1`, `asr_mp3_cmd2`, `asr_mp3_cmd_sz`, `asr_mp3_cmdzl`, `asr_mp3_dq`, `asr_mp3_dq1`, `asr_mp3_init`, `asr_mp3_rx` |
| 306 | 串口模块 | v0.0.4 | 2 | `asr_jq8900_cmd`, `asr_jq8900_init` |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite`, `wei32_pinmode`, `wei32_quwei`, `zijia`, `zj` |
| 310 | 无线接收 | v0.0.5 | 0 |  |
| 315 | TM1637 | v0.0.5 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `setbrightness`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num`, `tm1637_display_time` |
| 316 | IRSendRev | v0.0.2 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 319 | ModbusMaster | v0.0.2 | 11 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil`, `mbmasterreqwritecoil_s`, `mbmasterreqwriteholdingregister`, `mbmasterreqwriteholdingregister_s` |
| 320 | ModbusSlave | v0.0.4 | 19 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil`, `mbslavesetdisc`, `mbslavesetholdreg`, `mbslavesetinputreg`, `s_coil_ncoils`, `s_coil_start`, `s_discrete_input_ndiscretes`, `s_discrete_input_start`, `s_reg_holding_nregs`, `s_reg_holding_start`, `s_reg_input_nregs`, `s_reg_input_start` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx`, `comment_picture_change` |
| 338 | LED库 | v0.0.5 | 5 | `asrpro_isa_led_large`, `asrpro_isa_led_medium`, `asrpro_isa_led_off`, `asrpro_isa_led_on`, `asrpro_isa_led_small` |
| 339 | LED亮度库 | v0.0.2 | 3 | `asrpro_hsd_led_gao`, `asrpro_hsd_led_wei`, `asrpro_hsd_led_zhong` |
| 340 | ASR内部数据存储 | v0.0.2 | 4 | `nvdata_delete`, `nvdata_init`, `nvdata_read`, `nvdata_write` |
| 341 | 且歌的LED | v0.0.1 | 1 | `asrpro_qiege_led` |
| 351 | ASR_TM1638 | v0.0.4 | 12 | `asr_digitnums`, `asr_inout_onoff`, `asr_math_number_bit`, `asr_tm1638_board_begin`, `asr_tm1638_board_clear`, `asr_tm1638_board_display_bit`, `asr_tm1638_board_display_float`, `asr_tm1638_board_display_num`, `asr_tm1638_board_display_time`, `asr_tm1638_board_read_key`, `asr_tm1638_board_set_brightness`, `asr_tm1638_board_write_all_led` |
| 352 | HC595控制 | v0.0.3 | 2 | `asr_hc595_init`, `asr_hc595_send` |
| 366 | 好搭智眼 | v0.0.4 | 10 | `haodaai_20classes`, `haodaai_begin`, `haodaai_card`, `haodaai_getlabel`, `haodaai_getqrcodevalue`, `haodaai_getresult`, `haodaai_set_algorithm`, `haodaai_set_param_blob`, `haodaai_set_param_color`, `haodaai_set_param_num` |
| 371 | freertos库 | v0.0.2 | 39 | `asr_freertos_critical`, `asr_freertos_pvportmalloc`, `asr_freertos_taskfun`, `asr_freertos_uxsemaphoregetcount`, `asr_freertos_vportfree`, `asr_freertos_vportmaxdelay`, `asr_freertos_vtaskcreate`, `asr_freertos_vtaskcreate2`, `asr_freertos_vtaskdelete`, `asr_freertos_vtaskdelete2`, `asr_freertos_vtaskresume`, `asr_freertos_vtaskresumefromisr`, `asr_freertos_vtasksuspend`, `asr_freertos_xeventgroupclearbits`, `asr_freertos_xeventgroupclearbitsfromisr`, `asr_freertos_xeventgroupcreate`, `asr_freertos_xeventgroupgetbits`, `asr_freertos_xeventgroupgetbitsfromisr`, `asr_freertos_xeventgroupsetbits`, `asr_freertos_xeventgroupsetbitsfromisr`, `asr_freertos_xeventgroupwaitbits`, `asr_freertos_xqueuecreate`, `asr_freertos_xqueuereceive`, `asr_freertos_xqueuesend`, `asr_freertos_xqueuesendfromisr`, `asr_freertos_xsemaphorecreatebinary`, `asr_freertos_xsemaphorecreatecounting`, `asr_freertos_xsemaphorecreatemutex`, `asr_freertos_xsemaphorecreaterecursivemutex`, `asr_freertos_xsemaphoregive`, `asr_freertos_xsemaphoregivefromisr`, `asr_freertos_xsemaphoregiverecursiv`, `asr_freertos_xsemaphoretake`, `asr_freertos_xsemaphoretakefromisr`, `asr_freertos_xsemaphoretakerecursive`, `asr_freertos_xtimercb`, `asr_freertos_xtimercreate`, `asr_freertos_xtimerstart`, `asr_freertos_xtimerstop` |
| 387 | ST7789 | v0.0.1 | 21 | `asr_st7789_clear`, `asr_st7789_color`, `asr_st7789_color_block`, `asr_st7789_drawcircle`, `asr_st7789_drawline`, `asr_st7789_drawpoint`, `asr_st7789_drawrect`, `asr_st7789_print`, `asr_st7789_rgb_gbr_order`, `asr_st7789_roundrect`, `asr_st7789_set_direction`, `asr_st7789_setbgmode`, `asr_st7789_setcursor`, `asr_st7789_settextcolor`, `asr_st7789_settextsize`, `asr_st7789_setwrap`, `asr_st7789_show_qrcode`, `asr_st7789_showfont`, `asr_st7789_showpicture`, `asr_st7789_soft_init`, `asr_st7789_triangle` |
| 409 | ESP-WIFI | v0.0.2 | 25 | `espwifi_begin`, `espwifi_check`, `espwifi_checkmessage`, `espwifi_connectap`, `espwifi_connectserver`, `espwifi_exitpuredatamode`, `espwifi_getcwlap`, `espwifi_getgmr`, `espwifi_getip`, `espwifi_getmessage`, `espwifi_getstate`, `espwifi_gettopicname`, `espwifi_http_get`, `espwifi_http_post`, `espwifi_mqttclean`, `espwifi_mqttclient`, `espwifi_mqttconnect`, `espwifi_mqttpublish`, `espwifi_mqttsubscribe`, `espwifi_mqttunsubscribe`, `espwifi_reset`, `espwifi_restore`, `espwifi_sendmessage`, `espwifi_setmode`, `espwifi_setpuredatamode` |
| 410 | ESP-BLE | v0.0.2 | 25 | `espble_adv_start`, `espble_adv_stop`, `espble_begin`, `espble_check`, `espble_checkmessage`, `espble_exitsppmode`, `espble_gatts_indicate`, `espble_gatts_notify`, `espble_gatts_set_attr`, `espble_gatts_set_attrdesc`, `espble_gatts_start`, `espble_getcharid`, `espble_getclientaddr`, `espble_getmessage`, `espble_getserverid`, `espble_getstate`, `espble_hidinit`, `espble_hidsendkb`, `espble_hidsendmus`, `espble_reset`, `espble_restore`, `espble_set_adv_data`, `espble_set_name`, `espble_setmode`, `espble_setsppmode` |
| 416 | cJSON | v0.0.2 | 20 | `asr_cjson_addfalsetoobject`, `asr_cjson_additemtoarray`, `asr_cjson_additemtoobject`, `asr_cjson_addnumbertoobject`, `asr_cjson_addstringtoobject`, `asr_cjson_addtruetoobject`, `asr_cjson_createarray`, `asr_cjson_createdoublearray`, `asr_cjson_createintarray`, `asr_cjson_createobject`, `asr_cjson_delete`, `asr_cjson_get`, `asr_cjson_getarrayitem`, `asr_cjson_getarraysize`, `asr_cjson_getobjectitem_data`, `asr_cjson_getobjectitem_obj`, `asr_cjson_init`, `asr_cjson_parse`, `asr_cjson_parse_result`, `asr_cjson_print` |
| 417 | MiBox | v0.0.1 | 3 | `ir_mibox_begin`, `ir_mibox_send`, `ir_mibox_send_repeat` |
| 418 | DNN类别 | v0.0.2 | 1 | `asr_dnn` |
| 431 | WS2812__A | v0.0.8 | 14 | `asr_ws2812_a_pixel_clear`, `asr_ws2812_a_pixel_init`, `asr_ws2812_a_pixel_set_all_color`, `asr_ws2812_a_pixel_set_all_color2`, `asr_ws2812_a_pixel_set_color`, `asr_ws2812_a_pixel_set_color2`, `asr_ws2812_a_pixel_show`, `asr_ws2812_a_rainbow`, `asr_ws2812_a_rainbow2`, `asr_ws2812_a_rainbow3`, `asr_ws2812_a_rainbowcycle`, `asr_ws2812_a_rainbowcycle2`, `asr_ws2812_a_rainbowcycle3`, `asr_ws2812_a_setbrightness` |
| 433 | 播放语音ID | v0.0.1 | 2 | `play_audio`, `play_audio_int` |
| 446 | 天问红外学习库 | v0.0.5 | 14 | `ar_return_id`, `ir_data_init_code`, `ir_data_init_setup`, `ir_learn`, `ir_learn_data_save`, `ir_learn_driver_asr`, `ir_learn_driver_dev`, `ir_learn_driver_key`, `ir_learn_init`, `ir_learn_return`, `ir_learn_return_data`, `ir_learn_send`, `learn_value_id`, `tv_learn_send` |
| 457 | [MIDI]无源蜂咛器 | v0.01 | 10 | `midi_beat0`, `midi_beat1`, `midi_demo_0`, `midi_demo_1`, `midi_demo_2`, `midi_demo_3`, `midi_demo_4`, `midi_diy`, `midi_init`, `midi_play` |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 464 | [WS2812]彩灯 | v0.01 | 25 | `del_app`, `delay`, `new_app`, `ws2812_all_hsv`, `ws2812_all_set`, `ws2812_clear`, `ws2812_demo_0`, `ws2812_demo_1`, `ws2812_demo_10`, `ws2812_demo_11`, `ws2812_demo_12`, `ws2812_demo_13`, `ws2812_demo_2`, `ws2812_demo_3`, `ws2812_demo_4`, `ws2812_demo_5`, `ws2812_demo_6`, `ws2812_demo_7`, `ws2812_demo_8`, `ws2812_demo_9`, `ws2812_init`, `ws2812_set_bright`, `ws2812_set_hsv`, `ws2812_set_one`, `ws2812_show` |
| 469 | ESP-WIFI-EX | v0.0.1 | 32 | `espwifi_ex_begin`, `espwifi_ex_check`, `espwifi_ex_checkconfigmessage`, `espwifi_ex_checkmessage`, `espwifi_ex_closesmartconfig`, `espwifi_ex_closewebconfig`, `espwifi_ex_connectap`, `espwifi_ex_connectserver`, `espwifi_ex_exitpuredatamode`, `espwifi_ex_freertos_vtaskcreate`, `espwifi_ex_getcwlap`, `espwifi_ex_getgmr`, `espwifi_ex_getip`, `espwifi_ex_getmessage`, `espwifi_ex_getstate`, `espwifi_ex_gettopicname`, `espwifi_ex_http_get`, `espwifi_ex_http_post`, `espwifi_ex_mqttclean`, `espwifi_ex_mqttclient`, `espwifi_ex_mqttconnect`, `espwifi_ex_mqttpublish`, `espwifi_ex_mqttsubscribe`, `espwifi_ex_mqttunsubscribe`, `espwifi_ex_null`, `espwifi_ex_opensmartconfig`, `espwifi_ex_openwebconfig`, `espwifi_ex_reset`, `espwifi_ex_restore`, `espwifi_ex_sendmessage`, `espwifi_ex_setmode`, `espwifi_ex_setpuredatamode` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 478 | GC9A01A | v0.0.1 | 21 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_print`, `gc9a01a_rgb_gbr_order`, `gc9a01a_roundrect`, `gc9a01a_set_direction`, `gc9a01a_setbgmode`, `gc9a01a_setcursor`, `gc9a01a_settextcolor`, `gc9a01a_settextsize`, `gc9a01a_setwrap`, `gc9a01a_show_qrcode`, `gc9a01a_showfont`, `gc9a01a_showpicture`, `gc9a01a_soft_init`, `gc9a01a_triangle` |
| 482 | 打开LED | v0.0.1 | 1 | `zd` |
| 483 | WNIIC | v0.0.1 | 6 | `wniic_begin`, `wniic_read`, `wniic_read_one_byte`, `wniic_twbuf`, `wniic_write`, `wniic_write_one_byte` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 487 | [ASRPRO拓展板]工程分享 | v0.01 | 3 | `asr_demo`, `asr_img`, `asr_pcb` |
| 488 | DS1302实时时钟 | v0.0.1 | 5 | `ds1302_init`, `ds1302_read_rtc`, `ds1302_set_rtc`, `ds1302_set_rtc_t`, `read_time` |
| 490 | I2C | v0.0.3 | 6 | `ksoftiic_init`, `ksoftiic_read`, `ksoftiic_restart`, `ksoftiic_start`, `ksoftiic_stop`, `ksoftiic_write` |
| 493 | 1602液晶屏 | v0.0.2 | 12 | `asr_liquidcrystal_backlight`, `asr_liquidcrystal_begin`, `asr_liquidcrystal_blink_off`, `asr_liquidcrystal_blink_on`, `asr_liquidcrystal_clear`, `asr_liquidcrystal_cursor_off`, `asr_liquidcrystal_cursor_on`, `asr_liquidcrystal_display`, `asr_liquidcrystal_nobacklight`, `asr_liquidcrystal_nodisplay`, `asr_liquidcrystal_printstr`, `asr_liquidcrystal_setcursor` |
| 501 | 数码管直驱库 | v0.0.2 | 7 | `display_xiaoshu`, `shumaguan_clear`, `shumaguan_dian`, `shumaguan_displaybit`, `shumaguan_displayzhengshu`, `shumaguan_init`, `shumaguan_shaomiao` |
| 511 | HC595控制 | v0.0.2 | 6 | `asr__hc595_send_x_y`, `asr_hc595_qingchu_`, `asr_hc595_sendarr_`, `asr_hc595_sendbit_`, `asr_hc595_sendbyte_`, `asr_hc595init_` |
| 512 | My_IR | v0.0.2 | 8 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec`, `irsendrev_send_raw` |
| 523 | 红外学习简易库 | v0.0.6 | 20 | `ar_return_id`, `ir_data_init_code`, `ir_data_init_setup`, `ir_learn`, `ir_learn_air`, `ir_learn_air_1`, `ir_learn_air_callback`, `ir_learn_data_save`, `ir_learn_deal_asr_msg`, `ir_learn_driver_asr_new`, `ir_learn_driver_dev_new`, `ir_learn_driver_key_new`, `ir_learn_init_new`, `ir_learn_ir_callback`, `ir_learn_return`, `ir_learn_return_data`, `ir_learn_send`, `ir_learn_send_command`, `learn_value_id`, `tv_learn_send` |
| 534 | OLED12864 | v0.0.2 | 12 | `oled12864_clear_hd`, `oled12864_display_hd`, `oled12864_init_hd`, `oled12864_show_bmp_hd`, `oled12864_show_char_hd`, `oled12864_show_circle_hd`, `oled12864_show_float_hd`, `oled12864_show_font_hd`, `oled12864_show_line_hd`, `oled12864_show_num_hd`, `oled12864_show_string_hd`, `oled12864_show_triangel_hd` |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 540 | ST7789 | v0.0.3 | 23 | `set_direction_n`, `st7789_80_init`, `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_drawcircle`, `st7789_drawline`, `st7789_drawpoint`, `st7789_drawrect`, `st7789_print`, `st7789_roundrect`, `st7789_set_direction`, `st7789_set_rgb`, `st7789_setbgmode`, `st7789_setcursor`, `st7789_settextcolor`, `st7789_settextsize`, `st7789_setwrap`, `st7789_showfont`, `st7789_showpicture`, `st7789_showqrcode`, `st7789_soft_init`, `st7789_triangle` |
| 546 | 1602液晶屏 | v0.0.1 | 18 | `liquidcrysta_clear_v103`, `liquidcrysta_init_v103`, `liquidcrysta_show_char_v103`, `liquidcrysta_show_float_v103`, `liquidcrysta_show_num_v103`, `liquidcrysta_show_string_v103`, `v103_liquidcrystal_backlight`, `v103_liquidcrystal_begin`, `v103_liquidcrystal_blink_off`, `v103_liquidcrystal_blink_on`, `v103_liquidcrystal_clear`, `v103_liquidcrystal_cursor_off`, `v103_liquidcrystal_cursor_on`, `v103_liquidcrystal_display`, `v103_liquidcrystal_nobacklight`, `v103_liquidcrystal_nodisplay`, `v103_liquidcrystal_printstr`, `v103_liquidcrystal_setcursor` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 560 | SH1106 | v0.0.2 | 17 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_init_har`, `ssd1106_print`, `ssd1106_roundrect`, `ssd1106_set_text_color`, `ssd1106_setcursor`, `ssd1106_settextsize`, `ssd1106_setwrap`, `ssd1106_showfont`, `ssd1106_showpicture`, `ssd1106_triangle` |
| 564 | NRF24L01 | v0.0.1 | 16 | `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_name`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_num`, `nrf24l01_radio_rx_read`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_rx_str`, `nrf24l01_radio_softspi_init`, `nrf24l01_radio_tx_add`, `nrf24l01_radio_tx_ch`, `nrf24l01_radio_tx_name`, `nrf24l01_radio_tx_nbyte`, `nrf24l01_radio_tx_num`, `nrf24l01_radio_tx_setup`, `nrf24l01_radio_tx_str` |
| 571 | LB语音基础库 | v2.0.4 | 8 | `lb_yu_yin_ciss_get`, `lb_yu_yin_gpio_super`, `lb_yu_yin_task_boxa`, `lb_yu_yin_task_queue_receive`, `lb_yu_yin_task_queue_receive_new`, `lb_yu_yin_task_queue_send`, `lbm11_yuyinbobaoidjiudi`, `lbm1a_yuyingongyongid_array` |
| 576 | 获取脉冲宽度 | v0.0.1 | 1 | `pulsewidth_getwidth` |
| 577 | 获取脉冲宽度 | v0.0.2 | 1 | `pulsewidth_getwidth_1` |
| 578 | smarthome | v0.0.2 | 1 | `smarthome` |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 584 | [WS2812]333 | v0.01 | 1 | `ws2812_demo_33` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do`, `lb_mfb_countdown_get`, `lb_mfb_countdown_set`, `lb_mfc_superstring_geta`, `lb_mfc_superstring_init`, `lb_mfc_superstring_qa`, `lb_mfc_superstring_savea`, `lb_prg_ctrii_count_box`, `lbmfa_luoji_x_to_y` |
| 591 | W25QXX | v0.0.1 | 10 | `id_control`, `id_read`, `w25q_soft_init`, `w25qx_eraseblock`, `w25qx_erasechip`, `w25qx_erasesector`, `w25qx_powerdown`, `w25qx_read`, `w25qx_write`, `wakeup` |
| 597 | MAX6675 | v0.0.1 | 3 | `max6675_read_reg_`, `max6675_read_temp_`, `max6675_softspi_init_` |
| 598 | VL53L0X | v0.0.1 | 1 | `vl53l0x_readrangesinglemillimeters` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 607 | MAX31865 | v0.0.1 | 9 | `max31865_autoconvert`, `max31865_clearfault`, `max31865_enable50hz`, `max31865_enablebias`, `max31865_readfault`, `max31865_readrtd`, `max31865_setwires`, `max31865_softspi_init`, `max31865_temperature` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 609 | 射频模块收发库 | v0.0.1 | 18 | `rf_receive_init`, `rf_receive_pin_available`, `rf_receive_pin_disable`, `rf_receive_pin_enable`, `rf_receive_pin_received_bit_length`, `rf_receive_pin_received_delay`, `rf_receive_pin_received_protocol`, `rf_receive_pin_received_rawdata`, `rf_receive_pin_received_value`, `rf_receive_pin_reset_available`, `rf_receive_pin_set_receive_tolerance`, `rf_transmit_init`, `rf_transmit_pin_send_1527`, `rf_transmit_pin_send_2262`, `rf_transmit_pin_send_dooya`, `rf_transmit_pin_send_dooya_cmd`, `rf_transmit_pin_send_dooya_control`, `rf_transmit_pin_send_dooya_match_code` |
| 613 |   位运算 | v0.0.3 | 8 | `add_ope`, `add_wise`, `and_ope`, `and_wise`, `or_ope`, `or_wise`, `sub_ope`, `sub_wise` |
| 617 | 程序转向控制 | v0.01 | 5 | `break`, `goto_mark`, `goto_pro`, `return_0`, `return_1` |
| 618 | NTC温度传感器 | v0.01 | 4 | `ntcxx_init`, `readfahrenheit`, `readkelvin`, `readtemper` |
| 623 | 宏定义 | v0.0.3 | 3 | `define_char`, `define_name`, `define_name2` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie`, `wt_uintwei_du`, `wt_uintwei_xie`, `wt_wanneng`, `wt_wanneng1`, `wt_wanneng2`, `wt_zhushi_1`, `wt_zhushi_2`, `wt_zijia_a`, `wt_zijia_b`, `wt_zijia_c`, `wt_zijia_d` |
| 627 | 语音合成 | v0.01 | 10 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_ring`, `tts_speed`, `tts_tone`, `tts_volume` |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes`, `unioninits`, `wnnhs`, `wnnhsr`, `wnnhsrbak`, `wnnhsrun`, `yiweicc` |
| 636 | BMP280（ASR版） | v0.0.2 | 1 | `bmp280_begin` |
| 637 | PCA9554扩展引脚库 | v0.0.1 | 4 | `pca9554_digitalread`, `pca9554_digitalwrite`, `pca9554_init`, `pca9554_pinmode` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 642 | ASR_RC522 | v0.0.1 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select`, `rc522_pcd_value`, `rc522_pcd_write` |
| 650 | 软件IIC | v0.04 | 6 | `ksoftiic_init`, `ksoftiic_read`, `ksoftiic_restart`, `ksoftiic_start`, `ksoftiic_stop`, `ksoftiic_write` |
| 652 | 字符串自用库 | v0.0.3 | 6 | `freecharpoint`, `insertnull`, `inttocharpoint`, `isstringequals`, `newglobalcharpointtypevalue`, `newlocalcharpointtypevalue` |
| 657 | 激光测距TOF250_IIC库 | v0.0.1 | 1 | `tof250_iic_getdist` |
| 658 | 超声波 | v0.0.2 | 1 | `csb` |
| 660 | 播音 | v0.0.3 | 5 | `bo_shen`, `bo_shen2`, `bo_shen3`, `bo_shen5`, `bo_shen_int` |
| 667 | 傅里叶转换 | v0.0.1 | 1 | `wood_fft` |
| 671 | 记事本1.1 | v0.0.1 | 1 | `tm` |
| 687 | pca9685 | v0.0.2 | 1 | `pca9685` |
| 716 | 字符串自用库 | v0.0.4 | 6 | `freecharpoint`, `insertnull`, `inttocharpoint`, `isstringequals`, `newglobalcharpointtypevalue`, `newlocalcharpointtypevalue` |
| 725 | 同步舵机（延时控制） | v0.0.2 | 2 | `1`, `222` |
| 729 | mpu6050 | v0.01 | 2 | `yx69017_int`, `yx69017_juli` |
| 730 | 自学习语音 | v1.0.0 | 1 | `zixuexi` |
| 731 | MIDI | v0.0.1 | 0 |  |
| 733 | 人体识别传感器 | v0.0.1 | 2 | `501`, `hc` |
| 734 | sht40 | v0.0.2 | 1 | `sht40` |
| 743 | 天气语音 | v0.01 | 1 | `asr_keyword_detect` |
| 744 | 猜谜游戏 | v0.01 | 4 | `riddle_game`, `riddle_game_check`, `riddle_game_end`, `riddle_game_start` |
| 745 | 文本处理 | v0.0.3 | 1 | `wenbensr` |
| 749 | SC7A20H传感器库 | v0.0.9 | 6 | `get_x`, `get_y`, `get_z`, `sc7a20h_id`, `sc7a20h_init`, `sc7a20h_readxyz` |
| 750 | DFRobot_syn6288 | v0.9 | 2 | `cc`, `jj` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 753 | 非阻塞等待 | v0.9 | 1 | `q` |
| 754 | 天问人工智能 | v0.13 | 1 | `z` |
| 755 | TouchTFT | v0.10 | 10 | `begin`, `draw_now`, `newbutton`, `newpross`, `newslide`, `read_slide`, `readbutton`, `show_warring`, `updatepross`, `writeqhcode` |
| 756 | 天问 | v0.13.8 | 1 | `twen` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 780 | MAX98357测试 | v1.0.00 | 6 | `sdcard_begin`, `sdcard_dis_select`, `sdcard_get_sector_count`, `sdcard_read_disk`, `sdcard_select`, `sdcard_write_disk` |
| 782 | DNN类别（ASREASY专用） | v0.0.1 | 1 | `asr_dnn_asreasy` |
| 783 | 播放串口语音 | v0.0.1 | 2 | `customserialvoice1`, `init_serial_voice` |
| 784 | ASRPRO语音合成 | v0.0.3 | 1 | `asrpro_yuyinhecheng` |
| 790 | 好搭智眼Pro | v0.0.1 | 27 | `haodaaipro_card_recognizer_enum`, `haodaaipro_card_recognizer_get`, `haodaaipro_classifier_enum`, `haodaaipro_classifier_get`, `haodaaipro_color_recognizer_enum`, `haodaaipro_color_recognizer_get`, `haodaaipro_color_recognizer_set`, `haodaaipro_color_recognizer_set_num`, `haodaaipro_custom_get`, `haodaaipro_face_recognizer_get`, `haodaaipro_face_recognizer_set`, `haodaaipro_find_apriltags_get`, `haodaaipro_find_blobs_get`, `haodaaipro_find_blobs_set`, `haodaaipro_find_blobs_set_num`, `haodaaipro_find_qrcode_get`, `haodaaipro_find_sport_get`, `haodaaipro_get_result`, `haodaaipro_get_result_num`, `haodaaipro_hand_keys_detection_get`, `haodaaipro_init_soft_iic`, `haodaaipro_line_tracking_get`, `haodaaipro_ocr_get`, `haodaaipro_pose_detection_get`, `haodaaipro_self_learning_get`, `haodaaipro_visionbegin`, `haodaaipro_waitdevicereadyok` |
| 808 | TW-TTS语音合成模块 | v0.01 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring`, `tts_speed`, `tts_state`, `tts_tone`, `tts_volume` |
| 833 | 动态数组集合 | v0.0.3 | 15 | `data_vector_empty`, `data_vector_get`, `data_vector_get_from`, `data_vector_iterator_begin`, `data_vector_iterator_end`, `data_vector_length`, `declare_vector`, `declare_vector_assignment`, `declare_vector_iterator_assignment`, `fun_vector_add`, `fun_vector_clear`, `fun_vector_for`, `fun_vector_remove`, `fun_vector_remove_end`, `fun_vector_remove_first` |
| 834 | 映射表集合 | v0.0.1 | 13 | `data_map_count`, `data_map_empty`, `data_map_get`, `data_map_iterator`, `data_map_length`, `declare_map_iterator_assignment`, `declare_map_var`, `declare_map_var_assignment`, `fun_map_add`, `fun_map_for`, `map_clear`, `map_remove`, `map_remove_iterator` |
| 835 | 字符串工具 | v0.0.2 | 7 | `data_blank`, `data_contains`, `data_empty`, `data_split_string_by_delimiter`, `data_sub_string`, `data_sub_string_rannge`, `fun_trim_string` |
| 836 | 状态位工具 | v0.0.1 | 6 | `data_flag_has`, `declare_flag_val_assignment`, `declare_flag_var`, `declare_flag_var_assignment`, `fun_flag_add`, `fun_flag_remove` |
| 846 | 音量设置 | v0.0.1 | 1 | `setvolumemode` |
| 847 | JX90614红外测温传感器 | v0.0.1 | 2 | `jx90614_get_temp`, `jx90614_init` |
| 881 | MLX90614红外测温传感器 | v1.0.0 | 2 | `mlx90614_get_temp`, `mlx90614_init` |
| 892 | VL6180X 激光测距传感器 | v0.0.1 | 0 |  |
| 899 | MAX7219点阵屏 | v1.0.0 | 10 | `max7219_arrow`, `max7219_check`, `max7219_clear`, `max7219_exclaim`, `max7219_heart`, `max7219_init`, `max7219_number`, `max7219_pins`, `max7219_sad`, `max7219_smile` |
| 900 | LED继电器控制 | v0.01 | 1 | `asr_init` |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 905 | 红外线 | v0.02 | 3 | `io_pin`, `ir_init`, `ir_read` |
| 910 | 手势传感器 | v0.0.1 | 0 |  |
| 952 | 双频收发射频 | v0.0.1 | 0 |  |
| 953 | MPU6050 | v0.0.1 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int`, `include_sys_int`, `io_int`, `kong`, `quanju_int`, `shuzu_i`, `shuzu_int`, `static_int`, `xxx1_init`, `xxx2_init` |
| 960 | 我的INA226 | v0.0.0 | 1 | `asrpro_my_lina226` |
| 961 | 2272接收 | v0.0.1 | 0 |  |
| 964 | INA226电流电压功率检测 | v0.0.2 | 4 | `ina226_check`, `ina226_init`, `ina226_read`, `ina226_set_alarm` |
| 965 | P2.5颗粒模块（SY210） | v0.0.4 | 2 | `asrpro_sy210_init`, `asrpro_sy210_shuju` |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 971 | 人体存在雷达 | v0.0.1 | 0 |  |
| 972 | PCF857512c16路扩展库 | v0.0.2 | 5 | `derwn`, `jsya`, `saeh`, `zswqe`, `zxcv` |
| 973 | 串口转发 | v0.0.1 | 0 |  |
| 975 | 舵机速度控制 | v0.0.1 | 0 |  |
| 978 | AHT30温湿度传感器 | v0.0.1 | 2 | `aht30_init`, `aht30_read` |
| 980 | 金属舵机MG90S | v0.0.1 | 0 |  |
| 981 | AHT25温湿度传感器 | v0.0.1 | 0 |  |
| 983 | BH1750光照传感器 | v0.3.0 | 3 | `bh1750_check`, `bh1750_init`, `bh1750_read` |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 989 | ILI9341 | v0.0.3 | 22 | `ili9341_clear`, `ili9341_color`, `ili9341_color_block`, `ili9341_drawcircle`, `ili9341_drawline`, `ili9341_drawpoint`, `ili9341_drawrect`, `ili9341_print`, `ili9341_roundrect`, `ili9341_set_direction`, `ili9341_set_direction_n`, `ili9341_set_rgb`, `ili9341_setbgmode`, `ili9341_setcursor`, `ili9341_settextcolor`, `ili9341_settextsize`, `ili9341_setwrap`, `ili9341_showfont`, `ili9341_showpicture`, `ili9341_showqrcode`, `ili9341_soft_init`, `ili9341_triangle` |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1009 | 2io_4键矩阵 | v0.0.1 | 0 |  |
| 1010 | 舵机设置 | v1.0.0 | 1 | `stc8_my_servo_init` |
| 1014 | 方舟AKRLED595 sm451006n | v0.0.1 | 0 |  |
| 1019 | SHT40温湿度传感器 | v1.4.0 | 2 | `sht40_init`, `sht40_read` |
| 1022 | 识别标识ID | v0.0.1 | 0 |  |
| 1026 | 302 | v0.0.1 | 0 |  |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |
