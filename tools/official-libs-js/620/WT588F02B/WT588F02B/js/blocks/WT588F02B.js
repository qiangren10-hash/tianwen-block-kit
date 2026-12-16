Blockly.Blocks['wt588f_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("WT588F语音播放芯片初始化");
        this.appendValueInput("CLK")
            .setCheck(null)
            .appendField("CLK");
        this.appendValueInput("DATA")
            .setCheck(null)
            .appendField("DATA");
        this.appendValueInput("BUSY")
            .setCheck(null)
            .appendField("BUSY");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
Blockly.Blocks['wt588f_bofang'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("WT588F播放地址");
        this.appendDummyInput()
            .appendField("（0~199）的语音")
            .appendField(new Blockly.FieldDropdown([["单条播放", "Line_2A"], ["连续播放", "LIAN"]]), "xuan");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
Blockly.Blocks['wt588f_yinliang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("WT588F调节音量")
            .appendField(new Blockly.FieldDropdown([["0", "0xE0"], ["1", "0xE1"], ["2", "0xE2"], ["3", "0xE3"], ["4", "0xE4"], ["5", "0xE5"], ["6", "0xE6"], ["7", "0xE7"], ["8", "0xE8"], ["9", "0xE9"], ["10", "0xEA"], ["11", "0xEB"], ["12", "0xEC"], ["13", "0xED"], ["14", "0xEE"], ["15", "0xEF"]]), "xuan");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
Blockly.Blocks['wt588f_xunhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("WT588F循环播放上一条语音");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
Blockly.Blocks['wt588f_ting'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("WT588F停止播放语音");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
Blockly.Blocks['wt588f_bohao'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("WT588F播放")
            .appendField(new Blockly.FieldDropdown([["整数", "SHU"], ["号码", "HAO"]]), "NAME1");
        this.appendDummyInput()
            .appendField("（1~4,294,967,296）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
Blockly.Blocks['wt588f_xiaoshu'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("WT588F播放小数");
        this.appendDummyInput()
            .appendField("保留")
            .appendField(new Blockly.FieldNumber(2, 1, 4), "NAME1")
            .appendField("位。因为小数处理精度实在让人绝望暂时只开放4位小数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
Blockly.Blocks['wt588f_mang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("WT588F语音播放查忙，忙时返回0，闲时返回1.");
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=401');
    }
};
