Blockly.Blocks['tts_alert'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendDummyInput()
            .appendField("警示音(1s)")
            .appendField(new Blockly.FieldDropdown([["警示音1", "1"], ["警示音2", "2"], ["警示音3", "3"], ["警示音4", "4"], ["警示音5", "5"]]), "alert");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_tone'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendValueInput("tone")
            .setCheck("Number")
            .appendField("语调(0-9)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_speed'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendValueInput("spd")
            .setCheck("Number")
            .appendField("速度(0-9)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_volume'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendValueInput("vol")
            .setCheck("Number")
            .appendField("音量(0-9)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_play_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendValueInput("val")
            .setCheck("Number")
            .appendField("播报")
            .appendField(new Blockly.FieldDropdown([["数值", "[n2]"], ["数字(1=一)", "[n1]"], ["号码(1=幺)", "[n3]"]]), "num");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_play'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("播报");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1 RX(P3_0) TX(P3_1)", "(UART_1, UART1_RX_P30, UART1_TX_P31,"], ["UART1 RX(P3_6) TX(P3_7)", "(UART_1, UART1_RX_P36, UART1_TX_P37,"], ["UART1 RX(P1_6) TX(P1_7)", "(UART_1, UART1_RX_P16, UART1_TX_P17,"], ["UART1 RX(P4_3) TX(P4_4)", "(UART_1, UART1_RX_P43, UART1_TX_P44,"], ["UART2 RX(P1_0/D0) TX(P1_1/D1)", "(UART_2, UART2_RX_P10, UART2_TX_P11,"], ["UART2 RX(P4_6) TX(P4_7)", "(UART_2, UART2_RX_P46, UART2_TX_P47,"], ["UART3 RX(P0_0) TX(P0_1)", "(UART_3, UART3_RX_P00, UART3_TX_P01,"], ["UART3 RX(P5_0) TX(P5_1)", "(UART_3, UART3_RX_P50, UART3_TX_P51,"], ["UART4 RX(P0_2) TX(P0_3)", "(UART_4, UART4_RX_P02, UART4_TX_P03,"], ["UART4 RX(P5_2) TX(P5_3)", "(UART_4, UART4_RX_P52, UART4_TX_P53,"]]), "port")
            // .appendField("波特率")
            // .appendField(new Blockly.FieldDropdown([["9600", "9600"]]), "bit")
            .appendField("初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_msg'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendDummyInput()
            .appendField("提示音(1s)")
            .appendField(new Blockly.FieldDropdown([["提示音1", "1"], ["提示音2", "2"], ["提示音3", "3"], ["提示音4", "4"], ["提示音5", "5"]]), "msg");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_ring'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendDummyInput()
            .appendField("铃声(1s)")
            .appendField(new Blockly.FieldDropdown([["铃声1", "1"], ["铃声2", "2"], ["铃声3", "3"], ["铃声4", "4"], ["铃声5", "5"]]), "ring");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_action'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["停止播放", "TTS_stop("], ["暂停播放", "TTS_pause("], ["继续播放", "TTS_resume("]]), "action");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_querystate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["UART1", "UART_1"], ["UART2", "UART_2"], ["UART3", "UART_3"], ["UART4", "UART_4"]]), "port");
        this.appendDummyInput()
            .appendField("当前状态");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_state'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["播放", "TTS_STATE_PLAYING"], ["空闲", "TTS_STATE_IDLE"], ["初始化", "TTS_STATE_INIT"], ["正确帧检查", "TTS_STATE_CHECK"], ["查询失败/命令错误", "TTS_STATE_ERROR"]]), "state")
            .appendField("状态");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
