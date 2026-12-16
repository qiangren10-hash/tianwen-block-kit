Blockly.Blocks['wei'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化")
            .appendField(new Blockly.FieldDropdown([["位域&结构体", "struct"], ["共用体", "union"]]), "NAME")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.appendStatementInput("yuju")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shengning_wei'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("buf"), "buf")
            .appendField(new Blockly.FieldDropdown([["位域&结构体", "struct"], ["共用体", "union"]]), "NAME")
            .appendField(new Blockly.FieldTextInput("rt"), "rt");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fuzhi_wei'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("赋值")
            .appendField(new Blockly.FieldTextInput("wei"), "bianliang")
            .appendField("成员")
            .appendField(new Blockly.FieldTextInput("a"), "chengyuan")
            .appendField("第")
            .appendField(new Blockly.FieldTextInput("1"), "wei")
            .appendField("位");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['red_wei'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("位域")
            .appendField(new Blockly.FieldTextInput("a"), "bianliang")
            .appendField("成员")
            .appendField(new Blockly.FieldTextInput("chengyuan"), "chengyuan")
            .appendField("第")
            .appendField(new Blockly.FieldTextInput("1"), "wei")
            .appendField("位");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bit1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("item"), "bianliang")
            .appendField("第")
            .appendField(new Blockly.FieldTextInput("1"), "wei")
            .appendField("位为")
            .appendField(new Blockly.FieldTextInput("uint8_t"), "leixing")
            .appendField("长度")
            .appendField(new Blockly.FieldTextInput("1"), "len")
            .appendField("位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fuzhi_wei1'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("赋值")
            .appendField(new Blockly.FieldTextInput("wei"), "bianliang")
            .appendField("成员")
            .appendField(new Blockly.FieldTextInput("a"), "chengyuan")
            .appendField("为");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['red_wei1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("位域")
            .appendField(new Blockly.FieldTextInput("a"), "bianliang")
            .appendField("成员")
            .appendField(new Blockly.FieldTextInput("chengyuan"), "chengyuan");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bit11'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明变量")
            .appendField(new Blockly.FieldTextInput("item"), "bianliang")
            .appendField("为数据类型")
            .appendField(new Blockly.FieldTextInput("uint8_t"), "leixing");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
