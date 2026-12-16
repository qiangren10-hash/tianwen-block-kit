Blockly.Blocks['qma7981_read_ints'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qma7981读中断");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qma7981_readstepc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("QMA7981获取步数");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qma7981_start_wakup'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("QMA7981启用")
            .appendField(new Blockly.FieldDropdown([["抬手唤醒", "  QMA7981_HAND_UP_DOWN  "], ["运动检测", "  QMA7981_ANY_MOTION  "], ["无动作", "  QMA7981_NO_MOTION  "], ["步数检测", "  QMA7981_STEP_INT  "], ["大幅动作", "  QMA7981_SIGNIFICANT_MOTION  "]]), "starts")
            .appendField("中断");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qma7981_new'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("刷新QMA7981");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qma7981_be_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qma7981初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qma7981_readby'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qma7981读")
            .appendField(new Blockly.FieldDropdown([["x", "_accData[0]"], ["y", "_accData[1]"], ["z", "_accData[2]"]]), "xyz_s");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qma7981_read_interrrp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qma7981读")
            .appendField(new Blockly.FieldDropdown([["抬手唤醒", "6"], ["放手", "7"], ["运动检测", "1"], ["无动作", "2"], ["步数检测", "5"], ["大幅动作", "3"]]), "taread")
            .appendField("中断");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
