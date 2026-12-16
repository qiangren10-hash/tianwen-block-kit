Blockly.Blocks['hc165_int'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("HC165_初始化")
            .appendField("级联");
        this.appendDummyInput()
            .appendField("个（这里设置1个端口在读的时候实际是从端口0开始的）");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA(9脚)");
        this.appendValueInput("rck")
            .setCheck(null)
            .appendField("RCK(1脚)");
        this.appendValueInput("sck")
            .setCheck(null)
            .appendField("SCK(2脚)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1260&highlight=165');
    }
};
Blockly.Blocks['hc165_dushuzu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HC165读到数组")
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1260&highlight=165');
    }
};
Blockly.Blocks['hc165_dudingshu'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("Number")
            .appendField("HC165读端口");
        this.appendDummyInput()
            .appendField("8位数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1260&highlight=165');
    }
};
Blockly.Blocks['hc165_dudingwei'] = {
    init: function() {
        this.appendValueInput("DUAN")
            .setCheck(null)
            .appendField("HC165读")
            .appendField("第");
        this.appendValueInput("WEI")
            .setCheck(null)
            .appendField("端口")
            .appendField("第");
        this.appendDummyInput()
            .appendField("位电平。返回 0为低，1为高。");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1260&highlight=165');
    }
};
Blockly.Blocks['hc165_duwei'] = {
    init: function() {
        this.appendValueInput("WEI")
            .setCheck(null)
            .appendField("HC165读")
            .appendField("从低到高第");
        this.appendDummyInput()
            .appendField("位电平。返回 0为低，1为高。");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1260&highlight=165');
    }
};
