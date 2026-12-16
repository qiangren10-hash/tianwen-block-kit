Blockly.Blocks['asr_cjson_createobject'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON创建一个对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_addstringtoobject'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck("String")
            .appendField("cJSON添加字符串  名称");
        this.appendValueInput("value")
            .setCheck("String")
            .appendField("值");
        this.appendDummyInput()
            .appendField("到对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("中");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_addnumbertoobject'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("cJSON添加数字  名称");
        this.appendValueInput("value")
            .setCheck(null)
            .appendField("值");
        this.appendDummyInput()
            .appendField("到对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("中");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_createarray'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON创建一个数组对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_createintarray'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON创建一个整型数组")
            .appendField(new Blockly.FieldTextInput("obj"), "obj");
        this.appendValueInput("length")
            .setCheck(null)
            .appendField("长度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_createdoublearray'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON创建一个双浮点型数组")
            .appendField(new Blockly.FieldTextInput("obj"), "obj");
        this.appendValueInput("length")
            .setCheck(null)
            .appendField("长度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_additemtoobject'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck("String")
            .appendField("cJSON添加项目   名称");
        this.appendDummyInput()
            .appendField("值(对象、数组)")
            .appendField(new Blockly.FieldTextInput("obj1"), "obj1");
        this.appendDummyInput()
            .appendField("    到对象")
            .appendField(new Blockly.FieldTextInput("obj2"), "obj2");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_additemtoarray'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON添加对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj");
        this.appendDummyInput()
            .appendField("    到数组")
            .appendField(new Blockly.FieldTextInput("arr"), "arr")
            .appendField("中");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_addtruetoobject'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck("String")
            .appendField("cJSON添加逻辑值True  名称");
        this.appendDummyInput()
            .appendField("到对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("中");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_addfalsetoobject'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck("String")
            .appendField("cJSON添加逻辑值False  名称");
        this.appendDummyInput()
            .appendField("到对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("中");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_print'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON将数据结构对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("转换为字符串");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_parse'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("将字符串")
            .appendField(new Blockly.FieldTextInput("str"), "str")
            .appendField("转换成cJSON对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_parse_result'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("是否转换成功？");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_getobjectitem_data'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("cJSON对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("解析")
            .appendField(new Blockly.FieldDropdown([["字符串", "valuestring"], ["整型", "valueint"], ["双浮点型", "valuedouble"], ["逻辑值", "type"]]), "behavior")
            .appendField("  名称");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_getobjectitem_obj'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("cJSON对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("解析对象/数组")
            .appendField("  名称");
        this.appendDummyInput()
            .appendField("  到新对象")
            .appendField(new Blockly.FieldTextInput("new_obj"), "new_obj");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_getarraysize'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON数组对象")
            .appendField(new Blockly.FieldTextInput("arr_obj"), "arr_obj")
            .appendField("获取成员个数");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_getarrayitem'] = {
    init: function() {
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("cJSON数组对象")
            .appendField(new Blockly.FieldTextInput("arr_obj"), "arr_obj")
            .appendField("解析")
            .appendField(new Blockly.FieldDropdown([["字符串", "valuestring"], ["整型", "valueint"], ["双浮点型", "valuedouble"], ["逻辑值", "type"]]), "behavior")
            .appendField("  名称");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_delete'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("清除");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON获取对象")
            .appendField(new Blockly.FieldTextInput("obj"), "obj")
            .appendField("的")
            .appendField(new Blockly.FieldDropdown([["子对象", "child"], ["下一个对象", "next"], ["上一个对象", "prev"]]), "behavior")
            .appendField("到新对象")
            .appendField(new Blockly.FieldTextInput("new_obj"), "new_obj");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
Blockly.Blocks['asr_cjson_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("cJSON初始化内存分配方式（用于freertos）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1262&extra=');
    }
};
