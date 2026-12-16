Blockly.Blocks['define_name2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("宏定义")
            .appendField(new Blockly.FieldTextInput("宏名"), "NAME")
            .appendField(new Blockly.FieldTextInput("字符串"), "CHAR");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['define_char'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("宏名（可修改）"), "CHAR");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['define_name'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("define")
            .appendField(new Blockly.FieldTextInput("宏名（可修改）"), "NAME");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("字符串（可修改）"), "CHAR");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
