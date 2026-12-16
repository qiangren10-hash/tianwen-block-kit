Blockly.Blocks['init_max7219_ym'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化功能 译码方式 ")
            .appendField(new Blockly.FieldDropdown([["0到7位译码不译码", "0x00"], ["0位译码，1到7位译码", "0x01"], ["0到3位译码，4到7位译码", "0x0F"], ["0到7位译码", "0xFF"]]), "YM");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['write_max7219_control'] = {
    init: function() {
        this.appendValueInput("address1")
            .setCheck(null)
            .appendField("输入控制数据 地址数据");
        this.appendValueInput("dat1")
            .setCheck(null)
            .appendField("数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['write_max7219_start'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("打开使能控制");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['init_max7219_dzx'] = {
    init: function() {
        this.appendValueInput("Max7219_pinCLK")
            .setCheck(null)
            .appendField("Max7219初始化")
            .appendField("Max7219_pinCLK");
        this.appendValueInput("Max7219_pinCS")
            .setCheck(null)
            .appendField("Max7219_pinCS");
        this.appendValueInput("Max7219_pinDIN")
            .setCheck(null)
            .appendField("Max7219_pinDIN");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['init_max7219_light'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化功能 亮度 ")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["10", "10"], ["11", "11"], ["12", "12"], ["13", "13"], ["14", "14"], ["15", "15"]]), "Light");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['init_max7219_scanlimit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化功能 扫描控制 ")
            .appendField(new Blockly.FieldDropdown([["扫描0", "0x00"], ["扫描0和1", "0x01"], ["扫描0到2", "0x02"], ["扫描0到3", "0x03"], ["扫描0到4", "0x04"], ["扫描0到5", "0x05"], ["扫描0到6", "0x06"], ["扫描0到7", "0x07"]]), "ScanLimit");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['init_max7219_ddms'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化功能 掉电模式")
            .appendField(new Blockly.FieldDropdown([["掉电模式", "0"], ["普通模式", "1"]]), "DDMS");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['init_max7219_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化功能 显示测试")
            .appendField(new Blockly.FieldDropdown([["正常显示", "0"], ["测试结束", "1"]]), "Display");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
Blockly.Blocks['write_max7219_end'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("关闭使能控制");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1237&extra=');
    }
};
