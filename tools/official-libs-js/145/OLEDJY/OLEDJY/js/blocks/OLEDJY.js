Blockly.Blocks['shuzu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("mylist"), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, "Array");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('51还是占用资源太多，简单显示还行复杂不太稳定。。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_display_on'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED开启显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('右键帮助论坛OLED交流区');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_display_off'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED关闭显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('右键帮助论坛OLED交流区');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_liangdu'] = {
    init: function() {
        this.appendValueInput("liang")
            .setCheck(null)
            .appendField("OLED调节亮度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('设置亮度默认255，可以不设');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("OLED清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('右键帮助论坛OLED交流区');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_clearx'] = {
    init: function() {
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("OLED指定擦除")
            .appendField("从第");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("页;第");
        this.appendValueInput("y0")
            .setCheck("Number")
            .appendField("列;到第");
        this.appendValueInput("x0")
            .setCheck("Number")
            .appendField("页;第");
        this.appendDummyInput()
            .appendField("列");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('简易库是按页显示的，一页是8行。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_show_char'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Number")
            .appendField("OLED显示字符");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("在第");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("页;第");
        this.appendDummyInput()
            .appendField("列;字体大小")
            .appendField(new Blockly.FieldDropdown([["6x8", "8"], ["8x16", "16"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('简易库是按页显示的，一页是8行。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_show_string'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("String")
            .appendField("OLED显示字符串");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("在第");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("页;第");
        this.appendDummyInput()
            .appendField("列;字体大小")
            .appendField(new Blockly.FieldDropdown([["6x8", "8"], ["8x16", "16"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('简易库是按页显示的，一页是8行。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_show_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("OLED显示数字");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("在第");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("页;第");
        this.appendDummyInput()
            .appendField("列;字体大小")
            .appendField(new Blockly.FieldDropdown([["6x8", "8"], ["8x16", "16"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('简易库是按页显示的，一页是8行。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_show_float'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("OLED显示小数");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("在第");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("页;第");
        this.appendDummyInput()
            .appendField("列;精度")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]), "jingdu")
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["6x8", "8"], ["8x16", "16"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('简易库是按页显示的，一页是8行。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_show_font'] = {
    init: function() {
        this.appendValueInput("string")
            .setCheck("String")
            .appendField("OLED显示汉字");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("在第");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("页;第");
        this.appendDummyInput()
            .appendField("列;字体大小")
            .appendField(new Blockly.FieldDropdown([["16x16", "ow_font16"], ["24x24", "ow_font24"], ["32x32", "ow_font32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('简易库是按页显示的，一页是8行。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
Blockly.Blocks['oledj_drawbmp'] = {
    init: function() {
        this.appendValueInput("char")
            .setCheck("Array")
            .appendField("OLED显示BMP图片数组");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("在第");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("页;第");
        this.appendValueInput("l")
            .setCheck("Number")
            .appendField("列;图片宽度");
        this.appendValueInput("h")
            .setCheck("Number")
            .appendField("图片高度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('简易库是按页显示的，一页是8行。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=295&extra=');
    }
};
