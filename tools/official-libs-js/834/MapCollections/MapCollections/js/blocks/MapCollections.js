Blockly.Blocks['declare_map_var'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendDummyInput()
            .appendField("是键类型为");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("uint32_t"), "key_type");
        this.appendDummyInput()
            .appendField("值类型为");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("String"), "value_type");
        this.appendDummyInput()
            .appendField("的映射表");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['declare_map_var_assignment'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendDummyInput()
            .appendField("是键类型为");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("uint32_t"), "key_type");
        this.appendDummyInput()
            .appendField("值类型为");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("String"), "value_type");
        this.appendDummyInput()
            .appendField("的映射表并赋值为");
        this.appendValueInput("value")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_map_length'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendDummyInput()
            .appendField("的数量");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fun_map_add'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("添加键为");
        this.appendValueInput("value")
            .setCheck(null)
            .appendField("值为");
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
Blockly.Blocks['data_map_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("键为");
        this.appendDummyInput()
            .appendField("的元素");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_map_count'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("中存在键为");
        this.appendDummyInput()
            .appendField("的元素");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['map_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("清空映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['map_remove'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("删除键为");
        this.appendDummyInput()
            .appendField("的元素");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_map_iterator'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendDummyInput()
            .appendField("的")
            .appendField(new Blockly.FieldDropdown([["起始", "begin"], ["末尾", "end"]]), "type")
            .appendField("迭代器");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['declare_map_iterator_assignment'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Iterator"), "iterator");
        this.appendDummyInput()
            .appendField("是映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendDummyInput()
            .appendField("的");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["起始", "begin"], ["末尾", "end"]]), "type");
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
Blockly.Blocks['fun_map_for'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("遍历映射表")
            .appendField(new Blockly.FieldVariable("Map"), "variable")
            .appendField("，使用")
            .appendField(new Blockly.FieldVariable("Key"), "key")
            .appendField("为键，")
            .appendField(new Blockly.FieldVariable("Value"), "value")
            .appendField("为值");
        this.appendStatementInput("code")
            .setCheck(null);
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['data_map_empty'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable")
            .appendField("为空");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['map_remove_iterator'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("映射表");
        this.appendDummyInput()
            .appendField(new Blockly.FieldVariable("Map"), "variable");
        this.appendValueInput("iterator")
            .setCheck(null)
            .appendField("删除迭代器为");
        this.appendDummyInput()
            .appendField("的元素");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(30);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
