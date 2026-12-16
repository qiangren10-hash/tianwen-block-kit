Blockly.Blocks['ht1621_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621清屏");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621初始化");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("RD")
            .setCheck(null)
            .appendField("RD");
        this.appendValueInput("WR")
            .setCheck(null)
            .appendField("WR");
        this.appendValueInput("DATA")
            .setCheck(null)
            .appendField("DATA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_wr_one_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621写入");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("data")
            .setCheck("Number")
            .appendField("数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
Blockly.Blocks['ht1621_wr_all_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621连续写入");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=290');
    }
};
