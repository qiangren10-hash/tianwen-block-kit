Blockly.Blocks['spl06_readpid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("spl06读id(返回：十六0x10/十16)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['k_wendu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("打开温度(默认已开)")
            .appendField(new Blockly.FieldDropdown([["温度", "0x02"], ["气压", "0x01"]]), "spldakai");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['spl06_while'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SPL06读数据(执行)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['spl06_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SPL06初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['spl06_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SPL06读")
            .appendField(new Blockly.FieldDropdown([["气压", "spl0601_get_pressure()"], ["温度", "spl0601_get_temperature()"], ["高度", "spl06_gaodu(spl0601_get_pressure())"]]), "splreadall");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['k_continuou'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("spl连续模式(放初始化，默认已开)")
            .appendField(new Blockly.FieldDropdown([["开启温度和气压", "DOU_LIANXU"], ["开启温度", "WENDU_LIANXU"], ["开启气压", "QIYA_LIANXU"], ["关闭传感器", "QIYA_MOSHI"], ["重启", "SPL06_REST_REG"]]), "splmodes");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
