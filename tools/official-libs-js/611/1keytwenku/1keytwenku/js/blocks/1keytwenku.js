Blockly.Blocks['ku_yu_chuli_daima'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("代码放(生成预处理代码)框");
        this.appendValueInput("KU_PIN")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("这个只用一次           ")
            .appendField("宏定义");
        this.appendStatementInput("pin_and_types")
            .setCheck(null)
            .appendField("预处理代码")
            .appendField("放(引脚或变量：)");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_shadowtype'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("三级控件映射名")
            .appendField(new Blockly.FieldDropdown([["引脚", "pins_digital"], ["端口", "ports"], ["pwm引脚", "pins_pwm"], ["adc引脚", "pins_adc"], ["文本", "text"], ["字符", "text_char"], ["数字", "math_number"]]), "ku_kj_tys");
        this.appendStatementInput("ku_shadow")
            .setCheck(null)
            .appendField("控件映射");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_kongjiang'] = {
    init: function() {
        this.appendValueInput("ku_types_names")
            .setCheck(null)
            .appendField("控件")
            .appendField(new Blockly.FieldDropdown([["引脚", "PIN"], ["数字", "NUM"], ["文本", "TEXT"]]), "ku_kong")
            .appendField("  数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_baohan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("一级主框  名称")
            .appendField(new Blockly.FieldTextInput("im_init"), "ku_kuangname");
        this.appendStatementInput("baohan")
            .setCheck(null)
            .appendField("包含");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_values'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("二级框内的定义")
            .appendField("名")
            .appendField(new Blockly.FieldTextInput("default"), "ku_val");
        this.appendStatementInput("ku_t_val")
            .setCheck(null)
            .appendField("值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_yuju'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("语句输入  名称")
            .appendField(new Blockly.FieldTextInput("yuju"), "yujuname");
        this.appendStatementInput("ku_yj_val")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_pintypeisme_define'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("多功能引脚定义");
        this.appendDummyInput()
            .appendField("放(生成预处理代码)");
        this.appendDummyInput()
            .appendField("这个可用多次--");
        this.appendValueInput("PIN")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("----宏定义名-----");
        this.appendDummyInput()
            .appendField("前标记(可空)")
            .appendField(new Blockly.FieldTextInput("SOFTIIC_"), "qian_biao_zhi");
        this.appendDummyInput()
            .appendField("define的名称")
            .appendField(new Blockly.FieldTextInput("SDA_"), "define ");
        this.appendDummyInput()
            .appendField("后标记(可空)")
            .appendField(new Blockly.FieldTextInput("OUT"), "hou_biao_zhi");
        this.appendDummyInput()
            .appendField("类型(两个要有一样的)");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["双向IO口/推挽输出", "M1&=~"], ["开漏输出/高阻输入", "M1|="]]), "pin_types1");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["双向IO口/高阻输入", "M0&=~"], ["推挽输出/开漏输出", "M0|="]]), "pin_types2");
        this.appendDummyInput()
            .appendField("注释名")
            .appendField(new Blockly.FieldDropdown([["双向IO口", "双向IO口"], ["推挽输出", "推挽输出"], ["开漏输出", "开漏输出"], ["高阻输入", "高阻输入"]]), "pin_types3");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_pintypeisme_hongss'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("放(生成预处理代码)");
        this.appendValueInput("hhzhix")
            .setCheck(null)
            .appendField("宏定义名")
            .appendField(new Blockly.FieldTextInput("KEY"), "HONGISS")
            .appendField("指向");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
Blockly.Blocks['ku_pintypeisme_include'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("头文件")
            .appendField("路径")
            .appendField(new Blockly.FieldDropdown([["mylib", "mylib/"], ["lib", "lib/"], ["空", "  "]]), "llbzi")
            .appendField("名")
            .appendField(new Blockly.FieldTextInput("ssd1306"), "wenjianmiing")
            .appendField("类型")
            .appendField(new Blockly.FieldTextInput("h"), "typeis");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=265');
    }
};
