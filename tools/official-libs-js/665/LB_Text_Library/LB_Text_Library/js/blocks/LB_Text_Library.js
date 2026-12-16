Blockly.Blocks['lb_text_library_value_to_text'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LB")
            .appendField(new Blockly.FieldDropdown([["浮点>文本留1位小数", "LB_Text_Library_ftoa(1,"], ["整数>10进制文本", "LB_Text_Library_ltoa(10,"], ["整数>16进制文本", "LB_Text_Library_ltoa(16,"], ["整数>36进制文本", "LB_Text_Library_ltoa(36,"], ["浮点>文本留2位小数", "LB_Text_Library_ftoa(2,"], ["浮点>文本留3位小数", "LB_Text_Library_ftoa(3,"], ["浮点>文本留4位小数", "LB_Text_Library_ftoa(4,"]]), "N0");
        this.appendValueInput("V")
            .setCheck(null);
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('变量(数值)转为文本,最大支持32位有符号数值和32位浮点数值，注意小数位保留越多,续程序员执行评估有效值在允许范围内，否则有效值越界将产生误差');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=640');
    }
};
