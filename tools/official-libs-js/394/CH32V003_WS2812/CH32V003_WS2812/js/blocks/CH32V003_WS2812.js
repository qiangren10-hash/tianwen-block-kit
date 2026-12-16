Blockly.Blocks['ch32v_ws2812_pixel_init'] = {
    init: function() {
        this.appendValueInput("num_leds")
            .setCheck("Number")
            .appendField("初始化RGB共");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("个在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_set_color'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("第");
        this.appendValueInput("light")
            .setCheck("Number")
            .appendField("个RGB写入")
            .appendField(new Blockly.FieldColour("#ff0000"), "color")
            .appendField("亮度 (0~255)");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_set_color2'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("第");
        this.appendValueInput("R")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("个RGB写入 (0~255) R");
        this.appendValueInput("G")
            .setCheck("Number")
            .appendField("G");
        this.appendValueInput("B")
            .setCheck("Number")
            .appendField("B");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_set_all_color'] = {
    init: function() {
        this.appendValueInput("light")
            .setCheck("Number")
            .appendField("全部RGB写入")
            .appendField(new Blockly.FieldColour("#ff0000"), "color")
            .appendField("亮度 (0~255)");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_set_all_color2'] = {
    init: function() {
        this.appendValueInput("R")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("全部RGB写入 (0~255) R");
        this.appendValueInput("G")
            .setCheck("Number")
            .appendField("G");
        this.appendValueInput("B")
            .setCheck("Number")
            .appendField("B");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_show'] = {
    init: function() {
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("RGB显示在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_clear'] = {
    init: function() {
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("RGB清除在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_rainbow'] = {
    init: function() {
        this.appendValueInput("wait")
            .setCheck("Number")
            .appendField("RGB彩虹循环呼吸效果间隔");
        this.appendDummyInput()
            .appendField("毫秒");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_rainbowcycle'] = {
    init: function() {
        this.appendValueInput("wait")
            .setCheck("Number")
            .appendField("RGB流光溢彩效果间隔");
        this.appendDummyInput()
            .appendField("毫秒");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_setbrightness'] = {
    init: function() {
        this.appendValueInput("light")
            .setCheck("Number")
            .appendField("RGB设置亮度")
            .appendField("亮度 (0~255)");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_set_color_range'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("第");
        this.appendValueInput("num2")
            .setCheck("Number")
            .appendField("个到第");
        this.appendValueInput("light")
            .setCheck("Number")
            .appendField("个RGB写入")
            .appendField(new Blockly.FieldColour("#ff0000"), "color")
            .appendField("亮度 (0~255)");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
Blockly.Blocks['ch32v_ws2812_pixel_set_color2_range'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("第");
        this.appendValueInput("num2")
            .setCheck("Number")
            .appendField("个到第");
        this.appendValueInput("R")
            .setCheck("Number")
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("个RGB写入 (0~255) R");
        this.appendValueInput("G")
            .setCheck("Number")
            .appendField("G");
        this.appendValueInput("B")
            .setCheck("Number")
            .appendField("B");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1195');
    }
};
