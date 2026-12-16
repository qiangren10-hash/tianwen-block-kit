Blockly.Blocks['ws2812int'] = {
    init: function() {
        this.appendValueInput("W2")
            .setCheck(null)
            .appendField("2812初始化")
            .appendField("引脚");
        this.appendValueInput("SH2")
            .setCheck(null)
            .appendField("数量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2812send1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("发送数组ws 数量256以下");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2812send2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("发送数组ws 数量256以上");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qingling1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("清零 数量256以下");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qingling2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("清零 数量256以上");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
