Blockly.Blocks['nrf24l01_radio_softspi_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NRF24L01初始化（模拟spi）");
        this.appendValueInput("CE")
            .setCheck(null)
            .appendField("CE");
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_tx_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("无线发送数值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_tx_str'] = {
    init: function() {
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("无线发送字符串");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_tx_name'] = {
    init: function() {
        this.appendValueInput("name")
            .setCheck("String")
            .appendField("无线发送变量");
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("=");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线读取数值");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_str'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线读取字符串");
        this.setInputsInline(true);
        this.setOutput(true, "String");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_name'] = {
    init: function() {
        this.appendValueInput("name")
            .setCheck("String")
            .appendField("无线读取变量");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_rx_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线通讯有数据接收到？");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
Blockly.Blocks['nrf24l01_radio_hardspi_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NRF24L01初始化（硬件spi）");
        this.appendValueInput("CE")
            .setCheck(null)
            .appendField("CE");
        this.appendValueInput("CSN")
            .setCheck(null)
            .appendField("CSN");
        this.appendValueInput("IRQ")
            .setCheck(null)
            .appendField("IRQ");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1215&page=1&extra=#pid3237');
    }
};
