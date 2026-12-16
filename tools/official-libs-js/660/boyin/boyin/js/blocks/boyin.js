Blockly.Blocks['bo_shen2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("播放语音");
        this.appendValueInput("arg2")
            .setCheck(null)
            .appendField("ID");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('使用时必须使用初始化块，返回字符串');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['bo_shen_int'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化")
            .appendField("语音播放ID块");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('初始化播报语音');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['bo_shen'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("播放语音");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("ID");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('播报指定的语音ID，使用时必须使用初始化块');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['bo_shen3'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("就地播报");
        this.appendValueInput("arg2")
            .setCheck(null)
            .appendField("ID：");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("是否播报完")
            .appendField(new Blockly.FieldDropdown([["是", "true"], ["否", "false"]]), "NAME");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("是否打断播报")
            .appendField(new Blockly.FieldDropdown([["是", "true"], ["否", "false"]]), "NAME2");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('使用时必须使用初始化块');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['bo_shen5'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("播报");
        this.appendValueInput("arg2")
            .setCheck("Number")
            .appendField("数字");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("播报模式")
            .appendField(new Blockly.FieldDropdown([["数值", "1"], ["号码", "0"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('只能报数字，号码，使用时必须使用初始化块');
        this.setHelpUrl('http://');
    }
};
