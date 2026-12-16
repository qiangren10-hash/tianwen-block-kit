Blockly.Blocks['max6675_hardspi_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX6675初始化（硬件SPI）");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1254');
    }
};
Blockly.Blocks['max6675_softspi_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX6675初始化（软件SPI）");
        this.appendValueInput("SO")
            .setCheck(null)
            .appendField("SO");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1254');
    }
};
Blockly.Blocks['max6675_read_reg'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX6675读取原始数据");
        this.setOutput(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1254');
    }
};
Blockly.Blocks['max6675_read_temp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MAX6675读取温度");
        this.setOutput(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1254');
    }
};
