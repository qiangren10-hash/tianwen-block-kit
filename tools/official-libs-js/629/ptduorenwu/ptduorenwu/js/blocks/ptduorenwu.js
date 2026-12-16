Blockly.Blocks['pt_dingshi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器1MS中断调用。");
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldNumber(5, 2, 255), "NAME")
            .appendField("任务的空间有几个任务申请几个。");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_chezi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("调整任务名")
            .appendField(new Blockly.FieldTextInput("renwu_1"), "NAME")
            .appendField("运行间隔时间");
        this.appendValueInput("NAME")
            .setCheck(null);
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["MS", "*1"], ["秒", "*1000"]]), "NAME3")
            .appendField(new Blockly.FieldDropdown([["开启任务", "1"], ["关闭任务", "0"]]), "NAME2");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_chaxun'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询任务名")
            .appendField(new Blockly.FieldTextInput("renwu_1"), "NAME")
            .appendField("是否开启（返回1开启，0关闭）");
        this.setOutput(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_renwu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("任务名")
            .appendField(new Blockly.FieldTextInput("renwu_1"), "NAME");
        this.appendDummyInput()
            .appendField("默认")
            .appendField(new Blockly.FieldDropdown([["开启任务", "1"], ["关闭任务", "0"]]), "NAME2");
        this.appendStatementInput("DO0")
            .setCheck(null)
            .appendField("任务初始化");
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("循环执行");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("挂起");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["MS", "*1"], ["秒", "*1000"]]), "NAME3")
            .appendField("后循环执行");
        this.setInputsInline(true);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_guaqij'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("任务挂起等待条件为假继续执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_guaqi'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("任务挂起等待条件为真继续执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_guaqijs'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("任务挂起计时");
        this.appendValueInput("NAME")
            .setCheck(null);
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["MS", "1"], ["秒", "1000"]]), "NAME")
            .appendField("MS后执行");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_xinhaoliangf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("xinhao_1"), "XINHAO")
            .appendField("信号量发送一个信号");
        this.appendDummyInput()
            .appendField("初始值")
            .appendField(new Blockly.FieldNumber(0, 0, 9999999), "ZHI");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
Blockly.Blocks['pt_xinhaoliangx'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("任务挂起等待，信号");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("xinhao_1"), "XINHAO")
            .appendField("并消耗一个信号量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1460');
    }
};
