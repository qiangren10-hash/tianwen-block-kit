Blockly.Blocks['asrpro_my_lina226'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(150);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
