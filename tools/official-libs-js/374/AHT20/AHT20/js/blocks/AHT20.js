Blockly.Blocks['aht_status_f'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("如果值为0x80(或128)即工作");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['read_status'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取AHT20状态")
            .appendField("读得为0x18或24");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['aht_rst_int'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("aht20重新初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['aht20_while_cptp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AHT20刷新")
            .appendField(new Blockly.FieldDropdown([["(原始)", "AHT20_Read_CTdata(CT_data); "], ["(校准)", "AHT20_Read_CTdata_crc(CT_data);"]]), "aht_red_crc");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['aht20_init_f'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("aht20初始化");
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
Blockly.Blocks['aht20_read_wenshi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AHT20读")
            .appendField(new Blockly.FieldDropdown([["温度", "tp1"], ["湿度", "cp1"]]), "aht_read_");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['read_cal_enable'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询cal enable ----")
            .appendField("1使能，0没使能");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
