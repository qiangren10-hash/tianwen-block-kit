Blockly.Blocks['hx712_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HX712初始化");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DT")
            .setCheck(null)
            .appendField("DT");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=283');
    }
};
Blockly.Blocks['hx712_read_count'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取HX712传感器数据");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=283');
    }
};
Blockly.Blocks['hx712_get_gross_weight'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HX712获取毛重（传感器值）");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=283');
    }
};
Blockly.Blocks['hx712_get_net_weight'] = {
    init: function() {
        this.appendValueInput("ratio")
            .setCheck(null)
            .appendField("读取HX712净重 比例系数");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=283');
    }
};
