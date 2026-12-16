Blockly.Blocks['declare_vector'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("是类型");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("String"), "type");
        this.appendDummyInput()
            .appendField("的动态数组");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['declare_vector_assignment'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("是类型");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("String"), "type");
        this.appendDummyInput()
            .appendField("的动态数组并赋值为");
        this.appendValueInput("assignment")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_vector_length'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("的数量");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_vector_add'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendValueInput("data")
            .setCheck(null)
            .appendField("添加元素");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_vector_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("清空动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_vector_remove'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendValueInput("index")
            .setCheck("Number")
            .appendField("移除索引为");
        this.appendDummyInput()
            .appendField("的元素");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_vector_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendValueInput("index")
            .setCheck("Number")
            .appendField("索引为");
        this.appendDummyInput()
            .appendField("的元素");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_vector_get_from'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("的");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["首个", "front"], ["末尾", "back"]]), "position")
            .appendField("元素");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_vector_remove_end'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("移除动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("最后元素");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_vector_iterator_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("起始迭代器");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_vector_empty'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("为空");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_vector_remove_first'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("移除动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("起始元素");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['declare_vector_iterator_assignment'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Iterator"), "iterator_variable");
        this.appendDummyInput()
            .appendField("是动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("的");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["起始", "begin"], ["末尾", "end"]]), "iterator");
        this.appendDummyInput()
            .appendField("迭代器并赋值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_vector_for'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("遍历动态数组")
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("并使用")
            .appendField(new Blockly.FieldVariable("Item"), "item")
            .appendField("作为遍历元素");
        this.appendStatementInput("code")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_vector_iterator_end'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("动态数组");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("List"), "variable");
        this.appendDummyInput()
            .appendField("末尾迭代器");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
