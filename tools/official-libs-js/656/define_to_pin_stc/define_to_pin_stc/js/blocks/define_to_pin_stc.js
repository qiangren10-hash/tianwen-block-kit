Blockly.Blocks['ifdefined'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("如果有宏定义")
            .appendField(new Blockly.FieldTextInput("LED1"), "NAME");
        this.appendStatementInput("ifdefs")
            .setCheck(null)
            .appendField("执行");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['guileikuang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("变量,宏,引脚")
            .appendField("--注释")
            .appendField(new Blockly.FieldTextInput("变量"), "bb")
            .appendField("----");
        this.appendStatementInput("gg")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['def_shuoming'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("说明：新建变量请注意变量名以防跟天问底层冲突");
        this.appendDummyInput()
            .appendField("然后在下方图形选择对应的变量与引脚");
        this.appendDummyInput()
            .appendField("归类框不参与任何代码和结构(请自己加注释)");
        this.appendDummyInput()
            .appendField("头文件的文件类型不懂的不要改，天问默认用的类型");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['define_define'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("变量名")
            .appendField(new Blockly.FieldVariable("IM_PIN"), "VAR");
        this.appendValueInput("PINP")
            .setCheck(null)
            .appendField(" 指向");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("LED灯"), "zhushii");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['define_include'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("头文件精准定位")
            .appendField(" 路径")
            .appendField(new Blockly.FieldTextInput("lib"), "lujing");
        this.appendDummyInput()
            .appendField("文件名")
            .appendField(new Blockly.FieldTextInput("delay"), "touwenjian");
        this.appendDummyInput()
            .appendField("类型")
            .appendField(new Blockly.FieldTextInput("h"), "leixing");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['guileikuang2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数据")
            .appendField("--注释")
            .appendField(new Blockly.FieldTextInput("放初始化或函数或重复运行"), "rr")
            .appendField("--");
        this.appendStatementInput("gg")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['define_include2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("头文件自定义");
        this.appendDummyInput()
            .appendField("文件名")
            .appendField(new Blockly.FieldTextInput("lib/delay.h"), "touwenjian");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['elsedefined'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("否则(放在宏定义如果里)");
        this.appendStatementInput("ifdefs")
            .setCheck(null)
            .appendField("执行");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
