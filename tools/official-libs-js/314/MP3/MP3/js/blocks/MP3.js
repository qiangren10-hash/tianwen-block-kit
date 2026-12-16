Blockly.Blocks['mp3_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化MP3模块")
            .appendField(new Blockly.FieldDropdown([["UART1 RX(3_0) TX(3_1)", "uart_init(UART_1, UART1_RX_P30, UART1_TX_P31, 9600, TIM_1);//初始化串口"], ["UART1 RX(3_6) TX(3_7)", "uart_init(UART_1, UART1_RX_P36, UART1_TX_P37, 9600, TIM_1);//初始化串口"], ["UART1 RX(1_6) TX(1_7)", "uart_init(UART_1, UART1_RX_P16, UART1_TX_P17, 9600, TIM_1);//初始化串口"], ["UART1 RX(4 3) TX(4 4)", "uart_init(UART_1, UART1_RX_P43, UART1_TX_P44, 9600, TIM_1);//初始化串口"], ["UART2 RX(1 0) TX(1 1)", "uart_init(UART_2, UART2_RX_P10, UART2_TX_P11, 9600, TIM_2);//初始化串口"], ["UART2 RX(4 6) TX(4 7)", "uart_init(UART_2, UART2_RX_P46, UART2_TX_P47, 9600, TIM_2);//初始化串口"], ["UART3 RX(0 0) TX(0 1)", "uart_init(UART_3, UART3_RX_P00, UART3_TX_P01, 9600, TIM_3);//初始化串口"], ["UART3 RX(5 0) TX(5 1)", "uart_init(UART_3, UART3_RX_P50, UART3_TX_P51, 9600, TIM_3);//初始化串口"], ["UART4 RX(0 2) TX(0 3)", "uart_init(UART_4, UART4_RX_P02, UART4_TX_P03, 9600, TIM_4);//初始化串口"], ["UART4 RX(5 2) TX(5 3)", "uart_init(UART_4, UART4_RX_P52, UART4_TX_P53, 9600, TIM_4);//初始化串口"]]), "chuankou");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mp3_cmd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4)", "UART_4"]]), "chuankou")
            .appendField("MP3模块");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["下一首", "0x01"], ["上一首", "0x02"], ["音量+", "0x04"], ["音量-", "0x05"], ["播放", "0x0D"], ["暂停", "0x0E"], ["停止播放", "0x16"], ["进入睡眠", "0x0A"], ["模块复位", "0x0C"], ["停止插播，播放背景", "0x15"]]), "CMD");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mp3_cmd1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4)", "UART_4"]]), "chuankou")
            .appendField("MP3模块");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["指定曲目(1~2999)", "0x03"], ["音量(1~30)", "0x06"], ["指定 EQ0/1/2/3/4/5", "0x07"], ["环指定曲目播放(1~2999)", "0x08"], ["指定播放设1/2/3/4/5(U/SD/AUX/SLEEP/FLASH)", "0x09"], ["指定文件夹播放1-10(需要自己设定)", "0x0F"], ["全部循环播放(0停1开始）", "0x11"], ["指定 MP3文件夹曲目(0~9999)", "0x12"], ["插播广告(0~9999)", "0x13"]]), "CMD");
        this.appendDummyInput()
            .appendField("命令反馈(0关1开)")
            .appendField(new Blockly.FieldDropdown([["0", "0x00"], ["1", "0x01"]]), "DEL");
        this.appendValueInput("dta")
            .setCheck(null)
            .appendField("数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mp3_cmd2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4)", "UART_4"]]), "chuankou")
            .appendField("MP3模块");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["指定文件夹和曲目播放", "0x14"]]), "CMD");
        this.appendDummyInput()
            .appendField("命令反馈(0关1开)")
            .appendField(new Blockly.FieldDropdown([["0", "0x00"], ["1", "0x01"]]), "DEL");
        this.appendValueInput("wjj")
            .setCheck(null)
            .appendField("文件夹(1~10)");
        this.appendValueInput("dta")
            .setCheck(null)
            .appendField("曲目(1~1999)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
