Blockly.Blocks['fram_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("FRAM_init")
            .appendField("CS:")
            .appendField(new Blockly.FieldDropdown([["P3_2", "P3_2"], ["P3_3(D2)", "P3_3"], ["P5_4", "P5_4"], ["P5_5", "P5_5"]]), "_");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
