Blockly.Blocks['ca_get_sum'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取")
            .appendField(new Blockly.FieldDropdown([["累加和", "sum"], ["CRC8(0X07)", "crc8_A"], ["CRC8", "crc8"], ["CRC8(0xBA)", "crc8_BA"], ["CRC16", "crc16"], ["CRC32", "crc32"], ["djb2", "djb2"]]), "algorithm")
            .appendField("校验");
        this.appendValueInput("ptr")
            .setCheck(["String", "Array"])
            .appendField("数组");
        this.appendValueInput("size")
            .setCheck("Number")
            .appendField("长度");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(180);
        this.setTooltip('描述: 常用算法校验\n参数: 需要校验的数据缓存，长度\n返回: 错误代码');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
