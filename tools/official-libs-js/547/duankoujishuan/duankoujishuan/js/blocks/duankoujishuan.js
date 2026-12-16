Blockly.Blocks['jishuan_kuang02'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("端口")
            .appendField("16进制值输出在代码界面");
        this.appendDummyInput()
            .appendField("P x.0")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME0")
            .appendField("电平");
        this.appendDummyInput()
            .appendField("P x.1")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME1")
            .appendField("电平");
        this.appendDummyInput()
            .appendField("P x.2")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME2")
            .appendField("电平");
        this.appendDummyInput()
            .appendField("P x.3")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME3")
            .appendField("电平");
        this.appendDummyInput()
            .appendField("P x.4")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME4")
            .appendField("电平");
        this.appendDummyInput()
            .appendField("P x.5")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME5")
            .appendField("电平");
        this.appendDummyInput()
            .appendField("P x.6")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME6")
            .appendField("电平");
        this.appendDummyInput()
            .appendField("P x.7")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "NAME7")
            .appendField("电平");
        this.setInputsInline(false);
        this.setColour(150);
        this.setTooltip('用于计算端口电平对应的16进制值');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
