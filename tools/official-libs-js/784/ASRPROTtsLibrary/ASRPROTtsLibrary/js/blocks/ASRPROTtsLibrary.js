Blockly.Blocks['asrpro_serial'] = {
    init: function() {
        this.appendValueInput("TEXT")
            .setCheck(null)
            .appendField("ASRPRO播放串口");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('读取串口字符串并通过ASRPRO播放');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
