Blockly.Blocks['ultrasonic_getdistance_2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读超声波传感器在");
        this.appendValueInput("TRIG")
            .setCheck(null)
            .appendField("TRIG");
        this.appendValueInput("ECHO")
            .setCheck(null)
            .appendField("ECHO");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ultrasonic_getdistance'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("读超声波传感器在");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
