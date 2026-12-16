Blockly.Blocks['stc8_get_weight'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取传感器值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hx710_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取HX710B数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_init_hx710'] = {
    init: function() {
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("HX710模块初始化")
            .appendField("SCK");
        this.appendValueInput("DT")
            .setCheck(null)
            .appendField("OUT");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
