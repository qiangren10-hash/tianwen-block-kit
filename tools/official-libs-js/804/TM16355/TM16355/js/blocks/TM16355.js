Blockly.Blocks['tm16355_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM16355初始化");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['tm1637_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1637清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['tm1637_displaynum'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("TM1637显示数字");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['tm1637_displaybit'] = {
    init: function() {
        this.appendValueInput("digit")
            .setCheck("Number")
            .appendField("TM1637第");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['digitnums'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['math_number_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['inout_onoff'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['tm1637_displaytime'] = {
    init: function() {
        this.appendValueInput("m")
            .setCheck("Number")
            .appendField("TM1637显示 时");
        this.appendValueInput("s")
            .setCheck("Number")
            .appendField("分");
        this.appendValueInput("point")
            .setCheck("Number")
            .appendField("冒号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
