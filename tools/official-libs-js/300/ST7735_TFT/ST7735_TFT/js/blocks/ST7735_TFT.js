Blockly.Blocks['tft_st7735_direction'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("屏幕旋转方向↺")
            .appendField(new Blockly.FieldDropdown([["0°", "0"], ["90°", "1"], ["180°", "2"], ["270°", "3"]]), "NAME")
            .appendField("地址偏移X")
            .appendField(new Blockly.FieldNumber(25, 0, 80), "DIZIX")
            .appendField("Y")
            .appendField(new Blockly.FieldNumber(1, 0, 80), "DIZIY");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_yanse'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["白色", "TFT_LCD_WHITE"], ["黑色", "TFT_LCD_BLACK"], ["蓝色", "TFT_LCD_BLUE"], ["淡紫色", "TFT_LCD_BRED"], ["青蓝色", "TFT_LCD_GBLUE"], ["红色", "TFT_LCD_RED"], ["品红色", "TFT_LCD_MAGENTA"], ["绿色", "TFT_LCD_GREEN"], ["青色", "TFT_LCD_CYAN"], ["黄色", "TFT_LCD_YELLOW"], ["棕色", "TFT_LCD_BROWN"], ["棕红色", "TFT_LCD_BRRED"], ["灰色", "TFT_LCD_GRAY"], ["深蓝色", "TFT_LCD_DARKBLUE"], ["浅蓝色", "TFT_LCD_LIGHTBLUE"], ["灰蓝色", "TFT_LCD_GRAYBLUE"], ["浅绿色", "TFT_LCD_LIGHTGREEN"], ["浅灰色", "TFT_LCD_LGRAY"], ["浅灰蓝色", "TFT_LCD_LGRAYBLUE"], ["浅棕蓝色", "TFT_LCD_LBBLUE"]]), "yanse");
        this.setOutput(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_bmp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.setOutput(true, "Array");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7735_TFT初始化")
            .appendField("像素大小X ")
            .appendField(new Blockly.FieldNumber(80, 64, 240), "NAME")
            .appendField("Y")
            .appendField(new Blockly.FieldNumber(160, 64, 320), "NAME1");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("复位RST");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("片选CS");
        this.appendValueInput("A0")
            .setCheck(null)
            .appendField("命令A0");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("数据SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("时钟SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7735_TFT清屏");
        this.appendValueInput("NAME")
            .setCheck(null)
            .appendField("背景画");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_char'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck(null)
            .appendField("ST7735_TFT")
            .appendField("显示字符");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fse")
            .setCheck(null)
            .appendField("字符色");
        this.appendValueInput("bse")
            .setCheck(null)
            .appendField("背景色");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "ziti")
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["不叠加", "0"], ["叠加", "1"]]), "die");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_string'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck(null)
            .appendField("ST7735_TFT")
            .appendField("显示字符串");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fse")
            .setCheck(null)
            .appendField("字符色");
        this.appendValueInput("bse")
            .setCheck(null)
            .appendField("背景色");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "ziti")
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["不叠加", "0"], ["叠加", "1"]]), "die");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("ST7735_TFT")
            .appendField("显示数字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fse")
            .setCheck(null)
            .appendField("字符色");
        this.appendValueInput("bse")
            .setCheck(null)
            .appendField("背景色");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "ziti")
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["不叠加", "0"], ["叠加", "1"]]), "die");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("ST7735_TFT")
            .appendField("显示小数");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fse")
            .setCheck(null)
            .appendField("字符色");
        this.appendValueInput("bse")
            .setCheck(null)
            .appendField("背景色");
        this.appendDummyInput()
            .appendField("精度")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "jdu")
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "ziti")
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["不叠加", "0"], ["叠加", "1"]]), "die");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_font'] = {
    init: function() {
        this.appendValueInput("hzi")
            .setCheck(null)
            .appendField("ST7735_TFT")
            .appendField("显示汉字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("fse")
            .setCheck(null)
            .appendField("字符色");
        this.appendValueInput("bse")
            .setCheck(null)
            .appendField("背景色");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "ziti")
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["不叠加", "0"], ["叠加", "1"]]), "die");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_gui_drawpoint'] = {
    init: function() {
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("ST7735_TFT画点")
            .appendField("坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("yse")
            .setCheck(null)
            .appendField("画笔颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_draw_triangel'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7735_TFT")
            .appendField(new Blockly.FieldDropdown([["绘制三角形", "S_draw_triangel"], ["填充三角形", "S_fill_triangel"]]), "NAME");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("坐标X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y1");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField("坐标X2");
        this.appendValueInput("y2")
            .setCheck("Number")
            .appendField("Y2");
        this.appendValueInput("yse")
            .setCheck(null)
            .appendField("画笔颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_line'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7735_TFT")
            .appendField(new Blockly.FieldDropdown([["绘制矩形框", "S_draw_rectangle"], ["填充矩形", "S_fill_rectangle"]]), "NAME");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("坐标X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y1");
        this.appendValueInput("yse")
            .setCheck(null)
            .appendField("画笔颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_circle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7735_TFT")
            .appendField(new Blockly.FieldDropdown([["绘制圆形", "0"], ["填充圆形", "1"]]), "FILL");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("圆心坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("r")
            .setCheck("Number")
            .appendField("半径");
        this.appendValueInput("yse")
            .setCheck(null)
            .appendField("画笔颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_show_bmp'] = {
    init: function() {
        this.appendValueInput("bmp")
            .setCheck("Array")
            .appendField("ST7735_TFT显示图片");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("图片宽度");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("高度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_draw_line'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7735_TFT绘制线段");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("坐标X1");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y1");
        this.appendValueInput("yse")
            .setCheck(null)
            .appendField("画笔粗细（0~2）")
            .appendField(new Blockly.FieldNumber(0, 0, 2), "NAME")
            .appendField("画笔颜色");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
Blockly.Blocks['st7735_tft_yanse1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["黑色", "TFT_LCD_BLACK"], ["白色", "TFT_LCD_WHITE"], ["蓝色", "TFT_LCD_BLUE"], ["淡紫色", "TFT_LCD_BRED"], ["青蓝色", "TFT_LCD_GBLUE"], ["红色", "TFT_LCD_RED"], ["品红色", "TFT_LCD_MAGENTA"], ["绿色", "TFT_LCD_GREEN"], ["青色", "TFT_LCD_CYAN"], ["黄色", "TFT_LCD_YELLOW"], ["棕色", "TFT_LCD_BROWN"], ["棕红色", "TFT_LCD_BRRED"], ["灰色", "TFT_LCD_GRAY"], ["深蓝色", "TFT_LCD_DARKBLUE"], ["浅蓝色", "TFT_LCD_LIGHTBLUE"], ["灰蓝色", "TFT_LCD_GRAYBLUE"], ["浅绿色", "TFT_LCD_LIGHTGREEN"], ["浅灰色", "TFT_LCD_LGRAY"], ["浅灰蓝色", "TFT_LCD_LGRAYBLUE"], ["浅棕蓝色", "TFT_LCD_LBBLUE"]]), "yanse");
        this.setOutput(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=537&highlight=st7735');
    }
};
