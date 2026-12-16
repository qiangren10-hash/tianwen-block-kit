Blockly.Blocks['TM1650_Init'] = Blockly.Blocks['tm1650_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=261');
    }
};
Blockly.Blocks['TM1650_clear'] = Blockly.Blocks['tm1650_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=261');
    }
};
Blockly.Blocks['TM1650_display'] = Blockly.Blocks['tm1650_display'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("TM1650显示")
            .appendField(new Blockly.FieldDropdown([["整数", "Num"], ["小数", "Float"]]), "state");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=261');
    }
};
Blockly.Blocks['TM1650_displayBit'] = Blockly.Blocks['tm1650_displaybit'] = {
    init: function() {
        this.appendValueInput("digit")
            .setCheck("Number")
            .appendField("TM1650第");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=261');
    }
};
Blockly.Blocks['digitnums'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=261');
    }
};
Blockly.Blocks['math_number_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=261');
    }
};
Blockly.Blocks['inout_onoff'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=261');
    }
};
