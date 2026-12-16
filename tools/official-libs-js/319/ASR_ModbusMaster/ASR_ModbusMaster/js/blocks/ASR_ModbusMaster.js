Blockly.Blocks['mbmasterreqreadcoils'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求读取线圈");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("起始地址");
        this.appendValueInput("uslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterinit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 主机初始化")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART");
        this.appendValueInput("baud")
            .setCheck(null)
            .appendField("波特率");
        this.appendDummyInput()
            .appendField("校验方式")
            .appendField(new Blockly.FieldDropdown([["无校验", "UART_Parity_No"], ["偶校验", "UART_Parity_Even"], ["奇校验", "UART_Parity_Odd"]]), "eparity");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqwritecoil'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求写单个线圈");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("线圈地址");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("值")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"]]), "coildata");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqwritecoil_s'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求写多个线圈");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("起始地址");
        this.appendValueInput("uslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqreaddiscreteinputs'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求读离散量输入");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("起始地址");
        this.appendValueInput("uslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqreadinputregister'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求读输入寄存器");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("起始地址");
        this.appendValueInput("uslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqwriteholdingregister'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求写单个保持寄存器");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("起始地址");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendValueInput("dat")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqwriteholdingregister_s'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求写多个保持寄存器");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("起始地址");
        this.appendValueInput("uslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqreadholdingregister'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求读保持寄存器");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("起始地址");
        this.appendValueInput("uslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterreqreadwriteholdingregister_s'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART")
            .appendField("请求读写多个保持寄存器");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从机地址");
        this.appendValueInput("raddr")
            .setCheck("Number")
            .appendField("读起始地址");
        this.appendValueInput("ruslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("waddr")
            .setCheck("Number")
            .appendField("写起始地址");
        this.appendValueInput("wuslen")
            .setCheck("Number")
            .appendField("数量");
        this.appendValueInput("timeout")
            .setCheck("Number")
            .appendField("超时时间(ms)");
        this.appendDummyInput()
            .appendField("读写缓存")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mb_func_enabled'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 主机")
            .appendField(new Blockly.FieldDropdown([["读输入寄存器", "MB_FUNC_READ_INPUT_ENABLED"], ["读保持寄存器", "MB_FUNC_READ_HOLDING_ENABLED"], ["写单个保持寄存器", "MB_FUNC_WRITE_HOLDING_ENABLED"], ["写多个保持寄存器", "MB_FUNC_WRITE_MULTIPLE_HOLDING_ENABLED"], ["读写保持寄存器", "MB_FUNC_READWRITE_HOLDING_ENABLED"], ["读取线圈", "MB_FUNC_READ_COILS_ENABLED"], ["写单个线圈", "MB_FUNC_WRITE_COIL_ENABLED"], ["写多个线圈", "MB_FUNC_WRITE_MULTIPLE_COILS_ENABLED"], ["读离散量输入", "MB_FUNC_READ_DISCRETE_INPUTS_ENABLED"]]), "func");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["不使能", "0"], ["使能", "1"]]), "enable");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
Blockly.Blocks['mbmasterinit1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 主机初始化")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "UART");
        this.appendValueInput("baud")
            .setCheck(null)
            .appendField("波特率");
        this.appendDummyInput()
            .appendField("校验方式")
            .appendField(new Blockly.FieldDropdown([["无校验", "UART_Parity_No"], ["偶校验", "UART_Parity_Even"], ["奇校验", "UART_Parity_Odd"]]), "eparity");
        this.appendValueInput("rs485_pin")
            .setCheck(null)
            .appendField("RS485控制脚");
        this.appendDummyInput()
            .appendField("发送有效电平")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["0", "0"]]), "level");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=634');
    }
};
