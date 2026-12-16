Blockly.Blocks['ml8511_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("紫外线传感器");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("PORT");
        this.appendValueInput("en")
            .setCheck(null)
            .appendField("EN");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
