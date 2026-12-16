Blockly.Blocks['explain'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("低压中断的调用请使用所有中断中的LVD进行调用，本库不提供关于中断的操作");
        this.appendDummyInput()
            .appendField("S0,S1,S3分别为运行，停机，睡眠模式");
        this.setInputsInline(true);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['readlvdf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("(布尔值)")
            .appendField("低压中断标志位状态");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['auto_freq'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck("Number")
            .appendField("基准频率");
        this.appendDummyInput()
            .appendField("GHZ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['s0mode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("S0运行模式")
            .appendField("正常运行");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['s3shuimian'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("S3睡眠模式")
            .appendField("除内存外全部停止工作");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['s1shuimian'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("S1睡眠模式")
            .appendField("仅cpu停止工作");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
