Blockly.Blocks['bluerf_init'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("无线发送初始化")
            .appendField("引脚");
        this.appendDummyInput()
            .appendField("占用定时器")
            .appendField(new Blockly.FieldDropdown([["TIM1", "TIM1"], ["TIM2", "TIM2"]]), "Timer");
        this.appendDummyInput()
            .appendField("编码")
            .appendField(new Blockly.FieldDropdown([["1527", "rf1527"], ["2262", "rf2262"], ["杜亚电机", "dooya"]]), "Protocol");
        this.appendDummyInput()
            .appendField("无线重发次数")
            .appendField(new Blockly.FieldTextInput("10"), "cishu");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_1527_send'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线发送-1527");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("地址(20位)");
        this.appendValueInput("arg2")
            .setCheck(null)
            .appendField("数据(4位)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_2262_send'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线发送-2262");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("数据(12位三态)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_dooya_set'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置杜亚电机无线遥控");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("地址(28位)");
        this.appendValueInput("arg2")
            .setCheck(null)
            .appendField("通道(4位)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_dooya_cmd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线遥控杜亚电机");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["正转", "motorCW"], ["反转", "motorCCW"], ["停止", "motorStop"], ["正向点动", "motorInchingCW"], ["反向点动", "motorInchingCCW"]]), "cmd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_matchcode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线遥控杜亚电机对码(P2键)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
