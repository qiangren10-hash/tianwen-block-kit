Blockly.Blocks['buzzer_tick'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("蜂鸣器 中断1MS调用");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("引脚");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["高电平关闭", "BUZZER_ACTIVE_LEVEL_LOW"], ["低电平关闭", "BUZZER_ACTIVE_LEVEL_H"]]), "OFF");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['buzzer_beep'] = {
    init: function() {
        this.appendValueInput("PL")
            .setCheck(null)
            .appendField("蜂鸣器 频率");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("Hz 响");
        this.appendDummyInput()
            .appendField("MS");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
