Blockly.Blocks['tim_zhuce'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("注册软件定时器(放在100微秒定时器中断)")
            .appendField(new Blockly.FieldTextInput("A1"), "A1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=915&fromuid=41362');
    }
};
Blockly.Blocks['tim_run'] = {
    init: function() {
        this.appendValueInput("me")
            .setCheck(null)
            .appendField("软件定时器")
            .appendField(new Blockly.FieldTextInput("A1"), "A1")
            .appendField("时间");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["毫秒", "10"], ["秒", "10000"]]), "tim");
        this.appendStatementInput("NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=915&fromuid=41362');
    }
};
Blockly.Blocks['tim_offon'] = {
    init: function() {
        this.appendValueInput("me")
            .setCheck(null)
            .appendField("软件定时器开关")
            .appendField(new Blockly.FieldTextInput("A1"), "A1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=915&fromuid=41362');
    }
};
Blockly.Blocks['tim_bool'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["开启", "1"], ["关闭", "0"]]), "bool");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=915&fromuid=41362');
    }
};
