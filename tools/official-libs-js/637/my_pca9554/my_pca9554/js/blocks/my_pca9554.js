Blockly.Blocks['pca9554_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCA9554初始化");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("scl")
            .setCheck(null)
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('PCA9554初始化');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pca9554_digitalwrite'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCA9554");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("scl")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("写引脚")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"]]), "pin");
        this.appendDummyInput()
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "value");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('PCA9554设置引脚高低电平');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pca9554_digitalread'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCA9554");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("scl")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("读引脚")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"]]), "pin");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('PCA9554初始化');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pca9554_pinmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCA9554 引脚模式");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("scl")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("0")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "0")
            .appendField("1")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "1")
            .appendField("2")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "2")
            .appendField("3")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "3")
            .appendField("4")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "4")
            .appendField("5")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "5")
            .appendField("6")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "6")
            .appendField("7")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "7");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('打钩设置输入，否则输出。');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
