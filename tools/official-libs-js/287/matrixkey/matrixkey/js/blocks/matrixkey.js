Blockly.Blocks['key_shuoming'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("键盘扫描返回动作值， 0无动作 1按键单击 2按键双击 3长按连续回报 4长按松开");
        this.appendDummyInput()
            .appendField("单按键响应时读《单按键值》即可，返回5时为二组合键读《组合键二》+《单按键值》");
        this.appendDummyInput()
            .appendField("返回6时为三组合键读《组合键一》+《组合键二》+《单按键值》");
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=527&extra=');
    }
};
Blockly.Blocks['key_jisuanzhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("矩阵键盘读动作码（建议10-30MS扫描一次键值）");
        this.appendDummyInput()
            .appendField("设置共")
            .appendField(new Blockly.FieldNumber(2), "NAME")
            .appendField("排按键");
        this.appendStatementInput("yinjiao")
            .setCheck("shaomiaoyingjiao");
        this.setOutput(true, "Number");
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=527&extra=');
    }
};
Blockly.Blocks['key_syingjiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读键盘 第");
        this.appendValueInput("keyp")
            .setCheck(null)
            .appendField(new Blockly.FieldNumber(1), "NAME")
            .appendField("排")
            .appendField("片选")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAMEP");
        this.appendValueInput("key7")
            .setCheck(null)
            .appendField("按键引脚")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME7");
        this.appendValueInput("key6")
            .setCheck(null)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME6");
        this.appendValueInput("key5")
            .setCheck(null)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME5");
        this.appendValueInput("key4")
            .setCheck(null)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME4");
        this.appendValueInput("key3")
            .setCheck(null)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME3");
        this.appendValueInput("key2")
            .setCheck(null)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME2");
        this.appendValueInput("key1")
            .setCheck(null)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAME1");
        this.appendValueInput("key0")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, "shaomiaoyingjiao");
        this.setNextStatement(true, "shaomiaoyingjiao");
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=527&extra=');
    }
};
Blockly.Blocks['key_pyingjiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读键盘 第");
        this.appendValueInput("keyp")
            .setCheck(null)
            .appendField(new Blockly.FieldNumber(0), "NAME")
            .appendField("排")
            .appendField("片选")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "NAMEP");
        this.appendValueInput("key")
            .setCheck(null)
            .appendField("按键端口");
        this.setInputsInline(true);
        this.setPreviousStatement(true, "shaomiaoyingjiao");
        this.setNextStatement(true, "shaomiaoyingjiao");
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=527&extra=');
    }
};
Blockly.Blocks['key_jianzhibianl'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读")
            .appendField(new Blockly.FieldDropdown([["单按键值", "0"], ["组合键一", "2"], ["组合键二", "1"]]), "jianzhi");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=527&extra=');
    }
};
