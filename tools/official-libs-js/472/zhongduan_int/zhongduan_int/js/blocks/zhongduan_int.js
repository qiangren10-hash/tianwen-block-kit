Blockly.Blocks['int_tim'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器中断")
            .appendField(new Blockly.FieldDropdown([["定时器0", "1"], ["定时器1", "3"], ["定时器2", "12"], ["定时器3", "19"], ["定时器4", "20"]]), "tt_tim");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zhongduan_int'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("自定义中断_名称")
            .appendField(new Blockly.FieldTextInput("dingshi_0"), "zhongduan_int_name");
        this.appendValueInput("zhongduan_int_num")
            .setCheck(null)
            .appendField(" ");
        this.appendValueInput("zhongduan_int_using")
            .setCheck(null)
            .appendField(" ")
            .appendField("寄存器组");
        this.appendStatementInput("zhongduan_int_run")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_uart'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("串口中断")
            .appendField(new Blockly.FieldDropdown([["串口1", "4"], ["串口2", "8"], ["串口3", "17"], ["串口", "18"]]), "tt_uart");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_adc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ADC中断")
            .appendField(new Blockly.FieldDropdown([["ADC", "5"]]), "tt_adc");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_gpio'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("外部引脚中断")
            .appendField(new Blockly.FieldDropdown([["P32中断0", "0"], ["P33中断1", "2"], ["P36中断2", "10"], ["P37中断3", "11"], ["P30中断4", "16"], ["P1端口中断", "38"], ["P2端口中断", "39"], ["P3端口中断", "40"], ["P4端口中断", "41"], ["P5端口中断", "42"], ["P6端口中断", "43"], ["P7端口中断", "44"]]), "tt_gpio");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_lvd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LVD中断")
            .appendField(new Blockly.FieldDropdown([["LVD", "0"]]), "tt_lvd");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_pwma'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("pwm中断")
            .appendField(new Blockly.FieldDropdown([["pwmA中断1", "7"], ["pwmA中断2", "26"], ["pwmB中断1", "27"]]), "tt_pwm");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_spi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SPI中断")
            .appendField(new Blockly.FieldDropdown([["SPI", "9"]]), "tt_spi");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_cmp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("CMP中断")
            .appendField(new Blockly.FieldDropdown([["cmp", "21"]]), "tt_cmp");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_iic'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("I2C-I2S中断")
            .appendField(new Blockly.FieldDropdown([["I2C", "24"], ["I2S", "62"]]), "tt_i2c");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_usb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("USB中断")
            .appendField(new Blockly.FieldDropdown([["usb", "24"]]), "tt_usb");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_c_l'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("总线中断")
            .appendField(new Blockly.FieldDropdown([["CANBUS1", "28"], ["CANBUS2", "29"], ["LINBUS", "30"]]), "tt_cl");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_rtc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RTC中断")
            .appendField(new Blockly.FieldDropdown([["RTC", "36"]]), "tt_rtc");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_gpio'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("外部引脚中断")
            .appendField(new Blockly.FieldDropdown([["P32中断0", "0"], ["P33中断1", "2"], ["P36中断2", "10"], ["P37中断3", "11"], ["P30中断4", "16"], ["P1端口中断", "38"], ["P2端口中断", "39"], ["P3端口中断", "40"], ["P4端口中断", "41"], ["P5端口中断", "42"], ["P6端口中断", "43"], ["P7端口中断", "44"]]), "tt_tim");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_dma'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DMA中断")
            .appendField(new Blockly.FieldDropdown([["ADC", "48"], ["SPI", "49"], ["UR1T", "50"], ["UR1R", "51"], ["UR2T", "52"], ["UR2R", "53"], ["UR3T", "54"], ["UR3R", "55"], ["UR4T", "56"], ["UR4R", "57"], ["LCM", "58"], ["I2C_T", "60"], ["I2C_R", "61"], ["I2S_T", "63"], ["I2S_R", "64"], ["M2M", "47"]]), "tt_dma");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['int_lcm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCM中断")
            .appendField(new Blockly.FieldDropdown([["LCM", "59"]]), "tt_lcm");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
