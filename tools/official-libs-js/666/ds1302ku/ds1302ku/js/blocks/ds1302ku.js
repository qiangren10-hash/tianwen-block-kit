Blockly.Blocks['ds1302int'] = {
    init: function() {
        this.appendValueInput("DS5")
            .setCheck(null)
            .appendField("时钟初始化")
            .appendField("第5引脚");
        this.appendValueInput("DS6")
            .setCheck(null)
            .appendField("第6引脚");
        this.appendValueInput("DS7")
            .setCheck(null)
            .appendField("第7引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dswrite'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("写函数 时钟数组TIME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dsread'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读函数 时钟数组TIME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
