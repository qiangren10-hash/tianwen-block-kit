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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_coil_ncoils'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机")
            .appendField("设置线圈数量")
            .appendField(new Blockly.FieldNumber(100, 0, 1968, 1), "coilnum");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslaveinit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus 从机初始化")
            .appendField(new Blockly.FieldDropdown([["UART1 RX(P3_0) TX(P3_1)", "UART_1, UART1_RX_P30, UART1_TX_P31"], ["UART1 RX(P3_6) TX(P3_7)", "UART_1, UART1_RX_P36, UART1_TX_P37"], ["UART1 RX(P1_6) TX(P1_7)", "UART_1, UART1_RX_P16, UART1_TX_P17"], ["UART1 RX(P4_3) TX(P4_4)", "UART_1, UART1_RX_P43, UART1_TX_P44"], ["UART2 RX(P1_0/D0) TX(P1_1/D1)", "UART_2, UART2_RX_P10, UART2_TX_P11"], ["UART2 RX(P4_6) TX(P4_7)", "UART_2, UART2_RX_P46, UART2_TX_P47"], ["UART3 RX(P0_0) TX(P0_1)", "UART_3, UART3_RX_P00, UART3_TX_P01"], ["UART3 RX(P5_0) TX(P5_1)", "UART_3, UART3_RX_P50, UART3_TX_P51"], ["UART4 RX(P0_2) TX(P0_3)", "UART_4, UART4_RX_P02, UART4_TX_P03"], ["UART4 RX(P5_2) TX(P5_3)", "UART_4, UART4_RX_P52, UART4_TX_P53"]]), "UART");
        this.appendValueInput("baud")
            .setCheck(null)
            .appendField("波特率");
        this.appendDummyInput()
            .appendField("校验方式")
            .appendField(new Blockly.FieldDropdown([["无校验", "MB_S_PAR_NONE"], ["偶校验", "MB_S_PAR_EVEN"], ["奇校验", "MB_S_PAR_ODD"]]), "eparity");
        this.appendValueInput("slaveaddr")
            .setCheck(null)
            .appendField("从机地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavepoll'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机")
            .appendField("轮询函数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavesetcoil'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置线圈值")
            .appendField("地址");
        this.appendValueInput("vol")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavesetinputreg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置输入寄存器值")
            .appendField("地址");
        this.appendValueInput("vol")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavesetholdreg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置保持寄存器值")
            .appendField("地址");
        this.appendValueInput("vol")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavegetholdreg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("获取保持寄存器值")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_discrete_input_ndiscretes'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机")
            .appendField("设置离散量输入数量")
            .appendField(new Blockly.FieldNumber(16, 0, 1968, 1), "discnum");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_reg_input_nregs'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机")
            .appendField("设置输入寄存器数量")
            .appendField(new Blockly.FieldNumber(100, 0, 125, 1), "inputnum");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_reg_holding_nregs'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机")
            .appendField("设置保持寄存器数量")
            .appendField(new Blockly.FieldNumber(100, 0, 125, 1), "holdnum");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavegetcoil'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("获取线圈值")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavesetdisc'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置离散量值")
            .appendField("地址");
        this.appendValueInput("vol")
            .setCheck("Number")
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_coil_start'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置线圈初始地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_discrete_input_start'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置离散量初始地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_reg_input_start'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置输入寄存器初始地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['s_reg_holding_start'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("设置保持寄存器初始地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['rs_control'] = {
    init: function() {
        this.appendValueInput("pin")
            .setCheck(null)
            .appendField("Modbus从机")
            .appendField("设置485控制脚");
        this.appendDummyInput()
            .appendField("发送有效电平为")
            .appendField(new Blockly.FieldDropdown([["高电平", "1"], ["低电平", "0"]]), "level");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavegetdisc'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("获取离散量值")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavegetinputreg'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("Modbus从机")
            .appendField("获取输入寄存器值")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
Blockly.Blocks['mbslavetimercallback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("Modbus从机回调函数（100us回调一次）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1057&fromuid=96655 ');
    }
};
