Blockly.Blocks['ntcxx_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NTC模块初始化")
            .appendField("引脚")
            .appendField(new Blockly.FieldDropdown([["ADC_PA1", "ADC_PA1"], ["ADC_PA2", "ADC_PA2"], ["ADC_PC4", "ADC_PC4"], ["ADC_PD2", "ADC_PD2"], ["ADC_PD3", "ADC_PD3"], ["ADC_PD4", "ADC_PD4"], ["ADC_PD5", "ADC_PD5"], ["ADC_PD6", "ADC_PD6"]]), "ntc_pin");
        this.appendValueInput("res")
            .setCheck("Number")
            .appendField("参考电阻");
        this.appendDummyInput()
            .appendField("标称电阻")
            .appendField(new Blockly.FieldDropdown([["10000", "10000"], ["100000", "100000"]]), "res_defult");
        this.appendValueInput("b")
            .setCheck("Number")
            .appendField("热敏电阻B值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['readtemper'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取温度值*C");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['readkelvin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取开尔文值*K");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['readfahrenheit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取华氏度*F");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
