# 官方扩展库块速查

> PCF8563 时钟 + Button 按键，来源 knowledge-base/sources-extension/

| 块 | 参数/字段 | 说明 |
|---|---|---|
| `button_init` | 按键初始化 引脚 模式；值输入:PIN |  `extension-Button.js` | |
| `button_plus` | ++；值输入:var |  `extension-Button.js` | |
| `button_read` | 按键获取 |  `extension-Button.js` | |
| `button_sacn` | 按键扫描 |  `extension-Button.js` | |
| `button_value` | 键值赋值 g_KeyActionFlag；值输入:PIN |  `extension-Button.js` | |
| `pcf8563_begin` | PCF8563初始化 SDA SCL；值输入:SDA,SCL |  `extension-PCF8563.js` | |
| `pcf8563_clear_alarm` | PCF8563清除闹钟标志 |  `extension-PCF8563.js` | |
| `pcf8563_clear_timer` | PCF8563清除倒计数标志 |  `extension-PCF8563.js` | |
| `pcf8563_date` | 年 月 日 周；值输入:year,month,day,weekday |  `extension-PCF8563.js` | |
| `pcf8563_get_alarm_flag` | 闹钟标志位 pcf8563.alarmActive() |  `extension-PCF8563.js` | |
| `pcf8563_get_alarm` | PCF8563获取闹钟 |  `extension-PCF8563.js` | |
| `pcf8563_get_date_time` | PCF8563读取数据 |  `extension-PCF8563.js` | |
| `pcf8563_read` | PCF8563获取 |  `extension-PCF8563.js` | |
| `pcf8563_set_alarm` | PCF8563设置闹钟       分 时 日 周；值输入:min,hour,day,weekday |  `extension-PCF8563.js` | |
| `pcf8563_set_date_time` | RTC设置时间 日期 时间；值输入:date,time |  `extension-PCF8563.js` | |
| `pcf8563_set_square_wave` | PCF8563设置方波引脚输出 频率 |  `extension-PCF8563.js` | |
| `pcf8563_set_time` | RTC设置时间 时间；值输入:time |  `extension-PCF8563.js` | |
| `pcf8563_set_timer` | PCF8563倒计时     倒计数数值     频率     模式；值输入:value |  `extension-PCF8563.js` | |
| `pcf8563_time` | 时 分 秒；值输入:hour,minute,second |  `extension-PCF8563.js` | |
