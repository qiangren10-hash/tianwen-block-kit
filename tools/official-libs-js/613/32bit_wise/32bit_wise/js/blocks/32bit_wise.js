Blockly.Blocks['sub_wise'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("变量");
        this.appendDummyInput()
            .appendField(" -- ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['add_wise'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("变量");
        this.appendDummyInput()
            .appendField(" ++ ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['and_wise'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "i");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("&=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['or_wise'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "i");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("|=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['and_ope'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("&=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['or_ope'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("|=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['add_ope'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("+=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sub_ope'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("");
        this.appendValueInput("NAME1")
            .setCheck(null)
            .appendField("-=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
