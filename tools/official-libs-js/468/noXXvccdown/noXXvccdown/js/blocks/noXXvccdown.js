Blockly.Blocks['smmshu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("说明：放在执行里，先烧写一次。之后免重启免断电下载，可带电池下载");
        this.setInputsInline(true);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['runwhil'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("执行自动下载")
            .appendField(new Blockly.FieldDropdown([["串1", "if(UART1_GET_RX_FLAG){if(SBUF){IAP_CONTR |= 0x60;}UART1_CLEAR_RX_FLAG;}"], ["串2", "if(UART2_GET_RX_FLAG){if(S2BUF){IAP_CONTR |= 0x60;}UART2_CLEAR_RX_FLAG;}"], ["串3", "if(UART3_GET_RX_FLAG){if(S3BUF){IAP_CONTR |= 0x60;}UART3_CLEAR_RX_FLAG;}"], ["串4", "if(UART4_GET_RX_FLAG){if(S4BUF){IAP_CONTR |= 0x60;}UART4_CLEAR_RX_FLAG;}"]]), "ckzdxz");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['uarinit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("串口初始化")
            .appendField(new Blockly.FieldDropdown([["串1-rx30/tx31", "  uart_init(UART_1, UART1_RX_P30, UART1_TX_P31, 9600, TIM_1);//初始化串口"], ["串1-rx36/tx37", "  uart_init(UART_1, UART1_RX_P36, UART1_TX_P37, 9600, TIM_1);//初始化串口"], ["串1-rx16/tx17", "  uart_init(UART_1, UART1_RX_P16, UART1_TX_P17, 9600, TIM_1);//初始化串口"], ["串1-rx43/tx44", "  uart_init(UART_1, UART1_RX_P43, UART1_TX_P44, 9600, TIM_1);//初始化串口"], ["串2-rx10/tx11", "  uart_init(UART_2, UART2_RX_P10, UART2_TX_P11, 9600, TIM_2);//初始化串口"], ["串2-rx46/tx47", "  uart_init(UART_2, UART2_RX_P46, UART2_TX_P47, 9600, TIM_2);//初始化串口"], ["串3-rx00/tx01", "  uart_init(UART_3, UART3_RX_P00, UART3_TX_P01, 9600, TIM_3);//初始化串口"], ["串3-rx50/tx51", "  uart_init(UART_3, UART3_RX_P50, UART3_TX_P51, 9600, TIM_3);//初始化串口"], ["串4-rx02/tx03", "  uart_init(UART_4, UART4_RX_P02, UART4_TX_P03, 9600, TIM_4);//初始化串口"], ["串4-rx52/tx53", "  uart_init(UART_4, UART4_RX_P52, UART4_TX_P53, 9600, TIM_4);//初始化串口"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
