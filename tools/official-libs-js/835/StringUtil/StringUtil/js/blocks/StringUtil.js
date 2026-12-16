Blockly.Blocks['data_empty'] = {
    init: function() {
        this.appendValueInput("input_string")
            .setCheck("String")
            .appendField("字符串");
        this.appendDummyInput()
            .appendField("为空");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('如果含有空格是不算空的');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_contains'] = {
    init: function() {
        this.appendValueInput("input_string")
            .setCheck("String")
            .appendField("字符串");
        this.appendValueInput("target_string")
            .setCheck("String")
            .appendField("含有");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_split_string_by_delimiter'] = {
    init: function() {
        this.appendValueInput("input_string")
            .setCheck("String")
            .appendField("对字符串");
        this.appendDummyInput()
            .appendField("通过（分隔符）");
        this.appendValueInput("delimiter")
            .setCheck("String");
        this.appendDummyInput()
            .appendField("分割为动态数组");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('返回的类型为字符串动态数据，建议安装我的集合工具类拓展哦');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_trim_string'] = {
    init: function() {
        this.appendValueInput("input_string")
            .setCheck("String")
            .appendField("去除两端空格");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_sub_string_rannge'] = {
    init: function() {
        this.appendValueInput("input_string")
            .setCheck("String")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("裁剪字符串");
        this.appendValueInput("start_index")
            .setCheck("Number")
            .appendField("索引范围从");
        this.appendValueInput("end_index")
            .setCheck("Number")
            .appendField("开始到");
        this.appendDummyInput()
            .appendField("结束");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_sub_string'] = {
    init: function() {
        this.appendValueInput("input_string")
            .setCheck("String")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("裁剪字符串");
        this.appendValueInput("start_index")
            .setCheck("Number")
            .appendField("索引范围从");
        this.appendDummyInput()
            .appendField("开始到结束");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_blank'] = {
    init: function() {
        this.appendValueInput("input_string")
            .setCheck("String")
            .appendField("字符串");
        this.appendDummyInput()
            .appendField("没有内容");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip('如果含有空格是不算空的');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
