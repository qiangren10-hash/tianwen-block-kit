Blockly.Blocks['asrpro_io_set'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("设置引脚");
        this.appendDummyInput()
            .appendField("复用功能为")
            .appendField(new Blockly.FieldDropdown([["FIRST_FUNCTION", "FIRST_FUNCTION"], ["SECOND_FUNCTION", "SECOND_FUNCTION"], ["THIRD_FUNCTION", "THIRD_FUNCTION"], ["FORTH_FUNCTION", "FORTH_FUNCTION"], ["FIFTH_FUNCTION", "FIFTH_FUNCTION"], ["SIXTH_FUNCTION", "SIXTH_FUNCTION"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_pro_io'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["PA_0", "PA_0"], ["PA_1", "PA_1"], ["PA_2", "PA_2"], ["PA_3", "PA_3"], ["PA_4", "PA_4"], ["PA_5", "PA_5"], ["PA_6", "PA_6"], ["PA_7", "PA_7"], ["PB_0", "PB_0"], ["PB_1", "PB_1"], ["PB_2", "PB_2"], ["PB_3", "PB_3"], ["PB_4", "PB_4"], ["PB_5", "PB_5"], ["PB_6", "PB_6"], ["PB_7", "PB_7"], ["PC_0", "PC_0"], ["PC_1", "PC_1"], ["PC_2", "PC_2"], ["PC_3", "PC_3"], ["PC_4", "PC_4"], ["PC_5", "PC_5"], ["PD_0", "PD_0"], ["PD_1", "PD_1"], ["PD_2", "PD_2"], ["PD_3", "PD_3"], ["PD_4", "PD_4"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asrpro_io_pull'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("设置引脚");
        this.appendDummyInput()
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["上拉", "DPMU_IO_PULL_UP"], ["下拉", "DPMU_IO_PULL_DOWN"], ["上下拉无效", "DPMU_IO_PULL_DISABLE"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asrpro_io_open_drain'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("设置引脚");
        this.appendDummyInput()
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["开漏有效", "ENABLE "], ["开漏无效", "DISABLE"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asrpro_io_direction'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("设置引脚");
        this.appendDummyInput()
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["输出", "DPMU_IO_DIRECTION_OUTPUT"], ["输入", "DPMU_IO_DIRECTION_INPUT"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asrpro_io_driver_strength'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("设置引脚");
        this.appendDummyInput()
            .appendField("驱动")
            .appendField(new Blockly.FieldDropdown([["5ma输出", "0"], ["10ma输出", "1"], ["15ma输出", "2"], ["20ma输出", "3"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asrpro_io_adio'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置引脚")
            .appendField(new Blockly.FieldDropdown([["PA_0", "PA0"], ["PA_1", "PA1"], ["PC_1", "PC1"], ["PC_2", "PC2"], ["PC_3", "PC3"], ["PC_4", "PC4"]]), "IO_NAME");
        this.appendDummyInput()
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["数字引脚", "DIGITAL_MODE"], ["模拟引脚", "ANALOG_MODE"]]), "MODE");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
