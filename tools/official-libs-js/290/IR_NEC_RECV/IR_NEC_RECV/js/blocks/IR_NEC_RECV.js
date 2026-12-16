Blockly.Blocks['ir_recv_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收初始化");
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ir_recv_addr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收用户码");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ir_recv'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收键码");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ir_available'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收到数据？");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ir_recv_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("100us红外接收回调函数");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('100us定时器中调用此函数');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
