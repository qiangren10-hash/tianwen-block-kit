Blockly.Blocks['vl53l0x_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("VL53L0X初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=262');
    }
};
Blockly.Blocks['vl53l0x_read_range_single_millimeters'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("VL53L0X读取测量结果");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=262');
    }
};
