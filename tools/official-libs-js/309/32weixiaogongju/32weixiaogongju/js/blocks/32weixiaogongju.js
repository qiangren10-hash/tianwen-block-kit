Blockly.Blocks['hqzijia'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "NAME");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "i");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ch32_swd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("关闭CH32_SWD功能(放在初始化)启用PA14,PA13");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ch32_wfi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("CH32休眠");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wei32_quwei'] = {
    init: function() {
        this.appendValueInput("SHU")
            .setCheck(null)
            .appendField("取");
        this.appendValueInput("WEI")
            .setCheck(null)
            .appendField("的第");
        this.appendDummyInput()
            .appendField("位");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wei32_digitalread'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读端口")
            .appendField(new Blockly.FieldTextInput("SDA"), "NAME");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wei32_digitalwrite'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("写端口")
            .appendField(new Blockly.FieldTextInput("SDA"), "NAME")
            .appendField("  =  ");
        this.appendValueInput("num")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("电平(1高0低)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ch573_pinmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("CH573定义")
            .appendField(new Blockly.FieldTextInput("SDA"), "NAME")
            .appendField("到引脚");
        this.appendValueInput("PIN")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("设置引脚模式")
            .appendField(new Blockly.FieldDropdown([["浮空输入", "GPIO_ModeIN_Floating"], ["下拉输入", "GPIO_ModeIN_PD"], ["上拉输入", "GPIO_ModeIN_PU"], ["推挽输出5ma", "GPIO_ModeOut_PP_5mA"], ["推挽输出20ma", "GPIO_ModeOut_PP_20mA"]]), "GPIO_Mode_Out_PP");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wei32_pinmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("CH32,TWEN32定义")
            .appendField(new Blockly.FieldTextInput("SDA"), "NAME")
            .appendField("到引脚");
        this.appendValueInput("PIN")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("设置引脚模式")
            .appendField(new Blockly.FieldDropdown([["模拟输入", " GPIO_Mode_AIN"], ["浮空输入", " GPIO_Mode_IN_FLOATING"], ["下拉输入", " GPIO_Mode_IPD"], ["上拉输入", " GPIO_Mode_IPU"], ["通用推挽输出", " GPIO_Mode_Out_PP"], ["通用开漏输出", " GPIO_Mode_Out_DD"], ["复用推挽输出", " GPIO_Mode_AF_PP"], ["复用开漏输出", " GPIO_Mode_AF_OD"]]), "GPIO_Mode_Out_PP");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_pinmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ASR定义")
            .appendField(new Blockly.FieldTextInput("SDA"), "NAME")
            .appendField("到引脚");
        this.appendValueInput("PIN")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("设置引脚模式")
            .appendField(new Blockly.FieldDropdown([["输入", "input"], ["输出", "output"]]), "GPIO_Mode_Out_PP");
        this.appendDummyInput()
            .appendField("复用功能为")
            .appendField(new Blockly.FieldDropdown([["FIRST_FUNCTION", "FIRST_FUNCTION"], ["SECOND_FUNCTION", "SECOND_FUNCTION"], ["THIRD_FUNCTION", "THIRD_FUNCTION"], ["FORTH_FUNCTION", "FORTH_FUNCTION"]]), "setPinFun");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zijia'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "NAME");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "i");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qhzj'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "i");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zj'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "i");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("+=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
