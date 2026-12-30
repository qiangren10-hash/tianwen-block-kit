# 44 - 官方库市场全景·全板型

> 逆向自官方接口 twenblock_library_action.php getLibraryList（免登录，813 库全量）。
> 每库的块 type 清单来自市场元数据内嵌工具箱 XML；下拉取值与 C 代码见 43/45 号明细。
> 板型核心名沿用接口原值（edittype）。按板型分组，块数列是该库收录的积木块数量。

## STC8（stc8）— 213 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 19 | TM1650 | v0.0.4 | 7 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_clear`, `tm1650_display`, `tm1650_displaybit`, `tm1650_init` |
| 64 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_clear`, `tm1637_displaybit`, `tm1637_displaynum`, `tm1637_displaytime`, `tm1637_init` |
| 66 | VL53L0X | v0.0.2 | 2 | `vl53l0x_init`, `vl53l0x_read_range_single_millimeters` |
| 67 | RC522 | v0.0.3 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 71 | OLED12864 | v0.0.6 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 85 | 小夜灯 | v0.0.7 | 16 | `night_lamp_count`, `night_lamp_init`, `night_lamp_ir_key_clear`, `night_lamp_ir_rec_flag`, `night_lamp_ir_rec_flag_clear`, `night_lamp_ircode`, `night_lamp_key_code`, `night_lamp_key_handle` … |
| 90 | 长短按键状态 | v0.0.2 | 6 | `bluekey_count`, `bluekey_init`, `bluekey_scan`, `bluekey_type`, `bluekey_type_def`, `bluekey_type_set` |
| 94 | HT1621 | v0.0.2 | 4 | `ht1621_clear`, `ht1621_init`, `ht1621_wr_all_data`, `ht1621_wr_one_data` |
| 95 | STC8G-SOP8模块 | v0.0.3 | 4 | `adc_8pin_read`, `adc_init_8pin`, `xxx1_init`, `xxx2_init` |
| 97 | BMP280 | v0.0.5 | 2 | `bmp280_init`, `bmp280_read` |
| 98 | HX711 | v0.0.4 | 4 | `hx711_get_gross_weight`, `hx711_get_net_weight`, `hx711_init`, `hx711_read_count` |
| 99 | PCF8591 | v0.0.3 | 3 | `pcf8591_analog_read`, `pcf8591_analog_write`, `pcf8591_init` |
| 101 | STC8G_PCA | v0.0.2 | 3 | `pca_counter_init`, `pca_init`, `pca_updatepwm` |
| 102 | 1602液晶屏 | v0.0.5 | 6 | `liquidcrysta_clear`, `liquidcrysta_init`, `liquidcrysta_show_char`, `liquidcrysta_show_float`, `liquidcrysta_show_num`, `liquidcrysta_show_string` |
| 103 | NOKIA5110 | v0.0.4 | 14 | `nokia5110_clear`, `nokia5110_display`, `nokia5110_fill`, `nokia5110_init`, `nokia5110_show_bmp`, `nokia5110_show_char`, `nokia5110_show_circle`, `nokia5110_show_float` … |
| 106 | NRF24L01 | v0.0.5 | 9 | `nrf24l01_radio_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_tx_add`, `nrf24l01_radio_tx_ch`, `nrf24l01_radio_tx_nbyte` … |
| 107 | DHTXX | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 108 | AT24CXX | v0.0.3 | 5 | `at24cxx_init`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 110 | DS3231 | v0.0.5 | 12 | `ds3231_clear_int_status`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 113 | LCD12864_KS0108 | v0.0.2 | 10 | `lcd12864_clear_ks0108`, `lcd12864_display_ks0108`, `lcd12864_init_ks0108`, `lcd12864_show_char_ks0108`, `lcd12864_show_float_ks0108`, `lcd12864_show_font_ks0108`, `lcd12864_show_num_ks0108`, `lcd12864_show_string_ks0108` … |
| 114 | MAX6675 | v0.0.3 | 4 | `max6675_init`, `max6675_read_temp`, `xxx1_init`, `xxx2_init` |
| 134 | modbus_master | v0.0.3 | 11 | `mbmasterinit`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil`, `mbmasterreqwritecoil_s` … |
| 135 | modbus_slave | v0.0.2 | 21 | `embenable`, `embinit`, `embpoll`, `mb_func_enabled`, `mbdiscnum`, `mbrcoilsnum`, `mbregholdnum`, `mbreginnum` … |
| 136 | STC8A_PWM | v0.0.1 | 4 | `pwm15_duty`, `pwm15_duty_max`, `pwm15_freq`, `pwm15_init` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 139 | 小工具补充集合 | v0.0.8 | 27 | `adc_js1`, `adp_js`, `diaodian_huanxin`, `float_char`, `includ_6`, `include_1`, `include_2`, `insertionsort_int` … |
| 140 | OLED12864补全图形部分 | v0.0.4 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 141 | ST7567驱动的LCD屏 | v0.04 | 14 | `st7567_lcd_clear`, `st7567_lcd_display`, `st7567_lcd_init`, `st7567_lcd_show_bmp`, `st7567_lcd_show_char`, `st7567_lcd_show_circle`, `st7567_lcd_show_float`, `st7567_lcd_show_font` … |
| 142 | HC165输入扩展库 | v0.0.3 | 5 | `hc165_dudingshu`, `hc165_dudingwei`, `hc165_dushuzu`, `hc165_duwei`, `hc165_int` |
| 143 | HC595输出扩展库 | v0.0.4 | 5 | `hc595_fashuzu`, `hc595_int`, `hc595_read`, `hc595_zhidingshu`, `hc595_zhidingwei` |
| 145 | OLED简易库 | v0.02 | 14 | `oledj_clear`, `oledj_clearx`, `oledj_display_off`, `oledj_display_on`, `oledj_drawbmp`, `oledj_init`, `oledj_liangdu`, `oledj_show_char` … |
| 185 | ModbusMaster | v0.0.2 | 12 | `mbmasterinit`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil`, `mbmasterreqwritecoil_s` … |
| 186 | ModbusSlave | v0.0.3 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslavepoll`, `mbslavesetcoil`, `mbslavesetdisc` … |
| 226 | HT1621_LCD | v0.0.1 | 7 | `ht1621_lcd_clear`, `ht1621_lcd_clear_bit`, `ht1621_lcd_display_bit`, `ht1621_lcd_display_float`, `ht1621_lcd_display_num`, `ht1621_lcd_display_time`, `ht1621_lcd_init` |
| 229 | PCF8563 | v0.0.3 | 11 | `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_init1`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 260 | 全彩RGBW | v0.0.2 | 9 | `rgbw_qingchu1`, `rgbw_qingchu2`, `rgbw_show`, `stc8_rgbw_qingchu`, `stc8_rgbw_rainbow`, `stc8_rgbw_rainbowcycle`, `stc8_rgbw_set_color`, `stc8_rgbw_setbrightness` … |
| 261 | 28BYJ-48步进电机控制 | v1.0 | 8 | `chax_buzhuan`, `chax_zhuangt`, `chax_zhuansu`, `chax_zhuanxiang`, `dingshi_chuli`, `shez_buzhuan`, `shez_kongzhi`, `shez_zhuansu` |
| 263 | 工作频率设置 | v0.0.2 | 1 | `stc32g_set_irc` |
| 264 | 工作频率设置 | v0.0.2 | 1 | `stc32g_set_irc` |
| 265 | 时间片轮询任务库 | v0.06 | 5 | `lunxun_dingshi`, `lunxun_du`, `lunxun_interval`, `lunxun_on`, `lunxun_renwu` |
| 266 | ST7735S串口TFT屏驱动库 | v0.05 | 14 | `st7735s_draw_line`, `st7735s_tft_clear`, `st7735s_tft_draw_triangel`, `st7735s_tft_gui_drawpoint`, `st7735s_tft_init`, `st7735s_tft_show_bmp`, `st7735s_tft_show_char`, `st7735s_tft_show_circle` … |
| 268 | SSD1306 | v0.0.7 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 275 | TM1637_6位显示 | v0.0.3 | 5 | `tm1637_6bit_clear_f`, `tm1637_6bit_displaybit_f`, `tm1637_6bit_displaynum_f`, `tm1637_6bit_displaytime_f`, `tm1637_6bit_init_f` |
| 283 | 扫描IIC | v0.0.3 | 3 | `stc8_iicsaomiao_iic`, `stc8_my_saomiao`, `stc8_printf` |
| 284 | TM1638 | v0.0.1 | 9 | `pins_digital`, `tm1638_clear`, `tm1638_displayfloat`, `tm1638_displaynum`, `tm1638_displaynumatbit`, `tm1638_init`, `tm1638_read_key`, `xxx1_init` … |
| 285 | SHTC3温湿度模块 | v0.03 | 2 | `shtc3_init`, `shtc3_read` |
| 287 | 矩阵键盘扫描库 | v0.02 | 5 | `key_jianzhibianl`, `key_jisuanzhi`, `key_pyingjiao`, `key_shuoming`, `key_syingjiao` |
| 290 | 红外NEC编码接收库 | v0.0.1 | 5 | `ir_available`, `ir_recv`, `ir_recv_addr`, `ir_recv_begin`, `ir_recv_callback` |
| 292 | 8位MAX7219数码管 | v0.0.2 | 8 | `init_max7219`, `liangdu`, `max7219_float`, `max7219_time1`, `max7219_time2`, `qingchu`, `smg_display_num`, `write_max7219` |
| 294 | 编程辅助_沿操作 | v0.0.2 | 4 | `pcon_pd`, `yan_mo_kuai`, `yan_s`, `yan_x` |
| 296 | 置位指令 | v0.0.1 | 2 | `zhi_0`, `zhi_1` |
| 299 | ST7735S | v0.0.6 | 21 | `st7735_backlight`, `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_color_mode`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint` … |
| 300 | ST7735串口TFT屏驱动库 | v0.01 | 14 | `st7735_draw_line`, `st7735_tft_clear`, `st7735_tft_draw_triangel`, `st7735_tft_gui_drawpoint`, `st7735_tft_init`, `st7735_tft_show_bmp`, `st7735_tft_show_char`, `st7735_tft_show_circle` … |
| 302 | TB6600步进电机控制器 | v0.0.1 | 10 | `bujin_chax_buzhuan`, `bujin_chax_pai`, `bujin_chax_zhuangt`, `bujin_chax_zhuansu`, `bujin_chax_zhuanxiang`, `bujin_dingshi_chuli`, `bujin_shez_buzhuan`, `bujin_shez_lianzhuan` … |
| 303 | 低功耗库 | v2 | 6 | `auto_freq`, `explain`, `readlvdf`, `s0mode`, `s1shuimian`, `s3shuimian` |
| 308 | 8位数码管 | v0.0.3 | 9 | `hc595_clear`, `hc595_clear_bit`, `hc595_display_bit`, `hc595_nix_display_float`, `hc595_nix_display_num`, `hc595_nix_scan_callback`, `hc595_time1`, `hc595_time2` … |
| 311 | HX710B模块 | v0.0.1 | 3 | `hx710_read`, `stc8_get_weight`, `stc8_init_hx710` |
| 314 | mp3模块 | v0.0.1 | 4 | `mp3_cmd`, `mp3_cmd1`, `mp3_cmd2`, `mp3_init` |
| 317 | YX69017旋转角度传感器 | v0.0.1 | 2 | `yx69017_int`, `yx69017_juli` |
| 318 | RGB_LED库 | v0.0.1 | 2 | `my_led_off`, `my_led_on` |
| 322 | 超级简单的串口 | v0.1.0 | 2 | `s_uart_r`, `s_uart_t` |
| 330 | 数码管 | v0.0.4 | 1 | `led_dis_dir` |
| 331 | 全彩RGB | v0.0.2 | 11 | `stc8_flag`, `stc8_rgb_qingchu`, `stc8_rgb_qingchu1`, `stc8_rgb_qingchu2`, `stc8_rgb_rainbow`, `stc8_rgb_rainbowcycle`, `stc8_rgb_set_color`, `stc8_rgb_setbrightness` … |
| 332 | 按键状态 | v0.0.3 | 2 | `key_x_jisuan`, `key_x_shezhi` |
| 333 | pcf8574 | v2 | 5 | `erp_pcf8574_in`, `erp_pcf8574_mode2`, `erp_pcf8574_out`, `erp_pcf8574_start`, `erp_pcf8574_toggle` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 345 | TM1638按键&数码管 | v0.0.3 | 11 | `stc8_tm1638_mun`, `stc8_tm1638_red_key`, `stc8_tm1638begin`, `stc8_tm1638brightness`, `stc8_tm1638clear`, `stc8_tm1638display_bit`, `stc8_tm1638display_float`, `stc8_tm1638display_num` … |
| 347 | tm1637读取按键 | v0.0.1 | 1 | `tm1637key` |
| 348 | tm1650读取按键 | v0.0.1 | 1 | `tm1650key` |
| 350 | 全彩灯珠 | v0.0.3 | 12 | `stc8_led_flag`, `stc8_led_init`, `stc8_led_qingchu`, `stc8_led_qingchu1`, `stc8_led_qingchu2`, `stc8_led_rainbow`, `stc8_led_rainbowcycle`, `stc8_led_set_color` … |
| 354 | lm全彩灯珠 | v0.0.5 | 12 | `stc8_led_flag`, `stc8_led_init`, `stc8_led_qingchu`, `stc8_led_qingchu1`, `stc8_led_qingchu2`, `stc8_led_rainbow`, `stc8_led_rainbowcycle`, `stc8_led_set_color` … |
| 355 | 无线遥控 | v0.0.1 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_init`, `bluerf_matchcode`, `bluerf_send_number` |
| 356 | 无线接收 | v0.0.2 | 6 | `rf_available`, `rf_bitlen`, `rf_init`, `rf_protocol`, `rf_resetavailable`, `rf_value` |
| 357 | ST7789 | v0.0.5 | 19 | `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_color_mode`, `st7789_direction`, `st7789_draw_circle`, `st7789_draw_img16`, `st7789_draw_line` … |
| 358 | 内部工作频率设置 | v0.0.3 | 1 | `stc8h_b_set_irc` |
| 367 | ST7789彩屏触摸 | v0.0.2 | 5 | `st7789_touch_get_point`, `st7789_touch_get_tp01`, `st7789_touch_get_tp2`, `st7789_touch_init`, `st7789_touch_read_raw_x` |
| 372 | usb库（半成品 | v0.25 | 1 | `usbinit` |
| 373 | 比较器库 | v1.2 | 2 | `cmp9config`, `cmp9youhua` |
| 374 | AHT20 | v1.0.0 | 7 | `aht20_init_f`, `aht20_read_wenshi`, `aht20_while_cptp`, `aht_rst_int`, `aht_status_f`, `read_cal_enable`, `read_status` |
| 375 | SPL06 | v0.0.2 | 6 | `k_continuou`, `k_wendu`, `spl06_init`, `spl06_read`, `spl06_readpid`, `spl06_while` |
| 376 | 数码管直驱库 | v1.0 | 7 | `shumag_clear`, `shumag_dian`, `shumag_display`, `shumag_displaybit`, `shumag_init`, `shumag_shaomiao`, `smg_blink` |
| 377 | NTC值查表均值计算库 | v0.06 | 3 | `chabiao_lvbo`, `chabiao_temp`, `chabiao_tybiao` |
| 378 | 比较器（中断查询）库 | v0.01 | 4 | `cmp_du`, `cmp_interrupt`, `cmp_read`, `cmp_shezhi` |
| 379 | 硬件AHT20 | v0.1.0 | 3 | `hard_r`, `hard_w`, `init_h` |
| 380 | 硬件SPL06 | v0.0.3 | 3 | `har_spl06_init`, `har_spl06_read`, `har_spl06_while` |
| 381 | TM1809 | v0.0.3 | 3 | `stc8_tm1809_init`, `stc8_tm1809_set_color`, `stc8_tm1809_show` |
| 382 | qma7981模拟 | v0.0.2 | 7 | `qma7981_be_init`, `qma7981_new`, `qma7981_read_interrrp`, `qma7981_read_ints`, `qma7981_readby`, `qma7981_readstepc`, `qma7981_start_wakup` |
| 383 | 8H1K08可用的OLED精简库V2.0 | v2.0 | 9 | `stc8h1k08oled_clear`, `stc8h1k08oled_display`, `stc8h1k08oled_init`, `stc8h1k08oled_show_char`, `stc8h1k08oled_show_hz`, `stc8h1k08oled_show_jx`, `stc8h1k08oled_show_num`, `stc8h1k08oled_show_string` … |
| 385 | ADS1115模块 | v0.0.2 | 4 | `stc_ads1115_dianya`, `stc_ads1115_getad`, `stc_ads1115init`, `tongdao` |
| 411 | gps | v0.0.2 | 10 | `gp_whileok`, `gps_gd`, `gps_init`, `gps_read_jw`, `gps_read_numb`, `gps_read_shijian`, `gps_read_usr`, `gps_shuomingshu_dxnb` … |
| 429 | tm1637_6bit读取按键 | v0.0.1 | 1 | `tm1637key_6bit` |
| 430 | OLED0.96和91通用 | v6.6 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 448 | P2.5颗粒模块（SY210） | v0.0.1 | 2 | `sy210_init`, `sy210_shuju` |
| 458 | QMC5883L地磁传感器 | v0.0.1 | 16 | `hmc_setup`, `xmc_continue`, `xmc_imis_xyz`, `xmc_init`, `xmc_read_cichqd`, `xmc_read_id`, `xmc_read_me`, `xmc_read_statata` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 467 | EC11编码器扫描库 | v0.1.5 | 3 | `ec11__jisuan`, `ec11__kuaiman`, `ec11__shezhi` |
| 468 | 免断电下载 | v0.0.0.1 | 3 | `runwhil`, `smmshu`, `uarinit` |
| 472 | 自定义中断 | v0.0.1 | 15 | `int_adc`, `int_c_l`, `int_cmp`, `int_dma`, `int_gpio`, `int_iic`, `int_lcm`, `int_lvd` … |
| 473 | 万能I2C驱动 | v0.0.3 | 20 | `dmaiiccon`, `dmaiicint`, `dmaiicinterr13`, `dmaiicinterr24`, `dmaiicread`, `dmaiicwrite`, `i2c_acks`, `i2c_nacks` … |
| 474 | 软件定时器 | v0.0.2 | 4 | `tim_bool`, `tim_offon`, `tim_run`, `tim_zhuce` |
| 477 | GC9A01A | v0.0.2 | 21 | `gc9a01a_backlight`, `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_color_mode`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint` … |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 486 | 进制转换 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 497 | 触摸按键 | v0.0.2 | 7 | `tk_count`, `tk_gpio`, `tk_init`, `tk_per`, `tk_readkey`, `tk_recall`, `tk_regulate` |
| 498 | LCD19264显示 | v0.0.2 | 7 | `lcd19264_clear`, `lcd19264_drawimage`, `lcd19264_init`, `lcd19264_show_char_drawing`, `lcd19264_show_font`, `lcd19264_show_num_drawing`, `lcd19264_show_string_drawing` |
| 499 | ModbusSlave-ID | v1.0.1 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslavepoll`, `mbslavesetcoil`, `mbslavesetdisc` … |
| 524 | 软定时器 | v0.0.2 | 0 |  |
| 525 | ST7789(spi) | v0.0.4 | 21 | `stc8_st7789_backlight`, `stc8_st7789_clear`, `stc8_st7789_color`, `stc8_st7789_color_block`, `stc8_st7789_color_mode`, `stc8_st7789_drawcircle`, `stc8_st7789_drawline`, `stc8_st7789_drawpoint` … |
| 527 | mmc5603 | v0.0.01 | 9 | `mmc5603_dakai`, `mmc5603_duid`, `mmc5603_dujiaodu`, `mmc5603_dujiaodu_gaosi`, `mmc5603_gsdujiaodu`, `mmc5603_guanbi`, `mmc5603_re_set`, `mmc5603_yun_xing` … |
| 528 | qmc6308 | v0.0.01 | 4 | `qmc6308_duid`, `qmc6308_dujiaodu`, `qmc6308_soft_init`, `qmc6308_up_dat` |
| 529 | qmc6310 | v0.0.1 | 4 | `qmc6310_duid`, `qmc6310_dujiaodu`, `qmc6310_soft_init`, `qmc6310_up_dat` |
| 530 | da213b | v0.0.01 | 6 | `da213b_dakai`, `da213b_duid`, `da213b_dujiaodu`, `da213b_guanbi`, `da213b_soft_init`, `da213b_up_dat` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 541 | HC595四位数码管 | v0.0.2 | 3 | `init_hc595`, `led4_display`, `led4_display2` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 551 | PS2摇杆库(查表版本) | v0.0.2 | 2 | `ps2_x_jisuan001`, `ps2_x_lidu001` |
| 552 | SI5351驱动库 | v0.0.1 | 2 | `stc_si351_init`, `stc_si351_setfre` |
| 554 | 我的PWM | v0.2 | 1 | `pwm` |
| 563 | SH1106 | v0.0.2 | 15 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_draw_circle`, `ssd1106_draw_line`, `ssd1106_draw_pixel`, `ssd1106_draw_rectangle`, `ssd1106_draw_round_rect`, `ssd1106_draw_triangel` … |
| 565 | DS1302实时时钟库 | v0.0.7 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 566 | SHT3X温湿度传感器 | v0.0.1 | 5 | `bsp_sht3xgettempandhumi`, `bsp_sht3xreadmeasurementbuffer`, `bsp_sht3xsoftreset`, `bsp_sht3xstartperiodicmeasurment`, `sht3x_init` |
| 568 | INA226电流功率监控芯片库 | v0.01 | 2 | `ina226_init`, `ina226_read_ivw` |
| 570 | Max7219驱动级联控制 | v0.0.1 | 9 | `init_max7219_ddms`, `init_max7219_display`, `init_max7219_dzx`, `init_max7219_light`, `init_max7219_scanlimit`, `init_max7219_ym`, `write_max7219_control`, `write_max7219_end` … |
| 580 | 紫外线传感器 | v0.0.1 | 1 | `ml8511_init` |
| 581 | PT100测试 | v0.0.2 | 2 | `max31865_test`, `max31865_type` |
| 586 | ST7789彩屏 | v0.0.1 | 20 | `wst7789_clear`, `wst7789_clear_16`, `wst7789_color`, `wst7789_color_block`, `wst7789_color_mode`, `wst7789_direction`, `wst7789_draw_circle`, `wst7789_draw_img16` … |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 611 | 一键开发库 | v0.0.2 | 9 | `ku_baohan`, `ku_kongjiang`, `ku_pintypeisme_define`, `ku_pintypeisme_hongss`, `ku_pintypeisme_include`, `ku_shadowtype`, `ku_values`, `ku_yu_chuli_daima` … |
| 615 | 多路舵机 | v0.02 | 3 | `servo_create`, `servo_init`, `servo_setangle` |
| 619 | CRC校验算法 | v0.0.5 | 1 | `ca_get_sum` |
| 620 | WT588F语音播放芯片 | v0.0.4 | 8 | `wt588f_bofang`, `wt588f_bohao`, `wt588f_init`, `wt588f_mang`, `wt588f_ting`, `wt588f_xiaoshu`, `wt588f_xunhuan`, `wt588f_yinliang` |
| 624 | IMU六轴姿态解算 | v0.0.1 | 2 | `imu_zitai`, `math_imu_yesim` |
| 625 | 卡尔曼滤波 | v0.0.1 | 4 | `kalmaninittt`, `kalmanruntt`, `kalmanzuobiaosta`, `kalmanzuobiaoxyz` |
| 628 | 字符串操作 | v0.0.1 | 1 | `define_char_point` |
| 629 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 640 | I2C从机库 | v0.0.1 | 3 | `iic_slave_reg`, `read_iic_slave_reg`, `slave_iic_init` |
| 643 | 定时器 | v0.0.1 | 0 |  |
| 647 | 位域 | v0.0.2 | 8 | `bit1`, `bit11`, `fuzhi_wei`, `fuzhi_wei1`, `red_wei`, `red_wei1`, `shengning_wei`, `wei` |
| 648 | 初始化RGB引脚 | v1 | 0 |  |
| 654 | 字符处理 | v0.0.3 | 4 | `c51_buffercmp`, `c51_size`, `c51_sting`, `c51_sub_sting` |
| 655 | FIFO缓存 | v0.0.2 | 6 | `stc_fifo_available`, `stc_fifo_init`, `stc_fifo_read`, `stc_fifo_read_all_buf`, `stc_fifo_store_all_char`, `stc_fifo_store_char` |
| 656 | 宏，变量，引脚 | v0.0.2 | 8 | `def_shuoming`, `define_define`, `define_include`, `define_include2`, `elsedefined`, `guileikuang`, `guileikuang2`, `ifdefined` |
| 658 | 超声波 | v0.0.2 | 1 | `csb` |
| 659 | 读写 | v0.0.0 | 2 | `read`, `write` |
| 661 | 595发送程序 | v0.0.1 | 4 | `hc595`, `hc5fs`, `hckai`, `hckguan` |
| 662 | 595发送自建程序 | v0.0.1 | 4 | `hc595int`, `hc5fs`, `hckai`, `hckguan` |
| 663 | ws2812发送自建程序 | v0.0.1 | 5 | `qingling1`, `qingling2`, `ws2812int`, `ws2812send1`, `ws2812send2` |
| 665 | LB文本处理库 | v0.0.3 | 1 | `lb_text_library_value_to_text` |
| 666 | DS1302自建库 | v0.0.1 | 3 | `ds1302int`, `dsread`, `dswrite` |
| 668 | EP0x0000读写自建库 | v0.0.1 | 3 | `eprdu`, `eprq`, `eprxie` |
| 670 | AD模数自建库 | v0.0.1 | 3 | `ad2`, `adp10`, `adp11` |
| 672 | as5601 | v0.0.3 | 4 | `as5601_convertrawangletodegrees`, `as5601_getmagnetstrength`, `as5601_getrawangle`, `as5601_init` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 691 | 铁电存储器 | v0.0.0 | 1 | `fram_init` |
| 694 | ws2812发送自建（无延时）程序 | v0.0.1 | 5 | `qingling11`, `qingling21`, `ws2812int1`, `ws2812send11`, `ws2812send21` |
| 735 | 多线程任务库 | v0.0.2 | 6 | `os_init`, `red_cpuusage`, `red_systick_count`, `task_tim`, `tasktickdly`, `tick_hook` |
| 736 | 射频遥控 | v0.0.2 | 6 | `joyrf_1527_send`, `joyrf_2262_send`, `joyrf_dooya_cmd`, `joyrf_init`, `joyrf_matchcode`, `joyrf_send_number` |
| 738 | ws2025库 | v0.0.1 | 8 | `ws2025`, `ws2025fuzhi`, `ws2025hsvrgb`, `ws2025jianbian`, `ws2025ql`, `ws2025rgbhsv`, `ws2025send`, `ws2025xunhuan` |
| 746 | 595李库 | v0.0.1 | 4 | `hc595li`, `hc5fsli`, `hcjiesu`, `hckaishi` |
| 747 | ws2025李库 | v0.0.1 | 7 | `ws2025fuzhili`, `ws2025jianbianli`, `ws2025li`, `ws2025qlli`, `ws2025rgbhsvli`, `ws2025sendli`, `ws2025xunhuanli` |
| 748 | OLED0.87 | v0.1 | 16 | `ssd1316_clear`, `ssd1316_color`, `ssd1316_display`, `ssd1316_draw_circle`, `ssd1316_draw_line`, `ssd1316_draw_pixel`, `ssd1316_draw_rectangle`, `ssd1316_draw_round_rect` … |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 769 | 舵机 | v0.0.2 | 1 | `servo_write` |
| 777 | 我的常用工具 | v0.1 | 7 | `bianliang`, `wanneng1`, `ys_us`, `ys_us_jq`, `zijia_a`, `zijia_b`, `zijia_c` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 788 | DMX512协议库 | v0.0.1 | 2 | `dmx512_init`, `fdde` |
| 789 | 数据处理 | v0.0.1 | 7 | `uart_data1`, `uart_data2`, `uart_data3`, `uart_data4`, `uart_data5`, `uart_data6`, `uart_data7` |
| 802 | HX712 | v0.0.4 | 4 | `hx712_get_gross_weight`, `hx712_get_net_weight`, `hx712_init`, `hx712_read_count` |
| 803 | TM1635 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1635_clear`, `tm1635_displaybit`, `tm1635_displaynum`, `tm1635_displaytime`, `tm1635_init` |
| 804 | TM16355 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm16355_clear`, `tm16355_displaybit`, `tm16355_displaynum`, `tm16355_displaytime`, `tm16355_init` |
| 811 | TW-TTS语音合成模块 | v0.0.1 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 838 | 我的chali | v0.0.1 | 1 | `chali` |
| 841 | OTTO机器人 | v1.0.0 | 5 | `otto_calibration`, `otto_excute`, `otto_init`, `otto_run`, `otto_set_chassis` |
| 884 | AS5600磁编码器 | v0.0.3 | 4 | `as5600_convertrawangletodegrees`, `as5600_getmagnetstrength`, `as5600_getrawangle`, `as5600_init` |
| 885 | hlw8110 | v0.002 | 1 | `hlw8110` |
| 898 | 蜂鸣器库 | v1.1 | 2 | `buzzer_beep`, `buzzer_tick` |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 907 | 6 | v0.0.2 | 1 | `xxx_init` |
| 947 | LCD字体 | v0.0.1 | 0 |  |
| 954 | MIDI接收库 | v | 0 |  |
| 956 | LCD段码 | v0.0.1 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 959 | ADC采集 | v0.0.1 | 0 |  |
| 962 | USB键盘 | v0.0.1 | 0 |  |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 967 | 雷达加ST7789 | v0.0.1 | 0 |  |
| 969 | ws2812 | v0.0.1 | 0 |  |
| 970 | 沉玉电子LVGL专用库 | v0.0.1 | 0 |  |
| 979 | 1602A | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 995 | tm1637_show | v0.0.1 | 0 |  |
| 996 | 内部存储 | v0.0.1 | 0 |  |
| 997 | 看门狗 | v0.0.1 | 0 |  |
| 998 | stc8T系列自带触摸开关 | v0.0.1 | 0 |  |
| 999 | stc8-64T系列自带触摸开关 | v0.0.1 | 0 |  |
| 1000 | 大电流 80mA LED 数码管自动刷新显示 | v0.0.1 | 0 |  |
| 1004 | HX710C | v0.0.1 | 0 |  |
| 1016 | ak4118 | v0.0.1 | 0 |  |
| 1018 | TB6600步进电机控制器 | v0.1.0 | 13 | `tb6600_chax_buzhuan`, `tb6600_chax_jieduan`, `tb6600_chax_zhuangt`, `tb6600_chax_zhuansu`, `tb6600_chax_zhuanxiang`, `tb6600_chax_zuobiao`, `tb6600_dingshi_chuli`, `tb6600_qidong_huiling` … |
| 1020 | 双组移相PWM | v0.0.1 | 0 |  |
| 1021 | 中值滤波 | v0.0.1 | 0 |  |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |
| 1028 | 红外发射库 | v0.0.1 | 0 |  |
| 1032 | 12bit带基准 | v0.0.1 | 0 |  |
| 1033 | SSD1309芯片 | v0.0.1 | 0 |  |

## ASRPRO（asr_pro）— 167 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 133 | 无线发送-1527 | v0.1.2 | 2 | `rf1527_init`, `rf1527_send` |
| 137 | WS2812 | v0.0.8 | 12 | `asr_ws2812_pixel_clear`, `asr_ws2812_pixel_init`, `asr_ws2812_pixel_set_all_color`, `asr_ws2812_pixel_set_all_color2`, `asr_ws2812_pixel_set_color`, `asr_ws2812_pixel_set_color2`, `asr_ws2812_pixel_set_color2_range`, `asr_ws2812_pixel_set_color_range` … |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 146 | DHTxx | v0.0.6 | 3 | `asr_dhtxx_init`, `asr_dhtxx_readhumidity`, `asr_dhtxx_readtemperature` |
| 147 | 定时器_ASR | v0.0.3 | 5 | `tim_attachinterrupt`, `tim_detachinterrupt`, `tim_disable`, `tim_duty_updata`, `tim_enable` |
| 154 | 舵机 | v0.0.3 | 1 | `servo_write` |
| 155 | DS18B20 | v0.0.3 | 2 | `asr_ds18b20_init`, `asr_ds18b20_readtemperature` |
| 156 | 无线遥控 | v0.1.4 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_dooya_set`, `bluerf_init`, `bluerf_matchcode` |
| 157 | ASR简易库 | v0.0.7 | 14 | `baudrate`, `hz_select`, `pulse_state`, `simpleasr_exit`, `simpleasr_main_io`, `simpleasr_main_pulse`, `simpleasr_main_pwm`, `simpleasr_main_serial` … |
| 159 | ST7735 | v0.0.10 | 1 | `st7735_soft_init` |
| 212 | DS3231 | v0.0.7 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 242 | ASR_EEPROM | v0.0.6 | 6 | `zly188_eeprom_read_data`, `zly188_eeprom_read_data_buf`, `zly188_eeprom_sector_erase`, `zly188_eeprom_write_data`, `zly188_eeprom_write_data_buf`, `zly_eeprom_init` |
| 255 | SSD1306 | v0.0.8 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_hardiic` … |
| 280 | TM1650 | v0.0.3 | 6 | `asr_tm1650_begin`, `asr_tm1650_clear`, `asr_tm1650_clear_bit`, `asr_tm1650_display_bit`, `asr_tm1650_display_num`, `asr_tm1650_display_time` |
| 282 | 超声波 | v0.0.6 | 2 | `ultrasonic_getdistance`, `ultrasonic_getdistance_2` |
| 304 | ASR_PRO_IO | v0.0.3 | 7 | `asr_pro_io`, `asrpro_io_adio`, `asrpro_io_direction`, `asrpro_io_driver_strength`, `asrpro_io_open_drain`, `asrpro_io_pull`, `asrpro_io_set` |
| 305 | MP3模块 | v0.0.4 | 9 | `asr_mp3_cmd`, `asr_mp3_cmd1`, `asr_mp3_cmd2`, `asr_mp3_cmd_sz`, `asr_mp3_cmdzl`, `asr_mp3_dq`, `asr_mp3_dq1`, `asr_mp3_init` … |
| 306 | 串口模块 | v0.0.4 | 2 | `asr_jq8900_cmd`, `asr_jq8900_init` |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite` … |
| 310 | 无线接收 | v0.0.5 | 0 |  |
| 315 | TM1637 | v0.0.5 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `setbrightness`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num` … |
| 316 | IRSendRev | v0.0.2 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 319 | ModbusMaster | v0.0.2 | 11 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil` … |
| 320 | ModbusSlave | v0.0.4 | 19 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil` … |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 338 | LED库 | v0.0.5 | 5 | `asrpro_isa_led_large`, `asrpro_isa_led_medium`, `asrpro_isa_led_off`, `asrpro_isa_led_on`, `asrpro_isa_led_small` |
| 339 | LED亮度库 | v0.0.2 | 3 | `asrpro_hsd_led_gao`, `asrpro_hsd_led_wei`, `asrpro_hsd_led_zhong` |
| 340 | ASR内部数据存储 | v0.0.2 | 4 | `nvdata_delete`, `nvdata_init`, `nvdata_read`, `nvdata_write` |
| 341 | 且歌的LED | v0.0.1 | 1 | `asrpro_qiege_led` |
| 351 | ASR_TM1638 | v0.0.4 | 12 | `asr_digitnums`, `asr_inout_onoff`, `asr_math_number_bit`, `asr_tm1638_board_begin`, `asr_tm1638_board_clear`, `asr_tm1638_board_display_bit`, `asr_tm1638_board_display_float`, `asr_tm1638_board_display_num` … |
| 352 | HC595控制 | v0.0.3 | 2 | `asr_hc595_init`, `asr_hc595_send` |
| 366 | 好搭智眼 | v0.0.4 | 10 | `haodaai_20classes`, `haodaai_begin`, `haodaai_card`, `haodaai_getlabel`, `haodaai_getqrcodevalue`, `haodaai_getresult`, `haodaai_set_algorithm`, `haodaai_set_param_blob` … |
| 371 | freertos库 | v0.0.2 | 39 | `asr_freertos_critical`, `asr_freertos_pvportmalloc`, `asr_freertos_taskfun`, `asr_freertos_uxsemaphoregetcount`, `asr_freertos_vportfree`, `asr_freertos_vportmaxdelay`, `asr_freertos_vtaskcreate`, `asr_freertos_vtaskcreate2` … |
| 387 | ST7789 | v0.0.1 | 21 | `asr_st7789_clear`, `asr_st7789_color`, `asr_st7789_color_block`, `asr_st7789_drawcircle`, `asr_st7789_drawline`, `asr_st7789_drawpoint`, `asr_st7789_drawrect`, `asr_st7789_print` … |
| 409 | ESP-WIFI | v0.0.2 | 25 | `espwifi_begin`, `espwifi_check`, `espwifi_checkmessage`, `espwifi_connectap`, `espwifi_connectserver`, `espwifi_exitpuredatamode`, `espwifi_getcwlap`, `espwifi_getgmr` … |
| 410 | ESP-BLE | v0.0.2 | 25 | `espble_adv_start`, `espble_adv_stop`, `espble_begin`, `espble_check`, `espble_checkmessage`, `espble_exitsppmode`, `espble_gatts_indicate`, `espble_gatts_notify` … |
| 416 | cJSON | v0.0.2 | 20 | `asr_cjson_addfalsetoobject`, `asr_cjson_additemtoarray`, `asr_cjson_additemtoobject`, `asr_cjson_addnumbertoobject`, `asr_cjson_addstringtoobject`, `asr_cjson_addtruetoobject`, `asr_cjson_createarray`, `asr_cjson_createdoublearray` … |
| 417 | MiBox | v0.0.1 | 3 | `ir_mibox_begin`, `ir_mibox_send`, `ir_mibox_send_repeat` |
| 418 | DNN类别 | v0.0.2 | 1 | `asr_dnn` |
| 431 | WS2812__A | v0.0.8 | 14 | `asr_ws2812_a_pixel_clear`, `asr_ws2812_a_pixel_init`, `asr_ws2812_a_pixel_set_all_color`, `asr_ws2812_a_pixel_set_all_color2`, `asr_ws2812_a_pixel_set_color`, `asr_ws2812_a_pixel_set_color2`, `asr_ws2812_a_pixel_show`, `asr_ws2812_a_rainbow` … |
| 433 | 播放语音ID | v0.0.1 | 2 | `play_audio`, `play_audio_int` |
| 446 | 天问红外学习库 | v0.0.5 | 14 | `ar_return_id`, `ir_data_init_code`, `ir_data_init_setup`, `ir_learn`, `ir_learn_data_save`, `ir_learn_driver_asr`, `ir_learn_driver_dev`, `ir_learn_driver_key` … |
| 457 | [MIDI]无源蜂咛器 | v0.01 | 10 | `midi_beat0`, `midi_beat1`, `midi_demo_0`, `midi_demo_1`, `midi_demo_2`, `midi_demo_3`, `midi_demo_4`, `midi_diy` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 464 | [WS2812]彩灯 | v0.01 | 25 | `del_app`, `delay`, `new_app`, `ws2812_all_hsv`, `ws2812_all_set`, `ws2812_clear`, `ws2812_demo_0`, `ws2812_demo_1` … |
| 469 | ESP-WIFI-EX | v0.0.1 | 32 | `espwifi_ex_begin`, `espwifi_ex_check`, `espwifi_ex_checkconfigmessage`, `espwifi_ex_checkmessage`, `espwifi_ex_closesmartconfig`, `espwifi_ex_closewebconfig`, `espwifi_ex_connectap`, `espwifi_ex_connectserver` … |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 478 | GC9A01A | v0.0.1 | 21 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_print` … |
| 482 | 打开LED | v0.0.1 | 1 | `zd` |
| 483 | WNIIC | v0.0.1 | 6 | `wniic_begin`, `wniic_read`, `wniic_read_one_byte`, `wniic_twbuf`, `wniic_write`, `wniic_write_one_byte` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 487 | [ASRPRO拓展板]工程分享 | v0.01 | 3 | `asr_demo`, `asr_img`, `asr_pcb` |
| 488 | DS1302实时时钟 | v0.0.1 | 5 | `ds1302_init`, `ds1302_read_rtc`, `ds1302_set_rtc`, `ds1302_set_rtc_t`, `read_time` |
| 490 | I2C | v0.0.3 | 6 | `ksoftiic_init`, `ksoftiic_read`, `ksoftiic_restart`, `ksoftiic_start`, `ksoftiic_stop`, `ksoftiic_write` |
| 493 | 1602液晶屏 | v0.0.2 | 12 | `asr_liquidcrystal_backlight`, `asr_liquidcrystal_begin`, `asr_liquidcrystal_blink_off`, `asr_liquidcrystal_blink_on`, `asr_liquidcrystal_clear`, `asr_liquidcrystal_cursor_off`, `asr_liquidcrystal_cursor_on`, `asr_liquidcrystal_display` … |
| 501 | 数码管直驱库 | v0.0.2 | 7 | `display_xiaoshu`, `shumaguan_clear`, `shumaguan_dian`, `shumaguan_displaybit`, `shumaguan_displayzhengshu`, `shumaguan_init`, `shumaguan_shaomiao` |
| 511 | HC595控制 | v0.0.2 | 6 | `asr__hc595_send_x_y`, `asr_hc595_qingchu_`, `asr_hc595_sendarr_`, `asr_hc595_sendbit_`, `asr_hc595_sendbyte_`, `asr_hc595init_` |
| 512 | My_IR | v0.0.2 | 8 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec`, `irsendrev_send_raw` |
| 523 | 红外学习简易库 | v0.0.6 | 20 | `ar_return_id`, `ir_data_init_code`, `ir_data_init_setup`, `ir_learn`, `ir_learn_air`, `ir_learn_air_1`, `ir_learn_air_callback`, `ir_learn_data_save` … |
| 534 | OLED12864 | v0.0.2 | 12 | `oled12864_clear_hd`, `oled12864_display_hd`, `oled12864_init_hd`, `oled12864_show_bmp_hd`, `oled12864_show_char_hd`, `oled12864_show_circle_hd`, `oled12864_show_float_hd`, `oled12864_show_font_hd` … |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 540 | ST7789 | v0.0.3 | 23 | `set_direction_n`, `st7789_80_init`, `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_drawcircle`, `st7789_drawline`, `st7789_drawpoint` … |
| 546 | 1602液晶屏 | v0.0.1 | 18 | `liquidcrysta_clear_v103`, `liquidcrysta_init_v103`, `liquidcrysta_show_char_v103`, `liquidcrysta_show_float_v103`, `liquidcrysta_show_num_v103`, `liquidcrysta_show_string_v103`, `v103_liquidcrystal_backlight`, `v103_liquidcrystal_begin` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 560 | SH1106 | v0.0.2 | 17 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_init_har` … |
| 564 | NRF24L01 | v0.0.1 | 16 | `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_name`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_num`, `nrf24l01_radio_rx_read`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_rx_str` … |
| 571 | LB语音基础库 | v2.0.4 | 8 | `lb_yu_yin_ciss_get`, `lb_yu_yin_gpio_super`, `lb_yu_yin_task_boxa`, `lb_yu_yin_task_queue_receive`, `lb_yu_yin_task_queue_receive_new`, `lb_yu_yin_task_queue_send`, `lbm11_yuyinbobaoidjiudi`, `lbm1a_yuyingongyongid_array` |
| 576 | 获取脉冲宽度 | v0.0.1 | 1 | `pulsewidth_getwidth` |
| 577 | 获取脉冲宽度 | v0.0.2 | 1 | `pulsewidth_getwidth_1` |
| 578 | smarthome | v0.0.2 | 1 | `smarthome` |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 584 | [WS2812]333 | v0.01 | 1 | `ws2812_demo_33` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 591 | W25QXX | v0.0.1 | 10 | `id_control`, `id_read`, `w25q_soft_init`, `w25qx_eraseblock`, `w25qx_erasechip`, `w25qx_erasesector`, `w25qx_powerdown`, `w25qx_read` … |
| 597 | MAX6675 | v0.0.1 | 3 | `max6675_read_reg_`, `max6675_read_temp_`, `max6675_softspi_init_` |
| 598 | VL53L0X | v0.0.1 | 1 | `vl53l0x_readrangesinglemillimeters` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 607 | MAX31865 | v0.0.1 | 9 | `max31865_autoconvert`, `max31865_clearfault`, `max31865_enable50hz`, `max31865_enablebias`, `max31865_readfault`, `max31865_readrtd`, `max31865_setwires`, `max31865_softspi_init` … |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 609 | 射频模块收发库 | v0.0.1 | 18 | `rf_receive_init`, `rf_receive_pin_available`, `rf_receive_pin_disable`, `rf_receive_pin_enable`, `rf_receive_pin_received_bit_length`, `rf_receive_pin_received_delay`, `rf_receive_pin_received_protocol`, `rf_receive_pin_received_rawdata` … |
| 613 |   位运算 | v0.0.3 | 8 | `add_ope`, `add_wise`, `and_ope`, `and_wise`, `or_ope`, `or_wise`, `sub_ope`, `sub_wise` |
| 617 | 程序转向控制 | v0.01 | 5 | `break`, `goto_mark`, `goto_pro`, `return_0`, `return_1` |
| 618 | NTC温度传感器 | v0.01 | 4 | `ntcxx_init`, `readfahrenheit`, `readkelvin`, `readtemper` |
| 623 | 宏定义 | v0.0.3 | 3 | `define_char`, `define_name`, `define_name2` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 627 | 语音合成 | v0.01 | 10 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_ring`, `tts_speed` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 636 | BMP280（ASR版） | v0.0.2 | 1 | `bmp280_begin` |
| 637 | PCA9554扩展引脚库 | v0.0.1 | 4 | `pca9554_digitalread`, `pca9554_digitalwrite`, `pca9554_init`, `pca9554_pinmode` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 642 | ASR_RC522 | v0.0.1 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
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
| 755 | TouchTFT | v0.10 | 10 | `begin`, `draw_now`, `newbutton`, `newpross`, `newslide`, `read_slide`, `readbutton`, `show_warring` … |
| 756 | 天问 | v0.13.8 | 1 | `twen` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 780 | MAX98357测试 | v1.0.00 | 6 | `sdcard_begin`, `sdcard_dis_select`, `sdcard_get_sector_count`, `sdcard_read_disk`, `sdcard_select`, `sdcard_write_disk` |
| 782 | DNN类别（ASREASY专用） | v0.0.1 | 1 | `asr_dnn_asreasy` |
| 783 | 播放串口语音 | v0.0.1 | 2 | `customserialvoice1`, `init_serial_voice` |
| 784 | ASRPRO语音合成 | v0.0.3 | 1 | `asrpro_yuyinhecheng` |
| 790 | 好搭智眼Pro | v0.0.1 | 27 | `haodaaipro_card_recognizer_enum`, `haodaaipro_card_recognizer_get`, `haodaaipro_classifier_enum`, `haodaaipro_classifier_get`, `haodaaipro_color_recognizer_enum`, `haodaaipro_color_recognizer_get`, `haodaaipro_color_recognizer_set`, `haodaaipro_color_recognizer_set_num` … |
| 808 | TW-TTS语音合成模块 | v0.01 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 833 | 动态数组集合 | v0.0.3 | 15 | `data_vector_empty`, `data_vector_get`, `data_vector_get_from`, `data_vector_iterator_begin`, `data_vector_iterator_end`, `data_vector_length`, `declare_vector`, `declare_vector_assignment` … |
| 834 | 映射表集合 | v0.0.1 | 13 | `data_map_count`, `data_map_empty`, `data_map_get`, `data_map_iterator`, `data_map_length`, `declare_map_iterator_assignment`, `declare_map_var`, `declare_map_var_assignment` … |
| 835 | 字符串工具 | v0.0.2 | 7 | `data_blank`, `data_contains`, `data_empty`, `data_split_string_by_delimiter`, `data_sub_string`, `data_sub_string_rannge`, `fun_trim_string` |
| 836 | 状态位工具 | v0.0.1 | 6 | `data_flag_has`, `declare_flag_val_assignment`, `declare_flag_var`, `declare_flag_var_assignment`, `fun_flag_add`, `fun_flag_remove` |
| 846 | 音量设置 | v0.0.1 | 1 | `setvolumemode` |
| 847 | JX90614红外测温传感器 | v0.0.1 | 2 | `jx90614_get_temp`, `jx90614_init` |
| 881 | MLX90614红外测温传感器 | v1.0.0 | 2 | `mlx90614_get_temp`, `mlx90614_init` |
| 892 | VL6180X 激光测距传感器 | v0.0.1 | 0 |  |
| 899 | MAX7219点阵屏 | v1.0.0 | 10 | `max7219_arrow`, `max7219_check`, `max7219_clear`, `max7219_exclaim`, `max7219_heart`, `max7219_init`, `max7219_number`, `max7219_pins` … |
| 900 | LED继电器控制 | v0.01 | 1 | `asr_init` |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 905 | 红外线 | v0.02 | 3 | `io_pin`, `ir_init`, `ir_read` |
| 910 | 手势传感器 | v0.0.1 | 0 |  |
| 952 | 双频收发射频 | v0.0.1 | 0 |  |
| 953 | MPU6050 | v0.0.1 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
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
| 989 | ILI9341 | v0.0.3 | 22 | `ili9341_clear`, `ili9341_color`, `ili9341_color_block`, `ili9341_drawcircle`, `ili9341_drawline`, `ili9341_drawpoint`, `ili9341_drawrect`, `ili9341_print` … |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1009 | 2io_4键矩阵 | v0.0.1 | 0 |  |
| 1010 | 舵机设置 | v1.0.0 | 1 | `stc8_my_servo_init` |
| 1014 | 方舟AKRLED595 sm451006n | v0.0.1 | 0 |  |
| 1019 | SHT40温湿度传感器 | v1.4.0 | 2 | `sht40_init`, `sht40_read` |
| 1022 | 识别标识ID | v0.0.1 | 0 |  |
| 1026 | 302 | v0.0.1 | 0 |  |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## STC16（stc16）— 143 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 19 | TM1650 | v0.0.4 | 7 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_clear`, `tm1650_display`, `tm1650_displaybit`, `tm1650_init` |
| 64 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_clear`, `tm1637_displaybit`, `tm1637_displaynum`, `tm1637_displaytime`, `tm1637_init` |
| 66 | VL53L0X | v0.0.2 | 2 | `vl53l0x_init`, `vl53l0x_read_range_single_millimeters` |
| 67 | RC522 | v0.0.3 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 71 | OLED12864 | v0.0.6 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 85 | 小夜灯 | v0.0.7 | 16 | `night_lamp_count`, `night_lamp_init`, `night_lamp_ir_key_clear`, `night_lamp_ir_rec_flag`, `night_lamp_ir_rec_flag_clear`, `night_lamp_ircode`, `night_lamp_key_code`, `night_lamp_key_handle` … |
| 90 | 长短按键状态 | v0.0.2 | 6 | `bluekey_count`, `bluekey_init`, `bluekey_scan`, `bluekey_type`, `bluekey_type_def`, `bluekey_type_set` |
| 94 | HT1621 | v0.0.2 | 4 | `ht1621_clear`, `ht1621_init`, `ht1621_wr_all_data`, `ht1621_wr_one_data` |
| 97 | BMP280 | v0.0.5 | 2 | `bmp280_init`, `bmp280_read` |
| 98 | HX711 | v0.0.4 | 4 | `hx711_get_gross_weight`, `hx711_get_net_weight`, `hx711_init`, `hx711_read_count` |
| 99 | PCF8591 | v0.0.3 | 3 | `pcf8591_analog_read`, `pcf8591_analog_write`, `pcf8591_init` |
| 102 | 1602液晶屏 | v0.0.5 | 6 | `liquidcrysta_clear`, `liquidcrysta_init`, `liquidcrysta_show_char`, `liquidcrysta_show_float`, `liquidcrysta_show_num`, `liquidcrysta_show_string` |
| 103 | NOKIA5110 | v0.0.4 | 14 | `nokia5110_clear`, `nokia5110_display`, `nokia5110_fill`, `nokia5110_init`, `nokia5110_show_bmp`, `nokia5110_show_char`, `nokia5110_show_circle`, `nokia5110_show_float` … |
| 106 | NRF24L01 | v0.0.5 | 9 | `nrf24l01_radio_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_tx_add`, `nrf24l01_radio_tx_ch`, `nrf24l01_radio_tx_nbyte` … |
| 107 | DHTXX | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 108 | AT24CXX | v0.0.3 | 5 | `at24cxx_init`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 110 | DS3231 | v0.0.5 | 12 | `ds3231_clear_int_status`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 113 | LCD12864_KS0108 | v0.0.2 | 10 | `lcd12864_clear_ks0108`, `lcd12864_display_ks0108`, `lcd12864_init_ks0108`, `lcd12864_show_char_ks0108`, `lcd12864_show_float_ks0108`, `lcd12864_show_font_ks0108`, `lcd12864_show_num_ks0108`, `lcd12864_show_string_ks0108` … |
| 114 | MAX6675 | v0.0.3 | 4 | `max6675_init`, `max6675_read_temp`, `xxx1_init`, `xxx2_init` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 139 | 小工具补充集合 | v0.0.8 | 27 | `adc_js1`, `adp_js`, `diaodian_huanxin`, `float_char`, `includ_6`, `include_1`, `include_2`, `insertionsort_int` … |
| 140 | OLED12864补全图形部分 | v0.0.4 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 141 | ST7567驱动的LCD屏 | v0.04 | 14 | `st7567_lcd_clear`, `st7567_lcd_display`, `st7567_lcd_init`, `st7567_lcd_show_bmp`, `st7567_lcd_show_char`, `st7567_lcd_show_circle`, `st7567_lcd_show_float`, `st7567_lcd_show_font` … |
| 142 | HC165输入扩展库 | v0.0.3 | 5 | `hc165_dudingshu`, `hc165_dudingwei`, `hc165_dushuzu`, `hc165_duwei`, `hc165_int` |
| 143 | HC595输出扩展库 | v0.0.4 | 5 | `hc595_fashuzu`, `hc595_int`, `hc595_read`, `hc595_zhidingshu`, `hc595_zhidingwei` |
| 145 | OLED简易库 | v0.02 | 14 | `oledj_clear`, `oledj_clearx`, `oledj_display_off`, `oledj_display_on`, `oledj_drawbmp`, `oledj_init`, `oledj_liangdu`, `oledj_show_char` … |
| 174 | LIN | v0.0.3 | 9 | `lin_interrupt_statecheck`, `linbus_interrupt`, `linbus_interrupt_enable`, `lininit`, `linreadid`, `linrxresponse`, `linsendheader`, `linsendmsg` … |
| 226 | HT1621_LCD | v0.0.1 | 7 | `ht1621_lcd_clear`, `ht1621_lcd_clear_bit`, `ht1621_lcd_display_bit`, `ht1621_lcd_display_float`, `ht1621_lcd_display_num`, `ht1621_lcd_display_time`, `ht1621_lcd_init` |
| 229 | PCF8563 | v0.0.3 | 11 | `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_init1`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 261 | 28BYJ-48步进电机控制 | v1.0 | 8 | `chax_buzhuan`, `chax_zhuangt`, `chax_zhuansu`, `chax_zhuanxiang`, `dingshi_chuli`, `shez_buzhuan`, `shez_kongzhi`, `shez_zhuansu` |
| 263 | 工作频率设置 | v0.0.2 | 1 | `stc32g_set_irc` |
| 265 | 时间片轮询任务库 | v0.06 | 5 | `lunxun_dingshi`, `lunxun_du`, `lunxun_interval`, `lunxun_on`, `lunxun_renwu` |
| 266 | ST7735S串口TFT屏驱动库 | v0.05 | 14 | `st7735s_draw_line`, `st7735s_tft_clear`, `st7735s_tft_draw_triangel`, `st7735s_tft_gui_drawpoint`, `st7735s_tft_init`, `st7735s_tft_show_bmp`, `st7735s_tft_show_char`, `st7735s_tft_show_circle` … |
| 268 | SSD1306 | v0.0.7 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 275 | TM1637_6位显示 | v0.0.3 | 5 | `tm1637_6bit_clear_f`, `tm1637_6bit_displaybit_f`, `tm1637_6bit_displaynum_f`, `tm1637_6bit_displaytime_f`, `tm1637_6bit_init_f` |
| 287 | 矩阵键盘扫描库 | v0.02 | 5 | `key_jianzhibianl`, `key_jisuanzhi`, `key_pyingjiao`, `key_shuoming`, `key_syingjiao` |
| 290 | 红外NEC编码接收库 | v0.0.1 | 5 | `ir_available`, `ir_recv`, `ir_recv_addr`, `ir_recv_begin`, `ir_recv_callback` |
| 296 | 置位指令 | v0.0.1 | 2 | `zhi_0`, `zhi_1` |
| 299 | ST7735S | v0.0.6 | 21 | `st7735_backlight`, `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_color_mode`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint` … |
| 300 | ST7735串口TFT屏驱动库 | v0.01 | 14 | `st7735_draw_line`, `st7735_tft_clear`, `st7735_tft_draw_triangel`, `st7735_tft_gui_drawpoint`, `st7735_tft_init`, `st7735_tft_show_bmp`, `st7735_tft_show_char`, `st7735_tft_show_circle` … |
| 302 | TB6600步进电机控制器 | v0.0.1 | 10 | `bujin_chax_buzhuan`, `bujin_chax_pai`, `bujin_chax_zhuangt`, `bujin_chax_zhuansu`, `bujin_chax_zhuanxiang`, `bujin_dingshi_chuli`, `bujin_shez_buzhuan`, `bujin_shez_lianzhuan` … |
| 303 | 低功耗库 | v2 | 6 | `auto_freq`, `explain`, `readlvdf`, `s0mode`, `s1shuimian`, `s3shuimian` |
| 333 | pcf8574 | v2 | 5 | `erp_pcf8574_in`, `erp_pcf8574_mode2`, `erp_pcf8574_out`, `erp_pcf8574_start`, `erp_pcf8574_toggle` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 347 | tm1637读取按键 | v0.0.1 | 1 | `tm1637key` |
| 348 | tm1650读取按键 | v0.0.1 | 1 | `tm1650key` |
| 355 | 无线遥控 | v0.0.1 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_init`, `bluerf_matchcode`, `bluerf_send_number` |
| 356 | 无线接收 | v0.0.2 | 6 | `rf_available`, `rf_bitlen`, `rf_init`, `rf_protocol`, `rf_resetavailable`, `rf_value` |
| 357 | ST7789 | v0.0.5 | 19 | `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_color_mode`, `st7789_direction`, `st7789_draw_circle`, `st7789_draw_img16`, `st7789_draw_line` … |
| 367 | ST7789彩屏触摸 | v0.0.2 | 5 | `st7789_touch_get_point`, `st7789_touch_get_tp01`, `st7789_touch_get_tp2`, `st7789_touch_init`, `st7789_touch_read_raw_x` |
| 373 | 比较器库 | v1.2 | 2 | `cmp9config`, `cmp9youhua` |
| 374 | AHT20 | v1.0.0 | 7 | `aht20_init_f`, `aht20_read_wenshi`, `aht20_while_cptp`, `aht_rst_int`, `aht_status_f`, `read_cal_enable`, `read_status` |
| 375 | SPL06 | v0.0.2 | 6 | `k_continuou`, `k_wendu`, `spl06_init`, `spl06_read`, `spl06_readpid`, `spl06_while` |
| 376 | 数码管直驱库 | v1.0 | 7 | `shumag_clear`, `shumag_dian`, `shumag_display`, `shumag_displaybit`, `shumag_init`, `shumag_shaomiao`, `smg_blink` |
| 377 | NTC值查表均值计算库 | v0.06 | 3 | `chabiao_lvbo`, `chabiao_temp`, `chabiao_tybiao` |
| 378 | 比较器（中断查询）库 | v0.01 | 4 | `cmp_du`, `cmp_interrupt`, `cmp_read`, `cmp_shezhi` |
| 379 | 硬件AHT20 | v0.1.0 | 3 | `hard_r`, `hard_w`, `init_h` |
| 380 | 硬件SPL06 | v0.0.3 | 3 | `har_spl06_init`, `har_spl06_read`, `har_spl06_while` |
| 382 | qma7981模拟 | v0.0.2 | 7 | `qma7981_be_init`, `qma7981_new`, `qma7981_read_interrrp`, `qma7981_read_ints`, `qma7981_readby`, `qma7981_readstepc`, `qma7981_start_wakup` |
| 383 | 8H1K08可用的OLED精简库V2.0 | v2.0 | 9 | `stc8h1k08oled_clear`, `stc8h1k08oled_display`, `stc8h1k08oled_init`, `stc8h1k08oled_show_char`, `stc8h1k08oled_show_hz`, `stc8h1k08oled_show_jx`, `stc8h1k08oled_show_num`, `stc8h1k08oled_show_string` … |
| 411 | gps | v0.0.2 | 10 | `gp_whileok`, `gps_gd`, `gps_init`, `gps_read_jw`, `gps_read_numb`, `gps_read_shijian`, `gps_read_usr`, `gps_shuomingshu_dxnb` … |
| 429 | tm1637_6bit读取按键 | v0.0.1 | 1 | `tm1637key_6bit` |
| 430 | OLED0.96和91通用 | v6.6 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 458 | QMC5883L地磁传感器 | v0.0.1 | 16 | `hmc_setup`, `xmc_continue`, `xmc_imis_xyz`, `xmc_init`, `xmc_read_cichqd`, `xmc_read_id`, `xmc_read_me`, `xmc_read_statata` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 467 | EC11编码器扫描库 | v0.1.5 | 3 | `ec11__jisuan`, `ec11__kuaiman`, `ec11__shezhi` |
| 468 | 免断电下载 | v0.0.0.1 | 3 | `runwhil`, `smmshu`, `uarinit` |
| 472 | 自定义中断 | v0.0.1 | 15 | `int_adc`, `int_c_l`, `int_cmp`, `int_dma`, `int_gpio`, `int_iic`, `int_lcm`, `int_lvd` … |
| 473 | 万能I2C驱动 | v0.0.3 | 20 | `dmaiiccon`, `dmaiicint`, `dmaiicinterr13`, `dmaiicinterr24`, `dmaiicread`, `dmaiicwrite`, `i2c_acks`, `i2c_nacks` … |
| 474 | 软件定时器 | v0.0.2 | 4 | `tim_bool`, `tim_offon`, `tim_run`, `tim_zhuce` |
| 477 | GC9A01A | v0.0.2 | 21 | `gc9a01a_backlight`, `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_color_mode`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint` … |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 486 | 进制转换 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 499 | ModbusSlave-ID | v1.0.1 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslavepoll`, `mbslavesetcoil`, `mbslavesetdisc` … |
| 515 | Modbus主机库 | v0.0.1 | 12 | `mbmasterinit`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil`, `mbmasterreqwritecoil_s` … |
| 516 | Modbus从机库 | v0.0.1 | 19 | `mbslavegetcoil_`, `mbslavegetdisc_`, `mbslavegetholdreg_`, `mbslavegetinputreg_`, `mbslaveinit_`, `mbslavesetcoil_`, `mbslavesetdisc_`, `mbslavesetholdreg_` … |
| 522 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 525 | ST7789(spi) | v0.0.4 | 21 | `stc8_st7789_backlight`, `stc8_st7789_clear`, `stc8_st7789_color`, `stc8_st7789_color_block`, `stc8_st7789_color_mode`, `stc8_st7789_drawcircle`, `stc8_st7789_drawline`, `stc8_st7789_drawpoint` … |
| 527 | mmc5603 | v0.0.01 | 9 | `mmc5603_dakai`, `mmc5603_duid`, `mmc5603_dujiaodu`, `mmc5603_dujiaodu_gaosi`, `mmc5603_gsdujiaodu`, `mmc5603_guanbi`, `mmc5603_re_set`, `mmc5603_yun_xing` … |
| 528 | qmc6308 | v0.0.01 | 4 | `qmc6308_duid`, `qmc6308_dujiaodu`, `qmc6308_soft_init`, `qmc6308_up_dat` |
| 529 | qmc6310 | v0.0.1 | 4 | `qmc6310_duid`, `qmc6310_dujiaodu`, `qmc6310_soft_init`, `qmc6310_up_dat` |
| 530 | da213b | v0.0.01 | 6 | `da213b_dakai`, `da213b_duid`, `da213b_dujiaodu`, `da213b_guanbi`, `da213b_soft_init`, `da213b_up_dat` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 551 | PS2摇杆库(查表版本) | v0.0.2 | 2 | `ps2_x_jisuan001`, `ps2_x_lidu001` |
| 552 | SI5351驱动库 | v0.0.1 | 2 | `stc_si351_init`, `stc_si351_setfre` |
| 563 | SH1106 | v0.0.2 | 15 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_draw_circle`, `ssd1106_draw_line`, `ssd1106_draw_pixel`, `ssd1106_draw_rectangle`, `ssd1106_draw_round_rect`, `ssd1106_draw_triangel` … |
| 565 | DS1302实时时钟库 | v0.0.7 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 566 | SHT3X温湿度传感器 | v0.0.1 | 5 | `bsp_sht3xgettempandhumi`, `bsp_sht3xreadmeasurementbuffer`, `bsp_sht3xsoftreset`, `bsp_sht3xstartperiodicmeasurment`, `sht3x_init` |
| 570 | Max7219驱动级联控制 | v0.0.1 | 9 | `init_max7219_ddms`, `init_max7219_display`, `init_max7219_dzx`, `init_max7219_light`, `init_max7219_scanlimit`, `init_max7219_ym`, `write_max7219_control`, `write_max7219_end` … |
| 573 | 土壤湿度传感器 | v0.0.2 | 2 | `soil_read`, `soil_type` |
| 574 | 超声波传感器 | v0.0.1 | 2 | `hcsr_read`, `hcsr_type` |
| 581 | PT100测试 | v0.0.2 | 2 | `max31865_test`, `max31865_type` |
| 586 | ST7789彩屏 | v0.0.1 | 20 | `wst7789_clear`, `wst7789_clear_16`, `wst7789_color`, `wst7789_color_block`, `wst7789_color_mode`, `wst7789_direction`, `wst7789_draw_circle`, `wst7789_draw_img16` … |
| 611 | 一键开发库 | v0.0.2 | 9 | `ku_baohan`, `ku_kongjiang`, `ku_pintypeisme_define`, `ku_pintypeisme_hongss`, `ku_pintypeisme_include`, `ku_shadowtype`, `ku_values`, `ku_yu_chuli_daima` … |
| 619 | CRC校验算法 | v0.0.5 | 1 | `ca_get_sum` |
| 620 | WT588F语音播放芯片 | v0.0.4 | 8 | `wt588f_bofang`, `wt588f_bohao`, `wt588f_init`, `wt588f_mang`, `wt588f_ting`, `wt588f_xiaoshu`, `wt588f_xunhuan`, `wt588f_yinliang` |
| 624 | IMU六轴姿态解算 | v0.0.1 | 2 | `imu_zitai`, `math_imu_yesim` |
| 625 | 卡尔曼滤波 | v0.0.1 | 4 | `kalmaninittt`, `kalmanruntt`, `kalmanzuobiaosta`, `kalmanzuobiaoxyz` |
| 629 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 654 | 字符处理 | v0.0.3 | 4 | `c51_buffercmp`, `c51_size`, `c51_sting`, `c51_sub_sting` |
| 656 | 宏，变量，引脚 | v0.0.2 | 8 | `def_shuoming`, `define_define`, `define_include`, `define_include2`, `elsedefined`, `guileikuang`, `guileikuang2`, `ifdefined` |
| 658 | 超声波 | v0.0.2 | 1 | `csb` |
| 659 | 读写 | v0.0.0 | 2 | `read`, `write` |
| 661 | 595发送程序 | v0.0.1 | 4 | `hc595`, `hc5fs`, `hckai`, `hckguan` |
| 662 | 595发送自建程序 | v0.0.1 | 4 | `hc595int`, `hc5fs`, `hckai`, `hckguan` |
| 663 | ws2812发送自建程序 | v0.0.1 | 5 | `qingling1`, `qingling2`, `ws2812int`, `ws2812send1`, `ws2812send2` |
| 666 | DS1302自建库 | v0.0.1 | 3 | `ds1302int`, `dsread`, `dswrite` |
| 668 | EP0x0000读写自建库 | v0.0.1 | 3 | `eprdu`, `eprq`, `eprxie` |
| 670 | AD模数自建库 | v0.0.1 | 3 | `ad2`, `adp10`, `adp11` |
| 672 | as5601 | v0.0.3 | 4 | `as5601_convertrawangletodegrees`, `as5601_getmagnetstrength`, `as5601_getrawangle`, `as5601_init` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 691 | 铁电存储器 | v0.0.0 | 1 | `fram_init` |
| 694 | ws2812发送自建（无延时）程序 | v0.0.1 | 5 | `qingling11`, `qingling21`, `ws2812int1`, `ws2812send11`, `ws2812send21` |
| 735 | 多线程任务库 | v0.0.2 | 6 | `os_init`, `red_cpuusage`, `red_systick_count`, `task_tim`, `tasktickdly`, `tick_hook` |
| 738 | ws2025库 | v0.0.1 | 8 | `ws2025`, `ws2025fuzhi`, `ws2025hsvrgb`, `ws2025jianbian`, `ws2025ql`, `ws2025rgbhsv`, `ws2025send`, `ws2025xunhuan` |
| 746 | 595李库 | v0.0.1 | 4 | `hc595li`, `hc5fsli`, `hcjiesu`, `hckaishi` |
| 747 | ws2025李库 | v0.0.1 | 7 | `ws2025fuzhili`, `ws2025jianbianli`, `ws2025li`, `ws2025qlli`, `ws2025rgbhsvli`, `ws2025sendli`, `ws2025xunhuanli` |
| 748 | OLED0.87 | v0.1 | 16 | `ssd1316_clear`, `ssd1316_color`, `ssd1316_display`, `ssd1316_draw_circle`, `ssd1316_draw_line`, `ssd1316_draw_pixel`, `ssd1316_draw_rectangle`, `ssd1316_draw_round_rect` … |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 769 | 舵机 | v0.0.2 | 1 | `servo_write` |
| 777 | 我的常用工具 | v0.1 | 7 | `bianliang`, `wanneng1`, `ys_us`, `ys_us_jq`, `zijia_a`, `zijia_b`, `zijia_c` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 789 | 数据处理 | v0.0.1 | 7 | `uart_data1`, `uart_data2`, `uart_data3`, `uart_data4`, `uart_data5`, `uart_data6`, `uart_data7` |
| 802 | HX712 | v0.0.4 | 4 | `hx712_get_gross_weight`, `hx712_get_net_weight`, `hx712_init`, `hx712_read_count` |
| 803 | TM1635 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1635_clear`, `tm1635_displaybit`, `tm1635_displaynum`, `tm1635_displaytime`, `tm1635_init` |
| 804 | TM16355 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm16355_clear`, `tm16355_displaybit`, `tm16355_displaynum`, `tm16355_displaytime`, `tm16355_init` |
| 884 | AS5600磁编码器 | v0.0.3 | 4 | `as5600_convertrawangletodegrees`, `as5600_getmagnetstrength`, `as5600_getrawangle`, `as5600_init` |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 907 | 6 | v0.0.2 | 1 | `xxx_init` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1018 | TB6600步进电机控制器 | v0.1.0 | 13 | `tb6600_chax_buzhuan`, `tb6600_chax_jieduan`, `tb6600_chax_zhuangt`, `tb6600_chax_zhuansu`, `tb6600_chax_zhuanxiang`, `tb6600_chax_zuobiao`, `tb6600_dingshi_chuli`, `tb6600_qidong_huiling` … |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## STC15（stc15）— 142 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 19 | TM1650 | v0.0.4 | 7 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_clear`, `tm1650_display`, `tm1650_displaybit`, `tm1650_init` |
| 64 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_clear`, `tm1637_displaybit`, `tm1637_displaynum`, `tm1637_displaytime`, `tm1637_init` |
| 66 | VL53L0X | v0.0.2 | 2 | `vl53l0x_init`, `vl53l0x_read_range_single_millimeters` |
| 67 | RC522 | v0.0.3 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 68 | DHT11 | v0.0.1 | 2 | `dht11_init`, `dht11_read` |
| 69 |  DS18B20 | v0.0.3 | 2 | `ds18b20_init`, `ds18b20_read_temperature` |
| 71 | OLED12864 | v0.0.6 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 90 | 长短按键状态 | v0.0.2 | 6 | `bluekey_count`, `bluekey_init`, `bluekey_scan`, `bluekey_type`, `bluekey_type_def`, `bluekey_type_set` |
| 94 | HT1621 | v0.0.2 | 4 | `ht1621_clear`, `ht1621_init`, `ht1621_wr_all_data`, `ht1621_wr_one_data` |
| 97 | BMP280 | v0.0.5 | 2 | `bmp280_init`, `bmp280_read` |
| 98 | HX711 | v0.0.4 | 4 | `hx711_get_gross_weight`, `hx711_get_net_weight`, `hx711_init`, `hx711_read_count` |
| 99 | PCF8591 | v0.0.3 | 3 | `pcf8591_analog_read`, `pcf8591_analog_write`, `pcf8591_init` |
| 102 | 1602液晶屏 | v0.0.5 | 6 | `liquidcrysta_clear`, `liquidcrysta_init`, `liquidcrysta_show_char`, `liquidcrysta_show_float`, `liquidcrysta_show_num`, `liquidcrysta_show_string` |
| 103 | NOKIA5110 | v0.0.4 | 14 | `nokia5110_clear`, `nokia5110_display`, `nokia5110_fill`, `nokia5110_init`, `nokia5110_show_bmp`, `nokia5110_show_char`, `nokia5110_show_circle`, `nokia5110_show_float` … |
| 106 | NRF24L01 | v0.0.5 | 9 | `nrf24l01_radio_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_tx_add`, `nrf24l01_radio_tx_ch`, `nrf24l01_radio_tx_nbyte` … |
| 107 | DHTXX | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 108 | AT24CXX | v0.0.3 | 5 | `at24cxx_init`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 110 | DS3231 | v0.0.5 | 12 | `ds3231_clear_int_status`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 113 | LCD12864_KS0108 | v0.0.2 | 10 | `lcd12864_clear_ks0108`, `lcd12864_display_ks0108`, `lcd12864_init_ks0108`, `lcd12864_show_char_ks0108`, `lcd12864_show_float_ks0108`, `lcd12864_show_font_ks0108`, `lcd12864_show_num_ks0108`, `lcd12864_show_string_ks0108` … |
| 114 | MAX6675 | v0.0.3 | 4 | `max6675_init`, `max6675_read_temp`, `xxx1_init`, `xxx2_init` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 139 | 小工具补充集合 | v0.0.8 | 27 | `adc_js1`, `adp_js`, `diaodian_huanxin`, `float_char`, `includ_6`, `include_1`, `include_2`, `insertionsort_int` … |
| 140 | OLED12864补全图形部分 | v0.0.4 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 141 | ST7567驱动的LCD屏 | v0.04 | 14 | `st7567_lcd_clear`, `st7567_lcd_display`, `st7567_lcd_init`, `st7567_lcd_show_bmp`, `st7567_lcd_show_char`, `st7567_lcd_show_circle`, `st7567_lcd_show_float`, `st7567_lcd_show_font` … |
| 142 | HC165输入扩展库 | v0.0.3 | 5 | `hc165_dudingshu`, `hc165_dudingwei`, `hc165_dushuzu`, `hc165_duwei`, `hc165_int` |
| 143 | HC595输出扩展库 | v0.0.4 | 5 | `hc595_fashuzu`, `hc595_int`, `hc595_read`, `hc595_zhidingshu`, `hc595_zhidingwei` |
| 145 | OLED简易库 | v0.02 | 14 | `oledj_clear`, `oledj_clearx`, `oledj_display_off`, `oledj_display_on`, `oledj_drawbmp`, `oledj_init`, `oledj_liangdu`, `oledj_show_char` … |
| 196 | 天问智能小车 | v0.3 | 9 | `car_motor_control`, `csb_read`, `ir_init_car`, `ir_rec_callback_car`, `ir_rx_available_car`, `ir_rx_ircode_car`, `led_display`, `rgb_display_r_g_b_car` … |
| 226 | HT1621_LCD | v0.0.1 | 7 | `ht1621_lcd_clear`, `ht1621_lcd_clear_bit`, `ht1621_lcd_display_bit`, `ht1621_lcd_display_float`, `ht1621_lcd_display_num`, `ht1621_lcd_display_time`, `ht1621_lcd_init` |
| 229 | PCF8563 | v0.0.3 | 11 | `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_init1`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 261 | 28BYJ-48步进电机控制 | v1.0 | 8 | `chax_buzhuan`, `chax_zhuangt`, `chax_zhuansu`, `chax_zhuanxiang`, `dingshi_chuli`, `shez_buzhuan`, `shez_kongzhi`, `shez_zhuansu` |
| 265 | 时间片轮询任务库 | v0.06 | 5 | `lunxun_dingshi`, `lunxun_du`, `lunxun_interval`, `lunxun_on`, `lunxun_renwu` |
| 266 | ST7735S串口TFT屏驱动库 | v0.05 | 14 | `st7735s_draw_line`, `st7735s_tft_clear`, `st7735s_tft_draw_triangel`, `st7735s_tft_gui_drawpoint`, `st7735s_tft_init`, `st7735s_tft_show_bmp`, `st7735s_tft_show_char`, `st7735s_tft_show_circle` … |
| 268 | SSD1306 | v0.0.7 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 275 | TM1637_6位显示 | v0.0.3 | 5 | `tm1637_6bit_clear_f`, `tm1637_6bit_displaybit_f`, `tm1637_6bit_displaynum_f`, `tm1637_6bit_displaytime_f`, `tm1637_6bit_init_f` |
| 284 | TM1638 | v0.0.1 | 9 | `pins_digital`, `tm1638_clear`, `tm1638_displayfloat`, `tm1638_displaynum`, `tm1638_displaynumatbit`, `tm1638_init`, `tm1638_read_key`, `xxx1_init` … |
| 285 | SHTC3温湿度模块 | v0.03 | 2 | `shtc3_init`, `shtc3_read` |
| 287 | 矩阵键盘扫描库 | v0.02 | 5 | `key_jianzhibianl`, `key_jisuanzhi`, `key_pyingjiao`, `key_shuoming`, `key_syingjiao` |
| 290 | 红外NEC编码接收库 | v0.0.1 | 5 | `ir_available`, `ir_recv`, `ir_recv_addr`, `ir_recv_begin`, `ir_recv_callback` |
| 292 | 8位MAX7219数码管 | v0.0.2 | 8 | `init_max7219`, `liangdu`, `max7219_float`, `max7219_time1`, `max7219_time2`, `qingchu`, `smg_display_num`, `write_max7219` |
| 294 | 编程辅助_沿操作 | v0.0.2 | 4 | `pcon_pd`, `yan_mo_kuai`, `yan_s`, `yan_x` |
| 296 | 置位指令 | v0.0.1 | 2 | `zhi_0`, `zhi_1` |
| 300 | ST7735串口TFT屏驱动库 | v0.01 | 14 | `st7735_draw_line`, `st7735_tft_clear`, `st7735_tft_draw_triangel`, `st7735_tft_gui_drawpoint`, `st7735_tft_init`, `st7735_tft_show_bmp`, `st7735_tft_show_char`, `st7735_tft_show_circle` … |
| 302 | TB6600步进电机控制器 | v0.0.1 | 10 | `bujin_chax_buzhuan`, `bujin_chax_pai`, `bujin_chax_zhuangt`, `bujin_chax_zhuansu`, `bujin_chax_zhuanxiang`, `bujin_dingshi_chuli`, `bujin_shez_buzhuan`, `bujin_shez_lianzhuan` … |
| 303 | 低功耗库 | v2 | 6 | `auto_freq`, `explain`, `readlvdf`, `s0mode`, `s1shuimian`, `s3shuimian` |
| 311 | HX710B模块 | v0.0.1 | 3 | `hx710_read`, `stc8_get_weight`, `stc8_init_hx710` |
| 332 | 按键状态 | v0.0.3 | 2 | `key_x_jisuan`, `key_x_shezhi` |
| 333 | pcf8574 | v2 | 5 | `erp_pcf8574_in`, `erp_pcf8574_mode2`, `erp_pcf8574_out`, `erp_pcf8574_start`, `erp_pcf8574_toggle` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 345 | TM1638按键&数码管 | v0.0.3 | 11 | `stc8_tm1638_mun`, `stc8_tm1638_red_key`, `stc8_tm1638begin`, `stc8_tm1638brightness`, `stc8_tm1638clear`, `stc8_tm1638display_bit`, `stc8_tm1638display_float`, `stc8_tm1638display_num` … |
| 347 | tm1637读取按键 | v0.0.1 | 1 | `tm1637key` |
| 348 | tm1650读取按键 | v0.0.1 | 1 | `tm1650key` |
| 373 | 比较器库 | v1.2 | 2 | `cmp9config`, `cmp9youhua` |
| 374 | AHT20 | v1.0.0 | 7 | `aht20_init_f`, `aht20_read_wenshi`, `aht20_while_cptp`, `aht_rst_int`, `aht_status_f`, `read_cal_enable`, `read_status` |
| 375 | SPL06 | v0.0.2 | 6 | `k_continuou`, `k_wendu`, `spl06_init`, `spl06_read`, `spl06_readpid`, `spl06_while` |
| 376 | 数码管直驱库 | v1.0 | 7 | `shumag_clear`, `shumag_dian`, `shumag_display`, `shumag_displaybit`, `shumag_init`, `shumag_shaomiao`, `smg_blink` |
| 377 | NTC值查表均值计算库 | v0.06 | 3 | `chabiao_lvbo`, `chabiao_temp`, `chabiao_tybiao` |
| 378 | 比较器（中断查询）库 | v0.01 | 4 | `cmp_du`, `cmp_interrupt`, `cmp_read`, `cmp_shezhi` |
| 379 | 硬件AHT20 | v0.1.0 | 3 | `hard_r`, `hard_w`, `init_h` |
| 380 | 硬件SPL06 | v0.0.3 | 3 | `har_spl06_init`, `har_spl06_read`, `har_spl06_while` |
| 382 | qma7981模拟 | v0.0.2 | 7 | `qma7981_be_init`, `qma7981_new`, `qma7981_read_interrrp`, `qma7981_read_ints`, `qma7981_readby`, `qma7981_readstepc`, `qma7981_start_wakup` |
| 389 | STC15W串口收发 | v0.0.1 | 9 | `chuan_kou_zhong_duan`, `out_text`, `pin`, `senddata`, `uart`, `uart1_clear_rx_flag`, `xxx2_read`, `xxx_interrupt` … |
| 392 | STC15W_EEPROM读写程序 | v0.0.1 | 3 | `eeprom_r`, `eeprom_read1`, `iaperasesector` |
| 411 | gps | v0.0.2 | 10 | `gp_whileok`, `gps_gd`, `gps_init`, `gps_read_jw`, `gps_read_numb`, `gps_read_shijian`, `gps_read_usr`, `gps_shuomingshu_dxnb` … |
| 429 | tm1637_6bit读取按键 | v0.0.1 | 1 | `tm1637key_6bit` |
| 430 | OLED0.96和91通用 | v6.6 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 458 | QMC5883L地磁传感器 | v0.0.1 | 16 | `hmc_setup`, `xmc_continue`, `xmc_imis_xyz`, `xmc_init`, `xmc_read_cichqd`, `xmc_read_id`, `xmc_read_me`, `xmc_read_statata` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 467 | EC11编码器扫描库 | v0.1.5 | 3 | `ec11__jisuan`, `ec11__kuaiman`, `ec11__shezhi` |
| 468 | 免断电下载 | v0.0.0.1 | 3 | `runwhil`, `smmshu`, `uarinit` |
| 472 | 自定义中断 | v0.0.1 | 15 | `int_adc`, `int_c_l`, `int_cmp`, `int_dma`, `int_gpio`, `int_iic`, `int_lcm`, `int_lvd` … |
| 473 | 万能I2C驱动 | v0.0.3 | 20 | `dmaiiccon`, `dmaiicint`, `dmaiicinterr13`, `dmaiicinterr24`, `dmaiicread`, `dmaiicwrite`, `i2c_acks`, `i2c_nacks` … |
| 474 | 软件定时器 | v0.0.2 | 4 | `tim_bool`, `tim_offon`, `tim_run`, `tim_zhuce` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 486 | 进制转换 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 499 | ModbusSlave-ID | v1.0.1 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslavepoll`, `mbslavesetcoil`, `mbslavesetdisc` … |
| 524 | 软定时器 | v0.0.2 | 0 |  |
| 527 | mmc5603 | v0.0.01 | 9 | `mmc5603_dakai`, `mmc5603_duid`, `mmc5603_dujiaodu`, `mmc5603_dujiaodu_gaosi`, `mmc5603_gsdujiaodu`, `mmc5603_guanbi`, `mmc5603_re_set`, `mmc5603_yun_xing` … |
| 528 | qmc6308 | v0.0.01 | 4 | `qmc6308_duid`, `qmc6308_dujiaodu`, `qmc6308_soft_init`, `qmc6308_up_dat` |
| 530 | da213b | v0.0.01 | 6 | `da213b_dakai`, `da213b_duid`, `da213b_dujiaodu`, `da213b_guanbi`, `da213b_soft_init`, `da213b_up_dat` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 541 | HC595四位数码管 | v0.0.2 | 3 | `init_hc595`, `led4_display`, `led4_display2` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 551 | PS2摇杆库(查表版本) | v0.0.2 | 2 | `ps2_x_jisuan001`, `ps2_x_lidu001` |
| 552 | SI5351驱动库 | v0.0.1 | 2 | `stc_si351_init`, `stc_si351_setfre` |
| 563 | SH1106 | v0.0.2 | 15 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_draw_circle`, `ssd1106_draw_line`, `ssd1106_draw_pixel`, `ssd1106_draw_rectangle`, `ssd1106_draw_round_rect`, `ssd1106_draw_triangel` … |
| 565 | DS1302实时时钟库 | v0.0.7 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 566 | SHT3X温湿度传感器 | v0.0.1 | 5 | `bsp_sht3xgettempandhumi`, `bsp_sht3xreadmeasurementbuffer`, `bsp_sht3xsoftreset`, `bsp_sht3xstartperiodicmeasurment`, `sht3x_init` |
| 568 | INA226电流功率监控芯片库 | v0.01 | 2 | `ina226_init`, `ina226_read_ivw` |
| 570 | Max7219驱动级联控制 | v0.0.1 | 9 | `init_max7219_ddms`, `init_max7219_display`, `init_max7219_dzx`, `init_max7219_light`, `init_max7219_scanlimit`, `init_max7219_ym`, `write_max7219_control`, `write_max7219_end` … |
| 581 | PT100测试 | v0.0.2 | 2 | `max31865_test`, `max31865_type` |
| 611 | 一键开发库 | v0.0.2 | 9 | `ku_baohan`, `ku_kongjiang`, `ku_pintypeisme_define`, `ku_pintypeisme_hongss`, `ku_pintypeisme_include`, `ku_shadowtype`, `ku_values`, `ku_yu_chuli_daima` … |
| 619 | CRC校验算法 | v0.0.5 | 1 | `ca_get_sum` |
| 620 | WT588F语音播放芯片 | v0.0.4 | 8 | `wt588f_bofang`, `wt588f_bohao`, `wt588f_init`, `wt588f_mang`, `wt588f_ting`, `wt588f_xiaoshu`, `wt588f_xunhuan`, `wt588f_yinliang` |
| 624 | IMU六轴姿态解算 | v0.0.1 | 2 | `imu_zitai`, `math_imu_yesim` |
| 625 | 卡尔曼滤波 | v0.0.1 | 4 | `kalmaninittt`, `kalmanruntt`, `kalmanzuobiaosta`, `kalmanzuobiaoxyz` |
| 629 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 654 | 字符处理 | v0.0.3 | 4 | `c51_buffercmp`, `c51_size`, `c51_sting`, `c51_sub_sting` |
| 656 | 宏，变量，引脚 | v0.0.2 | 8 | `def_shuoming`, `define_define`, `define_include`, `define_include2`, `elsedefined`, `guileikuang`, `guileikuang2`, `ifdefined` |
| 658 | 超声波 | v0.0.2 | 1 | `csb` |
| 659 | 读写 | v0.0.0 | 2 | `read`, `write` |
| 661 | 595发送程序 | v0.0.1 | 4 | `hc595`, `hc5fs`, `hckai`, `hckguan` |
| 662 | 595发送自建程序 | v0.0.1 | 4 | `hc595int`, `hc5fs`, `hckai`, `hckguan` |
| 663 | ws2812发送自建程序 | v0.0.1 | 5 | `qingling1`, `qingling2`, `ws2812int`, `ws2812send1`, `ws2812send2` |
| 665 | LB文本处理库 | v0.0.3 | 1 | `lb_text_library_value_to_text` |
| 666 | DS1302自建库 | v0.0.1 | 3 | `ds1302int`, `dsread`, `dswrite` |
| 668 | EP0x0000读写自建库 | v0.0.1 | 3 | `eprdu`, `eprq`, `eprxie` |
| 670 | AD模数自建库 | v0.0.1 | 3 | `ad2`, `adp10`, `adp11` |
| 672 | as5601 | v0.0.3 | 4 | `as5601_convertrawangletodegrees`, `as5601_getmagnetstrength`, `as5601_getrawangle`, `as5601_init` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 691 | 铁电存储器 | v0.0.0 | 1 | `fram_init` |
| 694 | ws2812发送自建（无延时）程序 | v0.0.1 | 5 | `qingling11`, `qingling21`, `ws2812int1`, `ws2812send11`, `ws2812send21` |
| 735 | 多线程任务库 | v0.0.2 | 6 | `os_init`, `red_cpuusage`, `red_systick_count`, `task_tim`, `tasktickdly`, `tick_hook` |
| 738 | ws2025库 | v0.0.1 | 8 | `ws2025`, `ws2025fuzhi`, `ws2025hsvrgb`, `ws2025jianbian`, `ws2025ql`, `ws2025rgbhsv`, `ws2025send`, `ws2025xunhuan` |
| 746 | 595李库 | v0.0.1 | 4 | `hc595li`, `hc5fsli`, `hcjiesu`, `hckaishi` |
| 747 | ws2025李库 | v0.0.1 | 7 | `ws2025fuzhili`, `ws2025jianbianli`, `ws2025li`, `ws2025qlli`, `ws2025rgbhsvli`, `ws2025sendli`, `ws2025xunhuanli` |
| 748 | OLED0.87 | v0.1 | 16 | `ssd1316_clear`, `ssd1316_color`, `ssd1316_display`, `ssd1316_draw_circle`, `ssd1316_draw_line`, `ssd1316_draw_pixel`, `ssd1316_draw_rectangle`, `ssd1316_draw_round_rect` … |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 769 | 舵机 | v0.0.2 | 1 | `servo_write` |
| 777 | 我的常用工具 | v0.1 | 7 | `bianliang`, `wanneng1`, `ys_us`, `ys_us_jq`, `zijia_a`, `zijia_b`, `zijia_c` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 787 | MP3 | v0.02 | 9 | `asr_mp3_cmd`, `asr_mp3_cmd1`, `asr_mp3_cmd2`, `asr_mp3_cmd_sz`, `asr_mp3_cmdzl`, `asr_mp3_dq`, `asr_mp3_dq1`, `asr_mp3_init` … |
| 789 | 数据处理 | v0.0.1 | 7 | `uart_data1`, `uart_data2`, `uart_data3`, `uart_data4`, `uart_data5`, `uart_data6`, `uart_data7` |
| 802 | HX712 | v0.0.4 | 4 | `hx712_get_gross_weight`, `hx712_get_net_weight`, `hx712_init`, `hx712_read_count` |
| 803 | TM1635 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1635_clear`, `tm1635_displaybit`, `tm1635_displaynum`, `tm1635_displaytime`, `tm1635_init` |
| 804 | TM16355 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm16355_clear`, `tm16355_displaybit`, `tm16355_displaynum`, `tm16355_displaytime`, `tm16355_init` |
| 884 | AS5600磁编码器 | v0.0.3 | 4 | `as5600_convertrawangletodegrees`, `as5600_getmagnetstrength`, `as5600_getrawangle`, `as5600_init` |
| 898 | 蜂鸣器库 | v1.1 | 2 | `buzzer_beep`, `buzzer_tick` |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 907 | 6 | v0.0.2 | 1 | `xxx_init` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1018 | TB6600步进电机控制器 | v0.1.0 | 13 | `tb6600_chax_buzhuan`, `tb6600_chax_jieduan`, `tb6600_chax_zhuangt`, `tb6600_chax_zhuansu`, `tb6600_chax_zhuanxiang`, `tb6600_chax_zuobiao`, `tb6600_dingshi_chuli`, `tb6600_qidong_huiling` … |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## C51（c51）— 136 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 19 | TM1650 | v0.0.4 | 7 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_clear`, `tm1650_display`, `tm1650_displaybit`, `tm1650_init` |
| 64 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_clear`, `tm1637_displaybit`, `tm1637_displaynum`, `tm1637_displaytime`, `tm1637_init` |
| 67 | RC522 | v0.0.3 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 68 | DHT11 | v0.0.1 | 2 | `dht11_init`, `dht11_read` |
| 69 |  DS18B20 | v0.0.3 | 2 | `ds18b20_init`, `ds18b20_read_temperature` |
| 90 | 长短按键状态 | v0.0.2 | 6 | `bluekey_count`, `bluekey_init`, `bluekey_scan`, `bluekey_type`, `bluekey_type_def`, `bluekey_type_set` |
| 94 | HT1621 | v0.0.2 | 4 | `ht1621_clear`, `ht1621_init`, `ht1621_wr_all_data`, `ht1621_wr_one_data` |
| 97 | BMP280 | v0.0.5 | 2 | `bmp280_init`, `bmp280_read` |
| 98 | HX711 | v0.0.4 | 4 | `hx711_get_gross_weight`, `hx711_get_net_weight`, `hx711_init`, `hx711_read_count` |
| 99 | PCF8591 | v0.0.3 | 3 | `pcf8591_analog_read`, `pcf8591_analog_write`, `pcf8591_init` |
| 102 | 1602液晶屏 | v0.0.5 | 6 | `liquidcrysta_clear`, `liquidcrysta_init`, `liquidcrysta_show_char`, `liquidcrysta_show_float`, `liquidcrysta_show_num`, `liquidcrysta_show_string` |
| 106 | NRF24L01 | v0.0.5 | 9 | `nrf24l01_radio_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_tx_add`, `nrf24l01_radio_tx_ch`, `nrf24l01_radio_tx_nbyte` … |
| 107 | DHTXX | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 108 | AT24CXX | v0.0.3 | 5 | `at24cxx_init`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 110 | DS3231 | v0.0.5 | 12 | `ds3231_clear_int_status`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 113 | LCD12864_KS0108 | v0.0.2 | 10 | `lcd12864_clear_ks0108`, `lcd12864_display_ks0108`, `lcd12864_init_ks0108`, `lcd12864_show_char_ks0108`, `lcd12864_show_float_ks0108`, `lcd12864_show_font_ks0108`, `lcd12864_show_num_ks0108`, `lcd12864_show_string_ks0108` … |
| 114 | MAX6675 | v0.0.3 | 4 | `max6675_init`, `max6675_read_temp`, `xxx1_init`, `xxx2_init` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 139 | 小工具补充集合 | v0.0.8 | 27 | `adc_js1`, `adp_js`, `diaodian_huanxin`, `float_char`, `includ_6`, `include_1`, `include_2`, `insertionsort_int` … |
| 140 | OLED12864补全图形部分 | v0.0.4 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 141 | ST7567驱动的LCD屏 | v0.04 | 14 | `st7567_lcd_clear`, `st7567_lcd_display`, `st7567_lcd_init`, `st7567_lcd_show_bmp`, `st7567_lcd_show_char`, `st7567_lcd_show_circle`, `st7567_lcd_show_float`, `st7567_lcd_show_font` … |
| 142 | HC165输入扩展库 | v0.0.3 | 5 | `hc165_dudingshu`, `hc165_dudingwei`, `hc165_dushuzu`, `hc165_duwei`, `hc165_int` |
| 143 | HC595输出扩展库 | v0.0.4 | 5 | `hc595_fashuzu`, `hc595_int`, `hc595_read`, `hc595_zhidingshu`, `hc595_zhidingwei` |
| 145 | OLED简易库 | v0.02 | 14 | `oledj_clear`, `oledj_clearx`, `oledj_display_off`, `oledj_display_on`, `oledj_drawbmp`, `oledj_init`, `oledj_liangdu`, `oledj_show_char` … |
| 226 | HT1621_LCD | v0.0.1 | 7 | `ht1621_lcd_clear`, `ht1621_lcd_clear_bit`, `ht1621_lcd_display_bit`, `ht1621_lcd_display_float`, `ht1621_lcd_display_num`, `ht1621_lcd_display_time`, `ht1621_lcd_init` |
| 229 | PCF8563 | v0.0.3 | 11 | `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_init1`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 261 | 28BYJ-48步进电机控制 | v1.0 | 8 | `chax_buzhuan`, `chax_zhuangt`, `chax_zhuansu`, `chax_zhuanxiang`, `dingshi_chuli`, `shez_buzhuan`, `shez_kongzhi`, `shez_zhuansu` |
| 265 | 时间片轮询任务库 | v0.06 | 5 | `lunxun_dingshi`, `lunxun_du`, `lunxun_interval`, `lunxun_on`, `lunxun_renwu` |
| 266 | ST7735S串口TFT屏驱动库 | v0.05 | 14 | `st7735s_draw_line`, `st7735s_tft_clear`, `st7735s_tft_draw_triangel`, `st7735s_tft_gui_drawpoint`, `st7735s_tft_init`, `st7735s_tft_show_bmp`, `st7735s_tft_show_char`, `st7735s_tft_show_circle` … |
| 275 | TM1637_6位显示 | v0.0.3 | 5 | `tm1637_6bit_clear_f`, `tm1637_6bit_displaybit_f`, `tm1637_6bit_displaynum_f`, `tm1637_6bit_displaytime_f`, `tm1637_6bit_init_f` |
| 284 | TM1638 | v0.0.1 | 9 | `pins_digital`, `tm1638_clear`, `tm1638_displayfloat`, `tm1638_displaynum`, `tm1638_displaynumatbit`, `tm1638_init`, `tm1638_read_key`, `xxx1_init` … |
| 290 | 红外NEC编码接收库 | v0.0.1 | 5 | `ir_available`, `ir_recv`, `ir_recv_addr`, `ir_recv_begin`, `ir_recv_callback` |
| 294 | 编程辅助_沿操作 | v0.0.2 | 4 | `pcon_pd`, `yan_mo_kuai`, `yan_s`, `yan_x` |
| 296 | 置位指令 | v0.0.1 | 2 | `zhi_0`, `zhi_1` |
| 300 | ST7735串口TFT屏驱动库 | v0.01 | 14 | `st7735_draw_line`, `st7735_tft_clear`, `st7735_tft_draw_triangel`, `st7735_tft_gui_drawpoint`, `st7735_tft_init`, `st7735_tft_show_bmp`, `st7735_tft_show_char`, `st7735_tft_show_circle` … |
| 301 | tm1628 | v0.0.1 | 4 | `tm1628_display_data`, `tm1628_init`, `xxx1_init`, `xxx2_init` |
| 302 | TB6600步进电机控制器 | v0.0.1 | 10 | `bujin_chax_buzhuan`, `bujin_chax_pai`, `bujin_chax_zhuangt`, `bujin_chax_zhuansu`, `bujin_chax_zhuanxiang`, `bujin_dingshi_chuli`, `bujin_shez_buzhuan`, `bujin_shez_lianzhuan` … |
| 332 | 按键状态 | v0.0.3 | 2 | `key_x_jisuan`, `key_x_shezhi` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 347 | tm1637读取按键 | v0.0.1 | 1 | `tm1637key` |
| 348 | tm1650读取按键 | v0.0.1 | 1 | `tm1650key` |
| 361 | AT24C02精简库 | v0.0.1 | 3 | `at24c02_init`, `at24c02_read`, `at24c02_write` |
| 362 | DS1302精简库 | v0.0.1 | 7 | `ds1302_light_date`, `ds1302_light_gettime`, `ds1302_light_init`, `ds1302_light_readtime`, `ds1302_light_settime`, `ds1302_light_settime1`, `ds1302_light_time` |
| 363 | LCD1602精简库 | v0.0.1 | 3 | `lcd1602_init_light`, `lcd1602_write_command`, `lcd1602_write_data` |
| 364 | LCD12864精简库 | v0.0.1 | 3 | `lcd12864_clear_st7920`, `lcd12864_init_st7920`, `lcd12864_show_bmp_drawing` |
| 365 | XPT2046精简库 | v0.0.1 | 1 | `xpt2046_readad` |
| 374 | AHT20 | v1.0.0 | 7 | `aht20_init_f`, `aht20_read_wenshi`, `aht20_while_cptp`, `aht_rst_int`, `aht_status_f`, `read_cal_enable`, `read_status` |
| 375 | SPL06 | v0.0.2 | 6 | `k_continuou`, `k_wendu`, `spl06_init`, `spl06_read`, `spl06_readpid`, `spl06_while` |
| 376 | 数码管直驱库 | v1.0 | 7 | `shumag_clear`, `shumag_dian`, `shumag_display`, `shumag_displaybit`, `shumag_init`, `shumag_shaomiao`, `smg_blink` |
| 377 | NTC值查表均值计算库 | v0.06 | 3 | `chabiao_lvbo`, `chabiao_temp`, `chabiao_tybiao` |
| 379 | 硬件AHT20 | v0.1.0 | 3 | `hard_r`, `hard_w`, `init_h` |
| 380 | 硬件SPL06 | v0.0.3 | 3 | `har_spl06_init`, `har_spl06_read`, `har_spl06_while` |
| 382 | qma7981模拟 | v0.0.2 | 7 | `qma7981_be_init`, `qma7981_new`, `qma7981_read_interrrp`, `qma7981_read_ints`, `qma7981_readby`, `qma7981_readstepc`, `qma7981_start_wakup` |
| 386 | 串口12864_7920 | v2.8 | 6 | `my_12864_chuan`, `my_string`, `my_txt_comd`, `my_txt_comd2`, `write_com`, `write_data` |
| 411 | gps | v0.0.2 | 10 | `gp_whileok`, `gps_gd`, `gps_init`, `gps_read_jw`, `gps_read_numb`, `gps_read_shijian`, `gps_read_usr`, `gps_shuomingshu_dxnb` … |
| 429 | tm1637_6bit读取按键 | v0.0.1 | 1 | `tm1637key_6bit` |
| 432 | 2812 | v0.2 | 3 | `ws2812_init`, `ws2812_show1`, `ws2812_show2` |
| 458 | QMC5883L地磁传感器 | v0.0.1 | 16 | `hmc_setup`, `xmc_continue`, `xmc_imis_xyz`, `xmc_init`, `xmc_read_cichqd`, `xmc_read_id`, `xmc_read_me`, `xmc_read_statata` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 467 | EC11编码器扫描库 | v0.1.5 | 3 | `ec11__jisuan`, `ec11__kuaiman`, `ec11__shezhi` |
| 468 | 免断电下载 | v0.0.0.1 | 3 | `runwhil`, `smmshu`, `uarinit` |
| 472 | 自定义中断 | v0.0.1 | 15 | `int_adc`, `int_c_l`, `int_cmp`, `int_dma`, `int_gpio`, `int_iic`, `int_lcm`, `int_lvd` … |
| 474 | 软件定时器 | v0.0.2 | 4 | `tim_bool`, `tim_offon`, `tim_run`, `tim_zhuce` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 527 | mmc5603 | v0.0.01 | 9 | `mmc5603_dakai`, `mmc5603_duid`, `mmc5603_dujiaodu`, `mmc5603_dujiaodu_gaosi`, `mmc5603_gsdujiaodu`, `mmc5603_guanbi`, `mmc5603_re_set`, `mmc5603_yun_xing` … |
| 528 | qmc6308 | v0.0.01 | 4 | `qmc6308_duid`, `qmc6308_dujiaodu`, `qmc6308_soft_init`, `qmc6308_up_dat` |
| 530 | da213b | v0.0.01 | 6 | `da213b_dakai`, `da213b_duid`, `da213b_dujiaodu`, `da213b_guanbi`, `da213b_soft_init`, `da213b_up_dat` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 541 | HC595四位数码管 | v0.0.2 | 3 | `init_hc595`, `led4_display`, `led4_display2` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 551 | PS2摇杆库(查表版本) | v0.0.2 | 2 | `ps2_x_jisuan001`, `ps2_x_lidu001` |
| 565 | DS1302实时时钟库 | v0.0.7 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 566 | SHT3X温湿度传感器 | v0.0.1 | 5 | `bsp_sht3xgettempandhumi`, `bsp_sht3xreadmeasurementbuffer`, `bsp_sht3xsoftreset`, `bsp_sht3xstartperiodicmeasurment`, `sht3x_init` |
| 568 | INA226电流功率监控芯片库 | v0.01 | 2 | `ina226_init`, `ina226_read_ivw` |
| 570 | Max7219驱动级联控制 | v0.0.1 | 9 | `init_max7219_ddms`, `init_max7219_display`, `init_max7219_dzx`, `init_max7219_light`, `init_max7219_scanlimit`, `init_max7219_ym`, `write_max7219_control`, `write_max7219_end` … |
| 572 | 土壤 | v0.0.1 | 1 | `soil_lnit` |
| 581 | PT100测试 | v0.0.2 | 2 | `max31865_test`, `max31865_type` |
| 611 | 一键开发库 | v0.0.2 | 9 | `ku_baohan`, `ku_kongjiang`, `ku_pintypeisme_define`, `ku_pintypeisme_hongss`, `ku_pintypeisme_include`, `ku_shadowtype`, `ku_values`, `ku_yu_chuli_daima` … |
| 619 | CRC校验算法 | v0.0.5 | 1 | `ca_get_sum` |
| 620 | WT588F语音播放芯片 | v0.0.4 | 8 | `wt588f_bofang`, `wt588f_bohao`, `wt588f_init`, `wt588f_mang`, `wt588f_ting`, `wt588f_xiaoshu`, `wt588f_xunhuan`, `wt588f_yinliang` |
| 624 | IMU六轴姿态解算 | v0.0.1 | 2 | `imu_zitai`, `math_imu_yesim` |
| 625 | 卡尔曼滤波 | v0.0.1 | 4 | `kalmaninittt`, `kalmanruntt`, `kalmanzuobiaosta`, `kalmanzuobiaoxyz` |
| 629 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 654 | 字符处理 | v0.0.3 | 4 | `c51_buffercmp`, `c51_size`, `c51_sting`, `c51_sub_sting` |
| 656 | 宏，变量，引脚 | v0.0.2 | 8 | `def_shuoming`, `define_define`, `define_include`, `define_include2`, `elsedefined`, `guileikuang`, `guileikuang2`, `ifdefined` |
| 658 | 超声波 | v0.0.2 | 1 | `csb` |
| 659 | 读写 | v0.0.0 | 2 | `read`, `write` |
| 661 | 595发送程序 | v0.0.1 | 4 | `hc595`, `hc5fs`, `hckai`, `hckguan` |
| 662 | 595发送自建程序 | v0.0.1 | 4 | `hc595int`, `hc5fs`, `hckai`, `hckguan` |
| 663 | ws2812发送自建程序 | v0.0.1 | 5 | `qingling1`, `qingling2`, `ws2812int`, `ws2812send1`, `ws2812send2` |
| 666 | DS1302自建库 | v0.0.1 | 3 | `ds1302int`, `dsread`, `dswrite` |
| 668 | EP0x0000读写自建库 | v0.0.1 | 3 | `eprdu`, `eprq`, `eprxie` |
| 670 | AD模数自建库 | v0.0.1 | 3 | `ad2`, `adp10`, `adp11` |
| 672 | as5601 | v0.0.3 | 4 | `as5601_convertrawangletodegrees`, `as5601_getmagnetstrength`, `as5601_getrawangle`, `as5601_init` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 691 | 铁电存储器 | v0.0.0 | 1 | `fram_init` |
| 694 | ws2812发送自建（无延时）程序 | v0.0.1 | 5 | `qingling11`, `qingling21`, `ws2812int1`, `ws2812send11`, `ws2812send21` |
| 723 | PCF8591_GetADC_CHx | v0.0.3 | 20 | `dmaiiccon`, `dmaiicint`, `dmaiicinterr13`, `dmaiicinterr24`, `dmaiicread`, `dmaiicwrite`, `i2c_acks`, `i2c_nacks` … |
| 725 | 同步舵机（延时控制） | v0.0.2 | 2 | `1`, `222` |
| 735 | 多线程任务库 | v0.0.2 | 6 | `os_init`, `red_cpuusage`, `red_systick_count`, `task_tim`, `tasktickdly`, `tick_hook` |
| 738 | ws2025库 | v0.0.1 | 8 | `ws2025`, `ws2025fuzhi`, `ws2025hsvrgb`, `ws2025jianbian`, `ws2025ql`, `ws2025rgbhsv`, `ws2025send`, `ws2025xunhuan` |
| 746 | 595李库 | v0.0.1 | 4 | `hc595li`, `hc5fsli`, `hcjiesu`, `hckaishi` |
| 747 | ws2025李库 | v0.0.1 | 7 | `ws2025fuzhili`, `ws2025jianbianli`, `ws2025li`, `ws2025qlli`, `ws2025rgbhsvli`, `ws2025sendli`, `ws2025xunhuanli` |
| 748 | OLED0.87 | v0.1 | 16 | `ssd1316_clear`, `ssd1316_color`, `ssd1316_display`, `ssd1316_draw_circle`, `ssd1316_draw_line`, `ssd1316_draw_pixel`, `ssd1316_draw_rectangle`, `ssd1316_draw_round_rect` … |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 769 | 舵机 | v0.0.2 | 1 | `servo_write` |
| 775 | LED灯闪烁 | v1.00 | 4 | `example_value_input`, `led`, `led_on`, `xxx_init` |
| 777 | 我的常用工具 | v0.1 | 7 | `bianliang`, `wanneng1`, `ys_us`, `ys_us_jq`, `zijia_a`, `zijia_b`, `zijia_c` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 789 | 数据处理 | v0.0.1 | 7 | `uart_data1`, `uart_data2`, `uart_data3`, `uart_data4`, `uart_data5`, `uart_data6`, `uart_data7` |
| 802 | HX712 | v0.0.4 | 4 | `hx712_get_gross_weight`, `hx712_get_net_weight`, `hx712_init`, `hx712_read_count` |
| 803 | TM1635 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1635_clear`, `tm1635_displaybit`, `tm1635_displaynum`, `tm1635_displaytime`, `tm1635_init` |
| 804 | TM16355 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm16355_clear`, `tm16355_displaybit`, `tm16355_displaynum`, `tm16355_displaytime`, `tm16355_init` |
| 805 | HX7133 | v0.0.4 | 4 | `hx7133_get_gross_weight`, `hx7133_get_net_weight`, `hx7133_init`, `hx7133_read_count` |
| 813 | TW-TTS语音合成模块 | v0.0.1 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 884 | AS5600磁编码器 | v0.0.3 | 4 | `as5600_convertrawangletodegrees`, `as5600_getmagnetstrength`, `as5600_getrawangle`, `as5600_init` |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 907 | 6 | v0.0.2 | 1 | `xxx_init` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1008 | 八位数码管字库 | v0.0.1 | 0 |  |
| 1013 | DS1302 | v0.0.1 | 0 |  |
| 1017 | 八位数码管应用库 | v1.0.4 | 0 |  |
| 1018 | TB6600步进电机控制器 | v0.1.0 | 13 | `tb6600_chax_buzhuan`, `tb6600_chax_jieduan`, `tb6600_chax_zhuangt`, `tb6600_chax_zhuansu`, `tb6600_chax_zhuanxiang`, `tb6600_chax_zuobiao`, `tb6600_dingshi_chuli`, `tb6600_qidong_huiling` … |
| 1023 | 图形化串口Pro | v3.6.1 | 0 |  |
| 1024 | 图形化舵机Pro | v1.5.0 | 0 |  |
| 1025 | 图形化按键Pro | v1.4.1 | 0 |  |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## STC32G（stc32g）— 136 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 19 | TM1650 | v0.0.4 | 7 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_clear`, `tm1650_display`, `tm1650_displaybit`, `tm1650_init` |
| 64 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_clear`, `tm1637_displaybit`, `tm1637_displaynum`, `tm1637_displaytime`, `tm1637_init` |
| 66 | VL53L0X | v0.0.2 | 2 | `vl53l0x_init`, `vl53l0x_read_range_single_millimeters` |
| 67 | RC522 | v0.0.3 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 71 | OLED12864 | v0.0.6 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 94 | HT1621 | v0.0.2 | 4 | `ht1621_clear`, `ht1621_init`, `ht1621_wr_all_data`, `ht1621_wr_one_data` |
| 97 | BMP280 | v0.0.5 | 2 | `bmp280_init`, `bmp280_read` |
| 98 | HX711 | v0.0.4 | 4 | `hx711_get_gross_weight`, `hx711_get_net_weight`, `hx711_init`, `hx711_read_count` |
| 99 | PCF8591 | v0.0.3 | 3 | `pcf8591_analog_read`, `pcf8591_analog_write`, `pcf8591_init` |
| 102 | 1602液晶屏 | v0.0.5 | 6 | `liquidcrysta_clear`, `liquidcrysta_init`, `liquidcrysta_show_char`, `liquidcrysta_show_float`, `liquidcrysta_show_num`, `liquidcrysta_show_string` |
| 103 | NOKIA5110 | v0.0.4 | 14 | `nokia5110_clear`, `nokia5110_display`, `nokia5110_fill`, `nokia5110_init`, `nokia5110_show_bmp`, `nokia5110_show_char`, `nokia5110_show_circle`, `nokia5110_show_float` … |
| 106 | NRF24L01 | v0.0.5 | 9 | `nrf24l01_radio_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_tx_add`, `nrf24l01_radio_tx_ch`, `nrf24l01_radio_tx_nbyte` … |
| 107 | DHTXX | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 108 | AT24CXX | v0.0.3 | 5 | `at24cxx_init`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 110 | DS3231 | v0.0.5 | 12 | `ds3231_clear_int_status`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 114 | MAX6675 | v0.0.3 | 4 | `max6675_init`, `max6675_read_temp`, `xxx1_init`, `xxx2_init` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 226 | HT1621_LCD | v0.0.1 | 7 | `ht1621_lcd_clear`, `ht1621_lcd_clear_bit`, `ht1621_lcd_display_bit`, `ht1621_lcd_display_float`, `ht1621_lcd_display_num`, `ht1621_lcd_display_time`, `ht1621_lcd_init` |
| 229 | PCF8563 | v0.0.3 | 11 | `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_init1`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 261 | 28BYJ-48步进电机控制 | v1.0 | 8 | `chax_buzhuan`, `chax_zhuangt`, `chax_zhuansu`, `chax_zhuanxiang`, `dingshi_chuli`, `shez_buzhuan`, `shez_kongzhi`, `shez_zhuansu` |
| 263 | 工作频率设置 | v0.0.2 | 1 | `stc32g_set_irc` |
| 264 | 工作频率设置 | v0.0.2 | 1 | `stc32g_set_irc` |
| 265 | 时间片轮询任务库 | v0.06 | 5 | `lunxun_dingshi`, `lunxun_du`, `lunxun_interval`, `lunxun_on`, `lunxun_renwu` |
| 267 | RTC | v0.0.2 | 11 | `rtc_clear_flag`, `rtc_date`, `rtc_get_flag_status`, `rtc_get_time`, `rtc_init`, `rtc_interrupt`, `rtc_it_config`, `rtc_read` … |
| 268 | SSD1306 | v0.0.7 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 270 | WS2812 | v0.0.2 | 5 | `ws2812_init`, `ws2812_show1`, `ws2812_show1_range`, `ws2812_show2`, `ws2812_show2_range` |
| 274 | LIN | v0.0.1 | 9 | `lin_interrupt_statecheck`, `linbus_interrupt`, `linbus_interrupt_enable`, `lininit`, `linreadid`, `linrxresponse`, `linsendheader`, `linsendmsg` … |
| 275 | TM1637_6位显示 | v0.0.3 | 5 | `tm1637_6bit_clear_f`, `tm1637_6bit_displaybit_f`, `tm1637_6bit_displaynum_f`, `tm1637_6bit_displaytime_f`, `tm1637_6bit_init_f` |
| 286 | ESP-01S | v0.0.1 | 17 | `esp8266_ap_set_server`, `esp8266_ap_set_tcp_server`, `esp8266_connect_wifi`, `esp8266_enable_multipleid`, `esp8266_exit_unvarnish_send`, `esp8266_get_cifsr`, `esp8266_get_cwlap`, `esp8266_get_gmr` … |
| 287 | 矩阵键盘扫描库 | v0.02 | 5 | `key_jianzhibianl`, `key_jisuanzhi`, `key_pyingjiao`, `key_shuoming`, `key_syingjiao` |
| 290 | 红外NEC编码接收库 | v0.0.1 | 5 | `ir_available`, `ir_recv`, `ir_recv_addr`, `ir_recv_begin`, `ir_recv_callback` |
| 292 | 8位MAX7219数码管 | v0.0.2 | 8 | `init_max7219`, `liangdu`, `max7219_float`, `max7219_time1`, `max7219_time2`, `qingchu`, `smg_display_num`, `write_max7219` |
| 295 | I/O 口中断 | v0.0.2 | 9 | `gpio_pin_interrupt_config`, `gpio_pin_interrupt_flag_clear`, `gpio_pin_interrupt_flag_get`, `gpio_pin_interrupt_set`, `gpio_port_interrupt_config`, `gpio_port_interrupt_e`, `gpio_port_interrupt_flag_clear`, `gpio_port_interrupt_flag_get` … |
| 299 | ST7735S | v0.0.6 | 21 | `st7735_backlight`, `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_color_mode`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint` … |
| 303 | 低功耗库 | v2 | 6 | `auto_freq`, `explain`, `readlvdf`, `s0mode`, `s1shuimian`, `s3shuimian` |
| 308 | 8位数码管 | v0.0.3 | 9 | `hc595_clear`, `hc595_clear_bit`, `hc595_display_bit`, `hc595_nix_display_float`, `hc595_nix_display_num`, `hc595_nix_scan_callback`, `hc595_time1`, `hc595_time2` … |
| 314 | mp3模块 | v0.0.1 | 4 | `mp3_cmd`, `mp3_cmd1`, `mp3_cmd2`, `mp3_init` |
| 331 | 全彩RGB | v0.0.2 | 11 | `stc8_flag`, `stc8_rgb_qingchu`, `stc8_rgb_qingchu1`, `stc8_rgb_qingchu2`, `stc8_rgb_rainbow`, `stc8_rgb_rainbowcycle`, `stc8_rgb_set_color`, `stc8_rgb_setbrightness` … |
| 332 | 按键状态 | v0.0.3 | 2 | `key_x_jisuan`, `key_x_shezhi` |
| 333 | pcf8574 | v2 | 5 | `erp_pcf8574_in`, `erp_pcf8574_mode2`, `erp_pcf8574_out`, `erp_pcf8574_start`, `erp_pcf8574_toggle` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 347 | tm1637读取按键 | v0.0.1 | 1 | `tm1637key` |
| 348 | tm1650读取按键 | v0.0.1 | 1 | `tm1650key` |
| 350 | 全彩灯珠 | v0.0.3 | 12 | `stc8_led_flag`, `stc8_led_init`, `stc8_led_qingchu`, `stc8_led_qingchu1`, `stc8_led_qingchu2`, `stc8_led_rainbow`, `stc8_led_rainbowcycle`, `stc8_led_set_color` … |
| 354 | lm全彩灯珠 | v0.0.5 | 12 | `stc8_led_flag`, `stc8_led_init`, `stc8_led_qingchu`, `stc8_led_qingchu1`, `stc8_led_qingchu2`, `stc8_led_rainbow`, `stc8_led_rainbowcycle`, `stc8_led_set_color` … |
| 355 | 无线遥控 | v0.0.1 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_init`, `bluerf_matchcode`, `bluerf_send_number` |
| 356 | 无线接收 | v0.0.2 | 6 | `rf_available`, `rf_bitlen`, `rf_init`, `rf_protocol`, `rf_resetavailable`, `rf_value` |
| 357 | ST7789 | v0.0.5 | 19 | `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_color_mode`, `st7789_direction`, `st7789_draw_circle`, `st7789_draw_img16`, `st7789_draw_line` … |
| 368 | ST7789彩屏触摸 | v0.0.2 | 5 | `st7789_touch_get_point`, `st7789_touch_get_tp01`, `st7789_touch_get_tp2`, `st7789_touch_init`, `st7789_touch_read_raw_x` |
| 372 | usb库（半成品 | v0.25 | 1 | `usbinit` |
| 373 | 比较器库 | v1.2 | 2 | `cmp9config`, `cmp9youhua` |
| 374 | AHT20 | v1.0.0 | 7 | `aht20_init_f`, `aht20_read_wenshi`, `aht20_while_cptp`, `aht_rst_int`, `aht_status_f`, `read_cal_enable`, `read_status` |
| 375 | SPL06 | v0.0.2 | 6 | `k_continuou`, `k_wendu`, `spl06_init`, `spl06_read`, `spl06_readpid`, `spl06_while` |
| 377 | NTC值查表均值计算库 | v0.06 | 3 | `chabiao_lvbo`, `chabiao_temp`, `chabiao_tybiao` |
| 379 | 硬件AHT20 | v0.1.0 | 3 | `hard_r`, `hard_w`, `init_h` |
| 380 | 硬件SPL06 | v0.0.3 | 3 | `har_spl06_init`, `har_spl06_read`, `har_spl06_while` |
| 381 | TM1809 | v0.0.3 | 3 | `stc8_tm1809_init`, `stc8_tm1809_set_color`, `stc8_tm1809_show` |
| 382 | qma7981模拟 | v0.0.2 | 7 | `qma7981_be_init`, `qma7981_new`, `qma7981_read_interrrp`, `qma7981_read_ints`, `qma7981_readby`, `qma7981_readstepc`, `qma7981_start_wakup` |
| 411 | gps | v0.0.2 | 10 | `gp_whileok`, `gps_gd`, `gps_init`, `gps_read_jw`, `gps_read_numb`, `gps_read_shijian`, `gps_read_usr`, `gps_shuomingshu_dxnb` … |
| 429 | tm1637_6bit读取按键 | v0.0.1 | 1 | `tm1637key_6bit` |
| 430 | OLED0.96和91通用 | v6.6 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 448 | P2.5颗粒模块（SY210） | v0.0.1 | 2 | `sy210_init`, `sy210_shuju` |
| 458 | QMC5883L地磁传感器 | v0.0.1 | 16 | `hmc_setup`, `xmc_continue`, `xmc_imis_xyz`, `xmc_init`, `xmc_read_cichqd`, `xmc_read_id`, `xmc_read_me`, `xmc_read_statata` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 468 | 免断电下载 | v0.0.0.1 | 3 | `runwhil`, `smmshu`, `uarinit` |
| 472 | 自定义中断 | v0.0.1 | 15 | `int_adc`, `int_c_l`, `int_cmp`, `int_dma`, `int_gpio`, `int_iic`, `int_lcm`, `int_lvd` … |
| 473 | 万能I2C驱动 | v0.0.3 | 20 | `dmaiiccon`, `dmaiicint`, `dmaiicinterr13`, `dmaiicinterr24`, `dmaiicread`, `dmaiicwrite`, `i2c_acks`, `i2c_nacks` … |
| 474 | 软件定时器 | v0.0.2 | 4 | `tim_bool`, `tim_offon`, `tim_run`, `tim_zhuce` |
| 477 | GC9A01A | v0.0.2 | 21 | `gc9a01a_backlight`, `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_color_mode`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint` … |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 486 | 进制转换 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 489 | Modbus从机库 | v0.0.2 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslavepoll`, `mbslavesetcoil`, `mbslavesetdisc` … |
| 495 | ILI9488 | v0.0.3 | 21 | `ili9488_clear`, `ili9488_color`, `ili9488_color_block`, `ili9488_color_mode`, `ili9488_direction`, `ili9488_draw_circle`, `ili9488_draw_img16`, `ili9488_draw_line` … |
| 506 | HC595控制 | v0.0.1 | 5 | `hc595_qingchu`, `hc595_sendarr`, `hc595_sendbit`, `hc595_sendbyte`, `hc595init` |
| 515 | Modbus主机库 | v0.0.1 | 12 | `mbmasterinit`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil`, `mbmasterreqwritecoil_s` … |
| 521 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 525 | ST7789(spi) | v0.0.4 | 21 | `stc8_st7789_backlight`, `stc8_st7789_clear`, `stc8_st7789_color`, `stc8_st7789_color_block`, `stc8_st7789_color_mode`, `stc8_st7789_drawcircle`, `stc8_st7789_drawline`, `stc8_st7789_drawpoint` … |
| 527 | mmc5603 | v0.0.01 | 9 | `mmc5603_dakai`, `mmc5603_duid`, `mmc5603_dujiaodu`, `mmc5603_dujiaodu_gaosi`, `mmc5603_gsdujiaodu`, `mmc5603_guanbi`, `mmc5603_re_set`, `mmc5603_yun_xing` … |
| 528 | qmc6308 | v0.0.01 | 4 | `qmc6308_duid`, `qmc6308_dujiaodu`, `qmc6308_soft_init`, `qmc6308_up_dat` |
| 529 | qmc6310 | v0.0.1 | 4 | `qmc6310_duid`, `qmc6310_dujiaodu`, `qmc6310_soft_init`, `qmc6310_up_dat` |
| 530 | da213b | v0.0.01 | 6 | `da213b_dakai`, `da213b_duid`, `da213b_dujiaodu`, `da213b_guanbi`, `da213b_soft_init`, `da213b_up_dat` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 541 | HC595四位数码管 | v0.0.2 | 3 | `init_hc595`, `led4_display`, `led4_display2` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 551 | PS2摇杆库(查表版本) | v0.0.2 | 2 | `ps2_x_jisuan001`, `ps2_x_lidu001` |
| 552 | SI5351驱动库 | v0.0.1 | 2 | `stc_si351_init`, `stc_si351_setfre` |
| 563 | SH1106 | v0.0.2 | 15 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_draw_circle`, `ssd1106_draw_line`, `ssd1106_draw_pixel`, `ssd1106_draw_rectangle`, `ssd1106_draw_round_rect`, `ssd1106_draw_triangel` … |
| 569 | 多级菜单 | v0.0.2 | 9 | `stc32_cut1_bmenu`, `stc32_cut2_bmenu`, `stc32_cut_bmenu`, `stc32_luoji_menu`, `stc32_luoji_submenu`, `stc32_main_menu`, `stc32_startup_menu`, `stc32_submenu` … |
| 570 | Max7219驱动级联控制 | v0.0.1 | 9 | `init_max7219_ddms`, `init_max7219_display`, `init_max7219_dzx`, `init_max7219_light`, `init_max7219_scanlimit`, `init_max7219_ym`, `write_max7219_control`, `write_max7219_end` … |
| 586 | ST7789彩屏 | v0.0.1 | 20 | `wst7789_clear`, `wst7789_clear_16`, `wst7789_color`, `wst7789_color_block`, `wst7789_color_mode`, `wst7789_direction`, `wst7789_draw_circle`, `wst7789_draw_img16` … |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 610 | i2s | v0.0.1 | 10 | `du_i2s`, `i2s_enable`, `i2s_fa_gaowei`, `i2s_imnumbers`, `i2s_imstringis`, `i2s_interrupt_s`, `i2s_mainsinit`, `i2s_open_intter` … |
| 611 | 一键开发库 | v0.0.2 | 9 | `ku_baohan`, `ku_kongjiang`, `ku_pintypeisme_define`, `ku_pintypeisme_hongss`, `ku_pintypeisme_include`, `ku_shadowtype`, `ku_values`, `ku_yu_chuli_daima` … |
| 612 | MAX31865 | v0.01 | 10 | `help`, `max31865_autoconvert`, `max31865_clearfault`, `max31865_enable50hz`, `max31865_enablebias`, `max31865_readfault`, `max31865_readrtd`, `max31865_setdrdy` … |
| 613 |   位运算 | v0.0.3 | 8 | `add_ope`, `add_wise`, `and_ope`, `and_wise`, `or_ope`, `or_wise`, `sub_ope`, `sub_wise` |
| 614 | 多路舵机 | v0.02 | 3 | `servo_create`, `servo_init`, `servo_setangle` |
| 617 | 程序转向控制 | v0.01 | 5 | `break`, `goto_mark`, `goto_pro`, `return_0`, `return_1` |
| 619 | CRC校验算法 | v0.0.5 | 1 | `ca_get_sum` |
| 623 | 宏定义 | v0.0.3 | 3 | `define_char`, `define_name`, `define_name2` |
| 624 | IMU六轴姿态解算 | v0.0.1 | 2 | `imu_zitai`, `math_imu_yesim` |
| 625 | 卡尔曼滤波 | v0.0.1 | 4 | `kalmaninittt`, `kalmanruntt`, `kalmanzuobiaosta`, `kalmanzuobiaoxyz` |
| 629 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 654 | 字符处理 | v0.0.3 | 4 | `c51_buffercmp`, `c51_size`, `c51_sting`, `c51_sub_sting` |
| 655 | FIFO缓存 | v0.0.2 | 6 | `stc_fifo_available`, `stc_fifo_init`, `stc_fifo_read`, `stc_fifo_read_all_buf`, `stc_fifo_store_all_char`, `stc_fifo_store_char` |
| 656 | 宏，变量，引脚 | v0.0.2 | 8 | `def_shuoming`, `define_define`, `define_include`, `define_include2`, `elsedefined`, `guileikuang`, `guileikuang2`, `ifdefined` |
| 658 | 超声波 | v0.0.2 | 1 | `csb` |
| 659 | 读写 | v0.0.0 | 2 | `read`, `write` |
| 672 | as5601 | v0.0.3 | 4 | `as5601_convertrawangletodegrees`, `as5601_getmagnetstrength`, `as5601_getrawangle`, `as5601_init` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 691 | 铁电存储器 | v0.0.0 | 1 | `fram_init` |
| 735 | 多线程任务库 | v0.0.2 | 6 | `os_init`, `red_cpuusage`, `red_systick_count`, `task_tim`, `tasktickdly`, `tick_hook` |
| 748 | OLED0.87 | v0.1 | 16 | `ssd1316_clear`, `ssd1316_color`, `ssd1316_display`, `ssd1316_draw_circle`, `ssd1316_draw_line`, `ssd1316_draw_pixel`, `ssd1316_draw_rectangle`, `ssd1316_draw_round_rect` … |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 769 | 舵机 | v0.0.2 | 1 | `servo_write` |
| 777 | 我的常用工具 | v0.1 | 7 | `bianliang`, `wanneng1`, `ys_us`, `ys_us_jq`, `zijia_a`, `zijia_b`, `zijia_c` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 789 | 数据处理 | v0.0.1 | 7 | `uart_data1`, `uart_data2`, `uart_data3`, `uart_data4`, `uart_data5`, `uart_data6`, `uart_data7` |
| 802 | HX712 | v0.0.4 | 4 | `hx712_get_gross_weight`, `hx712_get_net_weight`, `hx712_init`, `hx712_read_count` |
| 803 | TM1635 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1635_clear`, `tm1635_displaybit`, `tm1635_displaynum`, `tm1635_displaytime`, `tm1635_init` |
| 804 | TM16355 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm16355_clear`, `tm16355_displaybit`, `tm16355_displaynum`, `tm16355_displaytime`, `tm16355_init` |
| 812 | TW-TTS语音合成模块 | v0.0.1 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 974 | PID控制器 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1006 | LCD12864液晶屏ST7920 驱动 | v1.2.0 | 0 |  |
| 1007 | 编码器 | v0.0.1 | 0 |  |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## STC12（stc12）— 135 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 19 | TM1650 | v0.0.4 | 7 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_clear`, `tm1650_display`, `tm1650_displaybit`, `tm1650_init` |
| 64 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_clear`, `tm1637_displaybit`, `tm1637_displaynum`, `tm1637_displaytime`, `tm1637_init` |
| 66 | VL53L0X | v0.0.2 | 2 | `vl53l0x_init`, `vl53l0x_read_range_single_millimeters` |
| 67 | RC522 | v0.0.3 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 68 | DHT11 | v0.0.1 | 2 | `dht11_init`, `dht11_read` |
| 69 |  DS18B20 | v0.0.3 | 2 | `ds18b20_init`, `ds18b20_read_temperature` |
| 71 | OLED12864 | v0.0.6 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 90 | 长短按键状态 | v0.0.2 | 6 | `bluekey_count`, `bluekey_init`, `bluekey_scan`, `bluekey_type`, `bluekey_type_def`, `bluekey_type_set` |
| 94 | HT1621 | v0.0.2 | 4 | `ht1621_clear`, `ht1621_init`, `ht1621_wr_all_data`, `ht1621_wr_one_data` |
| 97 | BMP280 | v0.0.5 | 2 | `bmp280_init`, `bmp280_read` |
| 98 | HX711 | v0.0.4 | 4 | `hx711_get_gross_weight`, `hx711_get_net_weight`, `hx711_init`, `hx711_read_count` |
| 99 | PCF8591 | v0.0.3 | 3 | `pcf8591_analog_read`, `pcf8591_analog_write`, `pcf8591_init` |
| 102 | 1602液晶屏 | v0.0.5 | 6 | `liquidcrysta_clear`, `liquidcrysta_init`, `liquidcrysta_show_char`, `liquidcrysta_show_float`, `liquidcrysta_show_num`, `liquidcrysta_show_string` |
| 103 | NOKIA5110 | v0.0.4 | 14 | `nokia5110_clear`, `nokia5110_display`, `nokia5110_fill`, `nokia5110_init`, `nokia5110_show_bmp`, `nokia5110_show_char`, `nokia5110_show_circle`, `nokia5110_show_float` … |
| 106 | NRF24L01 | v0.0.5 | 9 | `nrf24l01_radio_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_tx_add`, `nrf24l01_radio_tx_ch`, `nrf24l01_radio_tx_nbyte` … |
| 107 | DHTXX | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 108 | AT24CXX | v0.0.3 | 5 | `at24cxx_init`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 110 | DS3231 | v0.0.5 | 12 | `ds3231_clear_int_status`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 113 | LCD12864_KS0108 | v0.0.2 | 10 | `lcd12864_clear_ks0108`, `lcd12864_display_ks0108`, `lcd12864_init_ks0108`, `lcd12864_show_char_ks0108`, `lcd12864_show_float_ks0108`, `lcd12864_show_font_ks0108`, `lcd12864_show_num_ks0108`, `lcd12864_show_string_ks0108` … |
| 114 | MAX6675 | v0.0.3 | 4 | `max6675_init`, `max6675_read_temp`, `xxx1_init`, `xxx2_init` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 139 | 小工具补充集合 | v0.0.8 | 27 | `adc_js1`, `adp_js`, `diaodian_huanxin`, `float_char`, `includ_6`, `include_1`, `include_2`, `insertionsort_int` … |
| 140 | OLED12864补全图形部分 | v0.0.4 | 14 | `oled12864_clear`, `oled12864_display`, `oled12864_display_off`, `oled12864_display_on`, `oled12864_init`, `oled12864_show_bmp`, `oled12864_show_char`, `oled12864_show_circle` … |
| 141 | ST7567驱动的LCD屏 | v0.04 | 14 | `st7567_lcd_clear`, `st7567_lcd_display`, `st7567_lcd_init`, `st7567_lcd_show_bmp`, `st7567_lcd_show_char`, `st7567_lcd_show_circle`, `st7567_lcd_show_float`, `st7567_lcd_show_font` … |
| 142 | HC165输入扩展库 | v0.0.3 | 5 | `hc165_dudingshu`, `hc165_dudingwei`, `hc165_dushuzu`, `hc165_duwei`, `hc165_int` |
| 143 | HC595输出扩展库 | v0.0.4 | 5 | `hc595_fashuzu`, `hc595_int`, `hc595_read`, `hc595_zhidingshu`, `hc595_zhidingwei` |
| 145 | OLED简易库 | v0.02 | 14 | `oledj_clear`, `oledj_clearx`, `oledj_display_off`, `oledj_display_on`, `oledj_drawbmp`, `oledj_init`, `oledj_liangdu`, `oledj_show_char` … |
| 226 | HT1621_LCD | v0.0.1 | 7 | `ht1621_lcd_clear`, `ht1621_lcd_clear_bit`, `ht1621_lcd_display_bit`, `ht1621_lcd_display_float`, `ht1621_lcd_display_num`, `ht1621_lcd_display_time`, `ht1621_lcd_init` |
| 229 | PCF8563 | v0.0.3 | 11 | `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_init1`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 261 | 28BYJ-48步进电机控制 | v1.0 | 8 | `chax_buzhuan`, `chax_zhuangt`, `chax_zhuansu`, `chax_zhuanxiang`, `dingshi_chuli`, `shez_buzhuan`, `shez_kongzhi`, `shez_zhuansu` |
| 262 | STC12C56_ADC | v0.0.2 | 2 | `stc12c56_adc_init_8pin`, `stc12c56_adc_read` |
| 265 | 时间片轮询任务库 | v0.06 | 5 | `lunxun_dingshi`, `lunxun_du`, `lunxun_interval`, `lunxun_on`, `lunxun_renwu` |
| 266 | ST7735S串口TFT屏驱动库 | v0.05 | 14 | `st7735s_draw_line`, `st7735s_tft_clear`, `st7735s_tft_draw_triangel`, `st7735s_tft_gui_drawpoint`, `st7735s_tft_init`, `st7735s_tft_show_bmp`, `st7735s_tft_show_char`, `st7735s_tft_show_circle` … |
| 268 | SSD1306 | v0.0.7 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 275 | TM1637_6位显示 | v0.0.3 | 5 | `tm1637_6bit_clear_f`, `tm1637_6bit_displaybit_f`, `tm1637_6bit_displaynum_f`, `tm1637_6bit_displaytime_f`, `tm1637_6bit_init_f` |
| 284 | TM1638 | v0.0.1 | 9 | `pins_digital`, `tm1638_clear`, `tm1638_displayfloat`, `tm1638_displaynum`, `tm1638_displaynumatbit`, `tm1638_init`, `tm1638_read_key`, `xxx1_init` … |
| 287 | 矩阵键盘扫描库 | v0.02 | 5 | `key_jianzhibianl`, `key_jisuanzhi`, `key_pyingjiao`, `key_shuoming`, `key_syingjiao` |
| 290 | 红外NEC编码接收库 | v0.0.1 | 5 | `ir_available`, `ir_recv`, `ir_recv_addr`, `ir_recv_begin`, `ir_recv_callback` |
| 294 | 编程辅助_沿操作 | v0.0.2 | 4 | `pcon_pd`, `yan_mo_kuai`, `yan_s`, `yan_x` |
| 296 | 置位指令 | v0.0.1 | 2 | `zhi_0`, `zhi_1` |
| 300 | ST7735串口TFT屏驱动库 | v0.01 | 14 | `st7735_draw_line`, `st7735_tft_clear`, `st7735_tft_draw_triangel`, `st7735_tft_gui_drawpoint`, `st7735_tft_init`, `st7735_tft_show_bmp`, `st7735_tft_show_char`, `st7735_tft_show_circle` … |
| 301 | tm1628 | v0.0.1 | 4 | `tm1628_display_data`, `tm1628_init`, `xxx1_init`, `xxx2_init` |
| 302 | TB6600步进电机控制器 | v0.0.1 | 10 | `bujin_chax_buzhuan`, `bujin_chax_pai`, `bujin_chax_zhuangt`, `bujin_chax_zhuansu`, `bujin_chax_zhuanxiang`, `bujin_dingshi_chuli`, `bujin_shez_buzhuan`, `bujin_shez_lianzhuan` … |
| 303 | 低功耗库 | v2 | 6 | `auto_freq`, `explain`, `readlvdf`, `s0mode`, `s1shuimian`, `s3shuimian` |
| 332 | 按键状态 | v0.0.3 | 2 | `key_x_jisuan`, `key_x_shezhi` |
| 333 | pcf8574 | v2 | 5 | `erp_pcf8574_in`, `erp_pcf8574_mode2`, `erp_pcf8574_out`, `erp_pcf8574_start`, `erp_pcf8574_toggle` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 345 | TM1638按键&数码管 | v0.0.3 | 11 | `stc8_tm1638_mun`, `stc8_tm1638_red_key`, `stc8_tm1638begin`, `stc8_tm1638brightness`, `stc8_tm1638clear`, `stc8_tm1638display_bit`, `stc8_tm1638display_float`, `stc8_tm1638display_num` … |
| 347 | tm1637读取按键 | v0.0.1 | 1 | `tm1637key` |
| 348 | tm1650读取按键 | v0.0.1 | 1 | `tm1650key` |
| 373 | 比较器库 | v1.2 | 2 | `cmp9config`, `cmp9youhua` |
| 374 | AHT20 | v1.0.0 | 7 | `aht20_init_f`, `aht20_read_wenshi`, `aht20_while_cptp`, `aht_rst_int`, `aht_status_f`, `read_cal_enable`, `read_status` |
| 375 | SPL06 | v0.0.2 | 6 | `k_continuou`, `k_wendu`, `spl06_init`, `spl06_read`, `spl06_readpid`, `spl06_while` |
| 376 | 数码管直驱库 | v1.0 | 7 | `shumag_clear`, `shumag_dian`, `shumag_display`, `shumag_displaybit`, `shumag_init`, `shumag_shaomiao`, `smg_blink` |
| 377 | NTC值查表均值计算库 | v0.06 | 3 | `chabiao_lvbo`, `chabiao_temp`, `chabiao_tybiao` |
| 379 | 硬件AHT20 | v0.1.0 | 3 | `hard_r`, `hard_w`, `init_h` |
| 380 | 硬件SPL06 | v0.0.3 | 3 | `har_spl06_init`, `har_spl06_read`, `har_spl06_while` |
| 382 | qma7981模拟 | v0.0.2 | 7 | `qma7981_be_init`, `qma7981_new`, `qma7981_read_interrrp`, `qma7981_read_ints`, `qma7981_readby`, `qma7981_readstepc`, `qma7981_start_wakup` |
| 411 | gps | v0.0.2 | 10 | `gp_whileok`, `gps_gd`, `gps_init`, `gps_read_jw`, `gps_read_numb`, `gps_read_shijian`, `gps_read_usr`, `gps_shuomingshu_dxnb` … |
| 429 | tm1637_6bit读取按键 | v0.0.1 | 1 | `tm1637key_6bit` |
| 430 | OLED0.96和91通用 | v6.6 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 458 | QMC5883L地磁传感器 | v0.0.1 | 16 | `hmc_setup`, `xmc_continue`, `xmc_imis_xyz`, `xmc_init`, `xmc_read_cichqd`, `xmc_read_id`, `xmc_read_me`, `xmc_read_statata` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 467 | EC11编码器扫描库 | v0.1.5 | 3 | `ec11__jisuan`, `ec11__kuaiman`, `ec11__shezhi` |
| 468 | 免断电下载 | v0.0.0.1 | 3 | `runwhil`, `smmshu`, `uarinit` |
| 472 | 自定义中断 | v0.0.1 | 15 | `int_adc`, `int_c_l`, `int_cmp`, `int_dma`, `int_gpio`, `int_iic`, `int_lcm`, `int_lvd` … |
| 473 | 万能I2C驱动 | v0.0.3 | 20 | `dmaiiccon`, `dmaiicint`, `dmaiicinterr13`, `dmaiicinterr24`, `dmaiicread`, `dmaiicwrite`, `i2c_acks`, `i2c_nacks` … |
| 474 | 软件定时器 | v0.0.2 | 4 | `tim_bool`, `tim_offon`, `tim_run`, `tim_zhuce` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 486 | 进制转换 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 499 | ModbusSlave-ID | v1.0.1 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslavepoll`, `mbslavesetcoil`, `mbslavesetdisc` … |
| 524 | 软定时器 | v0.0.2 | 0 |  |
| 525 | ST7789(spi) | v0.0.4 | 21 | `stc8_st7789_backlight`, `stc8_st7789_clear`, `stc8_st7789_color`, `stc8_st7789_color_block`, `stc8_st7789_color_mode`, `stc8_st7789_drawcircle`, `stc8_st7789_drawline`, `stc8_st7789_drawpoint` … |
| 527 | mmc5603 | v0.0.01 | 9 | `mmc5603_dakai`, `mmc5603_duid`, `mmc5603_dujiaodu`, `mmc5603_dujiaodu_gaosi`, `mmc5603_gsdujiaodu`, `mmc5603_guanbi`, `mmc5603_re_set`, `mmc5603_yun_xing` … |
| 528 | qmc6308 | v0.0.01 | 4 | `qmc6308_duid`, `qmc6308_dujiaodu`, `qmc6308_soft_init`, `qmc6308_up_dat` |
| 530 | da213b | v0.0.01 | 6 | `da213b_dakai`, `da213b_duid`, `da213b_dujiaodu`, `da213b_guanbi`, `da213b_soft_init`, `da213b_up_dat` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 551 | PS2摇杆库(查表版本) | v0.0.2 | 2 | `ps2_x_jisuan001`, `ps2_x_lidu001` |
| 552 | SI5351驱动库 | v0.0.1 | 2 | `stc_si351_init`, `stc_si351_setfre` |
| 563 | SH1106 | v0.0.2 | 15 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_draw_circle`, `ssd1106_draw_line`, `ssd1106_draw_pixel`, `ssd1106_draw_rectangle`, `ssd1106_draw_round_rect`, `ssd1106_draw_triangel` … |
| 565 | DS1302实时时钟库 | v0.0.7 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 566 | SHT3X温湿度传感器 | v0.0.1 | 5 | `bsp_sht3xgettempandhumi`, `bsp_sht3xreadmeasurementbuffer`, `bsp_sht3xsoftreset`, `bsp_sht3xstartperiodicmeasurment`, `sht3x_init` |
| 568 | INA226电流功率监控芯片库 | v0.01 | 2 | `ina226_init`, `ina226_read_ivw` |
| 570 | Max7219驱动级联控制 | v0.0.1 | 9 | `init_max7219_ddms`, `init_max7219_display`, `init_max7219_dzx`, `init_max7219_light`, `init_max7219_scanlimit`, `init_max7219_ym`, `write_max7219_control`, `write_max7219_end` … |
| 581 | PT100测试 | v0.0.2 | 2 | `max31865_test`, `max31865_type` |
| 611 | 一键开发库 | v0.0.2 | 9 | `ku_baohan`, `ku_kongjiang`, `ku_pintypeisme_define`, `ku_pintypeisme_hongss`, `ku_pintypeisme_include`, `ku_shadowtype`, `ku_values`, `ku_yu_chuli_daima` … |
| 619 | CRC校验算法 | v0.0.5 | 1 | `ca_get_sum` |
| 620 | WT588F语音播放芯片 | v0.0.4 | 8 | `wt588f_bofang`, `wt588f_bohao`, `wt588f_init`, `wt588f_mang`, `wt588f_ting`, `wt588f_xiaoshu`, `wt588f_xunhuan`, `wt588f_yinliang` |
| 624 | IMU六轴姿态解算 | v0.0.1 | 2 | `imu_zitai`, `math_imu_yesim` |
| 625 | 卡尔曼滤波 | v0.0.1 | 4 | `kalmaninittt`, `kalmanruntt`, `kalmanzuobiaosta`, `kalmanzuobiaoxyz` |
| 629 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 654 | 字符处理 | v0.0.3 | 4 | `c51_buffercmp`, `c51_size`, `c51_sting`, `c51_sub_sting` |
| 656 | 宏，变量，引脚 | v0.0.2 | 8 | `def_shuoming`, `define_define`, `define_include`, `define_include2`, `elsedefined`, `guileikuang`, `guileikuang2`, `ifdefined` |
| 658 | 超声波 | v0.0.2 | 1 | `csb` |
| 659 | 读写 | v0.0.0 | 2 | `read`, `write` |
| 661 | 595发送程序 | v0.0.1 | 4 | `hc595`, `hc5fs`, `hckai`, `hckguan` |
| 662 | 595发送自建程序 | v0.0.1 | 4 | `hc595int`, `hc5fs`, `hckai`, `hckguan` |
| 663 | ws2812发送自建程序 | v0.0.1 | 5 | `qingling1`, `qingling2`, `ws2812int`, `ws2812send1`, `ws2812send2` |
| 666 | DS1302自建库 | v0.0.1 | 3 | `ds1302int`, `dsread`, `dswrite` |
| 668 | EP0x0000读写自建库 | v0.0.1 | 3 | `eprdu`, `eprq`, `eprxie` |
| 670 | AD模数自建库 | v0.0.1 | 3 | `ad2`, `adp10`, `adp11` |
| 672 | as5601 | v0.0.3 | 4 | `as5601_convertrawangletodegrees`, `as5601_getmagnetstrength`, `as5601_getrawangle`, `as5601_init` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 691 | 铁电存储器 | v0.0.0 | 1 | `fram_init` |
| 694 | ws2812发送自建（无延时）程序 | v0.0.1 | 5 | `qingling11`, `qingling21`, `ws2812int1`, `ws2812send11`, `ws2812send21` |
| 735 | 多线程任务库 | v0.0.2 | 6 | `os_init`, `red_cpuusage`, `red_systick_count`, `task_tim`, `tasktickdly`, `tick_hook` |
| 738 | ws2025库 | v0.0.1 | 8 | `ws2025`, `ws2025fuzhi`, `ws2025hsvrgb`, `ws2025jianbian`, `ws2025ql`, `ws2025rgbhsv`, `ws2025send`, `ws2025xunhuan` |
| 746 | 595李库 | v0.0.1 | 4 | `hc595li`, `hc5fsli`, `hcjiesu`, `hckaishi` |
| 747 | ws2025李库 | v0.0.1 | 7 | `ws2025fuzhili`, `ws2025jianbianli`, `ws2025li`, `ws2025qlli`, `ws2025rgbhsvli`, `ws2025sendli`, `ws2025xunhuanli` |
| 748 | OLED0.87 | v0.1 | 16 | `ssd1316_clear`, `ssd1316_color`, `ssd1316_display`, `ssd1316_draw_circle`, `ssd1316_draw_line`, `ssd1316_draw_pixel`, `ssd1316_draw_rectangle`, `ssd1316_draw_round_rect` … |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 769 | 舵机 | v0.0.2 | 1 | `servo_write` |
| 777 | 我的常用工具 | v0.1 | 7 | `bianliang`, `wanneng1`, `ys_us`, `ys_us_jq`, `zijia_a`, `zijia_b`, `zijia_c` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 789 | 数据处理 | v0.0.1 | 7 | `uart_data1`, `uart_data2`, `uart_data3`, `uart_data4`, `uart_data5`, `uart_data6`, `uart_data7` |
| 795 | 外置晶振 | v0.02 | 3 | `jinzen`, `jinzen221184m`, `xxx_init` |
| 802 | HX712 | v0.0.4 | 4 | `hx712_get_gross_weight`, `hx712_get_net_weight`, `hx712_init`, `hx712_read_count` |
| 803 | TM1635 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1635_clear`, `tm1635_displaybit`, `tm1635_displaynum`, `tm1635_displaytime`, `tm1635_init` |
| 804 | TM16355 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm16355_clear`, `tm16355_displaybit`, `tm16355_displaynum`, `tm16355_displaytime`, `tm16355_init` |
| 884 | AS5600磁编码器 | v0.0.3 | 4 | `as5600_convertrawangletodegrees`, `as5600_getmagnetstrength`, `as5600_getrawangle`, `as5600_init` |
| 901 | 传感器光敏噪声温湿度灰尘 | v0.0.3 | 2 | `dhtxx_init`, `dhtxx_read` |
| 907 | 6 | v0.0.2 | 1 | `xxx_init` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1018 | TB6600步进电机控制器 | v0.1.0 | 13 | `tb6600_chax_buzhuan`, `tb6600_chax_jieduan`, `tb6600_chax_zhuangt`, `tb6600_chax_zhuansu`, `tb6600_chax_zhuanxiang`, `tb6600_chax_zuobiao`, `tb6600_dingshi_chuli`, `tb6600_qidong_huiling` … |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## TW32F003（tw32f003）— 92 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 420 | WS2812 | v0.0.2 | 12 | `ch32v_ws2812_pixel_clear`, `ch32v_ws2812_pixel_init`, `ch32v_ws2812_pixel_set_all_color`, `ch32v_ws2812_pixel_set_all_color2`, `ch32v_ws2812_pixel_set_color`, `ch32v_ws2812_pixel_set_color2`, `ch32v_ws2812_pixel_set_color2_range`, `ch32v_ws2812_pixel_set_color_range` … |
| 421 | PCF8563 | v0.0.3 | 11 | `pcf8563_begin`, `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 422 | IRSendRev | v0.0.1 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 423 | ST7735 | v0.0.2 | 22 | `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint`, `st7735_drawrect`, `st7735_hardspi_init` … |
| 424 | AT24CXX | v0.0.1 | 5 | `at24cxx_begin`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 425 | DHTxx | v0.0.1 | 3 | `dhtxx_init`, `dhtxx_readhumidity`, `dhtxx_readtemperature` |
| 426 | DS18B20 | v0.0.1 | 1 | `ds18b20_read` |
| 427 | SSD1306 | v0.0.4 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_har` … |
| 428 | HT1621 | v0.0.1 | 7 | `ht1621_buzzer_control`, `ht1621_init`, `ht1621_read_all_data`, `ht1621_read_data`, `ht1621_set_buzzer_frequency`, `ht1621_write_all_data`, `ht1621_write_data` |
| 434 | BMP280 | v0.0.1 | 2 | `bmp280_begin`, `bmp280_read` |
| 435 | HX711 | v0.0.1 | 1 | `hx711_read_count` |
| 436 | MAX6675 | v0.0.2 | 4 | `max6675_hardspi_init`, `max6675_read_reg`, `max6675_read_temp`, `max6675_softspi_init` |
| 437 | NRF24L01 | v0.0.5 | 19 | `nrf24l01_master`, `nrf24l01_radio_hardspi_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_name`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_num`, `nrf24l01_radio_rx_read` … |
| 438 | TM1637 | v0.0.2 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num`, `tm1637_display_time` |
| 439 | TM1650 | v0.0.2 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_begin`, `tm1650_clear`, `tm1650_display_bit`, `tm1650_display_float`, `tm1650_display_num` … |
| 440 | 超声波 | v0.0.1 | 2 | `ultrasonic1`, `ultrasonic2` |
| 441 | VL53L0X | v0.0.1 | 1 | `vl53l0x_readrangesinglemillimeters` |
| 442 | ModbusSlave | v0.0.2 | 19 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil` … |
| 443 | ModbusMaster | v0.0.2 | 11 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil` … |
| 445 | RTC | v0.0.2 | 8 | `rtc_alarm_callback`, `rtc_begin`, `rtc_date`, `rtc_gain_time`, `rtc_get_time`, `rtc_set_alarm`, `rtc_set_time`, `rtc_time` |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 481 | GC9A01A | v0.0.2 | 22 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_hard_init` … |
| 483 | WNIIC | v0.0.1 | 6 | `wniic_begin`, `wniic_read`, `wniic_read_one_byte`, `wniic_twbuf`, `wniic_write`, `wniic_write_one_byte` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 494 | DS3231时钟 | v0.0.1 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 505 | 数码管直驱库 | v0.0.4 | 7 | `display_xiaoshu`, `shumaguan_clear`, `shumaguan_dian`, `shumaguan_displaybit`, `shumaguan_displayzhengshu`, `shumaguan_init`, `shumaguan_shaomiao` |
| 510 | HC595控制 | v0.0.2 | 6 | `_hc595_send_x_y`, `hc595_qingchu`, `hc595_sendarr`, `hc595_sendbit`, `hc595_sendbyte`, `hc595init` |
| 517 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 531 | OLED12864 | v0.0.2 | 12 | `oled12864_clear_hd`, `oled12864_display_hd`, `oled12864_init_hd`, `oled12864_show_bmp_hd`, `oled12864_show_char_hd`, `oled12864_show_circle_hd`, `oled12864_show_float_hd`, `oled12864_show_font_hd` … |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 538 | ST7789 | v0.0.3 | 24 | `set_direction`, `st7789_80_init`, `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_drawcircle`, `st7789_drawline`, `st7789_drawpoint` … |
| 542 | 天问32低功耗模式 | v0.0.1 | 3 | `tw32mcu_sleep`, `tw32mcu_stop`, `tw32mcu_wakeup` |
| 543 | 1602液晶屏 | v0.0.1 | 18 | `liquidcrysta_clear_v103`, `liquidcrysta_init_v103`, `liquidcrysta_show_char_v103`, `liquidcrysta_show_float_v103`, `liquidcrysta_show_num_v103`, `liquidcrysta_show_string_v103`, `v103_liquidcrystal_backlight`, `v103_liquidcrystal_begin` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 549 | SI5351驱动库 | v0.0.1 | 2 | `tw32_si351_init`, `tw32_si351_setfre` |
| 558 | DS3231时钟 | v0.0.1 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 561 | SH1106 | v0.0.2 | 17 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_init_har` … |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 589 | 舵机 | v0.0.1 | 1 | `servo_write` |
| 590 | W25QXX | v0.0.1 | 11 | `id_control`, `id_read`, `w25q_soft_init`, `w25qx_eraseblock`, `w25qx_erasechip`, `w25qx_erasesector`, `w25qx_powerdown`, `w25qx_read` … |
| 592 | 无线遥控 | v0.0.1 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_dooya_set`, `bluerf_init`, `bluerf_matchcode` |
| 594 | 无线接收 | v0.0.1 | 6 | `rcswitch_available`, `rcswitch_bitlen`, `rcswitch_init`, `rcswitch_protocol`, `rcswitch_resetavailable`, `rcswitch_value` |
| 604 | MAX31865 | v0.01 | 10 | `max31865_autoconvert`, `max31865_clearfault`, `max31865_enable50hz`, `max31865_enablebias`, `max31865_hardspi_init`, `max31865_readfault`, `max31865_readrtd`, `max31865_setwires` … |
| 605 | TW32轮询任务调度库 | v0.06 | 5 | `tw32_istaskenabled`, `tw32_lunxun_dingshi`, `tw32_lunxun_renwu`, `tw32_taskenabledisable`, `tw32_tasksetinterval` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 621 | NTC温度传感器 | v0.02 | 4 | `ntcxx_init`, `readfahrenheit`, `readkelvin`, `readtemper` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 630 | 软件串口扩展 | v0.0.1 | 10 | `_serial_begin`, `serial_apk`, `serial_printf`, `serial_printfln`, `serial_println_hex`, `serial_readstring`, `serial_readstringuntil`, `sserial_available` … |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 638 | 数码管直驱库 | v1.0 | 7 | `tw32_smg_blink`, `tw32_smg_clear`, `tw32_smg_dian`, `tw32_smg_displaybit`, `tw32_smg_displayzhengshu`, `tw32_smg_init`, `tw32_smg_shaomiao` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 641 | TW32F0XX_RC522 | v0.0.1 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 647 | 位域 | v0.0.2 | 8 | `bit1`, `bit11`, `fuzhi_wei`, `fuzhi_wei1`, `red_wei`, `red_wei1`, `shengning_wei`, `wei` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 753 | 非阻塞等待 | v0.9 | 1 | `q` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 791 | 好搭智眼Pro | v0.0.1 | 27 | `haodaaipro_card_recognizer_enum`, `haodaaipro_card_recognizer_get`, `haodaaipro_classifier_enum`, `haodaaipro_classifier_get`, `haodaaipro_color_recognizer_enum`, `haodaaipro_color_recognizer_get`, `haodaaipro_color_recognizer_set`, `haodaaipro_color_recognizer_set_num` … |
| 807 | TW-TTS语音合成模块 | v0.0.2 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 844 | MLX90614红外测温传感器 | v0.0.1 | 2 | `mlx90614_get_temp`, `mlx90614_init` |
| 882 | 独立看门狗 | v1.0.6 | 0 |  |
| 886 | TW32_28BYJ-48步进电机控制 | v1.0 | 9 | `tw32_chax_buzhuan`, `tw32_chax_zhuangt`, `tw32_chax_zhuansu`, `tw32_chax_zhuanxiang`, `tw32_dingshi_chuli`, `tw32_init`, `tw32_shez_buzhuan`, `tw32_shez_kongzhi` … |
| 888 | TW32_INA226电流功率监控芯片库 | v1.0 | 6 | `ina226_calibratezero`, `ina226_hard_init`, `ina226_init`, `ina226_mah`, `ina226_mah_handle`, `ina226_read_ivw` |
| 889 | TW32-DS1302实时时钟库 | v1.0.3 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 894 | SD卡 | v0.2.8 | 0 |  |
| 904 | 软串口模块 | v0.0.1 | 0 |  |
| 951 | HLK_ZW101指纹模块 | v1.14.0 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 963 | 大彩屏 | v0.0.1 | 0 |  |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 976 | CH7800语音播报模块 | v0.0.5 | 0 |  |
| 977 | AS608指纹模组(兼容FPM10A) | v3.8.0 | 0 |  |
| 982 | HLK-FR1002人脸识别模组 | v0.0.7 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 988 | 大彩串口屏 | v1.0.0 | 0 |  |
| 990 | CH7800语音播报模块 | v1.0.6 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 992 | RC522小白版 | v2.1.0 | 0 |  |
| 993 | 有源蜂鸣器 | v1.0.2 | 0 |  |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## CH32V103（ch32v103）— 89 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 161 | ST7735 | v0.0.9 | 22 | `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint`, `st7735_drawrect`, `st7735_hardspi_init` … |
| 162 | WS2812 | v0.0.5 | 12 | `ch32v_ws2812_pixel_clear`, `ch32v_ws2812_pixel_init`, `ch32v_ws2812_pixel_set_all_color`, `ch32v_ws2812_pixel_set_all_color2`, `ch32v_ws2812_pixel_set_color`, `ch32v_ws2812_pixel_set_color2`, `ch32v_ws2812_pixel_set_color2_range`, `ch32v_ws2812_pixel_set_color_range` … |
| 163 | CH32V_FLASH | v0.0.2 | 4 | `flash_erase_page`, `flash_erasepageall`, `flash_read`, `flash_write` |
| 164 | HARDIIC | v0.0.3 | 6 | `khardiic_begin`, `khardiic_read`, `khardiic_restart`, `khardiic_start`, `khardiic_stop`, `khardiic_write` |
| 165 | HARDSPI | v0.0.2 | 7 | `hardspi_begin`, `hardspi_end`, `hardspi_read_data`, `hardspi_setmode`, `hardspi_setspeed`, `hardspi_wr_data`, `hardspi_write_data` |
| 166 | SH1106 | v0.0.3 | 17 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_init_har` … |
| 167 | SSD1306 | v0.0.6 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_har` … |
| 168 | TFTLCD | v0.0.3 | 19 | `tftlcd_clear`, `tftlcd_color`, `tftlcd_color_block`, `tftlcd_drawcircle`, `tftlcd_drawline`, `tftlcd_drawpoint`, `tftlcd_drawrect`, `tftlcd_init` … |
| 169 | TOUCHKEY | v0.0.2 | 1 | `touchkey_value` |
| 170 | SPITOUCH | v0.0.2 | 3 | `touchpoint_begin`, `touchpoint_is_pressed`, `touchpoint_read_xoy` |
| 171 | TOUCH | v0.0.2 | 2 | `touch_read_pressure`, `touch_read_raw` |
| 172 | RTC | v0.0.4 | 8 | `rtc_begin`, `rtc_callback`, `rtc_date`, `rtc_gain_time`, `rtc_get_time`, `rtc_set_alarm`, `rtc_set_time`, `rtc_time` |
| 173 | NRF24L01 | v0.0.5 | 17 | `nrf24l01_radio_hardspi_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_name`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_num`, `nrf24l01_radio_rx_read`, `nrf24l01_radio_rx_setup` … |
| 178 | SDCARD | v0.0.3 | 6 | `sdcard_begin`, `sdcard_dis_select`, `sdcard_get_sector_count`, `sdcard_read_disk`, `sdcard_select`, `sdcard_write_disk` |
| 179 | IRSendRev | v0.0.2 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 180 | FATFS | v0.0.2 | 19 | `f_chdir`, `f_close`, `f_closedir`, `f_func_result`, `f_func_status`, `f_lseek`, `f_mkdir`, `f_mount` … |
| 181 | 二维码生成 | v0.0.2 | 4 | `qrcode_getmodule`, `qrcode_getwidth`, `qrcode_inittext`, `qrcode_size` |
| 182 | NTC | v0.0.4 | 2 | `ntc_init`, `ntc_read` |
| 183 | 超声波 | v0.0.2 | 2 | `ultrasonic1`, `ultrasonic2` |
| 188 | USBHD | v0.0.2 | 13 | `setusbspeed`, `usbhd_close`, `usbhd_create`, `usbhd_diskready`, `usbhd_enum`, `usbhd_erase`, `usbhd_init`, `usbhd_initrootdevice` … |
| 191 | ModbusSlave | v0.0.3 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil` … |
| 192 | ModbusMaster | v0.0.3 | 12 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil` … |
| 197 | DHTxx | v0.0.2 | 3 | `dhtxx_init`, `dhtxx_readhumidity`, `dhtxx_readtemperature` |
| 198 | DS18B20 | v0.0.2 | 1 | `ds18b20_read` |
| 199 | AT24CXX | v0.0.2 | 5 | `at24cxx_begin`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 200 | BMP280 | v0.0.2 | 2 | `bmp280_begin`, `bmp280_read` |
| 201 | LCD12864 | v0.0.3 | 20 | `lcd12864_clear`, `lcd12864_clear_drawing`, `lcd12864_display_drawing`, `lcd12864_draw_point`, `lcd12864_drawcircle`, `lcd12864_drawline`, `lcd12864_drawrect`, `lcd12864_init` … |
| 203 | HT1621 | v0.0.2 | 7 | `ht1621_buzzer_control`, `ht1621_init`, `ht1621_read_all_data`, `ht1621_read_data`, `ht1621_set_buzzer_frequency`, `ht1621_write_all_data`, `ht1621_write_data` |
| 204 | MAX6675 | v0.0.3 | 4 | `max6675_hardspi_init`, `max6675_read_reg`, `max6675_read_temp`, `max6675_softspi_init` |
| 205 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num`, `tm1637_display_time` |
| 206 | HX711 | v0.0.2 | 1 | `hx711_read_count` |
| 207 | VL53L0X | v0.0.2 | 1 | `vl53l0x_readrangesinglemillimeters` |
| 208 | TM1650 | v0.0.3 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_begin`, `tm1650_clear`, `tm1650_display_bit`, `tm1650_display_float`, `tm1650_display_num` … |
| 209 | TM1638 | v0.0.3 | 12 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1638_board_begin`, `tm1638_board_clear`, `tm1638_board_display_bit`, `tm1638_board_display_float`, `tm1638_board_display_num` … |
| 213 | MAX31865 | v0.0.2 | 10 | `max31865_autoconvert`, `max31865_clearfault`, `max31865_enable50hz`, `max31865_enablebias`, `max31865_hardspi_init`, `max31865_readfault`, `max31865_readrtd`, `max31865_setwires` … |
| 228 | PCF8563 | v0.0.4 | 11 | `pcf8563_begin`, `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite` … |
| 321 | CH32扫描IIC | v0.0.3 | 2 | `ch32_iicsaomiao_iic`, `stc8_my_saomiao` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 359 | ST7789 | v0.0.6 | 21 | `set_direction`, `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_drawcircle`, `st7789_drawline`, `st7789_drawpoint`, `st7789_drawrect` … |
| 384 | 自己midi | v0.001 | 0 |  |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 480 | GC9A01A | v0.0.2 | 22 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_hard_init` … |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 504 | 数码管直驱库 | v0.0.3 | 7 | `display_xiaoshu`, `shumaguan_clear`, `shumaguan_dian`, `shumaguan_displaybit`, `shumaguan_displayzhengshu`, `shumaguan_init`, `shumaguan_shaomiao` |
| 507 | HC595控制 | v0.0.1 | 5 | `hc595_qingchu`, `hc595_sendarr`, `hc595_sendbit`, `hc595_sendbyte`, `hc595init` |
| 513 | 获取芯片ID | v0.0.1 | 2 | `get_flash_size`, `get_id` |
| 519 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 532 | OLED12864 | v0.0.2 | 12 | `oled12864_clear_hd`, `oled12864_display_hd`, `oled12864_init_hd`, `oled12864_show_bmp_hd`, `oled12864_show_char_hd`, `oled12864_show_circle_hd`, `oled12864_show_float_hd`, `oled12864_show_font_hd` … |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 545 | 1602液晶屏 | v0.0.1 | 18 | `liquidcrysta_clear_v103`, `liquidcrysta_init_v103`, `liquidcrysta_show_char_v103`, `liquidcrysta_show_float_v103`, `liquidcrysta_show_num_v103`, `liquidcrysta_show_string_v103`, `v103_liquidcrystal_backlight`, `v103_liquidcrystal_begin` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 548 | SI5351驱动库 | v0.0.1 | 2 | `ch32_si351_init`, `ch32_si351_setfre` |
| 557 | DS3231时钟 | v0.0.1 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 575 | RC522 | v0.0.1 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 590 | W25QXX | v0.0.1 | 11 | `id_control`, `id_read`, `w25q_soft_init`, `w25qx_eraseblock`, `w25qx_erasechip`, `w25qx_erasesector`, `w25qx_powerdown`, `w25qx_read` … |
| 594 | 无线接收 | v0.0.1 | 6 | `rcswitch_available`, `rcswitch_bitlen`, `rcswitch_init`, `rcswitch_protocol`, `rcswitch_resetavailable`, `rcswitch_value` |
| 595 | 无线遥控 | v0.0.1 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_dooya_set`, `bluerf_init`, `bluerf_matchcode` |
| 605 | TW32轮询任务调度库 | v0.06 | 5 | `tw32_istaskenabled`, `tw32_lunxun_dingshi`, `tw32_lunxun_renwu`, `tw32_taskenabledisable`, `tw32_tasksetinterval` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 613 |   位运算 | v0.0.3 | 8 | `add_ope`, `add_wise`, `and_ope`, `and_wise`, `or_ope`, `or_wise`, `sub_ope`, `sub_wise` |
| 617 | 程序转向控制 | v0.01 | 5 | `break`, `goto_mark`, `goto_pro`, `return_0`, `return_1` |
| 623 | 宏定义 | v0.0.3 | 3 | `define_char`, `define_name`, `define_name2` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 638 | 数码管直驱库 | v1.0 | 7 | `tw32_smg_blink`, `tw32_smg_clear`, `tw32_smg_dian`, `tw32_smg_displaybit`, `tw32_smg_displayzhengshu`, `tw32_smg_init`, `tw32_smg_shaomiao` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 753 | 非阻塞等待 | v0.9 | 1 | `q` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 810 | TW-TTS语音合成模块 | v0.0.1 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 886 | TW32_28BYJ-48步进电机控制 | v1.0 | 9 | `tw32_chax_buzhuan`, `tw32_chax_zhuangt`, `tw32_chax_zhuansu`, `tw32_chax_zhuanxiang`, `tw32_dingshi_chuli`, `tw32_init`, `tw32_shez_buzhuan`, `tw32_shez_kongzhi` … |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |
| 1030 | CH32V_ST7789_SPI | v0.0.3 | 0 |  |

## CH32V003（ch32v003）— 78 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 394 | WS2812 | v0.0.2 | 12 | `ch32v_ws2812_pixel_clear`, `ch32v_ws2812_pixel_init`, `ch32v_ws2812_pixel_set_all_color`, `ch32v_ws2812_pixel_set_all_color2`, `ch32v_ws2812_pixel_set_color`, `ch32v_ws2812_pixel_set_color2`, `ch32v_ws2812_pixel_set_color2_range`, `ch32v_ws2812_pixel_set_color_range` … |
| 395 | PCF8563 | v0.0.3 | 11 | `pcf8563_begin`, `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 396 | TM1650 | v0.0.2 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_begin`, `tm1650_clear`, `tm1650_display_bit`, `tm1650_display_float`, `tm1650_display_num` … |
| 397 | VL53L0X | v0.0.1 | 1 | `vl53l0x_readrangesinglemillimeters` |
| 398 | HX711 | v0.0.1 | 1 | `chv_hx711_read_count` |
| 399 | TM1637 | v0.0.2 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num`, `tm1637_display_time` |
| 400 | MAX6675 | v0.0.2 | 4 | `max6675_hardspi_init`, `max6675_read_reg`, `max6675_read_temp`, `max6675_softspi_init` |
| 401 | HT1621 | v0.0.1 | 7 | `ht1621_buzzer_control`, `ht1621_init`, `ht1621_read_all_data`, `ht1621_read_data`, `ht1621_set_buzzer_frequency`, `ht1621_write_all_data`, `ht1621_write_data` |
| 402 | AT24CXX | v0.0.1 | 5 | `at24cxx_begin`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 403 | DS18B20 | v0.0.1 | 1 | `ds18b20_read` |
| 404 | DHTxx | v0.0.1 | 3 | `dhtxx_init`, `dhtxx_readhumidity`, `dhtxx_readtemperature` |
| 405 | IRSendRev | v0.0.1 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 406 | NRF24L01 | v0.0.2 | 17 | `nrf24l01_radio_hardspi_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_name`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_num`, `nrf24l01_radio_rx_read`, `nrf24l01_radio_rx_setup` … |
| 407 | ModbusMaster | v0.0.1 | 11 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil` … |
| 408 | ModbusSlave | v0.0.1 | 19 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil` … |
| 412 | SSD1306 | v0.0.4 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_har` … |
| 413 | ST7735 | v0.0.4 | 22 | `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint`, `st7735_drawrect`, `st7735_hardspi_init` … |
| 414 | 超声波 | v0.0.1 | 2 | `ultrasonic1`, `ultrasonic2` |
| 415 | BMP280 | v0.0.1 | 2 | `bmp280_begin`, `bmp280_read` |
| 444 | 按键库 | v0.0.1 | 2 | `key_scan`, `key_shezhi` |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 475 | 按键库 | v0.0.1 | 5 | `button_init`, `button_plus`, `button_read`, `button_sacn`, `button_value` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 479 | GC9A01A | v0.0.2 | 22 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_hard_init` … |
| 483 | WNIIC | v0.0.1 | 6 | `wniic_begin`, `wniic_read`, `wniic_read_one_byte`, `wniic_twbuf`, `wniic_write`, `wniic_write_one_byte` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 503 | 数码管直驱库 | v0.0.2 | 7 | `display_xiaoshu`, `shumaguan_clear`, `shumaguan_dian`, `shumaguan_displaybit`, `shumaguan_displayzhengshu`, `shumaguan_init`, `shumaguan_shaomiao` |
| 509 | HC595控制 | v0.0.2 | 6 | `chv_hc595_qingchu`, `chv_hc595_sendarr`, `chv_hc595_sendbit`, `chv_hc595_sendbyte`, `chv_hc595_wei`, `chv_hc595init` |
| 518 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 532 | OLED12864 | v0.0.2 | 12 | `oled12864_clear_hd`, `oled12864_display_hd`, `oled12864_init_hd`, `oled12864_show_bmp_hd`, `oled12864_show_char_hd`, `oled12864_show_circle_hd`, `oled12864_show_float_hd`, `oled12864_show_font_hd` … |
| 535 | 1602液晶屏 | v0.0.1 | 6 | `liquidcrysta_clear_ch`, `liquidcrysta_init_ch`, `liquidcrysta_show_char_ch`, `liquidcrysta_show_float_ch`, `liquidcrysta_show_num_ch`, `liquidcrysta_show_string_ch` |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 544 | 1602液晶屏 | v0.0.1 | 18 | `liquidcrysta_clear_v103`, `liquidcrysta_init_v103`, `liquidcrysta_show_char_v103`, `liquidcrysta_show_float_v103`, `liquidcrysta_show_num_v103`, `liquidcrysta_show_string_v103`, `v103_liquidcrystal_backlight`, `v103_liquidcrystal_begin` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 548 | SI5351驱动库 | v0.0.1 | 2 | `ch32_si351_init`, `ch32_si351_setfre` |
| 553 | ST7789 | v0.0.2 | 21 | `set_direction`, `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_drawcircle`, `st7789_drawline`, `st7789_drawpoint`, `st7789_drawrect` … |
| 556 | DS3231时钟 | v0.0.1 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 575 | RC522 | v0.0.1 | 10 | `rc522_init`, `rc522_pcd_anticoll`, `rc522_pcd_auth_state`, `rc522_pcd_bak_value`, `rc522_pcd_code`, `rc522_pcd_read`, `rc522_pcd_request`, `rc522_pcd_select` … |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 588 | SH1106 | v0.0.1 | 17 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_init_har` … |
| 593 | 无线遥控 | v0.0.1 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_dooya_set`, `bluerf_init`, `bluerf_matchcode` |
| 594 | 无线接收 | v0.0.1 | 6 | `rcswitch_available`, `rcswitch_bitlen`, `rcswitch_init`, `rcswitch_protocol`, `rcswitch_resetavailable`, `rcswitch_value` |
| 603 | 舵机 | v0.01 | 1 | `servo_write` |
| 605 | TW32轮询任务调度库 | v0.06 | 5 | `tw32_istaskenabled`, `tw32_lunxun_dingshi`, `tw32_lunxun_renwu`, `tw32_taskenabledisable`, `tw32_tasksetinterval` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 613 |   位运算 | v0.0.3 | 8 | `add_ope`, `add_wise`, `and_ope`, `and_wise`, `or_ope`, `or_wise`, `sub_ope`, `sub_wise` |
| 617 | 程序转向控制 | v0.01 | 5 | `break`, `goto_mark`, `goto_pro`, `return_0`, `return_1` |
| 622 | NTC温度传感器 | v0.01 | 4 | `ntcxx_init`, `readfahrenheit`, `readkelvin`, `readtemper` |
| 623 | 宏定义 | v0.0.3 | 3 | `define_char`, `define_name`, `define_name2` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 638 | 数码管直驱库 | v1.0 | 7 | `tw32_smg_blink`, `tw32_smg_clear`, `tw32_smg_dian`, `tw32_smg_displaybit`, `tw32_smg_displayzhengshu`, `tw32_smg_init`, `tw32_smg_shaomiao` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 646 | DMA | v1.0.0 | 5 | `dma1_rxtx`, `dma_id`, `dma_init`, `dma_rxtx_start`, `dma_tongdao` |
| 714 | CH32V003补充库 | v0.0.6 | 8 | `hardiic_read`, `hardiic_readdata_start`, `hardiic_wait`, `iwdg_feed_init`, `iwdg_reloadcounter`, `v_define`, `v_include`, `v_read` |
| 717 | ST7539 显示屏 硬件I2C接口 | v0.0.4 | 6 | `st7539_int`, `st7539_write_address`, `st7539_writec`, `st7539_writed`, `st7593_clear`, `st7593_set_all` |
| 718 | INA226 | v0.0.5 | 5 | `ina226_address_set`, `ina226_int`, `ina226_mode`, `ina226_readdata`, `ina226_writedata` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 753 | 非阻塞等待 | v0.9 | 1 | `q` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 809 | TW-TTS语音合成模块 | v0.0.2 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 886 | TW32_28BYJ-48步进电机控制 | v1.0 | 9 | `tw32_chax_buzhuan`, `tw32_chax_zhuangt`, `tw32_chax_zhuansu`, `tw32_chax_zhuanxiang`, `tw32_dingshi_chuli`, `tw32_init`, `tw32_shez_buzhuan`, `tw32_shez_kongzhi` … |
| 903 | 软串口模块 | v0.0.1 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 966 | 按键状态检测 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## TWEN_ASR(ASR-ONE)（twen_asr）— 76 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 133 | 无线发送-1527 | v0.1.2 | 2 | `rf1527_init`, `rf1527_send` |
| 137 | WS2812 | v0.0.8 | 12 | `asr_ws2812_pixel_clear`, `asr_ws2812_pixel_init`, `asr_ws2812_pixel_set_all_color`, `asr_ws2812_pixel_set_all_color2`, `asr_ws2812_pixel_set_color`, `asr_ws2812_pixel_set_color2`, `asr_ws2812_pixel_set_color2_range`, `asr_ws2812_pixel_set_color_range` … |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 146 | DHTxx | v0.0.6 | 3 | `asr_dhtxx_init`, `asr_dhtxx_readhumidity`, `asr_dhtxx_readtemperature` |
| 147 | 定时器_ASR | v0.0.3 | 5 | `tim_attachinterrupt`, `tim_detachinterrupt`, `tim_disable`, `tim_duty_updata`, `tim_enable` |
| 154 | 舵机 | v0.0.3 | 1 | `servo_write` |
| 155 | DS18B20 | v0.0.3 | 2 | `asr_ds18b20_init`, `asr_ds18b20_readtemperature` |
| 156 | 无线遥控 | v0.1.4 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_dooya_set`, `bluerf_init`, `bluerf_matchcode` |
| 157 | ASR简易库 | v0.0.7 | 14 | `baudrate`, `hz_select`, `pulse_state`, `simpleasr_exit`, `simpleasr_main_io`, `simpleasr_main_pulse`, `simpleasr_main_pwm`, `simpleasr_main_serial` … |
| 159 | ST7735 | v0.0.10 | 1 | `st7735_soft_init` |
| 202 | 鹿小班 | v0.0.9 | 16 | `myasr_analog_read`, `myasr_analog_write`, `myasr_digital_read`, `myasr_digital_write`, `myasr_exit`, `myasr_main`, `myasr_main1`, `myasr_recognition` … |
| 212 | DS3231 | v0.0.7 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 242 | ASR_EEPROM | v0.0.6 | 6 | `zly188_eeprom_read_data`, `zly188_eeprom_read_data_buf`, `zly188_eeprom_sector_erase`, `zly188_eeprom_write_data`, `zly188_eeprom_write_data_buf`, `zly_eeprom_init` |
| 255 | SSD1306 | v0.0.8 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_hardiic` … |
| 280 | TM1650 | v0.0.3 | 6 | `asr_tm1650_begin`, `asr_tm1650_clear`, `asr_tm1650_clear_bit`, `asr_tm1650_display_bit`, `asr_tm1650_display_num`, `asr_tm1650_display_time` |
| 282 | 超声波 | v0.0.6 | 2 | `ultrasonic_getdistance`, `ultrasonic_getdistance_2` |
| 304 | ASR_PRO_IO | v0.0.3 | 7 | `asr_pro_io`, `asrpro_io_adio`, `asrpro_io_direction`, `asrpro_io_driver_strength`, `asrpro_io_open_drain`, `asrpro_io_pull`, `asrpro_io_set` |
| 305 | MP3模块 | v0.0.4 | 9 | `asr_mp3_cmd`, `asr_mp3_cmd1`, `asr_mp3_cmd2`, `asr_mp3_cmd_sz`, `asr_mp3_cmdzl`, `asr_mp3_dq`, `asr_mp3_dq1`, `asr_mp3_init` … |
| 306 | 串口模块 | v0.0.4 | 2 | `asr_jq8900_cmd`, `asr_jq8900_init` |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite` … |
| 310 | 无线接收 | v0.0.5 | 0 |  |
| 315 | TM1637 | v0.0.5 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `setbrightness`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num` … |
| 316 | IRSendRev | v0.0.2 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 319 | ModbusMaster | v0.0.2 | 11 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil` … |
| 320 | ModbusSlave | v0.0.4 | 19 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil` … |
| 329 | ASR_IIC扫描库 | v0.0.1 | 2 | `asr_iicsaomiao_iic`, `asr_my_saomiao` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 340 | ASR内部数据存储 | v0.0.2 | 4 | `nvdata_delete`, `nvdata_init`, `nvdata_read`, `nvdata_write` |
| 351 | ASR_TM1638 | v0.0.4 | 12 | `asr_digitnums`, `asr_inout_onoff`, `asr_math_number_bit`, `asr_tm1638_board_begin`, `asr_tm1638_board_clear`, `asr_tm1638_board_display_bit`, `asr_tm1638_board_display_float`, `asr_tm1638_board_display_num` … |
| 352 | HC595控制 | v0.0.3 | 2 | `asr_hc595_init`, `asr_hc595_send` |
| 371 | freertos库 | v0.0.2 | 39 | `asr_freertos_critical`, `asr_freertos_pvportmalloc`, `asr_freertos_taskfun`, `asr_freertos_uxsemaphoregetcount`, `asr_freertos_vportfree`, `asr_freertos_vportmaxdelay`, `asr_freertos_vtaskcreate`, `asr_freertos_vtaskcreate2` … |
| 387 | ST7789 | v0.0.1 | 21 | `asr_st7789_clear`, `asr_st7789_color`, `asr_st7789_color_block`, `asr_st7789_drawcircle`, `asr_st7789_drawline`, `asr_st7789_drawpoint`, `asr_st7789_drawrect`, `asr_st7789_print` … |
| 410 | ESP-BLE | v0.0.2 | 25 | `espble_adv_start`, `espble_adv_stop`, `espble_begin`, `espble_check`, `espble_checkmessage`, `espble_exitsppmode`, `espble_gatts_indicate`, `espble_gatts_notify` … |
| 416 | cJSON | v0.0.2 | 20 | `asr_cjson_addfalsetoobject`, `asr_cjson_additemtoarray`, `asr_cjson_additemtoobject`, `asr_cjson_addnumbertoobject`, `asr_cjson_addstringtoobject`, `asr_cjson_addtruetoobject`, `asr_cjson_createarray`, `asr_cjson_createdoublearray` … |
| 417 | MiBox | v0.0.1 | 3 | `ir_mibox_begin`, `ir_mibox_send`, `ir_mibox_send_repeat` |
| 418 | DNN类别 | v0.0.2 | 1 | `asr_dnn` |
| 431 | WS2812__A | v0.0.8 | 14 | `asr_ws2812_a_pixel_clear`, `asr_ws2812_a_pixel_init`, `asr_ws2812_a_pixel_set_all_color`, `asr_ws2812_a_pixel_set_all_color2`, `asr_ws2812_a_pixel_set_color`, `asr_ws2812_a_pixel_set_color2`, `asr_ws2812_a_pixel_show`, `asr_ws2812_a_rainbow` … |
| 433 | 播放语音ID | v0.0.1 | 2 | `play_audio`, `play_audio_int` |
| 457 | [MIDI]无源蜂咛器 | v0.01 | 10 | `midi_beat0`, `midi_beat1`, `midi_demo_0`, `midi_demo_1`, `midi_demo_2`, `midi_demo_3`, `midi_demo_4`, `midi_diy` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 464 | [WS2812]彩灯 | v0.01 | 25 | `del_app`, `delay`, `new_app`, `ws2812_all_hsv`, `ws2812_all_set`, `ws2812_clear`, `ws2812_demo_0`, `ws2812_demo_1` … |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 478 | GC9A01A | v0.0.1 | 21 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_print` … |
| 483 | WNIIC | v0.0.1 | 6 | `wniic_begin`, `wniic_read`, `wniic_read_one_byte`, `wniic_twbuf`, `wniic_write`, `wniic_write_one_byte` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 490 | I2C | v0.0.3 | 6 | `ksoftiic_init`, `ksoftiic_read`, `ksoftiic_restart`, `ksoftiic_start`, `ksoftiic_stop`, `ksoftiic_write` |
| 512 | My_IR | v0.0.2 | 8 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec`, `irsendrev_send_raw` |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 560 | SH1106 | v0.0.2 | 17 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_init_har` … |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 584 | [WS2812]333 | v0.01 | 1 | `ws2812_demo_33` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 636 | BMP280（ASR版） | v0.0.2 | 1 | `bmp280_begin` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 650 | 软件IIC | v0.04 | 6 | `ksoftiic_init`, `ksoftiic_read`, `ksoftiic_restart`, `ksoftiic_start`, `ksoftiic_stop`, `ksoftiic_write` |
| 660 | 播音 | v0.0.3 | 5 | `bo_shen`, `bo_shen2`, `bo_shen3`, `bo_shen5`, `bo_shen_int` |
| 671 | 记事本1.1 | v0.0.1 | 1 | `tm` |
| 745 | 文本处理 | v0.0.3 | 1 | `wenbensr` |
| 749 | SC7A20H传感器库 | v0.0.9 | 6 | `get_x`, `get_y`, `get_z`, `sc7a20h_id`, `sc7a20h_init`, `sc7a20h_readxyz` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 892 | VL6180X 激光测距传感器 | v0.0.1 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## ESP32-C3（ESP32C3）— 69 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 645 | 物联数据中台 | v0.0.1 | 16 | `mqtt_common_setup`, `mqtt_connect`, `mqtt_disconnect`, `mqtt_last_will`, `mqtt_publish`, `mqtt_rec_from_topic`, `mqtt_receive`, `mqtt_setup` … |
| 669 | NTC | v0.0.1 | 2 | `esp32_ntc_init`, `esp32_ntc_read` |
| 674 | RTC时钟 | v0.0.1 | 4 | `rtc_date`, `rtc_get_time`, `rtc_set_time`, `rtc_time` |
| 675 | MQTT | v0.0.1 | 9 | `mqtt_connect`, `mqtt_disconnect`, `mqtt_init`, `mqtt_last_will`, `mqtt_publish`, `mqtt_rec_msg`, `mqtt_rec_topic`, `mqtt_receive` … |
| 676 | 看门狗 | v0.0.1 | 2 | `WDT_feed`, `WDT_set_timeout` |
| 677 | socket | v0.0.1 | 17 | `socket_accept`, `socket_bind`, `socket_close`, `socket_connect`, `socket_getaddrinfo`, `socket_listen`, `socket_read`, `socket_readline` … |
| 678 | NTP | v0.0.1 | 2 | `ntptime_settime`, `rtc_gettime` |
| 679 | OneNET | v0.0.1 | 7 | `dict_create_with`, `dict_create_with_items_insert`, `onenet_mqtt_disconnect`, `onenet_mqtt_init`, `onenet_mqtt_publish`, `onenet_mqtt_rec_msg`, `onenet_mqtt_receive` |
| 680 | 阿里云-MQTT | v0.0.1 | 5 | `aliyun_mqtt_init`, `aliyun_mqtt_publish`, `aliyun_mqtt_receive`, `dict_create_with`, `dict_create_with_items_insert` |
| 681 | 天问大模型 | v0.0.2 | 4 | `getchineseanswer`, `getsrcbin2hex`, `haodallm`, `iis_get_as` |
| 682 | 心知天气 | v0.0.1 | 7 | `china_city`, `daily`, `get_seni_weather`, `location`, `now`, `suggestion`, `w1` |
| 683 | 文件操作 | v0.0.1 | 18 | `storage_can_write_ornot`, `storage_change_dir`, `storage_close_file`, `storage_delete_file`, `storage_file_seek`, `storage_file_tell`, `storage_file_write`, `storage_file_write_return` … |
| 685 | ESPNow | v0.0.2 | 22 | `espnow`, `espnow_inint`, `espnow_native_active`, `espnow_native_add_peer`, `espnow_native_any`, `espnow_native_config_get`, `espnow_native_config_set`, `espnow_native_del_peer` … |
| 686 | SMTP | v0.0.1 | 6 | `umail`, `umail_connect`, `umail_qq_email_send`, `umail_quit`, `umail_to`, `umail_write` |
| 689 | 蓝牙BLE | v0.0.3 | 53 | `ble_add_characteristic`, `ble_any`, `ble_centeral_characteristic_read`, `ble_centeral_characteristic_write`, `ble_centeral_close`, `ble_centeral_connect`, `ble_centeral_connected_info`, `ble_centeral_def_characteristic` … |
| 692 | I2S | v0.0.1 | 9 | `byte_array_create`, `i2s_deinit`, `i2s_init`, `i2s_irq`, `i2s_readinto`, `i2s_readinto_1`, `i2s_shift`, `i2s_write` … |
| 693 | struct | v0.0.1 | 5 | `arguments_create_with_items_insert`, `struct_pack`, `struct_pack_into`, `struct_unpack`, `struct_unpack_from` |
| 695 | urequests | v0.0.2 | 8 | `_response_close`, `_response_encode`, `_response_recv`, `dict_create_with_items_insert`, `urequests`, `urequests_get`, `urequests_post`, `urequests_post_file` |
| 699 | HCSR04 | v0.0.1 | 2 | `hcsr04_distance`, `hcsr04_init` |
| 700 | 舵机 | v0.0.1 | 3 | `servo_init`, `servo_init2`, `servo_write` |
| 701 | 好搭超声波 | v0.0.1 | 1 | `ultrasonic_distance` |
| 702 | DHTXX | v0.0.2 | 2 | `dhtxx_init`, `dhtxx_read` |
| 703 | AHTx0 | v0.0.1 | 2 | `ahtx0_get`, `ahtx0_init` |
| 704 | BMP280 | v0.0.1 | 2 | `bmp280_get`, `bmp280_init` |
| 705 | DS18B20 | v0.0.1 | 2 | `ds18b20_get`, `ds18b20_init` |
| 706 | TM1650 | v0.0.1 | 6 | `tm1650_clear`, `tm1650_init`, `tm1650_intensity`, `tm1650_showbit`, `tm1650_showdp`, `tm1650_shownum` |
| 707 | LCD1602 | v0.0.1 | 5 | `i2c_1602_backlight`, `i2c_1602_clear`, `i2c_1602_init`, `i2c_1602_print`, `i2c_1602_shows` |
| 708 | WS2812 | v0.0.1 | 8 | `ws2812_pixel_clear`, `ws2812_pixel_init`, `ws2812_pixel_set_all_color`, `ws2812_pixel_set_all_color2`, `ws2812_pixel_set_color`, `ws2812_pixel_set_color2`, `ws2812_pixel_show`, `ws2812_rainbow` |
| 709 | IRSendRev | v0.0.1 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 711 | 巴法云-MQTT | v0.1.6 | 7 | `bemfa_mqtt_disconnect`, `bemfa_mqtt_init`, `bemfa_mqtt_publish`, `bemfa_mqtt_rec_msg`, `bemfa_mqtt_rec_topic`, `bemfa_mqtt_receive`, `bemfa_mqtt_subscribe` |
| 712 | ST7735S | v0.0.1 | 24 | `byte_array_create`, `st7735s_blit`, `st7735s_circle`, `st7735s_clearclock`, `st7735s_color_rgb`, `st7735s_dispchar`, `st7735s_draw_bin`, `st7735s_draw_bmp` … |
| 713 | _thread | v0.0.1 | 14 | `_lock_acquire`, `_lock_acquire_arg`, `_lock_locked`, `_lock_locked_with`, `_lock_release`, `_thread_allocate_lock`, `_thread_exit`, `_thread_get_ident` … |
| 716 | 字符串自用库 | v0.0.4 | 6 | `freecharpoint`, `insertnull`, `inttocharpoint`, `isstringequals`, `newglobalcharpointtypevalue`, `newlocalcharpointtypevalue` |
| 720 | OLED | v0.0.1 | 26 | `ssd13xx_ProgressBar`, `ssd13xx_bitmap_from_file`, `ssd13xx_clear_dispchar_5lines`, `ssd13xx_def_clock`, `ssd13xx_display_Bitmap`, `ssd13xx_display_DispChar`, `ssd13xx_display_DispChar_5lines`, `ssd13xx_display_RoundRect` … |
| 721 | RDA5807M | v0.0.2 | 11 | `rda5807m_channel`, `rda5807m_frequency`, `rda5807m_init`, `rda5807m_mute`, `rda5807m_rssi`, `rda5807m_seek_down`, `rda5807m_seek_up`, `rda5807m_set_radio_c` … |
| 722 | microdot | v0.0.1 | 13 | `dict_create_with_items_insert`, `microdot_microdot_route`, `microdot_microdot_route2`, `microdot_microdot_run`, `microdot_none`, `microdot_request_data`, `microdot_response_default_content_type`, `microdot_response_set_cookie` … |
| 726 | I2S_全双工 | v0.0.1 | 9 | `byte_array_create`, `i2s_irq`, `iis_deinit`, `iis_init`, `iis_readinto`, `iis_readinto_1`, `iis_shift`, `iis_write` … |
| 727 | SHT30 | v0.0.1 | 2 | `sht30_get`, `sht30_init` |
| 728 | RMT_NEC_433 | v0.0.1 | 6 | `nec_init`, `nec_send`, `rmt_1527_init`, `rmt_1527_send`, `rmt_2262_init`, `rmt_2262_send` |
| 768 | 心知天气 | v0.10 | 8 | `ec`, `ex`, `ez`, `va`, `w`, `wea`, `xw`, `zx` |
| 770 | 尝试 | v0.10 | 2 | `cv`, `zz` |
| 771 | 心知天气 | v0.45 | 8 | `aaa`, `cxvb`, `gh`, `llll`, `mmmm`, `ssss`, `uuuu`, `zzzx` |
| 772 | 心知天气农历 | v0.45 | 2 | `sssjhgf`, `xhjjegk` |
| 776 | 好搭智眼Pro | v0.0.1 | 27 | `haodaaipro_card_recognizer_enum`, `haodaaipro_card_recognizer_get`, `haodaaipro_classifier_enum`, `haodaaipro_classifier_get`, `haodaaipro_color_recognizer_enum`, `haodaaipro_color_recognizer_get`, `haodaaipro_color_recognizer_set`, `haodaaipro_color_recognizer_set_num` … |
| 796 | dirk的空白库 | v0.0.2 | 1 | `tts_init_pin` |
| 797 | dirk_syn8266 | v0.0.1 | 4 | `tts_init_bianma`, `tts_init_speak`, `tts_init_speed`, `tts_init_volumn_setting` |
| 798 | syn6288_speak | v0.0.1 | 1 | `syn8266_speak` |
| 799 | esp32cam_camera_udp | v0.0.1 | 1 | `esp32cam_camera_udp` |
| 800 | esp32cam库 | v0.0.2 | 2 | `esp32cam_camera_udp`, `esp32cam_wifi` |
| 801 | esp32cam库 | v0.0.3 | 2 | `esp32cam_camera_udp`, `esp32cam_wifi` |
| 806 | 读取片内温度 | v1.0.0 | 1 | `temperature` |
| 814 | TW-TTS语音合成模块 | v0.0.1 | 14 | `local_variables_get`, `local_variables_set`, `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num` … |
| 860 | 红外接收发送 | v0.0.1 | 2 | `ir_callbackrev`, `ir_transmit` |
| 887 | 心率传感器 | v0.0.1 | 6 | `prspo2_get_hand_state`, `prspo2_get_mode_name`, `prspo2_get_state`, `prspo2_get_value`, `prspo2_init_hard`, `prspo2_init_soft` |
| 890 | 语音识别模块 | v0.0.1 | 3 | `asr_has_data`, `asr_init`, `asr_read` |
| 891 | ASR-TWO | v0.0.1 | 24 | `asr_two_id1`, `asr_two_id10`, `asr_two_id11`, `asr_two_id2`, `asr_two_id3`, `asr_two_id4`, `asr_two_id5`, `asr_two_id6` … |
| 897 | 双路电机模块 | v0.0.1 | 1 | `two_motor_rotation` |
| 902 | 加速度模块 | v0.0.1 | 14 | `msa311`, `msa311_all`, `msa311_get_angle`, `msa311_get_angles`, `msa311_on_back`, `msa311_on_forward`, `msa311_on_left`, `msa311_on_none` … |
| 906 | PCF857512c16路扩展库 | v0.0.2 | 5 | `derw`, `gt`, `jsy`, `sae`, `zswq` |
| 908 | 浅度休眠light_sleep | v26.01 | 0 |  |
| 909 | PAJ7620U2 | v0.0.1 | 3 | `paj_getdescription`, `paj_sethighrate`, `paj_state` |
| 911 | MPU6050 | v0.0.1 | 5 | `mpu6050_ele`, `mpu6050_get`, `mpu6050_get_add`, `mpu6050_gett`, `mpu6050_init` |
| 912 | HX711 | v0.0.2 | 3 | `hx711_get`, `hx711_init`, `hx711_set` |
| 913 | MPU9250 | v0.0.14 | 6 | `acc_senser`, `el`, `get`, `gro_senser`, `imu`, `m_init` |
| 914 | SYN6288 | v0.0.5 | 2 | `syn6288_init`, `syn6288_speak` |
| 915 | Pulsesensor传感器 | v0.0.1 | 3 | `pulse`, `pulse_init`, `pulse_read` |
| 916 | ML307R | v0.0.1 | 4 | `ml_init`, `ml_nebt`, `ml_net`, `ml_netget` |
| 994 | ATGM336H | v0.0.1 | 2 | `agps`, `agps_init` |
| 1029 | SCD41-CO2 | v0.2.0 | 4 | `scd41_co2`, `scd41_humidity`, `scd41_init`, `scd41_temperature` |

## TWEN32（twen32）— 67 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 116 | DHTxx | v0.0.2 | 3 | `hd_dhtxx_init`, `hd_dhtxx_readhumidity`, `hd_dhtxx_readtemperature` |
| 117 | DS18B20 | v0.0.3 | 1 | `hd_ds18b20_readtemperature` |
| 118 | TM1650 | v0.0.4 | 8 | `digitnums`, `hd_tm1650_clear`, `hd_tm1650_clearbit`, `hd_tm1650_displaybit`, `hd_tm1650_displaynum`, `hd_tm1650_displaytime`, `inout_onoff`, `math_number_bit` |
| 119 | WS2812 | v0.0.2 | 9 | `hd_ws2812_pixel_clear`, `hd_ws2812_pixel_init`, `hd_ws2812_pixel_set_all_color`, `hd_ws2812_pixel_set_all_color2`, `hd_ws2812_pixel_set_color`, `hd_ws2812_pixel_set_color2`, `hd_ws2812_pixel_set_color2_range`, `hd_ws2812_pixel_set_color_range` … |
| 120 | 定时器 | v0.0.3 | 5 | `tim_attachinterrupt`, `tim_detachinterrupt`, `tim_disable`, `tim_duty_updata`, `tim_enable` |
| 121 | 外部中断 | v0.0.1 | 1 | `pin_attachinterrupt` |
| 122 | 超声波 | v0.0.2 | 2 | `hd_ultrasonic_distance_digit`, `hd_ultrasonic_distance_digit2` |
| 123 | 1602液晶屏 | v0.0.2 | 4 | `hd_liquidcrystal_begin`, `hd_liquidcrystal_clear`, `hd_liquidcrystal_printstr`, `hd_liquidcrystal_setcursor` |
| 124 | NRF24L01 | v0.0.4 | 15 | `nrf24l01_radio_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_name`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_num`, `nrf24l01_radio_rx_setup`, `nrf24l01_radio_rx_str` … |
| 125 | MP3 | v0.0.1 | 3 | `hd_mp3_play`, `hd_mp3_playnum`, `hd_mp3_vol` |
| 126 | MIDI | v0.0.1 | 0 |  |
| 127 | SH1106 | v0.0.6 | 16 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_print` … |
| 128 | SSD1306 | v0.0.7 | 16 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_print` … |
| 129 | SOFTIIC | v0.0.2 | 6 | `ksoftiic_begin`, `ksoftiic_read`, `ksoftiic_restart`, `ksoftiic_start`, `ksoftiic_stop`, `ksoftiic_write` |
| 130 | SOFTSPI | v0.0.3 | 3 | `softspi_begin`, `softspi_read_data`, `softspi_write_data` |
| 131 | PWM | v0.0.2 | 3 | `pwm_duty`, `pwm_freq`, `pwm_init` |
| 132 | FLASH | v0.0.1 | 3 | `flash_erasepageall`, `flash_read`, `flash_write` |
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 160 | ST7735 | v0.0.6 | 20 | `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint`, `st7735_drawrect`, `st7735_hardspi_init` … |
| 175 | CAN | v0.0.1 | 9 | `can_config`, `can_init`, `can_int_enable`, `can_irqhandler`, `can_irqhandler_statecheck`, `canreadmsg`, `canreadmsg_ex`, `cansendmsg` … |
| 230 | RCC | v0.0.1 | 1 | `systemreinit` |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite` … |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 502 | TM1637 | v0.0.1 | 5 | `tm1637_clear`, `tm1637_displaybit`, `tm1637_displaynum`, `tm1637_displaytime`, `tm1637_init` |
| 508 | HC595控制 | v0.0.1 | 5 | `hc595_qingchu`, `hc595_sendarr`, `hc595_sendbit`, `hc595_sendbyte`, `hc595init` |
| 520 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 533 | OLED12864 | v0.0.2 | 12 | `oled12864_clear_hd`, `oled12864_display_hd`, `oled12864_init_hd`, `oled12864_show_bmp_hd`, `oled12864_show_char_hd`, `oled12864_show_circle_hd`, `oled12864_show_float_hd`, `oled12864_show_font_hd` … |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 539 | ST7789 | v0.0.2 | 22 | `st7789_80_init`, `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_drawcircle`, `st7789_drawline`, `st7789_drawpoint`, `st7789_drawrect` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 550 | SI5351驱动库 | v0.0.1 | 2 | `twen32_si351_init`, `twen32_si351_setfre` |
| 555 | GC9A01A | v0.0.1 | 22 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_hard_init` … |
| 559 | DS3231时钟 | v0.0.1 | 13 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 562 | SH1106 | v0.0.1 | 16 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_print` … |
| 579 | 1602液晶屏 | v0.0.1 | 18 | `liquidcrysta_clear_v103`, `liquidcrysta_init_v103`, `liquidcrysta_show_char_v103`, `liquidcrysta_show_float_v103`, `liquidcrysta_show_num_v103`, `liquidcrysta_show_string_v103`, `v103_liquidcrystal_backlight`, `v103_liquidcrystal_begin` … |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 590 | W25QXX | v0.0.1 | 11 | `id_control`, `id_read`, `w25q_soft_init`, `w25qx_eraseblock`, `w25qx_erasechip`, `w25qx_erasesector`, `w25qx_powerdown`, `w25qx_read` … |
| 594 | 无线接收 | v0.0.1 | 6 | `rcswitch_available`, `rcswitch_bitlen`, `rcswitch_init`, `rcswitch_protocol`, `rcswitch_resetavailable`, `rcswitch_value` |
| 596 | 无线遥控 | v0.0.1 | 6 | `bluerf_1527_send`, `bluerf_2262_send`, `bluerf_dooya_cmd`, `bluerf_dooya_set`, `bluerf_init`, `bluerf_matchcode` |
| 605 | TW32轮询任务调度库 | v0.06 | 5 | `tw32_istaskenabled`, `tw32_lunxun_dingshi`, `tw32_lunxun_renwu`, `tw32_taskenabledisable`, `tw32_tasksetinterval` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 638 | 数码管直驱库 | v1.0 | 7 | `tw32_smg_blink`, `tw32_smg_clear`, `tw32_smg_dian`, `tw32_smg_displaybit`, `tw32_smg_displayzhengshu`, `tw32_smg_init`, `tw32_smg_shaomiao` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 690 | ZJ_EC11编码器 | v0.0.5 | 3 | `ec11_x_jisuan`, `ec11_x_kuaiman`, `ec11_x_shezhi` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 786 | TM1722 LED驱动 | v1.0.0 | 0 |  |
| 886 | TW32_28BYJ-48步进电机控制 | v1.0 | 9 | `tw32_chax_buzhuan`, `tw32_chax_zhuangt`, `tw32_chax_zhuansu`, `tw32_chax_zhuanxiang`, `tw32_dingshi_chuli`, `tw32_init`, `tw32_shez_buzhuan`, `tw32_shez_kongzhi` … |
| 888 | TW32_INA226电流功率监控芯片库 | v1.0 | 6 | `ina226_calibratezero`, `ina226_hard_init`, `ina226_init`, `ina226_mah`, `ina226_mah_handle`, `ina226_read_ivw` |
| 889 | TW32-DS1302实时时钟库 | v1.0.3 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## AIR001（Air001）— 59 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 420 | WS2812 | v0.0.2 | 12 | `ch32v_ws2812_pixel_clear`, `ch32v_ws2812_pixel_init`, `ch32v_ws2812_pixel_set_all_color`, `ch32v_ws2812_pixel_set_all_color2`, `ch32v_ws2812_pixel_set_color`, `ch32v_ws2812_pixel_set_color2`, `ch32v_ws2812_pixel_set_color2_range`, `ch32v_ws2812_pixel_set_color_range` … |
| 421 | PCF8563 | v0.0.3 | 11 | `pcf8563_begin`, `pcf8563_clear_alarm`, `pcf8563_clear_timer`, `pcf8563_date`, `pcf8563_get_date_time`, `pcf8563_read`, `pcf8563_set_alarm`, `pcf8563_set_date_time` … |
| 422 | IRSendRev | v0.0.1 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 423 | ST7735 | v0.0.2 | 22 | `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint`, `st7735_drawrect`, `st7735_hardspi_init` … |
| 424 | AT24CXX | v0.0.1 | 5 | `at24cxx_begin`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 425 | DHTxx | v0.0.1 | 3 | `dhtxx_init`, `dhtxx_readhumidity`, `dhtxx_readtemperature` |
| 426 | DS18B20 | v0.0.1 | 1 | `ds18b20_read` |
| 427 | SSD1306 | v0.0.4 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_har` … |
| 428 | HT1621 | v0.0.1 | 7 | `ht1621_buzzer_control`, `ht1621_init`, `ht1621_read_all_data`, `ht1621_read_data`, `ht1621_set_buzzer_frequency`, `ht1621_write_all_data`, `ht1621_write_data` |
| 434 | BMP280 | v0.0.1 | 2 | `bmp280_begin`, `bmp280_read` |
| 435 | HX711 | v0.0.1 | 1 | `hx711_read_count` |
| 436 | MAX6675 | v0.0.2 | 4 | `max6675_hardspi_init`, `max6675_read_reg`, `max6675_read_temp`, `max6675_softspi_init` |
| 438 | TM1637 | v0.0.2 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num`, `tm1637_display_time` |
| 439 | TM1650 | v0.0.2 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_begin`, `tm1650_clear`, `tm1650_display_bit`, `tm1650_display_float`, `tm1650_display_num` … |
| 440 | 超声波 | v0.0.1 | 2 | `ultrasonic1`, `ultrasonic2` |
| 441 | VL53L0X | v0.0.1 | 1 | `vl53l0x_readrangesinglemillimeters` |
| 442 | ModbusSlave | v0.0.2 | 19 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil` … |
| 443 | ModbusMaster | v0.0.2 | 11 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil` … |
| 445 | RTC | v0.0.2 | 8 | `rtc_alarm_callback`, `rtc_begin`, `rtc_date`, `rtc_gain_time`, `rtc_get_time`, `rtc_set_alarm`, `rtc_set_time`, `rtc_time` |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 481 | GC9A01A | v0.0.2 | 22 | `gc9a01a_clear`, `gc9a01a_color`, `gc9a01a_color_block`, `gc9a01a_drawcircle`, `gc9a01a_drawline`, `gc9a01a_drawpoint`, `gc9a01a_drawrect`, `gc9a01a_hard_init` … |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 505 | 数码管直驱库 | v0.0.4 | 7 | `display_xiaoshu`, `shumaguan_clear`, `shumaguan_dian`, `shumaguan_displaybit`, `shumaguan_displayzhengshu`, `shumaguan_init`, `shumaguan_shaomiao` |
| 517 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 531 | OLED12864 | v0.0.2 | 12 | `oled12864_clear_hd`, `oled12864_display_hd`, `oled12864_init_hd`, `oled12864_show_bmp_hd`, `oled12864_show_char_hd`, `oled12864_show_circle_hd`, `oled12864_show_float_hd`, `oled12864_show_font_hd` … |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 538 | ST7789 | v0.0.3 | 24 | `set_direction`, `st7789_80_init`, `st7789_clear`, `st7789_color`, `st7789_color_block`, `st7789_drawcircle`, `st7789_drawline`, `st7789_drawpoint` … |
| 543 | 1602液晶屏 | v0.0.1 | 18 | `liquidcrysta_clear_v103`, `liquidcrysta_init_v103`, `liquidcrysta_show_char_v103`, `liquidcrysta_show_float_v103`, `liquidcrysta_show_num_v103`, `liquidcrysta_show_string_v103`, `v103_liquidcrystal_backlight`, `v103_liquidcrystal_begin` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 549 | SI5351驱动库 | v0.0.1 | 2 | `tw32_si351_init`, `tw32_si351_setfre` |
| 558 | DS3231时钟 | v0.0.1 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 561 | SH1106 | v0.0.2 | 17 | `ssd1106_clear`, `ssd1106_display`, `ssd1106_drawcircle`, `ssd1106_drawline`, `ssd1106_drawpoint`, `ssd1106_drawrect`, `ssd1106_init`, `ssd1106_init_har` … |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 638 | 数码管直驱库 | v1.0 | 7 | `tw32_smg_blink`, `tw32_smg_clear`, `tw32_smg_dian`, `tw32_smg_displaybit`, `tw32_smg_displayzhengshu`, `tw32_smg_init`, `tw32_smg_shaomiao` |
| 716 | 字符串自用库 | v0.0.4 | 6 | `freecharpoint`, `insertnull`, `inttocharpoint`, `isstringequals`, `newglobalcharpointtypevalue`, `newlocalcharpointtypevalue` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 753 | 非阻塞等待 | v0.9 | 1 | `q` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 840 | TW-TTS语音合成模块 | v0.0.1 | 12 | `tts_action`, `tts_alert`, `tts_init`, `tts_msg`, `tts_play`, `tts_play_num`, `tts_querystate`, `tts_ring` … |
| 844 | MLX90614红外测温传感器 | v0.0.1 | 2 | `mlx90614_get_temp`, `mlx90614_init` |
| 882 | 独立看门狗 | v1.0.6 | 0 |  |
| 886 | TW32_28BYJ-48步进电机控制 | v1.0 | 9 | `tw32_chax_buzhuan`, `tw32_chax_zhuangt`, `tw32_chax_zhuansu`, `tw32_chax_zhuanxiang`, `tw32_dingshi_chuli`, `tw32_init`, `tw32_shez_buzhuan`, `tw32_shez_kongzhi` … |
| 888 | TW32_INA226电流功率监控芯片库 | v1.0 | 6 | `ina226_calibratezero`, `ina226_hard_init`, `ina226_init`, `ina226_mah`, `ina226_mah_handle`, `ina226_read_ivw` |
| 889 | TW32-DS1302实时时钟库 | v1.0.3 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 894 | SD卡 | v0.2.8 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## 自定义51（custom_51）— 57 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 139 | 小工具补充集合 | v0.0.8 | 27 | `adc_js1`, `adp_js`, `diaodian_huanxin`, `float_char`, `includ_6`, `include_1`, `include_2`, `insertionsort_int` … |
| 141 | ST7567驱动的LCD屏 | v0.04 | 14 | `st7567_lcd_clear`, `st7567_lcd_display`, `st7567_lcd_init`, `st7567_lcd_show_bmp`, `st7567_lcd_show_char`, `st7567_lcd_show_circle`, `st7567_lcd_show_float`, `st7567_lcd_show_font` … |
| 142 | HC165输入扩展库 | v0.0.3 | 5 | `hc165_dudingshu`, `hc165_dudingwei`, `hc165_dushuzu`, `hc165_duwei`, `hc165_int` |
| 143 | HC595输出扩展库 | v0.0.4 | 5 | `hc595_fashuzu`, `hc595_int`, `hc595_read`, `hc595_zhidingshu`, `hc595_zhidingwei` |
| 145 | OLED简易库 | v0.02 | 14 | `oledj_clear`, `oledj_clearx`, `oledj_display_off`, `oledj_display_on`, `oledj_drawbmp`, `oledj_init`, `oledj_liangdu`, `oledj_show_char` … |
| 195 | EC11编码器扫描库 | v0.1.0 | 4 | `ec11_x_duzhi`, `ec11_x_jisuan`, `ec11_x_shezhi`, `shuoming` |
| 261 | 28BYJ-48步进电机控制 | v1.0 | 8 | `chax_buzhuan`, `chax_zhuangt`, `chax_zhuansu`, `chax_zhuanxiang`, `dingshi_chuli`, `shez_buzhuan`, `shez_kongzhi`, `shez_zhuansu` |
| 265 | 时间片轮询任务库 | v0.06 | 5 | `lunxun_dingshi`, `lunxun_du`, `lunxun_interval`, `lunxun_on`, `lunxun_renwu` |
| 266 | ST7735S串口TFT屏驱动库 | v0.05 | 14 | `st7735s_draw_line`, `st7735s_tft_clear`, `st7735s_tft_draw_triangel`, `st7735s_tft_gui_drawpoint`, `st7735s_tft_init`, `st7735s_tft_show_bmp`, `st7735s_tft_show_char`, `st7735s_tft_show_circle` … |
| 287 | 矩阵键盘扫描库 | v0.02 | 5 | `key_jianzhibianl`, `key_jisuanzhi`, `key_pyingjiao`, `key_shuoming`, `key_syingjiao` |
| 300 | ST7735串口TFT屏驱动库 | v0.01 | 14 | `st7735_draw_line`, `st7735_tft_clear`, `st7735_tft_draw_triangel`, `st7735_tft_gui_drawpoint`, `st7735_tft_init`, `st7735_tft_show_bmp`, `st7735_tft_show_char`, `st7735_tft_show_circle` … |
| 302 | TB6600步进电机控制器 | v0.0.1 | 10 | `bujin_chax_buzhuan`, `bujin_chax_pai`, `bujin_chax_zhuangt`, `bujin_chax_zhuansu`, `bujin_chax_zhuanxiang`, `bujin_dingshi_chuli`, `bujin_shez_buzhuan`, `bujin_shez_lianzhuan` … |
| 323 | luagpio库 | v2 | 4 | `luagpioclose`, `luagpioget`, `luagpioset`, `luagpiosetup` |
| 324 | luadac库 | v3 | 3 | `luadacclose`, `luadacopen`, `luadacwrite` |
| 325 | luaadc库 | v3 | 3 | `luaadcclose`, `luaadcopen`, `luaadcread` |
| 326 | lua加密库(上) | v1 | 8 | `luahmacmd5`, `luahmacsha1`, `luahmacsha256`, `luahmacsha512`, `luamd5`, `luasha1`, `luasha256`, `luasha512` |
| 327 | luai2c库 | v1 | 10 | `lua_i2c_soft`, `luai2c_close`, `luai2c_dht12`, `luai2c_recv`, `luai2c_recv_reg`, `luai2c_send`, `luai2c_send_reg`, `luai2c_sht30` … |
| 328 | lua网络库 | v1 | 7 | `back1`, `back2`, `luahttpdelete`, `luahttpget`, `luahttppost`, `luahttpput`, `luahttpreq` |
| 333 | pcf8574 | v2 | 5 | `erp_pcf8574_in`, `erp_pcf8574_mode2`, `erp_pcf8574_out`, `erp_pcf8574_start`, `erp_pcf8574_toggle` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 347 | tm1637读取按键 | v0.0.1 | 1 | `tm1637key` |
| 348 | tm1650读取按键 | v0.0.1 | 1 | `tm1650key` |
| 353 | 沁恒CH55X单片机 | v0.0.2 | 28 | `ch55x_adc_init`, `ch55x_adc_read`, `ch55x_custom_init`, `ch55x_delay`, `ch55x_gpio_init`, `ch55x_gpio_write`, `ch55x_pwm_duty`, `ch55x_pwm_freq` … |
| 376 | 数码管直驱库 | v1.0 | 7 | `shumag_clear`, `shumag_dian`, `shumag_display`, `shumag_displaybit`, `shumag_init`, `shumag_shaomiao`, `smg_blink` |
| 377 | NTC值查表均值计算库 | v0.06 | 3 | `chabiao_lvbo`, `chabiao_temp`, `chabiao_tybiao` |
| 411 | gps | v0.0.2 | 10 | `gp_whileok`, `gps_gd`, `gps_init`, `gps_read_jw`, `gps_read_numb`, `gps_read_shijian`, `gps_read_usr`, `gps_shuomingshu_dxnb` … |
| 429 | tm1637_6bit读取按键 | v0.0.1 | 1 | `tm1637key_6bit` |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 467 | EC11编码器扫描库 | v0.1.5 | 3 | `ec11__jisuan`, `ec11__kuaiman`, `ec11__shezhi` |
| 468 | 免断电下载 | v0.0.0.1 | 3 | `runwhil`, `smmshu`, `uarinit` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 551 | PS2摇杆库(查表版本) | v0.0.2 | 2 | `ps2_x_jisuan001`, `ps2_x_lidu001` |
| 565 | DS1302实时时钟库 | v0.0.7 | 8 | `ds1302_charger`, `ds1302_date`, `ds1302_dwrite_rtc`, `ds1302_get`, `ds1302_init`, `ds1302_read_rtc`, `ds1302_time`, `ds1302_write_rtc` |
| 568 | INA226电流功率监控芯片库 | v0.01 | 2 | `ina226_init`, `ina226_read_ivw` |
| 611 | 一键开发库 | v0.0.2 | 9 | `ku_baohan`, `ku_kongjiang`, `ku_pintypeisme_define`, `ku_pintypeisme_hongss`, `ku_pintypeisme_include`, `ku_shadowtype`, `ku_values`, `ku_yu_chuli_daima` … |
| 620 | WT588F语音播放芯片 | v0.0.4 | 8 | `wt588f_bofang`, `wt588f_bohao`, `wt588f_init`, `wt588f_mang`, `wt588f_ting`, `wt588f_xiaoshu`, `wt588f_xunhuan`, `wt588f_yinliang` |
| 624 | IMU六轴姿态解算 | v0.0.1 | 2 | `imu_zitai`, `math_imu_yesim` |
| 625 | 卡尔曼滤波 | v0.0.1 | 4 | `kalmaninittt`, `kalmanruntt`, `kalmanzuobiaosta`, `kalmanzuobiaoxyz` |
| 629 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 654 | 字符处理 | v0.0.3 | 4 | `c51_buffercmp`, `c51_size`, `c51_sting`, `c51_sub_sting` |
| 656 | 宏，变量，引脚 | v0.0.2 | 8 | `def_shuoming`, `define_define`, `define_include`, `define_include2`, `elsedefined`, `guileikuang`, `guileikuang2`, `ifdefined` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 884 | AS5600磁编码器 | v0.0.3 | 4 | `as5600_convertrawangletodegrees`, `as5600_getmagnetstrength`, `as5600_getrawangle`, `as5600_init` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 1018 | TB6600步进电机控制器 | v0.1.0 | 13 | `tb6600_chax_buzhuan`, `tb6600_chax_jieduan`, `tb6600_chax_zhuangt`, `tb6600_chax_zhuansu`, `tb6600_chax_zhuanxiang`, `tb6600_chax_zuobiao`, `tb6600_dingshi_chuli`, `tb6600_qidong_huiling` … |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## ASR-MCU（asr_mcu）— 49 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 155 | DS18B20 | v0.0.3 | 2 | `asr_ds18b20_init`, `asr_ds18b20_readtemperature` |
| 158 | Flash | v0.0.1 | 3 | `spi_init`, `spi_read`, `spi_write` |
| 212 | DS3231 | v0.0.7 | 14 | `ds3231_clear_interrupt`, `ds3231_convert_temperature`, `ds3231_date`, `ds3231_disable_interrupts`, `ds3231_enable_interrupts_mode1`, `ds3231_enable_interrupts_mode2`, `ds3231_get`, `ds3231_get_temperature` … |
| 306 | 串口模块 | v0.0.4 | 2 | `asr_jq8900_cmd`, `asr_jq8900_init` |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite` … |
| 315 | TM1637 | v0.0.5 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `setbrightness`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num` … |
| 316 | IRSendRev | v0.0.2 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 352 | HC595控制 | v0.0.3 | 2 | `asr_hc595_init`, `asr_hc595_send` |
| 410 | ESP-BLE | v0.0.2 | 25 | `espble_adv_start`, `espble_adv_stop`, `espble_begin`, `espble_check`, `espble_checkmessage`, `espble_exitsppmode`, `espble_gatts_indicate`, `espble_gatts_notify` … |
| 417 | MiBox | v0.0.1 | 3 | `ir_mibox_begin`, `ir_mibox_send`, `ir_mibox_send_repeat` |
| 457 | [MIDI]无源蜂咛器 | v0.01 | 10 | `midi_beat0`, `midi_beat1`, `midi_demo_0`, `midi_demo_1`, `midi_demo_2`, `midi_demo_3`, `midi_demo_4`, `midi_diy` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 464 | [WS2812]彩灯 | v0.01 | 25 | `del_app`, `delay`, `new_app`, `ws2812_all_hsv`, `ws2812_all_set`, `ws2812_clear`, `ws2812_demo_0`, `ws2812_demo_1` … |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 483 | WNIIC | v0.0.1 | 6 | `wniic_begin`, `wniic_read`, `wniic_read_one_byte`, `wniic_twbuf`, `wniic_write`, `wniic_write_one_byte` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 512 | My_IR | v0.0.2 | 8 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec`, `irsendrev_send_raw` |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 582 | 进制转换twen版 | v0.0.2 | 4 | `ascii_to_bcd`, `bcd_to_ascii`, `bcd_to_dec`, `dec_to_bcd` |
| 584 | [WS2812]333 | v0.01 | 1 | `ws2812_demo_33` |
| 587 | 拼图加速器 | v1.3.1 | 16 | `lb_fma_math_array_get`, `lb_fma_math_array_set`, `lb_fma_math_define_chinese`, `lb_fma_math_out_t_v_o`, `lb_fma_math_t_v_o_in`, `lb_fma_math_var_chinese`, `lb_fma_math_var_create_chinese`, `lb_mfb_countdown_do` … |
| 605 | TW32轮询任务调度库 | v0.06 | 5 | `tw32_istaskenabled`, `tw32_lunxun_dingshi`, `tw32_lunxun_renwu`, `tw32_taskenabledisable`, `tw32_tasksetinterval` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 633 | 万能函数和寄存器 | v0.0.1 | 14 | `bianliang32_tyes`, `bianliang_tyes`, `enuminits`, `enumtbianliang`, `hongdingyi`, `structbianliang`, `structinits`, `structyes` … |
| 636 | BMP280（ASR版） | v0.0.2 | 1 | `bmp280_begin` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 751 | 循环 | v0.9 | 2 | `bb`, `c` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 753 | 非阻塞等待 | v0.9 | 1 | `q` |
| 755 | TouchTFT | v0.10 | 10 | `begin`, `draw_now`, `newbutton`, `newpross`, `newslide`, `read_slide`, `readbutton`, `show_warring` … |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 833 | 动态数组集合 | v0.0.3 | 15 | `data_vector_empty`, `data_vector_get`, `data_vector_get_from`, `data_vector_iterator_begin`, `data_vector_iterator_end`, `data_vector_length`, `declare_vector`, `declare_vector_assignment` … |
| 834 | 映射表集合 | v0.0.1 | 13 | `data_map_count`, `data_map_empty`, `data_map_get`, `data_map_iterator`, `data_map_length`, `declare_map_iterator_assignment`, `declare_map_var`, `declare_map_var_assignment` … |
| 835 | 字符串工具 | v0.0.2 | 7 | `data_blank`, `data_contains`, `data_empty`, `data_split_string_by_delimiter`, `data_sub_string`, `data_sub_string_rannge`, `fun_trim_string` |
| 836 | 状态位工具 | v0.0.1 | 6 | `data_flag_has`, `declare_flag_val_assignment`, `declare_flag_var`, `declare_flag_var_assignment`, `fun_flag_add`, `fun_flag_remove` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## CH32V208（ch32v208）— 39 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 161 | ST7735 | v0.0.9 | 22 | `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint`, `st7735_drawrect`, `st7735_hardspi_init` … |
| 162 | WS2812 | v0.0.5 | 12 | `ch32v_ws2812_pixel_clear`, `ch32v_ws2812_pixel_init`, `ch32v_ws2812_pixel_set_all_color`, `ch32v_ws2812_pixel_set_all_color2`, `ch32v_ws2812_pixel_set_color`, `ch32v_ws2812_pixel_set_color2`, `ch32v_ws2812_pixel_set_color2_range`, `ch32v_ws2812_pixel_set_color_range` … |
| 163 | CH32V_FLASH | v0.0.2 | 4 | `flash_erase_page`, `flash_erasepageall`, `flash_read`, `flash_write` |
| 164 | HARDIIC | v0.0.3 | 6 | `khardiic_begin`, `khardiic_read`, `khardiic_restart`, `khardiic_start`, `khardiic_stop`, `khardiic_write` |
| 165 | HARDSPI | v0.0.2 | 7 | `hardspi_begin`, `hardspi_end`, `hardspi_read_data`, `hardspi_setmode`, `hardspi_setspeed`, `hardspi_wr_data`, `hardspi_write_data` |
| 168 | TFTLCD | v0.0.3 | 19 | `tftlcd_clear`, `tftlcd_color`, `tftlcd_color_block`, `tftlcd_drawcircle`, `tftlcd_drawline`, `tftlcd_drawpoint`, `tftlcd_drawrect`, `tftlcd_init` … |
| 169 | TOUCHKEY | v0.0.2 | 1 | `touchkey_value` |
| 170 | SPITOUCH | v0.0.2 | 3 | `touchpoint_begin`, `touchpoint_is_pressed`, `touchpoint_read_xoy` |
| 171 | TOUCH | v0.0.2 | 2 | `touch_read_pressure`, `touch_read_raw` |
| 172 | RTC | v0.0.4 | 8 | `rtc_begin`, `rtc_callback`, `rtc_date`, `rtc_gain_time`, `rtc_get_time`, `rtc_set_alarm`, `rtc_set_time`, `rtc_time` |
| 173 | NRF24L01 | v0.0.5 | 17 | `nrf24l01_radio_hardspi_init`, `nrf24l01_radio_rx_add`, `nrf24l01_radio_rx_ch`, `nrf24l01_radio_rx_name`, `nrf24l01_radio_rx_nbyte`, `nrf24l01_radio_rx_num`, `nrf24l01_radio_rx_read`, `nrf24l01_radio_rx_setup` … |
| 179 | IRSendRev | v0.0.2 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 180 | FATFS | v0.0.2 | 19 | `f_chdir`, `f_close`, `f_closedir`, `f_func_result`, `f_func_status`, `f_lseek`, `f_mkdir`, `f_mount` … |
| 181 | 二维码生成 | v0.0.2 | 4 | `qrcode_getmodule`, `qrcode_getwidth`, `qrcode_inittext`, `qrcode_size` |
| 182 | NTC | v0.0.4 | 2 | `ntc_init`, `ntc_read` |
| 183 | 超声波 | v0.0.2 | 2 | `ultrasonic1`, `ultrasonic2` |
| 188 | USBHD | v0.0.2 | 13 | `setusbspeed`, `usbhd_close`, `usbhd_create`, `usbhd_diskready`, `usbhd_enum`, `usbhd_erase`, `usbhd_init`, `usbhd_initrootdevice` … |
| 191 | ModbusSlave | v0.0.3 | 20 | `mbslavegetcoil`, `mbslavegetdisc`, `mbslavegetholdreg`, `mbslavegetinputreg`, `mbslaveinit`, `mbslaveinit1`, `mbslavepoll`, `mbslavesetcoil` … |
| 192 | ModbusMaster | v0.0.3 | 12 | `mbmasterinit`, `mbmasterinit1`, `mbmasterreqreadcoils`, `mbmasterreqreaddiscreteinputs`, `mbmasterreqreadholdingregister`, `mbmasterreqreadinputregister`, `mbmasterreqreadwriteholdingregister_s`, `mbmasterreqwritecoil` … |
| 197 | DHTxx | v0.0.2 | 3 | `dhtxx_init`, `dhtxx_readhumidity`, `dhtxx_readtemperature` |
| 198 | DS18B20 | v0.0.2 | 1 | `ds18b20_read` |
| 199 | AT24CXX | v0.0.2 | 5 | `at24cxx_begin`, `at24cxx_read`, `at24cxx_read_one_byte`, `at24cxx_write`, `at24cxx_write_one_byte` |
| 200 | BMP280 | v0.0.2 | 2 | `bmp280_begin`, `bmp280_read` |
| 201 | LCD12864 | v0.0.3 | 20 | `lcd12864_clear`, `lcd12864_clear_drawing`, `lcd12864_display_drawing`, `lcd12864_draw_point`, `lcd12864_drawcircle`, `lcd12864_drawline`, `lcd12864_drawrect`, `lcd12864_init` … |
| 203 | HT1621 | v0.0.2 | 7 | `ht1621_buzzer_control`, `ht1621_init`, `ht1621_read_all_data`, `ht1621_read_data`, `ht1621_set_buzzer_frequency`, `ht1621_write_all_data`, `ht1621_write_data` |
| 205 | TM1637 | v0.0.3 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num`, `tm1637_display_time` |
| 206 | HX711 | v0.0.2 | 1 | `hx711_read_count` |
| 207 | VL53L0X | v0.0.2 | 1 | `vl53l0x_readrangesinglemillimeters` |
| 208 | TM1650 | v0.0.3 | 9 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1650_begin`, `tm1650_clear`, `tm1650_display_bit`, `tm1650_display_float`, `tm1650_display_num` … |
| 209 | TM1638 | v0.0.3 | 12 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1638_board_begin`, `tm1638_board_clear`, `tm1638_board_display_bit`, `tm1638_board_display_float`, `tm1638_board_display_num` … |
| 213 | MAX31865 | v0.0.2 | 10 | `max31865_autoconvert`, `max31865_clearfault`, `max31865_enable50hz`, `max31865_enablebias`, `max31865_hardspi_init`, `max31865_readfault`, `max31865_readrtd`, `max31865_setwires` … |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite` … |
| 321 | CH32扫描IIC | v0.0.3 | 2 | `ch32_iicsaomiao_iic`, `stc8_my_saomiao` |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 519 | 多功能按键扩展库 | v0.0.1 | 6 | `even_re`, `geteven`, `saomiao`, `tongyong_recall`, `user_button_init`, `user_gpio_init` |
| 537 | 16位以上收发(串口或无线可用)mcu32 | v0.0.1 | 7 | `shou_fa_fa32`, `shou_fa_fas32`, `shou_fa_init32`, `shou_fa_jieshou32`, `shou_fa_num32`, `shou_fa_shou32`, `shou_fa_shuoming32` |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |

## ESP32（ESP32）— 36 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 11 | 音频 | v0.0.3 | 18 | `wulinkpython_asr`, `wulinkpython_audio_cmd`, `wulinkpython_audio_deinit`, `wulinkpython_audio_discern_recording`, `wulinkpython_audio_discern_recording_result`, `wulinkpython_audio_init`, `wulinkpython_audio_play`, `wulinkpython_audio_recording_result` … |
| 12 | Blynk | v0.0.3 | 14 | `wulinkpython_blynk_app_data`, `wulinkpython_blynk_app_notify`, `wulinkpython_blynk_email`, `wulinkpython_blynk_get_timers`, `wulinkpython_blynk_on_connected`, `wulinkpython_blynk_on_disconnected`, `wulinkpython_blynk_run`, `wulinkpython_blynk_sensor_data_to_app` … |
| 13 | MQTT | v0.0.8 | 11 | `mqtt_common_setup`, `mqtt_connect`, `mqtt_disconnect`, `mqtt_last_will`, `mqtt_publish`, `mqtt_rec_from_topic`, `mqtt_receive`, `mqtt_setup` … |
| 14 | OneNet | v0.0.3 | 10 | `dict_create_with_items_insert`, `text_is_number`, `wulinkpython_onenet_disconnect`, `wulinkpython_onenet_pub_dict`, `wulinkpython_onenet_pub_value`, `wulinkpython_onenet_recv`, `wulinkpython_onenet_recv_msg`, `wulinkpython_onenet_setup` … |
| 15 | 串口 | v0.0.3 | 6 | `wulinkpython_uart_get_write_byte`, `wulinkpython_uart_get_write_str`, `wulinkpython_uart_init`, `wulinkpython_uart_write_byte`, `wulinkpython_uart_write_bytes`, `wulinkpython_uart_write_str` |
| 16 | 网络 | v0.0.3 | 19 | `dict_create_with_items_insert`, `tuple_create_with_items_insert`, `wulinkpython_response`, `wulinkpython_response_attribute`, `wulinkpython_urequests_get_post`, `wulinkpython_urequests_post_file`, `wulinkpython_usocket_accept`, `wulinkpython_usocket_bind` … |
| 17 | 天气 | v0.0.3 | 7 | `china_city`, `wulinkpython_define_seniverse_weather`, `wulinkpython_get_seniverse_weather_info`, `wulinkpython_get_seniverse_weather_info1`, `wulinkpython_get_seniverse_weather_info2`, `wulinkpython_get_seniverse_weather_info3`, `wulinkpython_seniverse_city_weather` |
| 115 | 语音识别模块 | v0.0.5 | 3 | `asr_has_data`, `asr_init`, `asr_read` |
| 176 | MFRC522 | v0.0.1 | 3 | `mfrc522_get_sign_in_id`, `mfrc522_init`, `mfrc522_set_sign_in_id` |
| 177 | 语音合成 | v0.0.5 | 15 | `syn6288_action`, `syn6288_init`, `syn6288_play`, `syn6288_play_chord`, `syn6288_play_music`, `syn6288_play_prompt`, `syn6288_playarray`, `syn6288_playchinese` … |
| 239 | 好搭智眼 | v0.0.9 | 18 | `haodaai_20Classes`, `haodaai_card`, `haodaai_color`, `haodaai_get`, `haodaai_get2`, `haodaai_get3`, `haodaai_getQrCodeValue`, `haodaai_getResult` … |
| 297 | MIDI | v0.0.1 | 1 | `hardware_midi_init` |
| 298 | RC522 | v0.0.2 | 12 | `rc522_card_detection`, `rc522_clear_card_status`, `rc522_get_card_id`, `rc522_get_card_type`, `rc522_get_sign_in_id`, `rc522_init`, `rc522_judge_state`, `rc522_read` … |
| 307 | HX711 | v0.0.1 | 3 | `hx711_clear`, `hx711_getweight`, `hx711_setscale` |
| 370 | PCF8563 | v0.0.1 | 5 | `PCF8563_init`, `RTC_date`, `RTC_get_time`, `RTC_set_time`, `RTC_time` |
| 419 | 北斗卫星定位 | v0.0.1 | 4 | `bds_datetime`, `bds_init`, `bds_read`, `bds_status` |
| 496 | ASR-TWO | v0.0.2 | 24 | `asr_two_id1`, `asr_two_id10`, `asr_two_id11`, `asr_two_id2`, `asr_two_id3`, `asr_two_id4`, `asr_two_id5`, `asr_two_id6` … |
| 567 | 风速/风向转接模块 | v0.0.2 | 3 | `wind_direction`, `wind_direction_value`, `wind_speed` |
| 585 | 语音合成V2 | v0.0.5 | 16 | `asr_TTS_action`, `asr_TTS_init`, `asr_TTS_play`, `asr_TTS_play_alert`, `asr_TTS_play_msg`, `asr_TTS_play_ring`, `asr_TTS_playarray`, `asr_TTS_playchinese` … |
| 635 | NTC | v0.0.1 | 2 | `ntc_init`, `ntc_read` |
| 645 | 物联数据中台 | v0.0.1 | 16 | `mqtt_common_setup`, `mqtt_connect`, `mqtt_disconnect`, `mqtt_last_will`, `mqtt_publish`, `mqtt_rec_from_topic`, `mqtt_receive`, `mqtt_setup` … |
| 653 | 无线遥控 | v0.0.1 | 3 | `bluerf_1527_send`, `bluerf_enable_tx`, `bluerf_init` |
| 664 | 好搭大模型 | v0.0.2 | 3 | `haodallm_getaianswer`, `haodallm_getdata`, `haodallm_getsrcbin2hex` |
| 696 | 蓝牙 | v0.0.1 | 50 | `ble_add_characteristic`, `ble_centeral_characteristic_read`, `ble_centeral_characteristic_write`, `ble_centeral_close`, `ble_centeral_connect`, `ble_centeral_connected_info`, `ble_centeral_def_characteristic`, `ble_centeral_is_connected` … |
| 697 | ONENET(V2) | v0.0.1 | 7 | `dict_create_with`, `dict_create_with_items_insert`, `onenet_mqtt_disconnect`, `onenet_mqtt_init`, `onenet_mqtt_publish`, `onenet_mqtt_rec_msg`, `onenet_mqtt_receive` |
| 698 | 阿里云-MQTT | v0.0.1 | 5 | `aliyun_mqtt_init`, `aliyun_mqtt_publish`, `aliyun_mqtt_receive`, `dict_create_with`, `dict_create_with_items_insert` |
| 719 | 好搭语音转文本 | v0.0.1 | 1 | `haodastt_upload_speech_to_text` |
| 724 | RDA5807M | v0.0.2 | 11 | `rda5807m_channel`, `rda5807m_frequency`, `rda5807m_init`, `rda5807m_mute`, `rda5807m_rssi`, `rda5807m_seek_down`, `rda5807m_seek_up`, `rda5807m_set_radio_c` … |
| 776 | 好搭智眼Pro | v0.0.1 | 27 | `haodaaipro_card_recognizer_enum`, `haodaaipro_card_recognizer_get`, `haodaaipro_classifier_enum`, `haodaaipro_classifier_get`, `haodaaipro_color_recognizer_enum`, `haodaaipro_color_recognizer_get`, `haodaaipro_color_recognizer_set`, `haodaaipro_color_recognizer_set_num` … |
| 837 | 语音合成V2.1 | v0.0.1 | 16 | `asr_TTS_v2_1_action`, `asr_TTS_v2_1_init`, `asr_TTS_v2_1_play`, `asr_TTS_v2_1_play_alert`, `asr_TTS_v2_1_play_msg`, `asr_TTS_v2_1_play_ring`, `asr_TTS_v2_1_playarray`, `asr_TTS_v2_1_playchinese` … |
| 842 | RGB | v0.0.1 | 9 | `wulinkpython_neopixel_all`, `wulinkpython_neopixel_all_gui`, `wulinkpython_neopixel_brightness`, `wulinkpython_neopixel_init`, `wulinkpython_neopixel_off`, `wulinkpython_neopixel_rainbow`, `wulinkpython_neopixel_show`, `wulinkpython_neopixel_single` … |
| 867 | 心率传感器 | v0.0.1 | 4 | `prspo2_get_hand_state`, `prspo2_get_mode_name`, `prspo2_get_state`, `prspo2_get_value` |
| 883 | PAJ7620U2 | v0.0.1 | 3 | `paj_getdescription`, `paj_sethighrate`, `paj_state` |
| 896 | 双路电机模块 | v0.0.1 | 1 | `two_motor_rotation` |
| 902 | 加速度模块 | v0.0.1 | 14 | `msa311`, `msa311_all`, `msa311_get_angle`, `msa311_get_angles`, `msa311_on_back`, `msa311_on_forward`, `msa311_on_left`, `msa311_on_none` … |
| 1029 | SCD41-CO2 | v0.2.0 | 4 | `scd41_co2`, `scd41_humidity`, `scd41_init`, `scd41_temperature` |

## APM32F103（apm32f103）— 32 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 605 | TW32轮询任务调度库 | v0.06 | 5 | `tw32_istaskenabled`, `tw32_lunxun_dingshi`, `tw32_lunxun_renwu`, `tw32_taskenabledisable`, `tw32_tasksetinterval` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 918 | WS2812 | v0.0.1 | 12 | `apm32_ws2812_pixel_clear`, `apm32_ws2812_pixel_init`, `apm32_ws2812_pixel_set_all_color`, `apm32_ws2812_pixel_set_all_color2`, `apm32_ws2812_pixel_set_color`, `apm32_ws2812_pixel_set_color2`, `apm32_ws2812_pixel_set_color2_range`, `apm32_ws2812_pixel_set_color_range` … |
| 919 | AT24CXX | v0.0.1 | 0 |  |
| 920 | DHTxx | v0.0.1 | 3 | `dhtxx_init`, `dhtxx_readhumidity`, `dhtxx_readtemperature` |
| 921 | DS18B20 | v0.0.1 | 0 |  |
| 922 | ESP-01S | v0.0.1 | 0 |  |
| 923 | IRSendRev | v0.0.1 | 7 | `irsendrev_available`, `irsendrev_recv`, `irsendrev_recv_addr`, `irsendrev_recv_begin`, `irsendrev_recv_callback`, `irsendrev_send_begin`, `irsendrev_send_nec` |
| 924 | ST7735 | v0.0.1 | 0 |  |
| 925 | TFTLCD | v0.0.1 | 19 | `tftlcd_clear`, `tftlcd_color`, `tftlcd_color_block`, `tftlcd_drawcircle`, `tftlcd_drawline`, `tftlcd_drawpoint`, `tftlcd_drawrect`, `tftlcd_init` … |
| 926 | 超声波 | v0.0.1 | 2 | `ultrasonic1`, `ultrasonic2` |
| 927 | SSD1306 | v0.0.1 | 17 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_drawcircle`, `ssd1306_drawline`, `ssd1306_drawpoint`, `ssd1306_drawrect`, `ssd1306_init`, `ssd1306_init_har` … |
| 928 | 16位彩屏触摸 | v0.0.1 | 0 |  |
| 948 | FATFS文件 | v0.0.1 | 0 |  |
| 949 | 板载按键 | v0.0.1 | 0 |  |
| 950 | SD卡 | v0.0.1 | 0 |  |
| 955 | OV7725 | v0.0.1 | 0 |  |
| 957 | RS485 | v0.0.1 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1001 | HC-08 蓝牙 | v0.0.1 | 0 |  |
| 1002 | MPU6050 六轴传感器 | v0.0.1 | 0 |  |
| 1003 | NRF24L01 | v0.0.1 | 0 |  |
| 1011 | 软件串口 | v0.0.1 | 0 |  |
| 1012 | TW-TTS语音合成 | v0.0.1 | 0 |  |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |
| 1031 | AS608指纹模块 | v1.0.0 | 0 |  |

## CH57x（ch57x）— 28 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 138 | ✍补充库✌ | v8.8.8 | 15 | `ai_block_define_int`, `ai_block_include_int`, `ai_block_include_sys_int`, `ai_break_int`, `ai_define_int`, `ai_for_int`, `ai_fuzhi`, `ai_include_int` … |
| 233 | RTC | v0.0.2 | 10 | `rtc_begin`, `rtc_date`, `rtc_gain_time`, `rtc_get_time`, `rtc_set_tign_time`, `rtc_set_time`, `rtc_set_tmr_time`, `rtc_tign_callback` … |
| 234 | ST7735 | v0.0.2 | 21 | `st7735_clear`, `st7735_color`, `st7735_color_block`, `st7735_drawcircle`, `st7735_drawline`, `st7735_drawpoint`, `st7735_drawrect`, `st7735_hardspi_init` … |
| 309 | 32位小工具 | v0.0.3 | 12 | `asr_pinmode`, `ch32_swd`, `ch32_wfi`, `ch573_pinmode`, `hqzijia`, `qhzj`, `wei32_digitalread`, `wei32_digitalwrite` … |
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 459 | 结构体 | v0.0.3 | 5 | `struct_declare`, `struct_declare_member`, `struct_definition`, `struct_get_member`, `struct_set_member` |
| 476 | 多功能按键 | v0.0.1 | 1 | `onebutton_interrupt` |
| 485 | 常用算法 | v0.0.1 | 1 | `ca_get_sum_check` |
| 536 | 16位以上收发(串口或无线可用) | v0.0.1 | 9 | `shou_fa_fa`, `shou_fa_fasz`, `shou_fa_init`, `shou_fa_jieshou`, `shou_fa_num`, `shou_fa_shou`, `shou_fa_shuoming`, `shou_fa_xtoa` … |
| 547 | 端口电平转16进制计算 | v0.02 | 1 | `jishuan_kuang02` |
| 605 | TW32轮询任务调度库 | v0.06 | 5 | `tw32_istaskenabled`, `tw32_lunxun_dingshi`, `tw32_lunxun_renwu`, `tw32_taskenabledisable`, `tw32_tasksetinterval` |
| 606 | TW32_NTC查表计算库 | v0.0.6 | 3 | `tw32__lvbo`, `tw32_chabiao`, `tw32_erweibiao` |
| 608 | EC11编码器扫描库(32位) | v0.1.4 | 3 | `tw32_ec11_jisuan`, `tw32_ec11_kuaiman`, `tw32_ec11_shezhi` |
| 626 | 小工具集（32） | v0.0.1 | 19 | `wt_includ_6`, `wt_include_1`, `wt_include_2`, `wt_jiegouti_1`, `wt_minglin`, `wt_minglinc`, `wt_return`, `wt_uintwei_bxie` … |
| 631 | PT多任务库 | v0.0.5 | 9 | `pt_chaxun`, `pt_chezi`, `pt_dingshi`, `pt_guaqi`, `pt_guaqij`, `pt_guaqijs`, `pt_renwu`, `pt_xinhaoliangf` … |
| 632 | ch57x、ch58x DCDC开关 | v1 | 1 | `dcdc` |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |
| 752 | lm35温度 | v0.9 | 1 | `x` |
| 753 | 非阻塞等待 | v0.9 | 1 | `q` |
| 757 | 不用返回值 | v0.13.8 | 1 | `v` |
| 758 | i2s全双工 | v0.7 | 8 | `i2s`, `i2sb`, `i2sd`, `i2sg`, `i2sh`, `i2sl`, `i2sp`, `i2sz` |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## AI视觉（Vision）— 25 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 850 | 阿里云-MQTT | v0.0.1 | 7 | `aliyun_mqtt_disconnect`, `aliyun_mqtt_init`, `aliyun_mqtt_loop`, `aliyun_mqtt_on_message_topic`, `aliyun_mqtt_publish`, `aliyun_mqtt_rec_msg`, `dict_create_with_items_insert` |
| 851 | 红外接收发送 | v0.0.1 | 5 | `ir_decode_available`, `ir_decode_init`, `ir_decode_rec`, `ir_decode_select`, `ir_transmit` |
| 853 | OneNET | v0.0.1 | 7 | `dict_create_with_items_insert`, `onenet_mqtt_disconnect`, `onenet_mqtt_init`, `onenet_mqtt_loop`, `onenet_mqtt_on_message_topic`, `onenet_mqtt_publish`, `onenet_mqtt_rec_msg` |
| 854 | PCF8563 | v0.0.1 | 5 | `PCF8563_init`, `RTC_date`, `RTC_get_time`, `RTC_set_time`, `RTC_time` |
| 855 | RC522 | v0.0.1 | 4 | `rc522_find_card`, `rc522_get_sign_in_id`, `rc522_init`, `rc522_set_sign_in_id` |
| 856 | 舵机 | v0.0.1 | 2 | `servo_set`, `servo_write` |
| 857 | 超声波传感器 | v0.0.1 | 1 | `ultrasonic_read` |
| 858 | 心率传感器 | v0.0.1 | 7 | `prspo2_cycle_next_mode`, `prspo2_get_hand_state`, `prspo2_get_mode`, `prspo2_get_mode_name`, `prspo2_get_state`, `prspo2_get_value`, `prspo2_set_mode` |
| 859 | TW-TTS语音合成 | v0.0.1 | 15 | `local_variables_get`, `local_variables_set`, `tts_action`, `tts_alert`, `tts_init`, `tts_init_onlytx`, `tts_msg`, `tts_play` … |
| 862 | 四路巡线传感器 | v0.0.1 | 2 | `line_sensor_init`, `line_sensor_read` |
| 863 | 手势传感器 | v0.0.1 | 4 | `paj_getdescription`, `paj_init`, `paj_sethighrate`, `paj_state` |
| 868 | 语音识别 | v0.0.1 | 3 | `asr_has_data`, `asr_init`, `asr_read` |
| 869 | 风速/风向传感器 | v0.0.1 | 3 | `wind_direction`, `wind_direction_value`, `wind_speed` |
| 870 | 心知天气 | v0.0.1 | 6 | `china_city`, `seni_comm`, `seni_daily`, `seni_get_data`, `seni_suggestion`, `seni_weather` |
| 871 | 语音合成 | v0.0.5 | 15 | `syn6288_action`, `syn6288_init`, `syn6288_play`, `syn6288_play_chord`, `syn6288_play_music`, `syn6288_play_prompt`, `syn6288_playarray`, `syn6288_playchinese` … |
| 872 | NTC | v0.0.1 | 1 | `ntc_read` |
| 873 | 物联数据中台 | v0.0.1 | 11 | `mqtt_common_setup`, `mqtt_connect`, `mqtt_disconnect`, `mqtt_last_will`, `mqtt_publish`, `mqtt_rec_from_topic`, `mqtt_receive`, `mqtt_setup` … |
| 874 | HX711 | v0.0.1 | 3 | `hx711_clear`, `hx711_getweight`, `hx711_setscale` |
| 875 | OpenCV | v0.0.1 | 49 | `cv2_adaptivethreshold`, `cv2_arrowedline`, `cv2_canny`, `cv2_circle`, `cv2_copymakeborder`, `cv2_cvtcolor`, `cv2_destroyallwindows`, `cv2_destroywindow` … |
| 876 | ASR-TWO | v0.0.2 | 24 | `asr_two_id1`, `asr_two_id10`, `asr_two_id11`, `asr_two_id2`, `asr_two_id3`, `asr_two_id4`, `asr_two_id5`, `asr_two_id6` … |
| 877 | BMP280 | v0.0.1 | 2 | `bmp280_get`, `bmp280_init` |
| 878 | 好搭语音转文本 | v0.0.1 | 1 | `haodastt_upload_speech_to_text` |
| 879 | LM35 | v0.0.1 | 1 | `lm35_read` |
| 880 | RDA5807M | v0.0.1 | 11 | `rda5807m_channel`, `rda5807m_frequency`, `rda5807m_init`, `rda5807m_mute`, `rda5807m_rssi`, `rda5807m_seek_down`, `rda5807m_seek_up`, `rda5807m_set_radio_c` … |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## LS2K0300（LS2K0300）— 24 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 815 | AHTx0 | v0.0.1 | 3 | `aht_init`, `aht_init_hard`, `aht_read` |
| 816 | 语音识别模块 | v0.0.1 | 3 | `asr_has_data`, `asr_init`, `asr_read` |
| 817 | BMP280 | v0.0.1 | 3 | `bmp280_begin`, `bmp280_begin_hard`, `bmp280_read` |
| 818 | CTH_NTC | v0.0.1 | 3 | `cth_ntc_gettemp`, `cth_ntc_setheating`, `cth_ntc_use` |
| 819 | DHTxx | v0.0.1 | 3 | `dhtxx_init`, `dhtxx_readhumidity`, `dhtxx_readtemperature` |
| 820 | DS18B20 | v0.0.1 | 1 | `ds18b20_read` |
| 821 | DS3231时钟 | v0.0.1 | 13 | `ls2k0300_ds3231_clear_interrupt`, `ls2k0300_ds3231_convert_temperature`, `ls2k0300_ds3231_date`, `ls2k0300_ds3231_disable_interrupts`, `ls2k0300_ds3231_enable_interrupts_mode1`, `ls2k0300_ds3231_enable_interrupts_mode2`, `ls2k0300_ds3231_get`, `ls2k0300_ds3231_get_temperature` … |
| 822 | ESP-BLE | v0.0.2 | 25 | `espble_adv_start`, `espble_adv_stop`, `espble_begin`, `espble_check`, `espble_checkmessage`, `espble_exitsppmode`, `espble_gatts_indicate`, `espble_gatts_notify` … |
| 823 | ESP-WIFI | v0.0.2 | 25 | `espwifi_begin`, `espwifi_check`, `espwifi_checkmessage`, `espwifi_connectap`, `espwifi_connectserver`, `espwifi_exitpuredatamode`, `espwifi_getcwlap`, `espwifi_getgmr` … |
| 824 | 好搭智眼Pro | v0.0.1 | 28 | `haodaaipro_card_recognizer_enum`, `haodaaipro_card_recognizer_get`, `haodaaipro_classifier_enum`, `haodaaipro_classifier_get`, `haodaaipro_color_recognizer_enum`, `haodaaipro_color_recognizer_get`, `haodaaipro_color_recognizer_set`, `haodaaipro_color_recognizer_set_num` … |
| 825 | 四路巡线 | v0.0.1 | 6 | `get_compare`, `get_rec`, `line_sensor`, `line_sensor_hard`, `read_linead`, `set_lineheight` |
| 826 | 电机 | v0.0.1 | 1 | `motor_setspeed` |
| 827 | MP3 | v0.0.1 | 8 | `mp3_init`, `mp3_loop_play_file`, `mp3_loop_play_num`, `mp3_play`, `mp3_play_file_index`, `mp3_play_index`, `mp3_play_num`, `mp3_set_vol` |
| 828 | NTC | v0.0.1 | 1 | `ntc_read_temp` |
| 829 | TM1650 | v0.0.1 | 6 | `ls2k0300_tm1650_begin`, `ls2k0300_tm1650_clear`, `ls2k0300_tm1650_clear_bit`, `ls2k0300_tm1650_display_bit`, `ls2k0300_tm1650_display_num`, `ls2k0300_tm1650_display_time` |
| 831 | 超声波 | v0.0.1 | 2 | `ultrasonic1`, `ultrasonic2` |
| 832 | WS2812 | v0.0.1 | 12 | `ls2k0300_ws2812_pixel_clear`, `ls2k0300_ws2812_pixel_init`, `ls2k0300_ws2812_pixel_set_all_color`, `ls2k0300_ws2812_pixel_set_all_color2`, `ls2k0300_ws2812_pixel_set_color`, `ls2k0300_ws2812_pixel_set_color2`, `ls2k0300_ws2812_pixel_set_color2_range`, `ls2k0300_ws2812_pixel_set_color_range` … |
| 839 | ASR-TWO | v0.0.1 | 25 | `asr_two_id1`, `asr_two_id10`, `asr_two_id11`, `asr_two_id2`, `asr_two_id3`, `asr_two_id4`, `asr_two_id5`, `asr_two_id6` … |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## STC32G144K（stc32g144k）— 22 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 97 | BMP280 | v0.0.5 | 2 | `bmp280_init`, `bmp280_read` |
| 268 | SSD1306 | v0.0.7 | 15 | `ssd1306_clear`, `ssd1306_display`, `ssd1306_draw_circle`, `ssd1306_draw_line`, `ssd1306_draw_pixel`, `ssd1306_draw_rectangle`, `ssd1306_draw_round_rect`, `ssd1306_draw_triangel` … |
| 929 | DHTXX | v0.0.2 | 0 |  |
| 930 | DS18B20 | v0.0.2 | 0 |  |
| 931 | ST7789 | v0.0.2 | 28 | `st7735_color_block`, `st7735_color_mode`, `st7789_clear`, `st7789_clear_dma`, `st7789_color`, `st7789_direction`, `st7789_dma_config`, `st7789_dma_ok` … |
| 932 | TM1637 | v0.0.2 | 0 |  |
| 933 | WS2812 | v0.0.4 | 0 |  |
| 934 | ST7735S | v0.0.2 | 0 |  |
| 935 | NTC | v0.1.1 | 0 |  |
| 936 | LCD1602 | v0.0.2 | 0 |  |
| 958 | ✍补充库✌ | v6.6.6 | 17 | `block_define_int`, `block_include_int`, `block_include_sys_int`, `break_int`, `define_int`, `for_int`, `fuzhi`, `include_int` … |
| 968 | SSD1327显示屏 | v0.0.1 | 0 |  |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1005 | LCD12864_ST7920A串行驱动 | v0.0.1 | 0 |  |
| 1015 | SD卡文件 | v0.0.5 | 18 | `sd144k_binary_buffer`, `sd144k_byte`, `sd144k_dir_next`, `sd144k_dir_open`, `sd144k_disk_init`, `sd144k_mount`, `sd144k_mount_spi3_dma`, `sd144k_open` … |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |
| 1034 | lcd12864_ST7920A串行驱动 | v0.0.1 | 0 |  |
| 1035 | LCD12864_ST7920A串行驱动 | v0.0.1 | 0 |  |

## AISeeKer（AISeeKer）— 20 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 737 | WiFi管理模块 | v0.0.1 | 12 | `add_wifi_profile`, `check_internet_connection`, `connect_by_priority`, `connect_to_wifi`, `create_wifi_profile`, `disconnect_wifi`, `get_ip_address`, `get_specific_ip_info` … |
| 759 | 智能博物2024 | v0.0.2 | 0 |  |
| 760 | 扩展板外接设备模块 | v1.6.0 | 17 | `esp32_analog_read`, `esp32_analog_write`, `esp32_bmp280`, `esp32_button`, `esp32_dht11`, `esp32_digital_read`, `esp32_digital_write`, `esp32_ds18b20` … |
| 761 | OpenCV | v0.0.1 | 49 | `cv2_adaptivethreshold`, `cv2_arrowedline`, `cv2_canny`, `cv2_circle`, `cv2_copymakeborder`, `cv2_cvtcolor`, `cv2_destroyallwindows`, `cv2_destroywindow` … |
| 762 | Pygame交互界面 | v0.0.3 | 67 | `blit_surface`, `convert_opencv_bgr_to_pygame_rgb`, `create_font`, `create_sound`, `create_surface`, `display_init`, `display_quit`, `draw_circle` … |
| 763 | 摄像头视觉系统V3 | v3.2.1 | 55 | `vision_add_color_region`, `vision_add_object_recognition_class`, `vision_add_object_recognition_class_with_frame`, `vision_add_object_recognition_class_with_frame_result`, `vision_add_object_recognition_class_with_result`, `vision_algorithm_preset`, `vision_algorithm_toggle`, `vision_camera_close` … |
| 764 | 音频模块 | v1.0.0 | 11 | `audio_list_devices`, `audio_play_bytes`, `audio_play_file`, `audio_player_cleanup`, `audio_player_init`, `audio_record_duration`, `audio_recorder_init`, `audio_save_file` … |
| 765 | 语音AI模块 | v1.1.0 | 7 | `voice_api_init`, `voice_get_token`, `voice_llm_chat`, `voice_recognition`, `voice_translate_english`, `voice_tts_synthesize`, `voice_tts_synthesize_and_play` |
| 766 | OCR文字识别 | v1.0.0 | 6 | `ocr_cleanup`, `ocr_get_success_status`, `ocr_get_text_result`, `ocr_recognize_image_text`, `ocr_recognize_text`, `ocr_recognizer_init` |
| 767 | 离线语音识别模块 | v1.0.0 | 8 | `voice_analyze_quality`, `voice_cleanup`, `voice_enhance_audio`, `voice_initialize_recognizer`, `voice_recognition_demo_init`, `voice_recognize_from_file`, `voice_record_fixed_duration`, `voice_record_manual` |
| 773 | Paho-MQTT | v0.0.1 | 8 | `paho_mqtt_disconnect`, `paho_mqtt_init`, `paho_mqtt_loop`, `paho_mqtt_on_connect`, `paho_mqtt_on_message_topic`, `paho_mqtt_publish`, `paho_mqtt_rec_msg`, `paho_mqtt_subscribe` |
| 778 | try...except...模块 | v1.0.0 | 2 | `get_exception_info`, `try_except_block` |
| 779 | 智能博物2025 | v0.0.5 | 0 |  |
| 781 | ASR-TWO | v0.0.2 | 24 | `asr_two_id1`, `asr_two_id10`, `asr_two_id11`, `asr_two_id2`, `asr_two_id3`, `asr_two_id4`, `asr_two_id5`, `asr_two_id6` … |
| 785 | 语音识别模块 | v0.0.2 | 3 | `asr_has_data`, `asr_init`, `asr_read` |
| 792 | HTTP服务器 | v0.0.1 | 2 | `socket_get_host_ip`, `start_server_in_thread` |
| 793 | 二维码 | v0.0.1 | 3 | `make_qr_pil`, `qr_pil_save`, `qr_pil_to_cv` |
| 794 | OPENCV图片图层合并 | v0.0.1 | 1 | `cv2_paste_auto_center` |
| 845 | 智能博物2026 | v1.3.25 | 0 |  |
| 895 | 视频播放器 | v0.0.1 | 1 | `ffplay_play_video` |

## ASR-EASY（asreasy）— 7 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 782 | DNN类别（ASREASY专用） | v0.0.1 | 1 | `asr_dnn_asreasy` |
| 984 | 有害垃圾列表 | v0.0.1 | 0 |  |
| 985 | 厨余垃圾列表 | v0.0.1 | 0 |  |
| 986 | 可回收垃圾列表 | v0.0.2 | 2 | `2`, `xxx_init` |
| 987 | 其他垃圾列表 | v0.0.1 | 0 |  |
| 991 | CRC16校验 | v0.0.2 | 1 | `crc_16` |
| 1027 | AI 助手截图插件 | v0.1 | 0 |  |

## haodausb（haodausb）— 5 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 5 | DS1302时钟 | v0.0.225 | 5 | `DS1302_init`, `RTC_date`, `RTC_get_time`, `RTC_set_time`, `RTC_time` |
| 6 | DS1307时钟 | v0.0.3 | 5 | `DS1307_init`, `RTC_date`, `RTC_get_time`, `RTC_set_time`, `RTC_time` |
| 7 | TM1629 | v0.0.2 | 2 | `TM1629_init`, `TM1629_read_key` |
| 388 | TM1637 | v0.0.1 | 8 | `digitnums`, `inout_onoff`, `math_number_bit`, `tm1637_begin`, `tm1637_clear`, `tm1637_display_bit`, `tm1637_display_num`, `tm1637_display_time` |
| 917 | 双路电机模块 | v0.0.1 | 1 | `two_motor_rotation` |

## asrpro（asrpro）— 5 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 964 | INA226电流电压功率检测 | v0.0.2 | 4 | `ina226_check`, `ina226_init`, `ina226_read`, `ina226_set_alarm` |
| 965 | P2.5颗粒模块（SY210） | v0.0.4 | 2 | `asrpro_sy210_init`, `asrpro_sy210_shuju` |
| 978 | AHT30温湿度传感器 | v0.0.1 | 2 | `aht30_init`, `aht30_read` |
| 983 | BH1750光照传感器 | v0.3.0 | 3 | `bh1750_check`, `bh1750_init`, `bh1750_read` |
| 1019 | SHT40温湿度传感器 | v1.4.0 | 2 | `sht40_init`, `sht40_read` |

## arduino-haohaodada（arduino-haohaodada）— 4 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 5 | DS1302时钟 | v0.0.225 | 5 | `DS1302_init`, `RTC_date`, `RTC_get_time`, `RTC_set_time`, `RTC_time` |
| 6 | DS1307时钟 | v0.0.3 | 5 | `DS1307_init`, `RTC_date`, `RTC_get_time`, `RTC_set_time`, `RTC_time` |
| 7 | TM1629 | v0.0.2 | 2 | `TM1629_init`, `TM1629_read_key` |
| 369 | PCF8563 | v0.0.1 | 5 | `DS1302_init`, `RTC_date`, `RTC_get_time`, `RTC_set_time`, `RTC_time` |

## lv_python_4g（lv_python_4g）— 2 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 335 | 注释框 | v0.0.4 | 9 | `annotating_code`, `annotating_code_bl`, `annotating_code_ccp`, `annotating_code_hdy01`, `annotating_code_hdy02`, `annotating_code_lsm`, `annotating_code_tyj`, `annotating_code_zx` … |
| 639 | MAX_7219_级联_全能版 | v6.6.6 | 7 | `pins_digital`, `stc_init_7219`, `stc_jilian_yinjiao`, `stc_liang_du`, `stc_qing_chu_shan`, `stc_quankai_quanguan`, `stc_xianshi_shuju` |

## python（python）— 2 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 737 | WiFi管理模块 | v0.0.1 | 12 | `add_wifi_profile`, `check_internet_connection`, `connect_by_priority`, `connect_to_wifi`, `create_wifi_profile`, `disconnect_wifi`, `get_ip_address`, `get_specific_ip_info` … |
| 902 | 加速度模块 | v0.0.1 | 14 | `msa311`, `msa311_all`, `msa311_get_angle`, `msa311_get_angles`, `msa311_on_back`, `msa311_on_forward`, `msa311_on_left`, `msa311_on_none` … |

## HaodaPython（HaodaPython）— 1 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 644 | 物联数据中台 | v0.0.1 | 11 | `mqtt_common_setup`, `mqtt_connect`, `mqtt_disconnect`, `mqtt_last_will`, `mqtt_publish`, `mqtt_rec_from_topic`, `mqtt_receive`, `mqtt_setup` … |

## ePython（ePython）— 1 库

| id | 库名 | 版本 | 块数 | 块 type（前 8 个） |
|---|---|---|---|---|
| 732 | 机器狗 | v0.0.1 | 22 | `dog_actions_dance1`, `dog_actions_dance2`, `dog_actions_greeting`, `dog_actions_resume_standing`, `dog_actions_side_roll`, `dog_close_obstacle_avoidance`, `dog_close_stair_climbing`, `dog_damping_state` … |

