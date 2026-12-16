Blockly.Blocks['shou_fa_fa'] = {
    init: function() {
        this.appendValueInput("shoufa_zhi")
            .setCheck(null)
            .appendField("N位数据发(队列)    ")
            .appendField(new Blockly.FieldDropdown([[">>", ">>"], ["<<", "<<"], ["|", "|"], ["^", "^"], ["&", "&"]]), "shoufa_fuhao");
        this.appendValueInput("shoufa_zhi2")
            .setCheck(null)
            .appendField(new Blockly.FieldDropdown([[">>", ">>"], ["<<", "<<"], ["|", "|"], ["^", "^"], ["&", "&"]]), "shoufa_fuhao2");
        this.appendValueInput("shuzu_cd")
            .setCheck(null)
            .appendField("数组长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("16位以上数据收发初始化");
        this.appendDummyInput()
            .appendField("串口或无线可用");
        this.appendValueInput("imfashuzu")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("发送数组")
            .appendField(new Blockly.FieldDropdown([["8位无符号", "uint8"], ["16位无符号", "uint16"], ["32位无符号", "uint32"], ["8位有符号", "int8"], ["16位有符号", "int16"], ["32位有符号", "int32"], ["字符", "char"]]), "imfaxiala")
            .appendField("长度");
        this.appendValueInput("imshoushuzu")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("接收数组")
            .appendField(new Blockly.FieldDropdown([["8位无符号", "uint8"], ["16位无符号", "uint16"], ["32位无符号", "uint32"], ["8位有符号", "int8"], ["16位有符号", "int16"], ["32位有符号", "int32"], ["字符", "char"]]), "imshouxiala")
            .appendField("长度");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_fasz'] = {
    init: function() {
        this.appendValueInput("nweifasongsz")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("N位数据发送-数组长度");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_num'] = {
    init: function() {
        this.appendValueInput("nweifajia")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("加载N位数据存到变量")
            .appendField("-数值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_shou'] = {
    init: function() {
        this.appendValueInput("shoufa_zhi")
            .setCheck(null)
            .appendField("N位数据收(队列)")
            .appendField(" 执行符号")
            .appendField(new Blockly.FieldDropdown([[">>", ">>"], ["<<", "<<"], ["|", "|"], ["^", "^"], ["&", "&"]]), "shoufa_fuhao");
        this.appendValueInput("shuzu_cd")
            .setCheck(null)
            .appendField("数组长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_shuoming'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("说明：初始化-加载数值-队列-发送");
        this.appendDummyInput()
            .appendField("说明：接收队列-接收处理");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_jieshou'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("N位数据-接收处理");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_xtoa'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("数字转字符串存数组以便发送 ");
        this.appendDummyInput()
            .appendField("不同色是分开的");
        this.appendDummyInput()
            .appendField("同色图块一起使用");
        this.appendDummyInput()
            .appendField("数组名称")
            .appendField(new Blockly.FieldTextInput("men"), "NAME")
            .appendField("长度")
            .appendField(new Blockly.FieldTextInput("15"), "CD");
        this.appendValueInput("isnum")
            .setCheck(null)
            .appendField("----要转换的数字-----");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_xtoasz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("转换后的数组")
            .appendField(new Blockly.FieldTextInput("men"), "NAME");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
