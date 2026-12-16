Blockly.Blocks['max7219_time2'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck(null)
            .appendField("显示时间")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
Blockly.Blocks['max7219_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("显示浮点(-999999.9~99999999)");
        this.appendDummyInput()
            .appendField("小数位")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "precision");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
Blockly.Blocks['qingchu'] = {
    init: function() {
        this.appendValueInput("qing")
            .setCheck("Number")
            .appendField("清除第");
        this.appendDummyInput()
            .appendField("位到");
        this.appendValueInput("chu")
            .setCheck("Number")
            .appendField("第");
        this.appendDummyInput()
            .appendField("位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
Blockly.Blocks['smg_display_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("显示整数（-9999999~99999999）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
Blockly.Blocks['liangdu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("亮度")
            .appendField(new Blockly.FieldDropdown([["1", "0x01"], ["2", "0x02"], ["3", "0x03"], ["4", "0x04"], ["5", "0x05"], ["6", "0x06"], ["7", "0x07"], ["8", "0x08"], ["9", "0x09"], ["10", "0x0a"], ["11", "0x0b"], ["12", "0x0c"], ["13", "0x0d"], ["14", "0x0e"], ["15", "0x0f"]]), "liangdu");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
Blockly.Blocks['write_max7219'] = {
    init: function() {
        this.appendValueInput("address")
            .setCheck(null)
            .appendField("第");
        this.appendDummyInput()
            .appendField("个");
        this.appendValueInput("dat")
            .setCheck(null)
            .appendField("显示数字");
        this.appendValueInput("point")
            .setCheck(null)
            .appendField("小数点(0关,1开)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
Blockly.Blocks['init_max7219'] = {
    init: function() {
        this.appendValueInput("CLK")
            .setCheck(null)
            .appendField("MAX7219初始化")
            .appendField("CLK");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("DIN")
            .setCheck(null)
            .appendField("DIN");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
Blockly.Blocks['max7219_time1'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck(null)
            .appendField("显示日期")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=519&extra=');
    }
};
