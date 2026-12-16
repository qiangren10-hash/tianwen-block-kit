Blockly.Blocks['asr__hc595_send_x_y'] = {
    init: function() {
        this.appendValueInput("BIT1")
            .setCheck(null)
            .appendField("HC595 从第");
        this.appendValueInput("BIT2")
            .setCheck(null)
            .appendField("位到");
        this.appendValueInput("DATA")
            .setCheck(null)
            .appendField("位输出（0或1）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1054&fromuid=96655 ');
    }
};
Blockly.Blocks['asr_hc595_sendbit_'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595 第")
            .appendField(new Blockly.FieldTextInput("1"), "1");
        this.appendDummyInput()
            .appendField("端口")
            .appendField("第")
            .appendField(new Blockly.FieldDropdown([["1", "0"], ["2", "1"], ["3", "2"], ["4", "3"], ["5", "4"], ["6", "5"], ["7", "6"], ["8", "7"]]), "bit")
            .appendField("位变成");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["高电平", "1"], ["低电平", "0"]]), "dainping");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1054&fromuid=96655 ');
    }
};
Blockly.Blocks['asr_hc595_sendbyte_'] = {
    init: function() {
        this.appendValueInput("PORT")
            .setCheck(null)
            .appendField("HC595向端口");
        this.appendValueInput("DATA")
            .setCheck(null)
            .appendField("发送数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1054&fromuid=96655 ');
    }
};
Blockly.Blocks['asr_hc595_sendarr_'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595发送数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.appendDummyInput()
            .appendField("发送数组长度")
            .appendField(new Blockly.FieldTextInput("0"), "0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1054&fromuid=96655 ');
    }
};
Blockly.Blocks['asr_hc595_qingchu_'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595清除所有端口");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1054&fromuid=96655 ');
    }
};
Blockly.Blocks['asr_hc595init_'] = {
    init: function() {
        this.appendValueInput("JL")
            .setCheck(null)
            .appendField("HC595初始化")
            .appendField("级联");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("RCK")
            .setCheck(null)
            .appendField("RCK");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1054&fromuid=96655 ');
    }
};
