Blockly.Blocks['tongdao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["A0", "0"], ["A1", "1"], ["A2", "2"], ["A3", "3"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=502');
    }
};
Blockly.Blocks['stc_ads1115init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ads1115初始化");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=502');
    }
};
Blockly.Blocks['stc_ads1115_getad'] = {
    init: function() {
        this.appendValueInput("ch")
            .setCheck(null)
            .appendField("读取通道");
        this.appendDummyInput()
            .appendField("ADC值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=502');
    }
};
Blockly.Blocks['stc_ads1115_dianya'] = {
    init: function() {
        this.appendValueInput("ch")
            .setCheck(null)
            .appendField("读取通道");
        this.appendDummyInput()
            .appendField("电压值（浮点数mv）");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(240);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=502');
    }
};
