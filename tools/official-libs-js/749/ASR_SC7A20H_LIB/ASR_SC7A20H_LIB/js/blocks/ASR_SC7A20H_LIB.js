Blockly.Blocks['get_z'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读Z轴的值");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['get_y'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读Y轴的值");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['get_x'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读X轴的值");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sc7a20h_readxyz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读SC7A20H    XYZ值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sc7a20h_id'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取传感器ID");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sc7a20h_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SC7A20H初始化");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("scl")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("ADDR");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
