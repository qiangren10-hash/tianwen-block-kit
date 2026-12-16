Blockly.Blocks['oled12864_bmp_hd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.setOutput(true, "Array");
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_init_hd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED初始化");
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
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_display_hd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED更新显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_clear_hd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_char_hd'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Number")
            .appendField("OLED显示字符");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字符大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_string_hd'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("OLED显示字符串");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字符大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_num_hd'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("OLED显示数字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字符大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_float_hd'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("OLED显示小数");
        this.appendDummyInput()
            .appendField("精度")
            .appendField(new Blockly.FieldDropdown([["1位", "1"], ["2位", "2"], ["3位", "3"], ["4位", "4"]]), "precision");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字符大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_font_hd'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("OLED显示汉字");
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
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_line_hd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED")
            .appendField(new Blockly.FieldDropdown([["绘制线段", "draw_line"], ["绘制矩形框", "draw_rectangle"], ["填充矩形", "fill_rectangle"]]), "NAME");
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
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_circle_hd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED")
            .appendField(new Blockly.FieldDropdown([["绘制圆形", "draw_circle"], ["填充圆形", "fill_circle"]]), "FILL");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("圆心坐标X0");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y0");
        this.appendValueInput("r")
            .setCheck("Number")
            .appendField("半径");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_triangel_hd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED")
            .appendField(new Blockly.FieldDropdown([["绘制三角形", "draw_triangle"], ["填充三角形", "fill_triangle"]]), "NAME");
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
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
Blockly.Blocks['oled12864_show_bmp_hd'] = {
    init: function() {
        this.appendValueInput("bmp")
            .setCheck("Array")
            .appendField("OLED显示图片");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("起始坐标X");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("图片宽度");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("图片高度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(165);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1125&page=1&extra=#pid2996');
    }
};
