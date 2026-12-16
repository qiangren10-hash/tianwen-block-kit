Blockly.Blocks['qmc6308_duid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc6308读ID");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qmc6308_soft_init'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("qmc6308初始化SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("ADDR")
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
Blockly.Blocks['qmc6308_dujiaodu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc6308读")
            .appendField(new Blockly.FieldDropdown([["角度x", "qmc6308_angle[0]"], ["角度y", "qmc6308_angle[1]"], ["角度z", "qmc6308_angle[2]"]]), "qmc6308_reads");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qmc6308_up_dat'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc6308刷新");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
