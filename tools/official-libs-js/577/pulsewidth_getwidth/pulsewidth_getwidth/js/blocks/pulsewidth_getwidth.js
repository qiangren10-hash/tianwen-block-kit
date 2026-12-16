Blockly.Blocks['pulsewidth_getwidth_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读PWM脉宽在");
        this.appendValueInput("FRQ")
            .setCheck(null)
            .appendField("频率");
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("引脚");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['pulsewidth_getwidth'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读PWM脉宽在");
        this.appendValueInput("FRQ")
            .setCheck(null)
            .appendField("频率");
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("引脚");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
