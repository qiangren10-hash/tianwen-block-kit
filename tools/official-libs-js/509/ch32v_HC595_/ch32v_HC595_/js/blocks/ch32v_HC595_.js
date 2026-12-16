Blockly.Blocks['chv_hc595_wei'] = {
    init: function() {
        this.appendValueInput("bit1")
            .setCheck(null)
            .appendField("HC595从第");
        this.appendValueInput("bit2")
            .setCheck(null)
            .appendField("位到");
        this.appendValueInput("data")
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
Blockly.Blocks['chv_hc595_sendbit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595 第")
            .appendField(new Blockly.FieldTextInput("1"), "1");
        this.appendDummyInput()
            .appendField("端口 第")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]]), "bit");
        this.appendDummyInput()
            .appendField("位输出")
            .appendField(new Blockly.FieldDropdown([["高电平", "1"], ["低电平", "0"]]), "dainping");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1054&fromuid=96655 ');
    }
};
Blockly.Blocks['chv_hc595_sendbyte'] = {
    init: function() {
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("HC595向端口");
        this.appendValueInput("data")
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
Blockly.Blocks['chv_hc595_sendarr'] = {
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
Blockly.Blocks['chv_hc595_qingchu'] = {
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
Blockly.Blocks['chv_hc595init'] = {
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
