Blockly.Blocks['nokia5110_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110初始化");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RST");
        this.appendValueInput("CE")
            .setCheck(null)
            .appendField("CE");
        this.appendValueInput("DC")
            .setCheck(null)
            .appendField("DC");
        this.appendValueInput("LIGHT")
            .setCheck(null)
            .appendField("LIGHT");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("MISO")
            .setCheck(null)
            .appendField("MISO(空)");
        this.appendValueInput("MOSI")
            .setCheck(null)
            .appendField("MOSI");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110更新显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_char'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Number")
            .appendField("NOKIA5110显示字符");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_string'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("NOKIA5110显示字符串");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("NOKIA5110显示数字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("NOKIA5110显示小数");
        this.appendValueInput("precision")
            .setCheck("Number")
            .appendField("精度");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_font'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("NOKIA5110显示汉字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_line'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110画线");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("到");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("X");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("pixel")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_fill'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110填充");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("到");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("X");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("pixel")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_rectangle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110绘制矩形")
            .appendField(new Blockly.FieldDropdown([["空心", "show"], ["实心", "fill"]]), "state");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("到");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("X");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("pixel")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_circle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110画圆")
            .appendField(new Blockly.FieldDropdown([["空心", "0"], ["实心", "1"]]), "state");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("r")
            .setCheck("Number")
            .appendField("半径");
        this.appendValueInput("pixel")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_triangel'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110绘制三角形")
            .appendField(new Blockly.FieldDropdown([["空心", "show"], ["实心", "fill"]]), "state");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("到");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("X");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("到");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField("X");
        this.appendValueInput("y2")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("pixel")
            .setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
Blockly.Blocks['nokia5110_show_bmp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("NOKIA5110显示图片")
            .appendField(new Blockly.FieldTextInput("bmp"), "BMP");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("到");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("X");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=291');
    }
};
