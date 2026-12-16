Blockly.Blocks['read'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck("String")
            .appendField("pin:");
        this.setInputsInline(false);
        this.setOutput(true, "Boolean");
        this.setColour(230);
        this.setTooltip('read');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['write'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck("String")
            .appendField("pin:");
        this.appendValueInput("val")
            .setCheck("Boolean")
            .appendField("val:");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('write');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
