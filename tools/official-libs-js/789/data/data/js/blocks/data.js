Blockly.Blocks['uart_data1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("创建数据处理结构")
            .appendField(new Blockly.FieldVariable("uart"), "uart");
        this.appendStatementInput("data")
            .setCheck(null);
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uart_data2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldVariable("temperature"), "uart")
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8"], ["无符号16位整数", "uint16"], ["无符号32位整数", "uint32"], ["8位整数", "int8"], ["16位整数", "int16"], ["32位整数", "int32"], ["浮点数", "float"]]), "uint");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uart_data3'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("赋值")
            .appendField(new Blockly.FieldVariable("temperature"), "uart")
            .appendField("的")
            .appendField(new Blockly.FieldVariable("FH"), "data")
            .appendField("值为");
        this.appendValueInput("mun")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uart_data4'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取")
            .appendField(new Blockly.FieldVariable("temperature"), "uart")
            .appendField("的")
            .appendField(new Blockly.FieldVariable("FH"), "data")
            .appendField("值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uart_data5'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("赋值")
            .appendField(new Blockly.FieldVariable("temperature"), "uart")
            .appendField("结构第");
        this.appendValueInput("mun")
            .setCheck(null);
        this.appendValueInput("mun1")
            .setCheck(null)
            .appendField("个元素为(uint8)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uart_data6'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取")
            .appendField(new Blockly.FieldVariable("temperature"), "uart")
            .appendField("结构第");
        this.appendValueInput("mun")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("个元素(uint8)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uart_data7'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取")
            .appendField(new Blockly.FieldVariable("temperature"), "uart")
            .appendField("长度");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
