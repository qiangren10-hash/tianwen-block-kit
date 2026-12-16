Blockly.Blocks['as5601_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5601初始化");
        this.appendValueInput("SCL1")
            .setCheck(null)
            .appendField("SCL1");
        this.appendValueInput("SDA1")
            .setCheck(null)
            .appendField("SDA1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['as5601_getmagnetstrength'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5601检测磁铁安装位置返回0 .无磁体，1 .磁体过弱，2 .磁铁合适，3 .磁铁过强");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['as5601_getrawangle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5601读取磁铁位置原始值（int16）");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['as5601_convertrawangletodegrees'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5601读取磁铁位置角度值（float）");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
