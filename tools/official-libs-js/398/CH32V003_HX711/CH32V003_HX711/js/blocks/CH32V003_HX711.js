Blockly.Blocks['chv_hx711_read_count'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取HX711传感器数据");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("DT")
            .setCheck(null)
            .appendField("DT");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
