Blockly.Blocks['max31865_test'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取温度值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=280');
    }
};
Blockly.Blocks['max31865_type'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX31865初始化");
        this.appendValueInput("clk")
            .setCheck(null)
            .appendField("CLK");
        this.appendValueInput("sdo")
            .setCheck(null)
            .appendField("SDO");
        this.appendValueInput("sdi")
            .setCheck(null)
            .appendField("SDI");
        this.appendValueInput("cs")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("rdy")
            .setCheck(null)
            .appendField("RDY");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=280');
    }
};
