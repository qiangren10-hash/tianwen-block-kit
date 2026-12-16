Blockly.Blocks['tw32_dingshi_chuli'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField("放入定时中断回调");
        this.appendValueInput("xiang_a")
            .setCheck(null)
            .appendField("（注意！！不是初始化）        A相");
        this.appendValueInput("xiang_b")
            .setCheck(null)
            .appendField("（注意！！不是初始化）        B相");
        this.appendValueInput("xiang_c")
            .setCheck(null)
            .appendField("（注意！！不是初始化）        C相");
        this.appendValueInput("xiang_d")
            .setCheck(null)
            .appendField("（注意！！不是初始化）        D相");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_shez_buzhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField("的运转步数")
            .appendField(new Blockly.FieldDropdown([["增加", "1"], ["覆盖", "0"]]), "shezhi")
            .appendField(new Blockly.FieldNumber(1000, 0), "bushu")
            .appendField("步 运行状态")
            .appendField(new Blockly.FieldDropdown([["保持不变", "0"], ["立即启动", "1"]]), "qidong");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_shez_zhuansu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField(new Blockly.FieldDropdown([["正转", "1"], ["反转", "0"]]), "NAME")
            .appendField("转速为 每")
            .appendField(new Blockly.FieldNumber(10, 1, 6500, 1), "bushu")
            .appendField("个中断走一步");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_chax_buzhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询电机")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField("的剩余运转步数返回 (uint32)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_chax_zhuansu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询电机")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField("的运转速度 返回(uint16)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_chax_zhuangt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询电机")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField("的运转状态返回 0=停止 1=运行 2=暂停");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_chax_zhuanxiang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField("的运转方向返回  0=反转 1=正转");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_shez_kongzhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("控制")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField(new Blockly.FieldDropdown([["定步运行启动", "BJ_CMD_START_STEP"], ["定步运行暂停", "BJ_CMD_PAUSE"], ["连续运行启动", "BJ_CMD_START_CONT"], ["电机停止", "BJ_CMD_STOP"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tw32_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("28BYJ"), "djming")
            .appendField("初始化");
        this.appendValueInput("xiang_a")
            .setCheck(null)
            .appendField("A相");
        this.appendValueInput("xiang_b")
            .setCheck(null)
            .appendField("B相");
        this.appendValueInput("xiang_c")
            .setCheck(null)
            .appendField("C相");
        this.appendValueInput("xiang_d")
            .setCheck(null)
            .appendField("D相");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
