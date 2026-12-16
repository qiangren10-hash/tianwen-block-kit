Blockly.Blocks['onebutton_interrupt'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck("Number")
            .appendField("多功能按键");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["单击", "attachClick"], ["双击", "attachDoubleClick"], ["多击", "attachMultiClick"], ["长按开始", "attachLongPressStart"], ["长按中", "attachDuringLongPress"], ["长按结束", "attachLongPressStop"]]), "mode");
        this.appendValueInput("STATE")
            .setCheck("Number")
            .appendField("电平触发");
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("执行");
        this.setColour(260);
        this.setTooltip('设置多功能按键执行功能');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=917');
    }
};
