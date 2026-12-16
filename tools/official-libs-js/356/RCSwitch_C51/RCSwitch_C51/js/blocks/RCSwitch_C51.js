Blockly.Blocks['rf_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线接收初始化");
        this.appendDummyInput()
            .appendField("编码")
            .appendField(new Blockly.FieldDropdown([["1527", "RCSwitch"]]), "Protocol");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rf_available'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线接收到数据?");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rf_value'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取无线接收数值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rf_bitlen'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取接收数据的长度");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rf_protocol'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取接收的协议类型 ");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rf_resetavailable'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线清空接收标志");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
