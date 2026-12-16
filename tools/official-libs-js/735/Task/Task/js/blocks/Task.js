Blockly.Blocks['os_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化任务系统，占用定时器0");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tick_hook'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("任务名")
            .appendField(new Blockly.FieldTextInput("LED"), "T1");
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("执行");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tasktickdly'] = {
    init: function() {
        this.appendValueInput("DELY")
            .setCheck(null)
            .appendField("挂起任务(延时)");
        this.appendDummyInput()
            .appendField("ms");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['red_cpuusage'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取CPU使用率(返回值放大10倍)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['red_systick_count'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取运行时间(ms)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['task_tim'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("硬件定时器0任务回调函数(100us)");
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("执行");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
