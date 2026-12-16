Blockly.Blocks['ssd1306_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "color");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SSD1306初始化");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SSD1306清屏");
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_draw_line'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("SSD1306画线从坐标 X1");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_draw_rectangle'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("SSD1306绘制矩形")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_draw_circle'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("SSD1306绘制圆")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_draw_triangel'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("SSD1306绘制三角形")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_draw_round_rect'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("SSD1306绘制圆角矩形")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_show_char'] = {
    init: function() {
        this.appendValueInput("chr")
            .setCheck(null)
            .appendField("SSD1306显示字符");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_show_font'] = {
    init: function() {
        this.appendValueInput("font")
            .setCheck("String")
            .appendField("SSD1306显示汉字");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("Y");
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("状态");
        this.appendDummyInput()
            .appendField(" 字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_show_picture'] = {
    init: function() {
        this.appendValueInput("x1")
            .setCheck("Number")
            .appendField("SSD1306显示图片X");
        this.appendValueInput("y1")
            .setCheck("Number")
            .appendField("Y");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField("长度");
        this.appendValueInput("y2")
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SSD1306更新显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_draw_pixel'] = {
    init: function() {
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("SSD1306画点   坐标 X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("y");
        this.appendValueInput("color")
            .setCheck("Number")
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_show_string'] = {
    init: function() {
        this.appendValueInput("str")
            .setCheck(null)
            .appendField("SSD1306显示字符串");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_show_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("SSD1306显示数字");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};
Blockly.Blocks['ssd1306_show_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck(null)
            .appendField("SSD1306显示小数");
        this.appendValueInput("precision")
            .setCheck(null)
            .appendField("精度");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("Y");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendValueInput("color")
            .setCheck(null)
            .appendField("状态");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1185&page=1&extra=#pid3161');
    }
};

/* Scoped pin selector: other chips keep their original pins_digital block behavior. */
Blockly.Blocks['ssd1306_i2c_pin'] = {
    init: function() {
        if (typeof board_type !== 'undefined' && board_type === 'stc32g144k') {
            var options = [];
            var ports = '0123456789AB';
            for (var port = 0; port < ports.length; port++) {
                for (var bit = 0; bit <= (port === 5 ? 4 : 7); bit++) {
                    var pin = 'P' + ports.charAt(port) + '_' + bit;
                    options.push([pin, pin]);
                }
            }
            this.setColour(260);
            this.appendDummyInput().appendField(new Blockly.FieldDropdown(options), 'PIN');
            this.setOutput(true, [Number, 'Number']);
            this.setTooltip('STC32G144K GPIO.h: P0-PB; P5.0-P5.4. I2C requires external pull-ups.');
        } else {
            Blockly.Blocks.pins_digital.init.call(this);
        }
    }
};
