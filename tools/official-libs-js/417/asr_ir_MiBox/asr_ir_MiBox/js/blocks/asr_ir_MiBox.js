Blockly.Blocks['ir_mibox_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MiBox红外发射初始化")
            .appendField("引脚")
            .appendField(new Blockly.FieldDropdown([["PWM0", "PWM0"], ["PWM1", "PWM1"], ["PWM2", "PWM2"], ["PWM3", "PWM3"], ["PWM4", "PWM4"], ["PWM5", "PWM5"]]), "channel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ir_mibox_send'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MiBox红外发射");
        this.appendValueInput("data_code")
            .setCheck("Number")
            .appendField("数据码");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ir_mibox_send_repeat'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MiBox红外发射");
        this.appendValueInput("data_code")
            .setCheck("Number")
            .appendField("数据码");
        this.appendValueInput("t")
            .setCheck("Number")
            .appendField("发射次数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ir_mibox_data_code'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["电源键", "MiBOX_POWER_KEY"], ["上键", "MiBOX_UP_KEY"], ["下键", "MiBOX_DOWN_KEY"], ["左键", "MiBOX_LEFT_KEY"], ["右键", "MiBOX_RIGHT_KEY"], ["确认键", "MiBOX_CONFIRM_KEY"], ["主页键", "MiBOX_HOMEPAGE_KEY"], ["返回键", "MiBOX_GOBACK_KEY"], ["菜单键", "MiBOX_MENU_KEY"], ["音量加键", "MiBOX_VOL_UP_KEY"], ["音量减键", "MiBOX_VOL_DOWN_KEY"]]), "data_code");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
