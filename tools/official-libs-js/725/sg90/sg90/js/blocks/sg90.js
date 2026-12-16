Blockly.Blocks['_1'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(["PA_0", "PA_1", "PA_2", "PA_3", "PA_4", "PA_5", "PA_6", "PA_7", "PB_0", "PB_1", "PB_2", "PB_3", "PB_4", "PB_5", "PB_6", "PB_7", "PC_0", "PC_1", "PC_2", "PC_3", "PC_4", "PC_5", "PD_0", "PD_1", "PD_2", "PD_3", "PD_4", "PD_5"])
            .appendField("设置舵机")
            .appendField("");
        this.appendValueInput("2")
            .setCheck(null)
            .appendField("角度随时间变化（-180~180)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['_222'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
