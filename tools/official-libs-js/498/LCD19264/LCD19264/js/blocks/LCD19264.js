Blockly.Blocks['lcd19264_show_num_drawing'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("lcd19264 显示数字");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("x");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("y");
        this.appendValueInput("sz")
            .setCheck(null)
            .appendField("数字");
        this.appendValueInput("size")
            .setCheck(null)
            .appendField("字体大小");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd19264_show_string_drawing'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("lcd19264 显示字符串");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("x");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("y");
        this.appendValueInput("zfc")
            .setCheck(null)
            .appendField("字符串");
        this.appendValueInput("size")
            .setCheck(null)
            .appendField("字体大小");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd19264_show_char_drawing'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("lcd19264 显示一个字符");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("x");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("y");
        this.appendValueInput("zf")
            .setCheck(null)
            .appendField("字符");
        this.appendValueInput("size")
            .setCheck(null)
            .appendField("字体大小");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd19264_drawimage'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("lcd19264 显示图片");
        this.appendValueInput("image")
            .setCheck(null)
            .appendField("数组");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd19264_show_font'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("lcd19264 显示汉字");
        this.appendValueInput("hz")
            .setCheck(null)
            .appendField("汉字");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("x");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("y");
        this.appendDummyInput()
            .appendField("字体大小")
            .appendField(new Blockly.FieldDropdown([["12", "12"], ["16", "16"], ["24", "24"], ["32", "32"]]), "size");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd19264_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD19264清屏");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lcd19264_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LCD19264屏幕初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
