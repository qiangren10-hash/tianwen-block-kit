Blockly.Blocks['set_direction'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏设置显示方向")
            .appendField(new Blockly.FieldDropdown([["0°", "0"], ["90°", "1"], ["180°", "2"], ["270°", "3"]]), "dir");
        this.appendValueInput("OFFSET_1")
            .setCheck(null)
            .appendField("列偏移量");
        this.appendValueInput("OFFSET_2")
            .setCheck(null)
            .appendField("行偏移量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_init_hard'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏初始化(硬件SPI)");
        this.appendValueInput("WIDTH")
            .setCheck(null)
            .appendField("宽度");
        this.appendValueInput("HEIGHT")
            .setCheck(null)
            .appendField("高度");
        this.appendValueInput("RES")
            .setCheck(null)
            .appendField("RES");
        this.appendValueInput("DC")
            .setCheck(null)
            .appendField("DC");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("BLK")
            .setCheck(null)
            .appendField("BLK");
        this.appendDummyInput()
            .appendField("版本")
            .appendField(new Blockly.FieldDropdown([["ST7789", "ST7789_driver_command 1"], ["ST7789_V2", "ST7789_driver_command 0"]]), "v");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('引脚默认使用PC5(SCK),PC6(SDA)');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["白色", "ST7789_WHITE"], ["黑色", "ST7789_BLACK"], ["蓝色", "ST7789_BLUE"], ["淡紫色", "ST7789_BRED"], ["青蓝色", "ST7789_GBLUE"], ["红色", "ST7789_RED"], ["洋红色", "ST7789_MAGENTA"], ["绿色", "ST7789_GREEN"], ["青色", "ST7789_CYAN"], ["黄色", "ST7789_YELLOW"], ["棕色", "ST7789_BROWN"], ["棕红色", "ST7789_BRRED"], ["灰色", "ST7789_GRAY"], ["深蓝色", "ST7789_DARKBLUE"], ["浅蓝色", "ST7789_LIGHTBLUE"], ["灰蓝色", "ST7789_GRAYBLUE"], ["浅绿色", "ST7789_LIGHTGREEN"], ["浅灰色", "ST7789_LGRAY"], ["浅灰蓝色", "ST7789_LGRAYBLUE"], ["浅棕蓝色", "ST7789_LBBLUE"]]), "color");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏初始化(80并口)");
        this.appendValueInput("WIDTH")
            .setCheck(null)
            .appendField("宽度");
        this.appendValueInput("HEIGHT")
            .setCheck(null)
            .appendField("高度");
        this.appendValueInput("RD")
            .setCheck(null)
            .appendField("RD");
        this.appendValueInput("WR")
            .setCheck(null)
            .appendField("WR");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("RES")
            .setCheck(null)
            .appendField("RES");
        this.appendDummyInput()
            .appendField("DATA")
            .appendField(new Blockly.FieldDropdown([["GPIOA", "GPIOA"], ["GPIOB", "GPIOB"], ["GPIOC", "GPIOC"], ["GPIOD", "GPIOD"]]), "DATA");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["(低8位)0-7", "0"], ["高低8位)8-15", "1"]]), "PORT_TYPE");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_clear'] = {
    init: function() {
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("ST7789彩屏清屏并设置背景颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_drawline'] = {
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
Blockly.Blocks['st7789_drawrect'] = {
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
Blockly.Blocks['st7789_drawcircle'] = {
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
Blockly.Blocks['st7789_triangle'] = {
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
Blockly.Blocks['st7789_roundrect'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("ST7789彩屏绘制圆角矩形")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_setcursor'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏设置光标位置");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_settextcolor'] = {
    init: function() {
        this.appendValueInput("textcolor")
            .setCheck("Number")
            .appendField("ST7789彩屏设置打印颜色");
        this.appendValueInput("textbgcolor")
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
Blockly.Blocks['st7789_settextsize'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏设置打印字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_print'] = {
    init: function() {
        this.appendValueInput("text")
            .setCheck(null)
            .appendField("ST7789彩屏打印")
            .appendField(new Blockly.FieldDropdown([["不换行", "print"], ["换行", "println"]]), "print_type");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_showfont'] = {
    init: function() {
        this.appendValueInput("font")
            .setCheck("String")
            .appendField("ST7789彩屏显示汉字");
        this.appendDummyInput()
            .appendField(" 字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_setwrap'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏打印自动换行")
            .appendField(new Blockly.FieldDropdown([["开启", "true"], ["关闭", "false"]]), "bool");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_setbgmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7789彩屏打印颜色与背景色")
            .appendField(new Blockly.FieldDropdown([["叠加", "1"], ["无叠加", "0"]]), "bool");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
Blockly.Blocks['st7789_set_direction'] = {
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
Blockly.Blocks['st7789_drawpoint'] = {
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
Blockly.Blocks['st7789_showpicture'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("ST7789彩屏显示图片X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("宽度");
        this.appendValueInput("width")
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
Blockly.Blocks['st7789_color_block'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldColour("#ff0000"), "color_type");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&extra=');
    }
};
