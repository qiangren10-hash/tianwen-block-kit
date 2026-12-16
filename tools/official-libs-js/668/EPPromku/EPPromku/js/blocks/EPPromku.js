Blockly.Blocks['eprq'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EP清除扇区0x0000");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['eprdu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EP读取内容地址addr返回值dat");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['eprxie'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EP写入内容地址addr 值dat");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
