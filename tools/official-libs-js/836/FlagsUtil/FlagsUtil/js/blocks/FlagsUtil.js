Blockly.Blocks['declare_flag_var'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldVariable("Flags"), "flags")
            .appendField("为最多支持")
            .appendField(new Blockly.FieldDropdown([["8", "8"], ["16", "16"], ["32", "32"], ["64", "64"]]), "bit")
            .appendField("个的状态类型");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('默认为 0');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['declare_flag_var_assignment'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldVariable("Flags"), "flags")
            .appendField("为最多支持")
            .appendField(new Blockly.FieldDropdown([["8", "8"], ["16", "16"], ["32", "32"], ["64", "64"]]), "bit")
            .appendField("个的状态类型并赋值为");
        this.appendValueInput("value")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('状态位数据（十进制）');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_flag_add'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Flags"), "flags")
            .appendField("添加")
            .appendField(new Blockly.FieldVariable("Flag"), "flag")
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['declare_flag_val_assignment'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldVariable("Flag"), "flag")
            .appendField("为状态")
            .appendField(new Blockly.FieldVariable("Flags"), "flags")
            .appendField("的第");
        this.appendValueInput("bit")
            .setCheck("Number");
        this.appendDummyInput()
            .appendField("个状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('状态从 0 开始，最大可支持到 63');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_flag_remove'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Flags"), "flags")
            .appendField("移除")
            .appendField(new Blockly.FieldVariable("Flag"), "flag")
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_flag_has'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Flags"), "flags")
            .appendField("有")
            .appendField(new Blockly.FieldVariable("Flag"), "flag")
            .appendField("状态");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
