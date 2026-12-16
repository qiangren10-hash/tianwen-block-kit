Blockly.Blocks['pwm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("集体一天");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("为什么")
            .appendField(new Blockly.FieldNumber(0), "NAME");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
