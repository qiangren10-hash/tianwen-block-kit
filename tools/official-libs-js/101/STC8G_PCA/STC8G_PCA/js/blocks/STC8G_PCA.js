Blockly.Blocks['pca_counter_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCA公用计数器初始化");
        this.appendDummyInput()
            .appendField("时钟")
            .appendField(new Blockly.FieldDropdown([["PCA_Clock_1T", "PCA_Clock_1T"], ["PCA_Clock_2T", "PCA_Clock_2T"], ["PCA_Clock_4T", "PCA_Clock_4T"], ["PCA_Clock_6T", "PCA_Clock_6T"], ["PCA_Clock_8T", "PCA_Clock_8T"], ["PCA_Clock_12T", "PCA_Clock_12T"], ["PCA_Clock_Timer0_OF", "PCA_Clock_Timer0_OF"], ["PCA_Clock_ECI", "PCA_Clock_ECI"]]), "Clock");
        this.appendDummyInput()
            .appendField("引脚")
            .appendField(new Blockly.FieldDropdown([["PCA_IO_GROUP0", "PCA_IO_GROUP0"], ["PCA_IO_GROUP1", "PCA_IO_GROUP1"], ["PCA_IO_GROUP2", "PCA_IO_GROUP2"]]), "IoUse");
        this.appendDummyInput()
            .appendField("中断")
            .appendField(new Blockly.FieldDropdown([["ENABLE", "ENABLE"], ["DISABLE", "DISABLE"]]), "Interrupt_Mode");
        this.appendDummyInput()
            .appendField("优先级")
            .appendField(new Blockly.FieldDropdown([["Polity_0", "Polity_0"], ["Polity_1", "Polity_1"], ["Polity_2", "Polity_2"], ["Polity_3", "Polity_3"]]), "Polity");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=279');
    }
};
Blockly.Blocks['pca_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["PCA0", "PCA0"], ["PCA1", "PCA1"], ["PCA2", "PCA2"]]), "PCA")
            .appendField("通道初始化");
        this.appendDummyInput()
            .appendField("模式")
            .appendField(new Blockly.FieldDropdown([["PCA_Mode_PWM", "PCA_Mode_PWM"], ["PCA_Mode_Capture", "PCA_Mode_Capture"], ["PCA_Mode_SoftTimer", "PCA_Mode_SoftTimer"], ["PCA_Mode_HighPulseOutput", "PCA_Mode_HighPulseOutput"]]), "Mode");
        this.appendDummyInput()
            .appendField("宽度")
            .appendField(new Blockly.FieldDropdown([["PCA_PWM_8bit", "PCA_PWM_8bit"], ["PCA_PWM_7bit", "PCA_PWM_7bit"], ["PCA_PWM_6bit", "PCA_PWM_6bit"], ["PCA_PWM_10bit", "PCA_PWM_10bit"]]), "PWM_Wide");
        this.appendDummyInput()
            .appendField("中断模式")
            .appendField(new Blockly.FieldDropdown([["PCA_Rise_Active", "PCA_Rise_Active"], ["PCA_Fall_Active", "PCA_Fall_Active"], ["DISABLE", "DISABLE"]]), "Interrupt_Mode");
        this.appendValueInput("Value")
            .setCheck(null)
            .appendField("占空比");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=279');
    }
};
Blockly.Blocks['pca_updatepwm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["PCA0", "PCA0"], ["PCA1", "PCA1"], ["PCA2", "PCA2"]]), "PCA");
        this.appendValueInput("duty")
            .setCheck(null)
            .appendField("更新占空比");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=279');
    }
};
