Blockly.Blocks['even_re'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键")
            .appendField(new Blockly.FieldTextInput("0"), "0")
            .appendField(new Blockly.FieldDropdown([["按下事件", "FLEX_BTN_PRESS_DOWN"], ["单击事件", "FLEX_BTN_PRESS_CLICK"], ["双击事件", "FLEX_BTN_PRESS_DOUBLE_CLICK"], ["连击事件", "FLEX_BTN_PRESS_REPEAT_CLICK"], ["短按开始事件", "FLEX_BTN_PRESS_SHORT_START"], ["短按抬起事件", "FLEX_BTN_PRESS_SHORT_UP"], ["长按开始事件", "FLEX_BTN_PRESS_LONG_START"], ["长按抬起事件", "FLEX_BTN_PRESS_LONG_UP"], ["长按保持开始事件", "FLEX_BTN_PRESS_LONG_HOLD"], ["长按保持抬起事件", "FLEX_BTN_PRESS_LONG_HOLD_UP"]]), "recall_txt");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1060&fromuid=96655 ');
    }
};
Blockly.Blocks['tongyong_recall'] = {
    init: function() {
        this.appendValueInput("tiaojian")
            .setCheck(null)
            .appendField("通用回调函数");
        this.appendStatementInput("NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1060&fromuid=96655 ');
    }
};
Blockly.Blocks['saomiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键扫描函数 (20ms)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1060&fromuid=96655 ');
    }
};
Blockly.Blocks['geteven'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取按键")
            .appendField(new Blockly.FieldTextInput("0"), "0")
            .appendField("事件");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1060&fromuid=96655 ');
    }
};
Blockly.Blocks['user_gpio_init'] = {
    init: function() {
        this.appendValueInput("GPIO")
            .setCheck(null)
            .appendField("初始化")
            .appendField("GPIO");
        this.appendDummyInput()
            .appendField("设置为按键")
            .appendField(new Blockly.FieldTextInput("0"), "key")
            .appendField("使用")
            .appendField(new Blockly.FieldDropdown([["上拉模式", "GPIO_Mode_IPU"], ["下拉模式", "GPIO_Mode_IPD"]]), "pull");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1060&fromuid=96655 ');
    }
};
Blockly.Blocks['user_button_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("按键初始化  按键总数")
            .appendField(new Blockly.FieldTextInput("10"), "10")
            .appendField(" 按键按下电平")
            .appendField(new Blockly.FieldDropdown([["低电平", "0"], ["高电平", "1"]]), "dianping")
            .appendField("短按时间")
            .appendField(new Blockly.FieldTextInput("1500"), "1500")
            .appendField("ms  长按时间")
            .appendField(new Blockly.FieldTextInput("3000"), "3000")
            .appendField("ms  长按保持时间")
            .appendField(new Blockly.FieldTextInput("4000"), "4000")
            .appendField("  ms");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1060&fromuid=96655 ');
    }
};
