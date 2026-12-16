Blockly.Blocks['gps_read_jw'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读(带小数)")
            .appendField(new Blockly.FieldDropdown([["纬度", "gpsjingwei[0]"], ["纬分", "gpsjingwei[1]"], ["纬秒", "gpsjingwei[2]"], ["经度", "gpsjingwei[3]"], ["经分", "gpsjingwei[4]"], ["经秒", "gpsjingwei[5]"]]), "jingweidu");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['xyzfangxiang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读(带小数)")
            .appendField(new Blockly.FieldDropdown([["速度", "sudujiaodu[0]"], ["角度", "sudujiaodu[1]"]]), "shdg");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gps_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("gps初始化")
            .appendField(new Blockly.FieldDropdown([["串口1/R30-T31", "uart_init(UART_1, UART1_RX_P30, UART1_TX_P31, 9600, TIM_1);"], ["串口1/R36-T37", "uart_init(UART_1, UART1_RX_P36, UART1_TX_P37, 9600, TIM_1);"], ["串口1/R16-T17", "uart_init(UART_1, UART1_RX_P16, UART1_TX_P17, 9600, TIM_1);"], ["串口1/R43-T44", "uart_init(UART_1, UART1_RX_P43, UART1_TX_P44, 9600, TIM_1);"], ["串口2/R10-T11", "uart_init(UART_2, UART2_RX_P10, UART2_TX_P11, 9600, TIM_2);"], ["串口2/R46-T47", "uart_init(UART_2, UART2_RX_P46, UART2_TX_P47, 9600, TIM_2);"], ["串口3/R00-T01", "uart_init(UART_3, UART3_RX_P00, UART3_TX_P01, 9600, TIM_3);"], ["串口3/R50-T51", "uart_init(UART_3, UART3_RX_P50, UART3_TX_P51, 9600, TIM_3);"], ["串口4/R02-T03", "uart_init(UART_4, UART4_RX_P02, UART4_TX_P03, 9600, TIM_4);"], ["串口4/R52-T53", "uart_init(UART_4, UART4_RX_P52, UART4_TX_P53, 9600, TIM_4);"]]), "gps_uart");
        this.appendDummyInput()
            .appendField("--读数据串口")
            .appendField(new Blockly.FieldDropdown([["串口1", "GPSUART1"], ["串口2", "GPSUART2"], ["串口3", "GPSUART3"], ["串口4", "GPSUART4"]]), "duuart");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gps_read_usr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("刷新数据(中断)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gps_read_shijian'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示")
            .appendField(new Blockly.FieldDropdown([["年", "timres[0]"], ["月", "timres[1]"], ["日", "timres[2]"], ["时", "timres[3]"], ["分", "timres[4]"], ["秒", "timres[5]"]]), "shijian");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gps_read_numb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("卫星数");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['jwfanx'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("判断东西南北(字符)");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gp_whileok'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("解析数据(运行)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gps_gd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读(带小数)")
            .appendField(new Blockly.FieldDropdown([["地面高度", "gaodu[0]"], ["海拔高度", "gaodu[1]"]]), "g_gaodu");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['gps_shuomingshu_dxnb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("判断东西南北(字符)-说明：‘B’是北，‘N’是南，‘X’是西，‘D’是东");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
