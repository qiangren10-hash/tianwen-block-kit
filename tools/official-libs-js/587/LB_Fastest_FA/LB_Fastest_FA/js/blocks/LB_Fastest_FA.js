Blockly.Blocks['lb_fma_math_var_chinese'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LB")
            .appendField(new Blockly.FieldVariable("G00 中文"), "n0");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(60);
        this.setTooltip('LB中文变量框，空格为界限，空格后写中文，空格前写英文。中文将不会在代码中出现，从而简化中英对照负担');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_fma_math_t_v_o_in'] = {
    init: function() {
        this.appendValueInput("P0")
            .setCheck(null)
            .appendField("LB ")
            .appendField(new Blockly.FieldVariable("G00 中文"), "var0")
            .appendField(new Blockly.FieldDropdown([["赋值", "="], ["自增:", "+="], ["自减:", "-="], ["自增1;//", "1"], ["自减1;//", "2"]]), "opt0");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(60);
        this.setTooltip('用于变量赋值系列操作的快速实现');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_mfc_superstring_init'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .appendField("LB新建")
            .appendField(new Blockly.FieldDropdown([["字符串(限C++)", "String"], ["8位无符号数组", "unsigned char"]]), "n0")
            .appendField("代理,命名为");
        this.appendValueInput("v1")
            .setCheck("String")
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("并托管");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('管家提供更强字符串操作功能,只能托管字符串,注意档案名不要重复');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_mfb_countdown_do'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .appendField("命名新计数器为");
        this.appendDummyInput()
            .appendField("并启用");
        this.appendStatementInput("ctxt")
            .setCheck(null);
        this.appendDummyInput()
            .appendField("上框内程序,计数达标时执行一次");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_mfb_countdown_get'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .appendField("获取计数器");
        this.appendDummyInput()
            .appendField("状态")
            .appendField(new Blockly.FieldDropdown([["已结束并关闭", "0"], ["剩余次数", "1"]]), "op");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(270);
        this.setTooltip('当某变量值在或不在x(含)到y(含)之间时，条件成立');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_mfb_countdown_set'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .appendField("重置计数器");
        this.appendValueInput("v1")
            .setCheck(null)
            .appendField("计数");
        this.appendDummyInput()
            .appendField("次");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lbmfa_luoji_x_to_y'] = {
    init: function() {
        this.appendValueInput("v1")
            .setCheck(null);
        this.appendValueInput("v2")
            .setCheck(null)
            .appendField(new Blockly.FieldDropdown([["在", "y"], ["不在", "n"]]), "m");
        this.appendValueInput("v3")
            .setCheck(null)
            .appendField("到");
        this.appendDummyInput()
            .appendField("之间(含)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(270);
        this.setTooltip('当某变量值在或不在x(含)到y(含)之间时，条件成立');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_mfc_superstring_geta'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .appendField("字符串管家");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["获取字节数", "fun0"], ["获取字符指针", "fun1"], ["===", "fun2"]]), "opt0");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('管家提供更强字符串操作功能,只能托管字符串,注意档案名不要重复');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_mfc_superstring_savea'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .appendField("字符串管家");
        this.appendValueInput("v1")
            .setCheck(null)
            .appendField(new Blockly.FieldDropdown([["其文本写入数组", "0"], ["暂无功能", "1"], ["-----", "fun2"]]), "opt0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('管家提供更强字符串操作功能,只能托管字符串,注意档案名不要重复');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_mfc_superstring_qa'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .appendField("LB字符串管家");
        this.appendValueInput("v1")
            .setCheck(null)
            .appendField(new Blockly.FieldDropdown([["是否包含此文本:", "0"], ["暂无功能", "1"], ["暂无功能", "2"]]), "opt0");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('具体功能讲解和用法详见：右键-帮助');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_fma_math_out_t_v_o'] = {
    init: function() {
        this.appendValueInput("P0")
            .setCheck(null);
        this.appendValueInput("P1")
            .setCheck(null)
            .appendField(new Blockly.FieldDropdown([["加", "+"], ["减", "-"], ["乘", "*"], ["除", "/"], ["相等", "=="], ["不等", "!="], [">", ">"], ["<", "<"], [">=", ">="], ["<=", "<="], ["或", "||"], ["且", "&&"], ["自写", "0"]]), "opt0")
            .appendField(new Blockly.FieldTextInput(""), "t0");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_fma_math_array_get'] = {
    init: function() {
        this.appendValueInput("P0")
            .setCheck(null)
            .appendField("LB数组")
            .appendField(new Blockly.FieldVariable("G00 中文"), "n0")
            .appendField("第");
        this.appendDummyInput()
            .appendField("项");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(45);
        this.setTooltip('LB中文变量框，空格为界限，空格后写中文，空格前写英文。中文将不会在代码中出现，从而简化中英对照负担');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_fma_math_array_set'] = {
    init: function() {
        this.appendValueInput("P0")
            .setCheck(null)
            .appendField("LB数组")
            .appendField(new Blockly.FieldVariable("G00 中文"), "n0")
            .appendField("第");
        this.appendDummyInput()
            .appendField("项为");
        this.appendValueInput("P1")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('LB中文变量框，空格为界限，空格后写中文，空格前写英文。中文将不会在代码中出现，从而简化中英对照负担');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_fma_math_var_create_chinese'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LB声明")
            .appendField(new Blockly.FieldVariable("G00 中文"), "n0")
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["全局", "0"], ["私有", "1"]]), "opt2")
            .appendField(new Blockly.FieldDropdown([["位于只读区(51核)", "0x0"], ["位于可读写区(51核)", "0x1"], ["位于可读写扩展区(51核)", "0x2"], ["只读32核", "0x3"], ["可读写32核", "0x4"], ["自定义", "0x20"]]), "opt0")
            .appendField(new Blockly.FieldDropdown([["无符号8位", "0x0"], ["无符号16位", "0x1"], ["无符号32位", "0x2"], ["有符号8位", "0x3"], ["有符号16位", "0x4"], ["有符号32位", "0x5"], ["单精度浮点", "0x6"], ["开关(51核)", "0x7"], ["开关(32核)", "0x8"], ["空", "0x20"]]), "opt1");
        this.appendDummyInput()
            .appendField("自定义")
            .appendField(new Blockly.FieldTextInput(""), "t0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip('LB中文变量框，空格为界限，空格后写中文，空格前写英文。中文将不会在代码中出现，从而简化中英对照负担');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_fma_math_define_chinese'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LB")
            .appendField(new Blockly.FieldTextInput("PA1"), "t0")
            .appendField("宏替换为")
            .appendField(new Blockly.FieldVariable("G00 中文"), "n0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(60);
        this.setTooltip('用后面的变量标签替换前面的自定义元素');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
Blockly.Blocks['lb_prg_ctrii_count_box'] = {
    init: function() {
        this.appendValueInput("v0")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("LB 倒计数执行框")
            .appendField("命名为:");
        this.appendValueInput("v1")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("初值为");
        this.appendStatementInput("ctxt")
            .setCheck(null);
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["计数为0后,框内程序仅执行一次,并重新计数", "0"], ["计数为0后,框内程序一直可执行,不重新计数", "1"], ["计数为0后,框内程序只执行一次,不重新计数", "2"]]), "opt0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('程序历经本框,计数自动减1');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1196');
    }
};
