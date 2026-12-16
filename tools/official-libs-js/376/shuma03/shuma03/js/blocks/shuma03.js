Blockly.Blocks['shumag_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化数码管");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["段码高电平点亮", "0"], ["段码低电平点亮", "1"]]), "NAME");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["位选高电平点亮", "1"], ["位选低电平点亮", "0"]]), "duan");
        this.appendValueInput("sr0")
            .setCheck(null)
            .appendField("段输出");
        this.appendValueInput("sr8")
            .setCheck(null)
            .appendField("第8位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr8");
        this.appendValueInput("sr7")
            .setCheck(null)
            .appendField("第7位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr7");
        this.appendValueInput("sr6")
            .setCheck(null)
            .appendField("第6位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr6");
        this.appendValueInput("sr5")
            .setCheck(null)
            .appendField("第5位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr5");
        this.appendValueInput("sr4")
            .setCheck(null)
            .appendField("第4位")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr4");
        this.appendValueInput("sr3")
            .setCheck(null)
            .appendField("第3位")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr3");
        this.appendValueInput("sr2")
            .setCheck(null)
            .appendField("第2位")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr2");
        this.appendValueInput("sr1")
            .setCheck(null)
            .appendField("第1位")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr1");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['shumag_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数码管清屏");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["第1位", "0"], ["第2位", "1"], ["第3位", "2"], ["第4位", "3"], ["第5位", "4"], ["第6位", "5"], ["第7位", "6"], ["第8位", "7"], ["全部", "8"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['shumag_display'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("数码管 第");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("位 开始显示")
            .appendField(new Blockly.FieldDropdown([["整数", "num"], ["小数", "float"]]), "state");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['shumag_displaybit'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("数码管 第");
        this.appendDummyInput()
            .appendField("位 显示")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["a", "10"], ["b", "11"], ["C", "12"], ["d", "13"], ["E", "14"], ["F", "15"], ["-", "16"], ["H", "18"], ["L", "19"], ["J", "20"], ["b", "21"], ["c", "22"], ["d", "23"], ["n", "24"], ["h", "25"], ["一", "26"], ["二", "27"], ["三", "28"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['shumag_shaomiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数码管扫描1MS调用");
        this.appendDummyInput()
            .appendField("亮度")
            .appendField(new Blockly.FieldNumber(2, 1, 9), "NAME1")
            .appendField("1-9级(闪烁可提高频率)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['shumag_dian'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("数码管指定第");
        this.appendDummyInput();
        this.appendDummyInput()
            .appendField("位小数点")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['shumag_zhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldNumber(1, 1, 8), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
Blockly.Blocks['smg_blink'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("数码管 第");
        this.appendDummyInput()
            .appendField("位");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["闪烁", "1"], ["不闪", "0"]]), "NAME1")
            .appendField("频率")
            .appendField(new Blockly.FieldNumber(200, 10, 255), "NAME2");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=430&extra=');
    }
};
