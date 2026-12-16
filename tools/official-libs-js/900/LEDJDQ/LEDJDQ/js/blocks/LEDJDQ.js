Blockly.Blocks['asr_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LED继电器")
            .appendField(new Blockly.FieldDropdown([["开", "1"], ["关", "0"]]), "led1");
        this.appendValueInput("ARG1")
            .setCheck(null)
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
