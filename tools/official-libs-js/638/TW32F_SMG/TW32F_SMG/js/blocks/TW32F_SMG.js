Blockly.Blocks['tw32_smg_init'] = {
    init: function() {
        this.appendValueInput("sr8")
            .setCheck(null)
            .appendField("初始化数码管")
            .appendField(new Blockly.FieldDropdown([["共阳(段输出低电平)", "smg_yang"], ["共阴(段输出高电平)", "smg_ying"]]), "type")
            .appendField(new Blockly.FieldDropdown([["位选低电平", "duan_0"], ["位选高电平", "duan_1"]]), "duan")
            .appendField("段输出")
            .appendField(new Blockly.FieldDropdown([["PA", "GPIOA"], ["PB", "GPIOB"], ["PF", "GPIOF"]]), "GpIO")
            .appendField(new Blockly.FieldDropdown([["低8位", "0"], ["高8位", "1"]]), "shuchuwie")
            .appendField("8位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr8");
        this.appendValueInput("sr7")
            .setCheck(null)
            .appendField("7位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr7");
        this.appendValueInput("sr6")
            .setCheck(null)
            .appendField("6位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr6");
        this.appendValueInput("sr5")
            .setCheck(null)
            .appendField("5位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr5");
        this.appendValueInput("sr4")
            .setCheck(null)
            .appendField("4位")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr4");
        this.appendValueInput("sr3")
            .setCheck(null)
            .appendField("3位")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr3");
        this.appendValueInput("sr2")
            .setCheck(null)
            .appendField("2位")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr2");
        this.appendValueInput("sr1")
            .setCheck(null)
            .appendField("1位")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1048&fromuid=96655 ');
    }
};
Blockly.Blocks['tw32_smg_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数码管清屏");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["第1位", "0"], ["第2位", "1"], ["第3位", "2"], ["第4位", "3"], ["第5位", "4"], ["第6位", "5"], ["第7位", "6"], ["第8位", "7"], ["全部", "0xff"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1048&fromuid=96655 ');
    }
};
Blockly.Blocks['tw32_smg_displayzhengshu'] = {
    init: function() {
        this.appendValueInput("WEI")
            .setCheck("Number")
            .appendField("数码管 第");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("位开始显示")
            .appendField(new Blockly.FieldDropdown([["整数", "num"], ["小数(1位)", "float"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1048&fromuid=96655 ');
    }
};
Blockly.Blocks['tw32_smg_displaybit'] = {
    init: function() {
        this.appendValueInput("WEI")
            .setCheck(null)
            .appendField("数码管第");
        this.appendDummyInput()
            .appendField("位")
            .appendField("显示")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["a", "10"], ["b", "11"], ["C", "12"], ["d", "13"], ["E", "14"], ["F", "15"], ["-", "16"], ["H", "18"], ["L", "19"], ["J", "20"], ["b", "21"], ["c", "22"], ["d", "23"], ["n", "24"], ["h", "25"], ["一", "26"], ["二", "27"], ["三", "28"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1048&fromuid=96655 ');
    }
};
Blockly.Blocks['tw32_smg_shaomiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器1MS中断调用  亮度")
            .appendField(new Blockly.FieldNumber(6, 1, 9), "NAME")
            .appendField("(1-9)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1048&fromuid=96655 ');
    }
};
Blockly.Blocks['tw32_smg_dian'] = {
    init: function() {
        this.appendValueInput("WEI")
            .setCheck(null)
            .appendField("数码管指定第");
        this.appendDummyInput()
            .appendField("位小数点")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1048&fromuid=96655 ');
    }
};
Blockly.Blocks['tw32_smg_blink'] = {
    init: function() {
        this.appendValueInput("WEI")
            .setCheck(null)
            .appendField("数码管 第");
        this.appendDummyInput()
            .appendField("位")
            .appendField(new Blockly.FieldDropdown([["闪烁", "1"], ["不闪", "0"]]), "NAME")
            .appendField("频率")
            .appendField(new Blockly.FieldNumber(200, 1, 5000), "pl");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1048&fromuid=96655 ');
    }
};
