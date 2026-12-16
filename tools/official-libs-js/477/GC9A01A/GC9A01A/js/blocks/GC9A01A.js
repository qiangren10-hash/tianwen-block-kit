Blockly.Blocks['gc9a01a_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["白色", "GC9A01A_LCD_WHITE"], ["黑色", "GC9A01A_LCD_BLACK"], ["蓝色", "GC9A01A_LCD_BLUE"], ["淡紫色", "GC9A01A_LCD_BRED"], ["青蓝色", "GC9A01A_LCD_GBLUE"], ["红色", "GC9A01A_LCD_RED"], ["洋红色", "GC9A01A_LCD_MAGENTA"], ["绿色", "GC9A01A_LCD_GREEN"], ["青色", "GC9A01A_LCD_CYAN"], ["黄色", "GC9A01A_LCD_YELLOW"], ["棕色", "GC9A01A_LCD_BROWN"], ["棕红色", "GC9A01A_LCD_BRRED"], ["灰色", "GC9A01A_LCD_GRAY"], ["深蓝色", "GC9A01A_LCD_DARKBLUE"], ["浅蓝色", "GC9A01A_LCD_LIGHTBLUE"], ["灰蓝色", "GC9A01A_LCD_GRAYBLUE"], ["浅绿色", "GC9A01A_LCD_LIGHTGREEN"], ["浅灰色", "GC9A01A_LCD_LGRAY"], ["浅灰蓝色", "GC9A01A_LCD_LGRAYBLUE"], ["浅棕蓝色", "GC9A01A_LCD_LBBLUE"]]), "color");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_hardspi_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏初始化（硬件SPI）");
        this.appendDummyInput()
            .appendField("分辨率")
            .appendField(new Blockly.FieldDropdown([["240*240", "240,240"]]), "resolution");
        this.appendValueInput("CS")
            .setCheck("Number")
            .appendField("CS");
        this.appendValueInput("DC")
            .setCheck("Number")
            .appendField("A0");
        this.appendValueInput("RST")
            .setCheck("Number")
            .appendField("RES");
        this.appendValueInput("BL")
            .setCheck("Number")
            .appendField("LED");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_clear'] = {
    init: function() {
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("彩屏清屏并设置背景颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_drawline'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("彩屏画线从坐标 X1");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_drawrect'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("彩屏绘制矩形")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_drawcircle'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("彩屏绘制圆")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_triangle'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("彩屏绘制三角形")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_roundrect'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("彩屏绘制圆角矩形")
            .appendField(new Blockly.FieldDropdown([["空心", "draw"], ["实心", "fill"]]), "roundrect_type")
            .appendField("坐标X1");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y1");
        this.appendValueInput("w")
            .setCheck("Number")
            .appendField("到坐标X2");
        this.appendValueInput("h")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_setcursor'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏设置文本光标位置");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("X");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_set_actual_addr'] = {
    init: function() {
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("彩屏设置不显示区域宽度")
            .appendField("X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_soft_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏初始化（模拟SPI）");
        this.appendDummyInput()
            .appendField("分辨率")
            .appendField(new Blockly.FieldDropdown([["240*240", "240,240"]]), "resolution");
        this.appendValueInput("CS")
            .setCheck("Number")
            .appendField("CS");
        this.appendValueInput("DC")
            .setCheck("Number")
            .appendField("A0");
        this.appendValueInput("RST")
            .setCheck("Number")
            .appendField("RES");
        this.appendValueInput("SDA")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("SCL")
            .setCheck("Number")
            .appendField("SCK");
        this.appendValueInput("BL")
            .setCheck("Number")
            .appendField("LED");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_showfont'] = {
    init: function() {
        this.appendValueInput("font")
            .setCheck("String")
            .appendField("彩屏显示汉字");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_set_direction'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏设置显示方向")
            .appendField(new Blockly.FieldDropdown([["0°", "0"], ["90°", "1"], ["180°", "2"], ["270°", "3"]]), "dir");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_drawpoint'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("彩屏画点坐标 X");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_showpicture'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("彩屏显示图片X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("长度");
        this.appendValueInput("width")
            .setCheck("Number")
            .appendField("宽度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_color_block'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldColour("#ff0000"), "st7735_color_type");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_showchar'] = {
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_showstring'] = {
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_shownum'] = {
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_showfloat'] = {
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
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendDummyInput()
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["无叠加", "0"], ["叠加", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_backlight'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏背光控制引脚输出")
            .appendField(new Blockly.FieldDropdown([["低电平", "0"], ["高电平", "1"]]), "bright");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_color_mode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏显示颜色模式切换(RGB/BGR)")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"]]), "mode");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
