Blockly.Blocks['liquidcrysta_clear_ch'] = {
    init: function() {
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("1602液晶屏清除")
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendDummyInput();
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_init_ch'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏初始化");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendDummyInput()
            .appendField("DATA")
            .appendField(new Blockly.FieldDropdown([["GPIOC", "GPIOC"]]), "DATA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_char_ch'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Number")
            .appendField("1602液晶屏显示字符");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_string_ch'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("1602液晶屏显示字符串");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_num_ch'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("1602液晶屏显示数字");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_float_ch'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("1602液晶屏显示小数");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendDummyInput()
            .appendField("精度")
            .appendField(new Blockly.FieldDropdown([["保留一位", "1"], ["保留二位", "2"], ["保留三位", "3"], ["保留四位", "4"]]), "precision");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
