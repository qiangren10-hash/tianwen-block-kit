Blockly.Blocks['wnnhs'] = {
    init: function() {
        this.appendValueInput("hsname")
            .setCheck(null)
            .appendField("函数名");
        this.appendValueInput("hsdef")
            .setCheck(null)
            .appendField("变量定义");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("我是函数内容"), "str");
        this.appendStatementInput("hsrun")
            .setCheck(null)
            .appendField("执行");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['structyes'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("im_structname"), "structnames")
            .appendField("指向结构体")
            .appendField(new Blockly.FieldTextInput("im_struct"), "jiegouti")
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("我是结构体"), "str");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['enuminits'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("enum结构体 ")
            .appendField(new Blockly.FieldTextInput("im_enum"), "enumnames");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("我是静态数据枚举"), "str");
        this.appendStatementInput("yujunames")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['yiweicc'] = {
    init: function() {
        this.appendValueInput("CFGSS")
            .setCheck(null)
            .appendField("位值(或定义名)");
        this.appendDummyInput()
            .appendField("二进制位")
            .appendField(new Blockly.FieldDropdown([["B7", "<< 7"], ["B6", "<<6"], ["B5", "<<5"], ["B4", "<<4"], ["B3", "<<3"], ["B2", "<<2"], ["B1", "<<1"], ["B0", "<<0"]]), "HEXTOBIT")
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("开启xx功能"), "str");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['hongdingyi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("宏定义")
            .appendField(new Blockly.FieldTextInput("OPEN_LED"), "defined")
            .appendField("指向")
            .appendField(new Blockly.FieldTextInput("0x00"), "curr")
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("打开LED灯"), "str");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['structinits'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("struct结构体 ")
            .appendField(new Blockly.FieldTextInput("im_structs"), "structs")
            .appendField(" ")
            .appendField(new Blockly.FieldTextInput("我是结构体"), "str");
        this.appendStatementInput("yujunames")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['structbianliang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("共同体或结构体")
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("uint8"), "struct_types")
            .appendField(" 变量名")
            .appendField(new Blockly.FieldTextInput("im_name"), "struct_names")
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("我是名字"), "str");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['unioninits'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("union共用体")
            .appendField(new Blockly.FieldTextInput("im_union"), "union")
            .appendField(" ")
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("我是共同体"), "str");
        this.appendStatementInput("yujunames")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['enumtbianliang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("静态数据(enum)")
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("IM_NUM"), "enumnamesss")
            .appendField("序号")
            .appendField(new Blockly.FieldTextInput("0"), "num")
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("我是0号"), "str");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wnnhsr'] = {
    init: function() {
        this.appendValueInput("hstype")
            .setCheck(null)
            .appendField("返回类型");
        this.appendValueInput("hsname")
            .setCheck(null)
            .appendField("函数名");
        this.appendValueInput("hsdef")
            .setCheck(null)
            .appendField("变量");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("如果函数是void请用小黑框加上"), "str");
        this.appendStatementInput("hsrun")
            .setCheck(null)
            .appendField("执行");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wnnhsrbak'] = {
    init: function() {
        this.appendValueInput("hsname")
            .setCheck(null)
            .appendField("返回函数");
        this.appendValueInput("hsdef")
            .setCheck(null)
            .appendField("变量定义");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("函数名(变量名)"), "str");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['wnnhsrun'] = {
    init: function() {
        this.appendValueInput("hsname")
            .setCheck(null)
            .appendField("函数名");
        this.appendValueInput("hsdef")
            .setCheck(null)
            .appendField("变量定义");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("我是函数声明"), "str");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bianliang_tyes'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("变量类型(STC)")
            .appendField(new Blockly.FieldDropdown([["无符号8位", "uint8"], ["无符号16位", "uint16"], ["无符号32位", "uint32"], ["有符号8位", "int8"], ["有符号16位", "int16"], ["有符号32位", "int32"], ["小数/浮点", "float"]]), "type");
        this.appendValueInput("blsme")
            .setCheck(null)
            .appendField("变量名");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("函数专用变量声明"), "str");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['bianliang32_tyes'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("变量类型(32位)")
            .appendField(new Blockly.FieldDropdown([["无符号8位", "uint8_t"], ["无符号16位", "uint16_t"], ["无符号32位", "uint32_t"], ["有符号8位", "int8_t"], ["有符号16位", "int16_t"], ["有符号32位", "int32_t"], ["小数/浮点", "float"], ["双浮点", "double"], ["长整数", "long"], ["长长整数", "long long"]]), "type");
        this.appendValueInput("blsme")
            .setCheck(null)
            .appendField("变量名");
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("函数专用变量声明适用32位单片机"), "str");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
