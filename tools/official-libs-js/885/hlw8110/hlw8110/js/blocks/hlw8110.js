Blockly.Blocks['hlw8110'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("我的图块")
            .appendField("获得这个数值绝对值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hlw8110'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("我的图块")
            .appendField("获得这个数值绝对值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
