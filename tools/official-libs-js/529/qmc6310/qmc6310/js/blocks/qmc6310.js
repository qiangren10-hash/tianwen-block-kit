Blockly.Blocks['qmc6310_duid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc6310读ID");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qmc6310_soft_init'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("qmc6310初始化SDA");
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
Blockly.Blocks['qmc6310_dujiaodu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc6310读")
            .appendField(new Blockly.FieldDropdown([["角度x", "QMC6310_angle[0]"], ["角度y", "QMC6310_angle[1]"], ["角度z", "QMC6310_angle[2]"]]), "qmc6310_reads");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['qmc6310_up_dat'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc6310刷新");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
