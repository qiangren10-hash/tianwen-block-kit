Blockly.Blocks['shtc3_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取SHTC3模块温湿度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shtc3_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SHTC3模块初始化");
        this.appendValueInput("shtc3scl")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("shtc3sda")
            .setCheck(null)
            .appendField("SDA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
