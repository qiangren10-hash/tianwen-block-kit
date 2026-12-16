Blockly.Blocks['pwm15_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("15位增强型PWM 初始化");
        this.appendDummyInput()
            .appendField("设置引脚")
            .appendField(new Blockly.FieldDropdown([["PWM0_P20", "PWM0_P20"], ["PWM0_P10", "PWM0_P10"], ["PWM0_P60", "PWM0_P60"], ["PWM1_P21", "PWM1_P21"], ["PWM1_P11", "PWM1_P11"], ["PWM1_P61", "PWM1_P61"], ["PWM2_P22", "PWM2_P22"], ["PWM2_P12", "PWM2_P12"], ["PWM2_P62", "PWM2_P62"], ["PWM3_P23", "PWM3_P23"], ["PWM3_P13", "PWM3_P13"], ["PWM3_P63", "PWM3_P63"], ["PWM4_P24", "PWM4_P24"], ["PWM4_P14", "PWM4_P14"], ["PWM4_P64", "PWM4_P64"], ["PWM5_P25", "PWM5_P25"], ["PWM5_P15", "PWM5_P15"], ["PWM5_P65", "PWM5_P65"], ["PWM6_P26", "PWM6_P26"], ["PWM6_P16", "PWM6_P16"], ["PWM6_P66", "PWM6_P66"], ["PWM7_P27", "PWM7_P27"], ["PWM7_P17", "PWM7_P17"], ["PWM7_P67", "PWM7_P67"]]), "pwm_ch");
        this.appendValueInput("freq")
            .setCheck("Number")
            .appendField("频率");
        this.appendValueInput("duty")
            .setCheck("Number")
            .appendField("占空比");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=325');
    }
};
Blockly.Blocks['pwm15_duty'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("15位增强型PWM占空比设置");
        this.appendDummyInput()
            .appendField("设置引脚")
            .appendField(new Blockly.FieldDropdown([["PWM0_P20", "PWM0_P20"], ["PWM0_P10", "PWM0_P10"], ["PWM0_P60", "PWM0_P60"], ["PWM1_P21", "PWM1_P21"], ["PWM1_P11", "PWM1_P11"], ["PWM1_P61", "PWM1_P61"], ["PWM2_P22", "PWM2_P22"], ["PWM2_P12", "PWM2_P12"], ["PWM2_P62", "PWM2_P62"], ["PWM3_P23", "PWM3_P23"], ["PWM3_P13", "PWM3_P13"], ["PWM3_P63", "PWM3_P63"], ["PWM4_P24", "PWM4_P24"], ["PWM4_P14", "PWM4_P14"], ["PWM4_P64", "PWM4_P64"], ["PWM5_P25", "PWM5_P25"], ["PWM5_P15", "PWM5_P15"], ["PWM5_P65", "PWM5_P65"], ["PWM6_P26", "PWM6_P26"], ["PWM6_P16", "PWM6_P16"], ["PWM6_P66", "PWM6_P66"], ["PWM7_P27", "PWM7_P27"], ["PWM7_P17", "PWM7_P17"], ["PWM7_P67", "PWM7_P67"]]), "pwm_ch");
        this.appendValueInput("duty")
            .setCheck("Number")
            .appendField("占空比");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=325');
    }
};
Blockly.Blocks['pwm15_freq'] = {
    init: function() {
        this.appendValueInput("freq")
            .setCheck("Number")
            .appendField("15位增强型PWM频率设置");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=325');
    }
};
Blockly.Blocks['pwm15_duty_max'] = {
    init: function() {
        this.appendValueInput("duty_max")
            .setCheck(null)
            .appendField("15位增强型PWM 最大占空比");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=325');
    }
};
