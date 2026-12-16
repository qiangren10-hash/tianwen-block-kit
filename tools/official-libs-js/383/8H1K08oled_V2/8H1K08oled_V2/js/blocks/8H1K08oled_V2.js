Blockly.Blocks['stc8h1k08oled_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED初始化");
        this.appendValueInput("scl")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("sda")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("arrd")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_display'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED更新显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('请先清屏再更新显示');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('请先清屏再更新显示');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_show_char'] = {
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
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_show_string'] = {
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
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_show_num'] = {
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
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_show_hz'] = {
    init: function() {
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("OLED显示汉字");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("坐标X");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("Y");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_show_xd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED绘制线段");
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
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "lm");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc8h1k08oled_show_jx'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED绘制矩形");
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
            .appendField(new Blockly.FieldDropdown([["亮", "1"], ["灭", "0"]]), "name");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
