Blockly.Blocks['ds18b20_read'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("DS18B20读取温度在");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1201');
    }
};
