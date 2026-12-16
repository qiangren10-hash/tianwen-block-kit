Blockly.Blocks['tw32_lunxun_dingshi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器中断调用，中断时间为任务每单位计时时间");
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldNumber(5, 2, 30), "NAME")
            .appendField("任务的空间有几个任务申请几个。");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=510&highlight=%E8%BD%AE%E8%AF%A2');
    }
};
Blockly.Blocks['tw32_lunxun_renwu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("任务名")
            .appendField(new Blockly.FieldTextInput("renwu_1"), "NAME")
            .appendField("初始运行间隔");
        this.appendValueInput("NAME")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("个中断时间")
            .appendField(new Blockly.FieldDropdown([["开启任务", "1"], ["关闭任务", "0"]]), "NAME2");
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("执行");
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=510&highlight=%E8%BD%AE%E8%AF%A2');
    }
};
Blockly.Blocks['tw32_taskenabledisable'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("调整任务名")
            .appendField(new Blockly.FieldTextInput("renwu_1"), "NAME")
            .appendField(new Blockly.FieldDropdown([["开启任务", "1"], ["关闭任务", "0"]]), "NAME2");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=510&highlight=%E8%BD%AE%E8%AF%A2');
    }
};
Blockly.Blocks['tw32_istaskenabled'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询任务名")
            .appendField(new Blockly.FieldTextInput("renwu_1"), "NAME")
            .appendField("是否开启（返回1开启，0关闭）");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=510&highlight=%E8%BD%AE%E8%AF%A2');
    }
};
Blockly.Blocks['tw32_tasksetinterval'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("调整任务名")
            .appendField(new Blockly.FieldTextInput("renwu_1"), "NAME")
            .appendField("运行间隔时间");
        this.appendDummyInput()
            .appendField("个中断单位");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=510&highlight=%E8%BD%AE%E8%AF%A2');
    }
};
