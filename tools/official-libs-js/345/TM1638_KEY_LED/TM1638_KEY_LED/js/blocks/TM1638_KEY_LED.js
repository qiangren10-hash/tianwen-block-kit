Blockly.Blocks['stc8_tm1638brightness'] = {
    init: function() {
        this.appendValueInput("brightness")
            .setCheck(null)
            .appendField("调整亮度(0~7)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638write_all_led'] = {
    init: function() {
        this.appendValueInput("flag")
            .setCheck(null)
            .appendField("写入所以LED");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638read_key'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取按键");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638display_time'] = {
    init: function() {
        this.appendValueInput("hour")
            .setCheck(null)
            .appendField("数码管显示时间")
            .appendField("时");
        this.appendValueInput("inutem")
            .setCheck(null)
            .appendField("分");
        this.appendValueInput("second")
            .setCheck(null)
            .appendField("秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638display_float'] = {
    init: function() {
        this.appendValueInput("mun")
            .setCheck(null)
            .appendField("显示小数");
        this.appendValueInput("precision")
            .setCheck(null)
            .appendField("精度(0~4)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638display_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("显示数字");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638display_bit'] = {
    init: function() {
        this.appendValueInput("digits")
            .setCheck(null)
            .appendField("数码管第");
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("位显示(0~15)");
        this.appendValueInput("point1")
            .setCheck(null)
            .appendField("小数点(0灭，1亮)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数码管清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638begin'] = {
    init: function() {
        this.appendValueInput("STB")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("STB");
        this.appendValueInput("CLK")
            .setCheck(null)
            .appendField("CLK");
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("DIO");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638_red_key'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck(null);
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1638_mun'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["按键1", "1"], ["按键2", "2"], ["按键3", "3"], ["按键4", "4"], ["按键5", "5"], ["按键6", "6"], ["按键7", "7"], ["按键8", "8"], ["按键9", "9"], ["按键10", "10"], ["按键11", "11"], ["按键12", "12"], ["按键13", "13"], ["按键14", "14"], ["按键15", "15"], ["按键16", "16"], ["按键17", "17"], ["按键18", "18"], ["按键19", "19"], ["按键20", "20"], ["按键21", "21"], ["按键22", "22"], ["按键23", "23"], ["按键24", "24"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
