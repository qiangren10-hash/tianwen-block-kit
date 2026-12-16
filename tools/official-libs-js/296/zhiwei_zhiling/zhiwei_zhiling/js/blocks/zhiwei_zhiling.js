Blockly.Blocks['zhi_1'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null);
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("置1")
            .appendField("位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('位是16进制写法，例如0x01表示最低位，0xff表示8个位');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zhi_0'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null);
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("置0")
            .appendField("位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('位是16进制写法，例如0x01表示最低位，0xff表示8个位');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
