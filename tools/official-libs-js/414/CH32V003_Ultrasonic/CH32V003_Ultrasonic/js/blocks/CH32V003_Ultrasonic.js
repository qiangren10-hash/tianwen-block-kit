Blockly.Blocks['ultrasonic2'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("读三线超声波传感器在");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1193');
    }
};
Blockly.Blocks['ultrasonic1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读四线超声波传感器");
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1193');
    }
};
