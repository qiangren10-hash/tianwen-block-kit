Blockly.Blocks['define_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释宏定义标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("moshi"), "MS")
            .appendField("为")
            .appendField(new Blockly.FieldTextInput("yinjiao"), "YJ")
            .appendField("初始化✍执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['block_define_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释宏定义标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("moshi"), "MS")
            .appendField("为")
            .appendField(new Blockly.FieldTextInput("yinjiao"), "YJ")
            .appendField("初始化✍执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['include_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数库标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("#include \"")
            .appendField(new Blockly.FieldTextInput("自定义库名"), "KUM")
            .appendField(".h\"");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['block_include_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数库标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("#include \"")
            .appendField(new Blockly.FieldTextInput("自定义库名"), "KUM")
            .appendField(".h\"");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['include_sys_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数库标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("#include  <")
            .appendField(new Blockly.FieldTextInput("自定义库名"), "KUM")
            .appendField(".h>");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['block_include_sys_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数库标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("#include  <")
            .appendField(new Blockly.FieldTextInput("自定义库名"), "KUM")
            .appendField(".h>");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['io_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("宏定义引脚标语✍"), "ZS");
        this.appendValueInput("PIN")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("yinjiao"), "YJ")
            .appendField("选定引脚为");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("moshi"), "MS")
            .appendField("引脚模式为")
            .appendField(new Blockly.FieldDropdown([["双向IO口", "双向IO口/M1&=~//M0&=~/"], ["高阻输入口", "高阻输入口/M1|=)//M0&=~/"], ["推挽输出口", "推挽输出口/M1&=~//M0|=(/"], ["开漏输出口", "开漏输出口/M1|=)//M0|=(/"]]), "IO")
            .appendField("并")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "ZX")
            .appendField("初始化✍执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['quanju_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("ʚ♡ɞ \t全局宏定义容器ʚ♡ɞ");
        this.appendDummyInput()
            .appendField("使用 < > 包含的头文件时:编译器会先进入到软件安装包里的文件夹处开始搜索这个头文件");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "RJ")
            .appendField("#include <")
            .appendField(new Blockly.FieldTextInput("安装包函数库名"), "AZB")
            .appendField(".h>");
        this.appendDummyInput()
            .appendField("使用“ ”包含的头文件时:编译器会先进入到当前工程所在的文件夹处开始搜索这个头文件");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DQ")
            .appendField("#include  \"")
            .appendField(new Blockly.FieldTextInput("工程包函数库名"), "GCB")
            .appendField(".h\" ");
        this.appendStatementInput("QH")
            .setCheck(null);
        this.setInputsInline(false);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['for_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("ʚ♡ɞ   for✍循环的条件");
        this.appendValueInput("yu")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("[ 初始值");
        this.appendValueInput("jun")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("退出条件值");
        this.appendValueInput("wei")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("更换值");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("] ʚ♡ɞ");
        this.appendStatementInput("NAME")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("执行✍");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['static_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍语句后方注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 子函数内部静态变量声明 ʚ♡ɞ", "static"], ["ʚ♡ɞ 子函数内部变量声明 ʚ♡ɞ", ""]]), "MSM");
        this.appendValueInput("yu")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ data ʚ♡ɞ", " "], ["ʚ♡ɞ code ʚ♡ɞ", " code "], ["ʚ♡ɞ xdata ʚ♡ɞ", " xdata "]]), "JC")
            .appendField("变量")
            .appendField(new Blockly.FieldVariable("i"), "BL")
            .appendField("赋值为");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ", "uint8 "], ["ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ", "uint16 "], ["ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ", "uint32 "], ["ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ", "int8 "], ["ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ", "int16 "], ["ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ", "int32 "], ["ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ", "float "], ["ʚ♡ɞ 比特_0~1 ʚ♡ɞ", "bit "]]), "SZ");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['fuzhi'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("变量")
            .appendField(new Blockly.FieldVariable("i"), "yu");
        this.appendValueInput("jun")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["赋值为", " = "], ["+", " + "], ["-", " - "], ["×", " * "], ["÷", " / "], ["==", " == "], ["≠", " != "], ["<", " < "], ["≤", " <= "], [">", " > "], ["≥", " >= "], ["&", " & "], ["|", " | "], ["^", " ^ "], [">>", " >> "], ["<<", " << "], ["且", " && "], ["或", " || "]]), "wei")
            .appendField(" ");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['kong'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("㊙");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shuzu_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍语句后方注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ", "static"], ["ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ", ""]]), "MSZ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ data ʚ♡ɞ", " "], ["ʚ♡ɞ code ʚ♡ɞ", " code "], ["ʚ♡ɞ xdata ʚ♡ɞ", " xdata "]]), "JC")
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ", "uint8 "], ["ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ", "uint16 "], ["ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ", "uint32 "], ["ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ", "int8 "], ["ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ", "int16 "], ["ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ", "int32 "], ["ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ", "float "], ["ʚ♡ɞ 比特_0~1 ʚ♡ɞ", "bit "]]), "SZ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("ʚ♡ɞ")
            .appendField(new Blockly.FieldTextInput("mylist_1"), "M")
            .appendField("行数 [")
            .appendField(new Blockly.FieldTextInput("4"), "S")
            .appendField("] 列数 [")
            .appendField(new Blockly.FieldTextInput("4"), "Z")
            .appendField("] ʚ♡ɞ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("从｛")
            .appendField(new Blockly.FieldTextInput("{0xff,0xff,0xff,0xff},{0xff,0xff,0xff,0xff},{0xff,0xff,0xff,0xff},{0xff,0xff,0xff,0xff}"), "CJ")
            .appendField("｝创建");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['shuzu_i'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍语句后方注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ", "static"], ["ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ", ""]]), "yu");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ data ʚ♡ɞ", " "], ["ʚ♡ɞ code ʚ♡ɞ", " code "], ["ʚ♡ɞ xdata ʚ♡ɞ", " xdata "]]), "JC")
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ", "uint8 "], ["ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ", "uint16 "], ["ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ", "uint32 "], ["ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ", "int8 "], ["ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ", "int16 "], ["ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ", "int32 "], ["ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ", "float "], ["ʚ♡ɞ 比特_0~1 ʚ♡ɞ", "bit "]]), "SZ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("ʚ♡ɞ")
            .appendField(new Blockly.FieldTextInput("buf"), "M")
            .appendField("[")
            .appendField(new Blockly.FieldTextInput("6"), "S")
            .appendField("] ʚ♡ɞ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("从｛")
            .appendField(new Blockly.FieldTextInput("{0xff,0xff,0xff,0xff,0xff,0xff}"), "CJ")
            .appendField("｝创建");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['break_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ continue；开始下一次的循环,结束本次循环 ʚ♡ɞ", "continue"], ["ʚ♡ɞ break；本结构体终止循环,直接跳出循环 ʚ♡ɞ", "break"], ["ʚ♡ɞ return；无值函数到此处结束并退出,有值函数到此处结束并返零退出 ʚ♡ɞ", "return"]]), "yu");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
