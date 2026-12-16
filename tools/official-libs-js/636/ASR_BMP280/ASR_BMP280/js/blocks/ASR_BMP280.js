Blockly.Blocks['bmp280_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("BMP280读取")
            .appendField(new Blockly.FieldDropdown([["气压(pa)", "Pressure"], ["温度(℃)", "Temperature"], ["海拔(M)", "Altitude"], ["沸点(℃)", "Point"], ["ID", "sensorID"]]), "state");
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
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199&highlight=BMP280');
    }
};
