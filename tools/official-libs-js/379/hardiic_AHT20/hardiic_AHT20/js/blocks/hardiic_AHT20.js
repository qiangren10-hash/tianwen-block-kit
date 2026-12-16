Blockly.Blocks['hard_w'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AHT20读数据(放执行)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['init_h'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("aht20初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['hard_r'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("aht20湿度")
            .appendField(new Blockly.FieldDropdown([["湿度", "cp1"], ["温度", "tp1"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
