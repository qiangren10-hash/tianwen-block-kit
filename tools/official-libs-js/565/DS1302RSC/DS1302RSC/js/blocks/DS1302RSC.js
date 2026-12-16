Blockly.Blocks['ds1302_time'] = {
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
        this.setTooltip('仅配合「DS1302设置日期时间」使用；直接接显示/打印类积木只会得到 "8:0:0" 这类拼起来的字符串');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
Blockly.Blocks['ds1302_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302从缓存读取时间")
            .appendField(new Blockly.FieldDropdown([["年", "year"], ["月", "month"], ["日", "day"], ["周", "weekday"], ["时", "hour"], ["分", "minute"], ["秒", "second"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('读取前先用「DS1302读取数据到缓存数组」更新缓存，否则这里拿到的是上一次的旧值');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
Blockly.Blocks['ds1302_read_rtc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302读取数据到缓存数组");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
Blockly.Blocks['ds1302_dwrite_rtc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302设置")
            .appendField(new Blockly.FieldDropdown([["年", "year"], ["月", "month"], ["日", "day"], ["时", "hour"], ["分", "minute"], ["秒", "second"]]), "NAME")
            .appendField("为");
        this.appendValueInput("zhi")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
Blockly.Blocks['ds1302_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("IO")
            .setCheck(null)
            .appendField("IO");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RST");
        this.appendDummyInput()
            .appendField("时序延时")
            .appendField(new Blockly.FieldNumber(1, 1, 10), "shi")
            .appendField("微秒（默认1，请谨慎调整）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
Blockly.Blocks['ds1302_date'] = {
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
        this.setTooltip('仅配合「DS1302设置日期时间」使用；直接接显示/打印类积木只会得到 "2021/1/1" 这类拼起来的字符串');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
Blockly.Blocks['ds1302_charger'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302设置");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["涓流充电关", "0x00"], ["涓流充电0.4ma", "0xab"], ["涓流充电0.5ma", "0xa7"], ["涓流充电0.9ma", "0xaa"], ["涓流充电1ma", "0xa6"], ["涓流充电1.8ma", "0xa9"], ["涓流充电2.2ma", "0xa5"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
Blockly.Blocks['ds1302_write_rtc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DS1302设置");
        this.appendValueInput("date")
            .setCheck(null)
            .appendField("日期");
        this.appendValueInput("time")
            .setCheck(null)
            .appendField("时间");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=483&extra=');
    }
};
