Blockly.Blocks['bluekey_init'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("按键初始化")
            .appendField("引脚");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("时间");
        this.appendDummyInput()
            .appendField("ms ")
            .appendField("按下电平状态")
            .appendField(new Blockly.FieldDropdown([["低", "0"], ["高", "1"]]), "STATUS");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['bluekey_scan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键扫描");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['bluekey_count'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键计时");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['bluekey_type'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取按键类型");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['bluekey_type_def'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键类型")
            .appendField(new Blockly.FieldDropdown([["无", "BLUE_KEY_NO_PRESSED"], ["短按", "BLUE_KEY_SHORT_PRESSED"], ["长按", "BLUE_KEY_LONG_PRESSED"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['bluekey_type_set'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置按键");
        this.appendValueInput("ARG1")
            .setCheck(null)
            .appendField("类型为");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
