Blockly.Blocks['ssd1106_init_har'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106初始化(硬件IIC)");
        this.appendValueInput("WIDTH")
            .setCheck(null)
            .appendField("宽度");
        this.appendValueInput("HEIGHT")
            .setCheck(null)
            .appendField("高度");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('CH32V003硬件IIC PC2(SCL),PC1(SDA)  CH32V103硬件IIC PB6(SCL),PB7(SDA)');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["灭", "0"], ["亮", "1"]]), "color");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106初始化(软件IIC)");
        this.appendValueInput("WIDTH")
            .setCheck(null)
            .appendField("宽度");
        this.appendValueInput("HEIGHT")
            .setCheck(null)
            .appendField("高度");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106清屏");
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_drawline'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("SH1106画线从坐标 X1");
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
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_drawrect'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("SH1106绘制矩形")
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
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_drawcircle'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("SH1106绘制圆")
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
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_triangle'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("SH1106绘制三角形")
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
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_roundrect'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("SH1106绘制圆角矩形")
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
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_setcursor'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106设置光标位置");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_settextsize'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106设置打印字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_print'] = {
    init: function() {
        this.appendValueInput("text")
            .setCheck(null)
            .appendField("SH1106打印")
            .appendField(new Blockly.FieldDropdown([["不换行", "print"], ["换行", "println"]]), "print_type");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_showfont'] = {
    init: function() {
        this.appendValueInput("font")
            .setCheck("String")
            .appendField("SH1106显示汉字");
        this.appendDummyInput()
            .appendField(" 字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_setwrap'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106打印自动换行")
            .appendField(new Blockly.FieldDropdown([["开启", "true"], ["关闭", "false"]]), "bool");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_set_direction'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106设置显示方向")
            .appendField(new Blockly.FieldDropdown([["0°", "0"], ["90°", "1"], ["180°", "2"], ["270°", "3"]]), "dir");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_drawpoint'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("SH1106画点坐标 X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_showpicture'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("SH1106显示图片X");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SH1106更新显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
Blockly.Blocks['ssd1106_set_text_color'] = {
    init: function() {
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("SH1106设置打印状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1190&extra=');
    }
};
