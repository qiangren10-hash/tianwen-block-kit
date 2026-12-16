Blockly.Blocks['stc_fifo_store_char'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("UART_BUF"), "buf")
            .appendField("FIFO写入一个数据");
        this.appendValueInput("data")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_fifo_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化FIFO")
            .appendField(new Blockly.FieldTextInput("UART"), "NAME")
            .appendField("最大缓存")
            .appendField(new Blockly.FieldTextInput("512"), "mun")
            .appendField("个");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_fifo_store_all_char'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("UART_BUF"), "buf")
            .appendField("FIFO写入数组")
            .appendField(new Blockly.FieldTextInput("BUF"), "data");
        this.appendValueInput("len")
            .setCheck(null)
            .appendField("长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_fifo_available'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询")
            .appendField(new Blockly.FieldTextInput("UART_BUF"), "buf")
            .appendField("FIFO未读数据量");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_fifo_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读出")
            .appendField(new Blockly.FieldTextInput("UART_BUF"), "buf")
            .appendField("FIFO一个数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_fifo_read_all_buf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读出")
            .appendField(new Blockly.FieldTextInput("UART_BUF"), "buf")
            .appendField("FIFO数据到数组")
            .appendField(new Blockly.FieldTextInput("BUF"), "data");
        this.appendValueInput("len")
            .setCheck(null)
            .appendField("长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
