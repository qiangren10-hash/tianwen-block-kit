Blockly.Blocks['night_lamp_zhupin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置主板")
            .appendField(new Blockly.FieldDropdown([["小夜灯", "STC8H1K08"]]), "zhuban");
        this.appendDummyInput()
            .appendField("设置工作主频")
            .appendField(new Blockly.FieldDropdown([["24M", "IRC_24M"]]), "zhupin");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_key_code'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("键码")
            .appendField(new Blockly.FieldDropdown([["1", "0"], ["2", "1"], ["3", "2"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "8"], ["8", "9"], ["9", "10"], ["*", "12"], ["0", "13"], ["#", "14"], ["↑", "17"], ["↓", "25"], ["←", "20"], ["→", "22"], ["OK", "21"], ["无按键", "255"]]), "key");
        this.setOutput(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_ircode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收到的键码");
        this.setOutput(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_rgb_show_color'] = {
    init: function() {
        this.appendValueInput("number")
            .setCheck("Number")
            .appendField("第");
        this.appendValueInput("light")
            .setCheck("Number")
            .appendField("个RGB写入")
            .appendField(new Blockly.FieldColour("#ff0000"), "color")
            .appendField("亮度 (0~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_rgb_show_color2'] = {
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
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_key_handle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("小夜灯按键检测");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("小夜灯初始化");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_short_pressed_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("当检测到按键短按时");
        this.appendStatementInput("DO")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_ir_handle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("小夜灯红外信号检测");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_long_pressed_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("当检测到按键长按时");
        this.appendStatementInput("DO")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_ir_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("当检测到接收到红外信号时");
        this.appendStatementInput("DO")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_rgb_show_all1'] = {
    init: function() {
        this.appendValueInput("light")
            .setCheck("Number")
            .appendField("全部RGB写入")
            .appendField(new Blockly.FieldColour("#ff0000"), "color")
            .appendField("亮度 (0~255)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_rgb_show_all2'] = {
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
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_long_key_time_set'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置按键长按时间")
            .appendField(new Blockly.FieldTextInput("1000"), "time")
            .appendField("ms");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_ir_rec_flag'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外有信号");
        this.setOutput(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_ir_rec_flag_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("清除红外有信号标志");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_ir_key_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置获取到的红外键码为");
        this.appendValueInput("NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
Blockly.Blocks['night_lamp_count'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取系统时间(ms)");
        this.setOutput(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=266');
    }
};
