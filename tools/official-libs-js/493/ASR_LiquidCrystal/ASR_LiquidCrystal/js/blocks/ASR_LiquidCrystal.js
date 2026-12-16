Blockly.Blocks['asr_liquidcrystal_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏初始化");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_setcursor'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("X")
            .setCheck(null)
            .appendField("设置坐标 X");
        this.appendValueInput("Y")
            .setCheck(null)
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_printstr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("显示字符串");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_blink_on'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("开启光标闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_blink_off'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("关闭光标闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_cursor_on'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("开启下划线闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_cursor_off'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("关闭下划线闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_nodisplay'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("关闭显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("开启显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_nobacklight'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("关闭背光");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['asr_liquidcrystal_backlight'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendDummyInput()
            .appendField("开启背光");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
