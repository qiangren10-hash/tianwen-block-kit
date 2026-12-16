Blockly.Blocks['ht1621_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621初始化");
        this.appendValueInput("CS")
            .setCheck("Number")
            .appendField("CS");
        this.appendValueInput("RD")
            .setCheck("Number")
            .appendField("RD");
        this.appendValueInput("WR")
            .setCheck("Number")
            .appendField("WR");
        this.appendValueInput("DATA")
            .setCheck("Number")
            .appendField("DATA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1255&page=1&extra=#pid3375');
    }
};
Blockly.Blocks['ht1621_write_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621写入");
        this.appendValueInput("reg")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("dat")
            .setCheck("Number")
            .appendField("数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1255&page=1&extra=#pid3375');
    }
};
Blockly.Blocks['ht1621_read_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621读取数据");
        this.appendValueInput("reg")
            .setCheck("Number")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1255&page=1&extra=#pid3375');
    }
};
Blockly.Blocks['ht1621_write_all_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621连续写入");
        this.appendValueInput("reg")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("cnt")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "dat");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1255&page=1&extra=#pid3375');
    }
};
Blockly.Blocks['ht1621_read_all_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621连续读取");
        this.appendValueInput("reg")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("cnt")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "dat");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1255&page=1&extra=#pid3375');
    }
};
Blockly.Blocks['ht1621_set_buzzer_frequency'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621控制蜂鸣器输出频率")
            .appendField(new Blockly.FieldDropdown([["4KHz", "0"], ["2KHz", "1"]]), "fre");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1255&page=1&extra=#pid3375');
    }
};
Blockly.Blocks['ht1621_buzzer_control'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("HT1621控制蜂鸣器输出")
            .appendField(new Blockly.FieldDropdown([["开启", "1"], ["关闭", "0"]]), "runflag");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1255&page=1&extra=#pid3375');
    }
};
