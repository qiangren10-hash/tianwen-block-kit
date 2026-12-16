Blockly.Blocks['tof250_iic_getdist'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获得TOF250距离")
            .appendField("I2C");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
