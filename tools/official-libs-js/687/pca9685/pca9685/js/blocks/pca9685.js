Blockly.Blocks['pca9685'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCA9685");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
