Blockly.Blocks['servo_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化舵机定时器")
            .appendField(new Blockly.FieldDropdown([["TIM0", "TIM0"], ["TIM1", "TIM1"], ["TIM2", "TIM2"], ["TIM3", "TIM3"], ["TIM4", "TIM4"]]), "TIM");
        this.appendDummyInput()
            .appendField("设置舵机数量")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]]), "servo_num");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1394&page=1&extra=#pid3744');
    }
};
Blockly.Blocks['servo_create'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化舵机编号")
            .appendField(new Blockly.FieldDropdown([["0", "PWM1"], ["1", "PWM2"], ["2", "PWM3"], ["3", "PWM4"], ["4", "PWM5"], ["5", "PWM6"], ["6", "PWM7"], ["7", "PWM8"]]), "NAME");
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("设置舵机引脚");
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("初始化角度为（0~180°）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1394&page=1&extra=#pid3744');
    }
};
Blockly.Blocks['servo_setangle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("舵机编号")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"]]), "ddNAME");
        this.appendValueInput("numx")
            .setCheck(null)
            .appendField("设置角度（0~180）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1394&page=1&extra=#pid3744');
    }
};
