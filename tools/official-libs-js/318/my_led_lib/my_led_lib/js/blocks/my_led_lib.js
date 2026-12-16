Blockly.Blocks['my_led_off'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("关红灯");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('P01-R');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['my_led_on'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("开红灯");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('P01-R');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
