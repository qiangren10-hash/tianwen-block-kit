Blockly.Blocks['set_direction_n'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏设置显示方向")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['st7789_80_init'] = {
    init: function() {
        this.appendValueInput("W")
            .setCheck(null)
            .appendField("ST7789初始化（80并口）")
            .appendField("W");
        this.appendValueInput("H")
            .setCheck(null)
            .appendField("H");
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
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RST");
        this.appendDummyInput()
            .appendField("DATA")
            .appendField(new Blockly.FieldDropdown([["GPIOA", "PA"], ["GPIOB", "PB"]]), "DATA")
            .appendField(new Blockly.FieldDropdown([["(低8位)0-7", "0"]]), "H_l");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['st7789_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["白色", "ST7789_WHITE"], ["黑色", "ST7789_BLACK"], ["蓝色", "ST7789_BLUE"], ["淡紫色", "ST7789_BRED"], ["青蓝色", "ST7789_GBLUE"], ["红色", "ST7789_RED"], ["洋红色", "ST7789_MAGENTA"], ["绿色", "ST7789_GREEN"], ["青色", "ST7789_CYAN"], ["黄色", "ST7789_YELLOW"], ["棕色", "ST7789_BROWN"], ["棕红色", "ST7789_BRRED"], ["灰色", "ST7789_GRAY"], ["深蓝色", "ST7789_DARKBLUE"], ["浅蓝色", "ST7789_LIGHTBLUE"], ["灰蓝色", "ST7789_GRAYBLUE"], ["浅绿色", "ST7789_LIGHTGREEN"], ["浅灰色", "ST7789_LGRAY"], ["浅灰蓝色", "ST7789_LGRAYBLUE"], ["浅棕蓝色", "ST7789_LBBLUE"]]), "color");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['st7789_clear'] = {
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
Blockly.Blocks['st7789_drawline'] = {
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
Blockly.Blocks['st7789_drawrect'] = {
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
Blockly.Blocks['st7789_drawcircle'] = {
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
Blockly.Blocks['st7789_triangle'] = {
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
Blockly.Blocks['st7789_roundrect'] = {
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
Blockly.Blocks['st7789_setcursor'] = {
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
Blockly.Blocks['st7789_settextcolor'] = {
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
Blockly.Blocks['st7789_settextsize'] = {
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
Blockly.Blocks['st7789_print'] = {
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
Blockly.Blocks['st7789_soft_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("彩屏初始化（模拟SPI）");
        this.appendValueInput("W")
            .setCheck(null)
            .appendField("W");
        this.appendValueInput("H")
            .setCheck(null)
            .appendField("H");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RST");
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
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['st7789_showfont'] = {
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
Blockly.Blocks['st7789_setwrap'] = {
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
Blockly.Blocks['st7789_setbgmode'] = {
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
Blockly.Blocks['st7789_set_direction'] = {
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
Blockly.Blocks['st7789_drawpoint'] = {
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
Blockly.Blocks['st7789_showpicture'] = {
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
Blockly.Blocks['st7789_color_block'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldColour("#ff0000"), "st7789_color_type");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['st7789_showqrcode'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("彩屏显示二维码X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("版本")
            .appendField(new Blockly.FieldDropdown([["1(21x21)", "1"], ["2(25x25)", "2"], ["3(29x29)", "3"], ["4(33x33)", "4"], ["5(37x37)", "5"], ["6(41x41)", "6"], ["7(45x45)", "7"], ["8(49x49)", "8"], ["9(53x53)", "9"], ["10(57x57)", "10"], ["11(61x61)", "11"], ["12(65x65)", "12"], ["13(69x69)", "13"], ["14(73x73)", "14"], ["15(77x77)", "15"], ["16(81x81)", "16"], ["17(85x85)", "17"], ["18(89x89)", "18"], ["19(93x93)", "19"], ["20(101x101)", "20"], ["21(101x101)", "21"], ["22(105x105)", "22"], ["23(109x109)", "23"], ["24(113x113)", "24"], ["25(117x117)", "25"], ["26(121x121)", "26"], ["27(125x125)", "27"], ["28(129x129)", "28"], ["29(133x133)", "29"], ["30(137x137)", "30"], ["31(141x141)", "31"], ["32(145x145)", "32"], ["33(149x149)", "33"], ["34(153x153)", "34"], ["35(157x157)", "35"], ["36(161x161)", "36"], ["37(165x165)", "37"], ["38(169x169)", "38"], ["39(173x173)", "39"], ["40(177x177)", "40"]]), "size");
        this.appendDummyInput()
            .appendField("纠错等级")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "ecc");
        this.appendDummyInput()
            .appendField("信息")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1153&page=1&extra=#pid3075');
    }
};
Blockly.Blocks['st7789_set_rgb'] = {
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
