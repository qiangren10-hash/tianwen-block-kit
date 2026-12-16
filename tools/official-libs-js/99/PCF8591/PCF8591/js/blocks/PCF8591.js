Blockly.Blocks['pcf8591_analog_write'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8591写入");
        this.appendValueInput("data")
            .setCheck("Number")
            .appendField("DA值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=278');
    }
};
Blockly.Blocks['pcf8591_analog_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8591读取AD值");
        this.appendValueInput("channel")
            .setCheck("Number")
            .appendField("通道");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=278');
    }
};
Blockly.Blocks['pcf8591_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8591初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=278');
    }
};
