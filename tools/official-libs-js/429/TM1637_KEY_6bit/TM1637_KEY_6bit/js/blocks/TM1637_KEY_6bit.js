Blockly.Blocks['tm1637key_6bit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("tm1637_6bit读取按键");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('本模块不能单独使用，和共享库TM1637的6位显示库配合使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
