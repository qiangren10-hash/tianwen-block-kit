Blockly.Blocks['max31865_softspi_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865初始化（软件SPI）");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("SI")
            .setCheck(null)
            .appendField("SI");
        this.appendValueInput("SO")
            .setCheck(null)
            .appendField("SO");
        this.appendValueInput("CLK")
            .setCheck(null)
            .appendField("CLK");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_readfault'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865读故障状态");
        this.setOutput(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_clearfault'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865清除所有故障状态");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_readrtd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865读取RTD值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_setwires'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865设置RTD接线方式")
            .appendField(new Blockly.FieldDropdown([["MAX31865_2WIRE", "MAX31865_2WIRE"], ["MAX31865_3WIRE", "MAX31865_3WIRE"], ["MAX31865_4WIRE", "MAX31865_4WIRE"]]), "wires");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_autoconvert'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865设置自动转换模式")
            .appendField(new Blockly.FieldDropdown([["不使能", "false"], ["使能", "true"]]), "b");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_enable50hz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865过滤掉")
            .appendField(new Blockly.FieldDropdown([["50Hz", "true"], ["60Hz", "false"]]), "b")
            .appendField("及其谐波噪声");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_enablebias'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865使能VBIAS")
            .appendField(new Blockly.FieldDropdown([["使能", "true"], ["不使能", "false"]]), "b");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['max31865_temperature'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865从RTD中读出温度");
        this.appendValueInput("RTDnominal")
            .setCheck("Number")
            .appendField("标称电阻");
        this.appendValueInput("refResistor")
            .setCheck("Number")
            .appendField("匹配参考电阻");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
