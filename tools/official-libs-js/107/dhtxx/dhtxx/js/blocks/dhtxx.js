Blockly.Blocks['dhtxx_init'] = {
    init: function() {
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("DHTXX初始化类型")
            .appendField(new Blockly.FieldDropdown([["DHT11", "DHT11"], ["DHT21", "DHT21"], ["DHT22", "DHT22"]]), "type")
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=280');
    }
};
Blockly.Blocks['dhtxx_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DHTXX读取")
            .appendField(new Blockly.FieldDropdown([["温度", "temp"], ["湿度", "humidity"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=280');
    }
};
