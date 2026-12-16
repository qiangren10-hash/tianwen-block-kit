Blockly.Blocks['vl53l0x_readrangesinglemillimeters'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("VL53L0X读取测量结果");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1214');
    }
};
