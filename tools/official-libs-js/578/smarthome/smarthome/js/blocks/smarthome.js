Blockly.Blocks['smarthome'] = {
    init: function() {
        this.appendValueInput("snid")
            .setCheck("Number")
            .appendField("语音识别id");
        this.appendValueInput("data")
            .setCheck("SystemData")
            .appendField("结构体");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(345);
        this.setTooltip('语音识别处理');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['xxx_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("xxx_初始化或输出");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['xxx2_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("xxx2_初始化或输出");
        this.appendValueInput("ARG1")
            .setCheck(null)
            .appendField("参数1");
        this.appendValueInput("ARG2")
            .setCheck(null)
            .appendField("参数2");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
