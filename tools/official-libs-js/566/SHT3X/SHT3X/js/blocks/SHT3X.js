Blockly.Blocks['bsp_sht3xsoftreset'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SHT3x软复位");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
Blockly.Blocks['sht3x_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SHT3X初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendDummyInput()
            .appendField("设备地址")
            .appendField(new Blockly.FieldDropdown([["0x44(ADDR低电平)", "0x44"], ["0x45(ADDR高电平)", "0x45"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
Blockly.Blocks['bsp_sht3xgettempandhumi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SHT3X读取 用(float)变量")
            .appendField(new Blockly.FieldVariable("wendu"), "WEN")
            .appendField("接收温度 ")
            .appendField(new Blockly.FieldVariable("shidu"), "SHI")
            .appendField("接收湿度")
            .appendField(new Blockly.FieldDropdown([["非阻塞模式", "MODE_POLLING"], ["阻塞模式", "MODE_CLKSTRETCH"]]), "MOSHI")
            .appendField(new Blockly.FieldDropdown([["重复周期低", "REPEATAB_LOW"], ["重复周期中", "REPEATAB_MEDIUM"], ["重复周期高", "REPEATAB_HIGH"]]), "ZHOUQI")
            .appendField("超时时间")
            .appendField(new Blockly.FieldNumber(100, 10, 1000), "CHAOSHI")
            .appendField("MS");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
Blockly.Blocks['bsp_sht3xstartperiodicmeasurment'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SHT3x内部定期采集模式设置 ")
            .appendField(new Blockly.FieldDropdown([["重复周期低", "REPEATAB_LOW"], ["重复周期中", "REPEATAB_MEDIUM"], ["重复周期高", "REPEATAB_HIGH"]]), "ZHOUQI")
            .appendField(new Blockly.FieldDropdown([["采集频率0.5HZ", "FREQUENCY_HZ5"], ["采集频率1HZ", "FREQUENCY_1HZ"], ["采集频率2HZ", "FREQUENCY_2HZ"], ["采集频率4HZ", "FREQUENCY_4HZ"], ["采集频率10HZ", "FREQUENCY_10HZ"]]), "PINGLV");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
Blockly.Blocks['bsp_sht3xreadmeasurementbuffer'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SHT3x读取定期采集的温湿度")
            .appendField("用(float)变量")
            .appendField(new Blockly.FieldVariable("wendu"), "WEN")
            .appendField("接收温度 ")
            .appendField(new Blockly.FieldVariable("shidu"), "SHI")
            .appendField("接收湿度");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
