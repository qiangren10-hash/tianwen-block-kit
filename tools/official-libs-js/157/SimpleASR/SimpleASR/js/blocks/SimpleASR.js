Blockly.Blocks['simpleasr_welcom'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加欢迎词")
            .appendField(new Blockly.FieldTextInput("欢迎使用好搭助手，用天问五幺唤醒我。"), "NAME");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_exit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("退出语音")
            .appendField(new Blockly.FieldTextInput("我退下了，用天问五幺唤醒我"), "NAME");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_wakeup'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加唤醒词")
            .appendField(new Blockly.FieldTextInput("天问五幺"), "ASR")
            .appendField("语音回复词")
            .appendField(new Blockly.FieldTextInput("我在"), "huifu");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(285);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_setup'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("播报音设置")
            .appendField(new Blockly.FieldDropdown([["小蝶-清新女声", "小蝶-清新女声"], ["云儿-温柔女声", "云儿-温柔女声"], ["橙子-甜美客服", "橙子-甜美客服"], ["娇娇-邻家女声", "娇娇-邻家女声"], ["小美-娇美女声", "小美-娇美女声"], ["阿栋-浑厚男声", "阿栋-浑厚男声"], ["阿文-温和男声", "阿文-温和男声"], ["程程-标准男童", "程程-标准男童"], ["可可-欢快女童", "可可-欢快女童"], ["小萌-可爱女童", "小萌-可爱女童"]]), "NAME")
            .appendField("音量")
            .appendField(new Blockly.FieldDropdown([["10", "10"], ["2", "2"], ["4", "4"], ["6", "6"], ["8", "8"], ["12", "12"], ["14", "14"], ["16", "16"], ["18", "18"], ["20", "20"]]), "vol")
            .appendField("语速")
            .appendField(new Blockly.FieldDropdown([["10", "10"], ["2", "2"], ["4", "4"], ["6", "6"], ["8", "8"], ["12", "12"], ["14", "14"], ["16", "16"], ["18", "18"], ["20", "20"]]), "speed");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['baudrate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["9600", "9600"], ["1200", "1200"], ["2400", "24000"], ["4800", "4800"], ["14400", "14400"], ["19200", "19200"], ["28800", "28800"], ["38400", "38400"], ["57600", "57600"], ["115200", "115200"]]), "baud");
        this.setOutput(true, "Number");
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_main_io'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加命令词")
            .appendField(new Blockly.FieldTextInput("打开灯光"), "ASR")
            .appendField("语音回复词")
            .appendField(new Blockly.FieldTextInput("好的，马上打开"), "huifu");
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("引脚");
        this.appendValueInput("state")
            .setCheck(null)
            .appendField("为");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_main_pulse'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加命令词")
            .appendField(new Blockly.FieldTextInput("发送脉冲"), "ASR")
            .appendField("语音回复词")
            .appendField(new Blockly.FieldTextInput("马上发送"), "huifu");
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("引脚");
        this.appendValueInput("state")
            .setCheck(null)
            .appendField("为");
        this.appendValueInput("time")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("毫秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_main_pwm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加命令词")
            .appendField(new Blockly.FieldTextInput("调亮灯光"), "ASR")
            .appendField("语音回复词")
            .appendField(new Blockly.FieldTextInput("马上调亮"), "huifu");
        this.appendValueInput("ioinput")
            .setCheck(null)
            .appendField("引脚");
        this.appendDummyInput()
            .appendField("PWM");
        this.appendValueInput("hz")
            .setCheck(null)
            .appendField("频率");
        this.appendValueInput("percent")
            .setCheck(null)
            .appendField("占空比%");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_main_serial'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加命令词")
            .appendField(new Blockly.FieldTextInput("发送命令"), "ASR")
            .appendField("语音回复词")
            .appendField(new Blockly.FieldTextInput("马上发送"), "huifu")
            .appendField(" ");
        this.appendValueInput("baud")
            .setCheck(null)
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"]]), "serial_select")
            .appendField("波特率");
        this.appendDummyInput()
            .appendField("输出方式")
            .appendField(new Blockly.FieldDropdown([["16进制", "HEX"], ["字符", "String"]]), "mode")
            .appendField("串口输出")
            .appendField(new Blockly.FieldTextInput("FF 1F 34 AF"), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['pulse_state'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["高脉冲", "1"], ["低脉冲", "0"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['hz_select'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["50", "50"], ["10", "10"], ["100", "100"], ["1K", "1000"], ["10K", "10000"], ["100K", "100000"], ["1M", "1000000"]]), "hz");
        this.setOutput(true, "Number");
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_pins_digital'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["P0_0", "0"], ["P0_1", "1"], ["P0_2", "2"], ["P0_3", "3"], ["P0_4", "4"], ["P0_5", "5"], ["P0_6", "6"], ["P0_7", "7"], ["P1_0", "8"], ["P1_1", "9"], ["P1_2", "10"], ["P1_3", "11"], ["P1_4", "12"], ["P1_5", "13"], ["P1_6", "14"], ["P1_7", "15"], ["P2_0", "16"], ["P2_1", "17"], ["P2_2", "18"], ["P2_3", "19"], ["P2_4", "20"], ["P2_5", "21"], ["P2_6", "22"], ["P2_7", "23"], ["P3_0", "24"], ["P3_1", "25"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_pins_pwm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["P0_0(PWM0)", "0"], ["P0_1(PWM1)", "1"], ["P0_2(PWM2)", "2"], ["P0_3(PWM3)", "3"], ["P0_4(PWM4)", "4"], ["P0_7(PWM3)", "7"], ["P1_0(PWM4)", "8"], ["P1_1(PWM0)", "9"], ["P1_2(PWM1)", "10"], ["P1_3(PWM2)", "11"], ["P1_4(PWM3)", "12"], ["P1_5(PWM4)", "13"], ["P1_6(WPM5)", "14"]]), "PIN");
        this.setOutput(true, "Number");
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['simpleasr_main_softserial'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加命令词")
            .appendField(new Blockly.FieldTextInput("发送命令"), "ASR")
            .appendField("语音回复词")
            .appendField(new Blockly.FieldTextInput("马上发送"), "huifu");
        this.appendValueInput("NUM")
            .setCheck(null)
            .appendField("软串口");
        this.appendValueInput("RX")
            .setCheck(null)
            .appendField("RX#");
        this.appendValueInput("TX")
            .setCheck(null)
            .appendField("TX#");
        this.appendValueInput("baud")
            .setCheck(null)
            .appendField("波特率");
        this.appendDummyInput()
            .appendField("输出方式")
            .appendField(new Blockly.FieldDropdown([["16进制", "HEX"], ["字符", "String"]]), "mode")
            .appendField("串口输出")
            .appendField(new Blockly.FieldTextInput("FF 1F 34 AF"), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(105);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
