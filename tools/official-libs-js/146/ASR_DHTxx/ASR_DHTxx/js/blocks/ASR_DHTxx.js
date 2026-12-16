Blockly.Blocks['asr_dhtxx_init'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("DHTXX初始化类型")
            .appendField(new Blockly.FieldDropdown([["DHT11", "DHT11"], ["DHT21", "DHT21"], ["DHT22", "DHT22"]]), "type")
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=626');
    }
};
Blockly.Blocks['asr_dhtxx_readtemperature'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("DHTXX读取温度")
            .appendField(new Blockly.FieldDropdown([["℃", "0"], ["℉", "1"]]), "Scale")
            .appendField("在");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=626');
    }
};
Blockly.Blocks['asr_dhtxx_readhumidity'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("DHTXX读取湿度在");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=626');
    }
};
