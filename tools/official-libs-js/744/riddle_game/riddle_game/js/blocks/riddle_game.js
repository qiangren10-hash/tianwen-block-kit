Blockly.Blocks['riddle_game'] = {
    init: function() {
        this.appendStatementInput("NAME")
            .setCheck("执行类")
            .appendField("游戏互动");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_keyword_detect'] = {
    init: function() {
        this.appendStatementInput("KEYWORD")
            .setCheck("String")
            .appendField("天气");
        this.appendValueInput("THRESHOLD")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['example_value_input'] = {
    init: function() {
        this.appendValueInput("value")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("范例值输入块");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
