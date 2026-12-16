Blockly.Blocks['yx69017_int'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("YX69017角度传感器初始化")
            .appendField("OUT");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['yx69017_juli'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("读YX69017角度传感器数据")
            .appendField("OUT");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
