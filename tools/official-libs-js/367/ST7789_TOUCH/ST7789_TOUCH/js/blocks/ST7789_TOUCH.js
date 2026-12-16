Blockly.Blocks['st7789_touch_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏触摸初始化")
            .appendField(new Blockly.FieldDropdown([["校准", "1"], ["不校准", "0"]]), "type");
        this.appendValueInput("xp")
            .setCheck(null)
            .appendField("  引脚XP");
        this.appendValueInput("xm")
            .setCheck(null)
            .appendField("XM");
        this.appendValueInput("yp")
            .setCheck(null)
            .appendField("YP");
        this.appendValueInput("ym")
            .setCheck(null)
            .appendField("YM");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1272&extra=');
    }
};
Blockly.Blocks['st7789_touch_read_raw_x'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏触摸读取")
            .appendField(new Blockly.FieldDropdown([["x", "1"], ["y", "0"]]), "type")
            .appendField("的AD值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1272&extra=');
    }
};
Blockly.Blocks['st7789_touch_get_point'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏触摸刷新数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1272&extra=');
    }
};
Blockly.Blocks['st7789_touch_get_tp01'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏触摸读取")
            .appendField(new Blockly.FieldDropdown([["x", "0"], ["y", "1"]]), "type")
            .appendField("的坐标");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1272&extra=');
    }
};
Blockly.Blocks['st7789_touch_get_tp2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏触摸读取压力值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1272&extra=');
    }
};
