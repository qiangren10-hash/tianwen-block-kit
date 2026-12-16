Blockly.Blocks['zxcv'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取设备物理整数地址");
        this.appendValueInput("sdfg")
            .setCheck(null)
            .appendField("放入读取变量");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(330);
        this.setTooltip('for循环（计数循环）吧变量i放入读取变量接口有几个设置在填写0到设置数量');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['zswqe'] = {
    init: function() {
        this.appendValueInput("aqsz")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("pcf8575整数地址");
        this.appendDummyInput()
            .appendField("全部开关设置")
            .appendField(new Blockly.FieldDropdown([["全部关闭", "0"], ["全部打开", "1"]]), "137");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['saeh'] = {
    init: function() {
        this.appendValueInput("gu")
            .setCheck("Number")
            .appendField("输入读取的模块整数地址");
        this.appendDummyInput()
            .appendField("读取引脚")
            .appendField(new Blockly.FieldDropdown([["引脚0", "0"], ["引脚1", "1"], ["引脚2", "2"], ["引脚3", "3"], ["引脚4", "4"], ["引脚5", "5"], ["引脚6", "6"], ["引脚7", "7"], ["引脚8", "8"], ["引脚9", "9"], ["引脚10", "10"], ["引脚11", "11"], ["引脚12", "12"], ["引脚13", "13"], ["引脚14", "14"], ["引脚15", "15"]]), "1");
        this.appendDummyInput()
            .appendField("按键高低电平触发")
            .appendField(new Blockly.FieldDropdown([["高电平触发", "1"], ["低电平触发", "0"]]), "123");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(165);
        this.setTooltip('输入程序写入串口打印的有效整数地址如果要两个模块控制那个写那个的整数地址');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['derwn'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PCF8575 12c初始化");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('PCF8575 IO扩展初始化，默认I2C通道0选1报错');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['jsya'] = {
    init: function() {
        this.appendValueInput("jg")
            .setCheck("Number")
            .appendField("输入程序写入串口打印的有效整数地址");
        this.appendDummyInput()
            .appendField("设置引脚")
            .appendField(new Blockly.FieldDropdown([["引脚0", "0"], ["引脚1", "1"], ["引脚2", "2"], ["引脚3", "3"], ["引脚4", "4"], ["引脚5", "5"], ["引脚6", "6"], ["引脚7", "7"], ["引脚8", "8"], ["引脚9", "9"], ["引脚10", "10"], ["引脚11", "11"], ["引脚12", "12"], ["引脚13", "13"], ["引脚14", "14"], ["引脚15", "15"]]), "13");
        this.appendDummyInput()
            .appendField("设置开关")
            .appendField(new Blockly.FieldDropdown([["开", "1"], ["关", "0"]]), "2");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('输入程序写入串口打印的有效整数地址如果要两个模块控制那个写那个的整数地址');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
