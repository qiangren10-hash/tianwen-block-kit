Blockly.Blocks['asr_ds18b20_init'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("DS18B20模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=624');
    }
};
Blockly.Blocks['asr_ds18b20_readtemperature'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("DS18B20读取温度在");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=624');
    }
};
