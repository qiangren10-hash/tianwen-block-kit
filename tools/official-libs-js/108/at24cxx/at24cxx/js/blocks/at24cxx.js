Blockly.Blocks['at24cxx_read_one_byte'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AT24CXX读数据");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['at24cxx_write_one_byte'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AT24CXX写数据");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['at24cxx_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AT24CXX初始化");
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
            .appendField("类型")
            .appendField(new Blockly.FieldDropdown([["AT24C02", "AT24C02"], ["AT24C01", "AT24C01"], ["AT24C04", "AT24C04"], ["AT24C08", "AT24C08"], ["AT24C16", "AT24C16"], ["AT24C32", "AT24C32"], ["AT24C64", "AT24C64"], ["AT24C128", "AT24C128"], ["AT24C256", "AT24C256"]]), "type");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['at24cxx_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AT24CXX读数据");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "read_buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['at24cxx_write'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AT24CXX写数据");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "write_buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
