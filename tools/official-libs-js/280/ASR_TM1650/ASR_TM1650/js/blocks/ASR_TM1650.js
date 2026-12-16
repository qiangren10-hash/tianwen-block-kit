Blockly.Blocks['asr_tm1650_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650");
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['digitnums'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['math_number_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['inout_onoff'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['asr_tm1650_display_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("显示时间");
        this.appendValueInput("h")
            .setCheck("Number")
            .appendField("时");
        this.appendValueInput("m")
            .setCheck("Number")
            .appendField("分");
        this.appendValueInput("point")
            .setCheck("Number")
            .appendField("时钟点");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['asr_tm1650_display_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("显示数字")
            .appendField(new Blockly.FieldDropdown([["整数", "num"], ["小数", "float"]]), "state");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['asr_tm1650_display_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650");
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['asr_tm1650_clear_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("bit")
            .setCheck("Number")
            .appendField("清除位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
Blockly.Blocks['asr_tm1650_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1650初始化");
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1051&fromuid=96655');
    }
};
