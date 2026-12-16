Blockly.Blocks['rcswitch_init'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("无线接收初始化")
            .appendField("引脚");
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
Blockly.Blocks['rcswitch_available'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("无线接收到数据?");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rcswitch_value'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("获取无线接收数值 引脚");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rcswitch_bitlen'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("获取接收数据的长度 在引脚");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rcswitch_protocol'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("获取接收的协议类型 在引脚");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
Blockly.Blocks['rcswitch_resetavailable'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("无线清空接收标志");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
