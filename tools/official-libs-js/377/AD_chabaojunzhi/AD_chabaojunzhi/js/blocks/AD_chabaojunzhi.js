Blockly.Blocks['biao_ming'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("ntc_ty"), "ming");
        this.setOutput(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=500');
    }
};
Blockly.Blocks['chabiao_tybiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("阻值表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("int16 code"), "lei")
            .appendField(new Blockly.FieldTextInput("ntc_ty"), "biaoming")
            .appendField("[][2]={");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("{-10,0xCFA},{ -5,0xC61},{ 0,0xBBA},{ 5,0xB07},{ 10,0xA4A},{ 15,0x987},{ 20,0x8C3},{ 25,0x800},{ 30,0x743},{ 35,0x68E},{ 40,0x5E4}"), "biao");
        this.appendDummyInput()
            .appendField("};");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('负温度最低多少就偏移多少，阻值是每1℃一个值以，号分割。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=500');
    }
};
Blockly.Blocks['chabiao_lvbo'] = {
    init: function() {
        this.appendValueInput("zuming")
            .setCheck(null)
            .appendField("输入值");
        this.appendDummyInput()
            .appendField("滑动滤波")
            .appendField(new Blockly.FieldNumber(2, 1, 4), "JI")
            .appendField("级")
            .appendField("限幅")
            .appendField(new Blockly.FieldNumber(4096, 1, 4096), "FU")
            .appendField("通道")
            .appendField(new Blockly.FieldTextInput("A1"), "TD");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=500');
    }
};
Blockly.Blocks['chabiao_temp'] = {
    init: function() {
        this.appendValueInput("zhi")
            .setCheck("Number")
            .appendField("NTC值查表计算")
            .appendField("输入值");
        this.appendValueInput("mingz")
            .setCheck(null)
            .appendField("表数组名");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('电路图参考天问开发板');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=500');
    }
};
