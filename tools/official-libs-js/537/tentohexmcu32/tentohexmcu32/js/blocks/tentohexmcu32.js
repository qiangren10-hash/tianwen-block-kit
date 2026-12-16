Blockly.Blocks['shou_fa_fa32'] = {
    init: function() {
        this.appendValueInput("shoufa_zhi")
            .setCheck(null)
            .appendField("N位数据发(队列)")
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
Blockly.Blocks['shou_fa_init32'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("16位以上数据收发初始化");
        this.appendDummyInput()
            .appendField("串口或无线可用");
        this.appendValueInput("imfashuzu")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("发送数组")
            .appendField(new Blockly.FieldDropdown([["8位无符号", "uint8_t"], ["16位无符号", "uint16_t"], ["32位无符号", "uint32_t"], ["8位有符号", "int8_t"], ["16位有符号", "int16_t"], ["32位有符号", "int32_t"], ["字符", "char"]]), "imfaxiala")
            .appendField("长度");
        this.appendValueInput("imshoushuzu")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("接收数组")
            .appendField(new Blockly.FieldDropdown([["8位无符号", "uint8_t"], ["16位无符号", "uint16_t"], ["32位无符号", "uint32_t"], ["8位有符号", "int8_t"], ["16位有符号", "int16_t"], ["32位有符号", "int32_t"], ["字符", "char"]]), "imshouxiala")
            .appendField("长度");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shou_fa_fas32'] = {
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
Blockly.Blocks['shou_fa_num32'] = {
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
Blockly.Blocks['shou_fa_shou32'] = {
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
Blockly.Blocks['shou_fa_shuoming32'] = {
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
Blockly.Blocks['shou_fa_jieshou32'] = {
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
