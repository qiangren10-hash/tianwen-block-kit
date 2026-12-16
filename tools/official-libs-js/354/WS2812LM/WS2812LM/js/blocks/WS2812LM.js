Blockly.Blocks['stc8_ledhvs'] = {
    init: function() {
        this.appendValueInput("mun")
            .setCheck(null)
            .appendField("第");
        this.appendValueInput("h")
            .setCheck(null)
            .appendField("个LED灯珠")
            .appendField("颜色盘角度(0~360)");
        this.appendValueInput("s")
            .setCheck(null)
            .appendField("饱和度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_flag'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"]]), "flag");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_qingchu2'] = {
    init: function() {
        this.appendValueInput("led_qingchu2")
            .setCheck("Number")
            .appendField("清除第");
        this.appendDummyInput()
            .appendField("个LED");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_qingchu1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("全部清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_rainbow'] = {
    init: function() {
        this.appendValueInput("WheelPos")
            .setCheck("Number")
            .appendField("LED呼吸灯效果")
            .appendField("速度(1~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_rainbowcycle'] = {
    init: function() {
        this.appendValueInput("WheelPos")
            .setCheck("Number")
            .appendField("LED流光溢彩")
            .appendField("速度(1~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_qingchu'] = {
    init: function() {
        this.appendValueInput("X")
            .setCheck(null)
            .appendField("LED清除")
            .appendField("第");
        this.appendValueInput("Y")
            .setCheck(null)
            .appendField("个到第");
        this.appendDummyInput()
            .appendField("个");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_setbrightness'] = {
    init: function() {
        this.appendValueInput("liangdu")
            .setCheck(null)
            .appendField("设定LED亮度（1~255）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_show'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("更新LED显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_init'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("初始化")
            .appendField(new Blockly.FieldDropdown([["RGB", "0"], ["RBG", "1"], ["BGR", "2"], ["BRG", "3"], ["GRB", "4"], ["GBR", "5"], ["RGBW", "6"]]), "ledluoji")
            .appendField("引脚");
        this.appendValueInput("NUM")
            .setCheck(null)
            .appendField("共");
        this.appendDummyInput()
            .appendField("个");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_set_color'] = {
    init: function() {
        this.appendValueInput("NUM")
            .setCheck("Number")
            .appendField("第");
        this.appendDummyInput()
            .appendField("个LED写入（1~255)");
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
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8_led_set_w'] = {
    init: function() {
        this.appendValueInput("NUM")
            .setCheck("Number")
            .appendField("第");
        this.appendDummyInput()
            .appendField("个LED写入（1~255)");
        this.appendValueInput("W")
            .setCheck("Number")
            .appendField("W");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(220);
        this.setTooltip('');
        this.setHelpUrl('https://bbs.haohaodada.com');
    }
};
