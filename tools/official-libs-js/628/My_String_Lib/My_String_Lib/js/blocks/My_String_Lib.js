Blockly.Blocks['define_char_point'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定义字符串指针变量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['xxx1_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("xxx1_初始化或输出");
        this.appendValueInput("ARG1")
            .setCheck(null)
            .appendField("参数1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['define_char_point'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("输入字符指针变量名")
            .appendField(new Blockly.FieldTextInput("text"), "TEXT");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('定义字符型指针');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
