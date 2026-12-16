Blockly.Blocks['rgbw_qingchu2'] = {
    init: function() {
        this.appendValueInput("rgbw_qingchu2")
            .setCheck(null)
            .appendField("清除第");
        this.appendDummyInput()
            .appendField("个RGBW");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['rgbw_qingchu1'] = {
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
Blockly.Blocks['stc8_rgbw_rainbow'] = {
    init: function() {
        this.appendValueInput("WheelPos")
            .setCheck(null)
            .appendField("RGBW呼吸灯效果")
            .appendField("速度(1~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgbw_rainbowcycle'] = {
    init: function() {
        this.appendValueInput("WheelPos")
            .setCheck(null)
            .appendField("RGBW流光溢彩")
            .appendField("速度(1~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_rgbw_qingchu'] = {
    init: function() {
        this.appendValueInput("X")
            .setCheck(null)
            .appendField("RGBW清除")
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
Blockly.Blocks['stc8_rgbw_setbrightness'] = {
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
Blockly.Blocks['rgbw_show'] = {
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
Blockly.Blocks['stc8_rgbwint'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("初始化RGBW")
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
Blockly.Blocks['stc8_rgbw_set_color'] = {
    init: function() {
        this.appendValueInput("NUM")
            .setCheck(null)
            .appendField("第");
        this.appendDummyInput()
            .appendField("个RGBW写入（1~255)");
        this.appendValueInput("R")
            .setCheck(null)
            .appendField("R");
        this.appendValueInput("G")
            .setCheck(null)
            .appendField("G");
        this.appendValueInput("B")
            .setCheck(null)
            .appendField("B");
        this.appendValueInput("W")
            .setCheck(null)
            .appendField("W");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['rgbw_show'] = {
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
