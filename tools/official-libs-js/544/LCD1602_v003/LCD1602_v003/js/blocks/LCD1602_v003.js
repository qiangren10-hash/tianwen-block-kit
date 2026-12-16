Blockly.Blocks['liquidcrysta_clear_v103'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602（并口）液晶屏清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_init_v103'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602（并口）液晶屏初始化");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendDummyInput()
            .appendField("DATA")
            .appendField(new Blockly.FieldDropdown([["GPIOC", "GPIOC"]]), "DATA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_char_v103'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Number")
            .appendField("1602（并口）液晶屏显示字符");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_string_v103'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("1602（并口）液晶屏显示字符串");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_num_v103'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("1602（并口）液晶屏显示数字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['liquidcrysta_show_float_v103'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("1602（并口）液晶屏显示小数");
        this.appendDummyInput()
            .appendField("精度")
            .appendField(new Blockly.FieldDropdown([["保留一位", "1"], ["保留二位", "2"], ["保留三位", "3"], ["保留四位", "4"]]), "precision");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）初始化");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_setcursor'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendValueInput("X")
            .setCheck(null)
            .appendField("设置坐标 X");
        this.appendValueInput("Y")
            .setCheck(null)
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_printstr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("显示字符串");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_blink_on'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("开启光标闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_blink_off'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("关闭光标闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_cursor_on'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("开启下划线闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_cursor_off'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("关闭下划线闪烁");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_nodisplay'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("关闭显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("开启显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_nobacklight'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("关闭背光");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
Blockly.Blocks['v103_liquidcrystal_backlight'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("1602液晶屏（IIC）");
        this.appendDummyInput()
            .appendField("SDA")
            .appendField(new Blockly.FieldDropdown([["PC1", "PC1"]]), "SDA");
        this.appendDummyInput()
            .appendField("SCL")
            .appendField(new Blockly.FieldDropdown([["PC2", "PC2"]]), "SCL");
        this.appendDummyInput()
            .appendField("开启背光");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1128');
    }
};
