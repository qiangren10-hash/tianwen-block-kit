Blockly.Blocks['st7539_int'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7539 显示屏初始化 硬件I2C接口 命令地址为0x7c 数据地址为0x7e");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['st7539_writec'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7539 写入命令 硬件I2C接口");
        this.appendValueInput("icommand")
            .setCheck("Number")
            .appendField("参数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['st7539_writed'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7539 写入数据 硬件I2C接口");
        this.appendValueInput("idata")
            .setCheck("Number")
            .appendField("参数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['st7539_write_address'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7539 设置显示屏显示位置 硬件I2C");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("行");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("列");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['st7593_set_all'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7539 全屏显示点 硬件I2C");
        this.appendValueInput("b")
            .setCheck("Number")
            .appendField("字节");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['st7593_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7539 清屏 硬件I2C");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
