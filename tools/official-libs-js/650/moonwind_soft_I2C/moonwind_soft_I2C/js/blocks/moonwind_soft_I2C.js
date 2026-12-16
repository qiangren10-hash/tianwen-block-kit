Blockly.Blocks['moonwind_ksoftiic_restart'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("软件I2C发送重复起始信号");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCL");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["写", "KI2C_WRITE"], ["读", "KI2C_READ"]]), "read_or_write");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['moonwind_ksoftiic_start'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("软件I2C发送起始信号");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCL");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["写", "KI2C_WRITE"], ["读", "KI2C_READ"]]), "read_or_write");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['moonwind_ksoftiic_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("软件I2C初始化");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['moonwind_ksoftiic_stop'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("软件I2C发送停止信号");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['moonwind_ksoftiic_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("软件I2C读数据");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCL");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["应答", "0"], ["非应答", "1"]]), "last");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['moonwind_ksoftiic_write'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("软件I2C写数据");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCL");
        this.appendValueInput("value")
            .setCheck("Number")
            .appendField("数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
