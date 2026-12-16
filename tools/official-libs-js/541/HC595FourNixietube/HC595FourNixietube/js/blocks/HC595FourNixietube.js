Blockly.Blocks['led4_display'] = {
    init: function() {
        this.appendValueInput("one")
            .setCheck(null)
            .appendField("显示数据")
            .appendField("第一位");
        this.appendValueInput("tow")
            .setCheck(null)
            .appendField("第二位");
        this.appendValueInput("three")
            .setCheck(null)
            .appendField("第三位");
        this.appendValueInput("four")
            .setCheck(null)
            .appendField("第四位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['init_hc595'] = {
    init: function() {
        this.appendValueInput("DIO")
            .setCheck(null)
            .appendField("H595初始化")
            .appendField("DIO");
        this.appendValueInput("RCK")
            .setCheck(null)
            .appendField("RCK");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['led4_display2'] = {
    init: function() {
        this.appendValueInput("data")
            .setCheck(null)
            .appendField("显示数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
