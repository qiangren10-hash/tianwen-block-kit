Blockly.Blocks['mpu6050_read'] = {
    init: function() {
        this.appendValueInput("_")
            .appendField("读取")
            .appendField(new Blockly.FieldDropdown([["X轴", "AcX"], ["Y轴", "AcY"], ["Z轴", "AcZ"]]), "AXIS");
        this.setOutput(true, null);
        this.setColour(15);
        this.setTooltip('读取加速度值');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mpu6050_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("mpu6050初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
