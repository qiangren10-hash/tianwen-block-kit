Blockly.Blocks['dmx512_init'] = {
    init: function() {
        this.appendValueInput("rxd")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("RX");
        this.appendValueInput("txd")
            .setCheck(null)
            .appendField("TX");
        this.appendValueInput("band")
            .setCheck(null)
            .appendField(" 波特率");
        this.appendValueInput("timer")
            .setCheck(null)
            .appendField("定时器");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('DMX标准协议，RS485灯光');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fdde'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
