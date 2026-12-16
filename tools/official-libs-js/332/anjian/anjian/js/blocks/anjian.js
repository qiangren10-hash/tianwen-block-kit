Blockly.Blocks['key_x_jisuan'] = {
    init: function() {
        this.appendValueInput("kd")
            .setCheck(null)
            .appendField("按键定时器1MS中断扫描");
        this.appendStatementInput("danji")
            .setCheck(null)
            .appendField("按键单击执行");
        this.appendStatementInput("shuangji")
            .setCheck(null)
            .appendField("按键双击执行");
        this.appendStatementInput("sanji")
            .setCheck(null)
            .appendField("按键三击执行");
        this.appendStatementInput("changan")
            .setCheck(null)
            .appendField("按键长按执行");
        this.appendStatementInput("changankai")
            .setCheck(null)
            .appendField("长按松开执行");
        this.appendDummyInput()
            .appendField("！！!重要提示：中断中《代码尽量短》，最好只做变量赋值标记。避免出问题。");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['key_x_shezhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键初始设置")
            .appendField("消抖")
            .appendField(new Blockly.FieldNumber(15, 1, 100), "XIAODOU")
            .appendField("MS;双击")
            .appendField(new Blockly.FieldNumber(180, 100, 1000), "SHUANGJI")
            .appendField("MS;")
            .appendField("长按回报")
            .appendField(new Blockly.FieldNumber(200, 1, 5000), "CHANGLIAN")
            .appendField("MS;");
        this.appendDummyInput()
            .appendField("默认1MS时，参数是设置好的没有特殊需求（可以不要这条指令）。");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('一般情况用默认设置就可以，不用自己设置。');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
