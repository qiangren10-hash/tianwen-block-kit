Blockly.Blocks['servo_write'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("设置舵机");
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("角度为（0~180°）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=625');
    }
};
