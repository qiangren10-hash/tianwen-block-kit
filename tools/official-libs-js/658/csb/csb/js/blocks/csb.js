Blockly.Blocks['csb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("超声波");
        this.appendValueInput("PIN")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("距离");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
