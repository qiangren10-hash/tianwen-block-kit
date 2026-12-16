Blockly.Blocks['ht1621_lcd_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621液晶显示屏初始化");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("WR")
            .setCheck(null)
            .appendField("WR");
        this.appendValueInput("DATA")
            .setCheck(null)
            .appendField("DATA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_lcd_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621液晶显示屏清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_lcd_display_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("HT1621液晶显示屏显示整数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_lcd_display_bit'] = {
    init: function() {
        this.appendValueInput("digit")
            .setCheck("Number")
            .appendField("HT1621液晶显示屏第");
        this.appendValueInput("bit")
            .setCheck("Number")
            .appendField("位显示");
        this.appendValueInput("dot")
            .setCheck("Number")
            .appendField("小数点");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['digitnums'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["1", "0"], ["2", "1"], ["3", "2"], ["4", "3"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['math_number_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["A", "10"], ["b", "11"], ["c", "12"], ["d", "13"], ["E", "14"], ["F", "15"], ["-", "16"], ["NONE", "17"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['inout_onoff'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_lcd_clear_bit'] = {
    init: function() {
        this.appendValueInput("nbit")
            .setCheck("Number")
            .appendField("HT1621液晶显示屏第");
        this.appendDummyInput()
            .appendField("位清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_lcd_display_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("HT1621液晶显示屏显示浮点数");
        this.appendValueInput("precision")
            .setCheck(null)
            .appendField("精度（1~4）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_lcd_display_time'] = {
    init: function() {
        this.appendValueInput("t1")
            .setCheck(null)
            .appendField("HT1621液晶显示屏显示时间")
            .appendField("时");
        this.appendValueInput("t2")
            .setCheck(null)
            .appendField("分");
        this.appendValueInput("point")
            .setCheck(null)
            .appendField("冒号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
