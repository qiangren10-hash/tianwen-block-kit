Blockly.Blocks['spl_shuoming'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("spl06硬件IIC说明");
        this.appendDummyInput()
            .appendField("PID返回值：十六进制0x16,十进制10");
        this.setInputsInline(false);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['har_spl06_while'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SPL06读数据(放执行)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['har_spl06_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SPL06初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['har_spl06_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SPL06温度")
            .appendField(new Blockly.FieldDropdown([["温度", "spl0601_get_temperature()"], ["气压", "spl0601_get_pressure()"], ["高度", "spl06_gaodu(spl0601_get_pressure())"], ["ID", "spl0601_read(SPL_PID)"]]), "readwdqy");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
