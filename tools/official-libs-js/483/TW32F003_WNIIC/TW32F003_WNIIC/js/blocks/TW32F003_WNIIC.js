Blockly.Blocks['wniic_read_one_byte'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能IIC 读数据");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['wniic_write_one_byte'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能IIC 写数据");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("data")
            .setCheck(["Number", "String"])
            .appendField("数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['wniic_begin'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("万能IIC 初始化")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.appendDummyInput()
            .appendField("芯片型号")
            .appendField(new Blockly.FieldDropdown([["tw32f0xx", "_TW32F_"], ["ch32v0xx", "_CH32V_"], ["asr", "_ASR_PRO_"]]), "mcutype");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['wniic_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能IIC 读数据");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("tw_buf"), "read_buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['wniic_write'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能IIC 写数据");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("tw_buf"), "write_buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['wniic_twbuf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能IIC 初始化 数组")
            .appendField(new Blockly.FieldTextInput("tw_buf"), "write_buf");
        this.appendDummyInput()
            .appendField("[")
            .appendField(new Blockly.FieldTextInput("3"), "lenggs");
        this.appendDummyInput()
            .appendField("]")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8_t"], ["有符号8位整数", "int8_t"], ["字符或字母", "char"]]), "types");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
