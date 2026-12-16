Blockly.Blocks['hc595int'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("595初始化")
            .appendField("14引脚");
        this.appendValueInput("RCK")
            .setCheck(null)
            .appendField("12引脚");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("11引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hckai'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("开输出");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hc5fs'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("发送初始化dat");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hckguan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("关输出");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
