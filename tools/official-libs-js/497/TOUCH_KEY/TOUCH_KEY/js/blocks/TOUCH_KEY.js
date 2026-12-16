Blockly.Blocks['tk_per'] = {
    init: function() {
        this.appendValueInput("PER")
            .setCheck(null)
            .appendField("触摸范围百分比")
            .appendField(new Blockly.FieldDropdown([["TK0", "0"], ["TK1", "1"], ["TK2", "2"], ["TK3", "3"], ["TK4", "4"], ["TK5", "5"], ["TK6", "6"], ["TK7", "7"], ["TK8", "8"], ["TK9", "9"], ["TK10", "10"], ["TK11", "11"], ["TK12", "12"], ["TK13", "13"], ["TK14", "14"], ["TK15", "15"]]), "PERER");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tk_count'] = {
    init: function() {
        this.appendValueInput("countt")
            .setCheck("Boolean")
            .appendField("触摸按键计数（不自动清零）")
            .appendField(new Blockly.FieldDropdown([["TK0", "0"], ["TK1", "1"], ["TK2", "2"], ["TK3", "3"], ["TK4", "4"], ["TK5", "5"], ["TK6", "6"], ["TK7", "7"], ["TK8", "8"], ["TK9", "9"], ["TK10", "10"], ["TK11", "11"], ["TK12", "12"], ["TK13", "13"], ["TK14", "14"], ["TK15", "15"]]), "jishu")
            .appendField("写1清零");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tk_readkey'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("判断触摸按键状态")
            .appendField(new Blockly.FieldDropdown([["TK0", "0"], ["TK1", "1"], ["TK2", "2"], ["TK3", "3"], ["TK4", "4"], ["TK5", "5"], ["TK6", "6"], ["TK7", "7"], ["TK8", "8"], ["TK9", "9"], ["TK10", "10"], ["TK11", "11"], ["TK12", "12"], ["TK13", "13"], ["TK14", "14"], ["TK15", "15"]]), "key");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tk_recall'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("触摸回调函数(10ms调用一次)")
            .appendField(new Blockly.FieldDropdown([["TK0", "0"], ["TK1", "1"], ["TK2", "2"], ["TK3", "3"], ["TK4", "4"], ["TK5", "5"], ["TK6", "6"], ["TK7", "7"], ["TK8", "8"], ["TK9", "9"], ["TK10", "10"], ["TK11", "11"], ["TK12", "12"], ["TK13", "13"], ["TK14", "14"], ["TK15", "15"]]), "recal");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tk_regulate'] = {
    init: function() {
        this.appendValueInput("regulate")
            .setCheck("Number")
            .appendField("触摸按键灵敏度")
            .appendField(new Blockly.FieldDropdown([["TK0", "0"], ["TK1", "1"], ["TK2", "2"], ["TK3", "3"], ["TK4", "4"], ["TK5", "5"], ["TK6", "6"], ["TK7", "7"], ["TK8", "8"], ["TK9", "9"], ["TK10", "10"], ["TK11", "11"], ["TK12", "12"], ["TK13", "13"], ["TK14", "14"], ["TK15", "15"]]), "linmi");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tk_init'] = {
    init: function() {
        this.appendStatementInput("NAME")
            .appendField("触摸模块初始化");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tk_gpio'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("触摸引脚")
            .appendField(new Blockly.FieldDropdown([["TK0", "TK_0"], ["TK1", "TK_1"], ["TK2", "TK_2"], ["TK3", "TK_3"], ["TK4", "TK_4"], ["TK5", "TK_5"], ["TK6", "TK_6"], ["TK7", "TK_7"], ["TK8", "TK_8"], ["TK9", "TK_9"], ["TK10", "TK_10"], ["TK11", "TK_11"], ["TK12", "TK_12"], ["TK13", "TK_13"], ["TK14", "TK_14"], ["TK15", "TK_15"]]), "io");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
