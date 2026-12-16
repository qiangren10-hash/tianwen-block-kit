Blockly.Blocks['stc32g_set_irc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置工作主频 ")
            .appendField(new Blockly.FieldDropdown([["内部_22M_1184", "IRC_22M_1184"], ["内部_24M", "IRC_24M"], ["内部_27M", "IRC_27M"], ["内部_30M", "IRC_30M"], ["内部_33M_1776", "IRC_33M_1776"], ["内部_35M", "IRC_35M"], ["内部_36M_864", "IRC_36M_864"], ["内部_40M", "IRC_40M"], ["内部_44M_2368", "IRC_44M_2368"], ["内部_48M", "IRC_48M"], ["外部晶振_11M_0592", "X_11M_0592"], ["外部晶振_12M", "X_12M"], ["外部晶振_24M", "X_24M"], ["外部晶振32K", "X_32K"], ["内部_32K", "IRC_32K"]]), "hz")
            .appendField("  PLL")
            .appendField(new Blockly.FieldDropdown([["无", "PLL_NO"], ["96M", "PLL_96M"], ["144M", "PLL_144M"]]), "pll")
            .appendField(" 1~256")
            .appendField(new Blockly.FieldTextInput("1"), "DIV")
            .appendField("分频");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/');
    }
};
