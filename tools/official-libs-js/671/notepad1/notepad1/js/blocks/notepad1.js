Blockly.Blocks['tm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("记事本1.0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('直接放入asr模块中，与ID号冲突的修改至4000以上ID');
        this.setHelpUrl('https://mp.csdn.net/mp_blog/creation/editor/143201739?not_checkout=1');
    }
};
