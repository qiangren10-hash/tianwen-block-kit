Blockly.Blocks['stc8_rgbhvs'] = {
    init: function() {
        this.appendValueInput("mun")
            .setCheck(null)
            .appendField("第");
        this.appendValueInput("h")
            .setCheck(null)
            .appendField("个RGB灯珠")
            .appendField("颜色盘角度(0~360)");
        this.appendValueInput("s")
            .setCheck(null)
            .appendField("饱和度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_flag'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"]]), "flag");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_qingchu2'] = {
    init: function() {
        this.appendValueInput("rgb_qingchu2")
            .setCheck("Number")
            .appendField("清除第");
        this.appendDummyInput()
            .appendField("个RGB");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_qingchu1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("全部清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_rainbow'] = {
    init: function() {
        this.appendValueInput("WheelPos")
            .setCheck("Number")
            .appendField("RGB呼吸灯效果")
            .appendField("速度(1~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_rainbowcycle'] = {
    init: function() {
        this.appendValueInput("WheelPos")
            .setCheck("Number")
            .appendField("RGB流光溢彩")
            .appendField("速度(1~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_qingchu'] = {
    init: function() {
        this.appendValueInput("X")
            .setCheck(null)
            .appendField("RGB清除")
            .appendField("第");
        this.appendValueInput("Y")
            .setCheck(null)
            .appendField("个到第");
        this.appendDummyInput()
            .appendField("个");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_setbrightness'] = {
    init: function() {
        this.appendValueInput("liangdu")
            .setCheck(null)
            .appendField("设定LED亮度（1~255）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_show'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("更新RGBW显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgbint'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("初始化RGB")
            .appendField("引脚");
        this.appendValueInput("NUM")
            .setCheck(null)
            .appendField("共");
        this.appendDummyInput()
            .appendField("个");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgb_set_color'] = {
    init: function() {
        this.appendValueInput("NUM")
            .setCheck("Number")
            .appendField("第");
        this.appendDummyInput()
            .appendField("个RGB写入（1~255)");
        this.appendValueInput("R")
            .setCheck("Number")
            .appendField("R");
        this.appendValueInput("G")
            .setCheck("Number")
            .appendField("G");
        this.appendValueInput("B")
            .setCheck("Number")
            .appendField("B");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
