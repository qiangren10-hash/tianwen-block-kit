Blockly.Blocks['da213b_duid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("da213b读ID");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['da213b_soft_init'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("da213b初始化SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("DA213B_addr")
            .setCheck(null)
            .appendField("地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['da213b_dujiaodu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("da213b读")
            .appendField(new Blockly.FieldDropdown([["角度x", " da213b_xyz[(int)(0)]"], ["角度y", "da213b_xyz[(int)(1)]"], ["角度z", "da213b_xyz[(int)(2)]"], ["校准角度x", " difff_cali_item[(int)(0)]"], ["校准角度y", " difff_cali_item[(int)(1)]"], ["校准角度z", "difff_cali_item[(int)(2)]"]]), "da213b_reads");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['da213b_guanbi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("关闭da213b");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['da213b_dakai'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("打开da213b");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['da213b_up_dat'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("da213b校准并刷新");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
