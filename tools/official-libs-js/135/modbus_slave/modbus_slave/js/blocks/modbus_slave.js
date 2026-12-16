Blockly.Blocks['mb_func_enabled'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 从机")
            .appendField(new Blockly.FieldDropdown([["读输入寄存器", "MB_FUNC_READ_INPUT_ENABLED"], ["读保持寄存器", "MB_FUNC_READ_HOLDING_ENABLED"], ["写单个保持寄存器", "MB_FUNC_WRITE_HOLDING_ENABLED"], ["写多个保持寄存器", "MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED"], ["读写保持寄存器", "MB_FUNC_READWRITE_HOLDING_ENABLED"], ["读取线圈", "MB_FUNC_READ_COILS_ENABLED"], ["写单个线圈", "MB_FUNC_WRITE_COIL_ENABLED"], ["写多个线圈", "MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED"], ["读离散量输入", "MB_FUNC_READ_DISCRETE_INPUTS_ENABLED"]]), "func");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["不使能", "0"], ["使能", "1"]]), "enable");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['mbslaveuartx'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机使用")
            .appendField(new Blockly.FieldDropdown([["UART1 RX(P3_0) TX(P3_1)", "0"], ["UART3 RX(P5_0) TX(P5_1)", "1"]]), "uartx");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['mbrcoilsnum'] = {
    init: function() {
        this.appendValueInput("coilsnum")
            .setCheck("Number")
            .appendField("Modbus 从机设置线圈数量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_read_coils_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机读取线圈回调函数")
            .appendField("读取的地址")
            .appendField(new Blockly.FieldVariable("addr"), "addr");
        this.appendStatementInput("readcoil")
            .setCheck(null);
        this.setInputsInline(false);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['embinit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 从机初始化");
        this.appendValueInput("slaveaddr")
            .setCheck(null)
            .appendField("从机地址");
        this.appendValueInput("ulbaudrate")
            .setCheck(null)
            .appendField("波特率");
        this.appendDummyInput()
            .appendField("校验方式")
            .appendField(new Blockly.FieldDropdown([["无校验", "MB_PAR_NONE"], ["偶校验", "MB_PAR_EVEN"], ["奇校验", "MB_PAR_ODD"]]), "eparity");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['embenable'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 从机协议栈开始运行");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['embpoll'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 从机轮询函数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_write_coils_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机写线圈回调函数")
            .appendField("写入的地址")
            .appendField(new Blockly.FieldVariable("addr"), "addr");
        this.appendStatementInput("writecoils")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_read_disc_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机读离散量输入回调函数")
            .appendField("读取的地址")
            .appendField(new Blockly.FieldVariable("addr"), "addr");
        this.appendStatementInput("readdisc")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_read_input_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机读输入寄存器回调函数")
            .appendField("读取的地址")
            .appendField(new Blockly.FieldVariable("addr"), "addr");
        this.appendStatementInput("readinput")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_write_hold_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机写保持寄存器回调函数")
            .appendField("写入的地址")
            .appendField(new Blockly.FieldVariable("addr"), "addr");
        this.appendStatementInput("writehold")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_read_hold_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机读保持寄存器回调函数")
            .appendField("读取的地址")
            .appendField(new Blockly.FieldVariable("addr"), "addr");
        this.appendStatementInput("readhold")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_set_coil'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机设置线圈值")
            .appendField(" 地址");
        this.appendValueInput("coilvalue")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_set_input_reg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机设置输入寄存器值")
            .appendField(" 地址");
        this.appendValueInput("regvalue")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_set_hold_reg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机设置保持寄存器值")
            .appendField(" 地址");
        this.appendValueInput("regvalue")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_get_hold_reg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("读取保持寄存器值")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['mbdiscnum'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("Modbus从机设置离散量输入数量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['mbreginnum'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("Modbus从机设置输入寄存器数量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['mbregholdnum'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("Modbus从机设置保持寄存器数量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_get_coil'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机获取线圈值")
            .appendField(" 地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
Blockly.Blocks['modbus_set_disc'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机设置离散量值")
            .appendField(" 地址");
        this.appendValueInput("discvalue")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=323');
    }
};
