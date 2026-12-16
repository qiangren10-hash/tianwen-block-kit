Blockly.Blocks['s_uart_t'] = {
    init: function() {
        this.appendValueInput("t_int8")
            .setCheck("Number")
            .appendField("串口发送数值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('R:P30,T:P31,9600,T2,24MHz');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=374');
    }
};
Blockly.Blocks['s_uart_r'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("串口接收数值");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('R:P30,T:P31,9600,T2,24MHz');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=374');
    }
};
