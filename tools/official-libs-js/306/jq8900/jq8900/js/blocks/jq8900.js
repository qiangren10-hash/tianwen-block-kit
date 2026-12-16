Blockly.Blocks['asr_jq8900_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化JQ8900_MP3模块")
            .appendField(new Blockly.FieldDropdown([["Serial1", "Serial1.begin(9600);"]]), "chuankou");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_jq8900_cmd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("JQ8900模块");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["播放", "Serial1.write(0xAA);Serial1.write(0x02);Serial1.write(0x00);Serial1.write(0xAC);"], ["暂停", "Serial1.write(0xAA);Serial1.write(0x03); Serial1.write(0x00);Serial1.write(0xAD);"], ["停止播放", "Serial1.write(0xAA);Serial1.write(0x04);Serial1.write(0x00);Serial1.write(0xAE);"], ["上一文件夹目录", "Serial1.write(0xAA);Serial1.write(0x0E);Serial1.write(0x00);Serial1.write(0xB8);"], ["下一文件夹目录", "Serial1.write(0xAA);Serial1.write(0x0F);Serial1.write(0x00);Serial1.write(0xB9);"], ["下一首", "Serial1.write(0xAA);Serial1.write(0x06);Serial1.write(0x00);Serial1.write(0xB0);"], ["上一首", "Serial1.write(0xAA); Serial1.write(0x05);Serial1.write(0x00);Serial1.write(0xAF);"], ["音量+", "Serial1.write(0xAA);Serial1.write(0x14);Serial1.write(0x00);Serial1.write(0xBE);"], ["音量-", "Serial1.write(0xAA);Serial1.write(0x15);Serial1.write(0x00);Serial1.write(0xBF);"]]), "CMD");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
