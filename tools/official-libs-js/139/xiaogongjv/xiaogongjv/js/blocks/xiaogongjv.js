Blockly.Blocks['jiegouti_1'] = {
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
Blockly.Blocks['return'] = {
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
Blockly.Blocks['shuzuming'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.setOutput(true, null);
        this.setColour(195);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['include_1'] = {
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
Blockly.Blocks['include_2'] = {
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
Blockly.Blocks['includ_6'] = {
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
Blockly.Blocks['wanneng_1'] = {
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
Blockly.Blocks['wanneng_2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("//输入代码"), "NAME");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wanneng_3'] = {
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
Blockly.Blocks['mingling'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("HC595_SCK"), "NAME")
            .appendField(";");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['minglinc'] = {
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
Blockly.Blocks['minglin'] = {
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
Blockly.Blocks['zijia_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "BIAN")
            .appendField(new Blockly.FieldVariable("i"), "LIAN");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zijia_2'] = {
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
Blockly.Blocks['zijia_3'] = {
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
Blockly.Blocks['zhushi_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("⬇⬇⬇ 注释：")
            .appendField(new Blockly.FieldTextInput("看这里^_^                                        "), "NAME");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zhushi_2'] = {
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
Blockly.Blocks['insertionsort_int'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("整数数组插入排序");
        this.appendValueInput("ARG1")
            .setCheck(null)
            .appendField("待排序数组");
        this.appendValueInput("ARG2")
            .setCheck("Number")
            .appendField("排序长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qudianya'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("STC8取ADC参考电压(供电电压)");
        this.setOutput(true, "Number");
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['adp_js'] = {
    init: function() {
        this.appendValueInput("yingjiao")
            .setCheck(null)
            .appendField("STC8读AD引脚");
        this.appendDummyInput()
            .appendField("采样")
            .appendField(new Blockly.FieldNumber(10, 6, 15), "cishu")
            .appendField("次计算平均值");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['adc_js1'] = {
    init: function() {
        this.appendValueInput("yingjiao")
            .setCheck(null)
            .appendField("STC8读ADC引脚电压");
        this.appendDummyInput();
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['kanmengou'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("STC8看门狗")
            .appendField(new Blockly.FieldDropdown([["2分频（主频20M时~39MS）", "0X38"], ["4分频（主频20M时~78MS）", "0X39"], ["8分频（主频20M时~157MS）", "0X3A"], ["16分频（主频20M时~315MS）v", "0X3B"], ["32分频（主频20M时~629MS）", "0X3C"], ["64分频（主频20M时~1.26S）", "0X3D"], ["128分频（主频20M时~2.52S）", "0X3E"], ["256分频（主频20M时~5.03S）", "0X3F"]]), "NAME1")
            .appendField("在溢出设定时间到前调用");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['diaodian_huanxin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("STC8定时掉电")
            .appendField(new Blockly.FieldNumber(1, 1, 16000), "NAME")
            .appendField("MS后原地唤醒");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uintwei_du'] = {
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
Blockly.Blocks['uintwei_xie'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("二进制数");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("的第");
        this.appendDummyInput()
            .appendField("位,写入")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"]]), "NAME2");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bian_liang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("item"), "NAME");
        this.setOutput(true, null);
        this.setColour(195);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uintwei_bxie1'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("变量");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("的第");
        this.appendDummyInput()
            .appendField("位,写1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uintwei_bxie0'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("变量");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("的第");
        this.appendDummyInput()
            .appendField("位,写0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bianliang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldNumber(1), "NAME");
        this.setOutput(true, "Number");
        this.setColour(195);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['float_char'] = {
    init: function() {
        this.appendValueInput("SHU")
            .setCheck(null)
            .appendField("数字");
        this.appendValueInput("XIAO")
            .setCheck(null)
            .appendField("转字符串 保留");
        this.appendDummyInput()
            .appendField("位小数 保存至")
            .appendField(new Blockly.FieldTextInput("mylist"), "SZU")
            .appendField("数组（字符型）")
            .appendField(new Blockly.FieldDropdown([["自动换行", "1"], ["不换行", "0"]]), "HHANG");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
