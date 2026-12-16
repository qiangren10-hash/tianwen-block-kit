Blockly.Blocks['stc8h_b_set_irc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("B版设置工作主频 ")
            .appendField(new Blockly.FieldDropdown([["IRC_24M", "IRC_24M"], ["IRC_22M_1184", "IRC_22M_1184"], ["IRC_27M", "IRC_27M"], ["IRC_30M", "IRC_30M"], ["IRC_33M_1776", "IRC_33M_1776"], ["IRC_35M", "IRC_35M"], ["IRC_36M_864", "IRC_36M_864"], ["IRC_40M", "IRC_40M"], ["IRC_44M_2368", "IRC_44M_2368"], ["IRC_48M", "IRC_48M"]]), "hz");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/');
    }
};
