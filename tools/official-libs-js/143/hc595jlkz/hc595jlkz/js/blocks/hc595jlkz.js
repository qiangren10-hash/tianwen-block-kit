Blockly.Blocks['hc595_int'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("Number")
            .appendField("HC595_初始化")
            .appendField("集联");
        this.appendDummyInput()
            .appendField("个");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=247');
    }
};
Blockly.Blocks['hc595_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595清零所有端口");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=247');
    }
};
Blockly.Blocks['hc595_fashuzu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC595发送数组")
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.appendValueInput("NAME")
            .setCheck("Number")
            .appendField("数组长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=247');
    }
};
Blockly.Blocks['hc595_zhidingshu'] = {
    init: function() {
        this.appendValueInput("ZHI")
            .setCheck("Number")
            .appendField("HC595发送");
        this.appendValueInput("DUAN")
            .setCheck("Number")
            .appendField("到集联端口");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=247');
    }
};
Blockly.Blocks['hc595_zhidingwei'] = {
    init: function() {
        this.appendValueInput("DUAN")
            .setCheck("Number")
            .appendField("HC595级联")
            .appendField("第");
        this.appendValueInput("WEI")
            .setCheck("Number")
            .appendField("端口")
            .appendField("第");
        this.appendValueInput("BIT")
            .setCheck("Boolean")
            .appendField("位发送");
        this.appendDummyInput()
            .appendField("0为低电平，1为高电平");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=247');
    }
};
