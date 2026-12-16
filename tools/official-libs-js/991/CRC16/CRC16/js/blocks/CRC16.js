Blockly.Blocks['crc_16'] = {
    init: function() {
        this.appendValueInput("data")
            .setCheck("Array")
            .appendField("CRC16校验 待校验数据数组");
        this.appendValueInput("len")
            .setCheck("Number")
            .appendField("数据长度(字节)");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('CRC16 Modbus，输入数组、长度，返回16位校验值');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
