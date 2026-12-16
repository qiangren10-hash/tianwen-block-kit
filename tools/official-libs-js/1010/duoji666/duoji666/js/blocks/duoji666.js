Blockly.Blocks['asrpro_my_servo_init'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck("Number")
            .appendField("初始化舵机")
            .appendField("引脚");
        this.appendValueInput("MIN_US")
            .setCheck("Number")
            .appendField("最小脉宽");
        this.appendValueInput("MAX_US")
            .setCheck("Number")
            .appendField("最大脉宽");
        this.appendValueInput("ANGLE")
            .setCheck("Number")
            .appendField("初始角度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
