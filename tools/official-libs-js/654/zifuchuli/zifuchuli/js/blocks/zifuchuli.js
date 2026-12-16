Blockly.Blocks['c51_size'] = {
    init: function() {
        this.appendValueInput("buf");
        this.appendDummyInput()
            .appendField("获取长度");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['c51_buffercmp'] = {
    init: function() {
        this.appendValueInput("buf");
        this.appendValueInput("buf1")
            .appendField("等于");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['c51_sub_sting'] = {
    init: function() {
        this.appendValueInput("buf")
            .appendField("从字符串中");
        this.appendValueInput("kaishi")
            .appendField("截取第");
        this.appendValueInput("jieshu")
            .appendField("到第");
        this.appendValueInput("huanchun")
            .appendField("字符")
            .appendField("存到数组");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['c51_sting'] = {
    init: function() {
        this.appendValueInput("buf")
            .appendField("从字符串");
        this.appendValueInput("kaishi")
            .appendField("寻找第");
        this.appendValueInput("jieshu")
            .appendField("个出现的字符");
        this.appendDummyInput()
            .appendField("位置");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(90);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
