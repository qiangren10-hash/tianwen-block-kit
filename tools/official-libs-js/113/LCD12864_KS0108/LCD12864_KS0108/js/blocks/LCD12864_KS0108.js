Blockly.Blocks['lcd12864_show_font_ks0108'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD12864_KS0108显示汉字");
        this.appendValueInput("lenth")
            .setCheck("String");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.appendDummyInput()
            .appendField("  字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.appendDummyInput()
            .appendField("   亮/灭")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "pixel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd12864_display_ks0108'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD12864_KS0108更新显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd12864_show_float_ks0108'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD12864_KS0108显示小数");
        this.appendValueInput("num")
            .setCheck("Number");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.appendValueInput("precision")
            .setCheck("Number")
            .appendField("精度（1~4）");
        this.appendDummyInput()
            .appendField("  字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "size");
        this.appendDummyInput()
            .appendField("  亮/灭")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "pixel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd12864_show_num_ks0108'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD12864_KS0108显示数字");
        this.appendValueInput("num")
            .setCheck("Number");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.appendDummyInput()
            .appendField("  字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "size");
        this.appendDummyInput()
            .appendField("亮/灭")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "pixel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd12864_show_string_ks0108'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD12864_KS0108显示字符串");
        this.appendValueInput("chr2")
            .setCheck("String");
        this.appendValueInput("x2")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y2")
            .setCheck("Number")
            .appendField("坐标Y");
        this.appendDummyInput()
            .appendField("   字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "size2");
        this.appendDummyInput()
            .appendField("   亮/灭")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "pixel2");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd12864_show_char_ks0108'] = {
    init: function() {
        this.appendValueInput("chr")
            .setCheck("Number")
            .appendField("LCD12864_KS0108显示一个字符");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("坐标Y");
        this.appendDummyInput()
            .appendField("  字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"]]), "size");
        this.appendDummyInput()
            .appendField("  亮/灭")
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "pixel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd12864_clear_ks0108'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD12864_KS0108清屏");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd12864_init_ks0108'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD12864_KS0108初始化");
        this.appendValueInput("RS")
            .setCheck(null)
            .appendField("RS");
        this.appendValueInput("RW")
            .setCheck(null)
            .appendField("RW");
        this.appendValueInput("E")
            .setCheck(null)
            .appendField("E");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RST");
        this.appendValueInput("CS1")
            .setCheck(null)
            .appendField("CS1");
        this.appendValueInput("CS2")
            .setCheck(null)
            .appendField("CS2");
        this.appendValueInput("DATA")
            .setCheck(null)
            .appendField("DATA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
