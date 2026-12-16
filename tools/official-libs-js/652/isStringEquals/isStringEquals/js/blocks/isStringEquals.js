Blockly.Blocks['inttocharpoint'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数字转字符指针");
        this.appendDummyInput()
            .appendField("结果赋值给传入的字符指针");
        this.appendValueInput("PIN1")
            .setCheck(null)
            .appendField("                  传入一个 int ");
        this.appendValueInput("PIN2")
            .setCheck(null)
            .appendField("                  传入一个 char*");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['freecharpoint'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("如果 ");
        this.appendDummyInput()
            .appendField("不为空，则释放资源");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['newlocalcharpointtypevalue'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定义局部  char* ");
        this.appendValueInput("lcpn")
            .setCheck(null);
        this.appendDummyInput()
            .appendField(" 并赋值为 ");
        this.appendValueInput("lcpv")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['insertnull'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" NULL ");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['isstringequals'] = {
    init: function() {
        this.appendValueInput("PIN1")
            .setCheck("String");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("等于");
        this.appendValueInput("PIN2")
            .setCheck("String");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(260);
        this.setTooltip('这是用来比较String类型变量是否相等的块');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['newglobalcharpointtypevalue'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定义全局   char* ");
        this.appendValueInput("gcpn")
            .setCheck(null);
        this.appendDummyInput()
            .appendField(" 并赋值为 ");
        this.appendValueInput("gcpv")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('这是一个创建char*类型变量的代码块');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
