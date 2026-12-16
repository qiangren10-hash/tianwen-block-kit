Blockly.Blocks['bmp280_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("BMP280读取")
            .appendField(new Blockly.FieldDropdown([["气压", "Pressure"], ["温度", "Temperature"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['bmp280_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("BMP280初始化");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCL");
        this.appendValueInput("ADDR")
            .setCheck("Number")
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
