Blockly.Blocks['tts_alert'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"]]), "port")
            .appendField("初始化(硬件串口)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/tw-tts');
    }
};
Blockly.Blocks['tts_init_soft'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语音合成TTS")
            .appendField(new Blockly.FieldDropdown([["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port")
            .appendField("初始化(软件串口)");
        this.appendDummyInput()
            .appendField("TX")
            .appendField(new Blockly.FieldDropdown([["PA1", "PA1"], ["PA2", "PA2"], ["PC0", "PC0"], ["PC1", "PC1"], ["PC2", "PC2"], ["PC3", "PC3"], ["PC4", "PC4"], ["PC5", "PC5"], ["PD0", "PD0"], ["PD1", "PD1"], ["PD2", "PD2"], ["PD3", "PD3"], ["PD4", "PD4"], ["PD5", "PD5"], ["PD6", "PD6"]]), "tx")
            .appendField("RX")
            .appendField(new Blockly.FieldDropdown([["PA1", "PA1"], ["PA2", "PA2"], ["PC0", "PC0"], ["PC1", "PC1"], ["PC2", "PC2"], ["PC3", "PC3"], ["PC4", "PC4"], ["PC5", "PC5"], ["PD0", "PD0"], ["PD1", "PD1"], ["PD2", "PD2"], ["PD3", "PD3"], ["PD4", "PD4"], ["PD5", "PD5"], ["PD6", "PD6"]]), "rx");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["停止播放", ".tts_stop();"], ["暂停播放", ".tts_pause();"], ["继续播放", ".tts_resume();"]]), "action");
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
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1"], ["SoftSerial1", "SoftSerial1"], ["SoftSerial2", "SoftSerial2"]]), "port");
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
