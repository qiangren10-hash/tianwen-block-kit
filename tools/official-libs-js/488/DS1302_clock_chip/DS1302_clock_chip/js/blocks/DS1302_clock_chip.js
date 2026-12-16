Blockly.Blocks['read_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302获取")
            .appendField(new Blockly.FieldDropdown([["年", "TIME_RTC.Year"], ["月", "TIME_RTC.Month"], ["日", "TIME_RTC.Day"], ["时", "TIME_RTC.Hour"], ["分", "TIME_RTC.Minute"], ["秒", "TIME_RTC.Second"], ["周", "TIME_RTC.Week"]]), "tim");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ds1302_read_rtc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302读取时间")
            .appendField("轮询函数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ds1302_set_rtc_t'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck("Number")
            .appendField("设置时间");
        this.appendValueInput("min")
            .setCheck("Number")
            .appendField("时");
        this.appendValueInput("sec")
            .setCheck("Number")
            .appendField("分");
        this.appendDummyInput()
            .appendField("秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ds1302_set_rtc'] = {
    init: function() {
        this.appendValueInput("year")
            .setCheck("Number")
            .appendField("设置日期")
            .appendField("20");
        this.appendValueInput("mon")
            .setCheck("Number")
            .appendField("年");
        this.appendValueInput("day")
            .setCheck("Number")
            .appendField("月");
        this.appendValueInput("week")
            .setCheck("Number")
            .appendField("日");
        this.appendDummyInput()
            .appendField("周");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ds1302_init'] = {
    init: function() {
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("DS1302初始化")
            .appendField("SCK");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RST");
        this.appendValueInput("IO")
            .setCheck(null)
            .appendField("IO");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
