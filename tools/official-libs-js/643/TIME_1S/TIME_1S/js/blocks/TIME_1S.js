Blockly.Blocks['stc8_time'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("\"定时器\"");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
