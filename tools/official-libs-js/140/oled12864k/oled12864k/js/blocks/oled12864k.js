Blockly.Blocks['oled12864_bmp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.setOutput(true, "Array");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_display_off'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED关闭显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_display_on'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED开启显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED更新显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_char'] = {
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
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_string'] = {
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
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_num'] = {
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
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("OLED显示小数");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_font'] = {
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
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_line'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED")
            .appendField(new Blockly.FieldDropdown([["绘制线段", "d_show_line"], ["绘制矩形框", "d_show_rectangle"], ["填充矩形", "d_fill_rectangle"]]), "NAME");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_circle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_triangel'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED")
            .appendField(new Blockly.FieldDropdown([["绘制三角形", "d_show_triangel"], ["填充三角形", "d_fill_triangel"]]), "NAME");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
Blockly.Blocks['oled12864_show_bmp'] = {
    init: function() {
        this.appendValueInput("bmp")
            .setCheck("Array")
            .appendField("OLED显示图片");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=260');
    }
};
