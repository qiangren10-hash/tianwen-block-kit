Blockly.Blocks['hc_sr501'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("人体识别传感器初始化");
        this.appendValueInput("input")
            .setCheck(null)
            .appendField("input");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hc'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['_501'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("人体识别传感器");
        this.appendValueInput("ARG1")
            .setCheck(null)
            .appendField("input");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
