Blockly.Blocks['max7219_pins'] = {
    init: function() {
        this.appendValueInput("DIN")
            .setCheck(null)
            .appendField("设置点阵屏引脚")
            .appendField("DIN");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("CLK")
            .setCheck(null)
            .appendField("CLK");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_check'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示对号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_exclaim'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示感叹号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_number'] = {
    init: function() {
        this.appendValueInput("__")
            .setCheck("Number")
            .appendField("显示数字");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_smile'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示笑脸");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX7219点阵屏初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_heart'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示爱心");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_sad'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示哭脸");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_arrow'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示箭头");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max7219_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("点阵屏清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
