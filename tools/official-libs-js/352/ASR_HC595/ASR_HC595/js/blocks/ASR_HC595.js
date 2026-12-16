Blockly.Blocks['asr_hc595_init'] = {
    init: function() {
        this.appendValueInput("SI_PIN")
            .setCheck(null)
            .appendField("HC595初始化  引脚SI");
        this.appendValueInput("RCK_PIN")
            .setCheck(null)
            .appendField("RCK");
        this.appendValueInput("SCK_PIN")
            .setCheck(null)
            .appendField("SCK");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
Blockly.Blocks['asr_hc595_send'] = {
    init: function() {
        this.appendValueInput("SI_PIN")
            .setCheck(null)
            .appendField("HC595  引脚SI");
        this.appendValueInput("RCK_PIN")
            .setCheck(null)
            .appendField("RCK");
        this.appendValueInput("SCK_PIN")
            .setCheck(null)
            .appendField("SCK");
        this.appendDummyInput()
            .appendField("发送数组")
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.appendValueInput("LEN")
            .setCheck("Number")
            .appendField(" 长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=627');
    }
};
