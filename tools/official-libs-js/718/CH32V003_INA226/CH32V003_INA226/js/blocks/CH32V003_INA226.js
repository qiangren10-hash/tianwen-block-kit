Blockly.Blocks['ina226_int'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("INA226 初始化");
        this.appendDummyInput()
            .appendField("平均值取样数量")
            .appendField(new Blockly.FieldDropdown([["1", "0x0000"], ["4", "0x0200"], ["16", "0x0400"], ["64", "0x0600"], ["128", "0x0800"], ["256", "0x0a00"], ["512", "0x0c00"], ["1024", "0x0e00"]]), "Configuration_AVG");
        this.appendDummyInput()
            .appendField("电压取样时间")
            .appendField(new Blockly.FieldDropdown([["1.1 ms", "0x0100"], ["140 µs", "0x0000"], ["204 µs", "0x0040"], ["332 µs", "0x0080"], ["588 µs", "0x00c0"], ["2.116 ms", "0x0140"], ["4.156 ms", "0x0180"], ["8.244 ms", "0x01c0"]]), "Configuration_VBUSCT");
        this.appendDummyInput()
            .appendField("电流差分电压取样时间")
            .appendField(new Blockly.FieldDropdown([["1.1 ms", "0x0020"], ["140 µs", "0x0000"], ["204 µs", "0x0008"], ["332 µs", "0x0010"], ["588 µs", "0x0018"], ["2.116 ms", "0x0028"], ["4.156 ms", "0x0030"], ["8.244 ms", "0x0038"]]), "Configuration_VSHCT");
        this.appendDummyInput()
            .appendField("工作模式")
            .appendField(new Blockly.FieldDropdown([["Shunt and Bus, Continuous", "7"], ["Shutdown", "0"], ["Shunt Voltage, Triggered", "1"], ["Bus Voltage, Triggered", "2"], ["Shunt and Bus, Triggered", "3"], ["Shutdown2", "4"], ["Shunt Voltage, Continuous", "5"], ["Bus Voltage, Continuous", "6"]]), "Configuration_Mode");
        this.appendDummyInput()
            .appendField("取样电阻  参数")
            .appendField(new Blockly.FieldDropdown([["R005", "1024"], ["R001", "5120"], ["R002", "2560"], ["R010", "512"], ["R020", "256"]]), "Calibration_data");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['ina226_writedata'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("INA226 写入两个字节数据");
        this.appendDummyInput()
            .appendField("寄存器")
            .appendField(new Blockly.FieldDropdown([["Configuration", "0x00"], ["Shunt_Voltage", "0x01"], ["Bus_Voltage", "0x02"], ["Power", "0x03"], ["Current", "0x04"], ["Calibration", "0x05"]]), "Regaddr");
        this.appendValueInput("RegData")
            .setCheck("Number")
            .appendField("16位数据");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['ina226_readdata'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("INA226 读出两个字节数据");
        this.appendDummyInput()
            .appendField("寄存器")
            .appendField(new Blockly.FieldDropdown([["Bus_Voltage", "0x02"], ["Configuration", "0x00"], ["Shunt_Voltage", "0x01"], ["Power", "0x03"], ["Current", "0x04"], ["Calibration", "0x05"], ["Mask/Enable", "0x06"], ["Alert Limit", "0x07"], ["Manufacturer ID", "0xfe"], ["Die ID", "0xff"]]), "Regaddr");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['ina226_mode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("INA226 工作模式设定");
        this.appendDummyInput()
            .appendField("模式")
            .appendField(new Blockly.FieldDropdown([["Shunt and Bus, Continuous", "7"], ["Shutdown", "0"], ["Shunt Voltage, Triggered", "1"], ["Bus Voltage, Triggered", "2"], ["Shunt and Bus, Triggered", "3"], ["Shutdown2", "4"], ["Shunt Voltage, Continuous", "5"], ["Bus Voltage, Continuous", "6"]]), "Configuration_Mode");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['ina226_address_set'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化设置INA226  地址为");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("0x80"), "addr");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
