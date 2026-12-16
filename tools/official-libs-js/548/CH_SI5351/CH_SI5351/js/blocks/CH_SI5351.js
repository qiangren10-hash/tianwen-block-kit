Blockly.Blocks['ch32_si351_setfre'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SI5351输出频率设置")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("频率（Hz）")
            .appendField(new Blockly.FieldTextInput("1000000"), "hz");
        this.appendDummyInput()
            .appendField("通道")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"]]), "channel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1182&extra=');
    }
};
Blockly.Blocks['ch32_si351_init'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("初始化SI5351")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1182&extra=');
    }
};
