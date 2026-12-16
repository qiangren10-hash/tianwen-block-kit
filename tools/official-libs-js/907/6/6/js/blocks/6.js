Blockly.Blocks['xxx_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("xxx_初始化或输出");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
