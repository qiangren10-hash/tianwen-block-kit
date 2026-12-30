Blockly.Blocks['button_value'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("键值赋值")
            .appendField("g_KeyActionFlag");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['button_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键获取")
            .appendField(new Blockly.FieldDropdown([["g_KeyActionFlag", "g_KeyActionFlag"], ["SHORT_KEY", "SHORT_KEY"], ["LONG_KEY", "LONG_KEY"]]), "state");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['button_sacn'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键扫描");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['button_init'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("按键初始化")
            .appendField("引脚");
        this.appendDummyInput()
            .appendField("模式")
            .appendField(new Blockly.FieldDropdown([["模拟输入", "GPIO_Mode_AIN"], ["通用推免输出", "GPIO_Mode_Out_PP"], ["上拉输入", "GPIO_Mode_IPU"], ["下拉输入", "GPIO_Mode_IPD"], ["浮空输入", "GPIO_Mode_IN_FLOATING"], ["通用开漏输出", "GPIO_Mode_Out_OD"], ["复用推免输出", "GPIO_Mode_AF_PP"], ["复用开漏输出", "GPIO_Mode_AF_OD"]]), "MODE");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['button_plus'] = {
    init: function() {
        this.appendValueInput("var")
            .setCheck(null)
            .appendField("++");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
