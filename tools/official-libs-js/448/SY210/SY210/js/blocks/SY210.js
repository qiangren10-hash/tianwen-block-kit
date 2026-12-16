Blockly.Blocks['sy210_shuju'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取SY210模块数据")
            .appendField(new Blockly.FieldDropdown([["UART1", "1"], ["UART2", "2"], ["UART3", "3"], ["UART4", "4"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sy210_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SY210模块")
            .appendField(new Blockly.FieldDropdown([["UART1_RX_P30, UART1_TX_P31", "0"], ["UART1_RX_P36, UART1_TX_P37", "1"], ["UART1_RX_P16, UART1_TX_P17", "2"], ["UART1_RX_P43, UART1_TX_P44", "3"], ["UART2_RX_P10, UART2_TX_P11", "4"], ["UART2_RX_P46, UART2_TX_P47", "5"], ["UART3_RX_P00, UART3_TX_P01", "6"], ["UART3_RX_P50, UART3_TX_P51", "7"], ["UART4_RX_P02, UART4_TX_P03", "8"], ["UART4_RX_P52, UART4_TX_P53", "9"]]), "uart");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
