Blockly.Blocks['pcf8563_get_alarm_flag'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("闹钟标志位")
            .appendField("pcf8563.alarmActive()");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_set_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RTC设置时间");
        this.appendValueInput("time")
            .setCheck("String")
            .appendField("时间");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_time'] = {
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
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8563获取")
            .appendField(new Blockly.FieldDropdown([["年", "Year"], ["月", "Month"], ["日", "Day"], ["周", "Weekday"], ["时", "Hour"], ["分", "Minute"], ["秒", "Second"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_get_date_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8563读取数据");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_set_date_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RTC设置时间");
        this.appendValueInput("date")
            .setCheck("String")
            .appendField("日期");
        this.appendValueInput("time")
            .setCheck("String")
            .appendField("时间");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8563初始化");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_date'] = {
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
        this.appendValueInput("weekday")
            .setCheck("Number")
            .appendField("日");
        this.appendDummyInput()
            .appendField("周");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_set_alarm'] = {
    init: function() {
        this.appendValueInput("min")
            .setCheck("Number")
            .appendField("PCF8563设置闹钟       分");
        this.appendValueInput("hour")
            .setCheck("Number")
            .appendField("时");
        this.appendValueInput("day")
            .setCheck("Number")
            .appendField("日");
        this.appendValueInput("weekday")
            .setCheck("Number")
            .appendField("周");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_clear_alarm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8563清除闹钟标志");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_set_timer'] = {
    init: function() {
        this.appendValueInput("value")
            .setCheck("Number")
            .appendField("PCF8563倒计时     倒计数数值");
        this.appendDummyInput()
            .appendField("    频率")
            .appendField(new Blockly.FieldDropdown([["4096Hz", "PCF8563_TMR_4096HZ"], ["64Hz", "PCF8563_TMR_64Hz"], ["1Hz", "PCF8563_TMR_1Hz"], ["1/60Hz", "PCF8563_TMR_1MIN"]]), "frequency");
        this.appendDummyInput()
            .appendField("    模式")
            .appendField(new Blockly.FieldDropdown([["倒计数结束标志位有效时INT有效", "0"], ["INT脉冲有效", "1"]]), "is_pulsed");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_clear_timer'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8563清除倒计数标志");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_set_square_wave'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8563设置方波引脚输出")
            .appendField("频率")
            .appendField(new Blockly.FieldDropdown([["32KHz", "PCF8563_SQW_32KHZ"], ["1024Hz", "PCF8563_SQW_1024HZ"], ["32Hz", "PCF8563_SQW_32HZ"], ["1Hz", "PCF8563_SQW_1HZ"], ["无输出", "PCF8563_SQW_DISABLE"]]), "fre");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pcf8563_get_alarm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8563获取闹钟")
            .appendField(new Blockly.FieldDropdown([["时", "Hour"], ["分", "Minute"], ["秒", "Second"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
