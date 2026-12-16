Blockly.Blocks['yan_mo_kuai'] = {
    init: function() {
        this.appendValueInput("shujv")
            .setCheck("uint8")
            .appendField("沿模块")
            .appendField("字节");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('创建3个变量，输入的变量名+“上升沿”，输入的变量名+“下降沿”,输入变量名+“缓存”');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=531&fromuid=76460');
    }
};
Blockly.Blocks['pcon_pd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("掉电模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('任何中断皆可唤醒');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=531&fromuid=76460');
    }
};
Blockly.Blocks['yan_x'] = {
    init: function() {
        this.appendValueInput("shujv")
            .setCheck(null)
            .appendField("下降沿");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=531&fromuid=76460');
    }
};
Blockly.Blocks['yan_s'] = {
    init: function() {
        this.appendValueInput("shujv")
            .setCheck(null)
            .appendField("上升沿");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=531&fromuid=76460');
    }
};
