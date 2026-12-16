Blockly.Blocks['asr_tm1638_board_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendDummyInput()
            .appendField("初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_digitnums'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_math_number_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_inout_onoff'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_display_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendDummyInput()
            .appendField("显示时间");
        this.appendValueInput("h")
            .setCheck("Number")
            .appendField("时");
        this.appendValueInput("m")
            .setCheck("Number")
            .appendField("分");
        this.appendValueInput("s")
            .setCheck("Number")
            .appendField("秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_display_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("显示数字");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_display_bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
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
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendDummyInput()
            .appendField("清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_display_float'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("显示小数");
        this.appendValueInput("precision")
            .setCheck("Number")
            .appendField("精度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_read_key'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendDummyInput()
            .appendField("读取按键");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_write_all_led'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("写入所有LED");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_tm1638_board_set_brightness'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("STB");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("设置亮度(0-7)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['asr_flatbitnums'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
