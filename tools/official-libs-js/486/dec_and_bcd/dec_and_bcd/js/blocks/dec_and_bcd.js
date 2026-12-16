Blockly.Blocks['bcd_to_dec'] = {
    init: function() {
        this.appendValueInput("btod")
            .setCheck(null)
            .appendField("进制10转16");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dec_to_bcd'] = {
    init: function() {
        this.appendValueInput("dtob")
            .setCheck(null)
            .appendField("进制16转10");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ascii_to_bcd'] = {
    init: function() {
        this.appendValueInput("btod")
            .setCheck(null)
            .appendField("进制ASCII转16");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bcd_to_ascii'] = {
    init: function() {
        this.appendValueInput("btod")
            .setCheck(null)
            .appendField("进制16转ASCII");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
