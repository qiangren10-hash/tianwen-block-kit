Blockly.Blocks['ina226_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("INA226初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.appendDummyInput()
            .appendField("设置采样电阻")
            .appendField(new Blockly.FieldNumber(10, 1, 1000), "DIANZU")
            .appendField("mΩ")
            .appendField("电流校准")
            .appendField(new Blockly.FieldNumber(0, -100, 100), "XIAO")
            .appendField("平均采样")
            .appendField(new Blockly.FieldDropdown([["1", "0x4000"], ["4", "0x4200"], ["16", "0x4400"], ["64", "0x4600"], ["128", "0x4800"], ["256", "0x4a00"], ["512", "0x4c00"], ["1024", "0x4e00"]]), "CAIY")
            .appendField("次")
            .appendField("电压转换时间")
            .appendField(new Blockly.FieldDropdown([["140µs", "0x0007"], ["204µs", "0x004f"], ["332µs", "0x0097"], ["588µs", "0x00df"], ["1.1ms", "0x0107"], ["2.1ms", "0x014f"], ["4.1ms", "0x0197"], ["8.2ms", "0x01df"]]), "ZHUANH");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1228&extra=');
    }
};
Blockly.Blocks['ina226_read_ivw'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("INA226读取")
            .appendField(new Blockly.FieldDropdown([["电流", "Current"], ["电压", "Voltage"], ["采样电阻电压", "Shunt_voltage"], ["功率", "Power"], ["设备ID", "ID"], ["功率校准参数", "CAL"], ["I*U计算功率", "Powerw"]]), "NAME");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1228&extra=');
    }
};
Blockly.Blocks['ina226_mah'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("INA226累计电量")
            .appendField("电量接收变量(float)")
            .appendField(new Blockly.FieldVariable("mah"), "MAH")
            .appendField("需要1MS调用一次本函数累计电量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1228&extra=');
    }
};
