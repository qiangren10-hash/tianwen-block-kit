Blockly.Blocks['ec11__kuaiman'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读通道")
            .appendField(new Blockly.FieldTextInput("A1"), "NAME")
            .appendField("快转判断间隔")
            .appendField(new Blockly.FieldNumber(10, 1, 200), "NAME1")
            .appendField("MS");
        this.appendDummyInput()
            .appendField("慢转执行");
        this.appendStatementInput("IF0")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("快转执行");
        this.appendStatementInput("IF1")
            .setCheck(null);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(166);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429 ');
    }
};
Blockly.Blocks['ec11__jisuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EC11定时器1MS中断扫描 第")
            .appendField(new Blockly.FieldTextInput("A1"), "NAME")
            .appendField("通道");
        this.appendValueInput("ka")
            .setCheck(null)
            .appendField("KA到");
        this.appendValueInput("kb")
            .setCheck(null)
            .appendField("KB到");
        this.appendValueInput("kd")
            .setCheck(null)
            .appendField("KD到");
        this.appendDummyInput()
            .appendField("兼容51")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME51");
        this.appendStatementInput("zhenzhuan")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("正转执行");
        this.appendStatementInput("fanzhuan")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("反转执行");
        this.appendStatementInput("anzhenzhuan")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("按着正转执行");
        this.appendStatementInput("anfanzhuan")
            .setCheck(null)
            .appendField("按着反转执行");
        this.appendStatementInput("danji")
            .setCheck(null)
            .appendField("按键单击执行");
        this.appendStatementInput("shuangji")
            .setCheck(null)
            .appendField("按键双击执行");
        this.appendStatementInput("changan")
            .setCheck(null)
            .appendField("按键长按执行");
        this.appendStatementInput("changankai")
            .setCheck(null)
            .appendField("长按松开执行");
        this.appendStatementInput("anxia")
            .setCheck(null)
            .appendField("按键按下");
        this.appendDummyInput()
            .appendField("！！!重要提示：中断中《代码尽量短》，最好只做变量赋值标记。避免出问题。");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(140);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429 ');
    }
};
Blockly.Blocks['ec11__shezhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EC11初始设置")
            .appendField("消抖")
            .appendField(new Blockly.FieldNumber(15, 1, 100), "XIAODOU")
            .appendField("MS;双击")
            .appendField(new Blockly.FieldNumber(200, 100, 1000), "SHUANGJI")
            .appendField("MS;长按")
            .appendField(new Blockly.FieldNumber(1500, 1000, 5000), "CHANGAN")
            .appendField("MS;长按回报")
            .appendField(new Blockly.FieldNumber(200, 1, 5000), "CHANGLIAN")
            .appendField("MS;");
        this.appendDummyInput()
            .appendField("默认1MS时，参数是设置好的没有特殊需求（可以不要这条指令）。");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(140);
        this.setTooltip('一般情况用默认设置就可以，不用自己设置。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429 ');
    }
};
