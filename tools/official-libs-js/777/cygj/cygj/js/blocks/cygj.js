Blockly.Blocks['ys_us_jq'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("24M");
        this.appendValueInput("yc")
            .setCheck(null)
            .appendField("延时1+");
        this.appendDummyInput();
        this.appendDummyInput()
            .appendField("个指令周期(0-255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(300);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ys_us'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("24M");
        this.appendValueInput("ys")
            .setCheck(null)
            .appendField("延时");
        this.appendDummyInput()
            .appendField("个1微秒(0-65536)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(300);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wanneng1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("//输入代码"), "NAME");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zijia_a'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "BIAN")
            .appendField(new Blockly.FieldVariable("i"), "LIAN");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zijia_c'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "BIAN")
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "LIAN");
        this.setOutput(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zijia_b'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("i"), "BIAN")
            .appendField(new Blockly.FieldDropdown([["++", "++"], ["--", "--"]]), "LIAN");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bianliang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldNumber(0), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(195);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
