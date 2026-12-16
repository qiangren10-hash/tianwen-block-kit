Blockly.Blocks['rf1527_init'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("无线发送-1527 初始化")
            .appendField("引脚");
        this.appendDummyInput()
            .appendField("占用定时器")
            .appendField(new Blockly.FieldDropdown([["TIMER0", "0"], ["TIMER1", "1"], ["TIMER2", "2"], ["TIMER3", "3"]]), "Timer");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=324');
    }
};
Blockly.Blocks['rf1527_send'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck(null)
            .appendField("引脚");
        this.appendDummyInput()
            .appendField("无线发送-1527");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("数据");
        this.appendValueInput("arg2")
            .setCheck(null)
            .appendField("重复次数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=324');
    }
};
