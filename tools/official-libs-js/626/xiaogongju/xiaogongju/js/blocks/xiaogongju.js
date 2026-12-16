Blockly.Blocks['wt_bian_liang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("item"), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_jiegouti_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldVariable("item"), "JGM")
            .appendField("为结构体")
            .appendField(new Blockly.FieldTextInput("STRUCT"), "JGL")
            .appendField("初始成员值为")
            .appendField(new Blockly.FieldTextInput("0,0"), "ZHI");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_return'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("函数退出并返回");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_include_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("#include   \"")
            .appendField(new Blockly.FieldTextInput("delay"), "NAME")
            .appendField(".h\"");
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_include_2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("#include   <")
            .appendField(new Blockly.FieldTextInput("delay"), "NAME")
            .appendField(".h>");
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_includ_6'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("#define   ")
            .appendField(new Blockly.FieldTextInput("HC595_SCK"), "NAME")
            .appendField(new Blockly.FieldTextInput("P4_4"), "NAME1");
        this.setInputsInline(true);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_wanneng'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("//输入代码"), "NAME");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_wanneng1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("//输入代码"), "NAME");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_wanneng2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("HC595_SCK"), "NAME");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("=");
        this.appendDummyInput()
            .appendField(";");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_minglinc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("lcd12864_init_drawing"), "NAME")
            .appendField("(")
            .appendField(new Blockly.FieldTextInput("uint8 x, uint8 y"), "NAME1")
            .appendField(")");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_minglin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("lcd12864_init_drawing"), "NAME")
            .appendField("(")
            .appendField(new Blockly.FieldTextInput("uint8 x, uint8 y"), "NAME1")
            .appendField(");");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_zijia_a'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "BIAN")
            .appendField(new Blockly.FieldVariable("i"), "LIAN");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_zijia_c'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "BIAN")
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "LIAN");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_zijia_b'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "BIAN")
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "LIAN");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_zhushi_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("↓↓↓注释：")
            .appendField(new Blockly.FieldTextInput("看这里^_^                                        "), "NAME");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_zhushi_2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("//===========================")
            .appendField(new Blockly.FieldTextInput("函数分隔"), "NAME")
            .appendField("===========================");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_uintwei_du'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("读二进制数");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("的第");
        this.appendDummyInput()
            .appendField("位");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_uintwei_xie'] = {
    init: function() {
        this.appendValueInput("SHU")
            .setCheck(null)
            .appendField("计算二进制数");
        this.appendValueInput("WEI")
            .setCheck(null)
            .appendField("的第");
        this.appendDummyInput()
            .appendField("位,写入")
            .appendField(new Blockly.FieldDropdown([["0", " & (~(0x0001<<"], ["1", "| ((0x0001<<"]]), "FU")
            .appendField("后的值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_uintwei_bxie'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("变量");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("的第");
        this.appendDummyInput()
            .appendField("位,写")
            .appendField(new Blockly.FieldDropdown([["0", "&= (~(0x0001<<"], ["1", " |= ((0x0001<<"]]), "FU");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wt_zijia_d'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null);
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["+=", "+="], ["-=", "-="], ["*=", "*="], ["/=", "/="], ["&=", "&="], ["|=", "|="], ["!=", "!="], ["<<=", "<<="], [">>=", ">>="]]), "LIAN");
        this.appendValueInput("CAN")
            .setCheck(null);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
