Blockly.Blocks['tm1638_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638初始化");
        this.appendValueInput("stb")
            .setCheck(null)
            .appendField("STB");
        this.appendValueInput("scl")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/');
    }
};
Blockly.Blocks['tm1638_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/');
    }
};
Blockly.Blocks['tm1638_displaynum'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638显示整数");
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/');
    }
};
Blockly.Blocks['tm1638_read_key'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638读取键值");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/');
    }
};
Blockly.Blocks['tm1638_displayfloat'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638显示浮点数");
        this.appendValueInput("ARG1")
            .setCheck(null)
            .appendField("浮点数");
        this.appendValueInput("ARG2")
            .setCheck("Number")
            .appendField("精度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/');
    }
};
Blockly.Blocks['tm1638_displaynumatbit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TM1638指定位显示");
        this.appendValueInput("ARG1")
            .setCheck("Number")
            .appendField("位");
        this.appendValueInput("ARG2")
            .setCheck("Number")
            .appendField("字符(0-15)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/');
    }
};
