Blockly.Blocks['stc8_tm1809_show'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("更新TM1809");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1809_init'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("TM1809模块初始化");
        this.appendValueInput("NUM")
            .setCheck(null)
            .appendField("共");
        this.appendDummyInput()
            .appendField("个");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_tm1809_set_color'] = {
    init: function() {
        this.appendValueInput("NUM")
            .setCheck("Number")
            .appendField("第");
        this.appendDummyInput()
            .appendField("个TM1809写入");
        this.appendValueInput("R1")
            .setCheck("Number")
            .appendField("通道1");
        this.appendValueInput("G1")
            .setCheck("Number")
            .appendField("通道2");
        this.appendValueInput("B1")
            .setCheck("Number")
            .appendField("通道3");
        this.appendValueInput("R2")
            .setCheck("Number")
            .appendField("通道4");
        this.appendValueInput("G2")
            .setCheck("Number")
            .appendField("通道5");
        this.appendValueInput("B2")
            .setCheck("Number")
            .appendField("通道6");
        this.appendValueInput("R3")
            .setCheck("Number")
            .appendField("通道7");
        this.appendValueInput("G3")
            .setCheck("Number")
            .appendField("通道8");
        this.appendValueInput("B3")
            .setCheck("Number")
            .appendField("通道9");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
