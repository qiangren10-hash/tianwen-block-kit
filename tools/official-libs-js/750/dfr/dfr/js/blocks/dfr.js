Blockly.Blocks['z'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("请求天问AI内容")
            .appendField("ESP_WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "NAME");
        this.appendDummyInput()
            .appendField("ssid")
            .appendField(new Blockly.FieldTextInput("yourSSID"), "s");
        this.appendDummyInput()
            .appendField("password")
            .appendField(new Blockly.FieldTextInput("yourPassword"), "i");
        this.appendValueInput("NAME")
            .setCheck("String")
            .appendField("请求内容");
        this.appendDummyInput()
            .appendField("user")
            .appendField(new Blockly.FieldTextInput("请改为你的账号"), "j")
            .appendField("password")
            .appendField(new Blockly.FieldTextInput("请改为你的密码"), "f");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('请求返回内容在键msg里');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['q'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("等待(非阻塞)")
            .appendField(new Blockly.FieldNumber(1000, 0), "NAME")
            .appendField("毫秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['cc'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("String")
            .appendField("DFRobot_SYN6288合成语音");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['jj'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化DFRobot_SYN6288(tx:PB_5,rx:PB_6)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['c'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("重复执行")
            .appendField(new Blockly.FieldNumber(0), "NAME");
        this.appendDummyInput()
            .appendField("次");
        this.appendStatementInput("bb")
            .setCheck(null);
        this.appendValueInput("nn")
            .setCheck(null)
            .appendField("如果");
        this.appendDummyInput()
            .appendField("结束循环");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("重复执行");
        this.appendStatementInput("NAME")
            .setCheck(null);
        this.appendValueInput("n")
            .setCheck("Boolean")
            .appendField("如果");
        this.appendDummyInput()
            .appendField("结束循环");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmmm'] = {
    init: function() {
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmmmm'] = {
    init: function() {
        this.appendValueInput("value")
            .setCheck("Boolean")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("等待直到");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(65);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['m'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("Number")
            .appendField("LM35温度转换公式")
            .appendField("ADC值");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ssss'] = {
    init: function() {
        this.setInputsInline(true);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['m_m'] = {
    init: function() {
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化SYN6288")
            .appendField(new Blockly.FieldVariable("Syn"), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("等待直到播放完成");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['nn'] = {
    init: function() {
        this.appendValueInput("value")
            .setCheck("String")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("SYN6288合成语音");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ghj'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化SYN6288")
            .appendField("TXD")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "NAME");
        this.appendDummyInput()
            .appendField("RXD")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "UHG");
        this.appendDummyInput()
            .appendField("BUSY")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "LKJ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('SYN6288');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gfd'] = {
    init: function() {
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['n'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['example_value_input'] = {
    init: function() {
        this.appendValueInput("value")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("范例值输入块");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['m'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['begin'] = {
    init: function() {
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('串口初始化');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['get_the'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("read");
        this.setInputsInline(true);
        this.setOutput(true, "String");
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['example_value_input'] = {
    init: function() {
        this.appendValueInput("value")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("范例值输入块");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['weather'] = {
    init: function() {
        this.appendValueInput("name")
            .setCheck("String")
            .appendField("服务器")
            .appendField(new Blockly.FieldTextInput("pool.ntp.org"), "NTP server")
            .appendField("名称");
        this.appendValueInput("pass")
            .setCheck("String")
            .appendField("密码");
        this.appendValueInput("mnb")
            .setCheck("Number")
            .appendField("时区");
        this.appendValueInput("country")
            .setCheck("String")
            .appendField("城市");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['n'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ghj'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化SYN6288")
            .appendField("TXD")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "NAME");
        this.appendDummyInput()
            .appendField("RXD")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "UHG");
        this.appendDummyInput()
            .appendField("BUSY")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "LKJ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('SYN6288');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ghj'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("syn"), "mm")
            .appendField("初始化SYN6288")
            .appendField("TXD")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "NAME");
        this.appendDummyInput()
            .appendField("RXD")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "UHG");
        this.appendDummyInput()
            .appendField("BUSY")
            .appendField(new Blockly.FieldDropdown([["IO00", "0"], ["IO01", "1"], ["IO02", "2"], ["IO03", "3"], ["IO04", "4"], ["IO05", "5"], ["IO06", "6"], ["IO07", "7"], ["IO08", "8"], ["IO09", "9"], ["IO10", "10"], ["IO18", "18"], ["IO19", "19"], ["IO20", "20"], ["IO21", "21"]]), "LKJ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('SYN6288');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['xxx_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("xxx_初始化或输出");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
