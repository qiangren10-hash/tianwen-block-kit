Blockly.Blocks['play_audio_int'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化")
            .appendField("语音播放ID块");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('初始化播报语音');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['play_audio'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("播放语音");
        this.appendValueInput("arg1")
            .setCheck(null)
            .appendField("ID");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('使用时必须使用初始化块');
        this.setHelpUrl('http://');
    }
};
