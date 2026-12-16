Blockly.Blocks['kalmaninittt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("卡尔曼滤波初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(255);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
Blockly.Blocks['kalmanruntt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("循环更新卡尔曼滤波");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(255);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
Blockly.Blocks['kalmanzuobiaosta'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读卡尔曼")
            .appendField(new Blockly.FieldDropdown([["状态x", "krmstate.x"], ["状态y", "krmstate.y"], ["状态z", "krmstate.z"], ["卡尔曼", "krm_z[krm_i]"]]), "krmm");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(255);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
Blockly.Blocks['kalmanzuobiaoxyz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("卡尔曼读传感器");
        this.appendValueInput("X")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("保存到")
            .appendField(new Blockly.FieldDropdown([["x", "x"], ["y", "y"], ["z", "z"]]), "krmmr")
            .appendField("以解算");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(255);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
