Blockly.Blocks['bujin_dingshi_chuli'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("100us定时中断处理");
        this.appendValueInput("xiang_a")
            .setCheck(null)
            .appendField("为实现51的库复用多引脚,          (脉冲)PUL引脚");
        this.appendValueInput("xiang_b")
            .setCheck(null)
            .appendField("库文件里没有做引脚设置,           (正反)DIR引脚");
        this.appendValueInput("xiang_c")
            .setCheck(null)
            .appendField("需要自己把选的引脚设置             (使能)EN引脚");
        this.appendDummyInput()
            .appendField("为推挽模式 。                           ");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_shez_lianzhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("连续运转");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_shez_tingzhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("停止运转");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_shez_buzhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运转步数")
            .appendField(new Blockly.FieldDropdown([["增加", "1"], ["修改", "0"]]), "shezhi")
            .appendField(new Blockly.FieldNumber(1000, 1), "bushu")
            .appendField("步(步数变量是uint32超过200E步溢出)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_shez_zhuansu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["受控", "0x01"], ["自由", "0x00"]]), "pai")
            .appendField(new Blockly.FieldDropdown([["正转", "1"], ["反转", "0"]]), "NAME")
            .appendField("转速为 每")
            .appendField(new Blockly.FieldNumber(1, 1, 65500, 1), "bushu")
            .appendField("MS走1步");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_chax_pai'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的刹车模式返回 1有 0没有");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_chax_buzhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的剩余运转步数返回 (int32)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_chax_zhuansu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运转速度 返回(int16)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_chax_zhuangt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运转状态返回 1运转 0停止");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['bujin_chax_zhuanxiang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运转方向返回 1正转 0反转");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
