Blockly.Blocks['max6675_read_temp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX6675读取温度");
        this.setOutput(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=353');
    }
};
Blockly.Blocks['max6675_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX6675初始化");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("SO")
            .setCheck(null)
            .appendField("SO");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=353');
    }
};
