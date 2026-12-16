Blockly.Blocks['return_0'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("return返回");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['goto_pro'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("goto");
        this.appendValueInput("NAME")
            .setCheck("String")
            .appendField("转向标签");
        this.appendDummyInput()
            .appendField("执行");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['break'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("break中断当前循环");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['return_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("return返回");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("参数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['goto_mark'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("goto目标标签");
        this.appendValueInput("NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
