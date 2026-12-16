Blockly.Blocks['nrf24l01_radio_init'] = {
    init: function() {
        this.appendValueInput("CE")
            .setCheck(null)
            .appendField("NRF24L01初始化 CE");
        this.appendValueInput("CSN")
            .setCheck(null)
            .appendField("CSN");
        this.appendValueInput("IRQ")
            .setCheck(null)
            .appendField("IRQ");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("MISO")
            .setCheck(null)
            .appendField("MISO");
        this.appendValueInput("MOSI")
            .setCheck(null)
            .appendField("MOSI");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_tx_ch'] = {
    init: function() {
        this.appendValueInput("channal")
            .setCheck("Number")
            .appendField("设置无线发送通道");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_tx_add'] = {
    init: function() {
        this.appendValueInput("add")
            .setCheck("Number")
            .appendField("设置无线发送地址");
        this.appendValueInput("add1")
            .setCheck("Number");
        this.appendValueInput("add2")
            .setCheck("Number");
        this.appendValueInput("add3")
            .setCheck("Number");
        this.appendValueInput("add4")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_tx_setup'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("配置无线发送");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_tx_nbyte'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线发送数组")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_ch'] = {
    init: function() {
        this.appendValueInput("channal")
            .setCheck("Number")
            .appendField("设置无线接收通道");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_add'] = {
    init: function() {
        this.appendValueInput("add")
            .setCheck("Number")
            .appendField("设置无线接收地址");
        this.appendValueInput("add1")
            .setCheck("Number");
        this.appendValueInput("add2")
            .setCheck("Number");
        this.appendValueInput("add3")
            .setCheck("Number");
        this.appendValueInput("add4")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_setup'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("配置无线接收");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_nbyte'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线通讯有数据接收到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=286');
    }
};
