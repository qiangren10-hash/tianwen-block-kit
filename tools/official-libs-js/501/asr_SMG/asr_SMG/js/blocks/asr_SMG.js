Blockly.Blocks['display_xiaoshu'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("数码管第")
            .appendField(new Blockly.FieldNumber(1, 1, 8), "NAME")
            .appendField("位开始显示小数(1位小数)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl(' https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1047&fromuid=96655 ');
    }
};
Blockly.Blocks['shumaguan_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化数码管");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["共阳(段码高电平点亮)", "smg_yang"], ["共阴(段码低电平点亮)", "smg_ying"]]), "type");
        this.appendDummyInput()
            .appendField("段输出")
            .appendField(new Blockly.FieldDropdown([["PA", "HAL_PA_BASE"], ["PB", "HAL_PB_BASE"]]), "GpIO");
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
            .appendField("第5位(万)")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "NAME_sr5");
        this.appendValueInput("sr4")
            .setCheck(null)
            .appendField("第4位(千)")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr4");
        this.appendValueInput("sr3")
            .setCheck(null)
            .appendField("第3位(百)")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr3");
        this.appendValueInput("sr2")
            .setCheck(null)
            .appendField("第2位(十)")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr2");
        this.appendValueInput("sr1")
            .setCheck(null)
            .appendField("第1位(个)")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME_sr1");
        this.appendDummyInput()
            .appendField("扫描位")
            .appendField(new Blockly.FieldDropdown([["低四位(4-1)", "0"], ["高四位(8-5)", "1"], ["整8位(8-1)", "2"]]), "saomiao");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl(' https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1047&fromuid=96655 ');
    }
};
Blockly.Blocks['shumaguan_clear'] = {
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
        this.setHelpUrl(' https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1047&fromuid=96655 ');
    }
};
Blockly.Blocks['shumaguan_displayzhengshu'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("数码管第")
            .appendField(new Blockly.FieldNumber(1, 1, 8), "NAME")
            .appendField("位开始显示整数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl(' https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1047&fromuid=96655 ');
    }
};
Blockly.Blocks['shumaguan_displaybit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数码管指定位")
            .appendField(new Blockly.FieldNumber(1, 1, 8), "NAME");
        this.appendDummyInput()
            .appendField("显示")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["a", "10"], ["b", "11"], ["C", "12"], ["d", "13"], ["E", "14"], ["F", "15"], ["-", "16"], ["H", "18"], ["L", "19"], ["J", "20"], ["b", "21"], ["c", "22"], ["d", "23"], ["n", "24"], ["h", "25"], ["一", "26"], ["二", "27"], ["三", "28"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl(' https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1047&fromuid=96655 ');
    }
};
Blockly.Blocks['shumaguan_shaomiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数码管扫描1MS调用 详情右键帮助");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl(' https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1047&fromuid=96655 ');
    }
};
Blockly.Blocks['shumaguan_dian'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数码管指定第")
            .appendField(new Blockly.FieldNumber(1, 1, 8), "NAME");
        this.appendDummyInput()
            .appendField("位小数点")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(125);
        this.setTooltip('');
        this.setHelpUrl(' https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1047&fromuid=96655 ');
    }
};
