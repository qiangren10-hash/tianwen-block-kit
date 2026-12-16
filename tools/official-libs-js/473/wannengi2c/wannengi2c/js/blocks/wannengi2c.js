Blockly.Blocks['dmaiicint'] = {
    init: function() {
        this.appendValueInput("dmai2caddr")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("dma-iic初始化")
            .appendField("设备地址");
        this.appendDummyInput()
            .appendField("  引脚")
            .appendField(new Blockly.FieldDropdown([["SCL-P15/SDA-P14", "0x80"], ["SCL-P25/SDA-P24", "0x90"], ["SCL-P32/SDA-P33", "0xB0"]]), "pinset");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_zhidu_nby'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("模拟iic直读数据到数组");
        this.appendValueInput("i2c_zhudizhi")
            .setCheck(null)
            .appendField("设备地址");
        this.appendValueInput("i2c_jicunqi")
            .setCheck(null)
            .appendField("寄存器");
        this.appendDummyInput()
            .appendField("数组名")
            .appendField(new Blockly.FieldTextInput("mylist"), "i2cshuzhu");
        this.appendValueInput("i2c_shuzhuchangdu")
            .setCheck(null)
            .appendField("长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_acks'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("iic返回ack");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_sends'] = {
    init: function() {
        this.appendValueInput("i2caddr")
            .setCheck(null)
            .appendField("iic发送  地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_start'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("iic起始信号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wniicdev_suoming'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("-------------------说明-----------------------");
        this.appendDummyInput()
            .appendField("默认SDA(P14),SCL(P15)跟随系统IIC设备");
        this.appendDummyInput()
            .appendField("用系统的模拟I(软件)IIC初始化自定义引脚");
        this.appendDummyInput()
            .appendField("为区分不同设备和正确使用，");
        this.appendDummyInput()
            .appendField("请“设备区分名”初始化、读、写要一致");
        this.setInputsInline(false);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wniic_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能驱动IIC初始化:设备区分名")
            .appendField(new Blockly.FieldTextInput("a1"), "initname");
        this.appendValueInput("sladdr")
            .setCheck(null)
            .appendField(" 设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wniic_du'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能i2c读")
            .appendField("设备区分名 ")
            .appendField(new Blockly.FieldTextInput("a1"), "duslaname");
        this.appendValueInput("dujicunaddr")
            .setCheck(null)
            .appendField("   寄存器地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wniic_xie'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("万能i2c写")
            .appendField("设备区分名")
            .appendField(new Blockly.FieldTextInput("a1"), "xieslaname");
        this.appendValueInput("xiejicunaddr")
            .setCheck(null)
            .appendField(" 寄存器地址 ");
        this.appendValueInput("xiejicunchar")
            .setCheck(null)
            .appendField(" 寄存器值 ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_nacks'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("iic返回nack");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_wait_acksrebak'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读iic等待ack信号(0对的)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_stop'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("iic停止信号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_zhixie_nby'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("模拟iic直写数组");
        this.appendValueInput("i2c_zhudizhi")
            .setCheck(null)
            .appendField("设备地址");
        this.appendValueInput("i2c_jicunqi")
            .setCheck(null)
            .appendField("寄存器地址");
        this.appendDummyInput()
            .appendField("数组名")
            .appendField(new Blockly.FieldTextInput("mylist"), "i2cshuzhu");
        this.appendValueInput("i2c_shuzhuchangdu")
            .setCheck(null)
            .appendField(" ")
            .appendField("数组长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_wait_acks'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("iic等待ack信号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dmaiiccon'] = {
    init: function() {
        this.appendValueInput("dmai2caddr")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("dma-iic功能配置")
            .appendField("缓存大小");
        this.appendValueInput("dmai2crtsize")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("总字节数(低8位)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dmaiicwrite'] = {
    init: function() {
        this.appendValueInput("dmai2caddr")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("dma-iic写数据")
            .appendField("寄存器地址");
        this.appendValueInput("dmai2crtsize")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField(" 多少个字节");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dmaiicread'] = {
    init: function() {
        this.appendValueInput("dmai2caddr")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("dma-iic读数据")
            .appendField("寄存器地址");
        this.appendValueInput("dmai2crtsize")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField(" 多少个字节");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dmaiicinterr24'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("iic处理中断")
            .appendField("(放I2C中断24)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dmaiicinterr13'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("dma-iic处理中断")
            .appendField("(放DMA_I2C中断13)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2c_read_byte_cbak'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("iic读数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
