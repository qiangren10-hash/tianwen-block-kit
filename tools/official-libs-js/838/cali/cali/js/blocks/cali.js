Blockly.Blocks['chali'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("打开led");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
