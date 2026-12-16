Blockly.Blocks['setbrightness'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("TM1637")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("level")
            .setCheck(null)
            .appendField("调整亮度（0~7）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['tm1637_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1637");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("初始化");
        this.appendValueInput("brightness")
            .setCheck("Number")
            .appendField("亮度（0~7）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['digitnums'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['math_number_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['inout_onoff'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['tm1637_display_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1637");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("显示时间");
        this.appendValueInput("m")
            .setCheck("Number")
            .appendField("分");
        this.appendValueInput("s")
            .setCheck("Number")
            .appendField("秒");
        this.appendValueInput("point")
            .setCheck("Number")
            .appendField("时钟点");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['tm1637_display_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1637");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("显示数字");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['tm1637_display_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1637");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("bit")
            .setCheck("Number")
            .appendField("第");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("位显示");
        this.appendValueInput("point")
            .setCheck("Number")
            .appendField("小数点");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['tm1637_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1637");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
