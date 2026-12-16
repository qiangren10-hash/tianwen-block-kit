Blockly.Blocks['setvolumemode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置音量模式")
            .appendField(new Blockly.FieldDropdown([["轻柔", "SOFT"], ["中等", "MEDIUM"], ["最小", "MIN"]]), "mode");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('选择音量模式：轻柔/中等/最大/最小');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
