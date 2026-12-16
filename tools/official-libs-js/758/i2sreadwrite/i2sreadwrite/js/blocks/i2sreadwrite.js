Blockly.Blocks['fileclose'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("关闭文件")
            .appendField(new Blockly.FieldVariable("file"), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fier'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("从文件")
            .appendField(new Blockly.FieldVariable("file"), "NAME")
            .appendField("读取内容");
        this.setInputsInline(true);
        this.setOutput(true, "String");
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['file'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("String")
            .appendField("文件")
            .appendField(new Blockly.FieldVariable("file"), "NAME")
            .appendField("写入");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fileread'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("String")
            .appendField("打开文件")
            .appendField("文件名");
        this.appendDummyInput()
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["读", ""], ["写", ",FILE_WRITE"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, "File");
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['filename'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("File")
            .appendField("声明文件指针")
            .appendField(new Blockly.FieldVariable("file"), "NAME")
            .appendField("为");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2sz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s关闭");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(225);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2sp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s写入")
            .appendField("缓冲器")
            .appendField(new Blockly.FieldTextInput(""), "NAME")
            .appendField("大小")
            .appendField(new Blockly.FieldNumber(0), "m");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(225);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2sh'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s读取数据")
            .appendField("缓冲器")
            .appendField(new Blockly.FieldTextInput(""), "NAME")
            .appendField("大小")
            .appendField(new Blockly.FieldNumber(0), "n");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(225);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2sl'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s停止播放");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(225);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2sb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s开始播放");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(225);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2sg'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s结束录音");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(225);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2sd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s开始录音");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(225);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['i2s'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("i2s全双工初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(225);
        this.setTooltip('dout_pin = 25din_pin = 35.bck_pin = 26,ws_pin = 27');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['v'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null);
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('如果你不需要返回值，而块有返回值，这个就可以用了');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['show_warring'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("String")
            .appendField("显示警告")
            .appendField("文本");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['draw_now'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("String")
            .appendField("显示状态栏")
            .appendField("文本");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['write_serial'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("向串口写入");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['writeqhcode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示二维码")
            .appendField("文本")
            .appendField(new Blockly.FieldTextInput(""), "txt")
            .appendField("x")
            .appendField(new Blockly.FieldNumber(0, 0, 320), "x")
            .appendField("y")
            .appendField(new Blockly.FieldNumber(0, 0, 240), "y")
            .appendField("边长")
            .appendField(new Blockly.FieldNumber(0, 0, 240), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['updatepross'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("Number")
            .appendField("更新进度条")
            .appendField("id")
            .appendField(new Blockly.FieldNumber(0, 0), "id")
            .appendField("进度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['newpross'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建进度条")
            .appendField("id")
            .appendField(new Blockly.FieldNumber(0, 0), "id")
            .appendField("x")
            .appendField(new Blockly.FieldNumber(0, 0, 320), "x")
            .appendField("y")
            .appendField(new Blockly.FieldNumber(0, 0, 240), "y")
            .appendField("w")
            .appendField(new Blockly.FieldNumber(1, 1, 320), "w")
            .appendField("h")
            .appendField(new Blockly.FieldNumber(0, 1, 240), "h");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['read_slide'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取滑块(0~100)")
            .appendField("id")
            .appendField(new Blockly.FieldNumber(0, 0), "id");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['newslide'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("创造滑块")
            .appendField("id")
            .appendField(new Blockly.FieldNumber(0, 0), "id")
            .appendField("x")
            .appendField(new Blockly.FieldNumber(0, 0, 320), "x")
            .appendField("y")
            .appendField(new Blockly.FieldNumber(0, 0, 240), "y")
            .appendField("w")
            .appendField(new Blockly.FieldNumber(1, 1, 320), "w")
            .appendField("h")
            .appendField(new Blockly.FieldNumber(1, 1, 240), "h");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['readbutton'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取按钮按下状态")
            .appendField("id")
            .appendField(new Blockly.FieldNumber(0, 0), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['newbutton'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建一个按钮 id")
            .appendField(new Blockly.FieldNumber(0, 0), "NAME")
            .appendField("在X")
            .appendField(new Blockly.FieldNumber(0, 0, 320), "x")
            .appendField("Y")
            .appendField(new Blockly.FieldNumber(0, 0, 240), "y")
            .appendField("高")
            .appendField(new Blockly.FieldNumber(0, 10, 320), "h")
            .appendField("长")
            .appendField(new Blockly.FieldNumber(0), "l");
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
        this.appendDummyInput()
            .appendField("触控屏初始化(硬件SPI和CS:16,IRQ:17)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ccccc'] = {
    init: function() {
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['twen'] = {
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
            .appendField("内容");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(270);
        this.setTooltip('返回中文');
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
        this.setPreviousStatement(true, "Loop");
        this.setNextStatement(true, "Loop");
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
