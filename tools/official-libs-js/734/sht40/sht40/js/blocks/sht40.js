Blockly.Blocks['sht40'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck("Number")
            .appendField("SHT40模块初始化")
            .appendField("SDA");
        this.appendValueInput("PIN1")
            .setCheck("Number")
            .appendField("SCL");
        this.appendValueInput("wd")
            .setCheck(null)
            .appendField("温度变量");
        this.appendValueInput("sd")
            .setCheck(null)
            .appendField("湿度变量");
        this.appendValueInput("sj")
            .setCheck("Number")
            .appendField("执行间隔(毫秒)");
        this.appendStatementInput("NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
