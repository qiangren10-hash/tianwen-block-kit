Blockly.Blocks['mbmasterreqreadcoils'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求读取线圈");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterinit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 主机初始化")
            .appendField(new Blockly.FieldDropdown([["UART1 RX(P3_0) TX(P3_1)", "UART_1, UART1_RX_P30, UART1_TX_P31"], ["UART1 RX(P3_6) TX(P3_7)", "UART_1, UART1_RX_P36, UART1_TX_P37"], ["UART1 RX(P1_6) TX(P1_7)", "UART_1, UART1_RX_P16, UART1_TX_P17"], ["UART1 RX(P4_3) TX(P4_4)", "UART_1, UART1_RX_P43, UART1_TX_P44"], ["UART2 RX(P1_0/D0) TX(P1_1/D1)", "UART_2, UART2_RX_P10, UART2_TX_P11"], ["UART2 RX(P4_6) TX(P4_7)", "UART_2, UART2_RX_P46, UART2_TX_P47"], ["UART3 RX(P0_0) TX(P0_1)", "UART_3, UART3_RX_P00, UART3_TX_P01"], ["UART3 RX(P5_0) TX(P5_1)", "UART_3, UART3_RX_P50, UART3_TX_P51"], ["UART4 RX(P0_2) TX(P0_3)", "UART_4, UART4_RX_P02, UART4_TX_P03"], ["UART4 RX(P5_2) TX(P5_3)", "UART_4, UART4_RX_P52, UART4_TX_P53"]]), "UART");
        this.appendValueInput("baud")
            .setCheck(null)
            .appendField("波特率");
        this.appendDummyInput()
            .appendField("校验方式")
            .appendField(new Blockly.FieldDropdown([["无校验", "MB_M_PAR_NONE"], ["偶校验", "MB_M_PAR_EVEN"], ["奇校验", "MB_M_PAR_ODD"]]), "eparity");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqwritecoil'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求写单个线圈");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqwritecoil_s'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求写多个线圈");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqreaddiscreteinputs'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求读离散量输入");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqreadinputregister'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求读输入寄存器");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqwriteholdingregister'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求写单个保持寄存器");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqwriteholdingregister_s'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求写多个保持寄存器");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqreadholdingregister'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求读保持寄存器");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmasterreqreadwriteholdingregister_s'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机请求读写多个保持寄存器");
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['mbmastertimercallback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus主机定时回调函数（100us回调一次）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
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
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
Blockly.Blocks['rs_control'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck(null)
            .appendField("Modbus主机")
            .appendField("设置485控制脚");
        this.appendDummyInput()
            .appendField("发送有效电平为")
            .appendField(new Blockly.FieldDropdown([["高电平", "1"], ["低电平", "0"]]), "level");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=322');
    }
};
