Blockly.Blocks['customserialvoice'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("播放串口语音");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('监听串口并播放接收到的语音字符串');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
