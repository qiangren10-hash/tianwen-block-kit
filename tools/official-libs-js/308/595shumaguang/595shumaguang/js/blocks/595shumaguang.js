Blockly.Blocks['hc595smgint'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595数码管初始化");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("RCK")
            .setCheck(null)
            .appendField("RCK");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_nix_scan_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595数码管扫描回调函数在1ms定时器中断函数里调用");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_nix_display_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595数码管显示整数(-9999999~99999999)");
        this.appendValueInput("num")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_nix_display_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("浮点数");
        this.appendValueInput("precision")
            .setCheck(null)
            .appendField("精度(1,2,3,4)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_time2'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck(null)
            .appendField("HC595数码管显示时间")
            .appendField("时");
        this.appendValueInput("minute")
            .setCheck(null)
            .appendField("分");
        this.appendValueInput("second")
            .setCheck(null)
            .appendField("秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_time1'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck(null)
            .appendField("HC595数码管显示日期")
            .appendField("年");
        this.appendValueInput("minute")
            .setCheck(null)
            .appendField("月");
        this.appendValueInput("second")
            .setCheck(null)
            .appendField("日");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595数码管清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_display_bit'] = {
    init: function() {
        this.appendValueInput("nbit")
            .setCheck(null)
            .appendField("HC595数码管第");
        this.appendValueInput("dat")
            .setCheck(null)
            .appendField("位显示");
        this.appendDummyInput()
            .appendField("小数点(0:关1:开)")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["0", "0"]]), "point");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hc595_clear_bit'] = {
    init: function() {
        this.appendValueInput("nbit")
            .setCheck(null)
            .appendField("清除HC595数码管第");
        this.appendDummyInput()
            .appendField("位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
