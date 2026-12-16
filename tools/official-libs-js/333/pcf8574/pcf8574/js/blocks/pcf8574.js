Blockly.Blocks['erp_pcf8574_start'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("初始化PCF8574")
            .appendField(new Blockly.FieldTextInput("expander"), "NAME")
            .appendField("地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(285);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['erp_pcf8574_mode2'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck("Number")
            .appendField(new Blockly.FieldTextInput("expander"), "NAME2")
            .appendField("管脚");
        this.appendDummyInput()
            .appendField("设为")
            .appendField(new Blockly.FieldDropdown([["输出", "OUTPUT"], ["输入", "INPUT"], ["上拉输入", "INPUT_PULLUP"]]), "NAME")
            .appendField("模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(285);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['erp_pcf8574_out'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck("Number")
            .appendField("pcf8574")
            .appendField(new Blockly.FieldTextInput("expander"), "NAME2")
            .appendField("数字输出管脚");
        this.appendValueInput("d")
            .setCheck("Boolean")
            .appendField("设为(电平)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(285);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['erp_pcf8574_in'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck("Number")
            .appendField("pcf8574")
            .appendField(new Blockly.FieldTextInput("expander"), "NAME2")
            .appendField("数字输入管脚");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(285);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['erp_pcf8574_toggle'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck("Number")
            .appendField("pcf8574")
            .appendField(new Blockly.FieldTextInput("expander"), "NAME2")
            .appendField("翻转管脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(285);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
