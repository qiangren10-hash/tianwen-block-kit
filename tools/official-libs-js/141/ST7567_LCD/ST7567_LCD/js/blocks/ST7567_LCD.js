Blockly.Blocks['st7567_12864_bmp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.setOutput(true, "Array");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7567_LCD初始化")
            .appendField("像素大小X ")
            .appendField(new Blockly.FieldNumber(128, 32, 240), "NAME")
            .appendField("Y")
            .appendField(new Blockly.FieldNumber(64, 32, 240), "NAME1");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("复位RST");
        this.appendValueInput("CS")
            .setCheck(null)
            .appendField("片选CS");
        this.appendValueInput("A0")
            .setCheck(null)
            .appendField("命令A0");
        this.appendValueInput("SI")
            .setCheck(null)
            .appendField("数据SI");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("时钟SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7567_LCD更新缓存显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7567_LCD清空缓存");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_char'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Number")
            .appendField("ST7567_LCD显示字符");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_string'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("ST7567_LCD显示字符串");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("ST7567_LCD显示数字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("ST7567_LCD显示小数");
        this.appendValueInput("precision")
            .setCheck("Number")
            .appendField("精度");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_font'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("ST7567_LCD显示汉字");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_line'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7567_LCD")
            .appendField(new Blockly.FieldDropdown([["绘制线段", "7_show_line"], ["绘制矩形框", "7_show_rectangle"], ["填充矩形", "7_fill_rectangle"]]), "NAME");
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
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_circle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7567_LCD")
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
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "PIXEL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_triangel'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ST7567_LCD")
            .appendField(new Blockly.FieldDropdown([["绘制三角形", "7_show_triangel"], ["填充三角形", "7_fill_triangel"]]), "NAME");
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
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
Blockly.Blocks['st7567_lcd_show_bmp'] = {
    init: function() {
        this.appendValueInput("bmp")
            .setCheck("Array")
            .appendField("ST7567_LCD显示图片");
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
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=304&highlight=12864');
    }
};
