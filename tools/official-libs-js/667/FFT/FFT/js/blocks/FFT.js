Blockly.Blocks['wood_fft'] = {
    init: function() {
        this.appendValueInput("in_list")
            .setCheck("Array")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("傅里叶转换")
            .appendField("输入数组(长度必须256)&");
        this.appendValueInput("fft_list")
            .setCheck(null)
            .appendField("输出数组&");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
