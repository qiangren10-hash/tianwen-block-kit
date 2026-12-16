Blockly.Blocks['stc8_printf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("打印IIC地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=502');
    }
};
Blockly.Blocks['stc8_iicsaomiao_iic'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=502');
    }
};
Blockly.Blocks['stc8_my_saomiao'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("扫描IIC");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(315);
        this.setTooltip('扫描IIC地址,有设备返回1');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=502');
    }
};
