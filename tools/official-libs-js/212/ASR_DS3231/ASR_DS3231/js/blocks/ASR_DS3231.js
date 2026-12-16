Blockly.Blocks['ds3231_get_temperature'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231获取温度");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_enable_interrupts_mode1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231使能中断")
            .appendField(new Blockly.FieldDropdown([["每秒钟触发", "DS3231_EVERYSECOND"], ["每分钟触发", "DS3231_EVERYMINUTE"], ["每小时触发", "DS3231_EVERYHOUR"]]), "state");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_time'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck("Number");
        this.appendDummyInput()
            .appendField("时");
        this.appendValueInput("minute")
            .setCheck("Number");
        this.appendDummyInput()
            .appendField("分");
        this.appendValueInput("second")
            .setCheck("Number");
        this.appendDummyInput()
            .appendField("秒");
        this.setInputsInline(true);
        this.setOutput(true, "String");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231读取时间")
            .appendField(new Blockly.FieldDropdown([["年", "year"], ["月", "month"], ["日", "day"], ["周", "weekday"], ["时", "hour"], ["分", "minute"], ["秒", "second"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_set'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("RTC设置    周");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_read_rtc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231读取数据");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_write_rtc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RTC设置时间");
        this.appendValueInput("date")
            .setCheck("String")
            .appendField("日期");
        this.appendValueInput("weekday")
            .setCheck("Number")
            .appendField("周（1~7）");
        this.appendValueInput("time")
            .setCheck("String")
            .appendField("时间");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_hardiic_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231初始化（硬件I2C）");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_date'] = {
    init: function() {
        this.appendValueInput("year")
            .setCheck("Number");
        this.appendDummyInput()
            .appendField("年");
        this.appendValueInput("month")
            .setCheck("Number");
        this.appendDummyInput()
            .appendField("月");
        this.appendValueInput("day")
            .setCheck("Number");
        this.appendDummyInput()
            .appendField("日");
        this.setInputsInline(true);
        this.setOutput(true, "String");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_enable_interrupts_mode2'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck("Number")
            .appendField("DS3231使能中断 时");
        this.appendValueInput("minute")
            .setCheck("Number")
            .appendField("分");
        this.appendValueInput("second")
            .setCheck("Number")
            .appendField("秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_disable_interrupts'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231禁止中断");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_clear_interrupt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231清中断");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_convert_temperature'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231开启温度转换");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
Blockly.Blocks['ds3231_softiic_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS3231初始化（软件I2C）");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1202&page=1&extra=#pid3206');
    }
};
