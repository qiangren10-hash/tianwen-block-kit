Blockly.Blocks['mlx90614_init'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("MLX90614 红外测温传感器初始化 SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mlx90614_get_temp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MLX90614红外测温传感器 ")
            .appendField(new Blockly.FieldDropdown([["目标物体温度(℃)", "readTobj1()"], ["周围环境温度(℃)", "readTa()"]]), "temp");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
