Blockly.Blocks['wst7789_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["白色", "ST7789_WHITE"], ["黑色", "ST7789_BLACK"], ["蓝色", "ST7789_BLUE"], ["淡紫色", "ST7789_BRED"], ["青蓝色", "ST7789_GBLUE"], ["红色", "ST7789_RED"], ["洋红色", "ST7789_MAGENTA"], ["绿色", "ST7789_GREEN"], ["青色", "ST7789_CYAN"], ["黄色", "ST7789_YELLOW"], ["棕色", "ST7789_BROWN"], ["棕红色", "ST7789_BRRED"], ["灰色", "ST7789_GRAY"], ["深蓝色", "ST7789_DARKBLUE"], ["浅蓝色", "ST7789_LIGHTBLUE"], ["灰蓝色", "ST7789_GRAYBLUE"], ["浅绿色", "ST7789_LIGHTGREEN"], ["浅灰色", "ST7789_LGRAY"], ["浅灰蓝色", "ST7789_LGRAYBLUE"], ["浅棕蓝色", "ST7789_LBBLUE"]]), "color");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏初始化")
            .appendField(new Blockly.FieldDropdown([["普通IO模式", "0"], ["LCM模式", "1"]]), "mode");
        this.appendDummyInput()
            .appendField("分辨率")
            .appendField(new Blockly.FieldDropdown([["240*320", "240%320"]]), "resolution");
        this.appendValueInput("DATAPORTH")
            .setCheck("Number")
            .appendField("DataPortH");
        this.appendValueInput("RESET")
            .setCheck("Number")
            .appendField("RESET");
        this.appendValueInput("CS")
            .setCheck("Number")
            .appendField("CS");
        this.appendValueInput("RS")
            .setCheck("Number")
            .appendField("RS");
        this.appendValueInput("WR")
            .setCheck("Number")
            .appendField("WR");
        this.appendValueInput("RD")
            .setCheck("Number")
            .appendField("RD");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_clear'] = {
    init: function() {
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("ST7789彩屏清屏并设置背景颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_draw_line'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("ST7789彩屏画线从坐标 X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y1");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField("到坐标 X2");
        this.appendValueInput("y2")
            .setCheck("Number")
            .appendField("到坐标 Y2");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_draw_rectangle'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("ST7789彩屏绘制矩形")
            .appendField(new Blockly.FieldDropdown([["空心", "draw"], ["实心", "fill"]]), "rect_type")
            .appendField(" 坐标X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y1");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField("到坐标 X2");
        this.appendValueInput("y2")
            .setCheck("Number")
            .appendField("到坐标 Y2");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_draw_circle'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("ST7789彩屏绘制圆")
            .appendField(new Blockly.FieldDropdown([["空心", "draw"], ["实心", "fill"]]), "circle_type")
            .appendField(" 圆心坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("r")
            .setCheck("Number")
            .appendField("半径");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_draw_triangel'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("ST7789彩屏绘制三角形")
            .appendField(new Blockly.FieldDropdown([["空心", "draw"], ["实心", "fill"]]), "triangle_type")
            .appendField(" 坐标X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField(" 坐标Y1");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField(" 到坐标X2");
        this.appendValueInput("y2")
            .setCheck("Number")
            .appendField(" 坐标Y2");
        this.appendValueInput("x3")
            .setCheck("Number")
            .appendField(" 到坐标X3");
        this.appendValueInput("y3")
            .setCheck("Number")
            .appendField(" 坐标Y3");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_draw_round_rect'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("ST7789彩屏绘制圆角矩形")
            .appendField(new Blockly.FieldDropdown([["空心", "draw"], ["实心", "fill"]]), "roundrect_type")
            .appendField("坐标X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y1");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField("到坐标X2");
        this.appendValueInput("y2")
            .setCheck("Number")
            .appendField("Y2");
        this.appendValueInput("r")
            .setCheck("Number")
            .appendField("圆角半径");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_set_windows'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏设置窗口位置");
        this.appendValueInput("x1")
            .setCheck(null)
            .appendField("X1");
        this.appendValueInput("y1")
            .setCheck(null)
            .appendField("Y1");
        this.appendValueInput("x2")
            .setCheck(null)
            .appendField("X2");
        this.appendValueInput("y2")
            .setCheck(null)
            .appendField("Y2");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_showfont'] = {
    init: function() {
        this.appendValueInput("font")
            .setCheck("String")
            .appendField("ST7789彩屏显示汉字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fc")
            .setCheck("Number")
            .appendField("字体颜色");
        this.appendValueInput("bc")
            .setCheck("Number")
            .appendField("背景颜色");
        this.appendDummyInput()
            .appendField(" 字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendDummyInput()
            .appendField("  ")
            .appendField(new Blockly.FieldDropdown([["无叠加", "0"], ["叠加", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_direction'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏设置显示方向")
            .appendField(new Blockly.FieldDropdown([["0°", "0"], ["90°", "1"], ["180°", "2"], ["270°", "3"]]), "dir");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_draw_point'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("ST7789彩屏画点坐标 X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_draw_img16'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("彩屏显示图片X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("w")
            .setCheck("Number")
            .appendField("图片宽度");
        this.appendValueInput("h")
            .setCheck("Number")
            .appendField("高度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_color_block'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldColour("#ff0000"), "st7735_color_type");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_show_char'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Number")
            .appendField("彩屏显示字符");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fc")
            .setCheck("Number")
            .appendField("字体颜色");
        this.appendValueInput("bc")
            .setCheck("Number")
            .appendField("背景颜色");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["无叠加", "0"], ["叠加", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_show_string'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("彩屏显示字符串");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fc")
            .setCheck("Number")
            .appendField("字体颜色");
        this.appendValueInput("bc")
            .setCheck("Number")
            .appendField("背景颜色");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["无叠加", "0"], ["叠加", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_show_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("彩屏显示数字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fc")
            .setCheck("Number")
            .appendField("字体颜色");
        this.appendValueInput("bc")
            .setCheck("Number")
            .appendField("背景颜色");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["无叠加", "0"], ["叠加", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_show_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("彩屏显示小数");
        this.appendValueInput("pre")
            .setCheck("Number")
            .appendField("精度（1~4）");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fc")
            .setCheck("Number")
            .appendField("字体颜色");
        this.appendValueInput("bc")
            .setCheck("Number")
            .appendField("背景颜色");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "size");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["无叠加", "0"], ["叠加", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_color_mode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏显示颜色模式切换(RGB/BGR)")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['wst7789_clear_16'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏设置清屏坐标并设置背景颜色");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("坐标Y");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("坐标X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("坐标Y1");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("背景颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
