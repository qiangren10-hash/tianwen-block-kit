Blockly.Blocks['read_iic_slave_reg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("读取IIC从机寄存器值  地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(60);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1519&page=1&extra=#pid4280');
    }
};
Blockly.Blocks['iic_slave_reg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("设置IIC从机寄存器  地址");
        this.appendValueInput("value")
            .setCheck(null)
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(60);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1519&page=1&extra=#pid4280');
    }
};
Blockly.Blocks['slave_iic_init'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("IIC从机初始化")
            .appendField("IIC从机地址");
        this.appendDummyInput()
            .appendField("IIC从机寄存器数量")
            .appendField(new Blockly.FieldTextInput("10"), "num");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(60);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1519&page=1&extra=#pid4280');
    }
};
