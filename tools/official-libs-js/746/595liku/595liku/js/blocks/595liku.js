Blockly.Blocks['hc595li'] = {
    init: function() {
        this.appendValueInput("HC595_SD14")
            .setCheck(null)
            .appendField("595初始化")
            .appendField("14引脚D");
        this.appendValueInput("HC595_RC12")
            .setCheck(null)
            .appendField("12R引脚");
        this.appendValueInput("HC595_SC11")
            .setCheck(null)
            .appendField("11S引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hckaishi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("开始输出");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hc5fsli'] = {
    init: function() {
        this.appendValueInput("SDAT")
            .setCheck(null)
            .appendField("发送数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hcjiesu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("结束输出");
        this.appendValueInput("YS")
            .setCheck(null)
            .appendField("延时");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
