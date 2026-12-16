Blockly.Blocks['ps2_x_jisuan001'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PS2摇杆")
            .appendField(new Blockly.FieldTextInput("A1"), "NAME")
            .appendField("通道的角度值");
        this.appendValueInput("ADC1")
            .setCheck("Number")
            .appendField("x轴ADC值");
        this.appendValueInput("ADC2")
            .setCheck("Number")
            .appendField("y轴ADC值");
        this.appendDummyInput()
            .appendField("ADC精度")
            .appendField(new Blockly.FieldDropdown([["8位256", "256"], ["9位512", "512"], ["10位1024", "1024"], ["11位2048", "2048"], ["12位4096", "4096"]]), "ADS")
            .appendField("坐标")
            .appendField(new Blockly.FieldDropdown([["正常", "0"], ["镜像", "1"]]), "JING");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(285);
        this.setTooltip('返回的是一个角度值如果返回 -1，表示摇杆没有动作');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
Blockly.Blocks['ps2_x_lidu001'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("PS2摇杆")
            .appendField(new Blockly.FieldTextInput("A1"), "NAME")
            .appendField("通道")
            .appendField(new Blockly.FieldDropdown([["力度值", ".PS2_lidu"], ["角度值", ".PS2_jiaodu"]]), "NAME1")
            .appendField("必须在角度计算完后马上读取才是这个角度的推力值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(285);
        this.setTooltip('注意。必须在角度计算完后马上读取才是这个角度的推力值');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
