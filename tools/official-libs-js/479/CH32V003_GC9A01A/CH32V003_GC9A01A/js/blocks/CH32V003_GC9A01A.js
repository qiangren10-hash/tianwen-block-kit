Blockly.Blocks['gc9a01a_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["白色", "GC9A01A_LCD_WHITE"], ["黑色", "GC9A01A_LCD_BLACK"], ["蓝色", "GC9A01A_LCD_BLUE"], ["淡紫色", "GC9A01A_LCD_BRED"], ["青蓝色", "GC9A01A_LCD_GBLUE"], ["红色", "GC9A01A_LCD_RED"], ["洋红色", "GC9A01A_LCD_MAGENTA"], ["绿色", "GC9A01A_LCD_GREEN"], ["青色", "GC9A01A_LCD_CYAN"], ["黄色", "GC9A01A_LCD_YELLOW"], ["棕色", "GC9A01A_LCD_BROWN"], ["棕红色", "GC9A01A_LCD_BRRED"], ["灰色", "GC9A01A_LCD_GRAY"], ["深蓝色", "GC9A01A_LCD_DARKBLUE"], ["浅蓝色", "GC9A01A_LCD_LIGHTBLUE"], ["灰蓝色", "GC9A01A_LCD_GRAYBLUE"], ["浅绿色", "GC9A01A_LCD_LIGHTGREEN"], ["浅灰色", "GC9A01A_LCD_LGRAY"], ["浅灰蓝色", "GC9A01A_LCD_LGRAYBLUE"], ["浅棕蓝色", "GC9A01A_LCD_LBBLUE"]]), "color");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_clear'] = {
    init: function() {
        this.appendValueInput("color")
            .setCheck(null)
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
            .appendField("到坐标 X2");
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
Blockly.Blocks['gc9a01a_settextcolor'] = {
    init: function() {
        this.appendValueInput("textcolor")
            .setCheck("Number")
            .appendField("彩屏设置文本颜色");
        this.appendValueInput("textbgcolor")
            .setCheck("Number")
            .appendField("背景颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_settextsize'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏设置文本字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_print'] = {
    init: function() {
        this.appendValueInput("text")
            .setCheck(null)
            .appendField("彩屏打印")
            .appendField(new Blockly.FieldDropdown([["不换行", "print"], ["换行", "println"]]), "print_type");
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
            .appendField(new Blockly.FieldDropdown([["240*240", "240, 240"]]), "reso");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RES");
        this.appendValueInput("DC")
            .setCheck(null)
            .appendField("A0");
        this.appendValueInput("MOSI")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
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
        this.appendDummyInput()
            .appendField(" 字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_setwrap'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏文本自动换行")
            .appendField(new Blockly.FieldDropdown([["开启", "true"], ["关闭", "false"]]), "bool");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_setbgmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏文本颜色与背景色")
            .appendField(new Blockly.FieldDropdown([["叠加", "1"], ["无叠加", "0"]]), "bool");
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
            .appendField("彩屏显示图片 X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("width")
            .setCheck("Number")
            .appendField("宽度");
        this.appendValueInput("height")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_color_block'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldColour("#ff0000"), "gc9a01a_color_type");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_show_qrcode'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("彩屏显示二维码 X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("版本")
            .appendField(new Blockly.FieldDropdown([["1(21x21)", "1"], ["2(25x25)", "2"], ["3(29x29)", "3"], ["4(33x33)", "4"], ["5(37x37)", "5"], ["6(41x41)", "6"], ["7(45x45)", "7"], ["8(49x49)", "8"], ["9(53x53)", "9"], ["10(57x57)", "10"], ["11(61x61)", "11"], ["12(65x65)", "12"], ["13(69x69)", "13"], ["14(73x73)", "14"], ["15(77x77)", "15"], ["16(81x81)", "16"], ["17(85x85)", "17"], ["18(89x89)", "18"], ["19(93x93)", "19"], ["20(101x101)", "20"], ["21(101x101)", "21"], ["22(105x105)", "22"], ["23(109x109)", "23"], ["24(113x113)", "24"], ["25(117x117)", "25"], ["26(121x121)", "26"], ["27(125x125)", "27"], ["28(129x129)", "28"], ["29(133x133)", "29"], ["30(137x137)", "30"], ["31(141x141)", "31"], ["32(145x145)", "32"], ["33(149x149)", "33"], ["34(153x153)", "34"], ["35(157x157)", "35"], ["36(161x161)", "36"], ["37(165x165)", "37"], ["38(169x169)", "38"], ["39(173x173)", "39"], ["40(177x177)", "40"]]), "size");
        this.appendDummyInput()
            .appendField("纠错等级")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "level");
        this.appendValueInput("mesg")
            .setCheck(null)
            .appendField("信息");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_rgb_gbr_order'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏显示颜色模式切换(RGB/BGR)")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"]]), "bool");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['gc9a01a_hard_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏初始化（硬件SPI）");
        this.appendDummyInput()
            .appendField("分辨率")
            .appendField(new Blockly.FieldDropdown([["240*240", "240, 240"]]), "reso");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("CS");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RES");
        this.appendValueInput("DC")
            .setCheck(null)
            .appendField("A0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
